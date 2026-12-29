import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, ShoppingBag, Store } from 'lucide-react';
import { Lang, PageId, RegionFilter } from '../types';
import { LUXE_MALL_URL, STOCKISTS } from '../data/content';
import { filterStockists } from '../utils/soberCatsLogic';

interface StockistsPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export const StockistsPage: React.FC<StockistsPageProps> = ({ lang, onNavigate }) => {
  const [region, setRegion] = useState<RegionFilter>('all');
  const filtered = filterStockists(STOCKISTS, region);

  const regionTabs: { id: RegionFilter; label: { zh: string; en: string } }[] = [
    { id: 'all', label: { zh: '[ 全部 ALL ]', en: '[ ALL HONG KONG ]' } },
    { id: 'hk-island', label: { zh: '[ 港島 HK ISLAND ]', en: '[ HK ISLAND ]' } },
    { id: 'kowloon', label: { zh: '[ 九龍 KOWLOON ]', en: '[ KOWLOON ]' } },
    { id: 'new-territories', label: { zh: '[ 新界 NEW TERRITORIES ]', en: '[ NEW TERRITORIES ]' } },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Page Header */}
      <div className="space-y-3 max-w-2xl">
        <div className="font-mono-label text-xs font-bold text-[#FF4D1C] uppercase">
          {lang === 'zh' ? '[ 領養據點 · FIND THE CAT ]' : '[ FIND THE CAT · STOCKISTS ]'}
        </div>
        <h1 className="font-giant text-4xl sm:text-6xl text-[#0D0D0D] uppercase leading-[0.95]">
          {lang === 'zh' ? '今晚就帶一隻醉貓出門' : 'WHERE TO ADOPT YOUR POCKET CAT'}
        </h1>
        <p className="text-base text-[#0D0D0D]/75 leading-relaxed">
          {lang === 'zh'
            ? '可直接透過官方商城線上下單，或到合作酒鋪與酒吧收銀台順手帶走一盒。'
            : 'Order online directly from our official storefront, or pick up a tin at participating Hong Kong wine shops and bars.'}
        </p>
      </div>

      {/* Featured Official Online Store Card: Electric Yellow */}
      <section className="rounded-[32px] bg-[#FFD400] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] text-[#FFFFFF] px-3.5 py-1 font-mono-label text-[11px] font-bold">
            <ShoppingBag className="w-3.5 h-3.5 text-[#FFD400]" aria-hidden="true" />
            <span>{lang === 'zh' ? '官方線上直營商城' : 'OFFICIAL ONLINE STORE'}</span>
          </div>

          <h2 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D]">
            LUXE is MALL {lang === 'zh' ? '官方商城' : 'OFFICIAL STOREFRONT'}
          </h2>

          <p className="text-sm sm:text-base text-[#0D0D0D]/85 leading-relaxed">
            {lang === 'zh'
              ? '每盒內含 8 粒美國 cGMP 廠房製造草本膠囊（鋁箔防潮封存），裝在 60 × 48 × 16 mm 復古翻蓋銀色小鐵盒中。'
              : 'Each pocket flip-top tin contains 8 foil-sealed botanical capsules made in a USA cGMP-certified facility.'}
          </p>

          <div className="flex flex-wrap items-baseline gap-3 pt-1">
            <span className="font-mono-label text-xs font-bold text-[#0D0D0D]/75 uppercase">
              {lang === 'zh' ? '試賣價' : 'LAUNCH PRICE'}
            </span>
            <span className="font-giant text-4xl sm:text-5xl text-[#FF4D1C] tabular-nums">
              HK$98
            </span>
            <span className="font-mono-label text-sm sm:text-base text-[#0D0D0D]/55 line-through font-bold tabular-nums">
              {lang === 'zh' ? '建議零售價 HK$118' : 'RRP HK$118'}
            </span>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <a
            href={LUXE_MALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] py-3.5 px-6 font-mono-label text-xs sm:text-sm font-bold uppercase pop-btn whitespace-nowrap"
          >
            <span>{lang === 'zh' ? '前往 LUXE is MALL 購買' : 'BUY ON LUXE IS MALL'}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('details')}
            className="w-full inline-flex items-center justify-center rounded-full bg-[#FFFFFF] border border-[#0D0D0D] text-[#0D0D0D] py-3 px-5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
          >
            {lang === 'zh' ? '查看營養標示與 FAQ' : 'SPECS & FAQ'}
          </button>
        </div>
      </section>

      {/* Offline Stockists Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-giant text-2xl sm:text-4xl text-[#0D0D0D]">
              {lang === 'zh' ? '香港線下合作據點' : 'HONG KONG STOCKISTS'}
            </h2>
            <p className="text-xs sm:text-sm text-[#0D0D0D]/65">
              {lang === 'zh'
                ? '以下為首批合作通路示意據點，方便日後直接替換正式合作酒鋪與酒吧清單。'
                : 'Sample partner retail listings below—ready to be swapped with live wine shop & bar partners.'}
            </p>
          </div>

          <span className="font-mono-label text-xs font-bold text-[#4E7A5B] tabular-nums whitespace-nowrap">
            {lang === 'zh' ? `顯示 ${filtered.length} 個據點` : `SHOWING ${filtered.length} LOCATIONS`}
          </span>
        </div>

        {/* Bracketed Region Filter Tabs */}
        <div
          className="flex flex-wrap gap-2.5"
          role="tablist"
          aria-label={lang === 'zh' ? '依香港地區篩選據點' : 'Filter stockists by region'}
        >
          {regionTabs.map((tab) => {
            const active = region === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRegion(tab.id)}
                className={`rounded-full px-4 py-2 font-mono-label text-xs font-bold border border-[#0D0D0D] transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0D0D0D] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#FFD400]'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Stockist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((loc) => (
            <article
              key={loc.id}
              className="rounded-3xl border border-[#0D0D0D] bg-[#FFFFFF] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="font-mono-label text-xs font-bold text-[#4E7A5B]">
                  [ {loc.neighborhood[lang]} ]
                </div>
                <h3 className="text-xl font-black text-[#0D0D0D]">
                  {loc.name[lang]}
                </h3>
                <div className="space-y-1.5 text-sm text-[#0D0D0D]/80">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#FF4D1C]" aria-hidden="true" />
                    <span>{loc.address[lang]}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-[#0D0D0D]/55" aria-hidden="true" />
                    <span className="font-mono-label text-xs tabular-nums">{loc.hours[lang]}</span>
                  </p>
                </div>
                <p className="font-mono-label text-xs text-[#0D0D0D]/60 pt-1">
                  {loc.note[lang]}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    loc.mapQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ECECEC] hover:bg-[#FFD400] text-[#0D0D0D] px-4 py-2 font-mono-label text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'zh' ? 'Google Maps 導航' : 'GOOGLE MAPS'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* B2B Partner Prompt */}
        <div className="rounded-3xl bg-[#0D0D0D] text-[#FFFFFF] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#FFD400] text-[#0D0D0D] flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-bold text-base sm:text-lg">
                {lang === 'zh' ? '你也經營酒鋪、酒吧或餐廳嗎？' : 'Run a bottle shop, bar, or restaurant?'}
              </div>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/70">
                {lang === 'zh'
                  ? '讓醉貓蹲在你的收銀台，成為客人結帳時會心一笑的順手加購。'
                  : 'Put a compact Sober Cats tin display right by your register.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('wholesale')}
            className="rounded-full bg-[#FF4D1C] hover:bg-[#FFD400] hover:text-[#0D0D0D] text-[#FFFFFF] px-5 py-2.5 font-mono-label text-xs font-bold uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === 'zh' ? '了解店家進駐' : 'STOCK SOBER CATS'}
          </button>
        </div>
      </section>
    </div>
  );
};
