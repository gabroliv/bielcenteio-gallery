import { Router } from 'express';
import multer from 'multer';
import { createRequire } from 'module';
import pb from '../utils/pocketbaseClient.js';
import logger from '../utils/logger.js';

const require = createRequire(import.meta.url);
const archiver = require('archiver');

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 200 * 1024 * 1024 },
});

/**
 * POST /api/gallery/photos
 * Stores the uploaded file in PocketBase `original`; PB generates thumbnails on demand.
 */
router.post('/photos', upload.single('photo'), async (req, res) => {
  try {
    const { gallery, caption } = req.body;
    if (!gallery || !req.file) {
      return res.status(400).json({ error: 'gallery and photo are required' });
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Unauthorized' });

    const { default: Pocketbase } = await import('pocketbase');
    const userPb = new Pocketbase('http://localhost:8090');
    userPb.authStore.save(authHeader.replace(/^Bearer\s+/i, ''), null);

    const fd = new FormData();
    fd.append('gallery', gallery);
    if (caption) fd.append('caption', caption);

    const fileBlob = new Blob([req.file.buffer], { type: req.file.mimetype });
    fd.append('original', fileBlob, req.file.originalname);

    const record = await userPb.collection('gallery_photos').create(fd);

    res.json({ id: record.id, original: record.original });
  } catch (err) {
    logger.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/gallery/:galleryId/download-all
 * Streams a ZIP archive of all original images for a gallery.
 */
router.get('/:galleryId/download-all', async (req, res) => {
  try {
    const { galleryId } = req.params;

    const gallery = await pb.collection('galleries').getOne(galleryId, { requestKey: null });

    const photos = await pb.collection('gallery_photos').getFullList({
      filter: `gallery = "${galleryId}"`,
      sort: 'created',
      requestKey: null,
    });

    if (!photos.length) {
      return res.status(404).json({ error: 'No photos in this gallery' });
    }

    const safeName = gallery.client_name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase();
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}_originals.zip"`);
    res.setHeader('Cache-Control', 'no-store');

    const archive = archiver('zip', { zlib: { level: 0 } });
    archive.on('error', (err) => {
      logger.error('Archiver error:', err);
      res.destroy(err);
    });
    archive.pipe(res);

    const withOriginal = photos.filter(p => p.original);
    if (!withOriginal.length) {
      return res.status(404).json({ error: 'No original files available for download' });
    }

    for (const p of withOriginal) {
      const fileUrl = pb.files.getURL(p, p.original);
      try {
        const fileRes = await fetch(fileUrl);
        if (!fileRes.ok) {
          logger.warn(`Skipping file ${p.original}: HTTP ${fileRes.status}`);
          continue;
        }
        const arrayBuf = await fileRes.arrayBuffer();
        archive.append(Buffer.from(arrayBuf), { name: p.original });
      } catch (fetchErr) {
        logger.warn(`Failed to fetch file ${p.original}:`, fetchErr.message);
      }
    }

    await archive.finalize();
  } catch (err) {
    logger.error('Download-all error:', err);
    if (!res.headersSent) res.status(500).json({ error: err.message });
  }
});

export default router;
