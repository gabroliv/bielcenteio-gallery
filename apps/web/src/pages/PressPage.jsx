import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher.jsx';
import Colophon from '@/components/sections/Colophon.jsx';
import {
  pressPortraits,
  pressClients,
  pressContact,
  downloadImage,
  downloadAllPortraits,
  downloadTextFile,
} from '@/data/pressKit';

function CopyButton({ text, label, copiedLabel }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 px-4 py-2 border border-cream/20 text-[10px] tracking-[0.22em] uppercase text-cream/70 hover:border-cream/50 hover:text-cream transition-colors rounded-sm"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}

export default function PressPage() {
  const { t, lang } = useLanguage();
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  const bioShort = t('pressKit.bioShort');
  const bioLong = t('pressKit.bioLong');
  const services = t('pressKit.services').split('|');

  const buildBioFile = () => [
    'GABRIEL OLIVEIRA — PRESS KIT',
    '================================',
    '',
    t('pressKit.bioShort'),
    '',
    t('pressKit.bioLong'),
    '',
    `${t('pressKit.servicesLabel')}: ${services.join(' · ')}`,
    '',
    `${t('common.email')}: ${pressContact.email}`,
    `${t('pressKit.phone')}: ${pressContact.phoneDisplay}`,
    `${t('pressKit.website')}: ${pressContact.website}`,
    `Instagram: ${pressContact.instagramHandle}`,
    `Behance: ${pressContact.behanceHandle}`,
    '',
    t('pressKit.photoCreditNote'),
    '',
    `© ${new Date().getFullYear()} Gabriel Oliveira. ${t('pressKit.rightsNote')}`,
  ].join('\n');

  const onDownloadBio = () => {
    downloadTextFile(`gabriel-oliveira-press-bio-${lang}.txt`, buildBioFile());
  };

  const onDownloadPortrait = async (portrait, index) => {
    setDownloadingId(index);
    try {
      await downloadImage(portrait.src, portrait.filename);
    } catch {
      window.open(portrait.src, '_blank', 'noopener');
    } finally {
      setDownloadingId(null);
    }
  };

  const onDownloadAll = async () => {
    setDownloadingAll(true);
    setDownloadProgress({ done: 0, total: pressPortraits.length });
    try {
      await downloadAllPortraits(pressPortraits, (done, total) => {
        setDownloadProgress({ done, total });
      });
    } finally {
      setDownloadingAll(false);
      setDownloadProgress(null);
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('pressKit.pageTitle')}</title>
        <meta name="description" content={t('pressKit.pageDescription')} />
      </Helmet>

      <div className="bg-ink text-cream min-h-screen relative grain">
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/70 backdrop-blur-md border-b border-cream/10">
          <div className="grid grid-cols-3 items-center px-6 md:px-10 h-14 max-w-[1500px] mx-auto">
            <Link to="/" className="text-[10px] md:text-[11px] tracking-[0.28em] text-cream uppercase font-medium hover:text-cream/80 transition-colors">
              ← {t('pressKit.backToSite')}
            </Link>
            <p className="hidden md:block text-center text-[10px] tracking-[0.28em] uppercase text-cream/45">
              {t('pressKit.label')}
            </p>
            <div className="flex justify-end">
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <main className="pt-14">
          <section className="px-6 md:px-10 py-24 md:py-32 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-10">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.label')}</p>
              </div>
              <div className="col-span-12 md:col-span-9">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                  <h1 className="font-serif italic text-cream text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] mb-6">
                    {t('pressKit.title')}
                  </h1>
                  <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55 mb-8">
                    {t('pressKit.subtitle')}
                  </p>
                  <p className="font-serif text-lg md:text-xl text-cream/80 max-w-2xl leading-relaxed">
                    {bioShort}
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="px-6 md:px-10 py-20 md:py-28 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.bioLabel')}</p>
              </div>
              <div className="col-span-12 md:col-span-9 space-y-8">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-4">{t('pressKit.bioShortLabel')}</p>
                  <p className="font-serif text-base md:text-lg leading-relaxed text-cream/85 max-w-3xl">{bioShort}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <CopyButton text={bioShort} label={t('pressKit.copyShort')} copiedLabel={t('common.copied')} />
                  </div>
                </div>
                <div className="pt-8 border-t border-cream/10">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-4">{t('pressKit.bioLongLabel')}</p>
                  <p className="font-serif text-base md:text-lg leading-relaxed text-cream/85 max-w-3xl whitespace-pre-line">{bioLong}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <CopyButton text={bioLong} label={t('pressKit.copyLong')} copiedLabel={t('common.copied')} />
                    <button
                      type="button"
                      onClick={onDownloadBio}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-cream text-black text-[10px] tracking-[0.22em] uppercase font-bold hover:bg-cream/90 transition-colors rounded-sm"
                    >
                      {t('pressKit.downloadBio')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="px-6 md:px-10 py-20 md:py-28 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.portraitsLabel')}</p>
                <p className="mt-4 font-serif italic text-sm text-cream/55 max-w-xs leading-relaxed">
                  {t('pressKit.portraitsHint')}
                </p>
                <button
                  type="button"
                  onClick={onDownloadAll}
                  disabled={downloadingAll}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-cream text-black text-[10px] tracking-[0.22em] uppercase font-bold hover:bg-cream/90 transition-colors rounded-sm disabled:opacity-60"
                >
                  {downloadingAll
                    ? t('pressKit.downloading', { done: downloadProgress?.done ?? 0, total: downloadProgress?.total ?? pressPortraits.length })
                    : t('pressKit.downloadAllPortraits', { count: pressPortraits.length })}
                </button>
              </div>
              <div className="col-span-12 md:col-span-9">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pressPortraits.map((portrait, index) => (
                    <figure key={portrait.filename} className="group">
                      <div className="aspect-[3/4] overflow-hidden bg-cream/[0.04]">
                        <img
                          src={portrait.src}
                          alt={portrait.credit}
                          loading="lazy"
                          className="w-full h-full object-cover cinema-img transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <figcaption className="mt-3 flex items-end justify-between gap-3">
                        <span className="font-serif italic text-sm text-cream/70">{portrait.credit}</span>
                        <button
                          type="button"
                          onClick={() => onDownloadPortrait(portrait, index)}
                          disabled={downloadingId === index}
                          className="text-[10px] tracking-[0.22em] uppercase text-cream/45 hover:text-cream transition-colors disabled:opacity-50"
                        >
                          {downloadingId === index ? t('pressKit.preparing') : t('pressKit.downloadPortrait')}
                        </button>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-8 font-serif italic text-xs text-cream/45">{t('pressKit.photoCreditNote')}</p>
              </div>
            </div>
          </section>

          <section className="px-6 md:px-10 py-20 md:py-28 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.clientsLabel')}</p>
              </div>
              <div className="col-span-12 md:col-span-9">
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 font-serif text-lg text-cream/80">
                  {pressClients.map(name => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="px-6 md:px-10 py-20 md:py-28 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.servicesLabel')}</p>
              </div>
              <div className="col-span-12 md:col-span-9 flex flex-wrap gap-3">
                {services.map(service => (
                  <span
                    key={service}
                    className="px-4 py-2 border border-cream/15 font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="px-6 md:px-10 py-20 md:py-28">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('pressKit.mediaLabel')}</p>
              </div>
              <div className="col-span-12 md:col-span-9">
                <a
                  href={`mailto:${pressContact.email}`}
                  className="group inline-flex items-center gap-3 font-serif italic text-cream text-4xl md:text-6xl leading-[0.95] tracking-[-0.02em] hover:text-cream/80 transition-colors break-all"
                >
                  {pressContact.email}
                  <span className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">↗</span>
                </a>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-10 pt-10 border-t border-cream/10">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('pressKit.phone')}</p>
                    <a href={`tel:${pressContact.phone}`} className="font-serif text-xl text-cream hover:text-cream/70 transition-colors">
                      {pressContact.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('contact.location')}</p>
                    <p className="font-serif italic text-cream/70">{t('contact.lisbon')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('contact.elsewhere')}</p>
                    <ul className="space-y-2">
                      <li>
                        <a href={pressContact.instagram} target="_blank" rel="noopener noreferrer" className="font-serif text-lg text-cream hover:text-cream/70 transition-colors">
                          {pressContact.instagramHandle}
                        </a>
                      </li>
                      <li>
                        <a href={pressContact.behance} target="_blank" rel="noopener noreferrer" className="font-serif text-lg text-cream hover:text-cream/70 transition-colors">
                          {pressContact.behanceHandle}
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Colophon />
      </div>
    </>
  );
}
