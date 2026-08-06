import { Router } from 'express';
import healthCheck from './health-check.js';
import galleryRoutes from './gallery.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/gallery', galleryRoutes);

    return router;
};
