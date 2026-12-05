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
  appletv:  { label: "Apple TV",   short: "Apple TV" }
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
      googleplay: "https://play.google.com/store/apps/details?id=org.videolan.vlc"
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
    links: { appstore: "https://apps.apple.com/app/id1659622164" },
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
      googleplay: "https://play.google.com/store/apps/details?id=org.jellyfin.mobile"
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
    links: { appstore: "https://apps.apple.com/app/id1604098728" },
    note: "يتطلب سيرفر Jellyfin خاصًا بك.",
    rank: 17
  },
  {
    id: "stremio",
    name: "Stremio",
    developer: "Stremio",
    tagline: "مركز بث وإضافات لـ Android TV",
    description: "تطبيق Stremio لـ Android وAndroid TV، يجمع مصادر البث والإضافات في واجهة واحدة مع مكتبة ومتابعة عبر الأجهزة.",
    icon: "assets/icons/stremio.png",
    accent: "#7c3aed",
    platforms: ["android", "androidtv"],
    category: "library",
    priceType: "free",
    priceLabel: "مجاني",
    ratings: [
      { store: "googleplay", score: 3.92, count: 80874 }
    ],
    features: ["إضافات", "مكتبة", "متابعة", "Android TV", "ترجمات"],
    specs: { age: "13+", updated: "24 نوفمبر 2026" },
    links: { googleplay: "https://play.google.com/store/apps/details?id=com.stremio.one" },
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

const GUIDE_UPDATED = "5 ديسمبر 2026";
