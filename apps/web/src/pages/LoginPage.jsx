import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { GalleryLanguageSwitcher } from '@/components/LanguageSwitcher.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch {
      setError(t('login.invalidCredentials'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('login.title')}</title>
        <meta name="description" content={t('login.description')} />
      </Helmet>
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6">
        <div className="absolute top-6 right-6">
          <GalleryLanguageSwitcher />
        </div>
        <div className="w-full max-w-sm">
          <p className="font-mono text-xs tracking-widest text-[#EDE6DA]/40 uppercase mb-8">Gabriel Oliveira</p>
          <h1 className="font-['Instrument_Serif'] text-3xl text-[#EDE6DA] mb-8">{t('login.signIn')}</h1>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs tracking-widest text-[#EDE6DA]/50 uppercase mb-2">{t('common.email')}</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-transparent border border-[#2A2620] text-[#EDE6DA] px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#EDE6DA]/40" />
            </div>
            <div>
              <label className="block font-mono text-xs tracking-widest text-[#EDE6DA]/50 uppercase mb-2">{t('login.password')}</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-transparent border border-[#2A2620] text-[#EDE6DA] px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#EDE6DA]/40" />
            </div>
            {error && <p className="font-mono text-xs text-red-400">{error}</p>}
            <button type="submit" disabled={loading} className="w-full border border-[#EDE6DA]/30 text-[#EDE6DA] font-mono text-xs tracking-widest uppercase py-3 hover:bg-[#EDE6DA]/5 transition-colors disabled:opacity-50">
              {loading ? t('login.signingIn') : t('login.signIn')}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
