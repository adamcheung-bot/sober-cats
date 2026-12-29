# PRD: 醉貓物語（酔い猫物語 / Sober Cats）品牌互動官網

## 1. 專案總覽與技術規格（Project Overview & Tech Stack）

* **品牌名稱**：醉貓物語｜酔い猫物語｜Sober Cats（by Wine Luxe）
* **產品本質**：便攜式掌心翻蓋小鐵盒裝草本營養補充膠囊（每盒 8 粒，美國製造）。
* **風格定位**：**「復古日系居酒屋菜單 × 貼紙雜誌風（Soft Retro Japanese Editorial）」**——生動、調皮、微醺親和，像一位懂酒又不說教的酒友貓。**切忌**做成冷峻高端精品風或冰冷醫療藥廠風。
* **裝置優先順序**：**Mobile-First（手機優先）**，同時完美支援桌面版寬螢幕瀏覽。
* **技術棧要求（供 Google AI Studio 生成）**：
  * 使用 **React + Tailwind CSS + Lucide React Icons**。
  * 建立單頁應用（SPA），透過 React state 實作流暢的頂部頁面切換（`home` / `stockists` / `checkin` / `wholesale` / `details`），確保所有連結與按鈕在預覽環境中都能 100% 正常運作，不出現死連結。
  * 實作全域雙語切換狀態 `lang`（`'zh'` 繁體中文 / `'en'` English），所有 UI 文案即時切換，並保留「酔い猫物語」作為視覺裝飾印章。
  * **視覺素材策略（關鍵）**：請勿使用會失效的外部圖床 URL。請為「翻蓋銀色小鐵盒」、「4 種醉貓表情插畫」與「5 種草本圖示」編寫**精緻、統一線條粗細（`stroke="#2C221E"`）的日系復古風格 Inline SVG**，同時在鐵盒區域預留清楚註解的圖片替換插槽（方便日後換上實拍商品圖）。

---

## 2. UI 設計系統（Design System & Visual Tokens）

請嚴格遵守以下視覺規範，維持全站一致的印刷感與俏皮氛圍：

| 設計項目 | 規格設定 | 使用情境 |
| :--- | :--- | :--- |
| **主背景色** | `#F7F3E9`（暖米白 Warm Cream） | 全站底色，營造日系餐酒館菜單溫度 |
| **卡片底色** | `#FFFFFF` / `#FFFDF9` | 內容卡片、互動面板、表格 |
| **主文字與邊框** | `#2C221E`（復古炭棕 Retro Charcoal） | 所有內文、標題及 `2px solid #2C221E` 卡片描邊 |
| **主強調色（CTA）** | `#E85D3F`（微醺橘紅 Tipsy Coral） | 主按鈕、價錢標籤、重點裝飾線 |
| **輔助跳色 1** | `#F2B830`（芥末黃 Mustard） | 趣味貼紙印章、醉貓狀態高亮、跑馬燈底色 |
| **輔助跳色 2** | `#4E7A5B`（鼠尾草綠 Herbal Sage） | 1+4 植物成分標籤、cGMP 與美國製造安心章 |
| **卡片陰影與按鈕** | `shadow-[4px_4px_0px_#2C221E]` | 硬邊復古陰影；按鈕按壓時（`active`）位移 `2px` 並縮減陰影，營造實體按鈕手感 |
| **貼紙印章樣式** | 圓形或鋸齒形標籤，微微傾斜 `-6deg` 或 `5deg` | 用於「Made in USA」、「cGMP」、「2.6 大卡・零糖」等安心標章 |
| **字體建議** | 載入 Google Fonts：`Fraunces`（英文字標）、`Outfit`（英文內文）、`Noto Sans TC`（中文主體）、`Zen Maru Gothic`（日文與圓潤裝飾標題） | 呈現復古大膽又友善易讀的排版層次 |

---

## 3. 全域介面與導覽架構（Global Layout & Navigation）

* **進站規則**：**不可設置**年齡驗證彈窗（Age Gate），因為本產品為草本營養補充品而非酒精飲品。
* **頂部導覽列（Sticky Header）**：
  * 左側：品牌 Logo（可愛微醺貓頭 SVG ＋ `醉貓物語` / `Sober Cats` ＋ 小字印章 `酔い猫物語`），點擊回首頁。
  * 中間（桌面版 4 連結）：`今晚怎麼吃 / Night-Out Guide`（捲動至吃法區）、`配方解密 / Inside the Tin`（捲動至成分區）、`領養據點 / Find the Cat`（切至 `stockists`）、`店家進駐 / Stock Sober Cats`（切至 `wholesale`）。
  * 右側：`中 / EN` 膠囊切換開關 ＋ 橘紅主按鈕 `帶一盒出門 / Grab a Tin`（點擊跳至 `stockists` 或開購買視窗）。
  * 手機版：外層保留 Logo、`中 / EN` 切換與漢堡選單按鈕（點擊展開全螢幕暖米白選單）。
  * **例外**：進入 `checkin`（QR 醉貓回報站）頁面時，隱藏複雜選單，僅保留簡潔 Logo 與「返回官網」連結，讓掃碼用戶專心完成 30 秒問卷。
* **手機底部固定購買條（Mobile Sticky Bottom Bar）**：
  * 僅在手機螢幕（`md:hidden`）且向下捲動超過 Hero 區後平滑浮現。
  * 膠囊造型浮動條：左側顯示 `試賣價 HK$98`（附劃線原價 `HK$118`），右側為橘紅色大按鈕 `去買一盒 / Grab a Tin`。

---

## 4. 頁面功能規格與核心互動（Page-by-Page Functional Specs）

### 頁面 1：首頁（`home`）— 7 個連貫區塊

#### 區塊 1.1：Hero 首屏＋「啪一聲」翻蓋鐵盒互動
* **排版**：桌面版左右雙欄（左文案、右互動鐵盒舞台）；手機版上方視覺、下方文案。
* **核心互動（Interactive Flip-Top Tin）**：
  * 繪製一個精緻復古銀色圓角長方翻蓋鐵盒 SVG，盒面印有醉貓圖案與 `SOBER CATS / 酔い猫物語`。
  * 附帶明確互動提示標籤（`點我開盒！/ Tap to pop open!`）。
  * **點擊或 Hover 觸發開蓋動畫**：上蓋以 3D 透視或平滑旋轉向上掀開，內部露出一包鋁箔封存袋、8 粒草本膠囊與一隻舉杯探頭的微醺貓，並彈出浮動小氣泡：`60 × 48 × 16 mm · 塞得進小廢包！`。再次點擊可闔上。
* **文案與 CTA**：
  * 頂部小標籤：`酔い猫物語 · 酒局口袋應援員` / `酔い猫物語 · Your Pocket Night-Out Ally`
  * H1：`今晚有局？記得帶隻醉貓出門。` / `Plans tonight? Take the cat along.`
  * 副標：`藏在掌心小鐵盒裡的 8 粒美製草本膠囊。晚餐小酌、品酒會或臨時續攤，讓你盡興微醺，也替明天多留一點餘裕。` / `Eight USA-made herbal capsules tucked inside a pocket-sized flip-top tin. Made for dinners, tastings, and spontaneous nights out—so you can enjoy tonight and feel more at ease tomorrow.`
  * 雙按鈕：主按鈕 `去領養一盒 (HK$98)` / `Grab a Tin (HK$98)`；次按鈕 `看今晚怎麼吃` / `See How to Take It`（平滑捲動至吃法區）。
  * 底部 3 顆復古徽章：`掌心翻蓋鐵盒`、`每盒 8 粒鋁袋封存`、`美國 cGMP 廠製造`。

#### 區塊 1.2：復古跑馬燈分隔帶（CSS Infinite Marquee）
* 芥末黃底（`#F2B830`）配上下 `2px` 炭棕框線，無限緩慢橫向捲動：
  `PLANS TONIGHT? TAKE THE CAT ALONG 🐾 60×48×16MM POCKET TIN 🐾 8 HERBAL CAPSULES 🐾 MADE IN USA (cGMP) 🐾 酔い猫物語 🐾`

#### 區塊 1.3：今晚跑局指南（互動吃法切換器）
* **標題**：`今晚打算喝到第幾回合？` / `What’s the vibe tonight?`
* **互動設計**：3 顆大尺寸膠囊型情境按鈕，點擊後下方卡片絲滑切換內容與對應的**醉貓狀態 SVG 插畫**：
  1. **選項 A：`飯局／品酒會`（`Pre-Game Ready`）** → **清醒貓 SVG（戴小領結、精神奕奕）**
     * 劑量標籤：`飲酒前 1 小時 ｜ 2 粒` / `1 hr before drinking ｜ 2 capsules`
     * 文案：`優雅赴約前先在包裡掏出小鐵盒。開瓶之前先就位，整晚從容品酒不慌張。` / `Slip two capsules before the first pour. Settle into dinner or a tasting knowing you came prepared.`
  2. **選項 B：`酒吧／臨時續攤`（`Late-Night Backup`）** → **微醺貓 SVG（雙頰泛紅、眼神迷濛）**
     * 劑量標籤：`飲酒中或結束後 ｜ 2–3 粒` / `During or after drinking ｜ 2–3 capsules`
     * 文案：`說好只喝一杯結果變三杯？沒關係，口袋裡還有貓。喝完搭一杯溫水，乖乖回家睡個好覺。` / `One glass turned into three? No judgment here. Pair with a tall glass of water before calling it a night.`
  3. **選項 C：`平時日常`（`Off-Duty Wellness`）** → **養生伸懶腰貓 SVG（閉眼微笑、泡茶感）**
     * 劑量標籤：`日常保養 ｜ 每次 1 粒，每日 3 次` / `Daily care ｜ 1 capsule, 3 times a day`
     * 文案：`不只陪你跑局，平日應酬密集、熬夜趕工也能當作日常草本與營養補給。` / `Not just for big nights. Keep your routine supported on busy weekdays with gentle botanical nutrition.`
* **底部提示**：`一盒 8 粒，剛剛好陪你走過 3–4 場小聚。別忘了多喝水、量力而為喔！`

#### 區塊 1.4：「比一比有多小」口袋尺寸對比器（Pocket Size Comparator）
* 緊扣鐵盒真實尺寸 `60 × 48 × 16 mm`。
* 提供 3 個切換標籤：`vs AirPods 充電盒`、`vs 口紅`、`vs 侍酒師開瓶器`。
* 在格線筆記紙風格的畫布上，按真實相對比例並排呈現醉貓鐵盒 SVG 與對照物 SVG，並標示 `60mm × 48mm`，下方附俏皮旁白：`比名片還迷你，塞進牛仔褲口袋或小廢包都零存在感；吃完還能拿來裝薄荷糖或耳塞！`。

#### 區塊 1.5：配方解密——「1 + 4」草本小隊（可翻轉成分卡）
* **標題**：`不只靠薑黃撐場的「1 + 4」草本小隊` / `Beyond the usual turmeric: Meet our 1 + 4 botanical crew`
* **差異化對比小條**：輕巧對比欄——左邊灰淡標示「市面常見：薑黃 / B 群 / DHM」→ 右邊鼠尾草綠亮起「醉貓配方：1 位經典主力 ＋ 4 位少見草本與營養隊友」。
* **5 張可點擊翻面／展開卡片（Flip Cards）**（正面：草本 SVG ＋ 中英文名 ＋ 一句白話亮點 ＋ `點擊看規格`；背面：精確毫克數 ＋ 成分角色定位）：
  1. **水飛薊萃取 Milk Thistle Extract**（正面：經典草本主力，打好日常底氣｜背面：`200 mg / 粒` — 草本界公認的日常保養核心成分）
  2. **朝鮮薊 Artichoke**（正面：大餐配美酒後的清爽植萃｜背面：`100 mg / 粒` — 歐洲餐桌常見植物，支援餐後消化節奏）
  3. **蒲公英根 Dandelion Root**（正面：微醺後的輕盈調整｜背面：`100 mg / 粒` — 溫和傳統草本植物，輔助消化與清爽感）
  4. **鋸棕櫚 Saw Palmetto**（正面：同類少見的特色植物｜背面：`50 mg / 粒` — 罕見於同類產品的獨特草本配方，增加層次）
  5. **膽鹼 Choline**（正面：維持正常代謝的關鍵營養｜背面：`50 mg / 粒` — 必要營養素，支援正常生理代謝與營養平衡）
* **安心印章列（3 顆傾斜貼紙）** ＋ 連結按鈕 `查看完整營養標示與 FAQ →`（跳至 `details` 頁）：
  * `MADE IN USA`（美國紐澤西 Vitamins for Life 廠）
  * `cGMP 認證廠房`
  * `2.6 大卡 · 零糖 · 零反式脂肪`

#### 區塊 1.6：品牌起源故事（Our Story）
* **標題**：`一隻從無數品酒會誕生的貓` / `Born from a thousand tastings`
* **版面**：三格復古漫畫感卡片或左右敘事＋金句引文卡。
* **核心故事**：講述《酒派雜誌 Wine Luxe Magazine》創辦人兼總編輯 **Nelson Siu** 常年穿梭品酒會、晚宴與酒吧活動，親身試遍市面產品後遇見這款美國廠房草本膠囊，連酒界同行試過都頻頻詢問，於是聯手原製造商裝進可愛便攜的翻蓋小鐵盒。
* **創辦人金句卡（合規版）**：
  * **ZH**：「跑了這麼多年品酒局，試過無數產品，終於遇見一款讓我隔天狀態截然不同、而且願意天天帶在身上的口袋拍檔。」—— Nelson Siu，《Wine Luxe》創辦人兼總編輯
  * **EN**：“After years of tastings and dinners, I’d tried just about everything. This was the one botanical capsule that made me actually want to keep a tin in my pocket.” —— Nelson Siu, Founder & Editor-in-Chief, *Wine Luxe Magazine*

#### 區塊 1.7：三合一行動導流區（Buy / Check-In / Wholesale）
* 3 張色塊分明的入口卡片，引導不同訪客前往對應分頁：
  1. **立即領養（橘紅邊框）**：線上 LUXE is MALL 試賣價 HK$98，或找全港合作酒鋪 → 跳至 `stockists`。
  2. **昨晚有喝？來報平安（芥末黃底）**：掃描鐵盒背面 QR Code 填 30 秒微醺日記領驚喜 → 跳至 `checkin`。
  3. **酒鋪／酒吧合作（炭棕深色卡）**：讓醉貓蹲在你的收銀台，零壓力順手加購 → 跳至 `wholesale`。

---

### 頁面 2：領養據點（`stockists`）
* **置頂官方網購大卡片**：
  * **LUXE is MALL 官方商城**，標示試賣價 `HK$98`（劃線建議零售價 `HK$118`），按鈕外連 `https://www.luxeismall.com/sober-cats`（開新分頁）。
* **線下據點列表（含地區篩選）**：
  * 篩選膠囊按鈕：`全部 All`、`港島 HK Island`、`九龍 Kowloon`、`新界 New Territories`。
  * 預置 4–6 張範例據點卡片（標題清楚標註為範例門市，例如 `中環精選酒鋪（範例據點）`），顯示地址、營業時間與 `Google Maps 導航` 按鈕，方便未來直接替換真實合作清單。

---

### 頁面 3：醉貓回報站（`checkin` — 鐵盒背面 QR 專屬頁）
* 對應商業驗證流程（Capture → Test → Scale），設計成**單頁 3 步驟滑順互動問卷**（附上方進度條，手機單手 30 秒內可點完）：
  * **Step 1**：昨晚喝了什麼？（可複選圖示按鈕：`葡萄酒 Wine`、`啤酒 Beer`、`調酒 Cocktails`、`烈酒 Spirits`、`混酒 Mixed`）
  * **Step 2**：什麼時候吃醉貓？（單選：`開喝前 1 小時`、`飲酒中`、`喝完後`、`飲前＋飲後都有`）
  * **Step 3**：今天早上狀態如何？（1–5 顆醉貓臉譜評分按鈕，從「還在宿醉太空」到「滿血復活準備再約」）＋ 選填一句心得。
  * **完成畫面**：跳出歡呼醉貓 SVG、感謝語，並顯示一組可一鍵複製的專屬回饋折扣碼（例如 `MEOW10`）與前往 LUXE is MALL 補貨按鈕。

---

### 頁面 4：店家進駐（`wholesale` — B2B 批發與陳列）
* **重要限制**：**絕不在公開網頁顯示具體批發底價（如 HK$58 / HK$68）或毛利率數字**，避免影響零售價觀感。
* **收銀台三步加購動線圖**：用視覺化箭頭卡片展示 `1. 客人挑選今晚的酒` → `2. 結帳時看到櫃檯醉貓` → `3. 笑著順手加購一盒`。
* **3 大合作優勢**：精巧不佔空間的收銀台展示架支援、友善靈活的首批起訂量、極具吸引力的零售毛利與品牌行銷曝光（IG / YouTube / Wine Luxe 雜誌）。
* **互動式合作洽詢表單**：欄位包含「店家名稱」、「類型（酒鋪 / 酒吧 / 餐廳 / 其他）」、「聯絡人」、「聯絡 Email 或 WhatsApp」、「預計上架時間與備註」。送出後顯示溫馨確認狀態，並提供直接寄信聯絡窗口：`Adam (adam.cheung@taste-tv.com)`。

---

### 頁面 5：成分規格與常見問題（`details`）
* **完整營養標示表（每 1 粒膠囊）**：
  * 熱量 Energy：`2.600 kcal`
  * 蛋白質 Protein：`0.009 g`
  * 總脂肪 Total Fat：`0.060 g`（反式脂肪 Trans Fat：`0 g`）
  * 碳水化合物 Carbohydrate：`0.260 g`（糖 Sugar：`0 g`）
  * 鈉 Sodium：`1.000 mg`
* **生產與品質資訊卡**：產地 `MADE IN USA`、製造商 `VITAMINS FOR LIFE (New Jersey, USA)`、認證 `cGMP Certified`。
* **手風琴式常見問題（FAQ Accordion，6 題）**：涵蓋「什麼時候吃最好？」、「沒喝酒可以吃嗎？」、「一盒有幾粒、怎麼保存？」、「孕婦或服藥中可以吃嗎？」、「和市面解酒產品有什麼不同？」、「如何成為合作通路？」。

---

### 全站頁尾與合規聲明（Global Footer）
* **社群連結**：Instagram · YouTube · Wine Luxe Magazine。
* **隱藏彩蛋按鈕**：頁尾角落放一個小字連結 `404 喝醉測試`，點擊可彈出俏皮 404 彩蛋畫面（`這頁大概喝醉走丟了，先喝杯水再回首頁吧！`）。
* **必備合規與免責聲明（中英雙語，不可刪減）**：
  * **ZH**：本產品為日常草本及營養補充食品，非醫藥用品，無意用於診斷、治療、治癒或預防任何疾病，亦不可替代理性飲酒。懷孕、哺乳期間或有特殊健康狀況者，食用前請先諮詢醫師意見。請勿向未成年人士售賣或供應酒精飲品，孕婦亦不建議飲酒。
  * **EN**：This product is a botanical dietary supplement and is not intended to diagnose, treat, cure, or prevent any disease, nor is it a substitute for responsible drinking. Consult a healthcare professional before use if you are pregnant, breastfeeding, or have a medical condition. Alcohol is not advised for pregnant women or minors.
* **版權**：`© 2026 醉貓物語 Sober Cats (酔い猫物語) · By Wine Luxe`

---

## 5. 嚴格合規紅線與驗收標準（Guardrails for AI Generation）

1. **零醫療化禁用詞清單**：全站中英文文案**嚴禁**出現「治療宿醉」、「保證解酒」、「千杯不醉」、「護肝療效」、「預防肝病」、「cure hangover」、「prevent hangover」、「hangover relief guarantee」等字眼。統一改用「酒局應援」、「隔日舒適感」、「草本代謝與日常保養」、「support recovery / daily wellness」。
2. **商業保密原則**：不可在前端程式碼或畫面中暴露內部批發成本、鐵盒製造報價（RMB）或批發價。
3. **無破圖與完整互動**：所有互動元素（鐵盒開蓋、吃法切換、尺寸對比、成分翻卡、中英切換、30 秒問卷、FAQ 展開、B2B 表單提交）皆需有真實狀態變化與細膩微動畫，不可出現無反應的假按鈕。