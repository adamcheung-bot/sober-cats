import React, { useState } from 'react';
import { Lang, PageId } from '../types';
import { UI_COPY } from '../data/content';
import { LogoCatSvg } from './illustrations/CatIllustrations';

interface HeaderProps {
  currentPage: PageId;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  lang,
  onChangeLang,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  // Simplified Check-In Header
  if (currentPage === 'checkin') {
    return (
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E5E5E5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 font-mono-label text-xs tracking-wider uppercase">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C] rounded-lg"
          >
            <LogoCatSvg className="w-8 h-8 shrink-0" />
            <span className="font-bold text-[#0D0D0D]">
              {UI_COPY.brandName[lang]}
            </span>
          </button>

          <div className="flex items-center gap-4 shrink-0">
            <div
              className="inline-flex items-center gap-1 border border-[#0D0D0D] rounded-full px-2 py-0.5 text-[11px]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onChangeLang('zh')}
                aria-pressed={lang === 'zh'}
                className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                  lang === 'zh' ? 'bg-[#0D0D0D] text-[#FFFFFF]' : 'text-[#0D0D0D] hover:bg-[#ECECEC]'
                }`}
              >
                中
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                  lang === 'en' ? 'bg-[#0D0D0D] text-[#FFFFFF]' : 'text-[#0D0D0D] hover:bg-[#ECECEC]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="font-bold text-[#0D0D0D] hover:text-[#FF4D1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_COPY.nav.backToSite[lang]}
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E5E5E5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8 font-mono-label text-xs tracking-wider uppercase">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C] rounded-lg"
          >
            <LogoCatSvg className="w-8 h-8 shrink-0" />
            <span className="font-bold text-sm tracking-tight text-[#0D0D0D]">
              {UI_COPY.brandName[lang]}
            </span>
          </button>

          {/* Desktop 4 Bracketed Links */}
          <nav
            aria-label={lang === 'zh' ? '主導覽列' : 'Main navigation'}
            className="hidden lg:flex items-center gap-6 text-xs text-[#0D0D0D]"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home', 'night-out-guide')}
              className="hover:text-[#FF4D1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              {UI_COPY.nav.guide[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'inside-the-tin')}
              className="hover:text-[#FF4D1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              {UI_COPY.nav.formula[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('stockists')}
              className={`hover:text-[#FF4D1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                currentPage === 'stockists' ? 'text-[#FF4D1C] font-bold' : ''
              }`}
            >
              {UI_COPY.nav.stockists[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('wholesale')}
              className={`hover:text-[#FF4D1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                currentPage === 'wholesale' ? 'text-[#FF4D1C] font-bold' : ''
              }`}
            >
              {UI_COPY.nav.wholesale[lang]}
            </button>
          </nav>

          {/* Right: [ 中 / EN ] + Pure Black CTA Pill + Mobile [ MENU ] */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-[#0D0D0D] bg-[#FFFFFF] p-0.5 text-[11px]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onChangeLang('zh')}
                aria-pressed={lang === 'zh'}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'zh'
                    ? 'bg-[#0D0D0D] text-[#FFFFFF] font-bold'
                    : 'text-[#0D0D0D] hover:bg-[#ECECEC]'
                }`}
              >
                中
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#0D0D0D] text-[#FFFFFF] font-bold'
                    : 'text-[#0D0D0D] hover:bg-[#ECECEC]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('stockists')}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-4 py-2 text-[11px] font-bold whitespace-nowrap shrink-0 pop-btn cursor-pointer"
            >
              {UI_COPY.nav.grabTin[lang]}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? lang === 'zh'
                    ? '關閉選單'
                    : 'Close menu'
                  : lang === 'zh'
                    ? '開啟選單'
                    : 'Open menu'
              }
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#0D0D0D] bg-[#FFFFFF] px-3 py-1.5 text-[11px] font-bold text-[#0D0D0D] hover:bg-[#FFD400] transition-colors cursor-pointer whitespace-nowrap"
            >
              {mobileMenuOpen ? '[ CLOSE ]' : '[ MENU ]'}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Pure White Pop Editorial Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 z-50 bg-[#FFFFFF] border-t border-[#E5E5E5] flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-label={lang === 'zh' ? '行動版選單' : 'Mobile menu'}
        >
          <div className="space-y-3">
            <div className="font-mono-label text-[11px] text-[#FF4D1C] pb-2 border-b border-[#E5E5E5]">
              {UI_COPY.jpStamp} · NAVIGATION
            </div>

            {[
              { label: UI_COPY.nav.guide[lang], action: () => handleNavClick('home', 'night-out-guide') },
              { label: UI_COPY.nav.formula[lang], action: () => handleNavClick('home', 'inside-the-tin') },
              { label: UI_COPY.nav.stockists[lang], action: () => handleNavClick('stockists') },
              { label: UI_COPY.nav.wholesale[lang], action: () => handleNavClick('wholesale') },
              {
                label: lang === 'zh' ? '[ 醉貓回報站 · 30秒打卡 ]' : '[ MORNING CHECK-IN · 30s ]',
                action: () => handleNavClick('checkin'),
              },
              {
                label: lang === 'zh' ? '[ 成分規格與 FAQ ]' : '[ SPECS & FAQ ]',
                action: () => handleNavClick('details'),
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="w-full text-left px-5 py-4 rounded-2xl border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#FFD400] font-mono-label font-bold text-sm text-[#0D0D0D] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-6 mt-6 border-t border-[#E5E5E5]">
            <button
              type="button"
              onClick={() => handleNavClick('stockists')}
              className="w-full rounded-full bg-[#0D0D0D] text-[#FFFFFF] py-3.5 px-6 font-mono-label font-bold text-sm pop-btn cursor-pointer"
            >
              {UI_COPY.hero.primaryCta[lang]}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
