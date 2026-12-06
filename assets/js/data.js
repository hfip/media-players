/* ==========================================================================
   دليل مشغلات الميديا — قاعدة البيانات
   --------------------------------------------------------------------------
   لإضافة مشغل جديد:
   1) انسخ أي عنصر من العناصر أدناه والصقه في نهاية المصفوفة.
   2) غيّر id و name و tagline و description و icon.
   3) أضف المنصات داخل platforms:
      iphone | ipad | android | androidtv | appletv
   4) أضف روابط المتاجر داخل links (appstore / googleplay).
   5) احفظ الملف وارفع التعديل إلى GitHub — لا يحتاج الموقع إلى build.
   ========================================================================== */

const PLATFORMS = {
  iphone:   { label: "iPhone",     short: "iPhone" },
  ipad:     { label: "iPad",       short: "iPad" },
  android:  { label: "Android",     short: "Android" },
  androidtv:{ label: "Android TV", short: "Android TV" },
  appletv:  { label: "Apple TV",   short: "Apple TV" },
  metaquest:{ label: "Meta Quest", short: "Quest" },
  visionos: { label: "visionOS",   short: "visionOS" },
  mac:      { label: "Mac",        short: "Mac" },
  windows:  { label: "Windows",    short: "Windows" },
  linux:    { label: "Linux",      short: "Linux" },
  tizen:    { label: "Tizen OS",   short: "Tizen" }
};

const CATEGORIES = {
  general: "مشغّل عام",
  library: "مكتبة وسائط",
  iptv:    "IPTV"
};

const PLAYERS = [
  {
    id: "infuse",
    name: "Infuse",
    developer: "Firecore",
    tagline: "مكتبة وسائط أنيقة تشغّل كل شيء تقريبًا",
    description: "مشغّل ومكتبة وسائط لـ iPhone وiPad وApple TV، يشغّل 4K HDR وDolby Vision، ويتصل بـ NAS وPlex وEmby وJellyfin والسحابة، مع ترجمات تلقائية ومزامنة Trakt.",
    icon: "assets/icons/infuse.jpg",
    accent: "#3b82f6",
    platforms: ["iphone", "ipad", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Pro",
    ratings: [
      { store: "appstore", score: 4.67, count: 28790 }
    ],
    features: ["4K HDR", "Dolby Vision", "Dolby & DTS", "SMB / NAS", "Plex / Emby / Jellyfin", "AirPlay", "ترجمات OpenSubtitles", "مزامنة Trakt"],
    specs: { version: "8.5.11", size: "196 MB", minOS: "iOS 18+", age: "4+", updated: "23 نوفمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id1136220934" },
    note: "بعض الميزات المتقدمة تتطلب اشتراك Infuse Pro.",
    rank: 1
  },
  {
    id: "vlc",
    name: "VLC",
    developer: "VideoLAN",
    tagline: "المشغّل المفتوح المصدر الذي لا يرفض صيغة",
    description: "مشغّل وسائط مجاني ومفتوح المصدر من VideoLAN، يشغّل معظم الصيغ بدون تحويل، ويدعم البث من الشبكة والسحابة والترجمات المتقدمة على جميع المنصات.",
    icon: "assets/icons/vlc.jpg",
    accent: "#f97316",
    platforms: ["iphone", "ipad", "android", "androidtv", "appletv"],
    category: "general",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "appstore", score: 3.72, count: 6142 },
      { store: "googleplay", score: 4.05, count: 2015183 }
    ],
    features: ["كل الصيغ الشائعة", "ترجمات SSA / ASS", "SMB / FTP / NFS", "UPnP / DLNA", "AirPlay وChromecast", "بدون إعلانات", "مفتوح المصدر"],
    specs: { version: "3.7.4", size: "67 MB", minOS: "iOS 13+", age: "4+", updated: "3 نوفمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id650377962",
      googleplay: "https://play.google.com/store/apps/details?id=org.videolan.vlc",
      testflight: "https://testflight.apple.com/join/q6gm0qgr"
    },
    rank: 2
  },
  {
    id: "plex",
    name: "Plex",
    developer: "Plex, Inc.",
    tagline: "مكتبتك الخاصة مع أفلام وقنوات مباشرة",
    description: "تطبيق Plex لجميع المنصات، يجمع مكتبتك الشخصية من Plex Media Server مع أفلام وقنوات تلفزيونية مجانية، وواجهة موحّدة لكل أجهزتك.",
    icon: "assets/icons/plex.jpg",
    accent: "#e5a00d",
    platforms: ["iphone", "ipad", "android", "androidtv", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Pass",
    ratings: [
      { store: "appstore", score: 4.60, count: 138020 },
      { store: "googleplay", score: 3.46, count: 490257 }
    ],
    features: ["Plex Media Server", "أفلام وقنوات مجانية", "4K HDR", "ترجمات", "مزامنة المشاهدة", "جميع المنصات"],
    specs: { version: "2026.23.1", size: "155 MB", minOS: "iOS 16+", age: "4+", updated: "26 نوفمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id383457673",
      googleplay: "https://play.google.com/store/apps/details?id=com.plexapp.android"
    },
    note: "تشغيل مكتبتك الشخصية يتطلب تثبيت Plex Media Server. بعض الميزات تتطلب Plex Pass.",
    rank: 3
  },
  {
    id: "mx-player",
    name: "MX Player",
    developer: "Amazon Mobile",
    tagline: "أشهر مشغّل فيديو على Android",
    description: "مشغّل فيديو قوي لـ Android وAndroid TV، يدعم معظم الصيغ مع تسريع عتادي وترجمات ووضع للأطفال وإدارة ملفات وإيماءات تشغيل.",
    icon: "assets/icons/mx.png",
    accent: "#f59e0b",
    platforms: ["android", "androidtv"],
    category: "general",
    priceType: "free",
    priceLabel: "مجاني + إعلانات",
    ratings: [
      { store: "googleplay", score: 4.22, count: 14394154 }
    ],
    features: ["كل الصيغ", "تسريع HW / HW+", "ترجمات", "وضع الأطفال", "إدارة ملفات", "إيماءات", "Android TV"],
    specs: { age: "للجميع", updated: "3 ديسمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=com.mxtech.videoplayer.ad" },
    note: "النسخة المجانية مدعومة بالإعلانات، وتتوفر نسخة Pro منفصلة.",
    rank: 4
  },
  {
    id: "nplayer",
    name: "nPlayer",
    developer: "Newin Inc.",
    tagline: "مشغّل قوي بترميز DTS وDolby",
    description: "مشغّل فيديو شامل لـ iPhone وiPad، يدعم DTS وDolby، ويتصل بـ SMB وWebDAV وFTP وDLNA والسحابة، مع تحكم كامل بالإيماءات والترجمات.",
    icon: "assets/icons/nplayer.jpg",
    accent: "#0ea5e9",
    platforms: ["iphone", "ipad"],
    category: "general",
    priceType: "paid",
    priceLabel: "مدفوع · $4.99",
    ratings: [
      { store: "appstore", score: 4.71, count: 1922 }
    ],
    features: ["DTS / Dolby", "SMB / WebDAV / FTP", "UPnP / DLNA", "Chromecast", "ترجمات SSA / ASS", "PiP", "سرعة 0.5x–4x"],
    specs: { version: "3.14.1", size: "61 MB", minOS: "iOS 15+", age: "17+", updated: "11 نوفمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id1116905928" },
    note: "شراء لمرة واحدة. يتوفر أيضًا nPlayer Plus بنسخة موسّعة.",
    rank: 5
  },
  {
    id: "vidhub",
    name: "VidHub",
    developer: "Oumi Software",
    tagline: "مكتبة فيديو متكاملة مع مزامنة iCloud",
    description: "مشغّل ومكتبة وسائط لـ iPhone وiPad وApple TV، يدعم SMB وWebDAV والسحابة وEmby وJellyfin وPlex، مع 4K HDR وترجمات وإدارة مكتبة.",
    icon: "assets/icons/vidhub.jpg",
    accent: "#8b5cf6",
    platforms: ["iphone", "ipad", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Pro",
    ratings: [
      { store: "appstore", score: 4.57, count: 3089 }
    ],
    features: ["4K HDR", "SMB / WebDAV", "Emby / Jellyfin / Plex", "السحابة", "ترجمات", "مزامنة iCloud", "تنظيم المكتبة"],
    specs: { version: "3.1.3", size: "177 MB", minOS: "iOS 16+", age: "4+", updated: "3 ديسمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id1659622164",
      testflight: "https://testflight.apple.com/join/uBGMwdk2"
    },
    note: "بعض الميزات تتطلب VidHub Pro.",
    rank: 6
  },
  {
    id: "jellyfin",
    name: "Jellyfin",
    developer: "Jellyfin Project",
    tagline: "مكتبة وسائط مجانية ومفتوحة بالكامل",
    description: "التطبيق الرسمي لـ Jellyfin على iPhone وiPad وAndroid وAndroid TV، يشغّل مكتبتك من سيرفر Jellyfin المجاني بدون اشتراكات أو تتبع.",
    icon: "assets/icons/jellyfin.jpg",
    accent: "#7b5cf0",
    platforms: ["iphone", "ipad", "android", "androidtv"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "appstore", score: 4.04, count: 516 },
      { store: "googleplay", score: 4.23, count: 7428 }
    ],
    features: ["مفتوح المصدر", "بدون اشتراكات", "Live TV", "ترجمات", "مزامنة", "سيرفر مجاني"],
    specs: { version: "1.8.0", size: "11 MB", minOS: "iOS 12.4+", age: "4+", updated: "15 سبتمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id1480192618",
      googleplay: "https://play.google.com/store/apps/details?id=org.jellyfin.mobile",
      testflight: "https://testflight.apple.com/join/jJP75akQ"
    },
    note: "يتطلب سيرفر Jellyfin خاصًا بك. على Apple TV استخدم تطبيق Swiftfin.",
    rank: 7
  },
  {
    id: "tivimate",
    name: "TiviMate",
    developer: "TiviMate",
    tagline: "أفضل تجربة IPTV على Android TV",
    description: "مشغّل IPTV مخصص لـ Android TV، يوفر دليل برامج EPG وتسجيلًا ومجموعات قنوات وواجهة مريحة تعمل بالريموت.",
    icon: "assets/icons/tivimate.png",
    accent: "#ef4444",
    platforms: ["androidtv"],
    category: "iptv",
    priceType: "freemium",
    priceLabel: "مجاني + Premium",
    ratings: [
      { store: "googleplay", score: 4.02, count: 8662 }
    ],
    features: ["IPTV / M3U", "EPG", "تسجيل", "مفضلة", "Xtream Codes", "واجهة للريموت", "Android TV"],
    specs: { age: "للجميع", updated: "22 يونيو 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=ar.tvplayer.tv" },
    note: "لا يوفّر التطبيق أي محتوى؛ أضف اشتراك IPTV قانونيًا. بعض الميزات تتطلب Premium.",
    rank: 8
  },
  {
    id: "senplayer",
    name: "SenPlayer",
    developer: "Yuesen Vision",
    tagline: "تشغيل 4K و8K مع تحسين بالذكاء الاصطناعي",
    description: "مشغّل وسائط لـ iPhone وiPad وApple TV، يدعم Emby وJellyfin وPlex وSMB وWebDAV وFTP، مع 4K/8K وHDR وتحسين الصورة.",
    icon: "assets/icons/senplayer.jpg",
    accent: "#f43f5e",
    platforms: ["iphone", "ipad", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Pro",
    ratings: [
      { store: "appstore", score: 4.68, count: 1309 }
    ],
    features: ["4K / 8K", "HDR / Atmos", "Emby / Jellyfin / Plex", "SMB / WebDAV / FTP", "Blu-ray ISO", "ترجمات مزدوجة", "AI Upscaling"],
    specs: { version: "6.3.3", size: "170 MB", minOS: "iOS 17+", age: "4+", updated: "1 ديسمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id6443975850" },
    note: "بعض ميزات التحسين والتشغيل المتقدمة تتطلب SenPlayer Pro.",
    rank: 9
  },
  {
    id: "filebar",
    name: "Filebar",
    developer: "Fileball",
    tagline: "مشغّل ومدير ملفات لـ Apple TV",
    description: "مشغّل وسائط ومدير ملفات من Fileball، يدعم SMB وWebDAV وFTP وEmby وPlex وJellyfin والسحابة، مع مشغّل فيديو وموسيقى.",
    icon: "assets/icons/filebar.jpg",
    accent: "#06b6d4",
    platforms: ["iphone", "ipad", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Pro",
    ratings: [
      { store: "appstore", score: 4.28, count: 351 }
    ],
    features: ["SMB / WebDAV / FTP", "Emby / Plex / Jellyfin", "السحابة", "مدير ملفات", "مشغل موسيقى", "ترجمات"],
    specs: { version: "1.4.14", size: "147 MB", minOS: "iOS 15+", age: "4+", updated: "26 نوفمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id1558391784" },
    note: "بعض الميزات تتطلب ترقية Pro.",
    rank: 10
  },
  {
    id: "emby",
    name: "Emby",
    developer: "Embi LLC",
    tagline: "سيرفر وسائط منزلي مع تطبيق لكل جهاز",
    description: "تطبيق Emby لـ iPhone وiPad وApple TV وAndroid وAndroid TV، يعرض مكتبتك مع ميتاداتا وتحكم أبوي وبث مباشر من سيرفر Emby.",
    icon: "assets/icons/emby.jpg",
    accent: "#52b54b",
    platforms: ["iphone", "ipad", "android", "androidtv", "appletv"],
    category: "library",
    priceType: "freemium",
    priceLabel: "مجاني + Premiere",
    ratings: [
      { store: "appstore", score: 3.06, count: 661 },
      { store: "googleplay", score: 3.60, count: 8307 }
    ],
    features: ["Emby Server", "ميتاداتا وأغلفة", "تحكم أبوي", "Live TV", "ترجمات", "جميع المنصات"],
    specs: { version: "2.2.59", size: "126 MB", minOS: "iOS 15+", age: "4+", updated: "25 نوفمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id992180193",
      googleplay: "https://play.google.com/store/apps/details?id=com.mb.android"
    },
    note: "التشغيل يتطلب شراءً داخل التطبيق أو اشتراك Emby Premiere.",
    rank: 11
  },
  {
    id: "kodi",
    name: "Kodi",
    developer: "Kodi Foundation",
    tagline: "مركز وسائط منزلي مفتوح المصدر",
    description: "مركز وسائط متكامل لـ Android وAndroid TV، يحوّل جهازك إلى HTPC مع إضافات وبث شبكي وLive TV ومكتبة ميتاداتا.",
    icon: "assets/icons/kodi.png",
    accent: "#17b2e7",
    platforms: ["android", "androidtv"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 3.73, count: 342031 }
    ],
    features: ["مفتوح المصدر", "إضافات", "SMB / NFS / UPnP", "Live TV / PVR", "ميتاداتا", "Android TV"],
    specs: { age: "للجميع", updated: "5 فبراير 2025" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=org.xbmc.kodi" },
    note: "بعض الإضافات قد تكون غير قانونية في بلدك؛ استخدم مصادر مرخّصة فقط.",
    rank: 12
  },
  {
    id: "just-player",
    name: "Just Player",
    developer: "Marcel Bokhorst",
    tagline: "مشغّل مفتوح المصدر خفيف بلا إعلانات",
    description: "مشغّل فيديو مفتوح المصدر لـ Android وAndroid TV مبني على Media3 وExoPlayer، يوفر تشغيلًا نظيفًا مع HDR ودعم ترجمات.",
    icon: "assets/icons/just.png",
    accent: "#22c55e",
    platforms: ["android", "androidtv"],
    category: "general",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 3.96, count: 3505 }
    ],
    features: ["مفتوح المصدر", "بدون إعلانات", "Media3 / ExoPlayer", "HDR", "ترجمات", "PiP", "Android TV"],
    specs: { age: "للجميع", updated: "22 نوفمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=com.brouken.player" },
    rank: 13
  },
  {
    id: "next-player",
    name: "Next Player",
    developer: "Anil Beesetti",
    tagline: "واجهة حديثة مبنية على Media3",
    description: "مشغّل فيديو مفتوح المصدر لـ Android وAndroid TV بواجهة عصرية، يدعم PiP والترجمات والتشغيل من الملفات والشبكة.",
    icon: "assets/icons/next.png",
    accent: "#14b8a6",
    platforms: ["android", "androidtv"],
    category: "general",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 4.38, count: 3779 }
    ],
    features: ["مفتوح المصدر", "Media3", "PiP", "ترجمات", "إيماءات", "Android TV"],
    specs: { age: "للجميع", updated: "22 نوفمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=dev.anilbeesetti.nextplayer" },
    rank: 14
  },
  {
    id: "nova",
    name: "Nova Video Player",
    developer: "Nova Team",
    tagline: "مكتبة أفلام ومسلسلات لشبكتك المنزلية",
    description: "مشغّل ومكتبة وسائط مفتوح المصدر لـ Android وAndroid TV، ينظّم مكتبتك من الشبكة مع أغلفة ومعلومات ومزامنة Trakt.",
    icon: "assets/icons/nova.png",
    accent: "#6366f1",
    platforms: ["android", "androidtv"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 4.26, count: 13838 }
    ],
    features: ["مفتوح المصدر", "SMB / UPnP", "أغلفة وميتاداتا", "Trakt", "ترجمات", "Android TV"],
    specs: { age: "للجميع", updated: "24 سبتمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=org.courville.nova" },
    rank: 15
  },
  {
    id: "outplayer",
    name: "Outplayer",
    developer: "Stephen Salerno",
    tagline: "بسيط وسريع مع دعم 4K HDR",
    description: "مشغّل فيديو خفيف لـ iPhone وiPad، يركّز على السرعة والبساطة، مع 4K HDR وصوت مكاني وPiP وإيماءات سلسة.",
    icon: "assets/icons/outplayer.jpg",
    accent: "#64748b",
    platforms: ["iphone", "ipad"],
    category: "general",
    priceType: "freemium",
    priceLabel: "مجاني + متقدم",
    ratings: [
      { store: "appstore", score: 4.58, count: 519 }
    ],
    features: ["4K HDR", "صوت مكاني", "PiP", "SMB عبر الملفات", "ترجمات مزدوجة", "إيماءات", "بدون إعلانات"],
    specs: { version: "2026.13", size: "43 MB", minOS: "iOS 17+", age: "4+", updated: "27 نوفمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id1449923287" },
    note: "التشغيل مجاني بالكامل. الميزات الإضافية عبر شراء Outplayer Advanced لمرة واحدة.",
    rank: 16
  },
  {
    id: "swiftfin",
    name: "Swiftfin",
    developer: "Jellyfin Project",
    tagline: "عميل Jellyfin الأصلي لـ Apple TV",
    description: "عميل Jellyfin رسمي وسريع لـ iPhone وiPad وApple TV، بواجهة أصلية ودعم Live TV وتسجيل البرامج.",
    icon: "assets/icons/swiftfin.jpg",
    accent: "#0ea5e9",
    platforms: ["iphone", "ipad", "appletv"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "appstore", score: 3.77, count: 286 }
    ],
    features: ["مفتوح المصدر", "Apple TV", "Live TV", "ترجمات", "واجهة أصلية", "بدون اشتراكات"],
    specs: { version: "1.7.1", size: "134 MB", minOS: "iOS 18.6+", age: "4+", updated: "16 نوفمبر 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id1604098728",
      testflight: "https://testflight.apple.com/join/SqNPfdxq"
    },
    note: "يتطلب سيرفر Jellyfin خاصًا بك.",
    rank: 17
  },
  {
    id: "stremio",
    name: "Stremio",
    developer: "Stremio",
    tagline: "مركز بث وإضافات لـ Android وQuest",
    description: "تطبيق Stremio لـ Android وAndroid TV وMeta Quest، يجمع مصادر البث والإضافات في واجهة واحدة مع مكتبة ومتابعة عبر الأجهزة.",
    icon: "assets/icons/stremio.png",
    accent: "#7c3aed",
    platforms: ["android", "androidtv", "metaquest"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 3.92, count: 80874 }
    ],
    features: ["إضافات", "مكتبة", "متابعة", "Android TV", "Meta Quest", "ترجمات"],
    specs: { age: "13+", updated: "24 نوفمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=com.stremio.one", metaquest: "https://www.meta.com/experiences/stremio/24009388261996890/" },
    note: "أضف مصادر وإضافات قانونية فقط.",
    rank: 18
  },
  {
    id: "kmplayer",
    name: "KMPlayer",
    developer: "PandoraTV",
    tagline: "مشغّل كلاسيكي بمواصفات قوية",
    description: "مشغّل وسائط من PandoraTV لـ iPhone وiPad وAndroid، يدعم صيغ الفيديو والترجمات المتقدمة والتحكم بالألوان والشبكة والسحابة.",
    icon: "assets/icons/kmplayer.jpg",
    accent: "#ef4444",
    platforms: ["iphone", "ipad", "android"],
    category: "general",
    priceType: "free",
    priceLabel: "مجاني + إعلانات",
    ratings: [
      { store: "appstore", score: 4.30, count: 3266 },
      { store: "googleplay", score: 4.08, count: 384083 }
    ],
    features: ["صيغ متعددة", "ترجمات SSA / ASS", "SMB / UPnP / FTP", "Google Drive / OneDrive", "تحكم بالألوان", "تكرار مقطع", "سرعة التشغيل"],
    specs: { version: "36.04.235", size: "137 MB", minOS: "iOS 13+", age: "4+", updated: "23 أبريل 2026" },
    links: {
      appstore: "https://apps.apple.com/app/id835776444",
      googleplay: "https://play.google.com/store/apps/details?id=com.kmplayer"
    },
    note: "بعض صيغ الصوت محجوبة لأسباب ترخيصية (DTS وEAC3 وغيرها).",
    rank: 19
  },
  {
    id: "sparkle-tv",
    name: "Sparkle TV",
    developer: "Hedekonsult",
    tagline: "مشغّل IPTV بواجهة تلفزيونية جميلة",
    description: "مشغّل IPTV لـ Android TV مع دعم Xtream وM3U وEPG وتسجيل، وواجهة مصممة للريموت.",
    icon: "assets/icons/sparkle.png",
    accent: "#f59e0b",
    platforms: ["androidtv"],
    category: "iptv",
    priceType: "freemium",
    priceLabel: "تجربة ثم شراء",
    ratings: [
      { store: "googleplay", score: 3.69, count: 1145 }
    ],
    features: ["IPTV / M3U", "Xtream", "EPG", "تسجيل", "ريموت", "Android TV"],
    specs: { age: "للجميع", updated: "3 ديسمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=se.hedekonsult.sparkle" },
    note: "لا يوفّر التطبيق أي محتوى؛ أضف اشتراك IPTV قانونيًا.",
    rank: 20
  },
  {
    id: "smarters",
    name: "Smarters Player Lite",
    developer: "WHMCS Smarters",
    tagline: "مشغّل IPTV بسيط لـ iPhone وiPad",
    description: "مشغّل IPTV لـ iPhone وiPad يدعم قوائم M3U وJSON مع بث مباشر وVOD، دون توفير أي محتوى من طرفه.",
    icon: "assets/icons/smarters.jpg",
    accent: "#0ea5e9",
    platforms: ["iphone", "ipad"],
    category: "iptv",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "appstore", score: 4.76, count: 459427 }
    ],
    features: ["M3U / JSON", "Live TV", "VOD", "ترجمات", "واجهة بسيطة"],
    specs: { version: "1.4.3", size: "78 MB", minOS: "iOS 15.6+", age: "4+", updated: "26 نوفمبر 2026" },
    links: { appstore: "https://apps.apple.com/app/id1628995509" },
    note: "لا يوفّر التطبيق أي قنوات أو محتوى؛ أضف قوائمك القانونية.",
    rank: 21
  }
];

const GUIDE_UPDATED = "6 ديسمبر 2026";

/* ==========================================================================
   إضافات TestFlight — التطبيقات التجريبية الجديدة
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "vesper",
    "name": "Vesper",
    "developer": "نسخة تجريبية",
    "tagline": "مكتبتك من Jellyfin وPlex وEmby على كل شاشتك",
    "description": "مشغّل ومكتبة وسائط يجلب أفلامك ومسلسلاتك من Jellyfin أو Emby أو Plex أو Silo أو مشاركة WebDAV إلى iPhone وiPad وApple TV، مع مزامنة المكتبة ومتابعة المشاهدة.",
    "icon": "assets/icons/vesper.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Jellyfin / Emby / Plex",
      "Silo وWebDAV",
      "مزامنة المكتبة",
      "متابعة المشاهدة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/mcCk473Y"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 22
  },
  {
    "id": "odin",
    "name": "Odin",
    "developer": "نسخة تجريبية",
    "tagline": "مكتبة فيديو أنيقة مع متابعة عبر الأجهزة",
    "description": "مشغّل ومكتبة فيديو لـ iPhone وiPad وApple TV ينظّم أفلامك ومسلسلاتك بأغلفة وتفاصيل الحلقات، ويحفظ موضع المشاهدة عبر أجهزتك.",
    "icon": "assets/icons/odin.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "مكتبة فيديو",
      "أغلفة وتفاصيل",
      "متابعة المشاهدة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/wbzG8fQn"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 23
  },
  {
    "id": "couch-streamer",
    "name": "Couch Streamer",
    "developer": "نسخة تجريبية",
    "tagline": "WebDAV لملفات Real-Debrid وTorBox",
    "description": "أداة توفّر نقطة WebDAV لملفات Real-Debrid وTorBox لتشغيلها عبر أي مشغل أو مركز وسائط يدعم WebDAV، مع تصفح سريع للمجلدات.",
    "icon": "assets/icons/couchstreamer.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "WebDAV",
      "Real-Debrid",
      "TorBox",
      "تصفح المجلدات",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/46eGdwqE"
    },
    "note": "نسخة تجريبية عبر TestFlight. أداة متقدمة لمن لديه حساب في الخدمات المدعومة.",
    "rank": 24
  },
  {
    "id": "streamup",
    "name": "StreamUp",
    "developer": "نسخة تجريبية",
    "tagline": "واجهة سينمائية لـ Apple TV مع Trakt",
    "description": "تطبيق لـ Apple TV يجمع الأفلام والمسلسلات وقوائم المشاهدة والتقييمات مع مزامنة Trakt وiCloud، ويعرض مصادرك الخاصة بواجهة مصممة للريموت.",
    "icon": "assets/icons/streamup.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Trakt وiCloud",
      "قائمة مشاهدة",
      "مصادر خاصة",
      "واجهة Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/sb92J78d"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 25
  },
  {
    "id": "goodymedia",
    "name": "GoodyMedia",
    "developer": "نسخة تجريبية",
    "tagline": "عميل Plex لـ Apple TV بواجهة قابلة للتخصيص",
    "description": "عميل Plex مخصص لـ Apple TV مع واجهة سينمائية وTop Shelf وإمكانية تخصيص الصفحة الرئيسية والمجموعات من مكتبتك.",
    "icon": "assets/icons/goodymedia.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Plex",
      "Apple TV",
      "Top Shelf",
      "تخصيص الواجهة",
      "مجموعات"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/UcZW6txH"
    },
    "note": "نسخة تجريبية عبر TestFlight. يتطلب سيرفر Plex خاصًا بك.",
    "rank": 26
  },
  {
    "id": "boxplayer",
    "name": "BoxPlayer",
    "developer": "三玉 高",
    "tagline": "مشغّل NAS و4K مع مكاتب وسائط متعددة",
    "description": "مشغّل ومكتبة وسائط يدعم NAS وSMB وNFS وWebDAV والسحابة وEmby وJellyfin وPlex، مع 4K HDR وDolby Vision وترجمات وTrakt.",
    "icon": "assets/icons/boxplayer.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.67,
        "count": 63
      }
    ],
    "features": [
      "NAS / SMB / WebDAV",
      "Emby / Jellyfin / Plex",
      "4K HDR / Dolby Vision",
      "ترجمات",
      "Trakt",
      "Apple TV"
    ],
    "specs": {
      "version": "2.0.2",
      "size": "241 MB",
      "minOS": "iOS 16+",
      "age": "17+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6739804060",
      "testflight": "https://testflight.apple.com/join/WBY9FRZy"
    },
    "note": "بعض الميزات تتطلب BoxPlayer Pro.",
    "rank": 27
  },
  {
    "id": "yopla",
    "name": "yopla",
    "developer": "نسخة تجريبية",
    "tagline": "مشغّل IPTV يدعم Xtream وM3U",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم حسابات Xtream Codes وقوائم M3U، مع واجهة بسيطة للتنقل بين القنوات والأفلام.",
    "icon": "assets/icons/yopla.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "Xtream Codes",
      "M3U",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/7g9PY4t7"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى؛ استخدم قوائمك القانونية.",
    "rank": 28
  },
  {
    "id": "aether",
    "name": "Aether Player",
    "developer": "Vaclav Zmrhal",
    "tagline": "مشغّل لـ Plex وJellyfin وEmby بملفات مستخدمين",
    "description": "مشغّل وسائط أصلي لـ iPhone وiPad وApple TV يجمع Plex وJellyfin وEmby والملفات المحلية، مع ملفات مستخدمين وLive TV وترجمات وAirPlay.",
    "icon": "assets/icons/aether.jpg",
    "accent": "#7c3aed",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Supporter",
    "ratings": [],
    "features": [
      "Plex / Jellyfin / Emby",
      "Live TV",
      "ترجمات",
      "AirPlay وPiP",
      "ملفات مستخدمين",
      "Apple TV"
    ],
    "specs": {
      "version": "2026.11.6",
      "size": "179 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "3 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6775229911",
      "testflight": "https://testflight.apple.com/join/uk1r915D"
    },
    "note": "يتطلب سيرفر وسائط أو مشاركة SMB/WebDAV. بعض الميزات تتطلب Supporter.",
    "rank": 29
  },
  {
    "id": "denplayer",
    "name": "DenPlayer",
    "developer": "雷雷 刘",
    "tagline": "Emby للأفلام والموسيقى والكتب الصوتية",
    "description": "عميل Emby يجمع الأفلام والمسلسلات والموسيقى والكتب الصوتية والقصص المصورة في تطبيق واحد، مع مزامنة iCloud وواجهة عربية/إنجليزية.",
    "icon": "assets/icons/denplayer.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Emby",
      "موسيقى وكتب صوتية",
      "مزامنة iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1",
      "size": "151 MB",
      "minOS": "iOS 17+",
      "age": "12+",
      "updated": "28 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6807652177",
      "testflight": "https://testflight.apple.com/join/w5VVd3h3"
    },
    "note": "يتطلب سيرفر Emby أو BookOrbit أو Audiobookshelf.",
    "rank": 30
  },
  {
    "id": "eplayerx",
    "name": "EplayerX",
    "developer": "星 黎",
    "tagline": "NAS وDolby Vision في مكتبة واحدة",
    "description": "مشغّل NAS لـ iPhone وiPad وApple TV يدعم Emby وPlex والسحابة وSMB وWebDAV، مع Dolby Vision و4K HDR وترجمات وإدارة مكتبة.",
    "icon": "assets/icons/eplayerx.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.68,
        "count": 37
      }
    ],
    "features": [
      "NAS / SMB / WebDAV",
      "Emby / Plex",
      "Dolby Vision وAtmos",
      "4K HDR",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "10.0.23",
      "size": "145 MB",
      "minOS": "iOS 15.1+",
      "age": "4+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6747369377",
      "testflight": "https://testflight.apple.com/join/k5dVQwHK"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع الرسمي. بعض الميزات تتطلب شراءً داخل التطبيق.",
    "rank": 31
  },
  {
    "id": "tuvora",
    "name": "Tuvora Media",
    "developer": "نسخة تجريبية",
    "tagline": "IPTV وEPG مع متابعة الرياضة",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وStalker وقوائم M3U، مع دليل EPG ومتابعة المسلسلات والرياضة عبر قنواتك.",
    "icon": "assets/icons/tuvora.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "Xtream / Stalker / M3U",
      "EPG",
      "متابعة الرياضة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/XDc6gVXc"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى.",
    "rank": 32
  },
  {
    "id": "iplaytv",
    "name": "iPlayTV AIO",
    "developer": "Andre Silva",
    "tagline": "IPTV متعدد المصادر مع EPG وVOD",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وStalker وقوائم M3U، مع EPG وVOD وترجمات OpenSubtitles ومحركات تشغيل متعددة.",
    "icon": "assets/icons/iplaytv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.22,
        "count": 58
      }
    ],
    "features": [
      "Xtream / Stalker",
      "M3U",
      "EPG وVOD",
      "ترجمات OpenSubtitles",
      "محركات تشغيل",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.0",
      "size": "241 MB",
      "minOS": "iOS 14+",
      "age": "4+",
      "updated": "29 سبتمبر 2022"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1517121326",
      "testflight": "https://testflight.apple.com/join/irMsXGg0"
    },
    "note": "لا يوفّر التطبيق محتوى؛ أضف قوائمك القانونية.",
    "rank": 33
  },
  {
    "id": "silo",
    "name": "Silo Media Player",
    "developer": "Silo Media L.L.C",
    "tagline": "التطبيق الرسمي لسيرفر Silo",
    "description": "التطبيق الرسمي لـ Silo Server لمشاهدة مكتبتك على iPhone وiPad وApple TV وأندرويد وأندرويد TV، مع ترجمات وتحميل ومزامنة متابعة وWatch Party.",
    "icon": "assets/icons/silo.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "android",
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.67,
        "count": 12
      }
    ],
    "features": [
      "Silo Server",
      "ترجمات",
      "PiP وAirPlay",
      "تحميل",
      "Watch Party",
      "Apple TV",
      "Android",
      "Android TV"
    ],
    "specs": {
      "version": "1.2.0",
      "size": "96 MB iOS · 44 MB Android",
      "minOS": "iOS 18+ · Android 7+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6784878771",
      "testflight": "https://testflight.apple.com/join/XZy8cu5q"
    },
    "note": "يتطلب سيرفر Silo خاصًا بك. التطبيق مفتوح المصدر.",
    "rank": 34
  },
  {
    "id": "ds-one",
    "name": "DS One",
    "developer": "大为 张",
    "tagline": "مشغّل ومدير NAS من DS Cloud",
    "description": "مشغّل ومدير ملفات NAS من DS Cloud يدعم Synology وEmby، مع تشغيل 4K HDR وترجمات وإدارة ملفات وموسيقى.",
    "icon": "assets/icons/ds-one.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.67,
        "count": 80
      }
    ],
    "features": [
      "NAS / Synology",
      "Emby",
      "4K HDR",
      "ترجمات",
      "إدارة ملفات",
      "Apple TV"
    ],
    "specs": {
      "version": "2.4.7",
      "size": "226 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "6 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6476057278",
      "testflight": "https://testflight.apple.com/join/pL9tLj6Q"
    },
    "note": "يتطلب NAS أو سيرفر Emby خاصًا بك.",
    "rank": 35
  },
  {
    "id": "svplayer",
    "name": "SVPlayer",
    "developer": "涛 高",
    "tagline": "4K HDR وDolby Vision مع NAS والسحابة",
    "description": "مشغّل فيديو شامل لـ iPhone وiPad وApple TV يدعم 4K HEVC وHDR وDolby Vision، ويتصل بـ NAS وEmby/Jellyfin/Plex والسحابة، مع ترجمات.",
    "icon": "assets/icons/svplayer.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [],
    "features": [
      "4K HDR / Dolby Vision",
      "SMB / WebDAV / FTP",
      "Emby / Jellyfin / Plex",
      "ترجمات",
      "PiP",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.2",
      "size": "63 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "4 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6834414490",
      "testflight": "https://testflight.apple.com/join/49dRUA4r"
    },
    "note": "بعض المصادر والميزات تتطلب SVPlayer Pro.",
    "rank": 36
  },
  {
    "id": "atlas",
    "name": "Atlas Video Player",
    "developer": "نسخة تجريبية",
    "tagline": "كتالوج وسائط مع إضافات وتسليم إلى Infuse",
    "description": "تطبيق كتالوج وتشغيل لـ iPhone وiPad وApple TV يتيح إضافة روابط الإضافات وكتالوجات TMDB والبحث والحفظ، مع تسليم روابط التشغيل إلى Infuse.",
    "icon": "assets/icons/atlas.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "كتالوج TMDB",
      "إضافات مخصصة",
      "بحث وحفظ",
      "iCloud",
      "Infuse",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/8CfmY93m"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى؛ أضف مصادرك القانونية.",
    "rank": 37
  },
  {
    "id": "reflix",
    "name": "Reflix",
    "developer": "晶晶 许",
    "tagline": "اكتشاف الأفلام مع تشغيل Emby",
    "description": "مشغّل Emby مع اكتشاف الأفلام ومقارنة التقييمات وتتبع المسلسلات، يجمع مكتبات Emby المتعددة ويعرض ما يُعرض اليوم.",
    "icon": "assets/icons/reflix.jpg",
    "accent": "#e11d48",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.67,
        "count": 21
      }
    ],
    "features": [
      "Emby",
      "اكتشاف الأفلام",
      "تتبع المسلسلات",
      "ترجمات",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "3.2.3",
      "size": "132 MB",
      "minOS": "iOS 17+",
      "age": "12+",
      "updated": "3 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6621243955",
      "testflight": "https://testflight.apple.com/join/dWuvb6X3"
    },
    "note": "يتطلب سيرفر Emby. بعض الميزات تتطلب Reflix Pro.",
    "rank": 38
  },
  {
    "id": "dreamby",
    "name": "DreamBy",
    "developer": "نسخة تجريبية",
    "tagline": "Emby مع Dolby Vision ومزامنة Apple TV",
    "description": "مشغّل Emby يدعم Dolby Vision ويجمع المكتبة بين iPhone وiPad وApple TV، مع إمكانية تشغيل خدمات مخصصة للمكتبة.",
    "icon": "assets/icons/dreamby.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Emby",
      "Dolby Vision",
      "مزامنة المكتبة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/Vet98X4r"
    },
    "note": "نسخة تجريبية عبر TestFlight. يتطلب سيرفر Emby خاصًا بك.",
    "rank": 39
  },
  {
    "id": "strimr",
    "name": "Strimr",
    "developer": "Thomas Vandemeulebroucke",
    "tagline": "Plex وJellyfin بواجهة أصلية ودعم Atmos",
    "description": "مشغّل لـ Plex وJellyfin لـ iPhone وiPad وApple TV، مع Dolby Vision وHDR10+ وAtmos وLive TV وتحميل وترجمات.",
    "icon": "assets/icons/strimr.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 5.0,
        "count": 10
      }
    ],
    "features": [
      "Plex / Jellyfin",
      "Dolby Vision وAtmos",
      "Live TV",
      "ترجمات",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "1.3.3",
      "size": "43 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "11 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6757491271",
      "testflight": "https://testflight.apple.com/join/nayaffkP"
    },
    "note": "يتطلب Plex أو Jellyfin خاصًا بك.",
    "rank": 40
  },
  {
    "id": "enve",
    "name": "enve",
    "developer": "نسخة تجريبية",
    "tagline": "مشغّل لـ Plex والخدمات المفضلة",
    "description": "مشغّل وسائط لـ iPhone وiPad وApple TV يشغّل مكتبتك من Plex والخدمات المفضلة لديك في واجهة واحدة.",
    "icon": "assets/icons/enve.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Plex",
      "خدمات متعددة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/sRmVmrT4"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 41
  },
  {
    "id": "themby",
    "name": "Themby",
    "developer": "建宏 陈",
    "tagline": "عميل مكتبة وسائط شخصية",
    "description": "عميل مكتبة وسائط شخصية لـ iPhone وiPad وأندرويد يعرض الأفلام والمسلسلات وتفاصيل الحلقات، مع متابعة المشاهدة والترجمات والتحكم بالتشغيل.",
    "icon": "assets/icons/themby.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "android"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مكتبة شخصية",
      "أفلام ومسلسلات",
      "ترجمات",
      "متابعة المشاهدة",
      "Android"
    ],
    "specs": {
      "version": "1.3.3",
      "size": "82 MB iOS · 48 MB Android",
      "minOS": "iOS 18.2+ · Android 6+",
      "age": "4+",
      "updated": "23 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6757106291",
      "testflight": "https://testflight.apple.com/join/zcRStRh9"
    },
    "note": "يتطلب سيرفر Emby أو Jellyfin خاصًا بك. نسخة أندرويد متاحة عبر GitHub.",
    "rank": 42
  },
  {
    "id": "libertyx",
    "name": "LibertyX Player",
    "developer": "نسخة تجريبية",
    "tagline": "مشغّل بمحرك VLC وإيماءات سلسة",
    "description": "مشغّل فيديو لـ iPhone وiPad يستخدم محرك VLC لتشغيل معظم الصيغ، ويفتح الفيديوهات من SMB مباشرة، مع إيماءات تشغيل وترجمات.",
    "icon": "assets/icons/libertyx.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "محرك VLC",
      "SMB",
      "إيماءات",
      "ترجمات"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/vhrP1E9j"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 43
  },
  {
    "id": "purple-playlist",
    "name": "Purple Playlist Player",
    "developer": "Purple Smart TV LLC",
    "tagline": "مشغّل قوائم وIPTV مع دعم الشبكة",
    "description": "مشغّل قوائم ووسائط لـ iPhone وiPad وApple TV يشغّل الملفات المحلية والبث من الشبكة والسيرفرات وNAS، مع ترقية Premium.",
    "icon": "assets/icons/purple.jpg",
    "accent": "#a855f7",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.57,
        "count": 2216
      }
    ],
    "features": [
      "M3U / IPTV",
      "NAS وHTTP",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "7.5",
      "size": "169 MB",
      "minOS": "iOS 16+",
      "age": "4+",
      "updated": "27 مايو 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1547219704",
      "testflight": "https://testflight.apple.com/join/dplgSS56"
    },
    "note": "بعض الميزات تتطلب اشتراك Premium.",
    "rank": 44
  },
  {
    "id": "laterne",
    "name": "Laterne Player",
    "developer": "نسخة تجريبية",
    "tagline": "Plex وJellyfin وEmby مع دعم IPTV",
    "description": "مشغّل لـ iPhone وiPad وApple TV يشغّل أفلامك من Plex وJellyfin وEmby، ويدعم قوائم IPTV ودليل القنوات ومتابعة المشاهدة.",
    "icon": "assets/icons/laterne.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Plex / Jellyfin / Emby",
      "IPTV",
      "متابعة المشاهدة",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/tn4ASKvt"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى.",
    "rank": 45
  },
  {
    "id": "aurora",
    "name": "Aurora - Media Center",
    "developer": "نسخة تجريبية",
    "tagline": "مركز وسائط من المصادر التي تضيفها",
    "description": "مركز وسائط لـ iPhone وiPad يبني واجهة أفلامك ومسلسلاتك من المصادر والكتالوجات التي تضيفها، مع البحث والمتابعة وقوائم المشاهدة.",
    "icon": "assets/icons/aurora.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "مصادر مخصصة",
      "بحث",
      "متابعة",
      "قوائم مشاهدة"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/JZkfe3Yu"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى.",
    "rank": 46
  },
  {
    "id": "watchify",
    "name": "Watchify IPTV",
    "developer": "نسخة تجريبية",
    "tagline": "IPTV وXtream مع EPG كامل",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم Xtream Codes، مع دليل EPG وبث مباشر وأفلام ومسلسلات وواجهة مصممة للسهولة.",
    "icon": "assets/icons/watchify.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "Xtream Codes",
      "EPG",
      "Live TV وVOD"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/jRefSABE"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى.",
    "rank": 47
  },
  {
    "id": "conflux",
    "name": "Conflux",
    "developer": "健 刘",
    "tagline": "Dolby Vision وAtmos مع NAS والسحابة",
    "description": "مشغّل شامل لـ iPhone وiPad وApple TV يدعم Dolby Vision وAtmos ويجمع NAS والسحابة وEmby/Jellyfin/Plex، مع ترجمات وPiP.",
    "icon": "assets/icons/conflux.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.27,
        "count": 66
      }
    ],
    "features": [
      "Dolby Vision / Atmos",
      "NAS / السحابة",
      "Emby / Jellyfin / Plex",
      "ترجمات",
      "PiP",
      "Apple TV"
    ],
    "specs": {
      "version": "2.2.3",
      "size": "75 MB",
      "minOS": "iOS 16+",
      "age": "4+",
      "updated": "24 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6450330892",
      "testflight": "https://testflight.apple.com/join/6TM1SKUH"
    },
    "note": "يتطلب مصادرك الخاصة؛ لا يوفّر التطبيق محتوى.",
    "rank": 48
  },
  {
    "id": "zapp",
    "name": "Zapp IPTV Player",
    "developer": "Truss IT SAS",
    "tagline": "M3U وXtream وStalker مع EPG",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream وStalker، مع دليل EPG ومفضلة ومزامنة وتحميل للاستخدام دون اتصال.",
    "icon": "assets/icons/zapp.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [],
    "features": [
      "M3U / Xtream / Stalker",
      "EPG",
      "PiP",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "1.3.0",
      "size": "60 MB",
      "minOS": "iOS 18.6+",
      "age": "4+",
      "updated": "27 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6783458343",
      "testflight": "https://testflight.apple.com/join/mPNk7PRF"
    },
    "note": "لا يوفّر أي محتوى؛ استخدم مصادر قانونية. بعض الميزات تتطلب Pro.",
    "rank": 49
  },
  {
    "id": "stremio-player",
    "name": "Stremio Player",
    "developer": "نسخة تجريبية",
    "tagline": "عميل Stremio غير رسمي مع Chromecast",
    "description": "عميل Stremio غير رسمي لـ iPhone وiPad وApple TV يتيح تسجيل الدخول إلى حسابك وتصفح مكتبتك وإضافاتك، مع ترجمات وChromecast وPiP وتحميل.",
    "icon": "assets/icons/stremioplayer.jpg",
    "accent": "#7c3aed",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Stremio",
      "إضافات",
      "Chromecast",
      "PiP",
      "تحميل",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/p3NgUX3H"
    },
    "note": "نسخة تجريبية غير رسمية عبر TestFlight. أضف إضافات ومصادر قانونية.",
    "rank": 50
  },
  {
    "id": "sodalite",
    "name": "Sodalite",
    "developer": "Vincent Herbst",
    "tagline": "Jellyfin مع Dolby Vision وLive TV",
    "description": "عميل Jellyfin أصلي لـ iPhone وiPad وApple TV يدعم Dolby Vision وAtmos وLive TV والتحميل والترجمات، مع واجهة قابلة للتخصيص.",
    "icon": "assets/icons/sodalite.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Supporter",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Dolby Vision / Atmos",
      "Live TV",
      "تحميل",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.1",
      "size": "53 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "25 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6764418563",
      "testflight": "https://testflight.apple.com/join/nWeQzmBX"
    },
    "note": "يتطلب سيرفر Jellyfin. بعض الإضافات تتطلب Supporter.",
    "rank": 51
  },
  {
    "id": "acmi",
    "name": "ACMI Media Player",
    "developer": "نسخة تجريبية",
    "tagline": "مشغّل وسائط أولي لـ iOS وApple TV",
    "description": "مشغّل وسائط أولي (Prototype) لـ iPhone وiPad وApple TV، يقدّم تجربة تشغيل بسيطة قيد التطوير.",
    "icon": "assets/icons/acmi.jpg",
    "accent": "#64748b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "iPhone وiPad",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/jJNvBDMx"
    },
    "note": "نسخة تجريبية أولية عبر TestFlight؛ قد تكون الميزات محدودة.",
    "rank": 52
  },
  {
    "id": "capyplayer",
    "name": "CapyPlayer",
    "developer": "浩 朱",
    "tagline": "NAS وEmby/Jellyfin/Plex مع 4K",
    "description": "مشغّل NAS لـ iPhone وiPad يجمع Emby وJellyfin وPlex، مع 4K وHDR وDolby Vision وترجمات وتحميل وحماية Face ID.",
    "icon": "assets/icons/capyplayer.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [],
    "features": [
      "Emby / Jellyfin / Plex",
      "4K / Dolby Vision",
      "ترجمات",
      "تحميل",
      "Face ID"
    ],
    "specs": {
      "version": "1.1.7",
      "size": "119 MB",
      "minOS": "iOS 16+",
      "age": "4+",
      "updated": "21 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6755650660",
      "testflight": "https://testflight.apple.com/join/r3b5ZMVH"
    },
    "note": "يتطلب سيرفر وسائط. بعض الميزات تتطلب CapyPlayer Pro.",
    "rank": 53
  },
  {
    "id": "arth",
    "name": "arth",
    "developer": "نسخة تجريبية",
    "tagline": "مركز وسائط ومشغّل Plex",
    "description": "مركز وسائط ومشغّل لـ iPhone وiPad وApple TV لعرض محتوى Plex وتنظيمه، مع دعم إضافي لمصادر IPTV.",
    "icon": "assets/icons/arth.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Plex",
      "IPTV",
      "مكتبة وسائط",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/u9yrCRCN"
    },
    "note": "نسخة تجريبية عبر TestFlight. يتطلب مصادرك الخاصة.",
    "rank": 54
  },
  {
    "id": "aerial-tv",
    "name": "Aerial TV",
    "developer": "نسخة تجريبية",
    "tagline": "IPTV لمحتواك القانوني",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV مخصص لمن يجلب محتواه القانوني بنفسه، مع دعم قوائم M3U وتنظيم القنوات.",
    "icon": "assets/icons/aerialtv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U",
      "تنظيم القنوات",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/RECjPR5E"
    },
    "note": "نسخة تجريبية عبر TestFlight. لا يوفّر التطبيق محتوى.",
    "rank": 55
  },
  {
    "id": "swiftly",
    "name": "Swiftly Player",
    "developer": "Paul Herter",
    "tagline": "Jellyfin سريع مع Dolby Vision وHDR",
    "description": "مشغّل Jellyfin لـ iPhone وiPad وApple TV يشغّل الملفات كما هي دون تحويل، مع Dolby Vision وHDR10 وAV1 وترجمات وتحميل وPiP.",
    "icon": "assets/icons/swiftly.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Supporter",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Dolby Vision / HDR",
      "ترجمات",
      "تحميل",
      "PiP",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.1",
      "size": "65 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6806824067",
      "testflight": "https://testflight.apple.com/join/MqeP2cnj"
    },
    "note": "يتطلب سيرفر Jellyfin (أو Plex/Emby تجريبيًا). الإضافات اختيارية.",
    "rank": 56
  },
  {
    "id": "stingray",
    "name": "Stingray Streaming",
    "developer": "نسخة تجريبية",
    "tagline": "عميل Jellyfin أصلي لـ Apple TV",
    "description": "عميل Jellyfin أصلي لـ Apple TV، مع ملفات مستخدمين وتحكم بالجودة والصوت والترجمات وPiP ومتابعة المشاهدة.",
    "icon": "assets/icons/stingray.png",
    "accent": "#0ea5e9",
    "platforms": [
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Apple TV",
      "PiP",
      "ملفات مستخدمين",
      "ترجمات"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/GSgjYB22"
    },
    "note": "نسخة تجريبية عبر TestFlight. متاح على Apple TV فقط. يتطلب سيرفر Jellyfin.",
    "rank": 57
  },
  {
    "id": "aptv",
    "name": "APTV",
    "developer": "نسخة تجريبية",
    "tagline": "مشغّل قنوات M3U لـ Apple TV",
    "description": "مشغّل بث مباشر لـ Apple TV يدعم قوائم M3U وتشغيل القنوات التلفزيونية، بواجهة مناسبة للريموت.",
    "icon": "assets/icons/aptv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U",
      "Live TV",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/kU61nXPD"
    },
    "note": "نسخة تجريبية عبر TestFlight. متاح على Apple TV فقط.",
    "rank": 58
  },
  {
    "id": "catch-plex",
    "name": "Catch for Plex",
    "developer": "نسخة تجريبية",
    "tagline": "عميل Plex غير رسمي لـ Apple TV",
    "description": "عميل Plex غير رسمي لـ Apple TV يتيح تصفح مكتبتك وتشغيل الأفلام والمسلسلات بواجهة مخصصة للتلفزيون.",
    "icon": "assets/icons/catch.png",
    "accent": "#3b82f6",
    "platforms": [
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Plex",
      "Apple TV",
      "أفلام ومسلسلات"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/P8C0tMcJ"
    },
    "note": "نسخة تجريبية عبر TestFlight. متاح على Apple TV فقط. يتطلب سيرفر Plex.",
    "rank": 59
  },
  {
    "id": "reefy",
    "name": "Reefy Media Player",
    "developer": "نسخة تجريبية",
    "tagline": "عميل Jellyfin لـ Apple TV مبني على Swiftfin",
    "description": "عميل Jellyfin لـ Apple TV مبني على Swiftfin، لعرض مكتبتك وتشغيل الأفلام والمسلسلات على الشاشة الكبيرة.",
    "icon": "assets/icons/reefy.png",
    "accent": "#f97316",
    "platforms": [
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Apple TV",
      "Swiftfin"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/nVGxSegz"
    },
    "note": "نسخة تجريبية عبر TestFlight. متاح على Apple TV فقط. يتطلب سيرفر Jellyfin.",
    "rank": 60
  }
]
);

/* ==========================================================================
   إضافات الدفعة الثانية — تطبيقات من متجر App Store ومواقع رسمية
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "hamhub",
    "name": "HamHub",
    "developer": "玲丽 吴",
    "tagline": "مكتبتك السحابية ومكتبة الوسائط في مكان واحد",
    "description": "مشغّل ومكتبة وسائط لـ iPhone وiPad وApple TV يجمع السحابة وSMB وWebDAV وPlex وEmby وJellyfin وIPTV، مع أغلفة تلقائية وتشغيل 4K وترجمات.",
    "icon": "assets/icons/hamhub.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.61,
        "count": 236
      }
    ],
    "features": [
      "السحابة وNAS",
      "Plex / Emby / Jellyfin",
      "IPTV",
      "4K",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "1.11.10",
      "size": "134 MB",
      "minOS": "iOS 16+",
      "age": "9+",
      "updated": "3 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6458691598"
    },
    "note": "بعض الميزات تتطلب HamHub Pro.",
    "rank": 61
  },
  {
    "id": "kanaba",
    "name": "كنبة Kanaba",
    "developer": "Abdullah Hulayyil",
    "tagline": "مشغّل عربي يدعم 4K وDolby Vision",
    "description": "مشغّل فيديو عربي لـ iPhone وiPad وApple TV يشغّل MKV وMP4 و4K وDolby Vision وAtmos، مع ترجمات عربية تلقائية ودعم Plex وJellyfin وEmby وSMB وWebDAV.",
    "icon": "assets/icons/kanaba.jpg",
    "accent": "#f43f5e",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "paid",
    "priceLabel": "مدفوع · $0.99",
    "ratings": [],
    "features": [
      "4K / Dolby Vision",
      "Dolby Atmos وDTS",
      "ترجمات عربية",
      "Plex / Jellyfin / Emby",
      "SMB / WebDAV",
      "ملفات مستخدمين",
      "Apple TV"
    ],
    "specs": {
      "version": "1.7.0",
      "size": "124 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "29 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6769896967"
    },
    "note": "شراء لمرة واحدة. بعض الميزات تتطلب Kanaba Pro.",
    "rank": 62
  },
  {
    "id": "lenna",
    "name": "Lenna",
    "developer": "佳琦 王",
    "tagline": "مكتبة أفلام لـ Emby وJellyfin وNAS",
    "description": "مشغّل ومكتبة وسائط لـ iPhone وiPad يدعم Emby وJellyfin وWebDAV وSMB و115 وAliyun، مع 4K HDR وDolby Vision وترجمات وPiP ومزامنة Trakt.",
    "icon": "assets/icons/lenna.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.91,
        "count": 120
      }
    ],
    "features": [
      "Emby / Jellyfin",
      "WebDAV / SMB",
      "115 وAliyun",
      "4K HDR / Dolby Vision",
      "PiP",
      "Trakt / iCloud"
    ],
    "specs": {
      "version": "1.0.17",
      "size": "132 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "29 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6502967807"
    },
    "note": "يتطلب سيرفر وسائط أو مصدرًا خاصًا بك.",
    "rank": 63
  },
  {
    "id": "oopsplayer",
    "name": "OopsPlayer",
    "developer": "Oopskate",
    "tagline": "مشغّل قوي لـ MKV و4K وDolby Vision",
    "description": "مشغّل فيديو لـ iPhone وiPad وApple TV يدعم MKV و4K HDR وDolby Vision وAtmos وملفات Blu-ray، ويتصل بـ Plex وEmby وJellyfin وNAS والسحابة.",
    "icon": "assets/icons/oopsplayer.png",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "MKV / 4K HDR",
      "Dolby Vision وAtmos",
      "Plex / Emby / Jellyfin",
      "NAS والسحابة",
      "Blu-ray",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "website": "https://oopsplayer.oopskate.com/"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع الرسمي.",
    "rank": 64
  },
  {
    "id": "nuvio",
    "name": "Nuvio",
    "developer": "NuvioMedia",
    "tagline": "مركز وسائط مفتوح المصدر لإضافات Stremio",
    "description": "مركز وسائط ومشغّل مفتوح المصدر لـ iPhone وiPad وApple TV يدعم إضافات Stremio والمكتبة والملفات الشخصية وسجل المشاهدة، مع Emby وJellyfin والملفات المحلية.",
    "icon": "assets/icons/nuvio.png",
    "accent": "#7c3aed",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "إضافات Stremio",
      "مكتبة وملفات شخصية",
      "Emby / Jellyfin",
      "ملفات محلية",
      "مفتوح المصدر",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "website": "https://nuvio.tv/",
      "github": "https://github.com/NuvioMedia/NuvioMobile"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع أو GitHub.",
    "rank": 65
  },
  {
    "id": "forward",
    "name": "Forward",
    "developer": "宋帅 郑",
    "tagline": "مركز وسائط بالذكاء الاصطناعي مع Emby وStremio",
    "description": "مركز وسائط ومشغّل لـ iPhone وiPad وApple TV يجمع السحابة وNAS وEmby وJellyfin وStremio والملفات المحلية، مع تحسين بالذكاء الاصطناعي وترجمات.",
    "icon": "assets/icons/forward.png",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + شراء داخلي",
    "ratings": [],
    "features": [
      "Emby / Jellyfin / Stremio",
      "NAS والسحابة",
      "AI Upscaling",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "website": "https://forward.inch.red/"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع الرسمي. بعض الميزات تتطلب شراءً داخل التطبيق.",
    "rank": 66
  },
  {
    "id": "rex",
    "name": "Rex",
    "developer": "菲 方",
    "tagline": "تتبّع مسلسلاتك ومكتبتك في مكان واحد",
    "description": "مشغّل ومكتبة لـ iPhone وiPad يجمع Emby وJellyfin وPlex وWebDAV وSMB، مع تقويم الحلقات وتتبع سجل المشاهدة وDolby Vision وAtmos وترجمات مزدوجة.",
    "icon": "assets/icons/rex.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.11,
        "count": 44
      }
    ],
    "features": [
      "Emby / Jellyfin / Plex",
      "WebDAV / SMB",
      "Dolby Vision وAtmos",
      "تقويم الحلقات",
      "Trakt",
      "إحصاءات المشاهدة"
    ],
    "specs": {
      "version": "1.2",
      "size": "263 MB",
      "minOS": "iOS 17+",
      "age": "12+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6801583759"
    },
    "note": "يتطلب سيرفر وسائط خاصًا بك.",
    "rank": 67
  },
  {
    "id": "strand",
    "name": "Strand",
    "developer": "Strand",
    "tagline": "أفلامك وقنواتك بتجربة هادئة وسريعة",
    "description": "مشغّل ومركز وسائط لـ iPhone وiPad وApple TV يجمع Plex وJellyfin وEmby والإضافات وIPTV، مع واجهة هادئة ودعم Dolby Vision وAtmos.",
    "icon": "assets/icons/strand.png",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Plex / Jellyfin / Emby",
      "إضافات",
      "IPTV",
      "Dolby Vision / Atmos",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "website": "https://watchstrand.app/"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع الرسمي.",
    "rank": 68
  },
  {
    "id": "flimra",
    "name": "Flimra",
    "developer": "Flimra",
    "tagline": "IPTV وStremio بواجهة حديثة",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U وإضافات Stremio، مع EPG وقوائم أفلام ومسلسلات وواجهة حديثة.",
    "icon": "assets/icons/flimra.png",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [],
    "features": [
      "IPTV / Xtream",
      "M3U",
      "إضافات Stremio",
      "EPG",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "website": "https://flimra.app/"
    },
    "note": "غير متاح حاليًا في App Store؛ استخدم الموقع الرسمي. لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 69
  },
  {
    "id": "luna",
    "name": "Luna",
    "developer": "cranci1",
    "tagline": "مشغّل وسائط مفتوح المصدر وقابل للتخصيص",
    "description": "مشغّل وسائط مفتوح المصدر لـ iPhone وiPad وApple TV، مع تكامل TMDB وصفحة رئيسية قابلة للتخصيص ومشغّل mpv ودعم Chromecast وAirPlay.",
    "icon": "assets/icons/luna.png",
    "accent": "#64748b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "مفتوح المصدر",
      "TMDB",
      "مشغّل mpv",
      "Chromecast / AirPlay",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/cranci1/Luna"
    },
    "note": "غير متوفر في App Store؛ يُثبّت عبر AltStore أو البناء من المصدر.",
    "rank": 70
  },
  {
    "id": "furtif",
    "name": "Furtif",
    "developer": "Furtif",
    "tagline": "مركز وسائط شامل مع IPTV وإضافات",
    "description": "مركز وسائط لـ iPhone وiPad وApple TV يجمع IPTV والمصادر والإضافات والسيرفرات، مع تحميل للاستخدام دون اتصال وواجهة قابلة للتخصيص.",
    "icon": "assets/icons/furtif.png",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "IPTV",
      "إضافات",
      "سيرفرات",
      "تحميل",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/MEVS8sDb",
      "website": "https://furtif.me/"
    },
    "note": "نسخة تجريبية عبر TestFlight. قد تتغير الميزات أو ينتهي الاختبار.",
    "rank": 71
  },
  {
    "id": "omni-prime",
    "name": "Omni Prime",
    "developer": "Cetin Teknoloji",
    "tagline": "مشغّل IPTV سريع بمحرك VLC",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم M3U وXtream، مع قنوات مباشرة وأفلام ومسلسلات وبحث ومفضلة ومحرك VLC.",
    "icon": "assets/icons/omniprime.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV / M3U",
      "Xtream",
      "محرك VLC",
      "Live TV وVOD",
      "مفضلة"
    ],
    "specs": {
      "version": "1.4",
      "size": "38 MB",
      "minOS": "iOS 26.5+",
      "age": "17+",
      "updated": "23 يوليو 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6786333985"
    },
    "note": "لا يوفّر محتوى؛ أضف قوائمك القانونية. إصدار IPTV مستقل.",
    "rank": 73
  },
  {
    "id": "jamrun",
    "name": "JamRun IPTV",
    "developer": "Heni Hazbay",
    "tagline": "M3U وXtream مع EPG ورياضة",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream، مع EPG وcatch-up وأفلام ومسلسلات ورياضة وPiP وChromecast.",
    "icon": "assets/icons/jamrun.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.42,
        "count": 12
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "Catch-up",
      "رياضة",
      "PiP / Chromecast",
      "Apple TV"
    ],
    "specs": {
      "version": "6.0",
      "size": "77 MB",
      "minOS": "iOS 16+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6754577839"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 74
  },
  {
    "id": "iptvision",
    "name": "IPTVision",
    "developer": "Adrien THAISSEN",
    "tagline": "IPTV بسيط مع Xtream ومزامنة iCloud",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream Codes، مع دليل EPG وcatch-up وأفلام ومسلسلات ومزامنة iCloud.",
    "icon": "assets/icons/iptvision.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Xtream Codes",
      "EPG",
      "Catch-up",
      "VOD",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "3.2.1",
      "size": "99 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "2 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6755391232"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 75
  },
  {
    "id": "nanotv",
    "name": "nanoTV",
    "developer": "huaping chen",
    "tagline": "IPTV مع ترجمة فورية ودعم 4K",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وEPG وترجمة مباشرة وإزالة التشابك و4K، مع مزامنة iCloud وواجهة متعددة اللغات.",
    "icon": "assets/icons/nanotv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.31,
        "count": 13
      }
    ],
    "features": [
      "M3U",
      "EPG",
      "ترجمة مباشرة",
      "4K",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "1.2.51",
      "size": "202 MB",
      "minOS": "iOS 17.6+",
      "age": "4+",
      "updated": "29 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6754768796"
    },
    "note": "لا يوفّر محتوى؛ أضف مصادرك القانونية.",
    "rank": 76
  },
  {
    "id": "besttv",
    "name": "BestTV",
    "developer": "文亮 马",
    "tagline": "مشغّل بث مباشر مع EPG ومفضلة",
    "description": "مشغّل بث مباشر لـ iPhone وiPad وApple TV يدعم M3U وXtream وStalker، مع EPG ومفضلة وبحث ونسخ iCloud وشاشات متعددة.",
    "icon": "assets/icons/besttv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "paid",
    "priceLabel": "مدفوع · $4.99",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.33,
        "count": 18
      }
    ],
    "features": [
      "M3U / Xtream / Stalker",
      "EPG",
      "مفضلة",
      "شاشات متعددة",
      "iCloud"
    ],
    "specs": {
      "version": "1.0.4",
      "size": "100 MB",
      "minOS": "iOS 17+",
      "age": "4+",
      "updated": "7 فبراير 2025"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6443592543"
    },
    "note": "شراء لمرة واحدة. لا يوفّر محتوى.",
    "rank": 77
  },
  {
    "id": "iptv-pro",
    "name": "IPTV Pro",
    "developer": "Andres Ramirez",
    "tagline": "مشغّل M3U كلاسيكي خفيف",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم قوائم M3U وبث UDP عبر proxy، مع تشغيل بسيط للقنوات من مزوّدك.",
    "icon": "assets/icons/iptvpro.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.74,
        "count": 42793
      }
    ],
    "features": [
      "M3U",
      "UDP Proxy",
      "Live TV",
      "واجهة بسيطة"
    ],
    "specs": {
      "version": "V36",
      "size": "74 MB",
      "minOS": "iOS 16+",
      "age": "17+",
      "updated": "1 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1454657417"
    },
    "note": "لا يوفّر محتوى؛ استخدم قوائمك القانونية.",
    "rank": 78
  },
  {
    "id": "lume",
    "name": "Lume",
    "developer": "Philipp Bischoff",
    "tagline": "IPTV سينمائي مع Multi-View و4K HDR",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وStalker وM3U، مع EPG وMulti-View و4K HDR وتحميل وTrakt.",
    "icon": "assets/icons/lume.jpg",
    "accent": "#a855f7",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.74,
        "count": 62
      }
    ],
    "features": [
      "Xtream / Stalker / M3U",
      "EPG",
      "Multi-View",
      "4K HDR",
      "تحميل",
      "Trakt",
      "Apple TV"
    ],
    "specs": {
      "version": "3.5.0",
      "size": "161 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6779551584"
    },
    "note": "بعض الميزات تتطلب Lume Pro. لا يوفّر محتوى.",
    "rank": 79
  },
  {
    "id": "airtv",
    "name": "AirTV",
    "developer": "Maria Eugenia Garcia H",
    "tagline": "Plex وJellyfin وIPTV مع دليل EPG",
    "description": "مشغّل لـ iPhone وiPad يجمع Plex وJellyfin وقوائم IPTV، مع دليل EPG وموسيقى و4K وواجهة داكنة.",
    "icon": "assets/icons/airtv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Plex / Jellyfin",
      "IPTV / M3U",
      "EPG",
      "موسيقى",
      "4K"
    ],
    "specs": {
      "version": "1.3.1",
      "size": "46 MB",
      "minOS": "iOS 18+",
      "age": "17+",
      "updated": "29 يوليو 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6759542580"
    },
    "note": "يتطلب سيرفر أو قائمة IPTV خاصة بك.",
    "rank": 80
  },
  {
    "id": "mytvonline",
    "name": "MYTVOnline+",
    "developer": "ATLAS LINK Inc.",
    "tagline": "Stalker وXtream وM3U مع PiP",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم Stalker وXtream وM3U، مع EPG وPiP وcatch-up ومفضلة وقفل قنوات وتحكم أبوي.",
    "icon": "assets/icons/mytvonline.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.85,
        "count": 116
      }
    ],
    "features": [
      "Stalker / Xtream / M3U",
      "EPG",
      "PiP",
      "Catch-up",
      "تحكم أبوي"
    ],
    "specs": {
      "version": "1.5.0",
      "size": "125 MB",
      "minOS": "iOS 17.4+",
      "age": "4+",
      "updated": "30 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6714452886"
    },
    "note": "لا يوفّر محتوى؛ استخدم مصادرك القانونية.",
    "rank": 81
  },
  {
    "id": "iptv-plus",
    "name": "IPTV+",
    "developer": "Mohamed Ali BEN YAAGOUB",
    "tagline": "قوائم M3U وXtream مع EPG وPiP",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream، مع EPG وPiP وAirPlay وChromecast ومزامنة الملفات والتقدم.",
    "icon": "assets/icons/iptvplus.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.98,
        "count": 356
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "PiP",
      "AirPlay / Chromecast",
      "مزامنة",
      "Apple TV"
    ],
    "specs": {
      "version": "3.5",
      "size": "260 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "26 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1525121231"
    },
    "note": "لا يوفّر محتوى؛ استخدم قوائمك القانونية.",
    "rank": 82
  },
  {
    "id": "next-plus",
    "name": "Next+ PRO",
    "developer": "Pooja Shah",
    "tagline": "مساحة خاصة لتنظيم مصادرك",
    "description": "مشغّل ومنظّم IPTV لـ iPhone وiPad، مع مجموعات ومصادر متعددة وعرض متعدد وتحكم بالتشغيل ونسخ احتياطي.",
    "icon": "assets/icons/nextplus.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + شراء داخلي",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.14,
        "count": 90
      }
    ],
    "features": [
      "IPTV",
      "مجموعات",
      "Multi-View",
      "نسخ احتياطي",
      "خصوصية"
    ],
    "specs": {
      "version": "8.0",
      "size": "57 MB",
      "minOS": "iOS 15.6+",
      "age": "4+",
      "updated": "14 سبتمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6761815482"
    },
    "note": "بعض الميزات تتطلب اشتراكًا. لا يوفّر محتوى.",
    "rank": 83
  },
  {
    "id": "implayer",
    "name": "iMPlayer",
    "developer": "Horizon Applications LLC",
    "tagline": "تجربة IPTV شبيهة بالكابل",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم M3U، مع catch-up وVOD ودليل EPG وواجهة قابلة للتخصيص.",
    "icon": "assets/icons/implayer.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.8,
        "count": 2914
      }
    ],
    "features": [
      "M3U",
      "Catch-up",
      "VOD",
      "EPG",
      "واجهة قابلة للتخصيص"
    ],
    "specs": {
      "version": "2.25.0",
      "size": "269 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "30 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6695725513"
    },
    "note": "لا يوفّر محتوى؛ استخدم مصادرك القانونية.",
    "rank": 84
  },
  {
    "id": "strong-8k",
    "name": "Strong 8K",
    "developer": "Ghannam Alajmi",
    "tagline": "مشغّل عربي أنيق لـ Xtream وM3U",
    "description": "مشغّل وسائط عربي لـ iPhone وiPad يدعم Xtream وM3U، مع أفلام ومسلسلات وبث مباشر وواجهة داكنة وPiP ورقابة أبوية.",
    "icon": "assets/icons/strong8k.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "Live TV وVOD",
      "واجهة عربية",
      "PiP",
      "رقابة أبوية"
    ],
    "specs": {
      "version": "1.1.7",
      "size": "48 MB",
      "minOS": "iOS 17+",
      "age": "17+",
      "updated": "7 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6776960091"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 85
  },
  {
    "id": "capybara",
    "name": "Capybara IPTV",
    "developer": "Konstantinos Mavrodis",
    "tagline": "IPTV ورياضة مع Multi-View وتحميل",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream، مع EPG ورياضة وMulti-View وتحميل وملفات شخصية وTrakt.",
    "icon": "assets/icons/capybara.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.89,
        "count": 18
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "رياضة",
      "Multi-View",
      "تحميل",
      "Trakt",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.9",
      "size": "78 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "25 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6758832166"
    },
    "note": "لا يوفّر محتوى؛ استخدم قوائمك القانونية.",
    "rank": 86
  },
  {
    "id": "uhf",
    "name": "UHF",
    "developer": "Short Wavelength Applications SL",
    "tagline": "IPTV وPlex وJellyfin بواجهة Apple TV",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream وPlex وJellyfin وEmby، مع EPG وMulti-View وVPN وتحميل وCarPlay.",
    "icon": "assets/icons/uhf.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.7,
        "count": 3564
      }
    ],
    "features": [
      "M3U / Xtream",
      "Plex / Jellyfin / Emby",
      "EPG",
      "Multi-View",
      "VPN",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "2.11.0",
      "size": "155 MB",
      "minOS": "iOS 16+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6443751726"
    },
    "note": "بعض الميزات تتطلب UHF Pro. لا يوفّر محتوى.",
    "rank": 87
  },
  {
    "id": "zyryn",
    "name": "Zyryn",
    "developer": "ZYRYN LLC",
    "tagline": "مكتبتك وLive TV مع مشاهدة جماعية",
    "description": "مركز وسائط لـ iPhone وiPad وApple TV يجمع ملفاتك وسيرفراتك وLive TV والإضافات، مع ملفات شخصية وقوائم ومشاهدة جماعية.",
    "icon": "assets/icons/zyryn.jpg",
    "accent": "#7c3aed",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Supporter",
    "ratings": [],
    "features": [
      "ملفات وسيرفرات",
      "Live TV",
      "إضافات",
      "ملفات شخصية",
      "مشاهدة جماعية",
      "Apple TV"
    ],
    "specs": {
      "version": "1.2.36",
      "size": "206 MB",
      "minOS": "iOS 15+",
      "age": "17+",
      "updated": "4 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6789322932"
    },
    "note": "بعض الميزات تتطلب Zyryn Supporter.",
    "rank": 88
  },
  {
    "id": "swiptv",
    "name": "SWIPTV",
    "developer": "Creativemind",
    "tagline": "IPTV وXtream مع HDR وMulti-Player",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream، مع EPG وHDR وDolby Vision وPiP وتحميل وTrakt.",
    "icon": "assets/icons/swiptv.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.28,
        "count": 136
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "HDR / Dolby Vision",
      "PiP",
      "Multi-Player",
      "Trakt",
      "Apple TV"
    ],
    "specs": {
      "version": "3.10.2",
      "size": "177 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "4 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1658538188"
    },
    "note": "بعض الميزات تتطلب Premium. لا يوفّر محتوى.",
    "rank": 89
  }

]
);

/* ==========================================================================
   الدفعة الثالثة — تطبيقات من ملف PDF
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "lumentv",
    "name": "LumenTV Player",
    "developer": "KAPI",
    "tagline": "Jellyfin وEmby وIPTV في مشغّل أنيق",
    "description": "مشغّل لـ iPhone وiPad وApple TV يجمع Jellyfin وEmby وDLNA وقوائم M3U وXtream، مع دليل برامج وتحميل وملفات مستخدمين ورقابة أبوية.",
    "icon": "assets/icons/lumentv.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Lumen+",
    "ratings": [],
    "features": [
      "Jellyfin / Emby",
      "DLNA",
      "M3U / Xtream",
      "EPG",
      "تحميل",
      "رقابة أبوية",
      "Apple TV"
    ],
    "specs": {
      "version": "0.77",
      "size": "112 MB",
      "minOS": "iOS 17+",
      "age": "4+",
      "updated": "3 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6835093384"
    },
    "note": "بعض الميزات تتطلب Lumen+.",
    "rank": 90
  },
  {
    "id": "ctvplus",
    "name": "CTV+",
    "developer": "Buzzle Partners LLP",
    "tagline": "IPTV بواجهة سينمائية ومزامنة",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U، مع دليل برامج وcatch-up وأفلام ومسلسلات وملفات مستخدمين ومزامنة عبر الأجهزة.",
    "icon": "assets/icons/ctvplus.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "EPG",
      "Catch-up",
      "ملفات مستخدمين",
      "مزامنة",
      "Apple TV"
    ],
    "specs": {
      "version": "3.1.0",
      "size": "164 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6820484295"
    },
    "note": "بعض الميزات تتطلب CTV+ Premium. لا يوفّر محتوى.",
    "rank": 91
  },
  {
    "id": "sublimetv",
    "name": "SublimeTV",
    "developer": "Vincent Bogaert",
    "tagline": "IPTV مع كتالوج TMDB وتجربة نظيفة",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U، مع كتالوج أفلام ومسلسلات وأغلفة TMDB ودليل برامج وPiP وتحميل.",
    "icon": "assets/icons/sublimetv.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + SublimeTV+",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "كتالوج TMDB",
      "EPG",
      "PiP",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "1.6.3",
      "size": "80 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "4 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6816924565"
    },
    "note": "بعض الميزات تتطلب SublimeTV+.",
    "rank": 92
  },
  {
    "id": "plozz",
    "name": "Plozz Player",
    "developer": "Brandon Moore",
    "tagline": "مشغّل مفتوح المصدر مع NAS وJellyfin",
    "description": "مشغّل مفتوح المصدر لـ iPhone وiPad وApple TV يدعم Jellyfin وPlex وEmby وSilo وSMB وNFS وWebDAV، مع واجهة قابلة للتخصيص وIPTV.",
    "icon": "assets/icons/plozz.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [
      {
        "store": "appstore",
        "score": 5.0,
        "count": 11
      }
    ],
    "features": [
      "مفتوح المصدر",
      "Jellyfin / Plex / Emby",
      "SMB / NFS / WebDAV",
      "IPTV / M3U",
      "واجهة قابلة للتخصيص",
      "Apple TV"
    ],
    "specs": {
      "version": "2026.11.24",
      "size": "142 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "3 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6782668147"
    },
    "note": "لا يوفّر محتوى؛ أضف مصادرك.",
    "rank": 93
  },
  {
    "id": "kiptv",
    "name": "KIPTV",
    "developer": "Attilio Kulli",
    "tagline": "IPTV وJellyfin مع 5 محركات تشغيل",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U وJellyfin وEmby وPlex، مع EPG ورياضة وMulti-View وتحميل و5 محركات تشغيل.",
    "icon": "assets/icons/kiptv.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "Jellyfin / Emby / Plex",
      "EPG",
      "Multi-View",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "4.1",
      "size": "326 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "30 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6756380966"
    },
    "note": "بعض الميزات تتطلب Premium. لا يوفّر محتوى.",
    "rank": 94
  },
  {
    "id": "vidora",
    "name": "Vidora",
    "developer": "云洁 李",
    "tagline": "Plex وEmby مع تتبع وTrakt",
    "description": "تطبيق لمشاهدة وإدارة مكتبات Plex وEmby مع Trakt، يعرض الأفلام والمسلسلات ويتابع التقدم والتحديثات على iPhone وiPad وApple TV.",
    "icon": "assets/icons/vidora.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.6,
        "count": 10
      }
    ],
    "features": [
      "Plex / Emby",
      "Trakt",
      "تتبع الحلقات",
      "4K HDR",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "1.0.7",
      "size": "147 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "19 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6756205248"
    },
    "note": "بعض الميزات تتطلب Vidora Pro.",
    "rank": 95
  },
  {
    "id": "spectati",
    "name": "Spectati",
    "developer": "Jacob Søndergaard",
    "tagline": "Plex وJellyfin وIPTV في مكتبة واحدة",
    "description": "مشغّل لـ iPhone وiPad وApple TV يجمع Plex وJellyfin وEmby وIPTV وSMB، مع دليل XMLTV ورياضة وMulti-View ودعم Dolby Vision وAtmos.",
    "icon": "assets/icons/spectati.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + اشتراك",
    "ratings": [],
    "features": [
      "Plex / Jellyfin / Emby",
      "IPTV / XMLTV",
      "رياضة",
      "Multi-View",
      "Dolby Vision / Atmos",
      "Apple TV"
    ],
    "specs": {
      "version": "1.11.0",
      "size": "99 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "21 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6767241047"
    },
    "note": "بعض الميزات تتطلب اشتراكًا. لا يوفّر محتوى.",
    "rank": 96
  },
  {
    "id": "noctra",
    "name": "Noctra",
    "developer": "成波 林",
    "tagline": "مكتبة وسائط قابلة للتخصيص",
    "description": "مشغّل لـ iPhone وiPad يجمع Emby وJellyfin وPlex وSMB وWebDAV والملفات المحلية، مع واجهة قابلة للتخصيص وترجمات وPiP وTrakt.",
    "icon": "assets/icons/noctra.jpg",
    "accent": "#7c3aed",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.69,
        "count": 13
      }
    ],
    "features": [
      "Emby / Jellyfin / Plex",
      "SMB / WebDAV",
      "واجهة قابلة للتخصيص",
      "ترجمات",
      "PiP",
      "Trakt"
    ],
    "specs": {
      "version": "1.0.3",
      "size": "291 MB",
      "minOS": "iOS 17+",
      "age": "9+",
      "updated": "25 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6811375568"
    },
    "note": "بعض الميزات تتطلب Noctra Pro.",
    "rank": 97
  },
  {
    "id": "zaply",
    "name": "Zaply",
    "developer": "GOODFOLKS SAS",
    "tagline": "IPTV وPlex وJellyfin مع ملفات عائلية",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream وPlex وEmby وJellyfin، مع ملفات مستخدمين وتقويم حلقات ومزامنة iCloud.",
    "icon": "assets/icons/zaply.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.58,
        "count": 31
      }
    ],
    "features": [
      "M3U / Xtream",
      "Plex / Emby / Jellyfin",
      "ملفات مستخدمين",
      "تقويم حلقات",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "2.0.1",
      "size": "177 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6817406667"
    },
    "note": "كل الميزات مجانية؛ Zaply+ اختياري للدعم.",
    "rank": 98
  },
  {
    "id": "syravo",
    "name": "Syravo",
    "developer": "Andreas Busslinger",
    "tagline": "IPTV وXtream مع HDR وDolby Vision",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U وJellyfin وEmby، مع EPG وتحميل وHDR10 وDolby Vision ورقابة أبوية.",
    "icon": "assets/icons/syravo.jpg",
    "accent": "#a855f7",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "تجربة + Pro",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "Jellyfin / Emby",
      "EPG",
      "HDR / Dolby Vision",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "26.22.1",
      "size": "48 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "30 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6797567023"
    },
    "note": "تجربة 7 أيام ثم شراء Pro لمرة واحدة.",
    "rank": 99
  },
  {
    "id": "stario",
    "name": "Stario",
    "developer": "Ali Lateef",
    "tagline": "Xtream وM3U مع PiP",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم Xtream وM3U، مع قنوات مباشرة وأفلام ومسلسلات وبحث وترجمات وPiP.",
    "icon": "assets/icons/stario.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Xtream / M3U",
      "Live TV",
      "VOD",
      "ترجمات",
      "PiP"
    ],
    "specs": {
      "version": "1.2",
      "size": "27 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "28 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6818545916"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 100
  },
  {
    "id": "liquidfin",
    "name": "LiquidFin",
    "developer": "Andreas Wackler",
    "tagline": "Jellyfin مع أدوات إدارة وموسيقى",
    "description": "عميل Jellyfin لـ iPhone وiPad وApple TV، مع أفلام ومسلسلات وLive TV وموسيقى وكتب صوتية وتحميل وتكامل Jellyseerr.",
    "icon": "assets/icons/liquidfin.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Live TV",
      "موسيقى وكتب",
      "Jellyseerr",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.8",
      "size": "168 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "14 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6755673532"
    },
    "note": "يتطلب سيرفر Jellyfin. بعض الميزات تتطلب Premium.",
    "rank": 101
  },
  {
    "id": "aroplayer",
    "name": "AroPlayer",
    "developer": "Abdulaziz Ali",
    "tagline": "IPTV وM3U مع AirPlay وChromecast",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم Xtream وM3U، مع EPG ومتابعة ومفضلة وترجمات وPiP وAirPlay وChromecast.",
    "icon": "assets/icons/aroplayer.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.36,
        "count": 11
      }
    ],
    "features": [
      "Xtream / M3U",
      "EPG",
      "متابعة ومفضلة",
      "PiP",
      "AirPlay / Chromecast",
      "Apple TV"
    ],
    "specs": {
      "version": "1.1.8",
      "size": "131 MB",
      "minOS": "iOS 16+",
      "age": "17+",
      "updated": "13 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6789958902"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 102
  },
  {
    "id": "allthemedia",
    "name": "All The Media",
    "developer": "Cameron Howard",
    "tagline": "IPTV وStremio وDebrid في واجهة واحدة",
    "description": "مركز وسائط لـ iPhone وiPad يجمع قوائم IPTV وStremio وDebrid/WebDAV، مع EPG ومشغّل متقدم وترجمات.",
    "icon": "assets/icons/allthemedia.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV / M3U",
      "Stremio",
      "Debrid / WebDAV",
      "EPG",
      "ترجمات"
    ],
    "specs": {
      "version": "2.2.1",
      "size": "87 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "25 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6759011209"
    },
    "note": "لا يوفّر محتوى؛ استخدم مصادرك القانونية.",
    "rank": 103
  },
  {
    "id": "o3iptv",
    "name": "o3IPTV",
    "developer": "o3IPTV LLC",
    "tagline": "IPTV مع Sports Hub ومزامنة سحابية",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم مصادرك الخاصة، مع EPG وSports Hub وملفات مستخدمين ومزامنة ومتابعة المشاهدة.",
    "icon": "assets/icons/o3iptv.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "تجربة + Premium",
    "ratings": [],
    "features": [
      "IPTV",
      "EPG",
      "Sports Hub",
      "ملفات مستخدمين",
      "مزامنة"
    ],
    "specs": {
      "version": "3.3.14",
      "size": "91 MB",
      "minOS": "iOS 15+",
      "age": "17+",
      "updated": "23 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6767335903"
    },
    "note": "تجربة 14 يومًا ثم Premium. لا يوفّر محتوى.",
    "rank": 104
  },
  {
    "id": "zuno",
    "name": "Zuno",
    "developer": "Ellisn Ltd",
    "tagline": "مشغّل Plex وJellyfin وEmby أصلي",
    "description": "مشغّل لـ iPhone وiPad وApple TV يدعم Plex وJellyfin وEmby وNAS، مع 4K وDolby Vision وHDR10+ وتحميل وLive TV وTrakt.",
    "icon": "assets/icons/zuno.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.23,
        "count": 35
      }
    ],
    "features": [
      "Plex / Jellyfin / Emby",
      "4K / Dolby Vision",
      "HDR10+",
      "تحميل",
      "Live TV",
      "Apple TV"
    ],
    "specs": {
      "version": "2026.11.6",
      "size": "190 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6759619793"
    },
    "note": "بعض الميزات تتطلب Zuno Pro.",
    "rank": 105
  },
  {
    "id": "moonfin",
    "name": "Moonfin",
    "developer": "AXL NUNEZ",
    "tagline": "Jellyfin وEmby وPlex مع ألعاب قديمة",
    "description": "عميل لـ iPhone وiPad وApple TV يجمع Jellyfin وEmby وPlex، مع Live TV وتحميل وSeerr وألعاب قديمة عبر إضافة Moonfin.",
    "icon": "assets/icons/moonfin.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.42,
        "count": 99
      }
    ],
    "features": [
      "Jellyfin / Emby / Plex",
      "Live TV",
      "تحميل",
      "Seerr",
      "ألعاب قديمة",
      "Apple TV"
    ],
    "specs": {
      "version": "3.1.1",
      "size": "166 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "19 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6761283970"
    },
    "note": "يتطلب سيرفر وسائط خاصًا بك.",
    "rank": 106
  },
  {
    "id": "foxiptv",
    "name": "FoxIPTV",
    "developer": "JustFox Labs B.V.",
    "tagline": "M3U وXtream وStalker مع iCloud",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream وStalker، مع EPG وPiP وAirPlay وChromecast ومزامنة iCloud.",
    "icon": "assets/icons/foxiptv.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [],
    "features": [
      "M3U / Xtream / Stalker",
      "EPG",
      "PiP",
      "AirPlay / Chromecast",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "2.0.9",
      "size": "81 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "17 أكتوبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6756084154"
    },
    "note": "بعض الميزات تتطلب Premium. لا يوفّر محتوى.",
    "rank": 107
  },
  {
    "id": "strimix",
    "name": "IPTV Player – STRIMIX",
    "developer": "Luminoxe LLC",
    "tagline": "IPTV مع EPG وتنظيم قنوات",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم قوائم M3U وXtream، مع EPG وتنظيم قنوات ومفضلة ومتابعة المشاهدة.",
    "icon": "assets/icons/strimix.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.25,
        "count": 52
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "مفضلة",
      "متابعة"
    ],
    "specs": {
      "version": "1.46",
      "size": "174 MB",
      "minOS": "iOS 26+",
      "age": "4+",
      "updated": "18 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6761012537"
    },
    "note": "لا يوفّر محتوى؛ استخدم قوائمك القانونية.",
    "rank": 108
  },
  {
    "id": "jellytv",
    "name": "JellyTV",
    "developer": "Charly Manderrier",
    "tagline": "Jellyfin وSeerr بتجربة حديثة",
    "description": "عميل Jellyfin لـ iPhone وiPad وApple TV، مع واجهة حديثة وتكامل Seerr وتحميل وترجمات ومتابعة المشاهدة.",
    "icon": "assets/icons/jellytv.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.28,
        "count": 40
      }
    ],
    "features": [
      "Jellyfin",
      "Seerr",
      "تحميل",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {
      "version": "1.3.20",
      "age": "4+",
      "updated": "قبل أسبوع"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6752357290"
    },
    "note": "يتطلب سيرفر Jellyfin خاصًا بك.",
    "rank": 109
  },
  {
    "id": "bigplay",
    "name": "BigPlay",
    "developer": "Irfan Shah",
    "tagline": "IPTV مع Multi-View و4K",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream وStalker، مع EPG وMulti-View وأفلام ومسلسلات وتحميل وChromecast.",
    "icon": "assets/icons/bigplay.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Pro",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.76,
        "count": 70
      }
    ],
    "features": [
      "M3U / Xtream / Stalker",
      "EPG",
      "Multi-View",
      "4K",
      "تحميل",
      "Apple TV"
    ],
    "specs": {
      "version": "6.0.4",
      "size": "167 MB",
      "minOS": "iOS 17+",
      "age": "4+",
      "updated": "23 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1492738910"
    },
    "note": "بعض الميزات تتطلب Pro. لا يوفّر محتوى.",
    "rank": 110
  },
  {
    "id": "yesiptv",
    "name": "YES IPTV Player",
    "developer": "Yunus Emre SEYHAN",
    "tagline": "IPTV بقوائم وتصنيفات واضحة",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم قوائم M3U وXtream، مع تصنيفات ومفضلة وبحث ومشغّل فيديو متقدم.",
    "icon": "assets/icons/yesiptv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.44,
        "count": 68
      }
    ],
    "features": [
      "M3U / Xtream",
      "تصنيفات",
      "مفضلة",
      "بحث"
    ],
    "specs": {
      "version": "1.18",
      "age": "4+",
      "updated": "قبل 3 أسابيع"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6744867474"
    },
    "note": "لا يوفّر محتوى؛ استخدم اشتراكًا قانونيًا.",
    "rank": 111
  },
  {
    "id": "iptvprostream",
    "name": "IPTVProStreamPlayer",
    "developer": "Alonso Javier Sanchez Garcia",
    "tagline": "مشغّل IPTV خفيف وبسيط",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم M3U وXtream، مع واجهة خفيفة وتشغيل مباشر للقنوات والأفلام والمسلسلات.",
    "icon": "assets/icons/iptvprostream.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.85,
        "count": 13
      }
    ],
    "features": [
      "M3U / Xtream",
      "Live TV",
      "VOD"
    ],
    "specs": {
      "version": "2.7.21",
      "age": "4+",
      "updated": "قبل شهرين"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6746938465"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 112
  },
  {
    "id": "iptvprosmart",
    "name": "IPTV Pro - Smart Player",
    "developer": "Francesco Romeo",
    "tagline": "IPTV سريع مع EPG ومتابعة",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم قوائم M3U وXtream، مع EPG وتصنيفات ومتابعة الفرق والدوريات والأفلام والمسلسلات.",
    "icon": "assets/icons/iptvprosmart.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.28,
        "count": 36
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "متابعة",
      "أفلام ومسلسلات"
    ],
    "specs": {
      "version": "1.3.0",
      "age": "4+",
      "updated": "قبل 3 أسابيع"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6756240689"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 113
  },
  {
    "id": "yip",
    "name": "Yip IPTV",
    "developer": "Ozgur Odabasi",
    "tagline": "IPTV وM3U مع دليل EPG كامل",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم M3U وXtream، مع دليل EPG كامل وVOD وتحكم بالمشغّل.",
    "icon": "assets/icons/yip.jpg",
    "accent": "#ec4899",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.62,
        "count": 13
      }
    ],
    "features": [
      "M3U / Xtream",
      "EPG",
      "VOD",
      "تحكم بالمشغّل"
    ],
    "specs": {
      "version": "1.6.1",
      "age": "4+",
      "updated": "قبل 3 أسابيع"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6444588298"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 114
  },
  {
    "id": "nio",
    "name": "Nio Smart Player",
    "developer": "Nio Player LLC",
    "tagline": "مشغّل وسائط ذكي وبسيط",
    "description": "مشغّل وسائط لـ iPhone وiPad يدعم تشغيل الفيديو والملفات، مع واجهة بسيطة وتحكم بالمشغّل.",
    "icon": "assets/icons/nio.jpg",
    "accent": "#64748b",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "ملفات محلية",
      "واجهة بسيطة"
    ],
    "specs": {
      "version": "1.0",
      "age": "4+"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6478477305"
    },
    "note": "تطبيق بسيط لتشغيل الوسائط.",
    "rank": 115
  },
  {
    "id": "iptvpluspro",
    "name": "IPTV Plus: Smart Player Pro",
    "developer": "IPTV Stream Solutions LLC",
    "tagline": "IPTV مع شراء لمرة واحدة",
    "description": "مشغّل IPTV لـ iPhone وiPad يدعم M3U وXtream، مع دليل قنوات وأفلام ومسلسلات وشراء مدى الحياة اختياري.",
    "icon": "assets/icons/iptvpluspro.jpg",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + شراء داخلي",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.54,
        "count": 218
      }
    ],
    "features": [
      "M3U / Xtream",
      "دليل قنوات",
      "أفلام ومسلسلات",
      "شراء مدى الحياة"
    ],
    "specs": {
      "version": "1.1.0",
      "age": "4+",
      "updated": "قبل شهر"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6746158627"
    },
    "note": "يتوفر شراء مدى الحياة داخل التطبيق. لا يوفّر محتوى.",
    "rank": 116
  },
  {
    "id": "anytv",
    "name": "AnyTV IPTV Player",
    "developer": "Pixelslab",
    "tagline": "M3U وXtream مع Plex وJellyfin",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV يدعم M3U وXtream، مع أفلام ومسلسلات وقنوات مباشرة ودليل قنوات وتكامل Plex وJellyfin.",
    "icon": "assets/icons/anytv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "M3U / Xtream",
      "Plex / Jellyfin",
      "دليل قنوات",
      "أفلام ومسلسلات",
      "Apple TV"
    ],
    "specs": {
      "version": "6.2.11",
      "age": "4+",
      "updated": "قبل 3 أيام"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6450650101"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 117
  },
  {
    "id": "hawk",
    "name": "Hawk Player",
    "developer": "JinShan Qu",
    "tagline": "مشغّل فيديو شامل مع tvOS",
    "description": "مشغّل فيديو لـ iPhone وiPad وApple TV يدعم الصيغ الشائعة والترجمات والتحكم بالمشغّل، مع دعم إضافات tvbox في الإصدارات الحديثة.",
    "icon": "assets/icons/hawk.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.6,
        "count": 33
      }
    ],
    "features": [
      "مشغّل فيديو",
      "ترجمات",
      "دعم tvbox",
      "Apple TV"
    ],
    "specs": {
      "version": "1.4.0",
      "size": "125 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "قبل 3 أشهر"
    },
    "links": {
      "appstore": "https://apps.apple.com/sa/app/id6742471800"
    },
    "note": "بعض الميزات تتطلب Premium.",
    "rank": 118
  }

]
);

/* ==========================================================================
   الدفعة الرابعة — متعدد المنصات ومشاريع GitHub
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "tubplayer",
    "name": "TubPlayer",
    "developer": "TubPlayer",
    "tagline": "IPTV مجاني لـ Android TV بواجهة ريموت",
    "description": "مشغّل IPTV لـ Android TV وFire TV، مبني للتنقل بالريموت مع أغلفة وميتاداتا وواجهة صالة معيشة، ومجاني بالكامل.",
    "icon": "assets/icons/tubplayer.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "googleplay",
        "score": 4.65,
        "count": 108
      }
    ],
    "features": [
      "IPTV",
      "Android TV",
      "واجهة ريموت",
      "ميتاداتا"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.tubs.tubplayer",
      "website": "https://tubplayer.com"
    },
    "note": "لا يوفّر محتوى؛ استخدم قائمة قانونية.",
    "rank": 119
  },
  {
    "id": "apl-tv",
    "name": "APL-TV",
    "developer": "Knikt",
    "tagline": "IPTV بأسلوب Apple TV لـ Android TV",
    "description": "مشغّل IPTV مفتوح المصدر بأسلوب Apple TV لـ Android TV، يدعم M3U وXtream مع EPG وتصميم مناسب للريموت.",
    "icon": "assets/icons/apltv.png",
    "accent": "#3b82f6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "M3U / Xtream",
      "EPG",
      "Android TV",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Knikt/APL-TV"
    },
    "note": "مشروع مفتوح المصدر. لا يوفّر محتوى.",
    "rank": 120
  },
  {
    "id": "ipvio",
    "name": "IPVIO-Stream",
    "developer": "Emrodev",
    "tagline": "IPTV مفتوح المصدر مع تخطي المقدمة",
    "description": "مشغّل IPTV مفتوح المصدر لـ Android TV وFire TV، مع تخطي المقدمة وملفات مستخدمين وتقييمات IMDb وRotten Tomatoes.",
    "icon": "assets/icons/ipvio.png",
    "accent": "#22c55e",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "IPTV",
      "تخطي المقدمة",
      "ملفات مستخدمين",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Emrodev/IPVIO-Stream"
    },
    "note": "مشروع مفتوح المصدر. لا يوفّر محتوى.",
    "rank": 121
  },
  {
    "id": "yingxia",
    "name": "Yingxia",
    "developer": "jo32",
    "tagline": "TVBox أصلي لـ Apple TV وiPhone وMac",
    "description": "مشغّل TVBox أصلي بـ SwiftUI لـ Apple TV وiPhone وiPad وMac، يعرض القنوات المباشرة والكتالوجات مع بحث موحّد.",
    "icon": "assets/icons/yingxia.png",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "mac"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "TVBox",
      "قنوات مباشرة",
      "بحث موحّد",
      "Apple TV",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/jo32/tvbox-silicon",
      "website": "https://yingxia.getmegaportal.com"
    },
    "note": "مشروع مفتوح المصدر. لا يوفّر محتوى.",
    "rank": 122
  },
  {
    "id": "skrin",
    "name": "Skrin",
    "developer": "basswaves",
    "tagline": "مكتبة أفلام محلية بلا سيرفر",
    "description": "مكتبة وسائط ومشغّل مفتوح المصدر لأفلامك ومسلسلاتك المحلية على Android TV وWindows وLinux، مع أغلفة وميتاداتا دون سيرفر.",
    "icon": "assets/icons/skrin.png",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv",
      "windows",
      "linux"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "مكتبة محلية",
      "Android TV",
      "Windows / Linux",
      "بدون سيرفر",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/basswaves/skrin",
      "website": "https://skrin.org/"
    },
    "note": "مكتبة محلية؛ لا يحتاج سيرفر.",
    "rank": 123
  },
  {
    "id": "mediahub",
    "name": "MediaHub",
    "developer": "MediaHub",
    "tagline": "مركز وسائط للكمبيوتر والجوال والتلفاز",
    "description": "مركز وسائط يجمع Live TV والأفلام والمكتبات في مشغّل واحد، مع نسخ لـ Android وAndroid TV وWindows وMac.",
    "icon": "assets/icons/mediahub.png",
    "accent": "#ec4899",
    "platforms": [
      "android",
      "androidtv",
      "windows",
      "mac"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Live TV",
      "أفلام ومكتبات",
      "Android / Android TV",
      "Windows / Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://media-hub.co.uk"
    },
    "note": "الإصدارات متاحة من الموقع الرسمي.",
    "rank": 124
  },
  {
    "id": "plezy",
    "name": "Plezy",
    "developer": "Edvard Wikhall",
    "tagline": "Plex وJellyfin وEmby على كل منصة",
    "description": "عميل وسائط متعدد المنصات لـ Plex وJellyfin وEmby، مع Live TV وتحميل وترجمات وموسيقى ومزامنة، على iPhone وiPad وApple TV وMac وAndroid وWindows وLinux.",
    "icon": "assets/icons/plezy.jpg",
    "accent": "#6366f1",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "mac",
      "android",
      "androidtv",
      "windows",
      "linux"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.56,
        "count": 130
      },
      {
        "store": "googleplay",
        "score": 4.25,
        "count": 457
      }
    ],
    "features": [
      "Plex / Jellyfin / Emby",
      "Live TV",
      "ترجمات",
      "موسيقى",
      "تحميل",
      "كل المنصات"
    ],
    "specs": {
      "version": "2.26.0",
      "size": "127 MB",
      "minOS": "iOS 15.5+",
      "age": "4+",
      "updated": "9 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6754315964",
      "googleplay": "https://play.google.com/store/apps/details?id=com.edde746.plezy",
      "github": "https://github.com/edde746/plezy",
      "website": "https://plezy.app"
    },
    "note": "يتطلب سيرفر وسائط خاصًا بك.",
    "rank": 125
  },
  {
    "id": "iplay",
    "name": "iPlay",
    "developer": "Huanyu Life",
    "tagline": "مشغّل متعدد المنصات ومتعدد المحركات",
    "description": "مشغّل وسائط متعدد المنصات يدعم Android وWindows وmacOS وiOS وApple TV، مع محركات VLC وMPV وتعدد المصادر.",
    "icon": "assets/icons/iplay.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "android",
      "androidtv",
      "mac",
      "windows"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "VLC / MPV",
      "تعدد المصادر",
      "Android / Windows",
      "iOS / Apple TV",
      "Mac"
    ],
    "specs": {
      "version": "1.2.21",
      "size": "282 MB",
      "minOS": "iOS 18+",
      "age": "17+",
      "updated": "2 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6480576133",
      "googleplay": "https://play.google.com/store/apps/details?id=top.ourfor.app.iplay",
      "github": "https://github.com/saltpi/iPlay",
      "website": "https://iplay.saltpi.cn"
    },
    "note": "مشروع مفتوح المصدر. لا يوفّر محتوى.",
    "rank": 126
  },
  {
    "id": "yamby",
    "name": "Yamby",
    "developer": "Yamby",
    "tagline": "عميل Emby لـ Android وAndroid TV",
    "description": "مشغّل Emby لـ Android وAndroid TV، يعرض الأفلام والمسلسلات والمكتبة مع واجهة حديثة ودعم التشغيل المباشر.",
    "icon": "assets/icons/yamby.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "android",
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "googleplay",
        "score": 4.64,
        "count": 246
      }
    ],
    "features": [
      "Emby",
      "Android TV",
      "مكتبة وسائط",
      "تشغيل مباشر"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.hush.yamby"
    },
    "note": "يتطلب سيرفر Emby خاصًا بك.",
    "rank": 127
  },
  {
    "id": "arvio",
    "name": "ARVIO",
    "developer": "ARVIO",
    "tagline": "IPTV ومركز وسائط لـ Android TV",
    "description": "مشغّل IPTV ومركز وسائط لـ Android وAndroid TV، مع قنوات مباشرة وأفلام ومسلسلات ودليل برامج وتذكيرات.",
    "icon": "assets/icons/arvio.jpg",
    "accent": "#22c55e",
    "platforms": [
      "android",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "googleplay",
        "score": 4.2,
        "count": 222
      }
    ],
    "features": [
      "IPTV",
      "Live TV",
      "أفلام ومسلسلات",
      "دليل برامج",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.arvio.tv"
    },
    "note": "لا يوفّر محتوى؛ استخدم مصادر قانونية.",
    "rank": 128
  },
  {
    "id": "gflix",
    "name": "Gflix",
    "developer": "Gflix",
    "tagline": "مشغّل أفلام ومسلسلات بواجهة قابلة للتخصيص",
    "description": "مشغّل فيديو لـ iPhone وiPad وApple TV وMac يجمع قوائم التشغيل والسيرفرات مع ميتاداتا وأغلفة وواجهة قابلة للتخصيص.",
    "icon": "assets/icons/gflix.png",
    "accent": "#3b82f6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "mac"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "قوائم وسيرفرات",
      "ميتاداتا",
      "واجهة قابلة للتخصيص",
      "Apple TV",
      "Mac"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/hHvseJXD",
      "website": "https://gflixhub.app"
    },
    "note": "نسخة تجريبية عبر TestFlight.",
    "rank": 129
  },
  {
    "id": "spektra",
    "name": "Spektra IPTV",
    "developer": "Aetomia",
    "tagline": "IPTV مع تشغيل دون اتصال ومزامنة",
    "description": "مشغّل IPTV لـ Android وAndroid TV، مع دليل EPG وبحث وتحميل دون اتصال ومزامنة عبر الأجهزة.",
    "icon": "assets/icons/spektra.jpg",
    "accent": "#ec4899",
    "platforms": [
      "android",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "EPG",
      "تحميل",
      "مزامنة",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.xavierderkenne.spektra.spektra"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 130
  },
  {
    "id": "emtv",
    "name": "EMTV",
    "developer": "Qi Qi",
    "tagline": "عميل Emby وJellyfin لـ Apple TV",
    "description": "عميل Emby وJellyfin لـ Apple TV، مع بحث موحّد وتجميع الأحدث والمفضلة وتعدد السيرفرات ومزامنة iCloud.",
    "icon": "assets/icons/emtv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Emby / Jellyfin",
      "تعدد السيرفرات",
      "بحث موحّد",
      "iCloud",
      "Apple TV"
    ],
    "specs": {
      "version": "26.12.1",
      "size": "147 MB",
      "minOS": "iOS 18+",
      "age": "4+",
      "updated": "1 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1671608662"
    },
    "note": "يتطلب سيرفر Emby أو Jellyfin.",
    "rank": 131
  },
  {
    "id": "unplay",
    "name": "UnPlay",
    "developer": "Yizhong Yijia",
    "tagline": "مستقبل DLNA وساعة لـ Apple TV",
    "description": "تطبيق ساعة ومستقبل DLNA لـ iPhone وiPad وApple TV، مع بث الفيديو والقوائم والتحكم بالصوت والترجمات.",
    "icon": "assets/icons/unplay.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "general",
    "priceType": "paid",
    "priceLabel": "مدفوع · $1.99",
    "ratings": [
      {
        "store": "appstore",
        "score": 3.95,
        "count": 19
      }
    ],
    "features": [
      "DLNA",
      "بث فيديو",
      "ترجمات",
      "ساعة",
      "Apple TV"
    ],
    "specs": {
      "version": "2.89.1",
      "size": "53 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "17 سبتمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6450034641"
    },
    "note": "شراء لمرة واحدة.",
    "rank": 132
  },
  {
    "id": "cinemore",
    "name": "Cinemore Player",
    "developer": "Youduohong",
    "tagline": "مكتبة أفلام من NAS والسحابة",
    "description": "مشغّل ومكتبة أفلام لـ iPhone وiPad وApple TV، يدعم HDR وDolby Vision وAtmos وBlu-ray ISO ومصادر NAS والسحابة.",
    "icon": "assets/icons/cinemore.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "HDR / Dolby Vision",
      "Atmos",
      "Blu-ray ISO",
      "NAS والسحابة",
      "Apple TV"
    ],
    "specs": {
      "version": "2.0.0",
      "size": "132 MB",
      "minOS": "iOS 17+",
      "age": "4+",
      "updated": "5 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6738950107"
    },
    "note": "لا يوفّر محتوى؛ أضف مصادرك.",
    "rank": 133
  },
  {
    "id": "beejoy",
    "name": "BeeJoy",
    "developer": "Weifeng Li",
    "tagline": "Blu-ray وNAS وEmby لـ Apple TV",
    "description": "مشغّل فيديو لـ Apple TV يدعم Blu-ray ISO وSMB وWebDAV وNFS وEmby/Jellyfin/Plex، مع HDR وDolby Vision وAtmos.",
    "icon": "assets/icons/beejoy.jpg",
    "accent": "#f59e0b",
    "platforms": [
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Blu-ray ISO",
      "SMB / WebDAV / NFS",
      "Emby / Jellyfin / Plex",
      "HDR / Dolby Vision",
      "Apple TV"
    ],
    "specs": {
      "version": "1.6.4",
      "size": "162 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "29 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6670792086"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 134
  },
  {
    "id": "nipaplay",
    "name": "NipaPlay",
    "developer": "MCDFsteve",
    "tagline": "مشغّل مفتوح المصدر مع Emby وJellyfin",
    "description": "مشغّل فيديو مفتوح المصدر لـ iPhone وiPad وApple TV وAndroid وWindows وLinux، يدعم الملفات المحلية وEmby وJellyfin والترجمات وDanmaku.",
    "icon": "assets/icons/nipaplay.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "android",
      "androidtv",
      "windows",
      "linux"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby / Jellyfin",
      "ملفات محلية",
      "ترجمات",
      "Danmaku",
      "كل المنصات"
    ],
    "specs": {
      "version": "1.11.12",
      "size": "187 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "20 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6751284970",
      "github": "https://github.com/MCDFsteve/NipaPlay-Reload"
    },
    "note": "مشروع مفتوح المصدر. لا يوفّر محتوى.",
    "rank": 135
  },
  {
    "id": "bmh",
    "name": "网易爆米花",
    "developer": "NetEase",
    "tagline": "مكتبة سحابية ذكية مع دعم NAS",
    "description": "مشغّل ومكتبة وسائط ذكي من NetEase لـ iPhone وiPad وApple TV وMac وAndroid، يدعم السحابة وNAS وWebDAV وSMB وEmby/Jellyfin.",
    "icon": "assets/icons/bmh.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "mac",
      "android",
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.78,
        "count": 579
      }
    ],
    "features": [
      "السحابة وNAS",
      "WebDAV / SMB",
      "Emby / Jellyfin",
      "4K HDR",
      "كل المنصات"
    ],
    "specs": {
      "version": "2.15.16",
      "size": "118 MB",
      "minOS": "iOS 15+",
      "age": "4+",
      "updated": "2 ديسمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6480252695",
      "website": "https://bmh.163.com"
    },
    "note": "لا يوفّر محتوى؛ أضف مصادرك.",
    "rank": 136
  },
  {
    "id": "deeplayer",
    "name": "DeePlayer",
    "developer": "Hao Zhu",
    "tagline": "مكتبة وسائط مع Plex وJellyfin",
    "description": "مشغّل وسائط لـ iPhone وiPad وApple TV، يدعم كل الصيغ والسحابة وPlex/Jellyfin/Emby مع ميتاداتا وأغلفة.",
    "icon": "assets/icons/deeplayer.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "android",
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "Plex / Jellyfin / Emby",
      "السحابة",
      "ميتاداتا",
      "كل الصيغ",
      "Apple TV"
    ],
    "specs": {
      "version": "1.0.6",
      "size": "73 MB",
      "minOS": "iOS 15.1+",
      "age": "9+",
      "updated": "23 سبتمبر 2025"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id6744684471",
      "website": "https://deeplayer.feifeiduck.com"
    },
    "note": "لا يوفّر محتوى.",
    "rank": 137
  },
  {
    "id": "agcplayer",
    "name": "AGC Player",
    "developer": "AGC",
    "tagline": "مشغّل بواجهات Widgets وLive TV",
    "description": "مشغّل وسائط لـ Android وAndroid TV، مع واجهات Widgets وبث مباشر ودعم مصادر متعددة وتخصيص الواجهة.",
    "icon": "assets/icons/agcplayer.jpg",
    "accent": "#22c55e",
    "platforms": [
      "android",
      "androidtv"
    ],
    "category": "general",
    "priceType": "freemium",
    "priceLabel": "مجاني + شراء داخلي",
    "ratings": [
      {
        "store": "googleplay",
        "score": 3.7,
        "count": 57
      }
    ],
    "features": [
      "Live TV",
      "Widgets",
      "تخصيص الواجهة",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.agc.player",
      "website": "https://agcplayer.com"
    },
    "note": "بعض الميزات تتطلب شراءً داخل التطبيق.",
    "rank": 138
  },
  {
    "id": "tsukimi",
    "name": "Tsukimi",
    "developer": "tsukinaha",
    "tagline": "عميل Jellyfin لـ Windows وLinux",
    "description": "عميل Jellyfin مفتوح المصدر لـ Windows وLinux، مع واجهة سطح مكتب وتشغيل مباشر ودعم الترجمات.",
    "icon": "assets/icons/tsukimi.png",
    "accent": "#6366f1",
    "platforms": [
      "windows",
      "linux"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Jellyfin",
      "Windows / Linux",
      "تشغيل مباشر",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/tsukinaha/tsukimi"
    },
    "note": "يتطلب سيرفر Jellyfin.",
    "rank": 139
  },
  {
    "id": "ghosten",
    "name": "Ghosten Player",
    "developer": "GhostenEditor",
    "tagline": "مشغّل أندرويد مع سحابة وIPTV",
    "description": "مشغّل فيديو لـ Android TV يدعم السحابة والملفات المحلية وIPTV وEmby/Jellyfin مع كشط الميتاداتا وإدارة الملفات.",
    "icon": "assets/icons/ghosten.png",
    "accent": "#f97316",
    "platforms": [
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "السحابة",
      "IPTV",
      "Emby / Jellyfin",
      "إدارة ملفات",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/GhostenEditor/Ghosten-Player",
      "website": "https://ghosteneditor.github.io/Ghosten-Player"
    },
    "note": "مشروع مفتوح المصدر.",
    "rank": 140
  },
  {
    "id": "kinby",
    "name": "Kinby",
    "developer": "kinby-official",
    "tagline": "عميل Emby لـ Android TV وWindows",
    "description": "عميل Emby مفتوح المصدر لـ Android TV وWindows، مع واجهة حديثة وتشغيل مباشر ومكتبة ميتاداتا.",
    "icon": "assets/icons/kinby.png",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv",
      "windows"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby",
      "Android TV",
      "Windows",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/kinby-official/kinby-release"
    },
    "note": "يتطلب سيرفر Emby.",
    "rank": 141
  },
  {
    "id": "cineisle",
    "name": "CineIsle",
    "developer": "nu1lkali",
    "tagline": "عميل Emby لـ Android TV",
    "description": "عميل Emby مفتوح المصدر لـ Android TV، مع واجهة تلفزيونية وتصفح المكتبة وتشغيل الأفلام والمسلسلات.",
    "icon": "assets/icons/cineisle.png",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby",
      "Android TV",
      "مكتبة وسائط",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/nu1lkali/CineIsle"
    },
    "note": "يتطلب سيرفر Emby.",
    "rank": 142
  },
  {
    "id": "afusekt",
    "name": "Afusekt",
    "developer": "AttemptD",
    "tagline": "عميل Emby مفتوح المصدر لـ Android TV",
    "description": "عميل Emby مفتوح المصدر لـ Android TV، مع واجهة حديثة وتشغيل مباشر ودعم المكتبة.",
    "icon": "assets/icons/afusekt.png",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby",
      "Android TV",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/AttemptD/AfuseKt-release"
    },
    "note": "يتطلب سيرفر Emby.",
    "rank": 143
  },
  {
    "id": "chaichai",
    "name": "ChaiChai Emby",
    "developer": "dh374374",
    "tagline": "عميل Emby عربي لـ Android TV",
    "description": "عميل Emby مفتوح المصدر لـ Android TV، مع واجهة عربية وتصفح مكتبة وتشغيل مباشر.",
    "icon": "assets/icons/chaichai.png",
    "accent": "#f59e0b",
    "platforms": [
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby",
      "Android TV",
      "واجهة عربية",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/dh374374/ChaiChaiEmbyTV"
    },
    "note": "يتطلب سيرفر Emby.",
    "rank": 144
  },
  {
    "id": "ddplayer",
    "name": "ddPlayer",
    "developer": "ddPlayer",
    "tagline": "مشغّل فيديو شامل لـ Apple TV",
    "description": "مشغّل فيديو لـ Apple TV يدعم الملفات المحلية وWebDAV والصوت والصور، مع تحكم بالسرعة واختيار المسارات والترجمات.",
    "icon": "assets/icons/ddplayer.png",
    "accent": "#ec4899",
    "platforms": [
      "appletv"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "تجريبي",
    "ratings": [],
    "features": [
      "ملفات محلية",
      "WebDAV",
      "ترجمات",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "testflight": "https://testflight.apple.com/join/2Rru2su2"
    },
    "note": "نسخة تجريبية عبر TestFlight.",
    "rank": 145
  },
  {
    "id": "harbor",
    "name": "Harbor",
    "developer": "envyafish",
    "tagline": "عميل Emby وJellyfin مفتوح المصدر",
    "description": "عميل Emby وJellyfin مفتوح المصدر لـ iPhone وiPad وApple TV وAndroid وAndroid TV، مع واجهة حديثة وتشغيل مباشر.",
    "icon": "assets/icons/harbor.png",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "android",
      "androidtv"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Emby / Jellyfin",
      "Apple TV",
      "Android TV",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/envyafish/Harbor"
    },
    "note": "يتطلب سيرفر Emby أو Jellyfin.",
    "rank": 146
  },
  {
    "id": "cinetry",
    "name": "Cinetry",
    "developer": "gstory0404",
    "tagline": "مشغّل متعدد المصادر لسطح المكتب",
    "description": "مشغّل صوت وفيديو لـ Windows وLinux، يدعم Jellyfin وEmby وIPTV وWebDAV وAlist ومصادر متعددة في واجهة واحدة.",
    "icon": "assets/icons/cinetry.png",
    "accent": "#6366f1",
    "platforms": [
      "windows",
      "linux"
    ],
    "category": "library",
    "priceType": "free",
    "priceLabel": "مفتوح المصدر",
    "ratings": [],
    "features": [
      "Jellyfin / Emby",
      "IPTV",
      "WebDAV / Alist",
      "Windows / Linux",
      "مفتوح المصدر"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/gstory0404/Cinetry",
      "website": "https://cinetry.gstory.cn"
    },
    "note": "مشروع مفتوح المصدر.",
    "rank": 147
  },
  {
    "id": "snappier",
    "name": "Snappier IPTV",
    "developer": "Sarah Bainbridge",
    "tagline": "مشغّل IPTV قوي لآبل وسطح المكتب",
    "description": "مشغّل IPTV لـ iPhone وiPad وApple TV وMac، يعرض القنوات والأفلام والمسلسلات مع EPG وتسجيل وتنزيل ومزامنة، ويدعم سطح المكتب على Windows وmacOS عبر تطبيق Snappier Server المرافق.",
    "icon": "assets/icons/snappier.jpg",
    "accent": "#e11d48",
    "platforms": [
      "iphone",
      "ipad",
      "appletv",
      "mac",
      "windows"
    ],
    "category": "iptv",
    "priceType": "freemium",
    "priceLabel": "مجاني + Premium",
    "ratings": [
      {
        "store": "appstore",
        "score": 4.31,
        "count": 167
      }
    ],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "تسجيل وتنزيل",
      "Plex / Emby / Jellyfin",
      "Windows وMac"
    ],
    "specs": {
      "version": "5.7.4",
      "size": "213 MB",
      "minOS": "iOS 18.6+ · macOS 15.6+",
      "age": "4+",
      "updated": "3 نوفمبر 2026"
    },
    "links": {
      "appstore": "https://apps.apple.com/app/id1579702567",
      "website": "https://snappierserver.app/"
    },
    "note": "يتطلب اشتراك IPTV خاصًا بك. نسخة سطح المكتب من Snappier Server متاحة لـ Windows وmacOS، وبعض الميزات تتطلب Premium.",
    "rank": 281
  },
{
  "id": "iptv-cinema",
  "name": "IPTV Cinema",
  "developer": "مطوّر مستقل",
  "tagline": "IPTV على شاشة سينما عملاقة",
  "description": "مشغّل IPTV لـ Meta Quest يحوّل النظارة إلى سينما خاصة، مع M3U وXtream وEPG ودعم 4K HDR وصوت محيطي وملفات SMB.",
  "icon": "assets/icons/q-iptv-cinema.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "iptv",
  "priceType": "freemium",
  "priceLabel": "تجربة 14 يومًا + شراء",
  "ratings": [],
  "features": [
    "Meta Quest",
    "M3U / Xtream",
    "EPG",
    "4K HDR",
    "صوت محيطي",
    "SMB / NAS"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/iptv-cinema/2050530262324224/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم اشتراكك أو قوائمك القانونية.",
  "rank": 282
},
{
  "id": "tvglow",
  "name": "TVGlow - IPTV & More",
  "developer": "مطوّر مستقل",
  "tagline": "IPTV وPlex بأجواء سينما",
  "description": "مشغّل IPTV ومكتبة وسائط لـ Meta Quest، يدعم M3U وXtream وPlex وJellyfin وEmby، مع خمس غرف سينما وأفلام 3D وشاشة منحنية.",
  "icon": "assets/icons/q-tvglow.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "iptv",
  "priceType": "freemium",
  "priceLabel": "مجاني + Premium",
  "ratings": [],
  "features": [
    "Meta Quest",
    "M3U / Xtream",
    "EPG",
    "Plex / Jellyfin / Emby",
    "أفلام 3D",
    "شاشة منحنية"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/tvglow-iptv-more/1322966744242565/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم اشتراكك أو قوائمك القانونية.",
  "rank": 283
},
{
  "id": "iptv-player-lite",
  "name": "IPTV Player Lite",
  "developer": "مطوّر مستقل",
  "tagline": "مشغّل M3U بسيط لـ Quest",
  "description": "مشغّل IPTV بسيط لـ Meta Quest يعتمد ملفات M3U المحلية والروابط، مع تصنيفات ومفضلة وبحث وتصدير.",
  "icon": "assets/icons/q-iptv-player-lite.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "iptv",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "Meta Quest",
    "M3U محلي / رابط",
    "HLS / HTTP",
    "تصنيفات",
    "مفضلة",
    "بحث"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/iptv-player-lite/25751593524535050/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم قوائمك القانونية.",
  "rank": 284
},
{
  "id": "grand-cinema-pro",
  "name": "Grand Cinema Pro",
  "developer": "مطوّر مستقل",
  "tagline": "سينما ووسائط لـ Quest 3",
  "description": "مشغّل فيديو وسينما لـ Meta Quest 3/3S، يدعم قوائم M3U وPlex وJellyfin وSMB و3D Blu-ray و27 غرفة سينما.",
  "icon": "assets/icons/q-grand-cinema-pro.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "iptv",
  "priceType": "paid",
  "priceLabel": "مدفوع $6.99",
  "ratings": [],
  "features": [
    "Meta Quest 3 / 3S",
    "M3U Live TV",
    "Plex / Jellyfin",
    "3D Blu-ray / ISO",
    "SMB / NAS",
    "27 غرفة"
  ],
  "specs": {
    "minOS": "Meta Quest 3 / 3S"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/grand-cinema-pro-video-player/1412576711943577/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 285
},
{
  "id": "heresphere",
  "name": "HereSphere VR Video Player",
  "developer": "مطوّر مستقل",
  "tagline": "مشغّل VR متقدم",
  "description": "مشغّل VR متقدم لـ Meta Quest وPCVR، مع SMB وDLNA وترجمات SRT/SSA/ASS وتحكم في الإسقاط المجسم.",
  "icon": "assets/icons/q-heresphere.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع $29.99",
  "ratings": [],
  "features": [
    "Meta Quest / PCVR",
    "SMB / DLNA",
    "ترجمات SRT / SSA / ASS",
    "إسقاط مجسم",
    "نوافذ متعددة"
  ],
  "specs": {
    "minOS": "Meta Quest / PCVR"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/heresphere-vr-video-player/6308914842477595/"
  },
  "note": "يتوفر عرض تجريبي. لا يوفّر التطبيق محتوى.",
  "rank": 286
},
{
  "id": "pigasus",
  "name": "Pigasus VR Media Player",
  "developer": "مطوّر مستقل",
  "tagline": "مشغّل VR خفيف",
  "description": "مشغّل VR لـ Meta Quest يدعم UPnP/DLNA وSMB والملفات المحلية وتشغيل 2D/3D/VR.",
  "icon": "assets/icons/q-pigasus.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع $6.99",
  "ratings": [],
  "features": [
    "Meta Quest",
    "UPnP / DLNA",
    "SMB",
    "ملفات محلية",
    "2D / 3D / VR"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/pigasus-vr-media-player/2436667223120459/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 287
},
{
  "id": "deovr",
  "name": "DeoVR",
  "developer": "مطوّر مستقل",
  "tagline": "بث VR180 وVR360",
  "description": "مشغّل VR لـ Meta Quest وPCVR، يدعم بث VR180/360 بدقة 4K/8K والملفات المحلية وDeoVR Drive والدردشة الصوتية.",
  "icon": "assets/icons/q-deovr.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "Meta Quest / PCVR",
    "VR180 / VR360",
    "4K / 8K",
    "ملفات محلية",
    "DeoVR Drive",
    "دردشة صوتية"
  ],
  "specs": {
    "minOS": "Meta Quest / PCVR"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/deovr-vr-video-player/25289867110644741/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 288
},
{
  "id": "lumenoir",
  "name": "Lumenoir",
  "developer": "مطوّر مستقل",
  "tagline": "سينما ومكتبة وسائط VR",
  "description": "سينما ومشغّل وسائط لـ Meta Quest، يدعم Plex وJellyfin وEmby وSilo وNAS و4K HDR و3D وWatch Together.",
  "icon": "assets/icons/q-lumenoir.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "مجاني + Premium",
  "ratings": [],
  "features": [
    "Meta Quest",
    "Plex / Jellyfin / Emby",
    "Silo",
    "NAS / USB",
    "4K HDR",
    "Watch Together"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/lumenoir-video-player-cinema-desktop/1552281053325883/"
  },
  "note": "يتطلب سيرفر وسائط خاصًا بك.",
  "rank": 289
},
{
  "id": "depthray",
  "name": "Depthray 3D Video Player",
  "developer": "مطوّر مستقل",
  "tagline": "تحويل 2D إلى 3D على النظارة",
  "description": "مشغّل VR لـ Meta Quest يحوّل الفيديو ثنائي الأبعاد إلى 3D على النظارة، مع Plex وEmby وJellyfin وSMB وDLNA.",
  "icon": "assets/icons/q-depthray.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "تجربة مجانية + شراء",
  "ratings": [],
  "features": [
    "Meta Quest",
    "تحويل 2D إلى 3D",
    "Plex / Emby / Jellyfin",
    "SMB / DLNA",
    "YouTube",
    "بيئات متعددة"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/depthray-3d-video-player/1343679048826072/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 290
},
{
  "id": "koko-vr-theater",
  "name": "koko VR Theater",
  "developer": "مطوّر مستقل",
  "tagline": "سينما VR مع تحويل 3D",
  "description": "مشغّل سينما VR لـ Meta Quest، يتصل بـ Plex وJellyfin والسيرفرات المحلية، مع تحويل 2D إلى 3D عبر تطبيق مساعد.",
  "icon": "assets/icons/q-koko-vr-theater.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "تجربة مجانية + شراء",
  "ratings": [],
  "features": [
    "Meta Quest",
    "Plex / Jellyfin",
    "سيرفر محلي",
    "تحويل 2D إلى 3D",
    "رفع الدقة"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/koko-vr-theater/1124509337421248/"
  },
  "note": "يتطلب تطبيقًا مساعدًا للسيرفر. لا يوفّر التطبيق محتوى.",
  "rank": 291
},
{
  "id": "finally-vr",
  "name": "Finally VR Video Player",
  "developer": "مطوّر مستقل",
  "tagline": "فيديوهات VR محلية وشبكية",
  "description": "مشغّل VR لـ Meta Quest يدعم SMB والملفات المحلية وBlu-ray ISO وفك ترميز 8K وتشغيل VR180/360/SBS/TB.",
  "icon": "assets/icons/q-finally-vr.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "Meta Quest",
    "SMB",
    "ملفات محلية",
    "Blu-ray ISO",
    "8K",
    "VR180 / VR360"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/finally-vr-video-player/1150511758154268/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 292
},
{
  "id": "loll-player",
  "name": "Loll Player",
  "developer": "مطوّر مستقل",
  "tagline": "وسائط مختلطة الواقع",
  "description": "مشغّل وسائط مختلط الواقع لـ Meta Quest، للأفلام والفيديوهات العائلية والصور وملفات 180/360 مع إعادة توسيط بالعين.",
  "icon": "assets/icons/q-loll-player.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع $8.99",
  "ratings": [],
  "features": [
    "Meta Quest",
    "أفلام وفيديوهات",
    "صور",
    "180° / 360°",
    "Mixed Reality"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/loll-player/1348561691676020/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 293
},
{
  "id": "bigscreen-beta",
  "name": "Bigscreen Beta",
  "developer": "مطوّر مستقل",
  "tagline": "سينما اجتماعية VR",
  "description": "سينما اجتماعية VR لـ Meta Quest وPCVR، مع Plex وDLNA وملفات محلية وبث سطح المكتب وقنوات TV وغرف حتى 30 مستخدمًا.",
  "icon": "assets/icons/q-bigscreen-beta.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "Meta Quest / PCVR",
    "Plex / DLNA",
    "ملفات محلية",
    "بث سطح المكتب",
    "قنوات TV",
    "غرف اجتماعية"
  ],
  "specs": {
    "minOS": "Meta Quest / PCVR"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/bigscreen-beta/2497738113633933/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 294
},
{
  "id": "movie-deck-plex",
  "name": "Movie Deck for Plex",
  "developer": "مطوّر مستقل",
  "tagline": "عميل Plex لـ Meta Quest",
  "description": "عميل Plex لـ Meta Quest مع DLNA وSMB وملفات محلية وواجهة 2D/3D وشاشة منحنية وسينما افتراضية.",
  "icon": "assets/icons/q-movie-deck-plex.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "paid",
  "priceLabel": "مدفوع",
  "ratings": [],
  "features": [
    "Meta Quest",
    "Plex",
    "DLNA / SMB",
    "ملفات محلية",
    "واجهة 2D / 3D",
    "سينما افتراضية"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/movie-deck-for-plex/6664246617031653/"
  },
  "note": "يتطلب سيرفر Plex خاصًا بك.",
  "rank": 295
},
{
  "id": "fluid-browser",
  "name": "Fluid Browser + Video Player",
  "developer": "مطوّر مستقل",
  "tagline": "متصفح مكاني ومشغّل فيديو",
  "description": "متصفح مكاني ومشغّل فيديو لـ Meta Quest، مع نوافذ متعددة ودعم السينما والتلفاز والبث الخاص.",
  "icon": "assets/icons/q-fluid-browser.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "Meta Quest",
    "نوافذ متعددة",
    "مشغّل فيديو",
    "متصفح",
    "بث خاص"
  ],
  "specs": {
    "minOS": "Meta Quest"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/fluid-browser-video-player/6946182742093178/"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 296
},
{
  "id": "hotaru",
  "name": "Hotaru",
  "developer": "Anthonyy232",
  "tagline": "عميل Jellyfin لـ Quest",
  "description": "عميل Jellyfin مفتوح المصدر لـ Meta Quest 3/3S، مع سينما غامرة وفك ترميز عتادي وترجمات ASS/SRT و3D/VR.",
  "icon": "assets/icons/q-hotaru.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "Meta Quest 3 / 3S",
    "Jellyfin",
    "سينما غامرة",
    "فك ترميز عتادي",
    "ترجمات ASS / SRT",
    "3D / VR"
  ],
  "specs": {
    "minOS": "Meta Quest 3 / 3S"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/hotaru/1500675923122825/",
    "github": "https://github.com/Anthonyy232/Hotaru"
  },
  "note": "مشروع مفتوح المصدر. يتطلب سيرفر Jellyfin خاصًا بك.",
  "rank": 297
},
{
  "id": "jellyvr",
  "name": "JellyVR",
  "developer": "VersaYT",
  "tagline": "سينما Jellyfin مفتوحة المصدر",
  "description": "عميل Jellyfin مفتوح المصدر لـ Meta Quest وSteamVR، مبني بـ Godot وmpv لتشغيل الأفلام في مسرح VR.",
  "icon": "assets/icons/g-jellyvr.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest"
  ],
  "category": "library",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "Meta Quest / SteamVR",
    "Jellyfin",
    "Godot",
    "mpv",
    "مسرح VR"
  ],
  "specs": {
    "minOS": "Meta Quest / SteamVR"
  },
  "links": {
    "github": "https://github.com/VersaYT/JellyVR"
  },
  "note": "مشروع مفتوح المصدر. يتطلب سيرفر Jellyfin خاصًا بك.",
  "rank": 298
},
{
  "id": "avrp",
  "name": "aframe-vr-player",
  "developer": "mysterion",
  "tagline": "مشغّل WebXR مفتوح المصدر",
  "description": "مشغّل WebXR مفتوح المصدر لـ Meta Quest وVision Pro، لبث فيديوهات VR المحلية من الكمبيوتر عبر متصفح النظارة.",
  "icon": "assets/icons/g-avrp.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest",
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "WebXR",
    "Meta Quest / Vision Pro",
    "بث محلي",
    "VR Video"
  ],
  "specs": {
    "minOS": "Meta Quest / visionOS"
  },
  "links": {
    "github": "https://github.com/mysterion/aframe-vr-player"
  },
  "note": "مشروع مفتوح المصدر. يعمل عبر متصفح WebXR.",
  "rank": 299
},
{
  "id": "4xvr",
  "name": "4XVR Video Player",
  "developer": "Beijing Yileyuan Technology",
  "tagline": "مشغّل VR متعدد المنصات",
  "description": "مشغّل VR لـ Meta Quest وVision Pro يشغّل 3D Blu-ray وDVD وPlex وEmby وJellyfin وSMB، مع Dolby Vision وتحويل فوري من 2D إلى 3D.",
  "icon": "assets/icons/v-4xvr.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest",
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "Meta Quest / Vision Pro",
    "3D Blu-ray / DVD ISO",
    "Plex / Emby / Jellyfin",
    "SMB / WebDAV / DLNA",
    "Dolby Vision",
    "تحويل 2D إلى 3D"
  ],
  "specs": {
    "minOS": "Meta Quest / visionOS 26.0+"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/4xvr-video-player/5936567899722707/",
    "appstore": "https://apps.apple.com/us/app/4xvr-video-player/id6737879659"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 300
},
{
  "id": "skybox",
  "name": "SKYBOX Media Player",
  "developer": "SOURCE NEXT GENERATION TECHNOLOGY",
  "tagline": "مشغّل VR متعدد المنصات",
  "description": "مشغّل VR لـ Meta Quest وVision Pro وPCVR، يدعم SMB وDLNA وصيغ AV1/MKV و2D/3D وVR180/360 وHDR.",
  "icon": "assets/icons/v-skybox.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest",
    "visionos"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع",
  "ratings": [],
  "features": [
    "Meta Quest / Vision Pro / PCVR",
    "SMB / DLNA / WebDAV",
    "AV1 / MKV / MP4",
    "2D / 3D / VR180 / 360",
    "HDR / Dolby Vision",
    "بث شاشة PC"
  ],
  "specs": {
    "minOS": "Meta Quest / visionOS 1.0+"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/skybox-vr-video-player/2063931653705427/",
    "appstore": "https://apps.apple.com/us/app/skybox-media-player/id6499200560"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 301
},
{
  "id": "moon-vr",
  "name": "Moon Player",
  "developer": "MOON XR",
  "tagline": "مشغّل VR وتجربة سينما",
  "description": "مشغّل VR لـ Meta Quest وVision Pro، يجمع SMB وDLNA وWebDAV مع تشغيل 2D/3D وVR180/360 حتى 12K وتحويل AI.",
  "icon": "assets/icons/v-moon-vr.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "metaquest",
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "Meta Quest / Vision Pro",
    "SMB / DLNA / WebDAV",
    "MoonLink",
    "2D / 3D / VR180 / 360",
    "حتى 12K",
    "تحويل AI إلى 3D"
  ],
  "specs": {
    "minOS": "Meta Quest / visionOS 26.0+"
  },
  "links": {
    "metaquest": "https://www.meta.com/experiences/moon-vr-video-player/4304774742883035/",
    "appstore": "https://apps.apple.com/us/app/moon-player-ai-enhanced-3d/id6475702609"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدام مصادرك القانونية.",
  "rank": 302
},
{
  "id": "pixelstream",
  "name": "PixelStream Player & IPTV",
  "developer": "Ian Magallan Bosch",
  "tagline": "IPTV ووسائط على Vision Pro",
  "description": "مشغّل IPTV ووسائط لـ visionOS، يدعم M3U وXtream وEPG والملفات المحلية MKV/MP4 ونوافذ متعددة.",
  "icon": "assets/icons/v-pixelstream.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "iptv",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "M3U / Xtream",
    "EPG",
    "ملفات MKV / MP4",
    "نوافذ متعددة"
  ],
  "specs": {
    "version": "1.22.0",
    "size": "122 MB",
    "minOS": "visionOS 1.1+",
    "age": "4+",
    "updated": "28 أكتوبر 2025"
  },
  "links": {
    "appstore": "https://apps.apple.com/gb/app/pixelstream-player-iptv/id6478835604"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 303
},
{
  "id": "cineultra",
  "name": "CineUltra: Immersive Cinema",
  "developer": "Zijie Zhang",
  "tagline": "سينما غامرة لـ Vision Pro",
  "description": "سينما غامرة لـ visionOS، تجمع Plex وEmby وSMB وWebDAV والسحابة، مع 3D Blu-ray وDolby Vision وتحويل AI إلى 3D.",
  "icon": "assets/icons/v-cineultra.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "Plex / Emby",
    "SMB / WebDAV",
    "3D Blu-ray",
    "Dolby Vision / HDR10",
    "تحويل AI إلى 3D"
  ],
  "specs": {
    "version": "1.6.12",
    "size": "404 MB",
    "minOS": "visionOS 2.0+",
    "age": "4+",
    "updated": "30 نوفمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/cineultra-immersive-cinema/id6478853637"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 304
},
{
  "id": "screenlit",
  "name": "Screenlit",
  "developer": "Jason Norris",
  "tagline": "مشغّل وسائط لـ Vision Pro",
  "description": "مشغّل وسائط لـ visionOS يدعم Plex وJellyfin وEmby والملفات المحلية و3D وVR180/360 وتحويل AI إلى 3D.",
  "icon": "assets/icons/v-screenlit.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "Plex / Jellyfin / Emby",
    "ملفات محلية",
    "2D / 3D",
    "VR180 / 360",
    "تحويل AI إلى 3D"
  ],
  "specs": {
    "version": "2.1.6",
    "size": "330 MB",
    "minOS": "visionOS 2.0+",
    "age": "4+",
    "updated": "13 سبتمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/screenlit/id6499478407"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 305
},
{
  "id": "reality-player",
  "name": "Reality Player",
  "developer": "Kenneth Kao",
  "tagline": "مشغّل وسائط مكاني",
  "description": "مشغّل وسائط لـ visionOS، يدعم SMB وDLNA وiCloud والبث HLS والملفات المحلية و2D/3D/VR180/360/Spatial حتى 8K.",
  "icon": "assets/icons/v-reality-player.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع $8.99",
  "ratings": [],
  "features": [
    "visionOS",
    "SMB / DLNA",
    "iCloud / HLS",
    "2D / 3D / VR",
    "Spatial",
    "حتى 8K"
  ],
  "specs": {
    "version": "2.8",
    "size": "11 MB",
    "minOS": "visionOS 1.1+",
    "age": "4+",
    "updated": "22 أكتوبر 2025"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/reality-player/id6449855042"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 306
},
{
  "id": "vision-player",
  "name": "Vision Player: play any stream",
  "developer": "Nguyen Quang Chien",
  "tagline": "بث أي مصدر على Vision Pro",
  "description": "مشغّل بث لـ visionOS، يدعم NAS/SMB وRTMP وRTSP وHLS وDASH وصيغ MKV/MP4/AVI/TS وفك ترميز H.264/HEVC.",
  "icon": "assets/icons/v-vision-player.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "NAS / SMB",
    "RTMP / RTSP / HLS / DASH",
    "MKV / MP4 / AVI / TS",
    "H.264 / HEVC",
    "HDR"
  ],
  "specs": {
    "version": "1.0.5",
    "size": "27 MB",
    "minOS": "visionOS 1.0+",
    "age": "17+",
    "updated": "24 مايو 2024"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/vision-player-play-any-stream/id6478643221"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 307
},
{
  "id": "vision-player-pro",
  "name": "Vision Player Pro",
  "developer": "Ahmed DALHI",
  "tagline": "مشغّل 3D و8K",
  "description": "مشغّل مزدوج المحرك لـ visionOS، يدعم MKV وMP4 وHLS وAV1 وVP9 وMPEG-2 و3D وVR و8K.",
  "icon": "assets/icons/v-vision-player-pro.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "MKV / MP4 / HLS",
    "AV1 / VP9 / MPEG-2",
    "3D / VR",
    "8K"
  ],
  "specs": {
    "version": "26.1.17",
    "size": "356 MB",
    "minOS": "visionOS 26.0+",
    "age": "4+",
    "updated": "24 نوفمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/ae/app/vision-player-pro-3d-vr-8k/id6788151396?l=ar"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 308
},
{
  "id": "holo-3d-player",
  "name": "Holo 3D Player",
  "developer": "Gary Wu",
  "tagline": "مشغّل 3D وVR",
  "description": "مشغّل فيديو لـ visionOS، يدعم 2D و3D SBS/OU وVR180/360 والإسقاط متساوي المستطيلات والملفات المحلية والمتصفح.",
  "icon": "assets/icons/v-holo-3d-player.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "2D / 3D SBS / OU",
    "VR180 / VR360",
    "Fisheye",
    "ملفات محلية",
    "متصفح"
  ],
  "specs": {
    "version": "1.0",
    "size": "9 MB",
    "minOS": "visionOS 26.0+",
    "age": "17+",
    "updated": "12 يناير 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/holo-3d-player/id6755970315"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 309
},
{
  "id": "openimmersive",
  "name": "OpenImmersive",
  "developer": "Acute Immersive LLC",
  "tagline": "مشغّل وسائط مفتوح المصدر",
  "description": "مشغّل وسائط مفتوح المصدر لـ visionOS، يدعم MV-HEVC وAIVU وSBS/OU و180/360/Spatial وHLS والملفات المحلية.",
  "icon": "assets/icons/v-openimmersive.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "MV-HEVC / AIVU",
    "SBS / OU",
    "180 / 360 / Spatial",
    "HLS",
    "ملفات محلية"
  ],
  "specs": {
    "version": "1.6.3",
    "size": "7 MB",
    "minOS": "visionOS 26.0+",
    "age": "4+",
    "updated": "5 أكتوبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/openimmersive/id6737087083",
    "github": "https://github.com/acuteimmersive/openimmersive"
  },
  "note": "مشروع مفتوح المصدر.",
  "rank": 310
},
{
  "id": "suite-browser",
  "name": "Suite Browser",
  "developer": "Steven Kleinveld",
  "tagline": "Jellyfin وبث على Vision Pro",
  "description": "عميل Jellyfin ومتصفح بث لـ visionOS، يجمع Netflix وPrime Video مع تحويل AI إلى 3D واختيار مقاعد السينما.",
  "icon": "assets/icons/v-suite-browser.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "library",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "Jellyfin",
    "Netflix / Prime Video",
    "تحويل AI إلى 3D",
    "مقاعد سينما"
  ],
  "specs": {
    "version": "11.0",
    "size": "520 MB",
    "minOS": "visionOS 26.0+",
    "age": "17+",
    "updated": "3 ديسمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/suite-browser/id6759840843"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 311
},
{
  "id": "theater-cinema",
  "name": "Theater: Cinema & Events",
  "developer": "Sandwich Vision",
  "tagline": "سينما وأحداث غامرة",
  "description": "سينما وأحداث لـ visionOS، مع بيئات سينما غامرة وYouTube وفيديو Apple الغامر وSharePlay والبث المباشر.",
  "icon": "assets/icons/v-theater-cinema.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "بيئات سينما",
    "YouTube",
    "Apple Immersive Video",
    "SharePlay",
    "بث مباشر"
  ],
  "specs": {
    "version": "4.4.3",
    "size": "1.1 GB",
    "minOS": "visionOS 2.0+",
    "age": "17+",
    "updated": "24 نوفمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/gb/app/theater-cinema-events/id6502666560"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 312
},
{
  "id": "supercut",
  "name": "Supercut – Streaming Hub",
  "developer": "Christian Privitelli",
  "tagline": "مركز بث لـ Vision Pro",
  "description": "مركز بث لـ visionOS مع مشغّل مخصص لـ Netflix وPrime Video وبيئة سينما ودعم Dolby Atmos.",
  "icon": "assets/icons/v-supercut.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع",
  "ratings": [],
  "features": [
    "visionOS",
    "Netflix / Prime Video",
    "بيئة سينما",
    "Dolby Atmos"
  ],
  "specs": {
    "version": "1.2.10",
    "size": "9 MB",
    "minOS": "visionOS 1.0+",
    "age": "17+",
    "updated": "6 مايو 2025"
  },
  "links": {
    "appstore": "https://apps.apple.com/ae/app/supercut-streaming-hub/id6478435954"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 313
},
{
  "id": "ultra-stream",
  "name": "Ultra Stream+",
  "developer": "OwlSight Technology, LLC",
  "tagline": "سينما خاصة لـ Vision Pro",
  "description": "مركز سينما خاصة لـ visionOS يدعم Netflix وHBO Max وPrime Video وParamount+ وPeacock وDIRECTV.",
  "icon": "assets/icons/v-ultra-stream.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "freemium",
  "priceLabel": "مجاني + مشتريات",
  "ratings": [],
  "features": [
    "visionOS",
    "Netflix / HBO Max",
    "Prime Video / Paramount+",
    "Peacock / DIRECTV",
    "سينما خاصة"
  ],
  "specs": {
    "version": "1.2",
    "size": "2.0 GB",
    "minOS": "visionOS 26.0+",
    "age": "17+",
    "updated": "13 نوفمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/sg/app/ultra-stream/id6767636097"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 314
},
{
  "id": "television-future-tv",
  "name": "Television: The Future of TV",
  "developer": "Sandwich Vision",
  "tagline": "تلفاز ثلاثي الأبعاد",
  "description": "تجربة تلفاز لـ visionOS تعرض أجهزة TV ثلاثية الأبعاد داخل غرفتك لبث الفيديو والخدمات.",
  "icon": "assets/icons/v-television-future-tv.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع",
  "ratings": [],
  "features": [
    "visionOS",
    "أجهزة TV ثلاثية الأبعاد",
    "بث فيديو",
    "وضع مكاني"
  ],
  "specs": {
    "version": "1.9.1",
    "size": "452 MB",
    "minOS": "visionOS 2.0+",
    "age": "17+",
    "updated": "16 نوفمبر 2025"
  },
  "links": {
    "appstore": "https://apps.apple.com/ae/app/television-the-future-of-tv/id6475739340"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 315
},
{
  "id": "pikap",
  "name": "pikap: Vinyl Record Player",
  "developer": "BERK MERVAN ERENCI",
  "tagline": "فينيل مكاني مع Apple Music",
  "description": "مشغّل أسطوانات فينيل مكاني لـ visionOS، متكامل مع مكتبة Apple Music لتجربة استماع غامرة.",
  "icon": "assets/icons/v-pikap.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "paid",
  "priceLabel": "مدفوع $8.99",
  "ratings": [],
  "features": [
    "visionOS",
    "أسطوانة فينيل مكانية",
    "Apple Music",
    "تجربة استماع"
  ],
  "specs": {
    "version": "1.1",
    "size": "581 MB",
    "minOS": "visionOS 26.2+",
    "age": "4+",
    "updated": "10 نوفمبر 2026"
  },
  "links": {
    "appstore": "https://apps.apple.com/us/app/pikap-vinyl-record-player/id6792810459"
  },
  "note": "لا يوفّر التطبيق محتوى؛ استخدم مصادرك القانونية.",
  "rank": 316
},
{
  "id": "visionstream",
  "name": "VisionStream",
  "developer": "hsingh134",
  "tagline": "بث VR مفتوح المصدر",
  "description": "مشغّل بث مفتوح المصدر لـ visionOS، يدعم VR180/VR360 والفيديو المسطح وMP4 وHLS والتنزيل دون اتصال.",
  "icon": "assets/icons/g-visionstream.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "VR180 / VR360",
    "MP4 / HLS",
    "تنزيل دون اتصال",
    "مفتوح المصدر"
  ],
  "specs": {
    "minOS": "visionOS"
  },
  "links": {
    "github": "https://github.com/hsingh134/VisionStream"
  },
  "note": "مشروع مفتوح المصدر.",
  "rank": 317
},
{
  "id": "nutshellplayer",
  "name": "NutshellPlayer",
  "developer": "halftan",
  "tagline": "مشغّل VR180 مفتوح المصدر",
  "description": "مشغّل VR180 مفتوح المصدر لـ visionOS، مبني بـ Swift وMetal لتشغيل فيديو H.264/HEVC والصور.",
  "icon": "assets/icons/g-nutshellplayer.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "VR180",
    "H.264 / HEVC",
    "Swift / Metal",
    "مفتوح المصدر"
  ],
  "specs": {
    "minOS": "visionOS"
  },
  "links": {
    "github": "https://github.com/halftan/NutshellPlayer"
  },
  "note": "مشروع مفتوح المصدر.",
  "rank": 318
},
{
  "id": "spatialplayer",
  "name": "SpatialPlayer",
  "developer": "Mike Swanson",
  "tagline": "فيديو مكاني مفتوح المصدر",
  "description": "مشغّل فيديو مكاني مفتوح المصدر لـ visionOS، يدعم MV-HEVC والفيديو الغامر حتى 12K 360° وملفات iCloud.",
  "icon": "assets/icons/g-spatialplayer.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "general",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "MV-HEVC",
    "فيديو غامر",
    "حتى 12K 360°",
    "iCloud",
    "مفتوح المصدر"
  ],
  "specs": {
    "minOS": "visionOS"
  },
  "links": {
    "github": "https://github.com/mikeswanson/SpatialPlayer"
  },
  "note": "مشروع مفتوح المصدر.",
  "rank": 319
},
{
  "id": "eyezo-visionos",
  "name": "EyeZo-visionOS",
  "developer": "anders94",
  "tagline": "عميل بث مفتوح المصدر",
  "description": "عميل بث فيديو مفتوح المصدر لـ visionOS يتصل بخوادم EyeZo البعيدة لعرض الفيديو.",
  "icon": "assets/icons/g-eyezo-visionos.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "visionos"
  ],
  "category": "library",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "visionOS",
    "بث فيديو",
    "خوادم EyeZo",
    "مفتوح المصدر"
  ],
  "specs": {
    "minOS": "visionOS"
  },
  "links": {
    "github": "https://github.com/anders94/eyezo-visionos"
  },
  "note": "مشروع مفتوح المصدر.",
  "rank": 320
},
{
  "id": "valley",
  "name": "VALLEY",
  "developer": "VALLEY",
  "tagline": "مكتبتك الترفيهية على كل شاشة",
  "description": "تطبيق Valley لعرض الأفلام والمسلسلات مع تقييمات IMDb وTMDb وRotten Tomatoes وMetacritic، ومزامنة Trakt وMDBList، على Android وAndroid TV وiPhone وiPad وWindows وmacOS.",
  "icon": "assets/icons/valley.jpg",
  "accent": "#1D1C22",
  "platforms": [
    "iphone",
    "ipad",
    "android",
    "androidtv",
    "windows",
    "mac"
  ],
  "category": "library",
  "priceType": "free",
  "priceLabel": "مجاني",
  "ratings": [],
  "features": [
    "أفلام ومسلسلات",
    "تقييمات IMDb / TMDb",
    "Rotten Tomatoes / Metacritic",
    "Trakt / MDBList",
    "Android TV",
    "Windows / macOS",
    "AltStore"
  ],
  "specs": {
    "minOS": "Android · iOS · Windows · macOS"
  },
  "links": {
    "website": "https://valleyapp.site/",
    "github": "https://github.com/valleyapp/"
  },
  "note": "التطبيق مفتوح المصدر. نسخة iOS متاحة عبر AltStore.",
  "rank": 321
}
]
);

/* ==========================================================================
   إثراء الروابط: المواقع الرسمية ومشاريع GitHub للتطبيقات الحالية
   ========================================================================== */
(function enrichLinks() {
  const byId = (id) => PLAYERS.find((p) => p.id === id);
  const add = (id, links) => {
    const p = byId(id);
    if (!p) return;
    p.links = Object.assign({}, p.links || {}, links);
  };

  add("vlc", { website: "https://www.videolan.org/vlc/", github: "https://github.com/videolan/vlc" });
  add("jellyfin", { website: "https://jellyfin.org/", github: "https://github.com/jellyfin/jellyfin" });
  add("swiftfin", { github: "https://github.com/jellyfin/Swiftfin" });
  add("kodi", { website: "https://kodi.tv/", github: "https://github.com/xbmc/xbmc" });
  add("plex", { website: "https://www.plex.tv/" });
  add("emby", { website: "https://emby.media/" });
  add("infuse", { website: "https://firecore.com/infuse" });
  add("nplayer", { website: "https://nplayer.com/" });
  add("filebar", { website: "https://fileball.app" });
  add("hamhub", { website: "https://www.hamhub.app" });
  add("conflux", { website: "https://conflux.one" });
  add("eplayerx", { website: "https://www.eplayerx.com" });
  add("silo", { github: "https://github.com/Silo-Server" });
  add("themby", { github: "https://github.com/chicring/Themby" });
  add("sodalite", { website: "https://sodalite.superuser404.de/", github: "https://github.com/superuser404notfound/Sodalite" });
  add("plozz", { website: "https://plozz.app/", github: "https://github.com/brandomoore/Plozz" });
  add("next-player", { github: "https://github.com/anilbeesetti/nextplayer" });
  add("just-player", { github: "https://github.com/moneytoo/Player" });
  add("nova", { github: "https://github.com/nova-video-player/aos-AVP" });
  add("lumentv", { website: "https://lumen-tv.app" });
  add("ctvplus", { website: "https://ctvplus.app" });
  const syravo = byId("syravo");
  if (syravo) {
    add("syravo", { website: "https://syravo.app", googleplay: "https://play.google.com/store/apps/details?id=xyz.tschuegy.syravo" });
    if (!syravo.platforms.includes("android")) syravo.platforms.push("android");
    if (!syravo.platforms.includes("androidtv")) syravo.platforms.push("androidtv");
  }
})();

/* ==========================================================================
   الدفعة الخامسة — تطبيقات IPTV متعددة المنصات من قائمة awesome-iptv
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "b5-xplayer",
    "name": "XPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-xplayer.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/TNT-Likely/xplayer"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 148
  },
  {
    "id": "b5-legato",
    "name": "Legato",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، Linux، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-legato.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "linux",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://legato.tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 149
  },
  {
    "id": "b5-opus-iptv-player",
    "name": "Opus IPTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-opus-iptv-player.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://opusmediaplayer.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 151
  },
  {
    "id": "b5-moviepex",
    "name": "Moviepex",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، Linux، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-moviepex.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "linux",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://moviepex.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 152
  },
  {
    "id": "b5-iptv-smarters-pro",
    "name": "IPTV Smarters Pro",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-iptv-smarters-pro.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://getiptvsmarters.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 153
  },
  {
    "id": "b5-hotplayer",
    "name": "HotPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-hotplayer.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://hotplayer.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 154
  },
  {
    "id": "b5-tvlok",
    "name": "TVLok",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-tvlok.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://tvlok.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 155
  },
  {
    "id": "b5-streamly",
    "name": "Streamly",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-streamly.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv",
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://streamly-app.github.io/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 156
  },
  {
    "id": "b5-playova",
    "name": "Playova",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، Linux، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-playova.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "linux",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://playova.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 157
  },
  {
    "id": "b5-extreme-infinitv",
    "name": "Extreme InfiniTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-extreme-infinitv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv",
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/infinitel8p/Extreme-InfiniTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 158
  },
  {
    "id": "b5-termv",
    "name": "termv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-termv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Roshan-R/termv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 159
  },
  {
    "id": "b5-sbtltv",
    "name": "sbtlTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-sbtltv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/thesubtleties/sbtlTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 160
  },
  {
    "id": "b5-cli-tv",
    "name": "cli-tv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-cli-tv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/webwurst9000/cli-tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 161
  },
  {
    "id": "b5-wivo",
    "name": "Wivo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-wivo.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/app/apple-store/id6793856280?pt=118364008&ct=awesome-iptv&mt=8"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 162
  },
  {
    "id": "b5-vizi-player",
    "name": "Vizi Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-vizi-player.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://viziplayer.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 163
  },
  {
    "id": "b5-vespertv",
    "name": "VesperTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-vespertv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv",
      "windows",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/NoXqc/VesperTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 164
  },
  {
    "id": "b5-tvhplayer",
    "name": "TVHplayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-tvhplayer.jpg",
    "accent": "#22c55e",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/mfat/tvhplayer"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 165
  },
  {
    "id": "b5-superplayer",
    "name": "SuperPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-superplayer.jpg",
    "accent": "#a855f7",
    "platforms": [
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/app/apple-store/id6786057037"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 166
  },
  {
    "id": "b5-streamlucid",
    "name": "StreamLucid",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-streamlucid.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://streamlucid.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 167
  },
  {
    "id": "b5-shallowtv",
    "name": "ShallowTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-shallowtv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "mac",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://shallowtv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 168
  },
  {
    "id": "b5-qitv",
    "name": "QiTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-qitv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/ozankaraali/QiTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 169
  },
  {
    "id": "b5-qmplay2",
    "name": "QMPlay2",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-qmplay2.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/zaps166/QMPlay2"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 170
  },
  {
    "id": "b5-progtv",
    "name": "ProgTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، Windows، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-progtv.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv",
      "windows",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://www.progdvb.com/progtva.html"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 171
  },
  {
    "id": "b5-movena-iptv-player",
    "name": "Movena IPTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-movena-iptv-player.jpg",
    "accent": "#ef4444",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/movena-app/movena"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 172
  },
  {
    "id": "b5-modeltv",
    "name": "ModelTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-modeltv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://modeltv.app/en/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 173
  },
  {
    "id": "b5-megacubo",
    "name": "Megacubo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-megacubo.jpg",
    "accent": "#a855f7",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/EdenwareApps/Megacubo"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 174
  },
  {
    "id": "b5-iptvnator",
    "name": "IPTVnator",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-iptvnator.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/4gray/iptvnator"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 175
  },
  {
    "id": "b5-iptvx",
    "name": "IPTVX",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-iptvx.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://iptvx.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 176
  },
  {
    "id": "b5-herakleo",
    "name": "Herakleo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-herakleo.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/crstian19/herakleo"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 177
  },
  {
    "id": "b5-fred-tv",
    "name": "Fred TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-fred-tv.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Fredolx/open-tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 178
  },
  {
    "id": "b5-doubo",
    "name": "Doubo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-doubo.jpg",
    "accent": "#f97316",
    "platforms": [
      "windows",
      "mac",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://doubo.tv/en/iptv-player/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 179
  },
  {
    "id": "b5-community-iptv-player",
    "name": "Community IPTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-community-iptv-player.jpg",
    "accent": "#ef4444",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/orel56000/CommunityIPTVPlayer"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 180
  },
  {
    "id": "b5-better-iptv",
    "name": "Better-IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-better-iptv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/mewset/better-iptv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 181
  },
  {
    "id": "b5-authoiptv",
    "name": "AuthoIPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Mac، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-authoiptv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/glitport/AuthoIPTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 182
  },
  {
    "id": "b5-aina-iptv",
    "name": "Aina IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-aina-iptv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv",
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://ainaiptv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 183
  },
  {
    "id": "b5-ziptv",
    "name": "ZipTv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-ziptv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Android TV",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://www.ziptv.app/en/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 184
  },
  {
    "id": "b5-wizju",
    "name": "Wizju",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-wizju.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "mac",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://wizju.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 185
  },
  {
    "id": "b5-velko",
    "name": "Velko",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-velko.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://velko.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 186
  },
  {
    "id": "b5-tivepg",
    "name": "TivEPG",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-tivepg.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://tivepg.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 187
  },
  {
    "id": "b5-tilfaz",
    "name": "Tilfaz",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-tilfaz.jpg",
    "accent": "#ef4444",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://tilfaz.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 188
  },
  {
    "id": "b5-tv-set",
    "name": "TV Set",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-tv-set.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/de/app/tv-set/id1660197316"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 189
  },
  {
    "id": "b5-stream-recorder",
    "name": "Stream-Recorder",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-stream-recorder.jpg",
    "accent": "#a855f7",
    "platforms": [
      "windows",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/sc44/Stream-Recorder"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 190
  },
  {
    "id": "b5-popko-iptv",
    "name": "Popko IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-popko-iptv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://popkoiptv.com/en/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 191
  },
  {
    "id": "b5-lindenhaus-player",
    "name": "Lindenhaus Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-lindenhaus-player.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://lindenhaus-apps.github.io/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 192
  },
  {
    "id": "b5-iptv-player-live",
    "name": "IPTV Player Live",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-iptv-player-live.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://iptv-live.zanapps.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 193
  },
  {
    "id": "b5-iptv-controller-pro",
    "name": "IPTV Controller Pro",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Linux، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-iptv-controller-pro.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "windows",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Windows",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/tanmay1117/Iptv-on-mpv-"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 194
  },
  {
    "id": "b5-flex-iptv",
    "name": "Flex IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، Apple TV، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-flex-iptv.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad",
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/ae/app/flex-iptv/id1182930255?platform=iphone"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 195
  },
  {
    "id": "b5-another-iptv-player",
    "name": "Another IPTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-another-iptv-player.jpg",
    "accent": "#ef4444",
    "platforms": [
      "mac",
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "Mac",
      "iPhone"
    ],
    "specs": {},
    "links": {
      "website": "https://another-iptv-player.com/en/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 196
  },
  {
    "id": "b5-playr",
    "name": "playr",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream ودليل برامج وواجهة حديثة.",
    "icon": "assets/icons/b5-playr.jpg",
    "accent": "#22c55e",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "متعدد المنصات",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/us/app/playr-iptv-player/id6449495747"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 197
  }
]
);

/* ==========================================================================
   الدفعة السادسة — بقية تطبيقات awesome-iptv
   ========================================================================== */

PLAYERS.push(
...[
  {
    "id": "b6-zapitch",
    "name": "Zapitch",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-zapitch.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/asndiallo/zapitch"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 196
  },
  {
    "id": "b6-nexstream",
    "name": "Nexstream",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-nexstream.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://nexstream-iptv.web.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 197
  },
  {
    "id": "b6-electron-iptv",
    "name": "Electron IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-electron-iptv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://electron.nativia.co/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 198
  },
  {
    "id": "b6-zirotv",
    "name": "ZiroTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Mac، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-zirotv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "linux",
      "mac",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://zirotv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 199
  },
  {
    "id": "b6-broadcast-atlas-couch-potato-edition",
    "name": "Broadcast Atlas Couch Potato Edition",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-broadcast-atlas-couch-potato-edition.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://broadcastatlas.com/shield"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 200
  },
  {
    "id": "b6-recliner",
    "name": "Recliner",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-recliner.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://recliner.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 201
  },
  {
    "id": "b6-myteev",
    "name": "MyTeeV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-myteev.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://myteev.com/devices.html"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 202
  },
  {
    "id": "b6-gridline",
    "name": "Gridline",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-gridline.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://gridlinetv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 203
  },
  {
    "id": "b6-xuper-tv",
    "name": "Xuper TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-xuper-tv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://xupertvz.co/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 204
  },
  {
    "id": "b6-cyberstream",
    "name": "Cyberstream",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-cyberstream.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/pickywawa/cyberstream"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 205
  },
  {
    "id": "b6-daktv",
    "name": "DAKTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-daktv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://daktvapp.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 206
  },
  {
    "id": "b6-skmate-iptv",
    "name": "SkMate IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-skmate-iptv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/swensi17/skmate-iptv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 207
  },
  {
    "id": "b6-klipa",
    "name": "Klipa",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-klipa.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "linux",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://klipa.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 208
  },
  {
    "id": "b6-styleiptv",
    "name": "StyleIPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-styleiptv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://sustuso76.github.io/StyleIPTV/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 209
  },
  {
    "id": "b6-smurftv",
    "name": "SmurfTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-smurftv.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "mac",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://movies.smurfiez.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 210
  },
  {
    "id": "b6-tiviate",
    "name": "Tiviate",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tiviate.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Amitk2108/tiviate"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 211
  },
  {
    "id": "b6-easy-ip-tv",
    "name": "Easy IP TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-easy-ip-tv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "tizen",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://easy-ip.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 212
  },
  {
    "id": "b6-smart-iptv-player-pro-m3u-live",
    "name": "Smart IPTV Player Pro M3U Live",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-smart-iptv-player-pro-m3u-live.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://redstoneapps.site/about-smart-ip-tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 213
  },
  {
    "id": "b6-tvirl",
    "name": "TVirl",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tvirl.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=by.stari4ek.tvirl"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 214
  },
  {
    "id": "b6-kgtv-player",
    "name": "KgTv Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-kgtv-player.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://kgvplayer.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 215
  },
  {
    "id": "b6-gx-iptv-player-pro",
    "name": "GX IPTV Player Pro",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-gx-iptv-player-pro.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://tmnb.nl/gx-iptv-player/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 216
  },
  {
    "id": "b6-scorebox",
    "name": "ScoreBox",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Apple TV، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-scorebox.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "appletv",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Apple TV",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://scoreboxiptv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 217
  },
  {
    "id": "b6-vuleo",
    "name": "Vuleo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Mac، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-vuleo.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "linux",
      "mac",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://vuleo.tv/player.html"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 218
  },
  {
    "id": "b6-octosplayer",
    "name": "OctosPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-octosplayer.jpg",
    "accent": "#f97316",
    "platforms": [
      "tizen",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://octosplayer.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 219
  },
  {
    "id": "b6-m3u-iptv",
    "name": "M3U IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-m3u-iptv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "tizen",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://m3u-ip.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 220
  },
  {
    "id": "b6-nightmare-tv",
    "name": "Nightmare TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-nightmare-tv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "mac",
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://nightmaretv.net/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 221
  },
  {
    "id": "b6-musktv",
    "name": "MuskTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-musktv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://www.streamusk.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 222
  },
  {
    "id": "b6-tvio-player",
    "name": "TViO Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tvio-player.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://tvio.app"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 223
  },
  {
    "id": "b6-imd-tv",
    "name": "IMD TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-imd-tv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://majorleeevil.github.io/imd-tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 224
  },
  {
    "id": "b6-cocoflix",
    "name": "CoCoFlix",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-cocoflix.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://cocoflixz.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 225
  },
  {
    "id": "b6-ipflix-pro-player",
    "name": "IPFlix Pro Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-ipflix-pro-player.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://ipflixpro.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 226
  },
  {
    "id": "b6-itrend-player",
    "name": "iTrend Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-itrend-player.jpg",
    "accent": "#f97316",
    "platforms": [
      "mac",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://player.itrend24.de/en/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 227
  },
  {
    "id": "b6-smartone-iptv",
    "name": "SmartOne IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-smartone-iptv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "tizen",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://smartone-iptv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 228
  },
  {
    "id": "b6-arkhitv",
    "name": "ArkhiTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-arkhitv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://arkhi.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 229
  },
  {
    "id": "b6-nimbus",
    "name": "Nimbus",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-nimbus.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/lucasclgibson/nimbus"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 230
  },
  {
    "id": "b6-sloth-player",
    "name": "Sloth Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-sloth-player.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.slothplayer.app"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 231
  },
  {
    "id": "b6-newtv-player",
    "name": "NewTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-newtv-player.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows",
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://newtvplayer.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 232
  },
  {
    "id": "b6-dangoplayer",
    "name": "DangoPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-dangoplayer.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.brunochanrio.dangoplayeruni"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 233
  },
  {
    "id": "b6-forge-tv",
    "name": "Forge TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-forge-tv.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://forgetv.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 234
  },
  {
    "id": "b6-waveo",
    "name": "Waveo",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-waveo.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "website": "https://www.waveo.tv/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 235
  },
  {
    "id": "b6-owntv",
    "name": "OwnTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-owntv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/ahXN00/OwnTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 236
  },
  {
    "id": "b6-mama-tv",
    "name": "Mama Tv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-mama-tv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.dev.mama_tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 238
  },
  {
    "id": "b6-streamvault-iptv",
    "name": "StreamVault IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-streamvault-iptv.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Davidona/StreamVault-IPTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 239
  },
  {
    "id": "b6-smart-player",
    "name": "Smart Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-smart-player.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=com.mehmedmert.mediaplayer.mobile"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 240
  },
  {
    "id": "b6-firevision-iptv",
    "name": "FireVision IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Android TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-firevision-iptv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/akshaynikhare/FireVisionIPTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 241
  },
  {
    "id": "b6-world-media",
    "name": "World Media",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-world-media.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/aivrar/Open-Media-Explorer"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 242
  },
  {
    "id": "b6-tiviiptvplayer",
    "name": "TiviIPTVPlayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tiviiptvplayer.jpg",
    "accent": "#f97316",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/uponatime2019/TiviIPTVPlayer"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 243
  },
  {
    "id": "b6-phosphor",
    "name": "Phosphor",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-phosphor.jpg",
    "accent": "#ef4444",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/TPZZ759/phosphor"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 244
  },
  {
    "id": "b6-deck-tv",
    "name": "Deck TV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-deck-tv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/mwongr/deck-tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 245
  },
  {
    "id": "b6-ynotv",
    "name": "ynoTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-ynotv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/tbeezy/ynotv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 246
  },
  {
    "id": "b6-blazin-iptv-player",
    "name": "Blazin IPTV Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-blazin-iptv-player.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://windowsiptv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 247
  },
  {
    "id": "b6-supercambr",
    "name": "SupercamBR",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-supercambr.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://supercambr.com.br/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 248
  },
  {
    "id": "b6-dopeiptv",
    "name": "dopeIPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Mac، Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-dopeiptv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "linux",
      "mac",
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://dopeiptv.org/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 249
  },
  {
    "id": "b6-mr-streamer",
    "name": "Mr. Streamer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Mac، Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-mr-streamer.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "linux",
      "mac",
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://mrstreamer.app/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 250
  },
  {
    "id": "b6-onlinem3u",
    "name": "OnlineM3U",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، Mac، Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-onlinem3u.jpg",
    "accent": "#f97316",
    "platforms": [
      "linux",
      "mac",
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://onlinem3u.com"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 251
  },
  {
    "id": "b6-panavidia-pro",
    "name": "Panavidia Pro",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-panavidia-pro.jpg",
    "accent": "#ef4444",
    "platforms": [
      "mac",
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://panavidiatechlabsltd.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 252
  },
  {
    "id": "b6-lotus-engine",
    "name": "Lotus Engine",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-lotus-engine.jpg",
    "accent": "#22c55e",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/hieu-TQS/MediaLedInterface"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 253
  },
  {
    "id": "b6-andytv",
    "name": "AndyTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-andytv.jpg",
    "accent": "#a855f7",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/aherrick/AndyTV"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 254
  },
  {
    "id": "b6-mac-stalker-iptv-player-by-my-1",
    "name": "MAC & Stalker IPTV Player by MY-1",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-mac-stalker-iptv-player-by-my-1.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Cyogenus/IPTV-MAC-STALKER-PLAYER-BY-MY-1"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 255
  },
  {
    "id": "b6-xtream-iptv-player-by-my-1",
    "name": "Xtream IPTV Player by MY-1",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-xtream-iptv-player-by-my-1.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Cyogenus/XTREME-IPTV-PLAYER-by-MY-1"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 256
  },
  {
    "id": "b6-simpletv",
    "name": "SimpleTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Windows، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-simpletv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "windows"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "http://plst.rf.gd/?i=1"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 257
  },
  {
    "id": "b6-zoom-player",
    "name": "Zoom Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل وسائط متعدد المنصات",
    "description": "مشغّل وسائط يدعم Windows، مع دعم صيغ متعددة وترجمات.",
    "icon": "assets/icons/b6-zoom-player.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "windows"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "ترجمات",
      "Windows"
    ],
    "specs": {},
    "links": {
      "website": "https://www.inmatrix.com/zplayer/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص.",
    "rank": 258
  },
  {
    "id": "b6-mpc-hc",
    "name": "MPC-HC",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل وسائط متعدد المنصات",
    "description": "مشغّل وسائط يدعم Windows، مع دعم صيغ متعددة وترجمات.",
    "icon": "assets/icons/b6-mpc-hc.jpg",
    "accent": "#f97316",
    "platforms": [
      "windows"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "ترجمات",
      "Windows"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/clsid2/mpc-hc"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص.",
    "rank": 259
  },
  {
    "id": "b6-elmedia-video-player",
    "name": "Elmedia Video Player",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل وسائط متعدد المنصات",
    "description": "مشغّل وسائط يدعم Mac، مع دعم صيغ متعددة وترجمات.",
    "icon": "assets/icons/b6-elmedia-video-player.jpg",
    "accent": "#ef4444",
    "platforms": [
      "mac"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "ترجمات",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://www.elmedia-video-player.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص.",
    "rank": 260
  },
  {
    "id": "b6-aero-iptv",
    "name": "Aero IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-aero-iptv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "mac"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://aeroplay.tv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 261
  },
  {
    "id": "b6-tsvitch",
    "name": "TsVitch",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tsvitch.jpg",
    "accent": "#a855f7",
    "platforms": [
      "mac"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/giovannimirulla/TsVitch"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 262
  },
  {
    "id": "b6-iptvmac",
    "name": "IPTVMac",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Mac، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-iptvmac.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "mac"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Mac"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Goelir/IPTVMac"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 263
  },
  {
    "id": "b6-iina",
    "name": "IINA",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل وسائط متعدد المنصات",
    "description": "مشغّل وسائط يدعم Mac، مع دعم صيغ متعددة وترجمات.",
    "icon": "assets/icons/b6-iina.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "mac"
    ],
    "category": "general",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "مشغّل وسائط",
      "ترجمات",
      "Mac"
    ],
    "specs": {},
    "links": {
      "website": "https://iina.io/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص.",
    "rank": 264
  },
  {
    "id": "b6-yuki-iptv",
    "name": "yuki-iptv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-yuki-iptv.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/itachi-re/yuki-iptv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 265
  },
  {
    "id": "b6-bing-r",
    "name": "Bing-r",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-bing-r.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/vireshwali/Bing-r"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 266
  },
  {
    "id": "b6-pytermv",
    "name": "pytermv",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-pytermv.jpg",
    "accent": "#f97316",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/Ahmed-Zamouche/pytermv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 267
  },
  {
    "id": "b6-iptv-desktop",
    "name": "IPTV Desktop",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-iptv-desktop.jpg",
    "accent": "#ef4444",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/0x0is1/iptv-desktop"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 268
  },
  {
    "id": "b6-freetuxtv",
    "name": "FreetuxTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-freetuxtv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/freetuxtv/freetuxtv"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 269
  },
  {
    "id": "b6-hypnotix",
    "name": "Hypnotix",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Linux، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-hypnotix.jpg",
    "accent": "#a855f7",
    "platforms": [
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Linux"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/linuxmint/hypnotix"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 270
  },
  {
    "id": "b6-flayer",
    "name": "Flayer",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-flayer.jpg",
    "accent": "#06b6d4",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://www.flayer.tr/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 271
  },
  {
    "id": "b6-vela-xtream",
    "name": "Vela Xtream",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-vela-xtream.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/app/id6799030809"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 272
  },
  {
    "id": "b6-tvpods",
    "name": "TVPods",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tvpods.jpg",
    "accent": "#8b5cf6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "website": "https://tvpods.wwdc.work/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 273
  },
  {
    "id": "b6-pulsar-iptv",
    "name": "Pulsar IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-pulsar-iptv.jpg",
    "accent": "#14b8a6",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/es/app/pulsar-iptv/id6772932662"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 274
  },
  {
    "id": "b6-iptv-streams",
    "name": "IPTV Streams",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم iPhone، iPad، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-iptv-streams.jpg",
    "accent": "#f97316",
    "platforms": [
      "iphone",
      "ipad"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "iPhone",
      "iPad"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/de/app/iptv-streams/id6746856713"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 275
  },
  {
    "id": "b6-iplaytv",
    "name": "iPlayTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Apple TV، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-iplaytv.jpg",
    "accent": "#ef4444",
    "platforms": [
      "appletv"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Apple TV"
    ],
    "specs": {},
    "links": {
      "appstore": "https://apps.apple.com/us/app/iplaytv/id1072226801"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 276
  },
  {
    "id": "b6-ss-iptv",
    "name": "SS IPTV",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-ss-iptv.jpg",
    "accent": "#22c55e",
    "platforms": [
      "tizen"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS"
    ],
    "specs": {},
    "links": {
      "website": "https://ss-iptv.com/"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 277
  },
  {
    "id": "b6-tvapp",
    "name": "TVapp",
    "developer": "مطوّر مستقل",
    "tagline": "مشغّل IPTV متعدد المنصات",
    "description": "مشغّل IPTV يدعم Tizen OS، مع قوائم M3U وXtream وواجهة حديثة.",
    "icon": "assets/icons/b6-tvapp.jpg",
    "accent": "#a855f7",
    "platforms": [
      "tizen"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "EPG",
      "Tizen OS"
    ],
    "specs": {},
    "links": {
      "github": "https://github.com/KaashDev/TVapp"
    },
    "note": "راجع الموقع الرسمي للسعر والترخيص. لا يوفّر التطبيق محتوى.",
    "rank": 278
  },
  {
    "id": "hashtag-iptv",
    "name": "#IPTV",
    "developer": "Hashtag IPTV",
    "tagline": "مشغّل IPTV لسطح المكتب",
    "description": "مشغّل IPTV لـ Windows وmacOS وLinux، مع قوائم M3U وXtream وواجهة سطح مكتب.",
    "icon": "assets/icons/hashtag-iptv.jpg",
    "accent": "#0ea5e9",
    "platforms": [
      "windows",
      "mac",
      "linux"
    ],
    "category": "iptv",
    "priceType": "free",
    "priceLabel": "مجاني",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U / Xtream",
      "Windows / Mac",
      "Linux"
    ],
    "specs": {},
    "links": {
      "website": "https://www.hashtagiptv.com"
    },
    "note": "لا يوفّر التطبيق محتوى.",
    "rank": 279
  },
  {
    "id": "iptv-pro-android",
    "name": "IPTV Pro (Android TV)",
    "developer": "IPTV Remote",
    "tagline": "مشغّل M3U احترافي لـ Android TV",
    "description": "مشغّل IPTV لـ Android TV، مع دعم قوائم M3U والبث المباشر وواجهة مخصصة للتلفاز.",
    "icon": "assets/icons/iptv-pro-android.jpg",
    "accent": "#f97316",
    "platforms": [
      "androidtv"
    ],
    "category": "iptv",
    "priceType": "paid",
    "priceLabel": "مدفوع",
    "ratings": [],
    "features": [
      "IPTV",
      "M3U",
      "Android TV"
    ],
    "specs": {},
    "links": {
      "googleplay": "https://play.google.com/store/apps/details?id=ru.iptvremote.android.iptv.pro"
    },
    "note": "نسخة مدفوعة. لا يوفّر التطبيق محتوى.",
    "rank": 280
  }
]
);

/* ==========================================================================
   مطابقة دعم المنصات الإضافية للتطبيقات الموجودة من ملف awesome-iptv
   ========================================================================== */
(function enrichCsvPlatforms() {
  const byId = (id) => PLAYERS.find((p) => p.id === id);
  const addPlats = (id, plats) => {
    const p = byId(id);
    if (!p) return;
    plats.forEach((x) => { if (!p.platforms.includes(x)) p.platforms.push(x); });
  };
  const addLinks = (id, links) => {
    const p = byId(id);
    if (!p) return;
    p.links = Object.assign({}, p.links || {}, links);
  };

  addPlats("lume", ["androidtv", "mac"]);
  addLinks("lume", { website: "https://getlume.org/" });
  addPlats("vlc", ["mac", "windows", "linux"]);
  addPlats("kodi", ["windows", "mac", "linux"]);
  addPlats("jellyfin", ["windows", "mac", "linux", "tizen"]);
  addPlats("bigplay", ["androidtv"]);
  addLinks("bigplay", { website: "https://bigplayhd.com" });
  addPlats("tivimate", []);
  addLinks("tivimate", { website: "https://tivimate.com/" });
  addPlats("tuvora-media", ["androidtv", "windows", "mac", "linux"]);
  addLinks("tuvora-media", { website: "https://tuvora.co" });
  addLinks("uhf", { website: "https://getuhf.com/" });
})();
