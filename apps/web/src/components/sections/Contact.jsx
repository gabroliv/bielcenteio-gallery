import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const onChange = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t('contact.errorRequired'));
      return;
    }
    setStatus('sending');
    try {
      await pb.collection('enquiries').create({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('idle');
      setError(t('contact.errorGeneric'));
    }
  };

  return (
    <section id="chapter-contact" className="relative px-6 md:px-10 py-32 md:py-48 border-t border-cream/10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('contact.label')}</p>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-9">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55 mb-4">{t('contact.subtitle')}</p>
            <Link to="/press" className="inline-block font-serif italic text-sm text-cream/55 hover:text-cream transition-colors mb-6">
              {t('pressKit.mediaLink')}
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
            <a href="mailto:contacto@bielcenteio.com" className="group inline-flex items-center gap-3 font-serif italic text-cream text-5xl md:text-7xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.03em] hover:text-cream/80 transition-colors break-all">
              contacto@bielcenteio.com
              <svg className="w-8 h-8 md:w-12 h-12 shrink-0 -translate-y-2 md:-translate-y-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-10 pt-10 border-t border-cream/10">
              <div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('contact.location')}</div>
                <a href="tel:+351934688734" className="block font-serif text-xl text-cream hover:text-cream/70 transition-colors">+351 934 688 734</a>
                <p className="mt-2 font-serif italic text-cream/70">{t('contact.lisbon')}</p>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('contact.representation')}</div>
                <p className="font-serif text-xl text-cream">Gabriel Oliveira</p>
                <p className="mt-2 font-serif italic text-cream/70 break-all">contacto@bielcenteio.com</p>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-cream/45 mb-3">{t('contact.elsewhere')}</div>
                <ul className="space-y-2">
                  <li>
                    <a href="https://instagram.com/bielcenteio" target="_blank" rel="noopener noreferrer" className="group inline-flex items-baseline gap-2 font-serif text-lg text-cream hover:text-cream/70 transition-colors">
                      <span className="text-[10px] tracking-[0.28em] uppercase text-cream/45 group-hover:text-cream/70">Instagram</span>
                      <span>@bielcenteio</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://behance.net/gabrolivc" target="_blank" rel="noopener noreferrer" className="group inline-flex items-baseline gap-2 font-serif text-lg text-cream hover:text-cream/70 transition-colors">
                      <span className="text-[10px] tracking-[0.28em] uppercase text-cream/45 group-hover:text-cream/70">Behance</span>
                      <span>gabrolivc</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-cream/10">
              <h3 className="font-serif text-2xl text-cream mb-6">{t('contact.formTitle')}</h3>
              <form onSubmit={onSubmit} className="flex flex-col gap-6 max-w-xl">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] tracking-[0.28em] uppercase text-cream/55">{t('contact.fullName')}</label>
                  <input id="name" type="text" value={form.name} onChange={onChange} placeholder={t('contact.namePlaceholder')} className="bg-transparent border border-cream/20 rounded-md p-4 text-cream focus:border-cream/60 outline-none transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] tracking-[0.28em] uppercase text-cream/55">{t('contact.emailAddress')}</label>
                  <input id="email" type="email" value={form.email} onChange={onChange} placeholder={t('contact.emailPlaceholder')} className="bg-transparent border border-cream/20 rounded-md p-4 text-cream focus:border-cream/60 outline-none transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] tracking-[0.28em] uppercase text-cream/55">{t('contact.projectDetails')}</label>
                  <textarea id="message" rows="4" value={form.message} onChange={onChange} placeholder={t('contact.messagePlaceholder')} className="bg-transparent border border-cream/20 rounded-md p-4 text-cream focus:border-cream/60 outline-none transition-colors" />
                </div>
                <button type="submit" disabled={status === 'sending'} className="self-start px-8 py-3 bg-cream text-black text-[10px] tracking-[0.28em] uppercase font-bold hover:bg-cream/90 transition-colors rounded-sm disabled:opacity-60">
                  {status === 'sending' ? t('contact.sending') : t('contact.sendMessage')}
                </button>
                {error ? <p className="font-serif italic text-sm text-red-400">{error}</p> : null}
                {status === 'sent' ? <p className="font-serif italic text-sm text-cream/80">{t('contact.success')}</p> : null}
              </form>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}>
            <p className="mt-16 font-serif italic text-cream/55 text-base md:text-lg max-w-xl">
              {t('contact.availability', { city: t('contact.lisbon') })}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
