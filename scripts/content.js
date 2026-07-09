import { englishFromGoogle } from "./google-translations.js";

const localized = (zh) => ({
  "zh-TW": zh,
  en: englishFromGoogle(zh),
});

export const profile = {
  name: localized("劉俊興"),
  displayName: localized("劉俊興 Isaac Lau Jun Xing"),
  role: localized("視覺傳達設計師"),
  email: "isaaclaujx@gmail.com",
  facebook: "https://www.facebook.com/isaaclaujx?locale=zh_TW",
  threads: "https://www.threads.com/@junxing0613?hl=zh-tw",
  resume: "assets/resume/isaac-lau-jun-xing-resume.pdf",
  bio: localized(
    "我來自馬來西亞，畢業於玄奘大學視覺傳達設計學系。我喜歡把品牌、文字與空間整理成清楚而有記憶點的視覺系統，並持續探索設計與網頁互動之間的可能",
  ),
};

export const siteText = {
  meta: {
    title: localized("劉俊興作品集｜視覺傳達設計師"),
    description: localized(
      "劉俊興 Isaac Lau Jun Xing，視覺傳達設計師作品集",
    ),
    ogDescription: localized("品牌、圖像、空間與數位體驗作品"),
  },
  navigation: {
    label: localized("主要導覽"),
    home: localized("首頁"),
    work: localized("作品"),
    about: localized("關於"),
    contact: localized("聯絡"),
    menu: localized("選單"),
    close: localized("關閉選單"),
    skip: localized("跳至主要內容"),
    language: localized("語言"),
  },
  hero: {
    introduction: localized("一個喜歡找樂子的設計師"),
    viewWork: localized("瀏覽作品"),
    resume: localized("查看履歷"),
    featured: localized("主打專案"),
    featuredTitle: localized("立在光年"),
    featuredMeta: localized("2026 臺北捷運燈飾案"),
    featuredDuty: localized("主視覺延伸・場景效果圖・燈飾設計"),
    featuredAria: localized("開啟立在光年專案"),
    featuredAlt: localized("2026 臺北捷運燈飾案立在光年場地實拍"),
    openProject: localized("開啟專案"),
  },
  work: {
    eyebrow: localized("精選作品"),
    title: localized("設計不是裝飾，而是讓想法被看見"),
    previous: localized("上一組作品"),
    next: localized("下一組作品"),
    open: localized("放大檢視"),
  },
  about: {
    eyebrow: localized("關於我"),
    title: localized("喜歡設計的樂子人"),
    skillsLabel: localized("專業工具"),
    skills: localized(
      "Adobe Illustrator・Photoshop・InDesign・HTML・CSS・JavaScript・AI 創作工具",
    ),
    educationLabel: localized("學歷"),
    education: localized("玄奘大學 視覺傳達設計學系｜2021–2025"),
    recognitionLabel: localized("證照與經歷"),
    recognition: localized(
      "TQC+ 平面設計專業人員・華語文能力測驗聽力 C2／閱讀 C1・兩度入圍金犢獎",
    ),
  },
  contact: {
    eyebrow: localized("一起合作"),
    title: localized("聯絡資訊"),
    body: localized("歡迎來信聊聊品牌、視覺、展場與數位體驗"),
    email: localized("寄送 Email"),
    copy: localized("複製信箱"),
    copied: localized("信箱已複製"),
    copyFailed: localized("無法自動複製，請手動選取信箱"),
    resume: localized("下載履歷 PDF"),
    social: localized("社群連結"),
  },
  lightbox: {
    label: localized("作品檢視器"),
    close: localized("關閉作品"),
    previous: localized("上一張"),
    next: localized("下一張"),
    counter: localized("第 {current} 張，共 {total} 張"),
  },
  misc: {
    imageError: localized("圖片暫時無法顯示"),
  },
};

export const portfolioSections = [
  {
    id: "character-design",
    category: "character",
    number: "01",
    title: localized("IP／角色設計"),
    description: localized(
      "把甜點的輪廓與性格轉化成一組親切、有延展性的角色家族",
    ),
    items: [
      ["chocolate", "巧克力", "chocolate.webp"],
      ["croissant", "可頌", "croissant.webp"],
      ["cup-cake", "杯子蛋糕", "cup_cake.webp"],
      ["macarons", "馬卡龍", "macarons.webp"],
      ["polo-bun", "菠蘿麵包", "polo_bun.webp"],
      ["pudding", "布丁", "pudding.webp"],
      ["sub", "潛艇堡", "sub.webp"],
    ].map(([id, zh, image]) => ({
      id: `character-${id}`,
      category: "character",
      title: localized(zh),
      image: `assets/images/ip_design/${image}`,
      alt: localized(`${zh}角色設計作品`),
    })),
  },
  {
    id: "poster-design",
    category: "poster",
    number: "02",
    title: localized("海報設計"),
    description: localized(
      "以字體、色彩與節奏建立活動的第一印象，讓資訊在遠近距離都能被快速理解",
    ),
    items: [
      ["chess-challenge", "棋牌闖關賽", "chess_challenge.webp"],
      ["chess-recruitment", "棋牌社招募", "chess_club_recruitment.webp"],
      ["christmas-market", "社團聖誕市集", "christmas_market.webp"],
      ["game-taste", "遊戲滋味", "game_taste.webp"],
      ["magic-war", "魔法大戰聯合宿營", "magic_war.webp"],
      ["mahjong", "第二届雀王爭霸賽", "mahjong_competition.webp"],
      ["perfume-poster", "香水海報", "香水海報.png"],
      ["anessa-sunscreen", "Anessa 防曬", "Anessa_防曬.png"],
    ].map(([id, zh, image]) => ({
      id: `poster-${id}`,
      category: "poster",
      title: localized(zh),
      image: `assets/images/poster_design/${image}`,
      alt: localized(`${zh}活動海報設計`),
    })),
  },
  {
    id: "lightyear",
    category: "lightyear",
    number: "03",
    title: localized("2025 臺北捷運燈飾案｜立在光年"),
    description: localized(
      "從主視覺延伸至場景效果與燈飾造型，讓光成為引導動線、塑造節慶感受的空間語言",
    ),
    duties: localized("主視覺延伸・場景效果圖・燈飾設計"),
    items: [
      "152375.webp",
      "152376.webp",
      "152377.webp",
      "152378.webp",
      "152380.webp",
      "152381.webp",
      "152382.webp",
      "152383.webp",
      "152384.webp",
      "152385.webp",
    ].map((image, index) => ({
      id: `lightyear-${index + 1}`,
      category: "lightyear",
      title: localized(`立在光年・場景 ${index + 1}`),
      image: `assets/images/tender_design/${image}`,
      alt: localized(
        `2026 臺北捷運燈飾案「立在光年」場地實拍與設計呈現 ${index + 1}`,
      ),
    })),
  },
  {
    id: "lettering",
    category: "lettering",
    number: "04",
    title: localized("文字設計"),
    description: localized("讓文字本身成為情緒與畫面的主角"),
    items: [
      {
        id: "lettering-happy-valentine",
        category: "lettering",
        title: localized("Happy Valentine's"),
        image: "assets/images/text_design/happy_valentine's.webp",
        alt: localized("Happy Valentine's 情人節文字設計"),
      },
      {
        id: "lettering-portfolio-logotype",
        category: "lettering",
        title: localized("作品集"),
        image: "assets/images/protfolio_logotype.webp",
        alt: localized("像素作品集文字設計"),
      },
    ],
  },
];

export const allPortfolioItems = portfolioSections.flatMap(({ items }) => items);
