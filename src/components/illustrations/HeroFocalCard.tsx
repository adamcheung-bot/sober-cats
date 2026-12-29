import React, { useState } from 'react';
import { Lang } from '../../types';
import { UI_COPY } from '../../data/content';
import { DesignerBlackCatSvg } from './CatIllustrations';

interface HeroFocalCardProps {
  lang: Lang;
}

/**
 * Hero Center Vertical Focal Card
 * Straddles the Pure White upper stage & Electric Yellow lower stage.
 * Hovering or clicking toggles:
 * 1. Glossy 3D Black Cat: sober poised -> winking + rosy cheeks + tongue-out tipsy grin
 * 2. Silver Flip-Top Tin: closed -> popped open revealing 8 herbal capsules + floating "Fits any mini bag!" badge
 *
 * ============================================================================
 * [REAL PRODUCT PHOTO & 3D MASCOT REPLACEMENT SLOTS]
 * - Black Cat slot: swap <DesignerBlackCatSvg /> below with your 3D PNG <img>.
 * - Silver Tin slot: swap the silver tin container below with closed/open product <img>.
 * ============================================================================
 */
export const HeroFocalCard: React.FC<HeroFocalCardProps> = ({ lang }) => {
  const [clickedOpen, setClickedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isActive = clickedOpen || hovered;

  return (
    <div
      className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Floating speech badge when popped open */}
      <div
        data-testid="tin-open-bubble"
        className={`absolute -top-6 left-1/2 -translate-x-1/2 z-30 transition-all duration-200 ${
          isActive
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <div className="bg-[#0D0D0D] text-[#FFD400] font-mono-label text-[11px] font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-md border border-[#0D0D0D]">
          {UI_COPY.hero.tinBubble[lang]}
        </div>
      </div>

      {/* Main Vertical Focal Card */}
      <div className="rounded-[28px] border-2 border-[#0D0D0D] bg-[#FFFFFF] shadow-[0_18px_40px_rgba(13,13,13,0.14)] px-5 pt-5 pb-5 flex flex-col items-center justify-between relative overflow-hidden">
        {/* Giant Vivid Coral "TONIGHT" header inside card */}
        <div className="w-full flex items-center justify-between text-[10px] font-mono-label tracking-widest text-[#0D0D0D]/60 uppercase">
          <span>酔い猫物語</span>
          <span>60×48×16MM</span>
        </div>

        <div className="font-giant text-[3.4rem] sm:text-[3.9rem] text-[#FF4D1C] leading-[0.88] tracking-tight mt-1 select-none">
          TONIGHT
        </div>

        {/* Interactive Stage Button */}
        <button
          type="button"
          onClick={() => setClickedOpen((prev) => !prev)}
          aria-expanded={clickedOpen}
          aria-label={
            clickedOpen
              ? lang === 'zh'
                ? '闔上醉貓翻蓋小鐵盒'
                : 'Close Sober Cats flip-top tin'
              : lang === 'zh'
                ? '點我開盒！切換醉貓微醺表情並打開鐵盒'
                : 'Tap to pop open Sober Cats flip-top tin'
          }
          className="w-full flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4D1C]/40 rounded-2xl mt-1"
        >
          {/* 3D Glossy Black Cat Mascot */}
          <div className="relative -mb-4 z-10 transition-transform duration-300">
            <DesignerBlackCatSvg
              mood={isActive ? 'tipsy' : 'sober'}
              className="w-40 h-40 sm:w-44 sm:h-44"
            />
          </div>

          {/* Silver Flip-Top Tin (bottom half of focal stage) */}
          <div className="relative w-[212px] h-[112px] tin-stage mt-1">
            {/* Lower Tin Body */}
            <div className="relative z-10 w-full h-full rounded-[20px] border-2 border-[#0D0D0D] bg-gradient-to-br from-[#F2F3F4] via-[#D4D8DC] to-[#B4BAC0] p-2">
              <div className="w-full h-full rounded-[12px] border border-[#0D0D0D] bg-[#1D1D22] p-2 flex items-center justify-between gap-2">
                {/* Foil Pouch */}
                <div className="w-[40%] h-full rounded-lg bg-gradient-to-br from-[#FFFFFF] to-[#CFD5D9] border border-[#0D0D0D] flex flex-col items-center justify-center text-center px-1">
                  <span className="font-mono-label text-[8px] font-bold text-[#0D0D0D] leading-tight">
                    FOIL SEAL
                  </span>
                  <span className="font-mono-label text-[8px] font-bold text-[#4E7A5B]">
                    8 CAPS
                  </span>
                </div>
                {/* 8 Herbal Capsules */}
                <div className="w-[58%] h-full grid grid-cols-4 gap-1 items-center justify-items-center bg-[#0D0D0D]/40 rounded-lg p-1.5">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-3.5 h-7 rounded-full border border-[#0D0D0D] overflow-hidden flex flex-col"
                    >
                      <div className="h-1/2 bg-[#4E7A5B]" />
                      <div className="h-1/2 bg-[#FFFFFF]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hinged Silver Top Lid (swings open on hover/click) */}
            <div
              className={`tin-lid absolute inset-0 rounded-[20px] ${
                isActive ? 'is-open z-10' : 'z-20'
              }`}
            >
              {/* Outer Lid */}
              <div className="tin-lid-face absolute inset-0 rounded-[20px] border-2 border-[#0D0D0D] bg-gradient-to-br from-[#FAFAFB] via-[#DFE2E6] to-[#C2C8CE] p-2.5 flex items-center justify-between">
                <div className="w-full h-full rounded-[12px] border border-[#0D0D0D] bg-[#FFFFFF] px-3 py-1.5 flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-mono-label text-[8px] font-bold text-[#FF4D1C] uppercase">
                      By Wine Luxe
                    </div>
                    <div className="font-giant text-lg leading-none text-[#0D0D0D] mt-0.5">
                      SOBER CATS
                    </div>
                    <div className="font-mono-label text-[8px] font-bold text-[#4E7A5B] mt-1">
                      1+4 HERBAL · USA
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#FFD400] border border-[#0D0D0D] flex items-center justify-center shrink-0">
                    <span className="font-mono-label text-[9px] font-bold text-[#0D0D0D]">
                      8粒
                    </span>
                  </div>
                </div>
              </div>

              {/* Inner Brushed Silver Lid */}
              <div className="tin-lid-face tin-lid-inside absolute inset-0 rounded-[20px] border-2 border-[#0D0D0D] bg-gradient-to-b from-[#E4E7EA] to-[#BFC5CA] flex items-center justify-center">
                <span className="font-mono-label text-[9px] font-bold tracking-widest text-[#0D0D0D]/45">
                  MADE IN USA · cGMP
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Vivid Coral Pill Button */}
          <span className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF4D1C] text-[#FFFFFF] px-5 py-2 text-xs font-bold font-mono-label tracking-wider uppercase pop-btn">
            {isActive ? UI_COPY.hero.tinHintOpen[lang] : UI_COPY.hero.tinHintClosed[lang]}
          </span>
        </button>
      </div>
    </div>
  );
};
