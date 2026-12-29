import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Beer,
  Check,
  Copy,
  ExternalLink,
  Flame,
  GlassWater,
  Martini,
  RotateCcw,
  Wine,
} from 'lucide-react';
import { CheckinState, DrinkOptionId, Lang, TimingOptionId } from '../types';
import {
  CHECKIN_DRINK_OPTIONS,
  CHECKIN_MOOD_LABELS,
  CHECKIN_TIMING_OPTIONS,
  LUXE_MALL_URL,
} from '../data/content';
import {
  canAdvanceCheckinStep,
  getCheckinRewardCode,
  toggleDrinkSelection,
} from '../utils/soberCatsLogic';
import { DesignerBlackCatSvg, MoodCatFaceSvg } from '../components/illustrations/CatIllustrations';

interface CheckinPageProps {
  lang: Lang;
}

const DRINK_ICONS: Record<DrinkOptionId, React.ReactNode> = {
  wine: <Wine className="w-5 h-5" aria-hidden="true" />,
  beer: <Beer className="w-5 h-5" aria-hidden="true" />,
  cocktails: <Martini className="w-5 h-5" aria-hidden="true" />,
  spirits: <Flame className="w-5 h-5" aria-hidden="true" />,
  mixed: <GlassWater className="w-5 h-5" aria-hidden="true" />,
};

export const CheckinPage: React.FC<CheckinPageProps> = ({ lang }) => {
  const [state, setState] = useState<CheckinState>({
    step: 1,
    drinks: [],
    timing: null,
    rating: null,
    note: '',
  });
  const [copied, setCopied] = useState(false);

  const rewardCode = getCheckinRewardCode();
  const canContinue = canAdvanceCheckinStep(state);

  const handleDrinkToggle = (drink: DrinkOptionId) => {
    setState((prev) => ({
      ...prev,
      drinks: toggleDrinkSelection(prev.drinks, drink),
    }));
  };

  const handleTimingSelect = (timing: TimingOptionId) => {
    setState((prev) => ({ ...prev, timing }));
  };

  const handleRatingSelect = (rating: number) => {
    setState((prev) => ({ ...prev, rating }));
  };

  const handleNext = () => {
    if (!canContinue) return;
    setState((prev) => ({
      ...prev,
      step: Math.min(4, prev.step + 1) as CheckinState['step'],
    }));
  };

  const handleBack = () => {
    setState((prev) => ({
      ...prev,
      step: Math.max(1, prev.step - 1) as CheckinState['step'],
    }));
  };

  const handleReset = () => {
    setCopied(false);
    setState({ step: 1, drinks: [], timing: null, rating: null, note: '' });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(rewardCode);
    } catch {
      // Clipboard API may be unavailable in restricted sandboxes
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const progressPercent = state.step === 4 ? 100 : Math.round((state.step / 3) * 100);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-[32px] border-2 border-[#0D0D0D] bg-[#FFFFFF] p-6 sm:p-8 space-y-6 shadow-[0_14px_34px_rgba(13,13,13,0.08)]">
        {/* Progress Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono-label text-xs font-bold text-[#0D0D0D]">
            <span className="text-[#FF4D1C]">
              {lang === 'zh' ? '[ 酔い猫回報站 · 30秒微醺日記 ]' : '[ SOBER CATS · 30s CHECK-IN ]'}
            </span>
            <span className="tabular-nums">
              {state.step === 4
                ? lang === 'zh'
                  ? 'DONE!'
                  : 'DONE!'
                : `${state.step} / 3`}
            </span>
          </div>

          <div className="w-full h-3 rounded-full border border-[#0D0D0D] bg-[#ECECEC] overflow-hidden">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-[#FFD400] transition-all duration-300"
            />
          </div>
        </div>

        {/* STEP 1 */}
        {state.step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h1 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D] uppercase">
                {lang === 'zh' ? '昨晚喝了什麼？' : 'WHAT WAS IN YOUR GLASS?'}
              </h1>
              <p className="text-sm text-[#0D0D0D]/70">
                {lang === 'zh'
                  ? '可複選，誠實回報給你的酒友貓知道！'
                  : 'Pick as many as apply—zero judgment from the cat.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CHECKIN_DRINK_OPTIONS.map((opt) => {
                const selected = state.drinks.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleDrinkToggle(opt.id)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border border-[#0D0D0D] px-4 py-3.5 text-left font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#FFD400] text-[#0D0D0D]'
                        : 'bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#ECECEC]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm sm:text-base">
                      {DRINK_ICONS[opt.id]}
                      <span>{opt.label[lang]}</span>
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full border border-[#0D0D0D] flex items-center justify-center shrink-0 ${
                        selected ? 'bg-[#0D0D0D] text-[#FFFFFF]' : 'bg-[#FFFFFF]'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {state.step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h1 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D] uppercase">
                {lang === 'zh' ? '什麼時候吃醉貓？' : 'WHEN DID YOU TAKE IT?'}
              </h1>
              <p className="text-sm text-[#0D0D0D]/70">
                {lang === 'zh'
                  ? '幫我們紀錄大家最習慣的酒局節奏。'
                  : 'Select the timing that matched your night.'}
              </p>
            </div>

            <div className="space-y-3">
              {CHECKIN_TIMING_OPTIONS.map((opt) => {
                const selected = state.timing === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleTimingSelect(opt.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-2xl border border-[#0D0D0D] px-4 py-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#0D0D0D] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#ECECEC]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm sm:text-base">{opt.label[lang]}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          selected ? 'text-[#FFFFFF]/75' : 'text-[#0D0D0D]/60'
                        }`}
                      >
                        {opt.sub[lang]}
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                        selected
                          ? 'border-[#FFD400] bg-[#FFD400] text-[#0D0D0D]'
                          : 'border-[#0D0D0D] bg-[#FFFFFF]'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {state.step === 3 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h1 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D] uppercase">
                {lang === 'zh' ? '今天早上狀態如何？' : 'MORNING VIBE CHECK'}
              </h1>
              <p className="text-sm text-[#0D0D0D]/70">
                {lang === 'zh'
                  ? '點選最貼近你此刻狀態的醉貓表情（1 至 5 分）。'
                  : 'Tap the cat face that best describes your morning vibe (1 to 5).'}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((level) => {
                const selected = state.rating === level;
                return (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={selected}
                    aria-label={`${level} / 5 — ${CHECKIN_MOOD_LABELS[level - 1][lang]}`}
                    onClick={() => handleRatingSelect(level)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#0D0D0D] py-3 px-1 transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#FFD400] -translate-y-1'
                        : 'bg-[#FFFFFF] hover:bg-[#ECECEC]'
                    }`}
                  >
                    <MoodCatFaceSvg level={level} className="w-10 h-10 sm:w-12 sm:h-12" />
                    <span className="font-mono-label text-xs font-bold tabular-nums">{level}</span>
                  </button>
                );
              })}
            </div>

            {state.rating !== null && (
              <div className="rounded-xl bg-[#FFD400] px-4 py-2.5 text-center font-mono-label text-xs font-bold text-[#0D0D0D]">
                {state.rating} / 5 · {CHECKIN_MOOD_LABELS[state.rating - 1][lang]}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="checkin-note"
                className="block font-mono-label text-xs font-bold text-[#0D0D0D]/75"
              >
                {lang === 'zh'
                  ? '一句微醺心得（選填）'
                  : 'LEAVE A QUICK NOTE (OPTIONAL)'}
              </label>
              <textarea
                id="checkin-note"
                rows={3}
                value={state.note}
                onChange={(e) => setState((prev) => ({ ...prev, note: e.target.value }))}
                placeholder={
                  lang === 'zh'
                    ? '例如：昨天品了四支紅酒，今天早起開會好輕鬆！'
                    : 'e.g., Four glasses of Pinot last night and still made my 9 AM coffee!'
                }
                className="w-full rounded-2xl border border-[#0D0D0D] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0D0D0D] placeholder:text-[#0D0D0D]/35 focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
              />
            </div>
          </div>
        )}

        {/* STEP 4: COMPLETION */}
        {state.step === 4 && (
          <div className="text-center space-y-5 py-2">
            <div className="flex justify-center">
              <DesignerBlackCatSvg mood="cheer" className="w-44 h-44" />
            </div>

            <div className="space-y-2">
              <div className="inline-block rounded-full bg-[#4E7A5B] text-[#FFFFFF] px-3.5 py-1 font-mono-label text-xs font-bold -rotate-2">
                {lang === 'zh' ? 'CHECK-IN COMPLETE!' : 'CHECK-IN COMPLETE!'}
              </div>
              <h1 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D]">
                {lang === 'zh' ? '感謝回報！這組驚喜送給你' : 'THANKS! HERE IS YOUR TREAT'}
              </h1>
              <p className="text-sm text-[#0D0D0D]/75 leading-relaxed">
                {lang === 'zh'
                  ? '別忘了今天多喝水！下次補貨結帳時輸入這組醉貓好友專屬折扣碼：'
                  : 'Keep sipping water today! Use this exclusive friend code on your next restock:'}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFD400] p-4 flex items-center justify-between gap-3">
              <div className="text-left pl-1">
                <div className="font-mono-label text-[10px] font-bold text-[#0D0D0D]/70 uppercase">
                  {lang === 'zh' ? '專屬補貨折扣碼' : 'EXCLUSIVE RESTOCK CODE'}
                </div>
                <div
                  data-testid="reward-code"
                  className="font-mono-label text-2xl font-bold tracking-widest text-[#0D0D0D]"
                >
                  {rewardCode}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-4 py-2.5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFD400]" aria-hidden="true" />
                    <span>{lang === 'zh' ? '已複製！' : 'COPIED!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'zh' ? '一鍵複製' : 'COPY CODE'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={LUXE_MALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4D1C] hover:bg-[#0D0D0D] text-[#FFFFFF] py-3.5 px-5 font-mono-label text-xs font-bold uppercase pop-btn whitespace-nowrap"
              >
                <span>{lang === 'zh' ? '去 LUXE is MALL 補貨' : 'RESTOCK ON LUXE IS MALL'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#ECECEC] text-[#0D0D0D] py-3.5 px-5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'zh' ? '再填一次' : 'NEW ENTRY'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Navigation Footer for Steps 1–3 */}
        {state.step < 4 && (
          <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
            {state.step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0D0D] bg-[#FFFFFF] hover:bg-[#ECECEC] text-[#0D0D0D] px-4 py-2.5 font-mono-label text-xs font-bold uppercase cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'zh' ? '上一步' : 'BACK'}</span>
              </button>
            ) : (
              <span className="font-mono-label text-[11px] text-[#0D0D0D]/55">
                {lang === 'zh' ? '請先選擇至少一項' : 'SELECT AT LEAST ONE'}
              </span>
            )}

            <button
              type="button"
              onClick={handleNext}
              disabled={!canContinue}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-mono-label text-xs font-bold uppercase transition-all whitespace-nowrap ${
                canContinue
                  ? 'bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] cursor-pointer pop-btn'
                  : 'bg-[#ECECEC] text-[#0D0D0D]/40 cursor-not-allowed'
              }`}
            >
              <span>
                {state.step === 3
                  ? lang === 'zh'
                    ? '送出回報領驚喜'
                    : 'SUBMIT & UNLOCK'
                  : lang === 'zh'
                    ? '下一步'
                    : 'NEXT'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
