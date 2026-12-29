import {
  BilingualText,
  ConnectorFeatureId,
  DrinkOptionId,
  FaqItem,
  IngredientItem,
  NightOutScenarioId,
  StockistLocation,
  TimingOptionId,
} from '../types';
import { BlackCatMood } from '../components/illustrations/CatIllustrations';

export const LUXE_MALL_URL = 'https://www.luxeismall.com/sober-cats';
export const CONTACT_EMAIL = 'adam.cheung@taste-tv.com';
export const CHECKIN_REWARD_CODE = 'MEOW10';

export const UI_COPY = {
  brandName: { zh: '醉貓物語', en: 'SOBER CATS' },
  jpStamp: '酔い猫物語',
  nav: {
    guide: { zh: '[ 今晚怎麼吃 ]', en: '[ GUIDE ]' },
    formula: { zh: '[ 配方解密 ]', en: '[ FORMULA ]' },
    stockists: { zh: '[ 領養據點 ]', en: '[ FIND US ]' },
    wholesale: { zh: '[ 店家進駐 ]', en: '[ STOCKISTS ]' },
    grabTin: { zh: '帶一盒出門 · HK$98', en: 'GRAB A TIN · HK$98' },
    backToSite: { zh: '[ ← 返回官網 ]', en: '[ ← BACK ]' },
  },
  mobileBar: {
    trialLabel: { zh: '試賣價', en: 'LAUNCH' },
    cta: { zh: '去買一盒', en: 'Grab a Tin' },
  },
  hero: {
    leftIntro: {
      zh: '藏在掌心小鐵盒裡的 8 粒美製草本膠囊。晚餐小酌、品酒會或臨時續攤，替明天多留一點餘裕。',
      en: 'Eight USA-made herbal capsules tucked inside a pocket flip-top tin. Made for dinners, tastings, and late nights—leaving more ease for tomorrow.',
    },
    rightSpecs: '60 × 48 × 16 MM POCKET TIN · MADE IN USA (cGMP) · 8 CAPSULES',
    primaryCta: { zh: '去領養一盒 (HK$98)', en: 'GRAB A TIN (HK$98)' },
    secondaryCta: { zh: '看今晚怎麼吃', en: 'HOW TO TAKE IT' },
    tinHintClosed: { zh: '點我開盒', en: 'TAP TO POP' },
    tinHintOpen: { zh: '啪！點我闔上', en: 'POP! TAP TO SHUT' },
    tinBubble: {
      zh: '60×48mm · 塞得進小廢包！',
      en: '60×48mm · FITS ANY MINI BAG!',
    },
  },
  marqueeText:
    '• 酔い猫物語 • PLANS TONIGHT? TAKE THE CAT ALONG • 60×48×16MM POCKET TIN • 8 HERBAL CAPSULES • MADE IN USA (cGMP) • ',
  whatDo: {
    kicker: "* ( WHAT'S INSIDE",
    line1: 'WHAT',
    line2: 'SOBER CATS',
    line3: 'DO',
    hint: {
      zh: '點擊左右黑色膠囊，看醉貓的 4 個秘密',
      en: 'CLICK ANY PILL TO SEE WHAT THE CAT DOES',
    },
  },
  showcase: {
    tabGuide: { zh: '[ 01 今晚怎麼吃 ]', en: '[ 01 NIGHT-OUT GUIDE ]' },
    tabFormula: { zh: '[ 02 1+4 成分隊友 ]', en: '[ 02 1+4 FORMULA ]' },
    tapToFlip: { zh: '點擊翻面看規格', en: 'TAP FOR SPECS' },
    tapToReturn: { zh: '翻回正面', en: 'FLIP BACK' },
    detailsCta: {
      zh: '[ 查看完整營養標示與 FAQ → ]',
      en: '[ VIEW FULL NUTRITION FACTS & FAQ → ]',
    },
    nightOutFootnote: {
      zh: '一盒 8 粒，剛剛好陪你走過 3–4 場小聚。別忘了多喝水、量力而為喔！',
      en: 'Eight capsules per tin—right for 3 to 4 nights out. Remember to hydrate and drink mindfully!',
    },
  },
  story: {
    sectionLabel: { zh: '[ OUR STORY · 品牌起源 ]', en: '[ OUR STORY ]' },
    giantTitle: {
      zh: '一隻從無數品酒會誕生的貓',
      en: 'BORN FROM A THOUSAND TASTINGS',
    },
    body: {
      zh: '《酒派雜誌 Wine Luxe Magazine》創辦人兼總編輯 Nelson Siu 常年穿梭品酒會、晚宴與酒吧活動，親身試遍市面產品後遇見這款美國紐澤西 cGMP 廠房打造的 1+4 草本膠囊。連酒界同行試過都頻頻詢問，於是聯手原製造商裝進可愛便攜的掌心翻蓋小鐵盒，讓醉貓成為你口袋裡的懂酒拍檔。',
      en: 'As Founder & Editor-in-Chief of Wine Luxe Magazine, Nelson Siu spent years moving between tastings, wine dinners, and bar launches. After trying countless formulas, he found this USA cGMP 1+4 botanical capsule—and wine peers kept asking where to get it. So we partnered with the maker to tuck 8 foil-sealed capsules into a pocketable flip-top tin.',
    },
    quote: {
      zh: '「跑了這麼多年品酒局，試過無數產品，終於遇見一款讓我隔天狀態截然不同、而且願意天天帶在身上的口袋拍檔。」',
      en: '“After years of tastings and dinners, I’d tried just about everything. This was the one botanical capsule that made me actually want to keep a tin in my pocket.”',
    },
    quoteAuthor: {
      zh: 'Nelson Siu，《Wine Luxe》創辦人兼總編輯',
      en: 'Nelson Siu, Founder & Editor-in-Chief, Wine Luxe Magazine',
    },
  },
  hub: {
    sectionLabel: { zh: '[ NEXT STOP · 下一步 ]', en: '[ PICK YOUR NEXT STOP ]' },
    title: {
      zh: '把醉貓帶回家，或帶進你的店裡',
      en: 'ADOPT A TIN, CHECK IN, OR STOCK THE COUNTER',
    },
    cards: [
      {
        id: 'stockists' as const,
        tag: { zh: '[ 立即領養 ]', en: '[ ADOPT A TIN ]' },
        title: {
          zh: '線上試賣價 HK$98，或找全港合作酒鋪',
          en: 'Online Launch Price HK$98 or Local Wine Shops',
        },
        desc: {
          zh: '透過 LUXE is MALL 官方商城直購，或查看香港各區領養據點。',
          en: 'Order straight from LUXE is MALL or browse partner bottle shops across Hong Kong.',
        },
        cta: { zh: '查看領養據點', en: 'FIND THE CAT' },
      },
      {
        id: 'checkin' as const,
        tag: { zh: '[ 昨晚有喝？來報平安 ]', en: '[ MORNING CHECK-IN ]' },
        title: {
          zh: '30 秒微醺日記，領專屬補貨驚喜',
          en: '30-Second Tipsy Diary for a Little Treat',
        },
        desc: {
          zh: '掃描鐵盒背面 QR Code 或直接從這裡打卡，分享昨晚戰績換取回饋折扣碼。',
          en: 'Scanned the QR code on your tin? Log last night in 30 seconds to unlock a thank-you code.',
        },
        cta: { zh: '填 30 秒回報站', en: 'START CHECK-IN' },
      },
      {
        id: 'wholesale' as const,
        tag: { zh: '[ 酒鋪／酒吧合作 ]', en: '[ B2B COUNTER PARTNER ]' },
        title: {
          zh: '讓醉貓蹲在你的收銀台，零壓力順手加購',
          en: 'Let the Cat Perch by Your Register',
        },
        desc: {
          zh: '精巧陳列架不佔檯面，為買酒客人提供幽默又實用的結帳加購選擇。',
          en: 'Compact counter displays and wine-media exposure designed for effortless impulse add-ons.',
        },
        cta: { zh: '洽詢店家進駐', en: 'STOCK SOBER CATS' },
      },
    ],
  },
  footer: {
    disclaimerTitle: { zh: '[ 重要聲明與理性飲酒提示 ]', en: '[ IMPORTANT NOTICE & RESPONSIBLE DRINKING ]' },
    disclaimerZh:
      '本產品為日常草本及營養補充食品，非醫藥用品，無意用於診斷、治療、治癒或預防任何疾病，亦不可替代理性飲酒。懷孕、哺乳期間或有特殊健康狀況者，食用前請先諮詢醫師意見。請勿向未成年人士售賣或供應酒精飲品，孕婦亦不建議飲酒。',
    disclaimerEn:
      'This product is a botanical dietary supplement and is not intended to diagnose, treat, cure, or prevent any disease, nor is it a substitute for responsible drinking. Consult a healthcare professional before use if you are pregnant, breastfeeding, or have a medical condition. Alcohol is not advised for pregnant women or minors.',
    copyright: '© 2026 醉貓物語 Sober Cats (酔い猫物語) · By Wine Luxe',
    easterEgg: { zh: '[ 404 喝醉測試 ]', en: '[ 404 TIPSY TEST ]' },
  },
};

export const WHAT_DO_FEATURES: {
  id: ConnectorFeatureId;
  side: 'left' | 'right';
  pill: BilingualText;
  title: BilingualText;
  desc: BilingualText;
  catMood: BlackCatMood;
}[] = [
  {
    id: 'formula',
    side: 'left',
    pill: { zh: '1+4 草本配方', en: '1+4 HERBAL BLEND' },
    title: {
      zh: '不只靠薑黃撐場的草本小隊',
      en: 'Beyond standard turmeric formulas',
    },
    desc: {
      zh: '水飛薊 200mg 領軍，搭檔朝鮮薊、蒲公英根、鋸棕櫚與膽鹼，不只靠薑黃撐場。',
      en: 'Anchored by 200mg Milk Thistle alongside Artichoke, Dandelion Root, Saw Palmetto, and Choline.',
    },
    catMood: 'zen',
  },
  {
    id: 'tin',
    side: 'left',
    pill: { zh: '60×48mm 口袋鐵盒', en: '60×48MM POCKET TIN' },
    title: {
      zh: '比名片還迷你的掌心翻蓋鐵盒',
      en: 'Smaller than a business card',
    },
    desc: {
      zh: '比 AirPods 還薄的翻蓋鋁袋防潮鐵盒，放得進牛仔褲口袋與小廢包，吃完還能裝薄荷糖。',
      en: 'Slimmer than an earbuds case with a foil-sealed inner pouch—slips right into denim pockets or mini bags.',
    },
    catMood: 'peek',
  },
  {
    id: 'usa',
    side: 'right',
    pill: { zh: '美國 cGMP 廠製造', en: 'USA cGMP FACILITY' },
    title: {
      zh: '紐澤西 Vitamins for Life 嚴選品管',
      en: 'Crafted in New Jersey under cGMP standards',
    },
    desc: {
      zh: '紐澤西 Vitamins for Life 嚴格品管，每粒僅 2.6 大卡、零糖、零反式脂肪。',
      en: 'Made at Vitamins for Life (New Jersey, USA) with only 2.6 kcal, 0g sugar, and 0g trans fat per capsule.',
    },
    catMood: 'sober',
  },
  {
    id: 'versatile',
    side: 'right',
    pill: { zh: '飲前飲後都百搭', en: 'PRE & POST NIGHT-OUT' },
    title: {
      zh: '一盒 8 粒，剛好陪你走過 3–4 場聚會',
      en: '8 capsules sized for 3–4 gatherings',
    },
    desc: {
      zh: '飯局前 2 粒、續攤後 2–3 粒、平日保養 1 粒×3，一盒 8 粒剛好陪你走過 3–4 場小聚。',
      en: 'Take 2 before dinner, 2–3 after spontaneous rounds, or 1×3 daily on busy weekdays.',
    },
    catMood: 'tipsy',
  },
];

export const NIGHT_OUT_SCENARIOS: Record<
  NightOutScenarioId,
  {
    id: NightOutScenarioId;
    catMood: BlackCatMood;
    tabLabel: BilingualText;
    dosage: BilingualText;
    title: BilingualText;
    copy: BilingualText;
    tip: BilingualText;
  }
> = {
  pregame: {
    id: 'pregame',
    catMood: 'sober',
    tabLabel: { zh: '飯局／品酒會', en: 'Pre-Game Ready' },
    dosage: { zh: '飲酒前 1 小時 ｜ 2 粒', en: '1 hr before drinking ｜ 2 capsules' },
    title: { zh: '清醒領結黑貓 · 優雅赴約', en: 'Poised Black Cat · Dinner & Tastings' },
    copy: {
      zh: '優雅赴約前先在包裡掏出小鐵盒。開瓶之前先就位，整晚從容品酒不慌張。',
      en: 'Slip two capsules before the first pour. Settle into dinner or a tasting knowing you came prepared.',
    },
    tip: {
      zh: '配一小杯常溫開水，順口無草藥苦味。',
      en: 'Pair with a glass of still water—smooth capsules with no sharp taste.',
    },
  },
  latenight: {
    id: 'latenight',
    catMood: 'tipsy',
    tabLabel: { zh: '酒吧／臨時續攤', en: 'Late-Night Backup' },
    dosage: { zh: '飲酒中或結束後 ｜ 2–3 粒', en: 'During or after drinking ｜ 2–3 capsules' },
    title: { zh: '微醺臉紅黑貓 · 續攤應援', en: 'Tipsy Grin Cat · Nightcap Backup' },
    copy: {
      zh: '說好只喝一杯變三杯？沒關係，搭一杯溫水乖乖睡好覺。',
      en: 'One glass turned into three? No judgment here. Pair with a tall glass of water before calling it a night.',
    },
    tip: {
      zh: '睡前多補一杯溫開水，給明天早上多留一份輕鬆。',
      en: 'Follow with warm water before bed for a gentler morning after.',
    },
  },
  daily: {
    id: 'daily',
    catMood: 'zen',
    tabLabel: { zh: '平時日常', en: 'Off-Duty Wellness' },
    dosage: { zh: '日常保養 ｜ 每次 1 粒，每日 3 次', en: 'Daily care ｜ 1 capsule, 3 times a day' },
    title: { zh: '伸懶腰養生貓 · 平日補給', en: 'Zen Cat · Everyday Botanical Care' },
    copy: {
      zh: '應酬密集、熬夜趕工也能當作日常草本營養補給。',
      en: 'Not just for big nights. Keep your routine supported on busy weekdays with gentle botanical nutrition.',
    },
    tip: {
      zh: '隨餐配開水食用，溫和照顧忙碌的平日節奏。',
      en: 'Take alongside meals to support everyday metabolic balance.',
    },
  },
};

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'milk-thistle',
    role: 'hero',
    nameZh: '水飛薊萃取',
    nameEn: 'Milk Thistle Extract',
    dosageZh: '200 mg / 粒',
    dosageEn: '200 mg / cap',
    frontHighlight: {
      zh: '經典草本主力，打好日常底氣',
      en: 'Classic botanical anchor for steady daily support',
    },
    backRole: {
      zh: '草本界公認的日常保養核心成分，為「1 + 4」配方打下紮實基底。',
      en: 'A time-tested herbal staple that anchors the 1 + 4 blend for everyday wellness.',
    },
  },
  {
    id: 'artichoke',
    role: 'crew',
    nameZh: '朝鮮薊',
    nameEn: 'Artichoke',
    dosageZh: '100 mg / 粒',
    dosageEn: '100 mg / cap',
    frontHighlight: {
      zh: '大餐配美酒後的清爽植萃',
      en: 'Mediterranean botanical for rich dining nights',
    },
    backRole: {
      zh: '歐洲餐桌常見植物，支援餐後消化節奏與輕盈體感。',
      en: 'Beloved across European dining culture to support post-meal digestive comfort.',
    },
  },
  {
    id: 'dandelion',
    role: 'crew',
    nameZh: '蒲公英根',
    nameEn: 'Dandelion Root',
    dosageZh: '100 mg / 粒',
    dosageEn: '100 mg / cap',
    frontHighlight: {
      zh: '微醺後的輕盈調整',
      en: 'Gentle traditional root for a lighter next day',
    },
    backRole: {
      zh: '溫和傳統草本植物，輔助消化與清爽感。',
      en: 'A gentle botanical root traditionally brewed to support digestion and lightness.',
    },
  },
  {
    id: 'saw-palmetto',
    role: 'crew',
    nameZh: '鋸棕櫚',
    nameEn: 'Saw Palmetto',
    dosageZh: '50 mg / 粒',
    dosageEn: '50 mg / cap',
    frontHighlight: {
      zh: '同類少見的特色植物',
      en: 'A distinctive botanical rarely seen in night-out blends',
    },
    backRole: {
      zh: '罕見於同類產品的獨特草本配方，為植物協同增添層次。',
      en: 'An uncommon botanical addition that gives the capsule blend extra depth.',
    },
  },
  {
    id: 'choline',
    role: 'crew',
    nameZh: '膽鹼',
    nameEn: 'Choline',
    dosageZh: '50 mg / 粒',
    dosageEn: '50 mg / cap',
    frontHighlight: {
      zh: '維持正常代謝的關鍵營養',
      en: 'Essential nutrient for normal metabolic rhythm',
    },
    backRole: {
      zh: '必要營養素，支援正常生理代謝與營養平衡。',
      en: 'An essential micronutrient supporting normal physiological metabolism and balance.',
    },
  },
];

export const STOCKISTS: StockistLocation[] = [
  {
    id: 'central-sample',
    region: 'hk-island',
    name: { zh: '中環精選酒鋪（範例據點）', en: 'Central Curated Wine Cellar (Sample)' },
    neighborhood: { zh: '港島 · 中環', en: 'HK Island · Central' },
    address: {
      zh: '香港中環威靈頓街 68 號地鋪（示意地址）',
      en: 'G/F, 68 Wellington Street, Central, Hong Kong (Sample Address)',
    },
    hours: { zh: '每日 12:00 – 21:30', en: 'Daily 12:00 – 21:30' },
    mapQuery: 'Wellington Street Central Hong Kong',
    note: { zh: '收銀台備有醉貓陳列架', en: 'Sober Cats tin display at checkout' },
  },
  {
    id: 'wanchai-sample',
    region: 'hk-island',
    name: { zh: '灣仔自然酒小館（範例據點）', en: 'Wan Chai Natural Wine Bar (Sample)' },
    neighborhood: { zh: '港島 · 灣仔', en: 'HK Island · Wan Chai' },
    address: {
      zh: '香港灣仔船街 18 號地鋪（示意地址）',
      en: 'G/F, 18 Ship Street, Wan Chai, Hong Kong (Sample Address)',
    },
    hours: { zh: '週二至日 16:00 – 00:00', en: 'Tue–Sun 16:00 – 00:00' },
    mapQuery: 'Ship Street Wan Chai Hong Kong',
    note: { zh: '吧檯可單盒順手帶走', en: 'Available directly at the bar counter' },
  },
  {
    id: 'tst-sample',
    region: 'kowloon',
    name: { zh: '尖沙咀清酒與葡萄酒選物店（範例據點）', en: 'TST Sake & Wine Boutique (Sample)' },
    neighborhood: { zh: '九龍 · 尖沙咀', en: 'Kowloon · Tsim Sha Tsui' },
    address: {
      zh: '九龍尖沙咀棉登徑 15 號地鋪（示意地址）',
      en: 'G/F, 15 Minden Avenue, Tsim Sha Tsui, Kowloon (Sample Address)',
    },
    hours: { zh: '每日 13:00 – 22:00', en: 'Daily 13:00 – 22:00' },
    mapQuery: 'Minden Avenue Tsim Sha Tsui Hong Kong',
    note: { zh: '清酒愛好者熱門領養站', en: 'Popular pickup spot for sake fans' },
  },
  {
    id: 'mongkok-sample',
    region: 'kowloon',
    name: { zh: '旺角巷弄威士忌吧（範例據點）', en: 'Mong Kok Alley Whisky Bar (Sample)' },
    neighborhood: { zh: '九龍 · 旺角', en: 'Kowloon · Mong Kok' },
    address: {
      zh: '九龍旺角黑布街 22 號 1 樓（示意地址）',
      en: '1/F, 22 Hak Po Street, Mong Kok, Kowloon (Sample Address)',
    },
    hours: { zh: '每日 18:00 – 02:00', en: 'Daily 18:00 – 02:00' },
    mapQuery: 'Hak Po Street Mong Kok Hong Kong',
    note: { zh: '續攤夜貓族補給點', en: 'Late-night pocket backup available' },
  },
  {
    id: 'shatin-sample',
    region: 'new-territories',
    name: { zh: '沙田生活選酒空間（範例據點）', en: 'Sha Tin Lifestyle Wine Room (Sample)' },
    neighborhood: { zh: '新界 · 沙田', en: 'New Territories · Sha Tin' },
    address: {
      zh: '新界沙田正街 18 號新城市廣場一期（示意地址）',
      en: 'New Town Plaza Phase 1, Sha Tin, New Territories (Sample Address)',
    },
    hours: { zh: '每日 11:30 – 21:00', en: 'Daily 11:30 – 21:00' },
    mapQuery: 'New Town Plaza Sha Tin Hong Kong',
    note: { zh: '週末買酒送禮順手搭一盒', en: 'Easy gift add-on for weekend hosts' },
  },
  {
    id: 'saikung-sample',
    region: 'new-territories',
    name: { zh: '西貢海濱餐酒選物（範例據點）', en: 'Sai Kung Waterfront Bottle Shop (Sample)' },
    neighborhood: { zh: '新界 · 西貢', en: 'New Territories · Sai Kung' },
    address: {
      zh: '新界西貢海傍街 32 號地鋪（示意地址）',
      en: 'G/F, 32 Hoi Pong Street, Sai Kung, New Territories (Sample Address)',
    },
    hours: { zh: '週三至日 12:00 – 21:00', en: 'Wed–Sun 12:00 – 21:00' },
    mapQuery: 'Hoi Pong Street Sai Kung Hong Kong',
    note: { zh: '船河與海邊小酌必備據點', en: 'Handy stop before boat days & coastal dinners' },
  },
];

export const CHECKIN_DRINK_OPTIONS: { id: DrinkOptionId; label: BilingualText }[] = [
  { id: 'wine', label: { zh: '葡萄酒 Wine', en: 'Wine' } },
  { id: 'beer', label: { zh: '啤酒 Beer', en: 'Beer' } },
  { id: 'cocktails', label: { zh: '調酒 Cocktails', en: 'Cocktails' } },
  { id: 'spirits', label: { zh: '烈酒 Spirits', en: 'Spirits' } },
  { id: 'mixed', label: { zh: '混酒 Mixed', en: 'Mixed Rounds' } },
];

export const CHECKIN_TIMING_OPTIONS: { id: TimingOptionId; label: BilingualText; sub: BilingualText }[] = [
  {
    id: 'before',
    label: { zh: '開喝前 1 小時', en: '1 hour before drinking' },
    sub: { zh: '乖寶寶提早就位', en: 'Pre-game prepared' },
  },
  {
    id: 'during',
    label: { zh: '飲酒中', en: 'Mid-session' },
    sub: { zh: '邊喝邊想起口袋裡的貓', en: 'Remembered mid-round' },
  },
  {
    id: 'after',
    label: { zh: '喝完後', en: 'After drinking' },
    sub: { zh: '散場配一杯溫水補救', en: 'Nightcap with warm water' },
  },
  {
    id: 'both',
    label: { zh: '飲前＋飲後都有', en: 'Both before & after' },
    sub: { zh: '雙重應援滿配打法', en: 'Full double-round coverage' },
  },
];

export const CHECKIN_MOOD_LABELS: BilingualText[] = [
  { zh: '還在宿醉太空想賴床', en: 'Floating in space, hitting snooze' },
  { zh: '微累但還能起床', en: 'A bit slow, still moving' },
  { zh: '狀態平穩過關', en: 'Steady & comfortable' },
  { zh: '清爽有精神！', en: 'Fresh & clear-headed!' },
  { zh: '滿血復活準備再約', en: 'Fully refreshed, ready again!' },
];

export const NUTRITION_ROWS: {
  labelZh: string;
  labelEn: string;
  value: string;
  indent?: boolean;
}[] = [
  { labelZh: '熱量', labelEn: 'Energy', value: '2.600 kcal' },
  { labelZh: '蛋白質', labelEn: 'Protein', value: '0.009 g' },
  { labelZh: '總脂肪', labelEn: 'Total Fat', value: '0.060 g' },
  { labelZh: '反式脂肪', labelEn: 'Trans Fat', value: '0 g', indent: true },
  { labelZh: '碳水化合物', labelEn: 'Carbohydrate', value: '0.260 g' },
  { labelZh: '糖', labelEn: 'Sugar', value: '0 g', indent: true },
  { labelZh: '鈉', labelEn: 'Sodium', value: '1.000 mg' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'when-to-take',
    question: { zh: '什麼時候吃最好？', en: 'When is the best time to take Sober Cats?' },
    answer: {
      zh: '建議在預計飲酒前約 1 小時搭配開水食用 2 粒；若臨時赴約或續攤，也可於飲酒過程中或結束後搭配一杯溫水食用 2–3 粒。',
      en: 'For planned dinners or tastings, take 2 capsules with water about 1 hour before your first drink. For spontaneous nights, take 2–3 capsules during or right after drinking alongside a tall glass of water.',
    },
  },
  {
    id: 'without-alcohol',
    question: { zh: '沒喝酒可以吃嗎？', en: 'Can I take it on days when I am not drinking?' },
    answer: {
      zh: '當然可以！醉貓物語本身是溫和的 1+4 草本與營養補充膠囊，平日忙碌、熬夜或想作日常草本保養時，可每次 1 粒、每日 3 次隨餐食用。',
      en: 'Absolutely. Sober Cats is a gentle 1+4 botanical and nutrient supplement. On alcohol-free weekdays, you can take 1 capsule up to 3 times daily with meals for everyday nutritional support.',
    },
  },
  {
    id: 'storage-count',
    question: { zh: '一盒有幾粒、怎麼保存？', en: 'How many capsules are in a tin, and how should I store them?' },
    answer: {
      zh: '每個掌心翻蓋小鐵盒內附 1 包防潮鋁箔封存袋，共 8 粒草本膠囊，大約足夠 3–4 場小酌使用。請置於陰涼乾燥處並避免高溫直曬；吃完後小鐵盒也歡迎留下來裝薄荷糖或耳塞！',
      en: 'Each pocket flip-top tin holds 8 herbal capsules inside a moisture-blocking foil pouch—enough for roughly 3 to 4 nights out. Store in a cool, dry place away from direct sunlight, and reuse the tin afterward.',
    },
  },
  {
    id: 'pregnancy-meds',
    question: { zh: '孕婦或服藥中可以吃嗎？', en: 'Is it suitable if I am pregnant or taking medication?' },
    answer: {
      zh: '懷孕、哺乳期間、有特殊健康狀況或正在服用處方藥物之人士，食用任何草本營養補充品前請務必先諮詢醫師或藥師意見。此外，孕婦亦不建議飲酒。',
      en: 'If you are pregnant, breastfeeding, have a medical condition, or take prescription medication, please consult a healthcare professional before using any botanical supplement. Alcohol is not advised during pregnancy.',
    },
  },
  {
    id: 'difference',
    question: {
      zh: '和市面常見酒局應援產品有什麼不同？',
      en: 'How is this different from typical night-out supplements?',
    },
    answer: {
      zh: '市面常見產品多半單靠薑黃、維他命 B 群或 DHM；醉貓物語嚴選「水飛薊 200mg」經典主力，搭配「朝鮮薊、蒲公英根、鋸棕櫚與膽鹼」4 位少見草本與營養隊友，美國紐澤西 cGMP 廠房製造，並裝進 60×48×16mm 掌心小鐵盒，好看又好帶。',
      en: 'While most options rely on turmeric, B-vitamins, or DHM alone, Sober Cats pairs 200mg Milk Thistle with four distinctive allies—Artichoke, Dandelion Root, Saw Palmetto, and Choline—crafted in a USA cGMP facility and housed in a pocketable 60×48×16mm flip-top tin.',
    },
  },
  {
    id: 'wholesale-partner',
    question: { zh: '如何成為合作通路？', en: 'How can my wine shop, bar, or restaurant stock Sober Cats?' },
    answer: {
      zh: '歡迎點擊導覽列的「店家進駐」填寫合作洽詢表單，或直接來信 Adam (adam.cheung@taste-tv.com)。我們提供不佔空間的收銀台專屬陳列架、靈活起訂方案與 Wine Luxe 媒體宣傳資源。',
      en: 'Head to the Stock Sober Cats page to submit a quick inquiry, or email Adam directly at adam.cheung@taste-tv.com. We offer compact countertop displays, flexible starter quantities, and Wine Luxe media support.',
    },
  },
];
