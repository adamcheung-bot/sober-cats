import React from 'react';
import { Lang, PageId } from '../types';
import { UI_COPY } from '../data/content';
import { LogoCatSvg } from './illustrations/CatIllustrations';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onTrigger404: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigate,
  onTrigger404,
}) => {
  return (
    <footer className="mt-20 border-t border-[#E5E5E5] bg-[#FFFFFF] text-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-left cursor-pointer"
            >
              <LogoCatSvg className="w-9 h-9" />
              <div>
                <div className="font-mono-label text-sm font-bold tracking-wider">
                  {UI_COPY.brandName[lang]}
                </div>
                <div className="font-mono-label text-[11px] text-[#FF4D1C]">
                  {UI_COPY.jpStamp} · BY WINE LUXE
                </div>
              </div>
            </button>
            <p className="text-xs sm:text-sm text-[#0D0D0D]/70 max-w-xs leading-relaxed">
              {lang === 'zh'
                ? '掌心翻蓋小鐵盒裝美國製 1+4 草本營養補充膠囊，陪你盡興小酌，也替明天留點餘裕。'
                : 'Pocket flip-top tins with 8 USA-made 1+4 botanical capsules. Built for good nights and gentler mornings.'}
            </p>
          </div>

          {/* Site Routes */}
          <div className="space-y-3 font-mono-label">
            <h2 className="text-[11px] font-bold tracking-widest text-[#0D0D0D]/50 uppercase">
              {lang === 'zh' ? '[ 站內導覽 ]' : '[ NAVIGATION ]'}
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FF4D1C] transition-colors cursor-pointer"
                >
                  {lang === 'zh' ? '品牌首頁' : 'HOME'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('stockists')}
                  className="hover:text-[#FF4D1C] transition-colors cursor-pointer"
                >
                  {lang === 'zh' ? '領養據點' : 'FIND US'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkin')}
                  className="hover:text-[#FF4D1C] transition-colors cursor-pointer"
                >
                  {lang === 'zh' ? '醉貓回報站' : 'CHECK-IN'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wholesale')}
                  className="hover:text-[#FF4D1C] transition-colors cursor-pointer"
                >
                  {lang === 'zh' ? '店家進駐' : 'STOCKISTS'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('details')}
                  className="hover:text-[#FF4D1C] transition-colors cursor-pointer"
                >
                  {lang === 'zh' ? '營養標示與 FAQ' : 'SPECS & FAQ'}
                </button>
              </li>
            </ul>
          </div>

          {/* Bracketed Social Links */}
          <div className="space-y-3 font-mono-label">
            <h2 className="text-[11px] font-bold tracking-widest text-[#0D0D0D]/50 uppercase">
              {lang === 'zh' ? '[ 社群頻道 ]' : '[ SOCIAL ]'}
            </h2>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              {[
                { label: '[ INSTAGRAM ]', href: 'https://www.instagram.com/wineluxemagazine/' },
                { label: '[ YOUTUBE ]', href: 'https://www.youtube.com/@wineluxemagazine' },
                { label: '[ WINE LUXE ]', href: 'https://www.wine-luxe.com/' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF4D1C] transition-colors whitespace-nowrap"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mandatory Bilingual Compliance Disclaimer */}
        <div className="rounded-2xl bg-[#ECECEC] p-5 sm:p-6 space-y-2">
          <div className="font-mono-label text-[11px] font-bold text-[#4E7A5B]">
            {UI_COPY.footer.disclaimerTitle[lang]}
          </div>
          <p className="text-xs leading-relaxed text-[#0D0D0D]/80">
            {UI_COPY.footer.disclaimerZh}
          </p>
          <p className="text-xs leading-relaxed text-[#0D0D0D]/65">
            {UI_COPY.footer.disclaimerEn}
          </p>
        </div>

        {/* Bottom Copyright & 404 Easter Egg */}
        <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-label text-[11px] text-[#0D0D0D]/65 pb-16 md:pb-0">
          <span>{UI_COPY.footer.copyright}</span>
          <button
            type="button"
            onClick={onTrigger404}
            className="hover:text-[#FF4D1C] transition-colors cursor-pointer font-bold"
          >
            {UI_COPY.footer.easterEgg[lang]}
          </button>
        </div>
      </div>
    </footer>
  );
};
