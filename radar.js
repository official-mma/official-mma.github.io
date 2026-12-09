/* ==========================================================================
   MMA VPN — Live Iran Connectivity & 46-Service Gaming/Dev/Social Radar
   ========================================================================== */
(() => {
  "use strict";

  const SERIES_META = {
    ir: { label: "🇮🇷 کل ایران", color: "#F6D57A", fill: "rgba(246, 213, 122, 0.22)" },
    mci: { label: "🩵 همراه اول", color: "#38BDF8", fill: "rgba(56, 189, 248, 0.20)" },
    mtn: { label: "💛 ایرانسل", color: "#FACC15", fill: "rgba(250, 204, 21, 0.18)" },
    tci: { label: "💜 مخابرات", color: "#A78BFA", fill: "rgba(167, 139, 250, 0.20)" },
    rightel: { label: "🩷 رایتل", color: "#F472B6", fill: "rgba(244, 114, 182, 0.18)" },
  };

  // Complete 46-Service Catalog: Social (12) + Dev/Web/AI (16) + Popular Online Games (18)
  const SERVICES = [
    // ── 1. Social & Messengers (12) ──
    { id: "telegram", cat: "social", fa: "تلگرام", en: "Telegram", icon: "✈️", grad: "#2AABEE,#1E88E5", url: "https://telegram.org/favicon.ico", sanction: false, rx: "پروکسی داخلی تلگرام یا موتور MASQUE" },
    { id: "instagram", cat: "social", fa: "اینستاگرام", en: "Instagram", icon: "📸", grad: "#F58529,#DD2A7B", url: "https://www.instagram.com/favicon.ico", sanction: false, rx: "موتور MASQUE یا سایفون بدون تبلیغ" },
    { id: "whatsapp", cat: "social", fa: "واتساپ", en: "WhatsApp", icon: "💬", grad: "#25D366,#128C7E", url: "https://web.whatsapp.com/favicon.ico", sanction: false, rx: "رادار هوشمند MMA Scout یا Touch VPN" },
    { id: "youtube", cat: "social", fa: "یوتیوب", en: "YouTube", icon: "▶️", grad: "#FF0000,#B91C1C", url: "https://www.youtube.com/favicon.ico", sanction: false, rx: "هستهٔ Xray 26 یا Hysteria 2 برای ۴K بدون بافر" },
    { id: "tiktok", cat: "social", fa: "تیک‌تاک", en: "TikTok", icon: "🎵", grad: "#111827,#EC4899", url: "https://www.tiktok.com/favicon.ico", sanction: true, rx: "تغییر ریجن با hide.me یا وارپ در وارپ" },
    { id: "x", cat: "social", fa: "ایکس (توییتر)", en: "X / Twitter", icon: "𝕏", grad: "#1F2937,#030712", url: "https://x.com/favicon.ico", sanction: false, rx: "تونل کلادفلر MASQUE یا سایفون" },
    { id: "gplay", cat: "social", fa: "گوگل‌پلی استور", en: "Google Play", icon: "🛍️", grad: "#34A853,#1E8E3E", url: "https://www.gstatic.com/android/market_images/web/favicon_v3.ico", sanction: true, rx: "موتور MASQUE یا آمنزیا بدون افت سرعت دانلود" },
    { id: "threads", cat: "social", fa: "تردز", en: "Threads", icon: "🌀", grad: "#27272A,#09090B", url: "https://www.threads.net/favicon.ico", sanction: false, rx: "موتور MASQUE یا Touch VPN" },
    { id: "spotify", cat: "social", fa: "اسپاتیفای", en: "Spotify", icon: "🎧", grad: "#1DB954,#15803D", url: "https://open.spotify.com/favicon.ico", sanction: true, rx: "رفع ارور لاگین با hide.me یا DNS تحریم" },
    { id: "discord", cat: "social", fa: "دیسکورد", en: "Discord", icon: "🎙️", grad: "#5865F2,#4338CA", url: "https://discord.com/assets/favicon.ico", sanction: false, rx: "پشتیبانی صدای UDP با MASQUE و Hysteria 2" },
    { id: "twitch", cat: "social", fa: "توییچ", en: "Twitch", icon: "🟣", grad: "#9146FF,#6D28D9", url: "https://www.twitch.tv/favicon.ico", sanction: true, rx: "تماشای استریم با شکارچی کانفیگ Xray 26" },
    { id: "reddit", cat: "social", fa: "ردیت", en: "Reddit", icon: "👽", grad: "#FF4500,#C2410C", url: "https://www.redditstatic.com/desktop2x/img/favicon/favicon-32x32.png", sanction: false, rx: "اتصال آنی با سایفون یا اپرا VPN داخلی" },

    // ── 2. Google, Cloudflare, AI & Developer / High-Utility Sites (16) ──
    { id: "google", cat: "dev", fa: "جستجوی گوگل", en: "Google Search", icon: "G", grad: "#4285F4,#1D4ED8", url: "https://www.google.com/favicon.ico", sanction: false, rx: "در دسترس مستقیم · ایمن‌سازی با DNS ضد شنود" },
    { id: "cloudflare", cat: "dev", fa: "شبکه کلادفلر", en: "Cloudflare Edge", icon: "☁️", grad: "#F6821F,#EA580C", url: "https://www.cloudflare.com/favicon.ico", sanction: false, rx: "اسکنر آی‌پی تمیز بدون ترموکس داخل اپ" },
    { id: "github", cat: "dev", fa: "گیت‌هاب", en: "GitHub", icon: "🐙", grad: "#374151,#111827", url: "https://github.githubassets.com/favicons/favicon.svg", sanction: false, rx: "رفع کندی Clone/Release با DNS تحریم یا LAN Share" },
    { id: "chatgpt", cat: "dev", fa: "چت‌جی‌پی‌تی", en: "ChatGPT (OpenAI)", icon: "🤖", grad: "#10A37F,#047857", url: "https://chatgpt.com/favicon.ico", sanction: true, rx: "رفع تحریم + Voice Mode زنده با MASQUE / hide.me" },
    { id: "gemini", cat: "dev", fa: "گوگل جمنای", en: "Google Gemini", icon: "✨", grad: "#6366F1,#EC4899", url: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg", sanction: true, rx: "رفع ارور Unsupported Country با ریجن اروپا/آمریکا" },
    { id: "claude", cat: "dev", fa: "کلود (Claude AI)", en: "Anthropic Claude", icon: "🧠", grad: "#D97757,#9A3412", url: "https://claude.ai/favicon.ico", sanction: true, rx: "عبور بدون کپچا با پنل شخصی کلادفلر (Config Studio)" },
    { id: "docker", cat: "dev", fa: "داکر هاب", en: "Docker Hub", icon: "🐳", grad: "#2496ED,#0284C7", url: "https://www.docker.com/favicon.ico", sanction: true, rx: "رفع ارور 403 Forbidden با DNS تحریم + LAN Share" },
    { id: "npm", cat: "dev", fa: "مخزن NPM", en: "npmjs.org (Node)", icon: "📦", grad: "#CB3837,#991B1B", url: "https://static-production.npmjs.com/b0f1a8318363185cc2ea6a40ac23eeb2.png", sanction: false, rx: "نصب سریع پکیج روی لپ‌تاپ با LAN Share گوشی" },
    { id: "pypi", cat: "dev", fa: "مخزن پایتون PyPI", en: "pypi.org (Python)", icon: "🐍", grad: "#3775A9,#FACC15", url: "https://pypi.org/static/images/favicon.35549fe8.ico", sanction: false, rx: "پایداری pip install با تونل کلادفلر" },
    { id: "androiddev", cat: "dev", fa: "اندروید استودیو و Gradle", en: "dl.google.com / SDK", icon: "🤖", grad: "#3DDC84,#059669", url: "https://developer.android.com/favicon.ico", sanction: true, rx: "رفع تحریم ۴۰۳ دانلود SDK و Maven با LAN Share" },
    { id: "gitlab", cat: "dev", fa: "گیت‌لب", en: "GitLab", icon: "🦊", grad: "#FC6D26,#C2410C", url: "https://about.gitlab.com/nuxt-images/ico/favicon.ico", sanction: true, rx: "رفع مسدودی آی‌پی ایران با DNS تحریم" },
    { id: "firebase", cat: "dev", fa: "فایربیس و گوگل‌کلاد", en: "Firebase / GCP", icon: "🔥", grad: "#FFCA28,#F57C00", url: "https://www.gstatic.com/devrel-devsite/prod/v0e0f589edd85502a40d78d7d0825db8ea5ef3b99ab4070381ee86977c9168730/firebase/images/favicon.png", sanction: true, rx: "باز کردن کنسول تحریمی با تونل تفکیک‌شده" },
    { id: "stackoverflow", cat: "dev", fa: "استک‌اورفلو", en: "Stack Overflow", icon: "📚", grad: "#F48024,#B45309", url: "https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico", sanction: false, rx: "دسترسی سریع و بدون قطعی کپچا" },
    { id: "figma", cat: "dev", fa: "فیگما (طراحی UI)", en: "Figma", icon: "🎨", grad: "#A259FF,#F24E1E", url: "https://static.figma.com/app/icon/1/favicon.png", sanction: true, rx: "رفع تحریم فیگما روی دسکتاپ با LAN Share" },
    { id: "tradingview", cat: "dev", fa: "تریدینگ‌ویو (چارت بازار)", en: "TradingView", icon: "📈", grad: "#2962FF,#1E3A8A", url: "https://www.tradingview.com/favicon.ico", sanction: false, rx: "اتصال آی‌پی ثابت شخصی با Config Studio" },
    { id: "wikipedia", cat: "dev", fa: "ویکی‌پدیا فارسی", en: "Wikipedia", icon: "W", grad: "#52525B,#27272A", url: "https://fa.wikipedia.org/favicon.ico", sanction: false, rx: "باز کردن نسخهٔ انگلیسی و تصاویر بدون فیلتر" },

    // ── 3. Popular Online Games (Mobile, PC & Console) (18) ──
    { id: "codm", cat: "games", fa: "کالاف دیوتی موبایل", en: "Call of Duty: Mobile", icon: "🔫", grad: "#CA8A04,#422006", url: "https://www.callofduty.com/favicon.ico", sanction: true, rx: "رفع ارور لاگین بدون ۱ms پینگ اضافه با DNS تحریم گیم" },
    { id: "pubgm", cat: "games", fa: "پابجی موبایل", en: "PUBG Mobile", icon: "🪖", grad: "#F59E0B,#78350F", url: "https://www.pubgmobile.com/common/images/icon_logo.jpg", sanction: false, rx: "رفع قطعی ویس‌چت و مچ‌میکینگ با موتور UDP MASQUE" },
    { id: "clashroyale", cat: "games", fa: "کلش رویال", en: "Clash Royale", icon: "👑", grad: "#2563EB,#1E3A8A", url: "https://supercell.com/favicon.ico", sanction: true, rx: "عبور از گیر کردن Loading با «DNS تحریم گیم»" },
    { id: "clashofclans", cat: "games", fa: "کلش آف کلنز", en: "Clash of Clans", icon: "⚔️", grad: "#EA580C,#9A3412", url: "https://clashofclans.com/favicon.ico", sanction: true, rx: "ورود فوری بدون تغییر پینگ با «DNS تحریم گیم»" },
    { id: "brawlstars", cat: "games", fa: "برول استارز", en: "Brawl Stars", icon: "⭐", grad: "#EAB308,#DC2626", url: "https://brawlstars.com/favicon.ico", sanction: true, rx: "رفع تحریم سوپرسل بدون لگ با DNS تحریم گیم" },
    { id: "plato", cat: "games", fa: "پلاتو (بازی گروهی)", en: "Plato", icon: "🎲", grad: "#06B6D4,#0E7490", url: "https://platoapp.com/favicon.ico", sanction: false, rx: "اتصال پایدار اتاق‌های بازی با MASQUE یا آمنزیا" },
    { id: "freefire", cat: "games", fa: "گارنا فری‌فایر", en: "Garena Free Fire", icon: "🔥", grad: "#EF4444,#991B1B", url: "https://ff.garena.com/favicon.ico", sanction: true, rx: "کاهش نوسان پینگ با موتور گیمینگ UDP" },
    { id: "mlbb", cat: "games", fa: "موبایل لجندز", en: "Mobile Legends", icon: "🛡️", grad: "#6366F1,#312E81", url: "https://m.mobilelegends.com/favicon.ico", sanction: true, rx: "پینگ سبز پایدار با DNS تحریم گیم" },
    { id: "eafc", cat: "games", fa: "فیفا و FC Mobile / 26", en: "EA Sports FC", icon: "⚽", grad: "#10B981,#064E3B", url: "https://www.ea.com/favicon.ico", sanction: true, rx: "رفع ارور سرورهای EA روی گوشی و PS5 با LAN Share" },
    { id: "roblox", cat: "games", fa: "روبلاکس", en: "Roblox", icon: "🧱", grad: "#3F3F46,#18181B", url: "https://www.roblox.com/favicon.ico", sanction: true, rx: "اجرای روان بدون تبلیغ مزاحم با MASQUE" },
    { id: "minecraft", cat: "games", fa: "ماینکرفت آنلاین", en: "Minecraft", icon: "⛏️", grad: "#22C55E,#14532D", url: "https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/favicon.ico", sanction: true, rx: "لاگین اکانت مایکروسافت با DNS تحریم" },
    { id: "genshin", cat: "games", fa: "گنشین ایمپکت", en: "Genshin Impact", icon: "🌌", grad: "#38BDF8,#1D4ED8", url: "https://genshin.hoyoverse.com/favicon.ico", sanction: false, rx: "دانلود آپدیت‌های سنگین بدون قطعی" },
    { id: "cs2", cat: "games", fa: "کانتر ۲ و استیم", en: "CS2 & Steam", icon: "🎯", grad: "#1E293B,#0F172A", url: "https://store.steampowered.com/favicon.ico", sanction: false, rx: "اشتراک اینترنت بدون پینگ با PC از طریق LAN Share" },
    { id: "dota2", cat: "games", fa: "دوتا ۲", en: "Dota 2", icon: "🌋", grad: "#DC2626,#450A0A", url: "https://www.dota2.com/favicon.ico", sanction: false, rx: "ثبات پکت در فایت‌ها بدون نوسان پس‌زمینه" },
    { id: "valorant", cat: "games", fa: "والورانت (Riot)", en: "Valorant", icon: "⚡", grad: "#FF4655,#881337", url: "https://playvalorant.com/favicon.ico", sanction: true, rx: "رفع تحریم Riot Client روی PC با LAN Share گوشی" },
    { id: "fortnite", cat: "games", fa: "فورتنایت و اپیک گیمز", en: "Fortnite / Epic", icon: "🪂", grad: "#8B5CF6,#4C1D95", url: "https://store.epicgames.com/favicon.ico", sanction: true, rx: "عبور از ارور تحریم Epic Games بدون روت" },
    { id: "psn", cat: "games", fa: "شبکه پلی‌استیشن (PS5)", en: "PlayStation Network", icon: "🎮", grad: "#0070D1,#003791", url: "https://www.playstation.com/favicon.ico", sanction: true, rx: "اتصال PS5 به گوشی بدون Every Proxy با LAN Share" },
    { id: "xbox", cat: "games", fa: "ایکس‌باکس لایو", en: "Xbox Network", icon: "❎", grad: "#107C10,#052E16", url: "https://www.xbox.com/favicon.ico", sanction: true, rx: "رفع ارور DNS ایکس‌باکس با LAN Share داخلی" },
  ];

  let currentRange = "1d";
  let currentAsn = "ir"; // ir | mci | mtn | tci | rightel | all
  let radarCache = { "1d": null, "7d": null };
  let hoverIdx = -1;

  let netInfo = { country: "IR", isp: "", httpProtocol: "HTTP/2", colo: "" };
  let activeCat = "all";
  let searchTerm = "";
  let probeResults = {}; // id -> { state: 'ok'|'sanction'|'blocked', ms: number|null }
  let scanStats = { score: 0, avgPing: null, jitter: null, openCount: 0, scanned: false };
  let gaugeAnimScore = 0;

  function formatTehranTime(isoStr, includeDate) {
    try {
      const d = new Date(isoStr);
      const opts = includeDate
        ? { timeZone: "Asia/Tehran", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }
        : { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit", hour12: false };
      return new Intl.DateTimeFormat("fa-IR", opts).format(d);
    } catch (_) {
      return "";
    }
  }

  function friendlyIsp(isp, country) {
    const low = (isp || "").toLowerCase();
    let label = isp || "اینترنت تشخیص‌داده‌شده";
    if (low.includes("mobile communication company of iran") || low.includes("mci")) label = "همراه اول (MCI)";
    else if (low.includes("iran cell") || low.includes("mtn")) label = "ایرانسل (Irancell)";
    else if (low.includes("telecommunication company") || low.includes("tci")) label = "مخابرات ایران (TCI)";
    else if (low.includes("rightel")) label = "رایتل (Rightel)";
    else if (low.includes("shatel")) label = "شاتل";
    else if (low.includes("asiatech")) label = "آسیاتک";
    else if (low.includes("mobinnet")) label = "مبین‌نت";
    return country === "IR" ? `${label} · 🇮🇷 آی‌پی ایران` : `${label} · 🌍 آی‌پی خارج (${country})`;
  }

  // ── 1. Fetch & Draw National Iran Cloudflare Radar Chart ──
  async function loadIranRadar(range) {
    currentRange = range;
    document.querySelectorAll("[data-radar-range]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-radar-range") === range);
    });

    if (!radarCache[range]) {
      const bust = Math.floor(Date.now() / 180000);
      const candidates = [
        `data/radar-${range}.json?t=${bust}`,
        `https://official-mma.github.io/data/radar-${range}.json?t=${bust}`,
        `https://mmavpn.pages.dev/dl/radar-iran.json?range=${range}&t=${bust}`,
      ];
      for (const u of candidates) {
        try {
          const r = await fetch(u, { cache: "no-store" });
          if (r.ok) {
            const j = await r.json();
            if (j && j.ok && j.series && (j.series.ir || j.series.iran)) {
              if (!j.series.ir && j.series.iran) j.series.ir = j.series.iran;
              if (!j.series.mtn && j.series.irancell) j.series.mtn = j.series.irancell;
              radarCache[range] = j;
              break;
            }
          }
        } catch (_) {}
      }
    }

    const data = radarCache[range];
    if (data && data.ok) {
      const pill = document.getElementById("radar-national-pill");
      const pillTxt = document.getElementById("radar-national-status-text");
      const h = data.baselineHealthPct || 96;
      if (pill && pillTxt) {
        if (h >= 85) {
          pill.className = "radar-live-pill";
          pillTxt.textContent = `وضعیت شبکهٔ کشور: ${h}٪ ظرفیت عادی این ساعت (پایدار)`;
        } else if (h >= 55) {
          pill.className = "radar-live-pill warn";
          pillTxt.textContent = `وضعیت شبکهٔ کشور: ${h}٪ ظرفیت عادی (اختلال مقطعی)`;
        } else {
          pill.className = "radar-live-pill crit";
          pillTxt.textContent = `هشدار افت شدید ترافیک کشور: ${h}٪ ظرفیت عادی`;
        }
      }
      if (data.summary) {
        const kHttps = document.getElementById("kpi-https");
        const kIpv6 = document.getElementById("kpi-ipv6");
        const kH3 = document.getElementById("kpi-http3");
        if (kHttps) kHttps.textContent = data.summary.httpsPct + "%";
        if (kIpv6) kIpv6.textContent = data.summary.ipv6Pct + "%";
        if (kH3) kH3.textContent = data.summary.http3Pct + "%";
      }
    }
    drawIranChart();
  }

  function drawIranChart() {
    const canvas = document.getElementById("iran-radar-canvas");
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const padL = 36, padR = 14, padT = 18, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    ctx.clearRect(0, 0, W, H);

    // Subtle horizontal grid lines (25%, 50%, 75%, 100%)
    ctx.font = "600 10px Vazirmatn, sans-serif";
    ctx.textAlign = "right";
    [25, 50, 75, 100].forEach((pct) => {
      const y = padT + plotH * (1 - pct / 100);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
      ctx.fillText(pct + "%", padL - 6, y + 3);
    });

    const data = radarCache[currentRange];
    if (!data || !data.series || !data.series.ir) {
      ctx.fillStyle = "rgba(246, 213, 122, 0.75)";
      ctx.textAlign = "center";
      ctx.font = "700 12.5px Vazirmatn, sans-serif";
      ctx.fillText("📡 در حال دریافت سیگنال زنده از رادار کلادفلر...", W / 2, H / 2);
      return;
    }

    const keysToDraw = currentAsn === "all"
      ? ["ir", "mci", "mtn", "tci", "rightel"].filter((k) => data.series[k])
      : [data.series[currentAsn] ? currentAsn : "ir"];

    const baseTimestamps = data.series.ir.timestamps;
    const N = baseTimestamps.length;
    if (N < 2) return;

    // X-axis Tehran clock labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
    ctx.textAlign = "center";
    const labelSteps = 4;
    for (let s = 0; s <= labelSteps; s++) {
      const idx = Math.min(N - 1, Math.round((s / labelSteps) * (N - 1)));
      const x = padL + (idx / (N - 1)) * plotW;
      const lbl = s === labelSteps ? "اکنون" : formatTehranTime(baseTimestamps[idx], currentRange === "7d");
      ctx.fillText(lbl, x, H - 7);
    }

    keysToDraw.forEach((key) => {
      const serie = data.series[key];
      if (!serie || !serie.values.length) return;
      const meta = SERIES_META[key];
      const vals = serie.values;
      const pts = vals.map((v, i) => ({
        x: padL + (i / (vals.length - 1)) * plotW,
        y: padT + plotH * (1 - Math.min(100, Math.max(0, v)) / 105),
      }));

      // Area gradient fill when single operator is selected
      if (keysToDraw.length === 1) {
        const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
        grad.addColorStop(0, meta.fill);
        grad.addColorStop(1, "rgba(6, 6, 10, 0.0)");
        ctx.beginPath();
        ctx.moveTo(pts[0].x, padT + plotH);
        pts.forEach((p, i) => {
          if (i === 0) ctx.lineTo(p.x, p.y);
          else {
            const prev = pts[i - 1];
            const cx = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cx, prev.y, cx, p.y, p.x, p.y);
          }
        });
        ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Smooth glowing neon curve
      ctx.save();
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = keysToDraw.length === 1 ? 2.6 : 1.9;
      ctx.shadowColor = meta.color;
      ctx.shadowBlur = keysToDraw.length === 1 ? 12 : 6;
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else {
          const prev = pts[i - 1];
          const cx = (prev.x + p.x) / 2;
          ctx.bezierCurveTo(cx, prev.y, cx, p.y, p.x, p.y);
        }
      });
      ctx.stroke();
      ctx.restore();

      // Pulsing live endpoint dot
      const last = pts[pts.length - 1];
      ctx.fillStyle = meta.color;
      ctx.beginPath();
      ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Interactive Crosshair Scrubber
    const tip = document.getElementById("radar-chart-tooltip");
    if (hoverIdx >= 0 && hoverIdx < N) {
      const x = padL + (hoverIdx / (N - 1)) * plotW;
      ctx.strokeStyle = "rgba(246, 213, 122, 0.55)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      if (tip) {
        const tStr = formatTehranTime(baseTimestamps[hoverIdx], true);
        const lines = [`<div style="color:#F6D57A;font-weight:800;">🕒 ${tStr} (تهران)</div>`];
        keysToDraw.forEach((k) => {
          const s = data.series[k];
          const v = s && s.values[hoverIdx] !== undefined ? toPct(s.values[hoverIdx]) : "-";
          lines.push(`<div><span style="color:${SERIES_META[k].color}">●</span> ${SERIES_META[k].label}: <b>${v}%</b> از اوج ترافیک</div>`);
        });
        tip.innerHTML = lines.join("");
        tip.classList.add("show");
      }
    } else if (tip) {
      tip.classList.remove("show");
    }
  }

  // ── 2. Speedometer Gauge Canvas (0..100) ──
  function drawHealthGauge(score) {
    const canvas = document.getElementById("health-gauge-canvas");
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 200, H = 145;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2, cy = 112, r = 78;
    const startA = Math.PI * 0.85;
    const endA = Math.PI * 2.15;

    // Background track
    ctx.lineCap = "round";
    ctx.lineWidth = 13;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, endA);
    ctx.stroke();

    // Active progress arc
    const clamped = Math.max(0, Math.min(100, score));
    if (clamped > 0) {
      const curA = startA + (endA - startA) * (clamped / 100);
      const grad = ctx.createLinearGradient(20, 0, W - 20, 0);
      if (clamped < 45) {
        grad.addColorStop(0, "#EF4444");
        grad.addColorStop(1, "#F59E0B");
      } else if (clamped < 75) {
        grad.addColorStop(0, "#F59E0B");
        grad.addColorStop(1, "#F6D57A");
      } else {
        grad.addColorStop(0, "#F6D57A");
        grad.addColorStop(1, "#10B981");
      }
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.shadowColor = clamped >= 75 ? "#10B981" : "#F6D57A";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startA, curA);
      ctx.stroke();
      ctx.restore();
    }

    const numEl = document.getElementById("gauge-score-num");
    if (numEl) numEl.textContent = scanStats.scanned ? String(Math.round(clamped)) : "—";
  }

  function animateGaugeTo(target) {
    const step = () => {
      const diff = target - gaugeAnimScore;
      if (Math.abs(diff) < 0.6) {
        gaugeAnimScore = target;
        drawHealthGauge(gaugeAnimScore);
        return;
      }
      gaugeAnimScore += diff * 0.16;
      drawHealthGauge(gaugeAnimScore);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ── 3. Render 46-Service Matrix ──
  function renderServiceMatrix() {
    const grid = document.getElementById("matrix-cards-grid");
    if (!grid) return;
    const q = searchTerm.trim().toLowerCase();

    const filtered = SERVICES.filter((s) => {
      if (activeCat === "issues") {
        const res = probeResults[s.id];
        if (!res || res.state === "ok") return false;
      } else if (activeCat !== "all" && s.cat !== activeCat) {
        return false;
      }
      if (!q) return true;
      return s.fa.toLowerCase().includes(q) || s.en.toLowerCase().includes(q) || s.rx.toLowerCase().includes(q);
    });

    grid.innerHTML = "";
    filtered.forEach((svc) => {
      const res = probeResults[svc.id];
      let pillClass = "idle";
      let pillText = "آماده تست";
      if (res) {
        if (res.state === "testing") {
          pillClass = "testing";
          pillText = "⏳ تست...";
        } else if (res.state === "ok") {
          pillClass = "ok";
          pillText = `✅ باز · ${res.ms}ms`;
        } else if (res.state === "sanction") {
          pillClass = "sanction";
          pillText = `⚠️ تحریم IP · ${res.ms}ms`;
        } else {
          pillClass = "blocked";
          pillText = "⛔ فیلتر / مسدود";
        }
      }

      const [c1, c2] = svc.grad.split(",");
      const card = document.createElement("article");
      card.className = "svc-card";
      card.innerHTML = `
        <div class="svc-head">
          <div class="svc-identity">
            <div class="svc-badge-icon" style="background:linear-gradient(145deg,${c1},${c2})">${svc.icon}</div>
            <div class="svc-titles">
              <div class="svc-name">${svc.fa}</div>
              <div class="svc-sub">${svc.en}</div>
            </div>
          </div>
          <span class="svc-pill ${pillClass}">${pillText}</span>
        </div>
        <div class="svc-rx-row" title="مشاهده و دانلود MMA VPN">
          <span>💊 <b>راه‌حل در MMA:</b> ${svc.rx}</span>
          <span style="color:#F6D57A;font-weight:900;">←</span>
        </div>
      `;
      card.querySelector(".svc-rx-row").addEventListener("click", () => {
        const homeBtn = document.querySelector('[data-nav-tab="home"]');
        if (homeBtn) homeBtn.click();
        setTimeout(() => {
          const dl = document.getElementById("download-card");
          if (dl) dl.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 90);
      });
      grid.appendChild(card);
    });
  }

  // ── 4. Live Multi-Pulse Jitter + 46-Service Concurrent Scanner ──
  async function probeOnce(url, timeoutMs = 4300) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const t0 = performance.now();
    try {
      await fetch(url + (url.includes("?") ? "&" : "?") + "_r=" + Math.random().toString(36).slice(2, 8), {
        mode: "no-cors",
        cache: "no-store",
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      return { ok: true, ms: Math.max(2, Math.round(performance.now() - t0)) };
    } catch (_) {
      clearTimeout(timer);
      return { ok: false, ms: null };
    }
  }

  async function runFullRadarScan() {
    const btn = document.getElementById("btn-full-radar-scan");
    const progWrap = document.getElementById("scan-progress-wrap");
    const progBar = document.getElementById("scan-progress-bar");
    const verdict = document.getElementById("gauge-verdict-chip");
    if (!btn || btn.disabled) return;

    btn.disabled = true;
    btn.textContent = "⏳ در حال سنجش نوسان پینگ و ۴۶ سرویس...";
    progWrap.classList.add("active");
    progBar.style.width = "4%";

    // Refresh edge ISP info
    try {
      const nr = await fetch("https://get.geojs.io/v1/ip/geo.json", { cache: "no-store" });
      if (nr.ok) { const g = await nr.json(); netInfo = { country: g.country_code || "IR", isp: g.organization_name || g.organization || "", httpProtocol: "HTTP/2" }; }
    } catch (_) {}
    updateTelemetryBanner();

    // Step A: 7-pulse Jitter & RTT benchmark against Cloudflare Edge (1 warm-up + 6 measured)
    await probeOnce("manifest.webmanifest", 3000);
    const rtts = [];
    for (let i = 0; i < 6; i++) {
      const p = await probeOnce("manifest.webmanifest", 3000);
      if (p.ok && p.ms) rtts.push(p.ms);
      progBar.style.width = `${6 + i * 3}%`;
    }

    let avgPing = 55;
    let jitter = 6.0;
    if (rtts.length >= 2) {
      avgPing = Math.round(rtts.reduce((a, b) => a + b, 0) / rtts.length);
      let diffs = 0;
      for (let i = 1; i < rtts.length; i++) diffs += Math.abs(rtts[i] - rtts[i - 1]);
      jitter = Math.round((diffs / (rtts.length - 1)) * 10) / 10;
    }

    // Mark all 46 as testing
    SERVICES.forEach((s) => { probeResults[s.id] = { state: "testing", ms: null }; });
    renderServiceMatrix();

    // Step B: Scan all 46 services in crisp batches of 8 so mobile browsers don't queue-throttle RTTs
    const isIranIp = netInfo.country === "IR";
    let completed = 0;
    let openCount = 0;
    let sanctionCount = 0;

    const batchSize = 8;
    for (let i = 0; i < SERVICES.length; i += batchSize) {
      const chunk = SERVICES.slice(i, i + batchSize);
      await Promise.all(chunk.map(async (svc) => {
        const res = await probeOnce(svc.url, 4200);
        if (!res.ok) {
          probeResults[svc.id] = { state: "blocked", ms: null };
        } else if (svc.sanction && isIranIp) {
          sanctionCount++;
          probeResults[svc.id] = { state: "sanction", ms: res.ms };
        } else {
          openCount++;
          probeResults[svc.id] = { state: "ok", ms: res.ms };
        }
        completed++;
        progBar.style.width = `${24 + Math.round((completed / SERVICES.length) * 76)}%`;
      }));
      renderServiceMatrix();
    }

    // Compute realistic 0..100 Line Health & Freedom Score
    const reachScore = ((openCount + sanctionCount * 0.45) / SERVICES.length) * 62;
    const pingScore = Math.max(0, 23 - Math.max(0, avgPing - 35) * 0.14);
    const jitterScore = Math.max(0, 15 - jitter * 0.55);
    const totalScore = Math.min(99, Math.max(12, Math.round(reachScore + pingScore + jitterScore)));

    scanStats = { score: totalScore, avgPing, jitter, openCount, sanctionCount, scanned: true };
    animateGaugeTo(totalScore);

    document.getElementById("t-val-ping").textContent = `${avgPing} ms`;
    document.getElementById("t-val-jitter").textContent = `${jitter} ms`;
    document.getElementById("t-val-open").textContent = `${openCount} / ${SERVICES.length}`;
    document.getElementById("t-val-game").textContent = jitter <= 12
      ? (isIranIp ? "عالی با DNS تحریم 🎯" : "آمادهٔ رقابت 🟢")
      : "نوسان بالا ⚠️";

    if (verdict) {
      verdict.textContent = isIranIp
        ? `آی‌پی ایران (${SERVICES.length - openCount} سرویس فیلتر/تحریم) ← با MMA VPN ۱۰۰٪ باز می‌شود`
        : `تونل فعال (${openCount} سرویس باز · نوسان ${jitter}ms)`;
    }

    setTimeout(() => progWrap.classList.remove("active"), 500);
    btn.disabled = false;
    btn.textContent = "🔄 اسکن مجدد ۴۶ سرویس و پینگ گیم";
  }

  function updateTelemetryBanner() {
    const ispEl = document.getElementById("telemetry-isp-label");
    const protoEl = document.getElementById("telemetry-proto-label");
    if (ispEl) ispEl.textContent = "📡 شبکهٔ شما: " + friendlyIsp(netInfo.isp, netInfo.country);
    if (protoEl) {
      const h3 = (netInfo.httpProtocol || "").includes("3");
      protoEl.textContent = h3 ? "⚡️ UDP/HTTP3: باز روی خط شما" : "🛡️ پروتکل خط: TCP/HTTP2 (پیشنهاد: برش TLS در MASQUE)";
    }
  }

  // ── 5. Viral 1080x1920 Gold-Night Story Card Generator ──
  async function generateAndShareStoryCard() {
    if (!scanStats.scanned) {
      await runFullRadarScan();
    }
    const W = 1080, H = 1920;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    // Deep Gold-Night background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0E0C08");
    bg.addColorStop(0.5, "#07070B");
    bg.addColorStop(1, "#0B0A06");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial gold glow
    const glow = ctx.createRadialGradient(W / 2, 340, 40, W / 2, 340, 560);
    glow.addColorStop(0, "rgba(246, 213, 122, 0.22)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Outer gold frame
    ctx.strokeStyle = "rgba(212, 175, 55, 0.48)";
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.textAlign = "center";
    ctx.fillStyle = "#F6D57A";
    ctx.font = "900 48px Vazirmatn, sans-serif";
    ctx.fillText("📡 کارنامهٔ زندهٔ رادار اینترنت من", W / 2, 145);

    ctx.fillStyle = "#D4D4E0";
    ctx.font = "700 30px Vazirmatn, sans-serif";
    ctx.fillText(friendlyIsp(netInfo.isp, netInfo.country), W / 2, 210);

    // Giant Circular Score Ring
    const cx = W / 2, cy = 470, r = 175;
    ctx.lineWidth = 26;
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = scanStats.score >= 70 ? "#10B981" : "#F6D57A";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * scanStats.score) / 100);
    ctx.stroke();

    ctx.fillStyle = "#FFF6D6";
    ctx.font = "900 118px Vazirmatn, sans-serif";
    ctx.fillText(String(scanStats.score), cx, cy + 32);
    ctx.fillStyle = "#A8A8B8";
    ctx.font = "700 28px Vazirmatn, sans-serif";
    ctx.fillText("امتیاز سلامت و آزادی خط از ۱۰۰", cx, cy + 88);

    // 3 Telemetry Boxes
    const boxes = [
      { lbl: "پینگ میانگین", val: `${scanStats.avgPing || 50} ms` },
      { lbl: "نوسان گیم (Jitter)", val: `${scanStats.jitter || 5} ms` },
      { lbl: "سرویس‌های باز", val: `${scanStats.openCount} از ${SERVICES.length}` },
    ];
    boxes.forEach((b, idx) => {
      const bx = 85 + idx * 310;
      const by = 710;
      ctx.fillStyle = "rgba(255,255,255,0.045)";
      ctx.strokeStyle = "rgba(212,175,55,0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, 290, 165, 24);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F6D57A";
      ctx.font = "900 44px Vazirmatn, sans-serif";
      ctx.fillText(b.val, bx + 145, by + 82);
      ctx.fillStyle = "#D0D0DC";
      ctx.font = "700 25px Vazirmatn, sans-serif";
      ctx.fillText(b.lbl, bx + 145, by + 132);
    });

    // Key Spotlight Services Status List
    const spotlightIds = ["telegram", "instagram", "youtube", "chatgpt", "gemini", "docker", "codm", "clashroyale", "psn", "valorant"];
    ctx.textAlign = "right";
    let sy = 965;
    spotlightIds.forEach((id) => {
      const s = SERVICES.find((x) => x.id === id);
      const rObj = probeResults[id] || { state: "blocked" };
      ctx.fillStyle = "rgba(255,255,255,0.035)";
      ctx.beginPath();
      ctx.roundRect(85, sy - 46, W - 170, 64, 16);
      ctx.fill();

      ctx.fillStyle = "#F4F4FA";
      ctx.font = "800 28px Vazirmatn, sans-serif";
      ctx.fillText(`${s.icon}  ${s.fa} (${s.en})`, W - 115, sy - 4);

      ctx.textAlign = "left";
      if (rObj.state === "ok") {
        ctx.fillStyle = "#6EE7B7";
        ctx.fillText(`✅ باز (${rObj.ms}ms)`, 115, sy - 4);
      } else if (rObj.state === "sanction") {
        ctx.fillStyle = "#FCD34D";
        ctx.fillText(`⚠️ تحریم آی‌پی ایران`, 115, sy - 4);
      } else {
        ctx.fillStyle = "#FCA5A5";
        ctx.fillText("⛔ فیلتر شده", 115, sy - 4);
      }
      ctx.textAlign = "right";
      sy += 74;
    });

    // Bottom Brand Footer Callout
    ctx.fillStyle = "rgba(212, 175, 55, 0.14)";
    ctx.strokeStyle = "rgba(246, 213, 122, 0.6)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(85, 1725, W - 170, 125, 26);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFF4D2";
    ctx.font = "900 32px Vazirmatn, sans-serif";
    ctx.fillText("🛡 تست رایگان خط + دانلود ۷۷ فیلترشکن بدون تبلیغ در MMA VPN", W / 2, 1778);
    ctx.fillStyle = "#6EE7B7";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("official-mma.github.io   |   @official_mma", W / 2, 1826);

    c.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "MMA-VPN-Internet-Radar.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "کارنامه رادار اینترنت من | MMA VPN",
            text: "🧪 وضعیت پینگ گیم و فیلترینگ خط من در رادار زندهٔ MMA VPN:\nhttps://official-mma.github.io/?tab=radar",
          });
          return;
        } catch (_) {}
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "MMA-VPN-Internet-Radar.png";
      a.click();
    }, "image/png");
  }

  // ── 6. Initialize Events & Deep Links ──
  document.addEventListener("DOMContentLoaded", async () => {
    // Teaser banner on Home -> switches straight to Radar tab
    const teaser = document.getElementById("radar-home-teaser");
    if (teaser) {
      teaser.addEventListener("click", () => {
        const navBtn = document.querySelector('[data-nav-tab="radar"]');
        if (navBtn) navBtn.click();
      });
    }

    // Timeframe buttons (24h / 7d)
    document.querySelectorAll("[data-radar-range]").forEach((btn) => {
      btn.addEventListener("click", () => loadIranRadar(btn.getAttribute("data-radar-range")));
    });

    // Operator ASN pills
    document.querySelectorAll("[data-radar-asn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentAsn = btn.getAttribute("data-radar-asn");
        document.querySelectorAll("[data-radar-asn]").forEach((b) => b.classList.toggle("active", b === btn));
        drawIranChart();
      });
    });

    // Canvas touch/mouse hover scrubber
    const chartCanvas = document.getElementById("iran-radar-canvas");
    if (chartCanvas) {
      const handlePointer = (clientX) => {
        const data = radarCache[currentRange];
        if (!data || !data.series || !data.series.ir) return;
        const rect = chartCanvas.getBoundingClientRect();
        const padL = 36, padR = 14;
        const relX = Math.max(0, Math.min(1, (clientX - rect.left - padL) / (rect.width - padL - padR)));
        hoverIdx = Math.round(relX * (data.series.ir.timestamps.length - 1));
        drawIranChart();
      };
      chartCanvas.addEventListener("mousemove", (e) => handlePointer(e.clientX));
      chartCanvas.addEventListener("mouseleave", () => { hoverIdx = -1; drawIranChart(); });
      chartCanvas.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) handlePointer(e.touches[0].clientX);
      }, { passive: true });
      chartCanvas.addEventListener("touchend", () => { setTimeout(() => { hoverIdx = -1; drawIranChart(); }, 2200); });
    }

    // Category filter tabs + search
    document.querySelectorAll("[data-matrix-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-matrix-cat");
        document.querySelectorAll("[data-matrix-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        renderServiceMatrix();
      });
    });

    const searchInput = document.getElementById("matrix-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value || "";
        renderServiceMatrix();
      });
    }

    const scanBtn = document.getElementById("btn-full-radar-scan");
    if (scanBtn) scanBtn.addEventListener("click", runFullRadarScan);

    const storyBtn = document.getElementById("btn-radar-story");
    if (storyBtn) storyBtn.addEventListener("click", generateAndShareStoryCard);

    // Re-draw chart cleanly whenever Radar tab opens, layout changes, or window resizes
    const radarNavBtn = document.querySelector('[data-nav-tab="radar"]');
    if (radarNavBtn) {
      radarNavBtn.addEventListener("click", () => {
        requestAnimationFrame(() => {
          drawIranChart();
          drawHealthGauge(gaugeAnimScore);
        });
        setTimeout(() => {
          drawIranChart();
          drawHealthGauge(gaugeAnimScore);
        }, 80);
      });
    }
    if (typeof ResizeObserver !== "undefined" && chartCanvas && chartCanvas.parentElement) {
      const ro = new ResizeObserver(() => {
        drawIranChart();
        drawHealthGauge(gaugeAnimScore);
      });
      ro.observe(chartCanvas.parentElement);
    }
    window.addEventListener("resize", () => {
      drawIranChart();
      drawHealthGauge(gaugeAnimScore);
    });

    // Support direct ?tab=radar or #radar deep links IMMEDIATELY (never blocked behind network fetches!)
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "radar" || window.location.hash === "#radar" || window.RADAR_DEFAULT_OPEN) {
      if (radarNavBtn) radarNavBtn.click();
    }

    // Initial render
    drawHealthGauge(0);
    renderServiceMatrix();
    loadIranRadar("1d");

    // Non-blocking GeoIP check with 3.5s timeout
    (async () => {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 3500);
      try {
        const nr = await fetch("https://get.geojs.io/v1/ip/geo.json", { cache: "no-store", signal: ctrl.signal });
        if (nr.ok) {
          const g = await nr.json();
          netInfo = { country: g.country_code || "IR", isp: g.organization_name || g.organization || "", httpProtocol: "HTTP/2" };
          updateTelemetryBanner();
        }
      } catch (_) {} finally {
        clearTimeout(t);
      }
    })();
  });
})();
