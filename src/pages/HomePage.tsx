import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, RotateCw } from 'lucide-react';
import {
  ConnectorFeatureId,
  Lang,
  NightOutScenarioId,
  PageId,
} from '../types';
import {
  INGREDIENTS,
  NIGHT_OUT_SCENARIOS,
  UI_COPY,
  WHAT_DO_FEATURES,
} from '../data/content';
import { stepScenario } from '../utils/soberCatsLogic';
import { HeroFocalCard } from '../components/illustrations/HeroFocalCard';
import {
  CloverSilhouetteSvg,
  DesignerBlackCatSvg,
  HeartSilhouetteSvg,
  WineGlassSilhouetteSvg,
} from '../components/illustrations/CatIllustrations';
import { BotanicalIconSvg } from '../components/illustrations/BotanicalIcons';

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageId, sectionId?: string) => void;
  heroRef: React.RefObject<HTMLElement | null>;
  showcaseTab: 'guide' | 'formula';
  onChangeShowcaseTab: (tab: 'guide' | 'formula') => void;
}

const MinimalMarquee: React.FC<{ text: string }> = ({ text }) => (
  <div
    className="w-full overflow-hidden bg-[#FFFFFF] border-y border-[#E5E5E5] py-3 select-none"
    aria-hidden="true"
  >
    <div className="animate-marquee">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="font-mono-label text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0D0D0D] whitespace-nowrap pr-4"
        >
          {text}
        </span>
      ))}
    </div>
  </div>
);

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onNavigate,
  heroRef,
  showcaseTab,
  onChangeShowcaseTab: setShowcaseTab,
}) => {
  // Section 1.3: Scroll-triggered peek + Parallax Tilt + Connector Pills
  const whatDoRef = useRef<HTMLElement | null>(null);
  const [hasPeeked, setHasPeeked] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeFeatureId, setActiveFeatureId] = useState<ConnectorFeatureId>('formula');

  // Section 1.4: Phone Frame Swiper + Formula Flip Cards
  const [scenario, setScenario] = useState<NightOutScenarioId>('pregame');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = whatDoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasPeeked(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasPeeked(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleWhatDoMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(nx * 18),
      y: Math.round(ny * 10),
    });
  };

  const activeFeature =
    WHAT_DO_FEATURES.find((f) => f.id === activeFeatureId) ?? WHAT_DO_FEATURES[0];
  const leftFeatures = WHAT_DO_FEATURES.filter((f) => f.side === 'left');
  const rightFeatures = WHAT_DO_FEATURES.filter((f) => f.side === 'right');

  const activeScenario = NIGHT_OUT_SCENARIOS[scenario];

  const toggleFlipCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      {/* ===================================================================
          SECTION 1.1: HERO — GIANT SOBER CATS × ELECTRIC YELLOW STAGE × TONIGHT FOCAL CARD
      =================================================================== */}
      <section ref={heroRef} className="w-full bg-[#FFFFFF] pt-4 sm:pt-8 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 relative">
          {/* Upper Pure White Giant Condensed Title Layer (partially overlapped at bottom by yellow stage) */}
          <div className="relative z-0 text-center overflow-hidden select-none pb-2 sm:pb-0">
            <h1 className="font-giant text-[20vw] sm:text-[15.5vw] lg:text-[12.2rem] font-black text-[#0D0D0D] leading-[0.82] tracking-[-0.03em] uppercase whitespace-nowrap translate-y-2 sm:translate-y-4">
              SOBER CATS
            </h1>
          </div>

          {/* Lower Electric Yellow Rounded Stage (unclipped outer wrapper so focal card can straddle boundary) */}
          <div className="relative z-10 rounded-[28px] sm:rounded-[36px] bg-[#FFD400] px-5 sm:px-10 pt-6 pb-8 sm:py-10">
            {/* Clipped backdrop layer for drifting flat geometric silhouettes */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute top-6 left-[8%] animate-drift-a opacity-90">
                <CloverSilhouetteSvg className="w-10 h-10 sm:w-14 sm:h-14" />
              </div>
              <div className="hidden sm:block absolute bottom-7 left-[24%] animate-drift-b opacity-90">
                <HeartSilhouetteSvg className="w-9 h-9 sm:w-11 sm:h-11" />
              </div>
              <div className="absolute top-10 right-[10%] animate-drift-b opacity-90">
                <WineGlassSilhouetteSvg className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <div className="hidden sm:block absolute bottom-10 right-[22%] animate-drift-c opacity-90">
                <CloverSilhouetteSvg className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div className="hidden md:block absolute top-6 left-[29%] animate-drift-c opacity-85">
                <HeartSilhouetteSvg className="w-8 h-8" />
              </div>
            </div>

            {/* 3-Column Layout inside Yellow Stage: Left Copy/CTA | Center Straddling Focal Card | Right Mono Specs */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Mono intro + Pure Black Pill CTA */}
              <div className="order-2 lg:order-1 lg:col-span-4 space-y-5">
                <div className="font-mono-label text-[11px] font-bold tracking-widest text-[#0D0D0D]/75 uppercase">
                  酔い猫物語 · POCKET NIGHT-OUT ALLY
                </div>
                <p className="font-mono-label text-xs sm:text-[13px] leading-relaxed text-[#0D0D0D] font-bold max-w-sm">
                  {UI_COPY.hero.leftIntro[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('stockists')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-6 py-3.5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer whitespace-nowrap"
                  >
                    <span>{UI_COPY.hero.primaryCta[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'night-out-guide')}
                    className="inline-flex items-center rounded-full border border-[#0D0D0D] bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#0D0D0D] px-4 py-3 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer whitespace-nowrap"
                  >
                    {UI_COPY.hero.secondaryCta[lang]}
                  </button>
                </div>
              </div>

              {/* Center: Vertical Focal Card straddling upper white/yellow boundary */}
              <div className="order-1 lg:order-2 lg:col-span-4 lg:-mt-20">
                <HeroFocalCard lang={lang} />
              </div>

              {/* Right: Mono Technical Specs */}
              <div className="order-3 lg:col-span-4 flex flex-col lg:items-end lg:text-right space-y-4">
                <div className="font-mono-label text-xs leading-relaxed font-bold text-[#0D0D0D] max-w-xs">
                  {UI_COPY.hero.rightSpecs}
                </div>
                <div className="flex flex-wrap lg:justify-end gap-2">
                  <span className="rounded-full bg-[#4E7A5B] text-[#FFFFFF] px-3 py-1 font-mono-label text-[10px] font-bold">
                    1+4 BOTANICAL
                  </span>
                  <span className="rounded-full bg-[#FFFFFF] text-[#0D0D0D] border border-[#0D0D0D] px-3 py-1 font-mono-label text-[10px] font-bold tabular-nums">
                    2.6 KCAL · 0G SUGAR
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 1.2: MINIMAL DOUBLE-LINE MARQUEE DIVIDER
      =================================================================== */}
      <MinimalMarquee text={UI_COPY.marqueeText} />

      {/* ===================================================================
          SECTION 1.3: SCROLL-TRIGGERED PEEK — WHAT [BLACK CAT] DO
      =================================================================== */}
      <section
        ref={whatDoRef}
        onMouseMove={handleWhatDoMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 2 Connector Pills */}
          <div className="order-2 lg:order-1 lg:col-span-3 flex flex-row lg:flex-col flex-wrap justify-center lg:items-end gap-4">
            {leftFeatures.map((feat) => {
              const active = activeFeatureId === feat.id;
              return (
                <div key={feat.id} className="flex items-center">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFeatureId(feat.id)}
                    className={`rounded-full px-4 py-2.5 font-mono-label text-xs font-bold whitespace-nowrap pop-btn cursor-pointer border border-[#0D0D0D] ${
                      active
                        ? 'bg-[#FF4D1C] text-[#FFFFFF]'
                        : 'bg-[#0D0D0D] text-[#FFFFFF] hover:bg-[#FF4D1C]'
                    }`}
                  >
                    {feat.pill[lang]}
                  </button>
                  <span
                    className="hidden lg:block w-10 xl:w-14 h-[1px] bg-[#0D0D0D]"
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>

          {/* Center 3-Line Giant Stack + Electric Yellow Box + Scroll-Triggered Peeking Black Cat */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center text-center relative">
            <div className="self-start sm:ml-6 mb-2 flex items-center gap-2 font-mono-label text-xs font-bold text-[#0D0D0D]">
              <span className="text-lg leading-none">{UI_COPY.whatDo.kicker.slice(0, 3)}</span>
              <span>{UI_COPY.whatDo.kicker.slice(4)}</span>
            </div>

            <div className="font-giant text-6xl sm:text-7xl lg:text-[5.5rem] text-[#0D0D0D] leading-[0.88] tracking-tight uppercase">
              {UI_COPY.whatDo.line1}
            </div>

            {/* Middle Line: Yellow Box with Scroll-Triggered Peeking Black Cat & Vivid Coral Text */}
            <div className="relative my-3 w-full max-w-[360px] flex flex-col items-center">
              {/* Peeking 3D Black Cat emerging above yellow box (entrance animation outer, mouse parallax inner) */}
              <div
                className={`relative -mb-10 z-10 pointer-events-none ${
                  hasPeeked ? 'animate-peek-cat' : 'opacity-0 translate-y-12'
                }`}
              >
                <div
                  className="transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                  }}
                >
                  <DesignerBlackCatSvg
                    mood={activeFeature.catMood}
                    className="w-36 h-36 sm:w-44 sm:h-44"
                  />
                </div>
              </div>

              {/* Electric Yellow Rounded Box */}
              <div className="relative z-20 w-full rounded-[24px] bg-[#FFD400] px-4 py-4 sm:py-5 shadow-[0_12px_28px_rgba(255,212,0,0.35)]">
                <div className="font-giant text-5xl sm:text-6xl lg:text-[4.6rem] text-[#FF4D1C] leading-[0.88] tracking-tight uppercase">
                  {UI_COPY.whatDo.line2}
                </div>
              </div>
            </div>

            <div className="font-giant text-6xl sm:text-7xl lg:text-[5.5rem] text-[#0D0D0D] leading-[0.88] tracking-tight uppercase">
              {UI_COPY.whatDo.line3}
            </div>
          </div>

          {/* Right 2 Connector Pills */}
          <div className="order-3 lg:col-span-3 flex flex-row lg:flex-col flex-wrap justify-center lg:items-start gap-4">
            {rightFeatures.map((feat) => {
              const active = activeFeatureId === feat.id;
              return (
                <div key={feat.id} className="flex items-center">
                  <span
                    className="hidden lg:block w-10 xl:w-14 h-[1px] bg-[#0D0D0D]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFeatureId(feat.id)}
                    className={`rounded-full px-4 py-2.5 font-mono-label text-xs font-bold whitespace-nowrap pop-btn cursor-pointer border border-[#0D0D0D] ${
                      active
                        ? 'bg-[#FF4D1C] text-[#FFFFFF]'
                        : 'bg-[#0D0D0D] text-[#FFFFFF] hover:bg-[#FF4D1C]'
                    }`}
                  >
                    {feat.pill[lang]}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Connector Pill Detail Card */}
        <div
          data-testid="what-do-detail"
          className="mt-10 max-w-2xl mx-auto rounded-2xl border border-[#0D0D0D] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="font-mono-label text-[11px] font-bold text-[#FF4D1C] uppercase">
              [ {activeFeature.pill[lang]} ]
            </div>
            <h2 className="font-bold text-lg sm:text-xl text-[#0D0D0D]">
              {activeFeature.title[lang]}
            </h2>
            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed">
              {activeFeature.desc[lang]}
            </p>
          </div>
          <span className="font-mono-label text-[10px] text-[#0D0D0D]/55 whitespace-nowrap shrink-0">
            {UI_COPY.whatDo.hint[lang]}
          </span>
        </div>
      </section>

      {/* Minimal Double-Line Marquee Transition */}
      <MinimalMarquee text={UI_COPY.marqueeText} />

      {/* ===================================================================
          SECTION 1.4: LIGHT GRAY SHOWCASE (#ECECEC rounded-[32px])
          Tab 01: Night-Out Guide Phone-Frame Swiper | Tab 02: 1+4 Flip Cards
      =================================================================== */}
      <section
        id="night-out-guide"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20"
      >
        {/* Anchor target for #inside-the-tin */}
        <div id="inside-the-tin" className="scroll-mt-24" />

        <div className="rounded-[32px] bg-[#ECECEC] p-5 sm:p-10 space-y-8">
          {/* Top 2 Segmented Tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-3"
            role="tablist"
            aria-label={lang === 'zh' ? '互動展示切換' : 'Showcase mode'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'guide'}
              onClick={() => setShowcaseTab('guide')}
              className={`rounded-full px-5 py-2.5 font-mono-label text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                showcaseTab === 'guide'
                  ? 'bg-[#0D0D0D] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#0D0D0D] border border-[#0D0D0D] hover:bg-[#FFD400]'
              }`}
            >
              {UI_COPY.showcase.tabGuide[lang]}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'formula'}
              onClick={() => setShowcaseTab('formula')}
              className={`rounded-full px-5 py-2.5 font-mono-label text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                showcaseTab === 'formula'
                  ? 'bg-[#0D0D0D] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#0D0D0D] border border-[#0D0D0D] hover:bg-[#FFD400]'
              }`}
            >
              {UI_COPY.showcase.tabFormula[lang]}
            </button>
          </div>

          {/* TAB 01: PHONE-FRAME NIGHT-OUT GUIDE SWIPER */}
          {showcaseTab === 'guide' && (
            <div className="space-y-6">
              {/* Quick scenario pills */}
              <div className="flex flex-wrap justify-center gap-2">
                {(['pregame', 'latenight', 'daily'] as NightOutScenarioId[]).map((id) => {
                  const active = scenario === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setScenario(id)}
                      className={`rounded-full px-4 py-1.5 font-mono-label text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#FFD400] text-[#0D0D0D] border border-[#0D0D0D]'
                          : 'bg-[#FFFFFF]/70 text-[#0D0D0D]/75 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      {NIGHT_OUT_SCENARIOS[id].tabLabel[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Minimal White Phone-Frame Card with Peeking 3D Black Cat Sticker */}
              <div className="relative max-w-xl mx-auto pt-8">
                {/* 3D Black Cat Sticker Peeking Over Top Edge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                  <DesignerBlackCatSvg
                    mood={activeScenario.catMood}
                    className="w-28 h-28 sm:w-32 sm:h-32"
                  />
                </div>

                <div className="rounded-[28px] border-2 border-[#0D0D0D] bg-[#FFFFFF] px-6 sm:px-10 pt-24 pb-8 shadow-[0_14px_30px_rgba(13,13,13,0.08)] text-center space-y-4">
                  <div className="inline-block rounded-full bg-[#FF4D1C] text-[#FFFFFF] px-4 py-1 font-mono-label text-xs font-bold">
                    {activeScenario.dosage[lang]}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#0D0D0D]">
                    {activeScenario.title[lang]}
                  </h3>

                  <p className="text-sm sm:text-base text-[#0D0D0D]/80 leading-relaxed max-w-md mx-auto">
                    {activeScenario.copy[lang]}
                  </p>

                  <div className="pt-3 border-t border-[#E5E5E5] font-mono-label text-xs font-bold text-[#4E7A5B]">
                    {activeScenario.tip[lang]}
                  </div>

                  {/* Prev / Next Swipe Controls */}
                  <div className="pt-3 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setScenario((prev) => stepScenario(prev, -1))}
                      aria-label={lang === 'zh' ? '上一張吃法卡片' : 'Previous scenario'}
                      className="w-10 h-10 rounded-full border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#FFD400] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <span className="font-mono-label text-xs font-bold text-[#0D0D0D]/60 tabular-nums">
                      {scenario === 'pregame' ? '01 / 03' : scenario === 'latenight' ? '02 / 03' : '03 / 03'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setScenario((prev) => stepScenario(prev, 1))}
                      aria-label={lang === 'zh' ? '下一張吃法卡片' : 'Next scenario'}
                      className="w-10 h-10 rounded-full border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#FFD400] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-center font-mono-label text-xs text-[#0D0D0D]/70">
                {UI_COPY.showcase.nightOutFootnote[lang]}
              </p>
            </div>
          )}

          {/* TAB 02: 1+4 BOTANICAL FLIP CARDS */}
          {showcaseTab === 'formula' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {INGREDIENTS.map((item) => {
                  const isFlipped = !!flippedCards[item.id];
                  const isHero = item.role === 'hero';
                  return (
                    <div key={item.id} className="flip-perspective h-[268px]">
                      <button
                        type="button"
                        onClick={() => toggleFlipCard(item.id)}
                        aria-pressed={isFlipped}
                        aria-label={`${item.nameZh} ${item.nameEn} — ${
                          isFlipped
                            ? UI_COPY.showcase.tapToReturn[lang]
                            : UI_COPY.showcase.tapToFlip[lang]
                        }`}
                        className="w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4D1C]/40 rounded-2xl"
                      >
                        <div className={`flip-inner relative w-full h-full ${isFlipped ? 'is-flipped' : ''}`}>
                          {/* FRONT */}
                          <div
                            className={`flip-face absolute inset-0 rounded-2xl border border-[#0D0D0D] p-5 flex flex-col justify-between ${
                              isHero ? 'bg-[#FFD400]' : 'bg-[#FFFFFF]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <BotanicalIconSvg id={item.id} className="w-12 h-12" />
                              <span
                                className={`font-mono-label text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isHero
                                    ? 'bg-[#0D0D0D] text-[#FFFFFF]'
                                    : 'bg-[#4E7A5B] text-[#FFFFFF]'
                                }`}
                              >
                                {isHero
                                  ? lang === 'zh'
                                    ? '1 主力'
                                    : '1 LEAD'
                                  : lang === 'zh'
                                    ? '+4 隊友'
                                    : '+4 ALLY'}
                              </span>
                            </div>

                            <div className="space-y-1">
                              <div className="font-bold text-lg leading-tight text-[#0D0D0D]">
                                {lang === 'zh' ? item.nameZh : item.nameEn}
                              </div>
                              <div className="font-mono-label text-[11px] text-[#0D0D0D]/60">
                                {lang === 'zh' ? item.nameEn : item.nameZh}
                              </div>
                              <p className="text-xs text-[#0D0D0D]/80 leading-snug pt-1">
                                {item.frontHighlight[lang]}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-[#0D0D0D]/15 flex items-center justify-between font-mono-label text-[11px] font-bold text-[#FF4D1C]">
                              <span>{UI_COPY.showcase.tapToFlip[lang]}</span>
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                          </div>

                          {/* BACK */}
                          <div className="flip-face flip-face-back absolute inset-0 rounded-2xl border border-[#0D0D0D] bg-[#0D0D0D] text-[#FFFFFF] p-5 flex flex-col justify-between">
                            <div>
                              <div className="font-mono-label text-[11px] font-bold text-[#FFD400] uppercase">
                                {lang === 'zh' ? item.nameZh : item.nameEn}
                              </div>
                              <div className="font-giant text-3xl text-[#FFFFFF] mt-2 tabular-nums">
                                {lang === 'zh' ? item.dosageZh : item.dosageEn}
                              </div>
                            </div>

                            <p className="text-xs leading-relaxed text-[#FFFFFF]/85">
                              {item.backRole[lang]}
                            </p>

                            <div className="pt-2 border-t border-[#FFFFFF]/20 flex items-center justify-between font-mono-label text-[11px] font-bold text-[#FFD400]">
                              <span>{UI_COPY.showcase.tapToReturn[lang]}</span>
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Tilted Trust Stamps + Link to Details Page */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full bg-[#4E7A5B] text-[#FFFFFF] px-4 py-1.5 font-mono-label text-xs font-bold -rotate-2">
                    MADE IN USA
                  </span>
                  <span className="rounded-full bg-[#FFD400] text-[#0D0D0D] border border-[#0D0D0D] px-4 py-1.5 font-mono-label text-xs font-bold rotate-2">
                    cGMP CERTIFIED
                  </span>
                  <span className="rounded-full bg-[#FFFFFF] text-[#0D0D0D] border border-[#0D0D0D] px-4 py-1.5 font-mono-label text-xs font-bold -rotate-1 tabular-nums">
                    2.6 KCAL · 0 SUGAR
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('details')}
                  className="font-mono-label text-xs sm:text-sm font-bold text-[#0D0D0D] hover:text-[#FF4D1C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {UI_COPY.showcase.detailsCta[lang]}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          SECTION 1.5: BRAND ORIGIN STORY (MINIMAL 2-COLUMN EDITORIAL)
      =================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Giant Condensed Headline */}
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono-label text-xs font-bold text-[#FF4D1C]">
              {UI_COPY.story.sectionLabel[lang]}
            </div>
            <h2 className="font-giant text-4xl sm:text-5xl lg:text-6xl text-[#0D0D0D] leading-[0.95] uppercase">
              {UI_COPY.story.giantTitle[lang]}
            </h2>
          </div>

          {/* Right: Story + Electric Yellow Quote Callout Bar */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#0D0D0D]/85 leading-relaxed">
              {UI_COPY.story.body[lang]}
            </p>

            <figure className="rounded-2xl bg-[#FFD400] p-6 sm:p-7 space-y-3">
              <blockquote className="text-base sm:text-xl font-bold leading-snug text-[#0D0D0D]">
                {UI_COPY.story.quote[lang]}
              </blockquote>
              <figcaption className="font-mono-label text-xs font-bold text-[#0D0D0D]/80">
                —— {UI_COPY.story.quoteAuthor[lang]}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 1.6: 3-IN-1 ACTION HUB (BUY / CHECK-IN / WHOLESALE)
      =================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="space-y-2 mb-8">
          <div className="font-mono-label text-xs font-bold text-[#0D0D0D]/60">
            {UI_COPY.hub.sectionLabel[lang]}
          </div>
          <h2 className="font-giant text-3xl sm:text-5xl text-[#0D0D0D] uppercase">
            {UI_COPY.hub.title[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Adopt a Tin (White + Black Border + Vivid Coral Tag) */}
          <div className="rounded-[28px] border-2 border-[#0D0D0D] bg-[#FFFFFF] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-block font-mono-label text-xs font-bold text-[#FF4D1C]">
                {UI_COPY.hub.cards[0].tag[lang]}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#0D0D0D] leading-snug">
                {UI_COPY.hub.cards[0].title[lang]}
              </h3>
              <p className="text-sm text-[#0D0D0D]/75 leading-relaxed">
                {UI_COPY.hub.cards[0].desc[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('stockists')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] py-3.5 px-5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
            >
              <span>{UI_COPY.hub.cards[0].cta[lang]}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Card 2: Morning Check-In (Electric Yellow) */}
          <div className="rounded-[28px] bg-[#FFD400] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-block font-mono-label text-xs font-bold text-[#0D0D0D]">
                {UI_COPY.hub.cards[1].tag[lang]}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#0D0D0D] leading-snug">
                {UI_COPY.hub.cards[1].title[lang]}
              </h3>
              <p className="text-sm text-[#0D0D0D]/85 leading-relaxed">
                {UI_COPY.hub.cards[1].desc[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('checkin')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] py-3.5 px-5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
            >
              <span>{UI_COPY.hub.cards[1].cta[lang]}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Card 3: Wholesale Partner (Pure Black) */}
          <div className="rounded-[28px] bg-[#0D0D0D] text-[#FFFFFF] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-block font-mono-label text-xs font-bold text-[#FFD400]">
                {UI_COPY.hub.cards[2].tag[lang]}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] leading-snug">
                {UI_COPY.hub.cards[2].title[lang]}
              </h3>
              <p className="text-sm text-[#FFFFFF]/75 leading-relaxed">
                {UI_COPY.hub.cards[2].desc[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('wholesale')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD400] hover:bg-[#FF4D1C] hover:text-[#FFFFFF] text-[#0D0D0D] py-3.5 px-5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
            >
              <span>{UI_COPY.hub.cards[2].cta[lang]}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
