import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import TopBar from '@/components/cinema/TopBar.jsx';
import SideIndex from '@/components/cinema/SideIndex.jsx';
import Hero from '@/components/sections/Hero.jsx';
import Chapter from '@/components/sections/Chapter.jsx';
import ChapterTwo from '@/components/sections/ChapterTwo.jsx';
import Press from '@/components/sections/Press.jsx';
import Clients from '@/components/sections/Clients.jsx';
import Studio from '@/components/sections/Studio.jsx';
import Contact from '@/components/sections/Contact.jsx';
import Colophon from '@/components/sections/Colophon.jsx';

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{t('home.title')}</title>
        <meta name="description" content={t('home.description')} />
      </Helmet>

      <div className="bg-ink text-cream min-h-screen relative grain">
        <TopBar />
        <SideIndex />

        <main>
          <Hero />
          <Chapter />
          <ChapterTwo />
          <Press />
          <Clients />
          <Studio />
          <Contact />
        </main>

        <Colophon />
      </div>
    </>
  );
}
