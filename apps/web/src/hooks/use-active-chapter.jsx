import { useEffect, useState, useMemo, useCallback } from 'react';
import { portfolio } from '@/data/portfolio.js';

export function useActiveChapter() {
  const nav = useMemo(() => {
    return portfolio.chapters.map((c) => ({
      id: c.id,
      number: c.number,
      title: c.title,
    }));
  }, []);

  const [activeId, setActiveId] = useState(nav[0]?.id || null);

  useEffect(() => {
    let ticking = false;

    const updateActiveChapter = () => {
      // Use an offset so the chapter becomes active slightly before hitting the top
      const trigger = window.scrollY + window.innerHeight * 0.35;
      let current = nav[0]?.id;

      for (const item of nav) {
        const el = document.getElementById(item.id) || document.getElementById(`chapter-${item.id}`);
        if (el && el.offsetTop <= trigger) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveChapter);
        ticking = true;
      }
    };

    // Initialize the active chapter on mount
    updateActiveChapter();

    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Cleanup event listener on unmount
    return () => window.removeEventListener('scroll', onScroll);
  }, [nav]);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id) || document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const index = nav.findIndex((c) => c.id === activeId);

  return {
    activeId,
    scrollTo,
    nav,
    index: index < 0 ? 0 : index,
    total: nav.length,
  };
}