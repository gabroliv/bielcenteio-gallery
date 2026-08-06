import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import pb from '@/lib/pocketbaseClient';
import { useLanguage } from '@/contexts/LanguageContext';
import { GalleryLanguageSwitcher } from '@/components/LanguageSwitcher.jsx';
import { API_SERVER_URL } from '@/lib/apiServerClient';
import { galleryFullUrl, galleryPhotoUrl } from '@/lib/galleryPhoto.js';

function GalleryLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Gabriel Oliveira">
      <circle cx="18" cy="18" r="17" stroke="#EDE6DA" strokeWidth="0.8" strokeOpacity="0.5" />
      <text
        x="18"
        y="23"
        textAnchor="middle"
        fontFamily="'Instrument Serif', serif"
        fontSize="14"
        fill="#EDE6DA"
        fillOpacity="0.85"
        letterSpacing="0.5"
      >
        GO
      </text>
    </svg>
  );
}

function ShareModal({ url, clientName, onClose }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsapp = () => {
    const text = encodeURIComponent(t('gallery.whatsappText', { url }));
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener');
  };

  const email = () => {
    const subject = encodeURIComponent(t('gallery.emailSubject'));
    const body = encodeURIComponent(t('gallery.emailBody', { url }));
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${clientName} — Gabriel Oliveira`, url });
      } catch {}
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-6" onClick={onClose}>
      <div
        className="bg-[#111109] border border-[#2A2620] w-full max-w-md p-8"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-['Instrument_Serif'] text-xl text-[#EDE6DA]">{t('gallery.shareTitle')}</h2>
          <button onClick={onClose} className="font-mono text-xs text-[#EDE6DA]/40 hover:text-[#EDE6DA] transition-colors">✕</button>
        </div>

        {/* Copy link */}
        <div className="flex gap-2 mb-6">
          <input
            readOnly
            value={url}
            className="flex-1 bg-[#0A0A0A] border border-[#2A2620] font-mono text-xs text-[#EDE6DA]/60 px-3 py-2.5 min-w-0 outline-none"
          />
          <button
            onClick={copy}
            className="border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-2.5 hover:bg-[#EDE6DA]/5 transition-colors text-[#EDE6DA] whitespace-nowrap"
          >
            {copied ? t('common.copied') : t('common.copy')}
          </button>
        </div>

        <p className="font-mono text-xs text-[#EDE6DA]/30 uppercase tracking-widest mb-4">{t('gallery.shareVia')}</p>

        <div className="flex flex-col gap-2">
          <button
            onClick={whatsapp}
            className="flex items-center gap-3 border border-[#2A2620] px-4 py-3 hover:bg-[#EDE6DA]/5 transition-colors text-left"
          >
            <span className="text-[#EDE6DA]/60">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </span>
            <span className="font-mono text-xs text-[#EDE6DA]">{t('gallery.whatsapp')}</span>
          </button>

          <button
            onClick={email}
            className="flex items-center gap-3 border border-[#2A2620] px-4 py-3 hover:bg-[#EDE6DA]/5 transition-colors text-left"
          >
            <span className="text-[#EDE6DA]/60">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </span>
            <span className="font-mono text-xs text-[#EDE6DA]">{t('common.email')}</span>
          </button>

          {typeof navigator !== 'undefined' && navigator.share && (
            <button
              onClick={nativeShare}
              className="flex items-center gap-3 border border-[#2A2620] px-4 py-3 hover:bg-[#EDE6DA]/5 transition-colors text-left"
            >
              <span className="text-[#EDE6DA]/60">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              </span>
              <span className="font-mono text-xs text-[#EDE6DA]">{t('gallery.moreOptions')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function formatEventDate(dateStr, formatDate) {
  return formatDate(dateStr);
}

function GalleryIntro({ gallery, coverPhoto, onEnter }) {
  const { t, formatDate } = useLanguage();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = requestAnimationFrame(() => setRevealed(true));
    return () => {
      cancelAnimationFrame(t);
      document.body.style.overflow = '';
    };
  }, []);

  const coverUrl = coverPhoto
    ? galleryPhotoUrl(pb, coverPhoto, { thumb: '1200x0' })
    : null;
  const eventDate = formatEventDate(gallery.event_date, formatDate);
  const message = gallery.welcome_message?.trim() || t('gallery.defaultWelcome');

  const fade = (delay) =>
    `transition-all duration-[1400ms] ease-out ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`;

  return (
    <div className="fixed inset-0 z-[70] bg-[#0A0A0A] text-[#EDE6DA]">
      {coverUrl && (
        <div className="absolute inset-0">
          <img
            src={coverUrl}
            alt=""
            className={`w-full h-full object-cover scale-105 transition-opacity duration-[2000ms] ${revealed ? 'opacity-30' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>
      )}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className={`mb-10 ${fade(0)}`} style={{ transitionDelay: '200ms' }}>
          <GalleryLogo />
        </div>

        <p
          className={`font-mono text-[10px] tracking-[0.35em] uppercase text-[#EDE6DA]/35 mb-5 ${fade(1)}`}
          style={{ transitionDelay: '450ms' }}
        >
          Gabriel Oliveira · {t('common.photography')}
        </p>

        <h1
          className={`font-['Instrument_Serif'] text-4xl md:text-6xl lg:text-7xl leading-tight max-w-4xl ${fade(2)}`}
          style={{ transitionDelay: '650ms' }}
        >
          {gallery.client_name}
        </h1>

        {eventDate && (
          <p
            className={`font-mono text-xs tracking-widest uppercase text-[#EDE6DA]/45 mt-5 ${fade(3)}`}
            style={{ transitionDelay: '850ms' }}
          >
            {eventDate}
          </p>
        )}

        <p
          className={`font-['Instrument_Serif'] text-lg md:text-xl text-[#EDE6DA]/70 leading-relaxed max-w-xl mt-10 ${fade(4)}`}
          style={{ transitionDelay: '1050ms' }}
        >
          {message}
        </p>

        <button
          onClick={onEnter}
          className={`mt-14 border border-[#EDE6DA]/30 font-mono text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-[#EDE6DA]/10 hover:border-[#EDE6DA]/50 transition-all duration-500 ${fade(5)}`}
          style={{ transitionDelay: '1300ms' }}
        >
          {t('gallery.enterGallery')}
        </button>

        <p
          className={`font-mono text-[10px] text-[#EDE6DA]/20 tracking-widest uppercase mt-8 ${fade(6)}`}
          style={{ transitionDelay: '1500ms' }}
        >
          {gallery.description || t('gallery.privateGalleryLabel')}
        </p>
      </div>
    </div>
  );
}

const SLIDE_DURATION_MS = 5000;

function CinematicSlideshow({ photos, gallery, startIndex = 0, onClose }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const hideTimer = useRef(null);
  const progressStart = useRef(Date.now());
  const progressFrame = useRef(null);

  const goTo = useCallback((next) => {
    setIndex((next + photos.length) % photos.length);
    setProgress(0);
    progressStart.current = Date.now();
  }, [photos.length]);

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  }, []);

  useEffect(() => {
    revealControls();
    return () => clearTimeout(hideTimer.current);
  }, [revealControls]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    if (!playing) {
      cancelAnimationFrame(progressFrame.current);
      return;
    }

    const tick = () => {
      const elapsed = Date.now() - progressStart.current;
      setProgress(Math.min(elapsed / SLIDE_DURATION_MS, 1));
      if (elapsed >= SLIDE_DURATION_MS) goNext();
      else progressFrame.current = requestAnimationFrame(tick);
    };

    progressStart.current = Date.now();
    progressFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressFrame.current);
  }, [playing, index, goNext]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') { goNext(); revealControls(); }
      if (e.key === 'ArrowLeft') { goPrev(); revealControls(); }
      if (e.key === ' ') { e.preventDefault(); setPlaying(p => !p); revealControls(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, goNext, goPrev, revealControls]);

  const current = photos[index];

  return (
    <div
      className="fixed inset-0 z-[60] bg-black select-none"
      onMouseMove={revealControls}
      onTouchStart={revealControls}
    >
      {/* Slides */}
      <div className="absolute inset-0 overflow-hidden">
        {photos.map((p, i) => (
          <div
            key={p.id}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
              i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="w-full h-full flex items-center justify-center overflow-hidden">
              <img
                src={galleryFullUrl(pb, p)}
                alt={p.caption || gallery.client_name}
                className={`max-h-full max-w-full object-contain will-change-transform ${
                  i === index && playing ? 'animate-slideshow-zoom' : ''
                }`}
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)] z-20" />

      {/* Top bar */}
      <div
        className={`absolute top-0 inset-x-0 z-30 flex items-center justify-between px-6 md:px-10 py-5 bg-gradient-to-b from-black/70 to-transparent transition-opacity duration-500 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div>
          <p className="font-['Instrument_Serif'] text-lg text-[#EDE6DA]/90">{gallery.client_name}</p>
          <p className="font-mono text-[10px] text-[#EDE6DA]/30 tracking-widest uppercase mt-0.5">Gabriel Oliveira</p>
        </div>
        <button
          onClick={onClose}
          className="font-mono text-xs text-[#EDE6DA]/50 hover:text-[#EDE6DA] tracking-widest uppercase transition-colors"
        >
          {t('gallery.slideshowExit')}
        </button>
      </div>

      {/* Side navigation */}
      <button
        onClick={() => { goPrev(); revealControls(); }}
        className={`absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center text-[#EDE6DA]/40 hover:text-[#EDE6DA] transition-all duration-500 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Previous"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button
        onClick={() => { goNext(); revealControls(); }}
        className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center text-[#EDE6DA]/40 hover:text-[#EDE6DA] transition-all duration-500 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Next"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M9 18l6-6-6-6"/></svg>
      </button>

      {/* Bottom controls */}
      <div
        className={`absolute bottom-0 inset-x-0 z-30 px-6 md:px-10 pb-8 pt-16 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-500 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Progress bar */}
        <div className="w-full h-px bg-[#EDE6DA]/10 mb-5">
          <div
            className="h-full bg-[#EDE6DA]/50 transition-none"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="font-mono text-xs text-[#EDE6DA]/40 tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </p>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setPlaying(p => !p)}
              className="font-mono text-xs text-[#EDE6DA]/60 hover:text-[#EDE6DA] tracking-widest uppercase transition-colors flex items-center gap-2"
            >
              {playing ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  {t('gallery.slideshowPause')}
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  {t('gallery.slideshowPlay')}
                </>
              )}
            </button>
          </div>

          {current.caption && (
            <p className="font-mono text-xs text-[#EDE6DA]/40 hidden md:block max-w-xs truncate text-right">
              {current.caption}
            </p>
          )}
          {!current.caption && <div className="hidden md:block w-32" />}
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { t } = useLanguage();
  const forceIntro = searchParams.get('intro') === '1';
  const [gallery, setGallery] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [slideshow, setSlideshow] = useState(null);
  const introKey = `gallery-intro-${id}`;
  const [showIntro, setShowIntro] = useState(
    () => typeof window !== 'undefined' && sessionStorage.getItem(`gallery-intro-${id}`) !== '1'
  );

  const galleryUrl = typeof window !== 'undefined' ? window.location.href : '';

  const enterGallery = () => {
    sessionStorage.setItem(introKey, '1');
    setShowIntro(false);
  };

  const coverPhoto = gallery?.expand?.cover
    || (gallery?.cover && photos.find(p => p.id === gallery.cover))
    || photos[0]
    || null;

  const shouldShowIntro = (forceIntro || showIntro)
    && gallery
    && gallery.show_intro !== false;

  useEffect(() => {
    const load = async () => {
      try {
        const g = await pb.collection('galleries').getOne(id, { expand: 'cover' });
        setGallery(g);
        const list = await pb.collection('gallery_photos').getFullList({
          filter: `gallery = "${id}"`,
          sort: 'created',
        });
        setPhotos(list);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const downloadOriginal = async (p) => {
    if (!p.original) {
      alert(t('gallery.noOriginalAlert'));
      return;
    }
    const url = pb.files.getURL(p, p.original, { download: p.original });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = p.original;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch (err) {
      alert(t('gallery.downloadFailed', { message: err.message }));
    }
  };

  const downloadAll = async () => {
    const missingOriginals = photos.filter(p => !p.original).length;
    if (missingOriginals > 0) {
      const proceed = confirm(t('gallery.missingOriginals', { count: missingOriginals }));
      if (!proceed) return;
    }
    if (photos.every(p => !p.original)) {
      alert(t('gallery.noOriginals'));
      return;
    }
    setDownloadingAll(true);
    try {
      const res = await fetch(`${API_SERVER_URL}/gallery/${id}/download-all`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${gallery.client_name.replace(/\s+/g, '_')}_originals.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(t('gallery.zipFailed', { message: err.message }));
    } finally {
      setDownloadingAll(false);
    }
  };

  useEffect(() => {
    if (!lightbox) return;
    const idx = photos.findIndex(p => p.id === lightbox.id);
    const handler = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight' && idx < photos.length - 1) setLightbox(photos[idx + 1]);
      if (e.key === 'ArrowLeft' && idx > 0) setLightbox(photos[idx - 1]);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, photos]);

  if (loading) return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <p className="font-mono text-xs text-[#EDE6DA]/40">{t('common.loading')}</p>
    </div>
  );

  if (notFound) return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="text-center">
        <GalleryLogo />
        <p className="font-mono text-xs tracking-widest text-[#EDE6DA]/40 uppercase mt-4 mb-3">Gabriel Oliveira</p>
        <p className="font-['Instrument_Serif'] text-2xl text-[#EDE6DA]">{t('gallery.notFound')}</p>
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>{gallery.client_name} — Gabriel Oliveira</title>
        <meta name="description" content={t('gallery.privateGallery', { name: gallery.client_name })} />
      </Helmet>

      {/* Opening page */}
      {shouldShowIntro && (
        <GalleryIntro
          gallery={gallery}
          coverPhoto={coverPhoto}
          onEnter={enterGallery}
        />
      )}

      {/* Cinematic Slideshow */}
      {slideshow !== null && (
        <CinematicSlideshow
          photos={photos}
          gallery={gallery}
          startIndex={slideshow}
          onClose={() => setSlideshow(null)}
        />
      )}

      {/* Share Modal */}
      {showShare && (
        <ShareModal
          url={galleryUrl}
          clientName={gallery.client_name}
          onClose={() => setShowShare(false)}
        />
      )}

      {/* Lightbox */}
      {lightbox && (() => {
        const idx = photos.findIndex(p => p.id === lightbox.id);
        return (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
            onClick={() => setLightbox(null)}
          >
            <div className="flex items-center justify-between px-6 py-4" onClick={e => e.stopPropagation()}>
              <p className="font-mono text-xs text-[#EDE6DA]/40">
                {idx + 1} / {photos.length}
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => downloadOriginal(lightbox)}
                  disabled={!lightbox.original}
                  className="border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-1.5 hover:bg-[#EDE6DA]/10 transition-colors text-[#EDE6DA] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {lightbox.original ? t('gallery.downloadOriginal') : t('gallery.originalUnavailable')}
                </button>
                <button
                  onClick={() => setLightbox(null)}
                  className="font-mono text-xs text-[#EDE6DA]/50 hover:text-[#EDE6DA] transition-colors"
                >
                  ✕ {t('common.close')}
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative px-16" onClick={e => e.stopPropagation()}>
              {idx > 0 && (
                <button
                  onClick={() => setLightbox(photos[idx - 1])}
                  className="absolute left-4 text-[#EDE6DA]/50 hover:text-[#EDE6DA] font-mono text-xl transition-colors"
                >
                  ‹
                </button>
              )}
              <img
                key={lightbox.id}
                src={galleryFullUrl(pb, lightbox)}
                alt={lightbox.caption || gallery.client_name}
                className="max-h-[80vh] max-w-full object-contain"
              />
              {idx < photos.length - 1 && (
                <button
                  onClick={() => setLightbox(photos[idx + 1])}
                  className="absolute right-4 text-[#EDE6DA]/50 hover:text-[#EDE6DA] font-mono text-xl transition-colors"
                >
                  ›
                </button>
              )}
            </div>

            {lightbox.caption && (
              <div className="px-6 py-3 text-center" onClick={e => e.stopPropagation()}>
                <p className="font-mono text-xs text-[#EDE6DA]/50">{lightbox.caption}</p>
              </div>
            )}
          </div>
        );
      })()}

      <div className="min-h-screen bg-[#0A0A0A] text-[#EDE6DA] flex flex-col">
        {/* Header */}
        <div className="px-6 md:px-12 py-6 border-b border-[#2A2620] flex items-center justify-between gap-4 flex-wrap">
          {/* Logo + branding */}
          <div className="flex items-center gap-3">
            <GalleryLogo />
            <div>
              <p className="font-['Instrument_Serif'] text-sm text-[#EDE6DA]/80 leading-none">Gabriel Oliveira</p>
              <p className="font-mono text-[10px] text-[#EDE6DA]/30 tracking-widest uppercase leading-none mt-0.5">{t('common.photography')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <GalleryLanguageSwitcher />
            <button
              onClick={() => setShowShare(true)}
              className="flex items-center gap-2 border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/5 transition-colors text-[#EDE6DA]/70 hover:text-[#EDE6DA]"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              {t('gallery.share')}
            </button>
            {photos.length > 0 && (
              <button
                onClick={() => setSlideshow(0)}
                className="flex items-center gap-2 border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/5 transition-colors text-[#EDE6DA]/70 hover:text-[#EDE6DA]"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/></svg>
                {t('gallery.slideshow')}
              </button>
            )}
            {photos.length > 0 && (
              <button
                onClick={downloadAll}
                disabled={downloadingAll}
                className="border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/5 transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed text-[#EDE6DA]"
              >
                {downloadingAll ? t('gallery.preparing') : t('gallery.downloadAll', { count: photos.length })}
              </button>
            )}
          </div>
        </div>

        {/* Gallery title */}
        <div className="px-6 md:px-12 pt-10 pb-6">
          <h1 className="font-['Instrument_Serif'] text-4xl md:text-5xl">{gallery.client_name}</h1>
          {gallery.description && <p className="font-mono text-xs text-[#EDE6DA]/50 mt-2">{gallery.description}</p>}
          <p className="font-mono text-xs text-[#EDE6DA]/30 mt-2">{photos.length} {photos.length !== 1 ? t('common.photos') : t('common.photo')}</p>
        </div>

        {/* Photos masonry */}
        <div className="px-6 md:px-12 py-6 flex-1">
          {photos.length === 0 ? (
            <p className="font-mono text-xs text-[#EDE6DA]/30">{t('gallery.noPhotos')}</p>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {photos.map(p => (
                <div key={p.id} className="group relative break-inside-avoid cursor-pointer" onClick={() => setLightbox(p)}>
                  <img
                    src={galleryPhotoUrl(pb, p, { thumb: '800x0' })}
                    alt={p.caption || gallery.client_name}
                    className="w-full block"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center gap-2">
                    <button
                      onClick={e => { e.stopPropagation(); setLightbox(p); }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity border border-[#EDE6DA]/60 text-[#EDE6DA] font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/10"
                    >
                      {t('gallery.view')}
                    </button>
                    {p.original && (
                      <button
                        onClick={e => { e.stopPropagation(); downloadOriginal(p); }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity border border-[#EDE6DA]/40 text-[#EDE6DA]/80 font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/10"
                      >
                        {t('gallery.downloadOriginal')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-6 border-t border-[#2A2620]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="font-mono text-xs text-[#EDE6DA]/30">© 2026 Gabriel Oliveira</p>
            <div className="flex items-center gap-6">
              <a
                href="https://bielcenteio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#EDE6DA]/30 hover:text-[#EDE6DA]/60 transition-colors"
              >
                bielcenteio.com
              </a>
              <a
                href="mailto:contacto@bielcenteio.com"
                className="font-mono text-xs text-[#EDE6DA]/30 hover:text-[#EDE6DA]/60 transition-colors"
              >
                contacto@bielcenteio.com
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
