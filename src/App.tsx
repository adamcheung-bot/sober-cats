import React, { useEffect, useRef, useState } from 'react';
import { Lang, PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { LostCatModal } from './components/LostCatModal';
import { HomePage } from './pages/HomePage';
import { StockistsPage } from './pages/StockistsPage';
import { CheckinPage } from './pages/CheckinPage';
import { WholesalePage } from './pages/WholesalePage';
import { DetailsPage } from './pages/DetailsPage';

export function App() {
  const [page, setPage] = useState<PageId>('home');
  const [lang, setLang] = useState<Lang>('zh');
  const [showcaseTab, setShowcaseTab] = useState<'guide' | 'formula'>('guide');
  const [show404, setShow404] = useState(false);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);

  // Sync HTML lang attribute for accessibility & typography
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  }, [lang]);

  // Show mobile sticky purchase bar only after scrolling past Hero on Home (or on non-checkin subpages)
  useEffect(() => {
    const handleScroll = () => {
      if (page === 'checkin' || page === 'stockists') {
        setShowMobileSticky(false);
        return;
      }
      if (page !== 'home') {
        setShowMobileSticky(window.scrollY > 180);
        return;
      }
      const heroEl = heroRef.current;
      if (!heroEl) {
        setShowMobileSticky(window.scrollY > 420);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setShowMobileSticky(rect.bottom < 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]);

  const handleNavigate = (targetPage: PageId, sectionId?: string) => {
    setPage(targetPage);
    if (sectionId === 'inside-the-tin') {
      setShowcaseTab('formula');
    } else if (sectionId === 'night-out-guide') {
      setShowcaseTab('guide');
    }
    if (sectionId) {
      // Wait for React to paint home sections if switching from another page
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0D0D0D]">
      <Header
        currentPage={page}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            heroRef={heroRef}
            showcaseTab={showcaseTab}
            onChangeShowcaseTab={setShowcaseTab}
          />
        )}
        {page === 'stockists' && (
          <StockistsPage lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'checkin' && <CheckinPage lang={lang} />}
        {page === 'wholesale' && <WholesalePage lang={lang} />}
        {page === 'details' && (
          <DetailsPage lang={lang} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={(target) => handleNavigate(target)}
        onTrigger404={() => setShow404(true)}
      />

      <MobileStickyBar
        visible={showMobileSticky}
        lang={lang}
        onGrabTin={() => handleNavigate('stockists')}
      />

      <LostCatModal
        open={show404}
        lang={lang}
        onClose={() => setShow404(false)}
        onGoHome={() => handleNavigate('home')}
      />
    </div>
  );
}

export default App;
