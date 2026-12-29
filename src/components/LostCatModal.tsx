import React from 'react';
import { X } from 'lucide-react';
import { Lang } from '../types';
import { LostCat404Svg } from './illustrations/CatIllustrations';

interface LostCatModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onGoHome: () => void;
}

export const LostCatModal: React.FC<LostCatModalProps> = ({
  open,
  lang,
  onClose,
  onGoHome,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/70 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lost-cat-404-title"
    >
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-[#0D0D0D] bg-[#FFFFFF] p-6 sm:p-8 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'zh' ? '關閉 404 彩蛋視窗' : 'Close 404 modal'}
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#0D0D0D] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#FFD400] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-block rounded-full bg-[#FF4D1C] text-[#FFFFFF] px-3.5 py-1 font-mono-label text-xs font-bold -rotate-2 mb-3">
          404 · 酔い猫迷子
        </div>

        <div className="flex justify-center my-2">
          <LostCat404Svg className="w-40 h-40" />
        </div>

        <h2
          id="lost-cat-404-title"
          className="font-giant text-3xl sm:text-4xl text-[#0D0D0D] mt-2"
        >
          {lang === 'zh' ? '404｜這頁喝醉走丟了' : '404 | WANDERED OFF TIPSY'}
        </h2>

        <p className="text-sm sm:text-base text-[#0D0D0D]/75 mt-3 leading-relaxed">
          {lang === 'zh'
            ? '404｜這頁大概喝醉走丟了，先喝杯水再回首頁吧！'
            : 'Looks like this route had one too many. Grab a tall glass of water and head back home!'}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoHome();
            }}
            className="rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-6 py-3 font-mono-label font-bold text-xs uppercase pop-btn cursor-pointer"
          >
            {lang === 'zh' ? '乖乖喝水回首頁' : 'HYDRATE & GO HOME'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#ECECEC] text-[#0D0D0D] px-5 py-3 font-mono-label font-bold text-xs uppercase pop-btn cursor-pointer"
          >
            {lang === 'zh' ? '留在這頁' : 'STAY HERE'}
          </button>
        </div>
      </div>
    </div>
  );
};
