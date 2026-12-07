/* ==========================================================================
   مشغلات — منطق الموقع
   ========================================================================== */

"use strict";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const STORE_NAMES = {
  appstore: "App Store",
  googleplay: "Google Play",
  testflight: "TestFlight",
  metaquest: "Meta Horizon",
  website: "الموقع",
  github: "GitHub"
};
const STORE_ICONS = {
  appstore: "i-apple",
  googleplay: "i-googleplay",
  testflight: "i-testflight",
  metaquest: "i-quest",
  website: "i-external",
  github: "i-github"
};
const PLATFORM_ICONS = {
  iphone: "i-iphone",
  ipad: "i-ipad",
  android: "i-android",
  androidtv: "i-tv",
  appletv: "i-apple",
  metaquest: "i-quest",
  visionos: "i-vision",
  mac: "i-mac",
  windows: "i-windows",
  linux: "i-linux",
  tizen: "i-tv"
};
const PLATFORM_CLASSES = {
  iphone: "apple",
  ipad: "apple",
  android: "android",
  androidtv: "tv",
  appletv: "apple",
  metaquest: "quest",
  visionos: "vision",
  mac: "apple",
  windows: "windows",
  linux: "linux",
  tizen: "tizen"
};

const AR_MONTHS = {
  "يناير": 0, "فبراير": 1, "مارس": 2, "أبريل": 3, "مايو": 4, "يونيو": 5,
  "يوليو": 6, "أغسطس": 7, "سبتمبر": 8, "أكتوبر": 9, "نوفمبر": 10, "ديسمبر": 11
};

const PAGE_SIZE = 50;
const state = {
  platform: "all",
  category: "all",
  price: "all",
  source: "all",
  q: "",
  sort: "featured",
  shown: PAGE_SIZE
};

const els = {
  grid: $("#playersGrid"),
  empty: $("#emptyState"),
  resultsTitle: $("#resultsTitle"),
  resultsSub: $("#resultsSub"),
  clearFilters: $("#clearFilters"),
  loadMoreWrap: $("#loadMoreWrap"),
  loadMoreBtn: $("#loadMoreBtn"),
  loadMoreCount: $("#loadMoreCount"),
  loadMoreHint: $("#loadMoreHint"),
  search: $("#searchInput"),
  searchShell: $("#searchShell"),
  searchGlow: $("#searchGlow"),
  searchCanvas: $("#searchDissolve"),
  searchPlaceholder: $("#searchPlaceholder"),
  searchLiveCount: $("#searchLiveCount"),
  clearSearch: $("#clearSearch"),
  sort: $("#sortSelect"),
  modal: $("#modal"),
  modalContent: $("#modalContent"),
  toast: $("#toast"),
  header: $("#siteHeader"),
  themeToggle: $("#themeToggle"),
  scrollJump: $("#scrollJump"),
  scrollJumpIcon: $("#scrollJumpIcon")
};

let gridTimer = null;
let searchTimer = null;
let lastFocused = null;
let toastTimer = null;
let audioCtx = null;
let activeCardGlow = null;
let searchRafId = 0;
let searchParticles = [];
let searchLoadingTimer = null;
let searchGlowState = null;

/* ---------- أدوات ---------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactNumber(n) {
  try {
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
  } catch (e) {
    return String(n);
  }
}

function playersPhrase(n, kind = "available") {
  const adjective = kind === "match"
    ? { one: "مطابق", two: "مطابقان", few: "مطابقة", many: "مطابقًا" }
    : { one: "متاح", two: "متاحان", few: "متاحة", many: "متاحًا" };

  if (n === 0) return "لا توجد مشغلات مطابقة";
  if (n === 1) return `مشغل واحد ${adjective.one}`;
  if (n === 2) return `مشغلان ${adjective.two}`;
  if (n <= 10) return `${n} مشغلات ${adjective.few}`;
  return `${n} مشغلًا ${adjective.many}`;
}

function pluralPlatforms(n) {
  if (n === 1) return "منصة واحدة";
  if (n === 2) return "منصتين";
  if (n <= 10) return `${n} منصات`;
  return `${n} منصة`;
}

function icon(id, cls = "") {
  return `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
}

function updatedTime(player) {
  const raw = player.specs && player.specs.updated;
  if (!raw) return 0;
  const match = String(raw).match(/(\d+)\s+(\S+)\s+(\d{4})/);
  if (!match) return 0;
  return Date.UTC(Number(match[3]), AR_MONTHS[match[2]] ?? 0, Number(match[1]));
}

function primaryRating(player) {
  if (!player.ratings || !player.ratings.length) return null;
  return player.ratings.find((r) => r.store === "appstore") || player.ratings[0];
}

function maxRating(player) {
  if (!player.ratings || !player.ratings.length) return 0;
  return Math.max(...player.ratings.map((r) => Number(r.score) || 0));
}

function searchHaystack(player) {
  const parts = [
    player.name,
    player.developer,
    player.tagline,
    player.description,
    player.features.join(" "),
    CATEGORIES[player.category],
    player.priceLabel,
    player.platforms.map((k) => PLATFORMS[k].label).join(" ")
  ];

  if (player.platforms.some((k) => k === "iphone" || k === "ipad")) {
    parts.push("ios apple ايفون ايباد ابل");
  }
  if (player.platforms.some((k) => k === "android" || k === "androidtv")) {
    parts.push("اندرويد اندرويد");
  }
  if (player.platforms.some((k) => k === "androidtv" || k === "appletv")) {
    parts.push("تلفزيون تي في tv");
  }
  if (player.platforms.includes("appletv")) {
    parts.push("ابل تيفي apple tv");
  }
  if (player.links && player.links.testflight) {
    parts.push("testflight تجريبي beta");
  }
  if (player.links && (player.links.website || player.links.github)) {
    parts.push("website github موقع مفتوح المصدر");
  }
  if (player.platforms.includes("metaquest")) {
    parts.push("meta quest vr نظارة واقع افتراضي");
  }
  if (player.platforms.includes("visionos")) {
    parts.push("visionos vision pro ابل فيجن");
  }

  return normalize(parts.join(" "));
}

/* ---------- الفلترة والترتيب ---------- */

function getVisiblePlayers() {
  const query = normalize(state.q);
  const tokens = query ? query.split(" ").filter(Boolean) : [];

  const list = PLAYERS.filter((player) => {
    if (state.platform !== "all" && !player.platforms.includes(state.platform)) return false;
    if (state.category !== "all" && player.category !== state.category) return false;
    if (state.price !== "all" && player.priceType !== state.price) return false;
    if (state.source !== "all" && !(player.links && player.links[state.source])) return false;

    if (tokens.length) {
      const haystack = searchHaystack(player);
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }

    return true;
  });

  const comparators = {
    featured: (a, b) => a.rank - b.rank,
    rating: (a, b) => maxRating(b) - maxRating(a) || a.rank - b.rank,
    name: (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
    newest: (a, b) => updatedTime(b) - updatedTime(a) || a.rank - b.rank
  };

  return list.sort(comparators[state.sort] || comparators.featured);
}

/* ---------- بناء البطاقات ---------- */

function platformBadges(player) {
  const badges = player.platforms.map((key) => {
    const platform = PLATFORMS[key];
    const iconId = PLATFORM_ICONS[key];
    const cls = PLATFORM_CLASSES[key] || "";
    return `<span class="pbadge ${cls}" title="${platform.label}">${icon(iconId)}<span>${platform.label}</span></span>`;
  });
  if (player.links && player.links.testflight) {
    badges.push(`<span class="pbadge tf" title="نسخة تجريبية على TestFlight">${icon("i-testflight")}<span>TestFlight</span></span>`);
  }
  return badges.join("");
}

function featureTags(player) {
  const shown = player.features.slice(0, 3);
  const remaining = player.features.length - shown.length;
  const tags = shown.map((feature) => `<span class="feature-tag" title="${escapeHTML(feature)}">${escapeHTML(feature)}</span>`);
  if (remaining > 0) {
    tags.push(`<span class="feature-more" title="${escapeHTML(player.features.join("، "))}">+${remaining}</span>`);
  }
  return tags.join("");
}

function storeButton(player, store, compact = true) {
  const url = player.links && player.links[store];
  if (!url) return "";
  const label = STORE_NAMES[store];
  const iconId = STORE_ICONS[store];
  const aria = store === "website"
    ? `زيارة موقع ${escapeHTML(player.name)}`
    : store === "github"
      ? `فتح GitHub ${escapeHTML(player.name)}`
      : `تحميل ${escapeHTML(player.name)} من ${label}`;
  if (compact) {
    return `<a class="store-btn ${store}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${aria}" title="${label}">${icon(iconId)}<span>${label}</span></a>`;
  }
  return `<a class="store-big ${store}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${aria}">
    ${icon(iconId)}
    <span><b>${label}</b></span>
  </a>`;
}

function cardStores(player) {
  const stores = [];
  if (player.links.appstore) stores.push("appstore");
  if (player.links.googleplay) stores.push("googleplay");
  if (player.links.metaquest) stores.push("metaquest");
  if (player.links.testflight) stores.push("testflight");
  if (player.links.website) stores.push("website");
  if (player.links.github) stores.push("github");
  // في البطاقة نعرض متجرين كحد أقصى، مع إعطاء الأولوية للمتاجر الرسمية.
  if (stores.length > 2) {
    const withoutBeta = stores.filter((s) => s !== "testflight");
    return (withoutBeta.length >= 2 ? withoutBeta : stores).slice(0, 2);
  }
  return stores;
}

function ratingMarkup(player) {
  const rating = primaryRating(player);
  if (!rating) {
    return `<span class="rating rating-none"><small>بدون تقييم</small></span>`;
  }
  return `<span class="rating" title="التقييم من ${STORE_NAMES[rating.store]} — ${compactNumber(rating.count)} تقييم">
    ${icon("i-star")}<b>${Number(rating.score).toFixed(1)}</b><small>${STORE_NAMES[rating.store]}</small>
  </span>`;
}

function createCard(player, index) {
  const article = document.createElement("article");
  article.className = "card";
  article.dataset.id = player.id;
  article.style.setProperty("--accent", player.accent || "#0f766e");
  article.style.setProperty("--i", String(Math.min(index, 10)));

  article.innerHTML = `
    <div class="card-head">
      <div class="card-icon">
        <img src="${player.icon}" alt="" width="60" height="60" loading="lazy" decoding="async">
      </div>
      <div class="card-title">
        <h3><button class="card-title-btn" type="button" data-open-details="${player.id}" aria-label="عرض تفاصيل ${escapeHTML(player.name)}">${escapeHTML(player.name)}</button></h3>
        <p>${escapeHTML(player.developer)}</p>
      </div>
      <span class="price-pill price-${player.priceType}">${escapeHTML(player.priceLabel)}</span>
    </div>
    <p class="card-tagline">${escapeHTML(player.tagline)}</p>
    <div class="platform-badges">${platformBadges(player)}</div>
    <div class="feature-list">${featureTags(player)}</div>
    <div class="card-foot">
      ${ratingMarkup(player)}
      <div class="store-links">
        ${cardStores(player).map((store) => storeButton(player, store, true)).join("")}
      </div>
    </div>
  `;

  setupCardGlow(article);
  return article;
}

/* ---------- تحديث النتائج ---------- */

function setupCardGlow(card) {
  let canvas = null;
  let ctx = null;
  let rafId = 0;
  let active = false;
  let W = 0;
  let H = 92;
  let pointerX = 0.5;
  const blobs = [
    { rgb: [139, 92, 246], base: 0.20, radius: 105, freq: 0.78, phase: 0.2 },
    { rgb: [96, 165, 250], base: 0.48, radius: 120, freq: 0.62, phase: 1.8 },
    { rgb: [244, 114, 182], base: 0.78, radius: 95, freq: 0.86, phase: 3.4 }
  ];

  function resize() {
    if (!canvas || !ctx) return;
    const rect = card.getBoundingClientRect();
    W = Math.max(220, rect.width);
    H = Math.max(72, canvas.getBoundingClientRect().height || 92);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "card-glow";
    canvas.setAttribute("aria-hidden", "true");
    card.prepend(canvas);
    ctx = canvas.getContext("2d");
    resize();
  }

  function draw(now, isStatic = false) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.globalCompositeOperation = isDark ? "screen" : "source-over";
    const t = now * 0.0042;
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const drift = Math.sin(t * b.freq + b.phase) * 0.14 + Math.cos(t * b.freq * 0.52 + b.phase) * 0.05;
      const pull = (pointerX - 0.5) * 0.18;
      const x = Math.max(-0.1, Math.min(1.1, b.base + drift + pull)) * W;
      const y = H + b.radius * 0.46;
      const alpha = (isDark ? 0.27 : 0.20) * (0.90 + (isStatic ? 0 : 0.10 * Math.sin(t * 0.8 + i)));
      const grad = ctx.createRadialGradient(x, y, 0, x, y, b.radius);
      grad.addColorStop(0, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${(alpha * 0.32).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, b.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function tick(now) {
    if (!active || !card.isConnected) {
      rafId = 0;
      if (!card.isConnected) glow.stop();
      return;
    }
    draw(now, false);
    rafId = requestAnimationFrame(tick);
  }

  const glow = {
    stop() {
      active = false;
      card.classList.remove("is-glowing");
      if (activeCardGlow === glow) activeCardGlow = null;
    }
  };

  function start() {
    if (activeCardGlow && activeCardGlow !== glow) activeCardGlow.stop();
    ensureCanvas();
    active = true;
    activeCardGlow = glow;
    card.classList.add("is-glowing");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(performance.now(), true);
      return;
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  card.addEventListener("pointerenter", start);
  card.addEventListener("pointerleave", glow.stop);
  card.addEventListener("focusin", start);
  card.addEventListener("focusout", (event) => {
    if (!card.contains(event.relatedTarget)) glow.stop();
  });
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  }, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(card);
}

function updateSearchBadge(count) {
  if (!els.searchLiveCount) return;
  const hasFilter = !!state.q || state.platform !== "all" || state.category !== "all" || state.price !== "all" || state.source !== "all";
  els.searchLiveCount.textContent = hasFilter ? `${count} نتيجة` : `${PLAYERS.length} مشغّل`;
}

function syncSearchUI() {
  const hasValue = !!els.search.value.length;
  if (els.clearSearch) {
    els.clearSearch.classList.toggle("is-visible", hasValue);
    els.clearSearch.tabIndex = hasValue ? 0 : -1;
  }
  if (els.searchPlaceholder) els.searchPlaceholder.classList.toggle("is-hidden", hasValue);
}

function triggerSearchLoading() {
  if (!els.searchShell) return;
  clearTimeout(searchLoadingTimer);
  if (els.search.value.trim().length > 0) {
    els.searchShell.classList.add("is-loading");
    startSearchGlow();
    searchLoadingTimer = setTimeout(() => {
      els.searchShell.classList.remove("is-loading");
      stopSearchGlow();
    }, 1100);
  } else {
    els.searchShell.classList.remove("is-loading");
    stopSearchGlow();
  }
}

function startSearchGlow() {
  if (searchGlowState) searchGlowState.start();
}

function stopSearchGlow() {
  if (searchGlowState) searchGlowState.stop();
}

function stopSearchParticles() {
  if (searchRafId) {
    cancelAnimationFrame(searchRafId);
    searchRafId = 0;
  }
  searchParticles = [];
  if (els.searchCanvas) {
    const ctx = els.searchCanvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, els.searchCanvas.width, els.searchCanvas.height);
  }
}

function spawnSearchDissolve(text) {
  stopSearchParticles();
  if (!text || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shell = els.searchShell;
  const input = els.search;
  const canvas = els.searchCanvas;
  if (!shell || !input || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const shellRect = shell.getBoundingClientRect();
  const inputRect = input.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.round(shellRect.width);
  const H = Math.round(shellRect.height);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const octx = off.getContext("2d", { willReadFrequently: true });
  const cs = getComputedStyle(input);
  octx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  octx.fillStyle = "#ffffff";
  octx.textBaseline = "middle";
  octx.direction = "rtl";
  octx.textAlign = "right";

  const textRightX = inputRect.right - shellRect.left;
  const textCenterY = (inputRect.top - shellRect.top) + inputRect.height * 0.5;
  octx.fillText(text, textRightX, textCenterY, inputRect.width);

  const imgData = octx.getImageData(0, 0, W, H).data;
  const rawPoints = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (imgData[(y * W + x) * 4 + 3] > 70) rawPoints.push({ x, y });
    }
  }

  const step = Math.max(1, Math.floor(rawPoints.length / 560));
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  for (let i = 0; i < rawPoints.length; i += step) {
    const pt = rawPoints[i];
    const delay = Math.random() * 60;
    const speedUp = 1.1 + Math.random() * 1.9;
    searchParticles.push({
      x: pt.x,
      y: pt.y,
      vx: (Math.random() - 0.32) * 1.4,
      vy: -speedUp,
      r: 1 + Math.random() * 1.6,
      delay,
      life: 0,
      maxLife: 640,
      turbPhase: Math.random() * Math.PI * 2,
      isDark
    });
  }

  shell.classList.remove("is-pulsing");
  void shell.offsetWidth;
  shell.classList.add("is-pulsing");

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(32, now - last);
    last = now;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (let i = 0; i < searchParticles.length; i++) {
      const p = searchParticles[i];
      if (p.delay > 0) {
        p.delay -= dt;
        alive++;
        ctx.fillStyle = p.isDark ? "rgba(236,236,244,0.85)" : "rgba(29,28,34,0.85)";
        ctx.fillRect(p.x, p.y, p.r, p.r);
        continue;
      }
      p.life += dt;
      if (p.life >= p.maxLife) continue;
      alive++;
      const t = p.life / p.maxLife;
      const turb = Math.sin(t * 9 + p.turbPhase) * 0.35;
      p.x += (p.vx + turb) * (dt / 16);
      p.y += p.vy * (dt / 16);
      p.vy *= 0.985;
      const alpha = Math.pow(1 - t, 1.4);
      const start = p.isDark ? 235 : 40;
      const r = Math.round(start + (139 - start) * Math.min(1, t * 1.8));
      const g = Math.round((p.isDark ? 235 : 38) + (110 - (p.isDark ? 235 : 38)) * Math.min(1, t * 1.8));
      const b = Math.round((p.isDark ? 245 : 55) + (255 - (p.isDark ? 245 : 55)) * Math.min(1, t * 1.8));
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 - t * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
    if (alive > 0) {
      searchRafId = requestAnimationFrame(tick);
    } else {
      stopSearchParticles();
    }
  }
  searchRafId = requestAnimationFrame(tick);
}

function clearSearch() {
  const snapshot = els.search.value;
  els.search.value = "";
  state.q = "";
  state.shown = PAGE_SIZE;
  syncSearchUI();
  if (els.searchShell) els.searchShell.classList.remove("is-loading");
  clearTimeout(searchLoadingTimer);
  stopSearchGlow();
  updateGrid();
  updateSearchBadge(getVisiblePlayers().length);
  spawnSearchDissolve(snapshot);
  els.search.focus();
}

function updateMeta(list) {
  const count = list.length;
  const shown = Math.min(state.shown, count);
  const platformCount = new Set(list.flatMap((player) => player.platforms)).size;
  const hasFilter = state.platform !== "all" || state.category !== "all" || state.price !== "all" || state.source !== "all" || !!state.q;

  let title = "كل المشغلات";
  if (state.q) {
    title = "نتائج البحث";
  } else if (state.platform !== "all") {
    title = `مشغلات ${PLATFORMS[state.platform].label}`;
  } else if (state.category !== "all") {
    title = CATEGORIES[state.category];
  } else if (state.price !== "all") {
    title = state.price === "free" ? "المشغلات المجانية" : state.price === "freemium" ? "مجاني + شراء داخلي" : "المشغلات المدفوعة";
  } else if (state.source !== "all") {
    title = state.source === "testflight"
      ? "مشغلات TestFlight"
      : state.source === "github"
        ? "مشغلات GitHub"
        : state.source === "appstore" ? "مشغلات App Store" : "مشغلات Google Play";
  }

  els.resultsTitle.textContent = title;
  if (!count) {
    els.resultsSub.textContent = "جرّب تغيير المنصة أو كلمة البحث";
  } else if (state.platform !== "all") {
    els.resultsSub.textContent = `${playersPhrase(count, "match")} على ${PLATFORMS[state.platform].label}`;
  } else if (hasFilter) {
    els.resultsSub.textContent = playersPhrase(count, "match");
  } else {
    els.resultsSub.textContent = `${playersPhrase(count, "available")} عبر ${pluralPlatforms(platformCount)}`;
  }
  if (els.clearFilters) els.clearFilters.hidden = !hasFilter;

  if (els.loadMoreWrap) {
    const hasMore = count > shown;
    els.loadMoreWrap.hidden = !hasMore;
    if (hasMore) {
      const remaining = count - shown;
      const next = Math.min(PAGE_SIZE, remaining);
      els.loadMoreCount.textContent = `${shown} / ${count}`;
      els.loadMoreHint.textContent = `تم عرض ${shown} من ${count} مشغلًا — المتبقي ${remaining}`;
      els.loadMoreBtn.setAttribute("aria-label", `عرض ${next} مشغلًا إضافيًا`);
    }
  }
  updateSearchBadge(count);
}

function applyGrid() {
  const all = getVisiblePlayers();
  const list = all.slice(0, state.shown);
  const visibleIds = new Set(list.map((player) => player.id));
  const existing = new Map($$(".card", els.grid).map((card) => [card.dataset.id, card]));

  // احتفظ بمواضع البطاقات الباقية قبل إزالة غير المطابقة
  const oldRects = new Map();
  existing.forEach((card, id) => {
    if (visibleIds.has(id)) oldRects.set(id, card.getBoundingClientRect());
  });

  // إزالة غير المطابقة
  existing.forEach((card, id) => {
    if (!visibleIds.has(id)) card.remove();
  });

  // إضافة البطاقات الجديدة وترتيب الكل
  const afterMap = new Map($$(".card", els.grid).map((card) => [card.dataset.id, card]));
  list.forEach((player, index) => {
    let card = afterMap.get(player.id);
    if (!card) {
      card = createCard(player, index);
      card.classList.add("is-entering");
    }
    card.classList.remove("is-leaving");
    els.grid.appendChild(card);
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    requestAnimationFrame(() => {
      list.forEach((player) => {
        const card = els.grid.querySelector(`[data-id="${CSS.escape(player.id)}"]`);
        const old = oldRects.get(player.id);
        if (!card || !old) return;
        const now = card.getBoundingClientRect();
        const dx = old.left - now.left;
        const dy = old.top - now.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          card.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }],
            { duration: 420, easing: "cubic-bezier(.22,.8,.24,1)" }
          );
        }
      });
    });
  }

  els.grid.hidden = list.length === 0;
  els.empty.hidden = list.length > 0;
  updateMeta(all);
}

function updateGrid({ animate = true } = {}) {
  clearTimeout(gridTimer);

  if (!animate) {
    applyGrid();
    return;
  }

  const all = getVisiblePlayers();
  const list = all.slice(0, state.shown);
  const visibleIds = new Set(list.map((player) => player.id));
  const current = $$(".card", els.grid);
  let hasLeaving = false;

  current.forEach((card) => {
    if (!visibleIds.has(card.dataset.id)) {
      card.classList.add("is-leaving");
      hasLeaving = true;
    }
  });

  if (hasLeaving) {
    gridTimer = setTimeout(applyGrid, 120);
  } else {
    applyGrid();
  }
}

function setActiveChip(group, value) {
  $$(`.chip[data-filter="${group}"]`).forEach((chip) => {
    const active = chip.dataset.value === value;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

/* ---------- المودال ---------- */

function detailHTML(player) {
  const platforms = Object.entries(PLATFORMS).map(([key, platform]) => {
    const supported = player.platforms.includes(key);
    return `<div class="platform-tile ${supported ? "is-supported" : ""}" title="${platform.label} ${supported ? "مدعوم" : "غير مدعوم"}">
      ${icon(PLATFORM_ICONS[key])}
      <span>${platform.label}</span>
    </div>`;
  }).join("");

  const features = player.features.map((feature) => `
    <span class="feature-check">${icon("i-check")}<span>${escapeHTML(feature)}</span></span>
  `).join("");

  const ratingChips = player.ratings.length
    ? player.ratings.map((rating) => `
        <span class="rating-chip" title="${compactNumber(rating.count)} تقييم على ${STORE_NAMES[rating.store]}">
          ${icon("i-star")} ${Number(rating.score).toFixed(1)} <small>${STORE_NAMES[rating.store]}</small>
        </span>
      `).join("")
    : `<span class="rating-chip">—</span>`;

  const specRows = [
    ["المطوّر", player.developer],
    ["الفئة", CATEGORIES[player.category]],
    ["السعر", player.priceLabel],
    ["العمر", player.specs.age || "—"],
    player.specs.version ? ["الإصدار", player.specs.version] : null,
    player.specs.size ? ["الحجم", player.specs.size] : null,
    player.specs.minOS ? ["الحد الأدنى", player.specs.minOS] : null,
    player.specs.updated ? ["آخر تحديث", player.specs.updated] : null
  ].filter(Boolean);

  const specs = specRows.map(([label, value]) => `
    <div class="spec-row"><span>${label}</span><span>${escapeHTML(value)}</span></div>
  `).join("");

  const downloads = [
    storeButton(player, "appstore", false),
    storeButton(player, "googleplay", false),
    storeButton(player, "metaquest", false),
    storeButton(player, "testflight", false),
    storeButton(player, "website", false),
    storeButton(player, "github", false)
  ].join("");
  const mainRating = primaryRating(player);

  return `
    <div class="detail" style="--accent:${player.accent || "#0f766e"}">
      <div class="detail-hero">
        <div class="detail-icon"><img src="${player.icon}" alt="" width="92" height="92" decoding="async"></div>
        <div class="detail-title">
          <h2 id="modalTitle">${escapeHTML(player.name)}</h2>
          <p>${escapeHTML(player.developer)}</p>
          <div class="detail-badges">
            <span class="detail-badge price-${player.priceType}">${escapeHTML(player.priceLabel)}</span>
            <span class="detail-badge">${CATEGORIES[player.category]}</span>
            ${mainRating
              ? `<span class="detail-badge">${icon("i-star")} ${Number(mainRating.score).toFixed(1)} ${STORE_NAMES[mainRating.store]}</span>`
              : player.links.testflight
                ? `<span class="detail-badge">${icon("i-testflight")} TestFlight</span>`
                : ""}
          </div>
        </div>
      </div>

      <p class="detail-tagline">${escapeHTML(player.tagline)}</p>
      <p class="detail-desc">${escapeHTML(player.description)}</p>

      <div class="detail-platforms" aria-label="المنصات المدعومة">${platforms}</div>

      <div class="detail-grid">
        <div class="detail-box">
          <h3>أبرز المميزات</h3>
          <div class="feature-checks">${features}</div>
        </div>
        <div class="detail-box">
          <h3>المواصفات</h3>
          <div class="spec-list">
            ${specs}
            <div class="spec-row">
              <span>التقييم</span>
              <span class="rating-lines">${ratingChips}</span>
            </div>
          </div>
        </div>
      </div>

      ${player.note ? `<div class="detail-note">${icon("i-shield")}<span>${escapeHTML(player.note)}</span></div>` : ""}

      <div class="detail-downloads">${downloads}</div>
      ${player.links.testflight ? `<div class="detail-tf-note">${icon("i-testflight")}<span>نسخة تجريبية عبر TestFlight — قد تتغير الميزات أو ينتهي الاختبار في أي وقت.</span></div>` : ""}
      <p class="detail-footer-note">روابط رسمية من المتاجر. قد تختلف الأسعار والتقييمات حسب الدولة.</p>
    </div>
  `;
}

function openModal(id, trigger) {
  const player = PLAYERS.find((item) => item.id === id);
  if (!player) return;

  lastFocused = trigger || document.activeElement;
  els.modalContent.innerHTML = detailHTML(player);
  els.modal.classList.add("is-open");
  els.modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  requestAnimationFrame(() => {
    const closeButton = $(".modal-close", els.modal);
    if (closeButton) closeButton.focus();
  });
}

function closeModal() {
  if (!els.modal.classList.contains("is-open")) return;
  els.modal.classList.remove("is-open");
  els.modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function trapFocus(event) {
  if (event.key !== "Tab" || !els.modal.classList.contains("is-open")) return;

  const focusable = $$("a[href], button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", els.modal)
    .filter((el) => el.offsetParent !== null);

  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ---------- توست ---------- */

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

/* ---------- التهيئة ---------- */

function populateStats() {
  const count = PLAYERS.length;
  $("#statPlayers").textContent = count;
  const platformTotal = Object.keys(PLATFORMS).length;
  const statPlatforms = $("#statPlatforms");
  if (statPlatforms) statPlatforms.textContent = platformTotal;
  $("#heroDate").textContent = GUIDE_UPDATED;
  $("#footerDate").textContent = GUIDE_UPDATED;
  if (els.searchPlaceholder) els.searchPlaceholder.textContent = `ابحث بين ${count}+ مشغّل ميديا...`;
  $("#resultsSub").textContent = `${playersPhrase(count, "available")} عبر ${pluralPlatforms(platformTotal)}`;

  $$("[data-count]").forEach((el) => {
    const key = el.dataset.count;
    el.textContent = key === "all"
      ? count
      : PLAYERS.filter((player) => player.platforms.includes(key)).length;
  });

  const sourceCounts = {
    all: count,
    appstore: PLAYERS.filter((player) => player.links && player.links.appstore).length,
    googleplay: PLAYERS.filter((player) => player.links && player.links.googleplay).length,
    metaquest: PLAYERS.filter((player) => player.links && player.links.metaquest).length,
    testflight: PLAYERS.filter((player) => player.links && player.links.testflight).length,
    github: PLAYERS.filter((player) => player.links && player.links.github).length
  };
  $$("[data-source-count]").forEach((el) => {
    el.textContent = sourceCounts[el.dataset.sourceCount] ?? 0;
  });
}

function initialRender() {
  const all = getVisiblePlayers();
  const list = all.slice(0, state.shown);
  list.forEach((player, index) => {
    const card = createCard(player, index);
    card.classList.add("is-entering");
    els.grid.appendChild(card);
  });
  updateMeta(all);
}

function loadMore() {
  const all = getVisiblePlayers();
  if (state.shown >= all.length) return;
  state.shown = Math.min(state.shown + PAGE_SIZE, all.length);
  updateGrid();
}

/* ---------- سحابة الهيرو ثلاثية الأبعاد ---------- */

function initOrbit() {
  const stage = $("#orbitStage");
  if (!stage) return;

  const hub = $(".orbit-hub", stage);
  const ORBIT_IDS = [
    "infuse", "vlc", "plex", "mx-player", "nplayer", "vidhub", "jellyfin",
    "tivimate", "senplayer", "filebar", "emby", "kodi", "just-player",
    "next-player", "nova", "outplayer", "swiftfin", "stremio", "kmplayer",
    "sparkle-tv"
  ];

  const players = ORBIT_IDS
    .map((id) => PLAYERS.find((player) => player.id === id))
    .filter(Boolean);

  if (!players.length) return;

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const nodes = [];
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reduceMotionQuery.matches;
  let autoRotate = !reducedMotion;
  let rotX = -0.16;
  let rotY = 0;
  let velX = 0;
  let velY = 0;
  let isDragging = false;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  let dragDistance = 0;
  let suppressClick = false;
  let isHovering = false;
  let entryStart = 0;
  let lastFrame = 0;
  let rafId = 0;
  let isVisible = true;
  const entryDuration = 900;

  players.forEach((player, index) => {
    const y = 1 - (index / (players.length - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const el = document.createElement("button");
    el.type = "button";
    el.className = "orbit-item";
    el.dataset.id = player.id;
    el.title = player.name;
    el.setAttribute("aria-label", `عرض تفاصيل ${player.name}`);
    el.style.setProperty("--accent", player.accent || "var(--brand)");
    el.innerHTML = `<img src="${escapeHTML(player.icon)}" alt="" width="120" height="120" loading="eager" decoding="sync" draggable="false">`;
    el.addEventListener("click", (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      openModal(player.id, el);
    });

    stage.appendChild(el);
    nodes.push({ el, x, y, z });
  });

  function getRadius() {
    return Math.min(stage.clientWidth, stage.clientHeight) * 0.36;
  }

  function startLoop() {
    if (rafId || !isVisible || document.hidden) return;
    lastFrame = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stopLoop() {
    if (!rafId) return;
    cancelAnimationFrame(rafId);
    rafId = 0;
    lastFrame = 0;
  }

  function frame(now) {
    rafId = 0;
    if (!lastFrame) lastFrame = now;
    const delta = Math.min(50, now - lastFrame) / 16.667;
    lastFrame = now;

    if (!entryStart) entryStart = now;
    const entryProgress = reducedMotion
      ? 1
      : Math.min(1, (now - entryStart) / entryDuration);
    const spread = 1 - Math.pow(1 - entryProgress, 3);

    if (!isDragging) {
      rotY += velY * delta;
      rotX += velX * delta;
      const friction = Math.pow(0.94, delta);
      velX *= friction;
      velY *= friction;

      if (autoRotate && !isHovering && Math.abs(velX) + Math.abs(velY) < 0.0035) {
        rotY += 0.0034 * delta;
        rotX += 0.00055 * delta;
      }
    }

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const radius = getRadius() * spread;
    const entranceScale = 0.34 + 0.66 * spread;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const x1 = node.x * cosY - node.z * sinY;
      const z1 = node.x * sinY + node.z * cosY;
      const y2 = node.y * cosX - z1 * sinX;
      const z2 = node.y * sinX + z1 * cosX;

      const depth = (z2 + 1) * 0.5;
      const scale = (0.58 + depth * 0.54) * entranceScale;
      const px = x1 * radius;
      const py = y2 * radius;
      const opacity = (0.35 + depth * 0.65) * spread;
      const blur = depth < 0.55 ? Math.pow((0.55 - depth) / 0.55, 1.25) * 5.5 : 0;

      node.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      node.el.style.opacity = opacity.toFixed(3);
      node.el.style.zIndex = String(Math.round(depth * 100));
      node.el.style.filter = blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : "none";
    }

    if (isVisible && !document.hidden) {
      rafId = requestAnimationFrame(frame);
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") {
      isHovering = stage.contains(event.target);
    }
  }, { passive: true });

  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isDragging = true;
    pointerId = event.pointerId;
    dragDistance = 0;
    suppressClick = false;
    lastX = event.clientX;
    lastY = event.clientY;
    velX = 0;
    velY = 0;
    stage.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (event) => {
    if (!isDragging || event.pointerId !== pointerId) return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    dragDistance += Math.hypot(dx, dy);
    lastX = event.clientX;
    lastY = event.clientY;

    const sensitivity = 0.0068;
    velY = dx * sensitivity;
    velX = -dy * sensitivity;
    rotY += velY;
    rotX += velX;
  }, { passive: true });

  function endDrag(event) {
    if (!isDragging || (pointerId !== null && event.pointerId !== pointerId)) return;

    isDragging = false;
    pointerId = null;
    stage.classList.remove("is-dragging");

    if (dragDistance > 6) {
      suppressClick = true;
      window.setTimeout(() => { suppressClick = false; }, 80);
    } else {
      suppressClick = false;
    }
  }

  window.addEventListener("pointerup", endDrag, { passive: true });
  window.addEventListener("pointercancel", endDrag, { passive: true });
  window.addEventListener("blur", () => {
    if (!isDragging) return;
    isDragging = false;
    pointerId = null;
    stage.classList.remove("is-dragging");
  });

  if (hub) {
    hub.addEventListener("click", (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    });
  }

  function handleReducedMotion(event) {
    reducedMotion = event.matches;
    autoRotate = !reducedMotion;
    if (reducedMotion) entryStart = 0;
  }

  if (typeof reduceMotionQuery.addEventListener === "function") {
    reduceMotionQuery.addEventListener("change", handleReducedMotion);
  } else if (typeof reduceMotionQuery.addListener === "function") {
    reduceMotionQuery.addListener(handleReducedMotion);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) startLoop();
      else stopLoop();
    }, { rootMargin: "100px" });
    observer.observe(stage);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else if (isVisible) startLoop();
  });

  startLoop();
}

/* ---------- بطاقات المميزات بالجسيمات ---------- */

function initParticleCards() {
  const cards = $$("[data-particle-card]");
  if (!cards.length) return;

  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reduceQuery.matches;

  cards.forEach((card) => {
    const mode = card.dataset.particleCard;
    const canvas = card.querySelector("canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 228;
    const H = 176;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const COUNT = 14;
    const K = 0.08;
    const DAMPING = 0.85;
    const ATTRACTION = 60;
    const mouse = { x: -999, y: -999, active: false };
    let visible = true;
    let rafId = 0;
    let lastShuffle = performance.now();

    function makeTargets() {
      const pts = [];
      if (mode === "grid") {
        const slots = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            slots.push({ x: 46 + c * 45, y: 34 + r * 36 });
          }
        }
        for (let i = slots.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [slots[i], slots[j]] = [slots[j], slots[i]];
        }
        for (let i = 0; i < COUNT; i++) pts.push(slots[i]);
      } else if (mode === "network") {
        for (let i = 0; i < COUNT; i++) {
          const angle = (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.6;
          const dist = 22 + Math.random() * 58;
          pts.push({
            x: W * 0.5 + Math.cos(angle) * dist * 1.25,
            y: H * 0.52 + Math.sin(angle) * dist * 0.85
          });
        }
      } else {
        for (let i = 0; i < COUNT; i++) {
          pts.push({
            x: 34 + Math.random() * (W - 68),
            y: 26 + Math.random() * (H - 52)
          });
        }
      }
      return pts;
    }

    const initial = makeTargets();
    const dots = initial.map((pt, i) => ({
      x: pt.x, y: pt.y, tx: pt.x, ty: pt.y, vx: 0, vy: 0,
      r: mode === "grid" ? 3.5 + (i % 4) * 1.3 : 3 + Math.random() * 5.2,
      isRing: mode === "network" && i % 3 === 0,
      phase: Math.random() * Math.PI * 2,
      bright: 0,
      baseAlpha: mode === "grid" ? 0.35 + (i % 3) * 0.28 : 0.55 + Math.random() * 0.4
    }));

    function shuffleTargets() {
      const next = makeTargets();
      dots.forEach((d, i) => {
        d.tx = next[i].x;
        d.ty = next[i].y;
      });
    }

    function updatePointer(event) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (event.clientX - rect.left) * (W / rect.width);
      mouse.y = (event.clientY - rect.top) * (H / rect.height);
      mouse.active = true;
    }

    card.addEventListener("pointermove", updatePointer, { passive: true });
    card.addEventListener("pointerenter", updatePointer, { passive: true });
    card.addEventListener("pointerleave", () => { mouse.active = false; });
    card.addEventListener("pointercancel", () => { mouse.active = false; });

    function drawFrame(now, isStatic = false) {
      ctx.clearRect(0, 0, W, H);
      const t = now * 0.001;

      if (!isStatic && now - lastShuffle > 2000) {
        shuffleTargets();
        lastShuffle = now;
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!isStatic) {
          let goalX = d.tx;
          let goalY = d.ty;
          let targetBright = 0;
          if (mouse.active) {
            const dx = mouse.x - d.x;
            const dy = mouse.y - d.y;
            const dist = Math.hypot(dx, dy);
            if (dist < ATTRACTION) {
              const pull = 1 - dist / ATTRACTION;
              goalX = d.x + dx * (0.45 * pull);
              goalY = d.y + dy * (0.45 * pull);
              targetBright = pull;
            }
          }
          d.vx = (d.vx + (goalX - d.x) * K) * DAMPING;
          d.vy = (d.vy + (goalY - d.y) * K) * DAMPING;
          d.x += d.vx;
          d.y += d.vy;
          d.bright += (targetBright - d.bright) * 0.16;
        }
      }

      if (mode === "network") {
        for (let i = 0; i < dots.length; i++) {
          for (let j = i + 1; j < dots.length; j++) {
            const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
            if (dist < 76) {
              const alpha = (1 - dist / 76) * (0.32 + (dots[i].bright + dots[j].bright) * 0.25);
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(dots[i].x, dots[i].y);
              ctx.lineTo(dots[j].x, dots[j].y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const twinkle = mode === "grid" && !isStatic ? 0.72 + 0.28 * Math.sin(t * 2.6 + d.phase) : 1;
        const alpha = Math.min(1, d.baseAlpha * twinkle + d.bright * 0.55);
        const radius = d.r * (1 + d.bright * 0.22);
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        if (mode === "grid") {
          ctx.fillStyle = i % 2 === 0
            ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
            : `rgba(176, 175, 206, ${alpha.toFixed(3)})`;
          ctx.fill();
        } else if (mode === "network") {
          if (d.isRing) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 2;
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.fill();
          }
        } else {
          ctx.fillStyle = `rgba(123, 120, 196, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    }

    function tick(now) {
      if (!visible || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(now, false);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (reducedMotion) {
        drawFrame(performance.now(), true);
        return;
      }
      if (!rafId && visible) rafId = requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }, { threshold: 0.05 });
    io.observe(card);

    reduceQuery.addEventListener("change", () => {
      reducedMotion = reduceQuery.matches;
      if (reducedMotion) drawFrame(performance.now(), true);
      else start();
    });

    start();
  });
}

/* ---------- توهج مربع البحث ---------- */

function initSearchGlow() {
  const canvas = els.searchGlow;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reduceQuery.matches;
  let W = 0;
  let H = 56;
  let rafId = 0;
  let active = false;

  // نفس لوحة ألوان توهج بطاقة الإضافة، لكن مراكزها أسفل الحقل
  const BLOBS = [
    { rgb: [139, 92, 246], baseX: 0.16, freq: 0.72, phase: 0.0, radius: 96 },
    { rgb: [96, 165, 250], baseX: 0.40, freq: 0.58, phase: 1.7, radius: 106 },
    { rgb: [45, 212, 191], baseX: 0.64, freq: 0.65, phase: 3.1, radius: 92 },
    { rgb: [244, 114, 182], baseX: 0.86, freq: 0.78, phase: 4.6, radius: 86 }
  ];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(240, rect.width);
    H = Math.max(44, rect.height || 56);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(now, isStatic = false) {
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.globalCompositeOperation = isDark ? "screen" : "source-over";
    const t = now * 0.0032;

    for (let i = 0; i < BLOBS.length; i++) {
      const b = BLOBS[i];
      const drift = Math.sin(t * b.freq + b.phase) * 0.10 + Math.cos(t * b.freq * 0.52 + b.phase) * 0.04;
      const cx = (b.baseX + drift) * W;
      const radius = b.radius * (0.96 + 0.08 * Math.sin(t * 0.7 + b.phase));
      const cy = H + radius * 0.37;
      const alpha = (isDark ? 0.44 : 0.30) * (0.88 + (isStatic ? 0 : 0.12 * Math.sin(t * 0.9 + b.phase)));
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${(alpha * 0.32).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function tick(now) {
    if (!active) {
      rafId = 0;
      return;
    }
    draw(now, false);
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    active = true;
    resize();
    canvas.style.opacity = "1";
    if (reducedMotion) {
      draw(performance.now(), true);
      return;
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function stop() {
    active = false;
    canvas.style.opacity = "0";
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize, { passive: true });
  resize();

  reduceQuery.addEventListener("change", () => {
    reducedMotion = reduceQuery.matches;
    if (!active) return;
    if (reducedMotion) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      draw(performance.now(), true);
      canvas.style.opacity = "1";
    } else {
      start();
    }
  });

  searchGlowState = { start, stop };
}

/* ---------- توهج بطاقة إضافة مشغل ---------- */

function initGlowCard() {
  const card = $("#glowCard");
  const canvas = $("#glowCanvas");
  const cta = $("#ctaBtn");
  if (!card || !canvas || !cta) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reduceQuery.matches;
  let W = 560;
  let H = 150;
  let visible = true;
  let rafId = 0;

  const BLOBS = [
    { rgb: [139, 92, 246], baseX: 0.20, freq: 0.72, phase: 0.0, radius: 130 },
    { rgb: [96, 165, 250], baseX: 0.44, freq: 0.58, phase: 1.7, radius: 140 },
    { rgb: [45, 212, 191], baseX: 0.66, freq: 0.65, phase: 3.1, radius: 125 },
    { rgb: [244, 114, 182], baseX: 0.84, freq: 0.78, phase: 4.6, radius: 120 }
  ];
  const energy = { val: 0.28, vel: 0, target: 0.28 };
  const pointer = { nx: 0.5, active: false, smoothX: 0.5 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(220, rect.width);
    H = Math.max(120, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize, { passive: true });
  resize();

  function onMove(event) {
    const rect = card.getBoundingClientRect();
    pointer.nx = Math.max(0.05, Math.min(0.95, (event.clientX - rect.left) / rect.width));
    pointer.active = true;
    energy.target = 0.85;
  }

  card.addEventListener("pointerenter", onMove, { passive: true });
  card.addEventListener("pointermove", onMove, { passive: true });
  card.addEventListener("pointerleave", () => {
    pointer.active = false;
    energy.target = 0.28;
  });
  cta.addEventListener("pointerenter", () => { energy.target = 1.15; });
  cta.addEventListener("pointerleave", () => { energy.target = pointer.active ? 0.85 : 0.28; });

  function tick(now) {
    if (!visible || reducedMotion) {
      rafId = 0;
      return;
    }
    const t = now * 0.0032;
    const breath = 0.08 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 3.7);
    const goal = energy.target + breath;
    energy.vel = (energy.vel + (goal - energy.val) * 0.07) * 0.82;
    energy.val = Math.max(0.12, energy.val + energy.vel);

    const targetX = pointer.active ? pointer.nx : 0.5;
    pointer.smoothX += (targetX - pointer.smoothX) * 0.06;
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.globalCompositeOperation = isDark ? "screen" : "source-over";

    for (let i = 0; i < BLOBS.length; i++) {
      const b = BLOBS[i];
      const drift = Math.sin(t * b.freq + b.phase) * 0.11 + Math.cos(t * b.freq * 0.5 + b.phase) * 0.05;
      const pull = pointer.active ? (pointer.smoothX - b.baseX) * 0.24 : 0;
      const cx = (b.baseX + drift + pull) * W;
      const radius = b.radius * (0.72 + energy.val * 0.42);
      const cy = H + radius * (0.48 - energy.val * 0.24);
      const alpha = (isDark ? 0.34 : 0.22) * (0.65 + energy.val * 0.55);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${(alpha * 0.35).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!reducedMotion && visible && !rafId) rafId = requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }, { threshold: 0.05 }).observe(card);
  }
  reduceQuery.addEventListener("change", start);
  start();
}

function resetFilters() {
  state.platform = "all";
  state.category = "all";
  state.price = "all";
  state.source = "all";
  state.q = "";
  state.sort = "featured";
  state.shown = PAGE_SIZE;

  els.search.value = "";
  syncSearchUI();
  if (els.searchShell) els.searchShell.classList.remove("is-loading");
  clearTimeout(searchLoadingTimer);
  stopSearchGlow();
  stopSearchParticles();
  els.sort.value = "featured";

  setActiveChip("platform", "all");
  setActiveChip("category", "all");
  setActiveChip("price", "all");
  setActiveChip("source", "all");
  updateGrid();
}

function isAtPageBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
}

function updateScrollJump() {
  if (!els.scrollJump) return;
  const atBottom = isAtPageBottom();
  const label = atBottom ? "الانتقال إلى أعلى الصفحة" : "الانتقال إلى آخر الصفحة";
  els.scrollJump.setAttribute("aria-label", label);
  els.scrollJump.title = atBottom ? "أعلى الصفحة" : "آخر الصفحة";
  if (els.scrollJumpIcon) {
    els.scrollJumpIcon.setAttribute("href", atBottom ? "#i-chevron-up" : "#i-chevron-down");
  }
}

function bindEvents() {
  $$(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.classList.contains("is-active") ? "true" : "false");
    chip.addEventListener("click", () => {
      const group = chip.dataset.filter;
      state[group] = chip.dataset.value;
      state.shown = PAGE_SIZE;
      setActiveChip(group, chip.dataset.value);
      updateGrid();
    });
  });

  els.search.addEventListener("input", () => {
    state.q = els.search.value.trim();
    syncSearchUI();
    updateSearchBadge(getVisiblePlayers().length);
    stopSearchParticles();
    triggerSearchLoading();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.shown = PAGE_SIZE;
      updateGrid();
    }, 180);
  });

  els.search.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.search.value) {
      clearSearch();
    }
  });

  els.clearSearch.addEventListener("click", clearSearch);

  els.sort.addEventListener("change", () => {
    state.sort = els.sort.value;
    state.shown = PAGE_SIZE;
    updateGrid();
  });

  $("#resetFilters").addEventListener("click", resetFilters);
  if (els.clearFilters) els.clearFilters.addEventListener("click", resetFilters);
  if (els.loadMoreBtn) els.loadMoreBtn.addEventListener("click", loadMore);

  els.grid.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    const card = event.target.closest(".card");
    if (!card) return;
    const trigger = event.target.closest("[data-open-details]") || card;
    openModal(card.dataset.id, trigger);
  });

  els.modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.modal.classList.contains("is-open")) {
      closeModal();
      return;
    }
    trapFocus(event);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      els.search.focus();
    }
  });

  if (els.scrollJump) {
    els.scrollJump.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior = reduce ? "auto" : "smooth";
      const top = isAtPageBottom() ? 0 : document.documentElement.scrollHeight;
      window.scrollTo({ top, behavior });
    });
    window.addEventListener("resize", updateScrollJump, { passive: true });
  }

  els.themeToggle.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("mp-theme", next); } catch (e) {}
    updateThemeLabel();
    playTactileClick(next === "dark");
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      els.header.classList.toggle("is-scrolled", window.scrollY > 8);
      updateScrollJump();
      ticking = false;
    });
  }, { passive: true });
}

function playTactileClick(toDark) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const startFreq = toDark ? 420 : 560;
    const endFreq = toDark ? 140 : 210;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.045);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch (e) {}
}

function updateThemeLabel() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  els.themeToggle.setAttribute("aria-checked", isDark ? "true" : "false");
  els.themeToggle.setAttribute("aria-label", isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن");
  els.themeToggle.setAttribute("title", isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#131217" : "#F7F7FA");
}

function init() {
  if (!PLAYERS.length || !els.grid) return;

  populateStats();
  initOrbit();
  initParticleCards();
  initGlowCard();
  initSearchGlow();
  initialRender();
  bindEvents();
  syncSearchUI();
  updateThemeLabel();
  updateScrollJump();
  els.header.classList.toggle("is-scrolled", window.scrollY > 8);
}

document.addEventListener("DOMContentLoaded", init);
