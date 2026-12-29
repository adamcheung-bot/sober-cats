import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Megaphone,
  PackageOpen,
  ShoppingBag,
  Smile,
  Store,
  Wine,
} from 'lucide-react';
import { Lang, WholesaleFormData, WholesaleFormErrors } from '../types';
import { CONTACT_EMAIL } from '../data/content';
import { validateWholesaleForm } from '../utils/soberCatsLogic';
import { DesignerBlackCatSvg } from '../components/illustrations/CatIllustrations';

interface WholesalePageProps {
  lang: Lang;
}

const INITIAL_FORM: WholesaleFormData = {
  businessName: '',
  businessType: 'wine-shop',
  contactName: '',
  contactInfo: '',
  launchNote: '',
};

export const WholesalePage: React.FC<WholesalePageProps> = ({ lang }) => {
  const [formData, setFormData] = useState<WholesaleFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<WholesaleFormErrors>({});
  const [submittedData, setSubmittedData] = useState<WholesaleFormData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateWholesaleForm(formData, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedData(formData);
  };

  const flowSteps = [
    {
      num: '01',
      icon: <Wine className="w-5 h-5 text-[#FF4D1C]" aria-hidden="true" />,
      title: { zh: '客人挑選今晚的酒', en: 'Guest picks tonight’s bottle' },
      desc: {
        zh: '不論是挑選日常餐酒、清酒還是週末聚會用酒，客人早已帶著期待的心情。',
        en: 'Whether choosing natural wine, sake, or a weekend bottle, guests are already excited for their night.',
      },
    },
    {
      num: '02',
      icon: <Store className="w-5 h-5 text-[#4E7A5B]" aria-hidden="true" />,
      title: { zh: '結帳時看到櫃檯醉貓', en: 'Spots Sober Cats at the register' },
      desc: {
        zh: '潮玩黑貓與掌心鐵盒陳列架安靜蹲在收銀台旁，完全不佔空間卻自帶話題。',
        en: 'A compact counter display perches neatly by the POS—zero clutter, instant conversation starter.',
      },
    },
    {
      num: '03',
      icon: <Smile className="w-5 h-5 text-[#0D0D0D]" aria-hidden="true" />,
      title: { zh: '笑著順手加購一盒', en: 'Smiles & adds a tin effortlessly' },
      desc: {
        zh: '零壓力親民價位加上送禮自用兩相宜的小鐵盒，輕鬆提升客單價與好感度。',
        en: 'Approachable impulse price point and collectible tin design make checkout add-ons feel natural.',
      },
    },
  ];

  const advantages = [
    {
      icon: <ShoppingBag className="w-5 h-5 text-[#FFFFFF]" aria-hidden="true" />,
      bg: 'bg-[#FF4D1C]',
      title: { zh: '精巧收銀台專屬展示架', en: 'Compact Countertop Display Support' },
      desc: {
        zh: '專為酒鋪、酒吧與餐酒館檯面量身規劃，佔地比一本酒單還小，開箱即能陳列。',
        en: 'Takes up less counter space than a wine list—ready to place straight out of the carton.',
      },
    },
    {
      icon: <PackageOpen className="w-5 h-5 text-[#0D0D0D]" aria-hidden="true" />,
      bg: 'bg-[#FFD400]',
      title: { zh: '友善靈活的首批起訂量', en: 'Friendly, Flexible Starter MOQs' },
      desc: {
        zh: '無須龐大囤貨壓力，歡迎獨立選酒小店、精釀吧與連鎖通路彈性試點合作。',
        en: 'Accessible trial quantities tailored for independent bottle shops, cocktail bars, and hospitality groups.',
      },
    },
    {
      icon: <Megaphone className="w-5 h-5 text-[#FFFFFF]" aria-hidden="true" />,
      bg: 'bg-[#4E7A5B]',
      title: { zh: '亮眼零售回報與媒體曝光', en: 'Strong Retail Value & Media Exposure' },
      desc: {
        zh: '具備極具吸引力的合作方案，並同步串聯 Wine Luxe 雜誌、IG 與 YouTube 據點名單導流。',
        en: 'Attractive partner terms backed by Wine Luxe Magazine, Instagram, and YouTube stockist spotlights.',
      },
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="font-mono-label text-xs font-bold text-[#FF4D1C] uppercase">
            {lang === 'zh' ? '[ 店家進駐 · B2B 通路與陳列合作 ]' : '[ STOCK SOBER CATS · WHOLESALE ]'}
          </div>
          <h1 className="font-giant text-4xl sm:text-6xl text-[#0D0D0D] leading-[0.95] uppercase">
            {lang === 'zh'
              ? '讓醉貓蹲在你的收銀台，零壓力順手加購。'
              : 'LET SOBER CATS PERCH BY YOUR REGISTER.'}
          </h1>
          <p className="text-base text-[#0D0D0D]/75 leading-relaxed max-w-2xl">
            {lang === 'zh'
              ? '我們專為香港酒鋪、酒吧、居酒屋與餐酒館打造輕巧討喜的櫃檯選品。留下聯絡方式，由專人為你提供完整合作簡介與樣品安排。'
              : 'Crafted for bottle shops, bars, izakayas, and bistros. Share a few details below and our trade team will send our partner deck and sample tins.'}
          </p>
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="rounded-[28px] bg-[#FFD400] p-4">
            <DesignerBlackCatSvg mood="sober" className="w-40 h-40 sm:w-44 sm:h-44" />
          </div>
        </div>
      </div>

      {/* 3-Step Countertop Impulse Flow */}
      <section className="space-y-5">
        <div className="font-mono-label text-xs font-bold text-[#4E7A5B] uppercase">
          {lang === 'zh' ? '[ 收銀台三步加購動線 ]' : '[ 3-STEP COUNTERTOP FLOW ]'}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch relative">
          {flowSteps.map((step, idx) => (
            <div key={step.num} className="relative flex flex-col">
              <div className="rounded-3xl border border-[#0D0D0D] bg-[#FFFFFF] p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-giant text-3xl text-[#FF4D1C] tabular-nums">
                    {step.num}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#ECECEC] flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black text-[#0D0D0D]">
                    {step.title[lang]}
                  </h2>
                  <p className="text-sm text-[#0D0D0D]/75 leading-relaxed">
                    {step.desc[lang]}
                  </p>
                </div>
              </div>

              {idx < 2 && (
                <div
                  className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full border border-[#0D0D0D] bg-[#FFD400] items-center justify-center"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#0D0D0D]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3 Partnership Advantages */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {advantages.map((adv) => (
          <div
            key={adv.title.en}
            className="rounded-3xl bg-[#ECECEC] p-6 space-y-3"
          >
            <div
              className={`w-10 h-10 rounded-full ${adv.bg} flex items-center justify-center`}
            >
              {adv.icon}
            </div>
            <h2 className="text-lg font-black text-[#0D0D0D]">
              {adv.title[lang]}
            </h2>
            <p className="text-sm text-[#0D0D0D]/75 leading-relaxed">{adv.desc[lang]}</p>
          </div>
        ))}
      </section>

      {/* Interactive Inquiry Form + Direct Contact */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 rounded-[32px] border-2 border-[#0D0D0D] bg-[#FFFFFF] p-6 sm:p-8">
          {submittedData ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#4E7A5B] text-[#FFFFFF] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h2 className="font-giant text-3xl sm:text-4xl text-[#0D0D0D]">
                {lang === 'zh' ? '已收到你的進駐洽詢！' : 'WE RECEIVED YOUR INQUIRY!'}
              </h2>
              <p className="text-sm sm:text-base text-[#0D0D0D]/80 max-w-md mx-auto leading-relaxed">
                {lang === 'zh'
                  ? `謝謝 ${submittedData.contactName}（${submittedData.businessName}）！我們的通路夥伴團隊將在 1–2 個工作天內透過 ${submittedData.contactInfo} 與你聯繫並寄上合作資料。`
                  : `Thank you, ${submittedData.contactName} (${submittedData.businessName})! Our trade team will reach out via ${submittedData.contactInfo} within 1–2 business days with our partner deck.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  setFormData(INITIAL_FORM);
                  setErrors({});
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-6 py-3 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
              >
                {lang === 'zh' ? '填寫另一筆洽詢' : 'SUBMIT ANOTHER INQUIRY'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1">
                <h2 className="font-giant text-2xl sm:text-3xl text-[#0D0D0D]">
                  {lang === 'zh' ? '合作洽詢與樣品申請' : 'WHOLESALE & DISPLAY INQUIRY'}
                </h2>
                <p className="text-xs sm:text-sm text-[#0D0D0D]/65">
                  {lang === 'zh'
                    ? '填寫基本資料，我們將為你提供專屬合作方案與陳列架規格。'
                    : 'Share your venue details and we will send our trade kit and starter options.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-business-name"
                    className="block font-mono-label text-xs font-bold text-[#0D0D0D]"
                  >
                    {lang === 'zh' ? '店家名稱 *' : 'SHOP / VENUE NAME *'}
                  </label>
                  <input
                    id="wholesale-business-name"
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, businessName: e.target.value }));
                      if (errors.businessName) {
                        setErrors((prev) => ({ ...prev, businessName: undefined }));
                      }
                    }}
                    placeholder={lang === 'zh' ? '例如：中環微醺選酒館' : 'e.g., Central Bottle Shop'}
                    className="w-full rounded-xl border border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
                  />
                  {errors.businessName && (
                    <p role="alert" className="text-xs font-bold text-[#FF4D1C]">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-business-type"
                    className="block font-mono-label text-xs font-bold text-[#0D0D0D]"
                  >
                    {lang === 'zh' ? '店家類型' : 'VENUE TYPE'}
                  </label>
                  <select
                    id="wholesale-business-type"
                    value={formData.businessType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        businessType: e.target.value as WholesaleFormData['businessType'],
                      }))
                    }
                    className="w-full rounded-xl border border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
                  >
                    <option value="wine-shop">{lang === 'zh' ? '酒鋪 / 選酒專門店' : 'Wine / Bottle Shop'}</option>
                    <option value="bar">{lang === 'zh' ? '酒吧 / 清酒吧 / 精釀吧' : 'Bar / Lounge / Izakaya'}</option>
                    <option value="restaurant">{lang === 'zh' ? '餐酒館 / 餐廳' : 'Restaurant / Bistro'}</option>
                    <option value="other">{lang === 'zh' ? '其他通路或活動' : 'Other Retail / Event'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-contact-name"
                    className="block font-mono-label text-xs font-bold text-[#0D0D0D]"
                  >
                    {lang === 'zh' ? '聯絡人 *' : 'CONTACT PERSON *'}
                  </label>
                  <input
                    id="wholesale-contact-name"
                    type="text"
                    value={formData.contactName}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, contactName: e.target.value }));
                      if (errors.contactName) {
                        setErrors((prev) => ({ ...prev, contactName: undefined }));
                      }
                    }}
                    placeholder={lang === 'zh' ? '您的稱呼' : 'Your name'}
                    className="w-full rounded-xl border border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
                  />
                  {errors.contactName && (
                    <p role="alert" className="text-xs font-bold text-[#FF4D1C]">
                      {errors.contactName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-contact-info"
                    className="block font-mono-label text-xs font-bold text-[#0D0D0D]"
                  >
                    {lang === 'zh' ? '聯絡 Email 或 WhatsApp *' : 'EMAIL OR WHATSAPP *'}
                  </label>
                  <input
                    id="wholesale-contact-info"
                    type="text"
                    value={formData.contactInfo}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, contactInfo: e.target.value }));
                      if (errors.contactInfo) {
                        setErrors((prev) => ({ ...prev, contactInfo: undefined }));
                      }
                    }}
                    placeholder={lang === 'zh' ? 'name@shop.hk 或 +852 9XXX XXXX' : 'name@shop.hk or +852 9XXX XXXX'}
                    className="w-full rounded-xl border border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
                  />
                  {errors.contactInfo && (
                    <p role="alert" className="text-xs font-bold text-[#FF4D1C]">
                      {errors.contactInfo}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wholesale-launch-note"
                  className="block font-mono-label text-xs font-bold text-[#0D0D0D]"
                >
                  {lang === 'zh' ? '預計上架時間與備註' : 'TARGET LAUNCH TIMING & NOTES'}
                </label>
                <textarea
                  id="wholesale-launch-note"
                  rows={3}
                  value={formData.launchNote}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, launchNote: e.target.value }))
                  }
                  placeholder={
                    lang === 'zh'
                      ? '例如：希望本月底開始在兩間門市收銀台試點陳列，想先了解展示架尺寸。'
                      : 'e.g., Looking to trial counter displays across two shops next month.'
                  }
                  className="w-full rounded-xl border border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-[#FFD400]/70"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto rounded-full bg-[#0D0D0D] hover:bg-[#FF4D1C] text-[#FFFFFF] px-8 py-3.5 font-mono-label text-xs font-bold uppercase pop-btn cursor-pointer"
              >
                {lang === 'zh' ? '送出進駐合作洽詢' : 'SEND WHOLESALE INQUIRY'}
              </button>
            </form>
          )}
        </div>

        {/* Direct Email Contact Card */}
        <aside className="lg:col-span-4 rounded-[32px] bg-[#FFD400] p-6 space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#0D0D0D] text-[#FFFFFF] flex items-center justify-center">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-giant text-2xl text-[#0D0D0D]">
            {lang === 'zh' ? '直接聯繫通路窗口' : 'DIRECT TRADE CONTACT'}
          </h3>
          <p className="text-sm text-[#0D0D0D]/80 leading-relaxed">
            {lang === 'zh'
              ? '想直接約時間看實品小鐵盒、討論客製化聯名或品酒活動合作？歡迎隨時寫信給 Adam。'
              : 'Prefer to email directly for samples, tasting event collaborations, or multi-venue rollouts? Reach out to Adam anytime.'}
          </p>
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#0D0D0D] p-4">
            <div className="font-mono-label text-[10px] font-bold text-[#0D0D0D]/60 uppercase">
              {lang === 'zh' ? '商務合作聯繫' : 'TRADE PARTNERSHIPS'}
            </div>
            <div className="font-bold text-sm text-[#0D0D0D] mt-0.5">Adam</div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sober Cats Stockist Inquiry')}`}
              className="font-mono-label text-xs font-bold text-[#FF4D1C] underline underline-offset-4 break-all hover:text-[#0D0D0D]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
};
