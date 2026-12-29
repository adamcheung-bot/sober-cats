import React, { useState } from 'react';
import { ChevronDown, Factory, ShieldCheck } from 'lucide-react';
import { Lang, PageId } from '../types';
import { FAQ_ITEMS, INGREDIENTS, NUTRITION_ROWS } from '../data/content';

interface DetailsPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export const DetailsPage: React.FC<DetailsPageProps> = ({ lang, onNavigate }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <div className="space-y-3 max-w-2xl">
        <div className="font-mono-label text-xs font-bold text-[#4E7A5B] uppercase">
          {lang === 'zh' ? '[ 透明標示 · SPECS & FAQ ]' : '[ FULL TRANSPARENCY · SPECS & FAQ ]'}
        </div>
        <h1 className="font-giant text-4xl sm:text-6xl text-[#0D0D0D] uppercase leading-[0.95]">
          {lang === 'zh' ? '成分規格、營養標示與常見問題' : 'NUTRITION FACTS, QUALITY & FAQ'}
        </h1>
        <p className="text-base text-[#0D0D0D]/75 leading-relaxed">
          {lang === 'zh'
            ? '每一粒膠囊裝進什麼、在哪裡製造、怎麼吃最合適，都在這裡一次看清楚。'
            : 'Everything inside each capsule, where it is crafted, and answers to the questions we hear most.'}
        </p>
      </div>

      {/* Top Grid: Nutrition Facts Table + USA Quality Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rounded-[32px] border-2 border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden">
          <div className="bg-[#0D0D0D] text-[#FFFFFF] px-6 py-4 flex items-baseline justify-between gap-4">
            <h2 className="font-giant text-2xl sm:text-3xl tracking-wide">
              {lang === 'zh' ? '營養標示 NUTRITION FACTS' : 'NUTRITION FACTS'}
            </h2>
            <span className="font-mono-label text-xs font-bold text-[#FFD400] whitespace-nowrap">
              {lang === 'zh' ? '每份：1 粒膠囊' : 'PER SERVING: 1 CAPSULE'}
            </span>
          </div>

          <div className="p-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-[#0D0D0D] text-left font-mono-label text-[11px] uppercase tracking-wider text-[#0D0D0D]/60">
                  <th className="pb-2.5 font-bold">
                    {lang === 'zh' ? '營養項目' : 'NUTRIENT'}
                  </th>
                  <th className="pb-2.5 text-right font-bold">
                    {lang === 'zh' ? '每 1 粒含量' : 'PER CAPSULE'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {NUTRITION_ROWS.map((row) => (
                  <tr key={row.labelEn}>
                    <td
                      className={`py-3 ${
                        row.indent
                          ? 'pl-5 text-[#0D0D0D]/70 font-medium'
                          : 'font-bold text-[#0D0D0D]'
                      }`}
                    >
                      {lang === 'zh' ? `${row.labelZh} ${row.labelEn}` : `${row.labelEn} (${row.labelZh})`}
                    </td>
                    <td className="py-3 text-right font-mono-label font-bold text-[#0D0D0D] tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* 1+4 Active Botanical Summary */}
            <div className="mt-6 pt-5 border-t border-[#E5E5E5] space-y-2.5">
              <div className="font-mono-label text-xs font-bold text-[#4E7A5B] uppercase">
                {lang === 'zh' ? '[ 每粒 1 + 4 核心草本與營養配方 ]' : '[ 1 + 4 BOTANICAL & NUTRIENT BLEND ]'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {INGREDIENTS.map((ing) => (
                  <div
                    key={ing.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#ECECEC] px-3 py-2"
                  >
                    <span className="font-bold text-[#0D0D0D]">
                      {lang === 'zh' ? ing.nameZh : ing.nameEn}
                    </span>
                    <span className="font-mono-label font-bold text-[#4E7A5B] tabular-nums">
                      {lang === 'zh' ? ing.dosageZh : ing.dosageEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing & Quality Card */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-[32px] bg-[#4E7A5B] text-[#FFFFFF] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded-full bg-[#FFD400] text-[#0D0D0D] px-3.5 py-1 font-mono-label text-xs font-bold -rotate-2">
                MADE IN USA
              </span>
              <Factory className="w-6 h-6 text-[#FFD400]" aria-hidden="true" />
            </div>

            <div className="space-y-4">
              <div>
                <div className="font-mono-label text-[10px] font-bold text-[#FFD400] uppercase">
                  {lang === 'zh' ? '生產製造商' : 'MANUFACTURER'}
                </div>
                <div className="font-giant text-2xl tracking-wide mt-0.5">
                  VITAMINS FOR LIFE
                </div>
                <div className="text-sm text-[#FFFFFF]/85">New Jersey, USA</div>
              </div>

              <div className="pt-3 border-t border-[#FFFFFF]/25 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-mono-label text-[#FFD400] font-bold">
                    {lang === 'zh' ? '品質認證' : 'CERTIFICATION'}
                  </div>
                  <div className="font-bold mt-0.5">cGMP Certified</div>
                </div>
                <div>
                  <div className="font-mono-label text-[#FFD400] font-bold">
                    {lang === 'zh' ? '包裝規格' : 'PACKAGING'}
                  </div>
                  <div className="font-bold mt-0.5 tabular-nums">
                    {lang === 'zh' ? '8 粒 / 掌心鐵盒' : '8 Caps / Pocket Tin'}
                  </div>
                </div>
                <div>
                  <div className="font-mono-label text-[#FFD400] font-bold">
                    {lang === 'zh' ? '鐵盒尺寸' : 'DIMENSIONS'}
                  </div>
                  <div className="font-mono-label font-bold mt-0.5 tabular-nums">60 × 48 × 16 mm</div>
                </div>
                <div>
                  <div className="font-mono-label text-[#FFD400] font-bold">
                    {lang === 'zh' ? '內層保護' : 'INNER SEAL'}
                  </div>
                  <div className="font-bold mt-0.5">
                    {lang === 'zh' ? '防潮鋁箔袋封存' : 'Moisture Foil Pouch'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FFD400] p-6 flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-[#0D0D0D] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <div className="font-bold text-sm text-[#0D0D0D]">
                {lang === 'zh' ? '零糖 · 零反式脂肪 · 僅 2.6 大卡' : 'Zero Sugar · Zero Trans Fat · 2.6 kcal'}
              </div>
              <p className="text-xs text-[#0D0D0D]/80 leading-relaxed">
                {lang === 'zh'
                  ? '輕盈無多餘甜味劑負擔，飯局前後或平日日常保養皆可安心搭配開水食用。'
                  : 'Light on calories with zero added sugar—easy to pair with water before, during, or outside nights out.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('stockists')}
                className="inline-flex items-center rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-4 py-2 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
              >
                {lang === 'zh' ? '去領養一盒 (HK$98)' : 'GRAB A TIN (HK$98)'}
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* 6-Question FAQ Accordion */}
      <section className="space-y-5">
        <div className="space-y-1">
          <div className="font-mono-label text-xs font-bold text-[#FF4D1C] uppercase">
            {lang === 'zh' ? '[ FAQ · 酒友常問 6 題 ]' : '[ FAQ · FREQUENTLY ASKED ]'}
          </div>
          <h2 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D]">
            {lang === 'zh' ? '關於醉貓，你可能還想問…' : 'QUESTIONS BEFORE YOU POP THE TIN'}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#ECECEC]/70 transition-colors cursor-pointer"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono-label text-xs font-bold text-[#FF4D1C] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="font-bold text-sm sm:text-base text-[#0D0D0D]">
                      {faq.question[lang]}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#0D0D0D] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="px-5 pb-5 pt-2 text-sm text-[#0D0D0D]/80 leading-relaxed border-t border-[#E5E5E5]"
                  >
                    {faq.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
