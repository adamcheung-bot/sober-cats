import React from 'react';
import { Lang } from '../types';
import { UI_COPY } from '../data/content';

interface MobileStickyBarProps {
  visible: boolean;
  lang: Lang;
  onGrabTin: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  visible,
  lang,
  onGrabTin,
}) => {
  return (
    <div
      className={`md:hidden fixed bottom-3 left-3 right-3 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <div className="rounded-full bg-[#0D0D0D] text-[#FFFFFF] shadow-[0_10px_28px_rgba(13,13,13,0.28)] px-4 py-2 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2 pl-2 whitespace-nowrap">
          <span className="font-mono-label text-[10px] text-[#FFFFFF]/75 uppercase">
            {UI_COPY.mobileBar.trialLabel[lang]}
          </span>
          <span className="font-giant text-xl text-[#FFD400] tabular-nums tracking-normal">
            HK$98
          </span>
          <span className="font-mono-label text-xs text-[#A3A3A3] line-through tabular-nums">
            HK$118
          </span>
        </div>

        <button
          type="button"
          onClick={onGrabTin}
          className="rounded-full bg-[#FFD400] hover:bg-[#FF4D1C] hover:text-[#FFFFFF] text-[#0D0D0D] px-4 py-2 text-xs font-bold font-mono-label uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          {UI_COPY.mobileBar.cta[lang]}
        </button>
      </div>
    </div>
  );
};
