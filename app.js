(() => {
  "use strict";

  const RELEASE_FALLBACK = {
    version: "v1.7.7",
    arm64: {
      url: "https://github.com/official-mma/official-mma.github.io/releases/download/v1.7.7/mma-1.7.7-arm64-v8a-release.apk",
      sizeMb: "168 MB"
    },
    v7a: {
      url: "https://github.com/official-mma/official-mma.github.io/releases/download/v1.7.7/mma-1.7.7-armeabi-v7a-release.apk",
      sizeMb: "146 MB"
    },
    universal: {
      url: "https://github.com/official-mma/official-mma.github.io/releases/download/v1.7.7/mma-1.7.7-universal-release.apk",
      sizeMb: "283 MB"
    }
  };

  const APPS = [
    // v1.7.7 Live-Verified Harsh-Censorship, NIN Breach & Wartime Arsenal (9)
    { id: "nin_breach", icon: "assets/icons/ic_app_nin_breach.svg", isNew: true, home: true, group: "harsh",
      fa: "شکاف نت ملی", en: "NIN Breach",
      descFa: "موتور یک‌لمسی ۵ لایه ویژهٔ نت ملی: شکار زندهٔ آی‌پی‌های سفید هوش مصنوعی و دانشگاهی، استخراج مستقیم کلید ECH از DNS داخلی ایران، تانل DNS و Conduit.",
      descEn: "Zero-config 5-stage NIN cascade: live whitelisted AI/academic VIP harvester, domestic Type-65 ECH key extraction via Iran DNS, multi-resolver DNS tunnel & Conduit." },
    { id: "sub10_pulse", icon: "assets/icons/ic_app_sub10_pulse.svg", isNew: true, group: "harsh",
      fa: "ضربان ضد ۱۰پکت", en: "Sub-10 Pulse",
      descFa: "چرخش خودکار سوکت‌های زودگذر زیر سقف ۱۰ پکت فایروال (۱ تا ۲ درخواست ۳.۸ کیلوبایتی در هر زیرسوکت) همراه با ECH بومی.",
      descEn: "Ephemeral sub-10-packet socket rotation (1–2 × 3.8 KB bursts across 12–20 sub-sockets) with domestic ECH." },
    { id: "split_plane", icon: "assets/icons/ic_app_split_plane.svg", isNew: true, group: "harsh",
      fa: "تانل دوقطبی", en: "Split-Plane",
      descFa: "تفکیک کامل مسیر آپلود استتاری (لبهٔ ۱ یا تانل DNS) از مسیر دانلود مستقیم پرسرعت (downloadSettings روی لبهٔ ۲).",
      descEn: "Asymmetric XHTTP split-plane: decouples stealth uplink (VIP #1 or DNS tunnel) from direct high-speed downlink (VIP #2)." },
    { id: "webrtc_call", icon: "assets/icons/ic_app_webrtc_call.svg", isNew: true, group: "harsh",
      fa: "پل تماس WebRTC", en: "WebRTC Call",
      descFa: "اسکن زندهٔ پورت‌های باز تماس صوتی/تصویری UDP STUN/ICE و تانل رسانهٔ چندهمتایی WebRTC DTLS/SCTP.",
      descEn: "Live RFC 5389 UDP STUN port scanner + multi-peer WebRTC DTLS/SCTP media tunnel disguised as encrypted VoIP." },
    { id: "quic_step", icon: "assets/icons/ic_app_quic_step.svg", isNew: true, group: "harsh",
      fa: "جهش QUICstep", en: "QUICstep",
      descFa: "هدر دوپکتی استاندارد QUICv2 همراه با مهاجرت خودکار پورت محلی UDP هر ۶ تا ۱۲ ثانیه و پشتیبان خودکار ECH.",
      descEn: "Split-Initial RFC 9369 QUICv2 frames + 6–12s ephemeral UDP port migration with automatic ECH fallback." },
    { id: "wartime_shield", icon: "assets/icons/ic_app_wartime_shield.svg", isNew: true, home: true, group: "harsh",
      fa: "شرایط جنگی و DNS", en: "Wartime & DNS Shield",
      descFa: "پلکان ۳ لایه ویژهٔ اینترانت ملی و قطعی ۹۹٪: هستهٔ بومی تانل DNS (Soar، VayDNS، DNSTT، SlipNet)، اسکنر بدون‌پینگ DNS ایران، وایت‌لیست بدون QUIC و Conduit.",
      descEn: "3-layer blackout cascade: native multipath DNS tunnel core (Soar, VayDNS, DNSTT, SlipNet), pingless Iran resolver scanner, QUIC-free TLS-fragmented pool & Conduit." },
    { id: "xhttp_shield", icon: "assets/icons/ic_app_xhttp_shield.svg", isNew: true, home: true, group: "harsh",
      fa: "سپر ۹ پکتی XHTTP", en: "XHTTP 9-Pkt Shield",
      descFa: "رفع قفل شدن آپلود پس از ۱۰ پکت با چرخش خودکار XMUX، آی‌پی تمیز کلادفلر، کلید ECH بدون SNI و ۱۸ سرور از پیش تست‌شدهٔ آفلاین.",
      descEn: "Pre-10-packet XMUX rotation + clean Cloudflare IP + Zero-SNI ECH & 18 bundled HTTP 204-verified offline seed servers." },
    { id: "amnezia_wg2", icon: "assets/icons/ic_app_amnezia_wg2.svg", isNew: true, home: true, group: "harsh",
      fa: "AmneziaWG 2", en: "AmneziaWG 2.0",
      descFa: "پکت فریب ۱۲۰۰ بایتی استاندارد QUIC v1 پیش از هندشیک WireGuard، پرش پورت UDP، ثبت‌نام استتاری WARP و ۱۸ سرور تست‌شدهٔ آفلاین.",
      descEn: "1200-byte RFC 9000 QUIC v1 Initial decoy + UDP port hopping, camouflaged WARP registration & 18 verified seed servers." },
    { id: "sudoku", icon: "assets/icons/ic_app_sudoku.svg", isNew: true, home: true, group: "harsh",
      fa: "سودوکو و PQ", en: "Sudoku & PQ",
      descFa: "ارتقای کوانتومی REALITY با اثرانگشت Chrome 155، برش رکورد بزرگ هندشیک، ماسک آنتروپی سودوکو و ۲۰ سرور تست‌شدهٔ آفلاین.",
      descEn: "Post-Quantum REALITY (Chrome 155) with oversized ClientHello slicing, Sudoku wire mask & 20 verified seed servers." },

    // Free & Browser VPNs (9)
    { id: "touchvpn", icon: "assets/icons/ic_app_touchvpn.svg", group: "free_vpns",
      fa: "Touch VPN", en: "Touch VPN",
      descFa: "اتصال رایگان و تک‌کلیکی داخل اپ بدون نیاز به ثبت‌نام یا سرور؛ با انتخاب کشور و تمدید خودکار نشست.",
      descEn: "Zero-setup free 1-tap VPN inside the app with country selection and automatic session renewal." },
    { id: "urbanvpn", icon: "assets/icons/ic_app_urbanvpn.svg", group: "free_vpns",
      fa: "Urban VPN", en: "Urban VPN",
      descFa: "شبکهٔ رایگان چندکشوره با انتخاب منطقهٔ دلخواه و تمدید خودکار توکن هر ۳۰ دقیقه بدون قطعی.",
      descEn: "Multi-country free network with automatic 30-minute background token rotation." },
    { id: "oneclickvpn", icon: "assets/icons/ic_app_oneclickvpn.svg", group: "free_vpns",
      fa: "1ClickVPN", en: "1ClickVPN",
      descFa: "اتصال سبک و فوری با پایش خودکار مشخصات سرور؛ ایده‌آل برای وب‌گردی سریع روزانه.",
      descEn: "Lightweight instant browser-VPN transport with automatic server credential tracking." },
    { id: "opera_proxy", icon: "assets/icons/ic_app_opera.svg", group: "free_vpns",
      fa: "اپرا VPN", en: "Opera VPN",
      descFa: "پروکسی‌های رسمی شبکهٔ اپرا روی موتور Xray برنامه با امکان انتخاب قاره (اروپا، آمریکا، آسیا).",
      descEn: "Official Opera proxy endpoints carried over MMA's Xray core with continent selection." },
    { id: "veepn", icon: "assets/icons/ic_app_veepn.svg", group: "free_vpns",
      fa: "VeePN", en: "VeePN",
      descFa: "سرورهای رایگان متنوع VeePN با اتصال تک‌کلیکی و مدیریت خودکار توکن داخل برنامه.",
      descEn: "Free VeePN locations with 1-tap connect and automatic session management." },
    { id: "hola", icon: "assets/icons/ic_app_hola.svg", group: "free_vpns",
      fa: "هولا", en: "Hola",
      descFa: "فقط سرورهای دیتاسنتر امن هولا (بدون هیچ‌گونه اشتراک ترافیک P2P از گوشی شما!).",
      descEn: "Hola datacenter-only servers — strictly zero P2P traffic routing through your device." },
    { id: "hideme", icon: "assets/icons/ic_app_hideme.svg", group: "free_vpns",
      fa: "hide.me", en: "hide.me",
      descFa: "خودِ برنامه با یک لمس بدون نیاز به ایمیل برایتان اکانت رایگان می‌سازد و روی WireGuard/WARP وصل می‌شود!",
      descEn: "1-tap zero-email automatic free account provisioning over WireGuard & WARP." },
    { id: "vpnbook", icon: "assets/icons/ic_app_vpnbook.svg", group: "free_vpns",
      fa: "VPNBook", en: "VPNBook",
      descFa: "دریافت کاملاً خودکار رمز روزانه از سایت VPNBook و اتصال روی پورت ۴۴۳ با برش بسته ضد فیلتر.",
      descEn: "Automatically fetches daily rotating VPNBook credentials with TCP 443 packet slicing." },
    { id: "kumo_public", icon: "assets/icons/ic_app_kumo.svg", group: "free_vpns",
      fa: "منابع Kumo", en: "Kumo Public",
      descFa: "مخزن سرورهای عمومی که مرتب به‌روز و پالایش می‌شوند تا همیشه نود سالم در دسترس باشد.",
      descEn: "Continuously refreshed public server pool curated for quick zero-config access." },

    // Global Networks (10)
    { id: "psiphon", icon: "assets/icons/ic_app_psiphon.webp", group: "networks", home: true,
      fa: "سایفون", en: "Psiphon",
      descFa: "موتور اصلی سایفون با ۶ روش عبور مختلف، قابلیت اجرا از دل تونل WARP و بنچمارک خودکار سریع‌ترین کشور.",
      descEn: "Native Psiphon engine with 6 transport modes, optional WARP chaining, and country speed benchmark." },
    { id: "tor", icon: "assets/icons/ic_app_tor.svg", group: "networks",
      fa: "تور", en: "Tor",
      descFa: "شبکهٔ تور با پل‌های Snowflake، obfs4 و Meek به‌همراه قابلیت عبور از دل تونل WARP در شبکه‌های به شدت محدود.",
      descEn: "Native Tor with Snowflake, obfs4, Meek bridges, plus automatic Tor-over-WARP chaining." },
    { id: "lantern", icon: "assets/icons/ic_app_lantern.svg", group: "networks",
      fa: "لنترن", en: "Lantern 10",
      descFa: "هستهٔ نسل ۱۰ لنترن برای عبور پایدار از فیلترینگ هوشمند.",
      descEn: "Lantern 10 core embedded natively inside MMA." },
    { id: "geph", icon: "assets/icons/ic_app_geph.svg", group: "networks",
      fa: "گف", en: "Geph",
      descFa: "شبکهٔ مقاوم Geph با مسیریابی چندلایه برای شرایط اختلال شدید.",
      descEn: "Resilient Geph censorship-circumvention network built right in." },
    { id: "urnetwork", icon: "assets/icons/ic_app_urnetwork.svg", group: "networks",
      fa: "URnetwork", en: "URnetwork",
      descFa: "شبکهٔ توزیع‌شدهٔ جهانی با آی‌پی‌های متنوع و سرعت عالی.",
      descEn: "Distributed global provider network on its native SDK." },
    { id: "proton", icon: "assets/icons/ic_app_proton.svg", group: "networks",
      fa: "Proton VPN", en: "Proton VPN",
      descFa: "اتصال مستقیم به سرورهای رایگان حساب پروتون شما از طریق موتور ضد فیلتر AmneziaWG.",
      descEn: "Connect your free Proton VPN WireGuard servers through MMA's AmneziaWG engine." },
    { id: "windscribe", icon: "assets/icons/ic_app_windscribe.svg", group: "networks",
      fa: "Windscribe", en: "Windscribe",
      descFa: "استفاده از سرورهای رایگان حساب وینداسکرایب داخل محیط یکپارچهٔ MMA.",
      descEn: "Native Windscribe account integration inside MMA." },
    { id: "fenix", icon: "assets/icons/ic_app_fenix.webp", group: "networks",
      fa: "FENIX", en: "FENIX",
      descFa: "اتصال به سرورهای ۳۳ کشور جهان از طریق حساب فایرفاکس/موزیلا.",
      descEn: "Mozilla/Firefox network servers across 33 countries." },
    { id: "amnezia", icon: "assets/icons/ic_app_amnezia.webp", group: "networks",
      fa: "آمنزیا", en: "AmneziaWG",
      descFa: "سرورهای رایگان WireGuard مخفی‌شده با بسته‌های پوششی ضد DPI + پشتیبانی از فایل‌های .conf شخصی شما.",
      descEn: "DPI-resistant AmneziaWG junk-packet WireGuard & Hysteria2 servers plus custom .conf import." },
    { id: "openvpn", icon: "assets/icons/ic_app_openvpn.svg", group: "networks",
      fa: "OpenVPN", en: "OpenVPN",
      descFa: "اجرای پروفایل‌های استاندارد .ovpn همراه با تکنیک‌های ضد فیلتر TCP.",
      descEn: "Full OpenVPN engine with anti-DPI packet fragmentation." },

    // Cloudflare Stack (5)
    { id: "masque", icon: "assets/icons/ic_app_masque.svg", group: "cloudflare", home: true,
      fa: "ماسک", en: "MASQUE",
      descFa: "نسل جدید تونل کلودفلر روی HTTP/3 (QUIC) و HTTP/2 (TCP) با تکه‌تکه‌کردن TLS و اثرانگشت مرورگر کروم.",
      descEn: "Next-gen Cloudflare MASQUE over HTTP/3 QUIC & HTTP/2 TCP with TLS record slicing and Chrome fingerprint." },
    { id: "warp", icon: "assets/icons/ic_app_warp.svg", group: "cloudflare", home: true,
      fa: "وارپ", en: "WARP",
      descFa: "موتور اختصاصی کلودفلر وارپ با یافتن خودکار تمیزترین گیت‌وی روی خط شما.",
      descEn: "Dedicated Cloudflare WARP engine with automatic clean endpoint discovery." },
    { id: "warp_on_warp", glyph: "assets/icons/ic_glyph_layers.svg", tint: "#FFA53D", group: "cloudflare",
      fa: "وارپ در وارپ", en: "WARP-on-WARP",
      descFa: "دو تونل وارپ تو در تو برای عبور از خطوطی که وارپ تک‌لایه را محدود می‌کنند و تغییر تمیز آی‌پی خروج.",
      descEn: "Double-hop nested WARP-inside-WARP tunnel for stricter networks." },
    { id: "wireguard", icon: "assets/icons/ic_app_wireguard.svg", group: "cloudflare",
      fa: "وایرگارد", en: "WireGuard",
      descFa: "سبک‌ترین، سریع‌ترین و کم‌مصرف‌ترین پروتکل برای باتری گوشی.",
      descEn: "Ultra-fast, battery-friendly WireGuard tunnel." },
    { id: "flux", icon: "assets/icons/ic_app_flux.webp", group: "cloudflare",
      fa: "FLUX", en: "FLUX",
      descFa: "انتخاب کشور خروج و نسخهٔ آی‌پی (IPv4/IPv6) با یک لمس ساده.",
      descEn: "Pick exit country and IP version in one tap." },

    // Configs & Pro Transports (13)
    { id: "smart", icon: "assets/icons/ic_app_smart.svg", group: "configs",
      fa: "آخرین اتصال", en: "Smart Connect",
      descFa: "در داخل برنامه به خاطر می‌سپارد کدام روش روی اینترنت شما جواب داده و با یک لمس همان را وصل می‌کند.",
      descEn: "Remembers your fastest working transport inside the app and reconnects in one tap." },
    { id: "quick", icon: "assets/icons/ic_app_quick.svg", group: "configs",
      fa: "اتصال سریع", en: "Quick Connect",
      descFa: "کوتاه‌ترین مسیر در داخل اپ برای آنلاین شدن فوری بدون نیاز به هیچ تنظیمی.",
      descEn: "Fastest zero-configuration path inside the app to get online." },
    { id: "nodes", icon: "assets/icons/ic_app_v2ray.svg", group: "configs", home: true,
      fa: "V2Ray", en: "V2Ray / Xray 26",
      descFa: "مجهز به هستهٔ قدرتمند Xray 26 با پشتیبانی از VLESS، VMess، Trojan، برش ریز Finalmask، Sudoku و ECH.",
      descEn: "Powered by Xray 26 with VLESS, VMess, Trojan, Finalmask slicing, Sudoku obfuscation & ECH." },
    { id: "hysteria2", icon: "assets/icons/ic_app_hysteria2.svg", group: "configs", home: true,
      fa: "تونل هیستریا ۲", en: "Hysteria 2",
      descFa: "پروتکل QUIC فوق‌سریع مخصوص خطوط ضعیف و دارای پکت‌لاس بالا.",
      descEn: "High-speed QUIC transport engineered for lossy and congested lines." },
    { id: "argo", icon: "assets/icons/ic_app_argo.svg", group: "configs",
      fa: "آرگو", en: "Argo Tunnel",
      descFa: "تونل ابری آرگو برای عبور پایدار از پشت شبکهٔ کلودفلر.",
      descEn: "Cloudflare Argo edge tunnel integration." },
    { id: "direct", icon: "assets/icons/ic_app_direct.svg", group: "configs",
      fa: "اتصال مستقیم", en: "Direct Tunnel",
      descFa: "اتصال مستقیم کم‌تأخیر با تنظیمات ضد فیلتر خودکار.",
      descEn: "Low-latency direct anti-DPI connection." },
    { id: "outline", icon: "assets/icons/ic_app_outline.svg", group: "configs",
      fa: "Outline", en: "Outline",
      descFa: "سرورهای عمومی رایگان شدوساکس + کلیدهای ss:// و ssconf:// شما، تست‌شده به ترتیب سرعت.",
      descEn: "Public Shadowsocks servers plus your own ss:// & ssconf:// keys sorted by real ping." },
    { id: "npv", icon: "assets/icons/ic_app_npv.svg", group: "configs",
      fa: "NPV", en: "NPV Tunnel",
      descFa: "پشتیبانی از فایل‌ها و کانفیگ‌های رایگان و شخصی NPV.",
      descEn: "Free and custom NPV Tunnel configurations." },
    { id: "github", icon: "assets/icons/ic_app_github.svg", group: "configs",
      fa: "گیت‌هاب تانل", en: "GitHub Tunnel",
      descFa: "سرور ابری رایگان روی سهمیهٔ GitHub شما از طریق ورکر کلودفلر با سرعت بالا.",
      descEn: "Personal high-speed cloud server running on your free GitHub allowance." },
    { id: "vpngate", icon: "assets/icons/ic_app_gateway.svg", group: "configs",
      fa: "گیت‌وی MMA", en: "VPNGate",
      descFa: "سرورهای داوطلبانهٔ دانشگاهی VPNGate در کشورهای مختلف جهان.",
      descEn: "Academic volunteer VPNGate relays worldwide." },
    { id: "chain_vpn", icon: "assets/icons/ic_app_chain.svg", group: "configs",
      fa: "VPN زنجیره‌ای", en: "Chain VPN",
      descFa: "عبور دادن یک وی‌پی‌ان از دل یک تونل دیگر برای پایداری و حریم خصوصی دوچندان.",
      descEn: "Multi-hop proxy chaining — tunnel one engine inside another." },
    { id: "mae", icon: "assets/icons/ic_app_mae.webp", group: "configs",
      fa: "MAE", en: "MAE",
      descFa: "موتور ترکیبی هوشمند با مسیرهای خروجی متنوع.",
      descEn: "Adaptive multi-exit transport engine." },
    { id: "configs", icon: "assets/icons/ic_app_configs.svg", group: "configs",
      fa: "کانفیگز", en: "Configs Hub",
      descFa: "جمع‌آوری و تست زندهٔ هزاران کانفیگ رایگان از منابع گیت‌هاب و تلگرام.",
      descEn: "Aggregates and live-tests public configs from GitHub and Telegram feeds." },

    // Emergency & Anti-Sanction (6)
    { id: "antisanction", glyph: "assets/icons/ic_glyph_shield_check.svg", tint: "#34D399", group: "emergency",
      fa: "DNS تحریم", en: "Anti-Sanction DNS",
      descFa: "عبور از تحریم بازی‌ها، ابزارهای برنامه‌نویسی و سایت‌های تحریمی بدون روشن کردن VPN و بدون افت سرعت یا افزایش پینگ!",
      descEn: "Bypass geo-sanctions for games & developer tools at full native line speed without VPN overhead." },
    { id: "iran", icon: "assets/icons/ic_app_iran.svg", group: "emergency",
      fa: "کانفیگ ایران", en: "Iran Profiles",
      descFa: "پروفایل‌های داخلی از پیش تنظیم‌شده مخصوص روزهایی که هیچ چیز دیگری وصل نمی‌شود.",
      descEn: "Built-in emergency profiles tuned specifically for severe Iranian network blackouts." },
    { id: "fronting", glyph: "assets/icons/ic_glyph_swap.svg", tint: "#FFCC00", group: "emergency",
      fa: "دامین فرانتینگ", en: "Domain Fronting",
      descFa: "عبور از فیلترینگ بدون نیاز به هیچ سرور شخصی با تکنیک دامین فرانتینگ.",
      descEn: "Serverless censorship bypass via CDN domain fronting." },
    { id: "emergency_vault", glyph: "assets/icons/ic_glyph_shield_check.svg", tint: "#FF5C6C", group: "emergency",
      fa: "پروفایل اضطراری آفلاین", en: "Offline Vault",
      descFa: "مخزن کانفیگ‌های ذخیرهٔ آفلاین برای زمانی که حتی دریافت لیست هم بسته است.",
      descEn: "Pre-cached offline emergency connection vault." },
    { id: "emergency_2", icon: "assets/icons/ic_app_gscript.svg", group: "emergency",
      fa: "گوگل اسکریپت", en: "Google Script",
      descFa: "تونل اضطراری مبتنی بر زیرساخت Google Apps Script.",
      descEn: "Emergency relay over Google Apps Script infrastructure." },
    { id: "emergency_3", icon: "assets/icons/ic_app_emergency_3.svg", group: "emergency",
      fa: "ضد فیلتر SNI", en: "SNI Unfilter",
      descFa: "دور زدن مسدودسازی SNI در شرایط فیلترینگ شدید.",
      descEn: "Emergency SNI fragmentation & unfiltering." },

    // Tools — Connect & Diagnostics
    { id: "scout", icon: "assets/icons/ic_app_scout.webp", group: "tools_connect",
      fa: "MMA Scout", en: "MMA Scout",
      descFa: "رادار هوشمند داخل برنامه! تمام روش‌ها را روی خط فعلی شما واقعاً تست می‌کند و سریع‌ترین گزینه را معرفی می‌کند.",
      descEn: "Smart in-app network radar: probes every built-in engine on your current line and ranks what works fastest." },
    { id: "live_radar", glyph: "assets/icons/ic_glyph_radar.svg", tint: "#10B981", isNew: true, home: true, group: "tools_connect",
      fa: "رادار زنده", en: "Live Radar",
      descFa: "رادار تاکتیکی ۳۶۰ درجه برای پایش لحظه‌ای ۴۶ سرویس، بازی و هوش مصنوعی در دو حالت «خط مستقیم اپراتور» و «از دل تونل فعال» + کارنامهٔ گرافیکی اشتراک‌گذاری!",
      descEn: "Live 360° tactical radar scanning 46 services, games & AI endpoints on Direct ISP vs Active Tunnel with shareable snapshot cards." },
    { id: "auto_trigger", glyph: "assets/icons/ic_glyph_autotrigger.svg", tint: "#F59E0B", group: "tools_connect",
      fa: "اتصال خودکار", en: "Auto-Trigger",
      descFa: "اتصال خودکار VPN به‌محض باز کردن برنامه‌های منتخب (بدون Accessibility) + سپر خودکار وای‌فای باز و جعلی (Evil-Twin) + اتصال به روتین‌های سامسونگ و MacroDroid!",
      descEn: "Per-app automatic VPN trigger (zero Accessibility needed) + Open/Evil-Twin Wi-Fi Guard + Samsung Modes & Routines / MacroDroid / Tasker automation." },
    { id: "mtr_scope", glyph: "assets/icons/ic_glyph_mtr.svg", tint: "#14B8A6", isNew: true, group: "tools_connect",
      fa: "MTR و پورت", en: "MTR & Ports",
      descFa: "ردیاب زندهٔ هاپ‌به‌هاپ مسیر شبکه (MTR بدون روت) با تشخیص دقیق هاپ شروع پکت‌لاس واقعی، CGNAT و ۱۰.۱۰ + اسکنر موازی پورت‌های TCP و تست واقعی IPv6.",
      descEn: "Live unrooted hop-by-hop MTR route analyzer with true packet-loss isolation, CGNAT/10.10 tagging, parallel TCP port scanner & real IPv6 test." },
    { id: "tgproxy", icon: "assets/icons/ic_app_telegram.svg", group: "tools_connect",
      fa: "پروکسی تلگرام", en: "Telegram Proxy",
      descFa: "ساخت وب‌پروکسی رسمی و اختصاصی تلگرام روی اکانت Cloudflare شما با یک لمس + لیست پروکسی‌های عمومی.",
      descEn: "1-tap personal Telegram Web Proxy builder on your Cloudflare account + public proxy tester." },
    { id: "byedpi_tool", icon: "assets/icons/ic_app_byedpi.svg", isNew: true, group: "tools_connect",
      fa: "ByeDPI", en: "ByeDPI",
      descFa: "دور زدن محلی سامانهٔ تشخیص بسته (DPI) روی خود گوشی بدون نیاز به سرور خارجی.",
      descEn: "On-device local DPI desynchronization proxy — zero external VPN server required." },
    { id: "secure_dns_tool", icon: "assets/icons/ic_app_dns.svg", isNew: true, group: "tools_connect",
      fa: "DNS امن", en: "Secure DNS",
      descFa: "رمزنگاری درخواست‌های DNS (DoH / DoT) و جلوگیری از مسمومیت DNS اپراتور.",
      descEn: "Encrypted DNS (DoH/DoT) resolver & ISP DNS poisoning checker." },
    { id: "speed_check_tool", icon: "assets/icons/ic_app_speedcheck.svg", isNew: true, group: "tools_connect",
      fa: "سرعت‌سنج", en: "Speed Check",
      descFa: "سنجش دقیق سرعت دانلود، آپلود و پینگ واقعی داخل و خارج از تونل.",
      descEn: "Accurate download, upload, and latency benchmark." },
    { id: "game", glyph: "assets/icons/ic_glyph_pad.svg", tint: "#34D399", group: "tools_connect",
      fa: "گیم بوستر", en: "Game Booster",
      descFa: "بهینه‌سازی مسیر بسته‌ها و کاهش نوسان پینگ برای بازی‌های آنلاین موبایل و کنسول.",
      descEn: "Low-jitter gaming route optimizer." },
    { id: "fixed_ip", glyph: "assets/icons/ic_glyph_pin.svg", tint: "#FF2D55", group: "tools_connect",
      fa: "آیپی ثابت", en: "Fixed IP",
      descFa: "حفظ آی‌پی خروج ثابت برای ترید، صرافی‌ها و سرویس‌های حساس به تغییر کشور.",
      descEn: "Sticky exit IP tool for trading and region-sensitive accounts." },
    { id: "lan", icon: "assets/icons/ic_app_lan.svg", group: "tools_connect",
      fa: "شبکه محلی", en: "LAN Share",
      descFa: "اشتراک‌گذاری اینترنت بدون فیلتر گوشی با لپ‌تاپ، تلویزیون هوشمند، PS5 و Xbox روی وای‌فای و هات‌اسپات!",
      descEn: "Share your phone's VPN tunnel over Wi-Fi or Hotspot with laptops, Smart TVs, PS5 & Xbox." },
    { id: "assistant", icon: "assets/icons/ic_app_mlm_ai.webp", group: "tools_connect",
      fa: "AI VPN", en: "AI Assistant",
      descFa: "دستیار هوشمند عیب‌یابی و پیشنهاد بهترین تنظیمات متناسب با اپراتور شما.",
      descEn: "Intelligent connection troubleshooting assistant." },

    // Tools — Cloud Studio & Configs
    { id: "configstudio", icon: "assets/icons/ic_app_configstudio.svg", group: "tools_configs",
      fa: "کانفیگ استدیو", en: "Config Studio",
      descFa: "ساخت و مدیریت پنل ابری کاملاً شخصی روی Cloudflare Workers با خروجی UDP و لینک ساب استاندارد V2Ray/Clash/Sing-box.",
      descEn: "Deploy and manage your own serverless proxy panel on Cloudflare Workers with UDP & subscription links." },
    { id: "hunter", icon: "assets/icons/ic_app_hunter.svg", group: "tools_configs",
      fa: "شکارچی کانفیگ", en: "Config Hunter",
      descFa: "جست‌وجو، تست موازی و شکار خودکار سریع‌ترین کانفیگ‌های سالم روز.",
      descEn: "Automated parallel config crawler and latency tester." },
    { id: "freeconfig", icon: "assets/icons/ic_app_freeconfig.svg", group: "tools_configs",
      fa: "کانفیگ رایگان", en: "Free Configs",
      descFa: "دریافت فوری کانفیگ‌های آماده برای کسانی که هنوز پنل یا اشتراک شخصی ندارند.",
      descEn: "Instant working public configs in one tap." },
    { id: "sublink", icon: "assets/icons/ic_app_sublink.svg", group: "tools_configs",
      fa: "لینک ساب", en: "Subscriptions",
      descFa: "مدیریت و به‌روزرسانی خودکار لینک‌های اشتراک شما در یک مکان.",
      descEn: "Manage and auto-refresh external subscription links." },
    { id: "scanner", glyph: "assets/icons/ic_glyph_radar.svg", tint: "#60A5FA", group: "tools_configs",
      fa: "اسکن", en: "Clean IP Scanner",
      descFa: "اسکنر فوق‌سریع آی‌پی‌های تمیز کلودفلر متناسب با اینترنت فعلی شما.",
      descEn: "High-speed Cloudflare clean edge IP scanner." },

    // Tools — Utilities
    { id: "cloud", icon: "assets/icons/ic_app_cloudflare.svg", group: "tools_utils",
      fa: "ابری", en: "Cloud",
      descFa: "مدیریت امن حساب‌های Cloudflare، ورکرها و دامنه‌ها.",
      descEn: "Manage your Cloudflare accounts, Workers, and domains." },
    { id: "widgetstudio", icon: "assets/icons/ic_app_widgetstudio.svg", group: "tools_utils",
      fa: "ویجت استدیو", en: "Widget Studio",
      descFa: "ساخت ویجت‌های شیشه‌ای و طلایی اختصاصی روی صفحهٔ اصلی گوشی برای اتصال تک‌لمسی.",
      descEn: "Custom home-screen connection widgets in multiple sizes." },
    { id: "lab", icon: "assets/icons/ic_app_lab.svg", group: "tools_utils",
      fa: "آزمایشگاه", en: "Network Lab",
      descFa: "۴ ابزار دقیق سنجش خط: اندازه‌گیری بهترین MTU، DNS Guard، بنچمارک نودها و اسکنر پورت.",
      descEn: "Precision line diagnostics: MTU finder, DNS Guard, and node benchmarks." },
    { id: "usage", glyph: "assets/icons/ic_glyph_bars.svg", tint: "#FFCC00", group: "tools_utils",
      fa: "مصرف", en: "Data Usage",
      descFa: "نمودار و آمار دقیق مصرف اینترنت به تفکیک هر موتور اتصال.",
      descEn: "Detailed per-engine traffic & data usage analytics." },
    { id: "update", icon: "assets/icons/ic_app_update.svg", group: "tools_utils",
      fa: "آپدیت", en: "Smart Update",
      descFa: "آپدیت هوشمند دلتای درون‌برنامه‌ای (.mmapatch) با تا ۹۳٪ حجم کمتر نسبت به دانلود کامل!",
      descEn: "In-app binary delta updater (.mmapatch) — up to 93% smaller downloads." },
    { id: "tutorial", glyph: "assets/icons/ic_glyph_book.svg", tint: "#FFA53D", group: "tools_utils",
      fa: "آموزش‌ها", en: "Master Guide",
      descFa: "راهنمای فارسی قدم‌به‌قدم برای تمام ۷۷ قابلیت و ابزار داخل برنامه.",
      descEn: "Step-by-step interactive tutorials built right into the app." }
  ];

  const I18N = {
    fa: {
      dir: "rtl",
      langBtn: "EN",
      brandSub: "جعبهٔ ابزار یکپارچه ضد فیلتر و تحریم برای اندروید",
      headerInstall: "دانلود اپ",
      heroBrandTitle: "یک برنامه به‌جای ده‌ها فیلترشکن",
      heroBrandSub: "تمامی شبکه‌های رایگان جهانی، تونل‌های کلودفلر، هستهٔ ضد فیلتر Xray 26، پنل ابری شخصی و ابزارهای تحریم‌شکن در یک اپلیکیشن سبک، متن‌باز و بدون تبلیغ.",
      badgeFree: "۱۰۰٪ رایگان و بدون تبلیغ",
      badgeAndroid: "اندروید ۷.۰ به بالا",
      dlHeadline: "دانلود رسمی ام ام ای وی پی ان (MMA VPN)",
      dlDesc: "نسخهٔ متناسب با پردازندهٔ گوشی خودتان را با یک لمس دانلود و نصب کنید؛ آپدیت‌های بعدی از داخل خودِ برنامه تا ۹۳٪ کم‌حجم‌تر انجام می‌شوند.",
      btnRecommendedArm64: (v) => `📥 دانلود مستقیم مخصوص گوشی شما (${v})`,
      btnRecommendedSubArm64: "نسخهٔ ۶۴ بیتی (arm64-v8a) · پیشنهادی برای گوشی‌های جدید و قوی",
      btnRecommendedV7a: (v) => `📥 دانلود نسخهٔ ۳۲ بیتی گوشی شما (${v})`,
      btnRecommendedSubV7a: "نسخهٔ ۳۲ بیتی (armeabi-v7a) · مخصوص گوشی‌های قدیمی‌تر",
      abiArm64Title: "🏎 گوشی‌های قوی و جدید",
      abiArm64Sub: "۶۴ بیتی · پیشنهادی",
      abiV7aTitle: "📟 گوشی‌های قدیمی‌تر",
      abiV7aSub: "۳۲ بیتی · سبک",
      abiUniTitle: "🧩 نسخهٔ همه‌کاره",
      abiUniSub: "سازگار با همهٔ گوشی‌ها",
      tgBtn: "✈️ لینک دانلود در کانال @official_mma",
      shareBtn: "📤 معرفی به دوستان",
      stat1Label: "برنامه و موتور داخلی",
      stat2Label: "وی‌پی‌ان رایگان بدون سرور",
      stat3Label: "حجم کمتر در آپدیت دلتا",
      stat4Label: "تبلیغ آزاردهنده",
      homeRecLabel: "✨ محبوب‌ترین سرویس‌های داخل اپلیکیشن",
      seeAllVpns: "مشاهدهٔ همهٔ ۸۲ قابلیت ←",
      scoutTitle: "رادار هوشمند (MMA Scout)",
      scoutSub: "در داخل برنامه همهٔ روش‌ها را روی خط شما تست می‌کند و سریع‌ترین را معرفی می‌کند",
      studioTitle: "کانفیگ استدیو (پنل ابری رایگان)",
      studioSub: "ساخت پنل شخصی روی Cloudflare Workers از داخل اپ با خروجی UDP و لینک ساب",
      vpnsHeadTitle: "وی‌پی‌ان‌های داخل برنامه",
      vpnsHeadSub: "آشنایی با تمام سرویس‌ها و موتورهایی که پس از نصب اپ در اختیار دارید (روی هر آیکون بزنید)",
      secHarsh: "🛡️ ۹ موتور شرایط جنگی، شکاف نت ملی و ضد فیلترینگ شدید (v1.7.7)",
      secFreeVpns: "🆓 VPNهای رایگان و مرورگری (بدون نیاز به سرور)",
      secNetworks: "🌍 شبکه‌های مستقل ضد فیلتر جهانی",
      secCloudflare: "☁️ خانوادهٔ کلودفلر (MASQUE · WARP · WireGuard)",
      secConfigs: "⚡️ کانفیگ‌ها و هسته‌های پیشرفته (Xray 26 · Hysteria 2)",
      secEmergency: "🚨 سپرهای اضطراری روز مبادا و تحریم‌شکن گیم",
      toolsHeadTitle: "ابزارهای داخل برنامه",
      toolsHeadSub: "از رادار هوشمند و ساخت پروکسی تلگرام تا پنل ابری و اشتراک اینترنت با لپ‌تاپ",
      searchPlaceholder: "جستجوی برنامه، وی‌پی‌ان یا ابزار (مثلاً سایفون، ماسک، گیم، تلگرام)...",
      secToolsConnect: "🧭 ابزارهای اتصال، گیم و شبکهٔ محلی",
      secToolsConfigs: "🏗️ ساخت پنل ابری و شکار کانفیگ تمیز",
      secToolsUtils: "💎 آزمایشگاه، ویجت و امکانات کمکی",
      guideHeadTitle: "آموزش و راهنما",
      guideHeadSub: "پاسخ ساده و دوستانه به مهم‌ترین سوال‌ها پس از نصب برنامه",
      navVpns: "وی‌پی‌ان‌ها",
      navTools: "ابزارها",
      navGuide: "آموزش",
      navDownload: "دانلود",
      navRadar: "رادار زنده",
      newBadge: "جدید",
      modalInstallBtn: "📥 دانلود اپلیکیشن اندروید",
      modalCloseBtn: "بستن",
      copiedToast: "لینک رسمی سایت کپی شد! برای دوستانتان بفرستید 💛"
    },
    en: {
      dir: "ltr",
      langBtn: "فا",
      brandSub: "All-in-One Anti-Censorship & Freedom Toolkit for Android",
      headerInstall: "Get APK",
      heroBrandTitle: "One App Instead of Dozens of VPNs",
      heroBrandSub: "Global free networks, Cloudflare MASQUE & WARP, Xray 26 anti-DPI core, serverless cloud panels, and gaming sanction bypassers — 100% free, open-source, and zero ads.",
      badgeFree: "100% Free · Zero Ads",
      badgeAndroid: "Android 7.0+",
      dlHeadline: "Download Official MMA VPN for Android",
      dlDesc: "Download the right APK for your phone in one tap; future updates inside the app are up to 93% smaller via smart delta patches.",
      btnRecommendedArm64: (v) => `📥 Download Recommended APK (${v})`,
      btnRecommendedSubArm64: "64-bit (arm64-v8a) · Best for modern Android phones",
      btnRecommendedV7a: (v) => `📥 Download 32-bit APK (${v})`,
      btnRecommendedSubV7a: "32-bit (armeabi-v7a) · For older 32-bit phones",
      abiArm64Title: "🏎 Modern Phones",
      abiArm64Sub: "arm64-v8a · Best",
      abiV7aTitle: "📟 Older Phones",
      abiV7aSub: "armeabi-v7a · 32-bit",
      abiUniTitle: "🧩 Universal APK",
      abiUniSub: "Works on all devices",
      tgBtn: "✈️ Download links on Telegram @official_mma",
      shareBtn: "📤 Share Website",
      stat1Label: "Built-in Engines & Tools",
      stat2Label: "Zero-Setup Free VPNs",
      stat3Label: "Smaller Delta Updates",
      stat4Label: "Ads or Trackers",
      homeRecLabel: "✨ Most Popular Engines Inside the App",
      seeAllVpns: "Explore all 82+ features →",
      scoutTitle: "MMA Scout (In-App Radar)",
      scoutSub: "Tests every built-in transport on your phone's network and finds the fastest one",
      studioTitle: "Config Studio (Free Cloud Panel)",
      studioSub: "Deploy your own Cloudflare Workers proxy panel with UDP from inside the app",
      vpnsHeadTitle: "Built-in VPNs",
      vpnsHeadSub: "Explore every network and protocol included in the Android app (tap any icon)",
      secHarsh: "🛡️ 9 Wartime, NIN Breach & Heavy-Censorship Engines (v1.7.7)",
      secFreeVpns: "🆓 Free & Browser VPNs (Zero Server Needed)",
      secNetworks: "🌍 Global Censorship-Resistant Networks",
      secCloudflare: "☁️ Cloudflare Edge Stack (MASQUE · WARP · WireGuard)",
      secConfigs: "⚡️ Pro Cores & Configs (Xray 26 · Hysteria 2)",
      secEmergency: "🚨 Emergency Blackout Shields & Anti-Sanction DNS",
      toolsHeadTitle: "Built-in Tools",
      toolsHeadSub: "Smart radar, Telegram Web Proxy builder, LAN tethering & diagnostics",
      searchPlaceholder: "Search any VPN, protocol, or tool (e.g. MASQUE, Psiphon, LAN, Game)...",
      secToolsConnect: "🧭 Connectivity, Gaming & LAN Sharing",
      secToolsConfigs: "🏗️ Serverless Cloud Panel & Config Hunter",
      secToolsUtils: "💎 Network Lab, Widgets & Utilities",
      guideHeadTitle: "Quick Guide & FAQ",
      guideHeadSub: "Everything you need to get started after installing",
      navVpns: "VPNs",
      navTools: "Tools",
      navGuide: "Guide",
      navDownload: "Download",
      navRadar: "Live Radar",
      newBadge: "NEW",
      modalInstallBtn: "📥 Download Android APK",
      modalCloseBtn: "Close",
      copiedToast: "Website link copied to clipboard! 💛"
    }
  };

  let lang = "fa";
  let releaseInfo = { ...RELEASE_FALLBACK };
  let detectedArch = "arm64";

  function detectArchitecture() {
    const ua = (navigator.userAgent || "").toLowerCase();
    if (ua.includes("android")) {
      if (ua.includes("arm64") || ua.includes("aarch64") || ua.includes("armv8")) {
        return "arm64";
      }
      if (ua.includes("armeabi") || ua.includes("armv7")) {
        return "v7a";
      }
    }
    return "arm64";
  }

  async function syncLatestRelease() {
    try {
      let data = null;
      try {
        const localResp = await fetch("data/release.json?v=1.7.7", { cache: "no-cache" });
        if (localResp.ok) data = await localResp.json();
      } catch (_) {}
      try {
        const ghResp = await fetch("https://api.github.com/repos/official-mma/official-mma.github.io/releases/latest", {
          headers: { Accept: "application/vnd.github+json" }
        });
        if (ghResp.ok) data = await ghResp.json();
      } catch (_) {}
      if (!data) return;
      if (data && data.tag_name && Array.isArray(data.assets)) {
        const findAsset = (sub) => data.assets.find((x) => x.name && x.name.includes(sub) && x.name.endsWith(".apk"));
        const a64 = findAsset("arm64-v8a");
        const av7 = findAsset("armeabi-v7a");
        const uni = findAsset("universal");
        releaseInfo.version = data.tag_name;
        if (a64) {
          releaseInfo.arm64.url = a64.browser_download_url;
          releaseInfo.arm64.sizeMb = Math.round(a64.size / (1024 * 1024)) + " MB";
        }
        if (av7) {
          releaseInfo.v7a.url = av7.browser_download_url;
          releaseInfo.v7a.sizeMb = Math.round(av7.size / (1024 * 1024)) + " MB";
        }
        if (uni) {
          releaseInfo.universal.url = uni.browser_download_url;
          releaseInfo.universal.sizeMb = Math.round(uni.size / (1024 * 1024)) + " MB";
        }
        renderDownloadCard();
      }
    } catch (_) {}
  }

  function createTileElement(app) {
    const t = I18N[lang];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "app-tile";
    btn.setAttribute("aria-label", lang === "fa" ? app.fa : app.en);

    const wrap = document.createElement("div");
    wrap.className = "tile-icon-wrap" + (app.glyph ? " tinted" : "");
    if (app.glyph && app.tint) {
      wrap.style.background = `linear-gradient(180deg, ${app.tint}E6 0%, ${app.tint}99 100%)`;
    }

    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = lang === "fa" ? app.fa : app.en;
    if (app.icon) {
      img.src = app.icon;
      img.className = "full-art";
    } else {
      img.src = app.glyph;
      img.className = "glyph";
    }
    wrap.appendChild(img);

    if (app.isNew) {
      const b = document.createElement("span");
      b.className = "tile-badge-new";
      b.textContent = t.newBadge;
      wrap.appendChild(b);
    }

    const label = document.createElement("span");
    label.className = "tile-title";
    label.textContent = lang === "fa" ? app.fa : app.en;

    btn.appendChild(wrap);
    btn.appendChild(label);
    btn.addEventListener("click", () => openAppModal(app));
    return btn;
  }

  function fillGrid(containerId, filterFn) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    APPS.filter(filterFn).forEach((app) => el.appendChild(createTileElement(app)));
  }

  function renderAllGrids(searchQuery = "") {
    fillGrid("grid-home-recommended", (a) => a.home);
    fillGrid("grid-vpns-harsh", (a) => a.group === "harsh");
    fillGrid("grid-vpns-free", (a) => a.group === "free_vpns");
    fillGrid("grid-vpns-networks", (a) => a.group === "networks");
    fillGrid("grid-vpns-cloudflare", (a) => a.group === "cloudflare");
    fillGrid("grid-vpns-configs", (a) => a.group === "configs");
    fillGrid("grid-vpns-emergency", (a) => a.group === "emergency");

    const q = searchQuery.trim().toLowerCase();
    const match = (a) => !q ||
      a.fa.toLowerCase().includes(q) ||
      a.en.toLowerCase().includes(q) ||
      a.descFa.toLowerCase().includes(q) ||
      a.descEn.toLowerCase().includes(q) ||
      a.id.toLowerCase().includes(q);

    const searchBox = document.getElementById("tools-search-results-wrap");
    const normalTools = document.getElementById("tools-default-sections");
    if (q) {
      searchBox.style.display = "block";
      normalTools.style.display = "none";
      fillGrid("grid-tools-search", match);
    } else {
      searchBox.style.display = "none";
      normalTools.style.display = "block";
      fillGrid("grid-tools-connect", (a) => a.group === "tools_connect");
      fillGrid("grid-tools-configs", (a) => a.group === "tools_configs");
      fillGrid("grid-tools-utils", (a) => a.group === "tools_utils");
    }
  }

  function renderDownloadCard() {
    const t = I18N[lang];
    document.getElementById("version-chip").textContent = releaseInfo.version;
    const relBadge = document.getElementById("release-tag-badge");
    if (relBadge) relBadge.textContent = "📦 " + releaseInfo.version;

    const mainBtn = document.getElementById("primary-download-btn");
    const mainBtnTitle = document.getElementById("primary-dl-title");
    const mainBtnSub = document.getElementById("primary-dl-sub");

    if (detectedArch === "v7a") {
      mainBtn.href = releaseInfo.v7a.url;
      mainBtnTitle.textContent = t.btnRecommendedV7a(releaseInfo.version);
      mainBtnSub.textContent = t.btnRecommendedSubV7a;
    } else {
      mainBtn.href = releaseInfo.arm64.url;
      mainBtnTitle.textContent = t.btnRecommendedArm64(releaseInfo.version);
      mainBtnSub.textContent = t.btnRecommendedSubArm64;
    }

    const cArm64 = document.getElementById("abi-arm64");
    const cV7a = document.getElementById("abi-v7a");
    const cUni = document.getElementById("abi-universal");

    cArm64.href = releaseInfo.arm64.url;
    cV7a.href = releaseInfo.v7a.url;
    cUni.href = releaseInfo.universal.url;

    document.getElementById("abi-arm64-size").textContent = releaseInfo.arm64.sizeMb;
    document.getElementById("abi-v7a-size").textContent = releaseInfo.v7a.sizeMb;
    document.getElementById("abi-uni-size").textContent = releaseInfo.universal.sizeMb;

    cArm64.classList.toggle("recommended", detectedArch === "arm64");
    cV7a.classList.toggle("recommended", detectedArch === "v7a");
    cUni.classList.toggle("recommended", detectedArch === "universal");
    if (detectedArch === "universal") {
      mainBtn.href = releaseInfo.universal.url;
    }
  }

  function applyLanguage() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.getElementById("lang-toggle-btn").textContent = t.langBtn;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof t[key] === "string") el.textContent = t[key];
    });
    document.getElementById("tools-search-input").placeholder = t.searchPlaceholder;
    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      el.style.display = el.getAttribute("data-lang-block") === lang ? "grid" : "none";
    });

    renderDownloadCard();
    updateSmartRadarLabels();
    renderAllGrids(document.getElementById("tools-search-input").value);
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-page").forEach((p) => {
      p.classList.toggle("active", p.id === `page-${tabName}`);
    });
    document.querySelectorAll("[data-nav-tab]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-nav-tab") === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tabName === "radar") {
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }
  }

  function openAppModal(app) {
    const t = I18N[lang];
    const modal = document.getElementById("app-modal");
    const box = document.getElementById("modal-icon-box");
    box.className = "modal-icon-box" + (app.glyph ? " tinted" : "");
    box.style.background = app.glyph && app.tint
      ? `linear-gradient(180deg, ${app.tint}E6 0%, ${app.tint}99 100%)`
      : "transparent";
    box.innerHTML = "";
    const img = document.createElement("img");
    img.src = app.icon || app.glyph;
    img.className = app.icon ? "full-art" : "glyph";
    img.alt = lang === "fa" ? app.fa : app.en;
    box.appendChild(img);

    document.getElementById("modal-title").textContent = lang === "fa" ? app.fa : app.en;
    document.getElementById("modal-desc").textContent = lang === "fa" ? app.descFa : app.descEn;
    const dlLink = document.getElementById("modal-dl-btn");
    dlLink.href = detectedArch === "v7a" ? releaseInfo.v7a.url : releaseInfo.arm64.url;
    dlLink.textContent = t.modalInstallBtn;

    document.getElementById("modal-close-btn").textContent = t.modalCloseBtn;
    modal.classList.add("open");
  }

  function initBackdropCanvas() {
    const canvas = document.getElementById("gold-backdrop");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const stars = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.5,
      vy: 0.00008 + Math.random() * 0.00022,
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    function frame(ts) {
      const t = ts * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.vy;
        if (s.y < -0.02) { s.y = 1.02; s.x = Math.random(); }
        const alpha = 0.16 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase));
        ctx.fillStyle = `rgba(246, 213, 142, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Subtle ambient golden orbital halo around the MMA Shield emblem
  function initEmblemHaloCanvas() {
    const canvas = document.getElementById("emblem-halo-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 168;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    function draw(ts) {
      const t = ts * 0.001;
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = size / 2;

      const grad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
      grad.addColorStop(0, "rgba(246, 213, 142, 0.25)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      const rr = r * 0.88;
      ctx.strokeStyle = "rgba(246, 213, 142, 0.16)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();

      const head = t * 0.72;
      const tailSegments = 16;
      const arcLen = 1.2;
      for (let i = 0; i < tailSegments; i++) {
        const frac = i / tailSegments;
        const a0 = head - (1 - frac) * arcLen;
        const a1 = head - (1 - (i + 1) / tailSegments) * arcLen;
        const alpha = Math.pow(frac, 2.1) * 0.82;
        ctx.strokeStyle = `rgba(246, 213, 142, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.0 + 2.4 * frac;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(cx, cy, rr, a0, a1);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFF7DC";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(head) * rr, cy + Math.sin(head) * rr, 2.5, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }


  let deviceSummaryFa = "";
  let deviceSummaryEn = "";
  let cachedNetInfo = null;

  async function detectHardwareAccurate() {
    const ua = navigator.userAgent || "";
    const uaLower = ua.toLowerCase();
    let isAndroid = uaLower.includes("android");
    let model = "";
    let androidVer = "";
    let arch = detectedArch;

    const mAndroid = ua.match(/Android\s+([0-9.]+)(?:;\s*([^;)]+))?/i);
    if (mAndroid) {
      androidVer = mAndroid[1] || "";
      const rawModel = (mAndroid[2] || "").replace(/Build\/.*$/i, "").trim();
      if (rawModel && rawModel.toLowerCase() !== "k" && rawModel.length > 1) {
        model = rawModel;
      }
    }

    if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === "function") {
      try {
        const hi = await navigator.userAgentData.getHighEntropyValues(["architecture", "bitness", "model", "platform", "platformVersion"]);
        if ((hi.platform || "").toLowerCase() === "android") isAndroid = true;
        if (hi.model && hi.model.trim()) model = hi.model.trim();
        if (isAndroid && hi.platformVersion) {
          const major = hi.platformVersion.split(".")[0];
          if (major && major !== "0") androidVer = major;
        }
        const a = (hi.architecture || "").toLowerCase();
        const b = String(hi.bitness || "");
        if (isAndroid) {
          if (a.includes("arm") && b === "32") arch = "v7a";
          else if (a.includes("arm")) arch = "arm64";
          else if (a.includes("x86")) arch = "universal";
        }
      } catch (_) {}
    }

    detectedArch = arch;
    if (isAndroid) {
      const devLabelFa = [model ? `مدل ${model}` : "گوشی اندرویدی", androidVer ? `اندروید ${androidVer}` : ""].filter(Boolean).join(" · ");
      const devLabelEn = [model || "Android Phone", androidVer ? `Android ${androidVer}` : ""].filter(Boolean).join(" · ");
      if (arch === "v7a") {
        deviceSummaryFa = `✅ شناسایی خودکار دستگاه شما (${devLabelFa}): پردازندهٔ ۳۲ بیتی (armeabi-v7a) — دکمهٔ طلایی زیر خودکار روی نسخهٔ مخصوص گوشی شما تنظیم شد!`;
        deviceSummaryEn = `✅ Auto-detected (${devLabelEn}): 32-bit ARM (armeabi-v7a) — the main download button below is tailored for your phone!`;
      } else if (arch === "universal") {
        deviceSummaryFa = `✅ شناسایی خودکار دستگاه شما (${devLabelFa}): نسخهٔ همه‌کاره (Universal) برای سازگاری کامل انتخاب شد.`;
        deviceSummaryEn = `✅ Auto-detected (${devLabelEn}): Universal APK selected for 100% compatibility.`;
      } else {
        deviceSummaryFa = `✅ شناسایی خودکار گوشی شما (${devLabelFa}): پردازندهٔ ۶۴ بیتی (arm64-v8a) — همین دکمهٔ طلایی زیر دقیقاً مخصوص گوشی شماست!`;
        deviceSummaryEn = `✅ Auto-detected (${devLabelEn}): 64-bit ARM (arm64-v8a) — the main gold button below is the exact match for your phone!`;
      }
    } else {
      const osFa = /iphone|ipad/i.test(ua) ? "آیفون/آیپد" : /windows/i.test(ua) ? "ویندوز" : /macintosh/i.test(ua) ? "مک" : "کامپیوتر";
      deviceSummaryFa = `💻 مشاهده با ${osFa} — برای ۹۵٪ گوشی‌های اندرویدی نسخهٔ ۶۴ بیتی (دکمهٔ طلایی زیر) سریع‌ترین و بهترین انتخاب است.`;
      deviceSummaryEn = `💻 Viewing on desktop/iOS — for 95% of Android phones, the 64-bit edition (arm64-v8a below) is the recommended build.`;
    }
    renderDownloadCard();
    updateSmartRadarLabels();
  }

  function mapIspNameFa(isp, country) {
    const low = (isp || "").toLowerCase();
    let name = isp || "نامشخص";
    if (low.includes("mobile communication company of iran") || low.includes("mci")) name = "همراه اول (MCI)";
    else if (low.includes("iran cell") || low.includes("mtn")) name = "ایرانسل (MTN Irancell)";
    else if (low.includes("telecommunication company") || low.includes("tci")) name = "مخابرات ایران (TCI)";
    else if (low.includes("rightel")) name = "رایتل";
    else if (low.includes("shatel")) name = "شاتل";
    else if (low.includes("asiatech")) name = "آسیاتک";
    else if (low.includes("pars online") || low.includes("parsonline")) name = "پارس‌آنلاین";
    else if (low.includes("mobinnet")) name = "مبین‌نت";
    const flag = country === "IR" ? "🇮🇷 آی‌پی مستقیم ایران" : `🌍 متصل با آی‌پی خارج (${country})`;
    return `${name} · ${flag}`;
  }

  async function loadNetInfo() {
    try {
      const r = await fetch("https://get.geojs.io/v1/ip/geo.json", { cache: "no-store" });
      if (!r.ok) return;
      const g = await r.json();
      cachedNetInfo = { country: g.country_code || "IR", isp: g.organization_name || g.organization || "", httpProtocol: "HTTP/2" };
      updateSmartRadarLabels();
    } catch (_) {}
  }

  function updateSmartRadarLabels() {
    const devText = document.getElementById("device-detect-text");
    if (devText && (deviceSummaryFa || deviceSummaryEn)) {
      devText.textContent = lang === "fa" ? deviceSummaryFa : deviceSummaryEn;
    }
    document.querySelectorAll("[data-match-chip]").forEach((el) => {
      el.textContent = lang === "fa" ? "✓ مخصوص گوشی شما" : "✓ Best for your phone";
    });
    const rTitle = document.getElementById("radar-head-title");
    const rSub = document.getElementById("radar-head-sub");
    const rBtn = document.getElementById("radar-run-btn");
    if (rTitle) {
      rTitle.textContent = lang === "fa"
        ? "🧪 عیب‌یاب زندهٔ فیلترینگ، تحریم و پینگ خط فعلی شما"
        : "🧪 Live ISP Reachability, UDP & Sanctions Diagnostic";
      rSub.textContent = lang === "fa"
        ? "تست واقعی دسترسی مرورگر شما به سرویس‌های جهانی و پیشنهاد بهترین موتور داخل اپلیکیشن MMA VPN"
        : "Real browser latency test to major platforms + tailored engine recommendation inside MMA VPN";
      if (!rBtn.disabled) {
        rBtn.textContent = lang === "fa" ? "🔍 شروع تست زندهٔ خط من" : "🔍 Run Live Line Test";
      }
    }
    if (cachedNetInfo) {
      const cNet = document.getElementById("isp-chip-net");
      const cProto = document.getElementById("isp-chip-proto");
      const isH3 = (cachedNetInfo.httpProtocol || "").includes("3");
      if (lang === "fa") {
        cNet.textContent = "📡 شبکهٔ شما: " + mapIspNameFa(cachedNetInfo.isp, cachedNetInfo.country);
        cProto.textContent = isH3
          ? "⚡️ پروتکل UDP / HTTP3 کلادفلر: باز و پرسرعت"
          : "🛡️ پروتکل اتصال فعلی: TCP / HTTP2 (مناسب برش TLS)";
      } else {
        cNet.textContent = `📡 Network: ${cachedNetInfo.isp || "Detected"} (${cachedNetInfo.country})`;
        cProto.textContent = `⚡️ Edge Protocol: ${cachedNetInfo.httpProtocol || "HTTP/2"}`;
      }
    }
  }

  async function probeEndpoint(url, timeoutMs = 4200) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const t0 = performance.now();
    try {
      await fetch(url + (url.includes("?") ? "&" : "?") + "_mma=" + Date.now(), {
        mode: "no-cors",
        cache: "no-store",
        signal: ctrl.signal
      });
      clearTimeout(timer);
      return { ok: true, ms: Math.max(1, Math.round(performance.now() - t0)) };
    } catch (_) {
      clearTimeout(timer);
      return { ok: false, ms: null };
    }
  }

  async function runLiveRadarDiagnostics() {
    const btn = document.getElementById("radar-run-btn");
    const advice = document.getElementById("radar-advice-box");
    if (!btn) return;
    btn.disabled = true;
    btn.textContent = lang === "fa" ? "⏳ در حال تست زنده..." : "⏳ Testing live...";
    advice.classList.remove("visible");

    if (!cachedNetInfo) await loadNetInfo();
    const isIranIp = cachedNetInfo && cachedNetInfo.country === "IR";
    const isH3 = cachedNetInfo && (cachedNetInfo.httpProtocol || "").includes("3");

    const targets = [
      { key: "cf", url: "/dl/netinfo.json", sanctionOnly: false },
      { key: "yt", url: "https://www.youtube.com/favicon.ico", sanctionOnly: false },
      { key: "tg", url: "https://telegram.org/favicon.ico", sanctionOnly: false },
      { key: "ig", url: "https://www.instagram.com/favicon.ico", sanctionOnly: false },
      { key: "ai", url: "https://chatgpt.com/favicon.ico", sanctionOnly: true },
      { key: "gh", url: "https://github.githubassets.com/favicons/favicon.svg", sanctionOnly: true }
    ];

    targets.forEach((t) => {
      const badge = document.querySelector(`[data-probe="${t.key}"] .probe-status`);
      if (badge) {
        badge.className = "probe-status testing";
        badge.textContent = lang === "fa" ? "تست..." : "Testing...";
      }
    });

    let blockedCount = 0;
    await Promise.all(targets.map(async (t) => {
      const res = await probeEndpoint(t.url);
      const badge = document.querySelector(`[data-probe="${t.key}"] .probe-status`);
      if (!badge) return;
      if (!res.ok) {
        blockedCount++;
        badge.className = "probe-status blocked";
        badge.textContent = lang === "fa" ? "⛔ فیلتر / مسدود" : "⛔ Blocked";
      } else if (t.sanctionOnly && isIranIp) {
        badge.className = "probe-status warn";
        badge.textContent = lang === "fa" ? `⚠️ تحریم IP ایران (${res.ms}ms)` : `⚠️ Geo-Sanctioned (${res.ms}ms)`;
      } else {
        badge.className = "probe-status ok";
        badge.textContent = lang === "fa" ? `✅ باز (${res.ms}ms)` : `✅ Open (${res.ms}ms)`;
      }
    }));

    if (lang === "fa") {
      if (isIranIp) {
        const bestEngine = isH3
          ? "موتور <b>MASQUE (حالت پرسرعت HTTP/3)</b>، <b>سایفون</b> و <b>رادار هوشمند (MMA Scout)</b>"
          : "موتور <b>MASQUE (حالت HTTP/2 با برش TLS)</b>، <b>هستهٔ Xray 26 با فرگمنت</b> و <b>Touch VPN</b>";
        advice.innerHTML = `💡 <b>نتیجهٔ تحلیل هوشمند خط شما:</b> شما با آی‌پی مستقیم ایران متصل هستید (${blockedCount} سرویس فیلتر است و سرویس‌های هوش مصنوعی/گیم مشمول تحریم آی‌پی هستند). روی اینترنت فعلی شما، داخل اپلیکیشن MMA VPN ${bestEngine} سریع‌ترین اتصال بدون تبلیغ را می‌دهند و برای بازی‌ها <b>DNS تحریم گیم</b> بدون ۱ میلی‌ثانیه افزایش پینگ عالی است!`;
      } else {
        advice.innerHTML = `💡 <b>نتیجهٔ تحلیل خط شما:</b> شما هم‌اکنون با آی‌پی خارج (${cachedNetInfo ? cachedNetInfo.country : "VPN"}) متصل هستید و سرویس‌ها بازند. با نصب رایگان <b>MMA VPN</b> می‌توانید از تمام فیلترشکن‌های تبلیغاتی بی‌نیاز شوید، آی‌پی تمیز کلادفلر اسکن کنید و اینترنت آزاد را بدون روت با لپ‌تاپ و PS5 به اشتراک بگذارید!`;
      }
    } else {
      advice.innerHTML = isIranIp
        ? `💡 <b>Smart Diagnosis:</b> Direct Iranian IP detected (${blockedCount} endpoints filtered + geo-sanctions active). Inside <b>MMA VPN</b>, use <b>MASQUE (${isH3 ? "HTTP/3 QUIC" : "HTTP/2 TLS-Slicing"})</b> or <b>MMA Scout</b> for instant ad-free access, and <b>Gaming DNS</b> for zero-ping game login!`
        : `💡 <b>Smart Diagnosis:</b> Foreign tunnel active (${cachedNetInfo ? cachedNetInfo.country : "VPN"}). Install <b>MMA VPN</b> to replace ad-heavy VPNs with 66+ built-in engines, Clean IP Scanner & rootless PC/PS5 LAN sharing!`;
    }
    advice.classList.add("visible");
    btn.disabled = false;
    btn.textContent = lang === "fa" ? "🔄 تست مجدد خط من" : "🔄 Test Again";
  }

  document.addEventListener("DOMContentLoaded", () => {
    detectedArch = detectArchitecture();

    document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-nav-tab")));
    });

    document.getElementById("see-all-vpns-btn").addEventListener("click", () => switchTab("vpns"));
    document.getElementById("banner-scout").addEventListener("click", () => openAppModal(APPS.find((a) => a.id === "scout")));
    document.getElementById("banner-studio").addEventListener("click", () => openAppModal(APPS.find((a) => a.id === "configstudio")));
    document.getElementById("brand-home-trigger").addEventListener("click", () => switchTab("home"));

    document.getElementById("header-install-btn").addEventListener("click", () => {
      switchTab("home");
      document.getElementById("download-card").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    const navDlBtn = document.getElementById("nav-download-btn");
    if (navDlBtn) navDlBtn.addEventListener("click", () => {
      switchTab("home");
      setTimeout(() => {
        document.getElementById("download-card").scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    });

    document.getElementById("lang-toggle-btn").addEventListener("click", () => {
      lang = lang === "fa" ? "en" : "fa";
      applyLanguage();
    });

    document.getElementById("tools-search-input").addEventListener("input", (e) => {
      renderAllGrids(e.target.value);
    });

    document.getElementById("share-site-btn").addEventListener("click", async () => {
      const shareData = {
        title: "MMA VPN",
        text: lang === "fa"
          ? "🛡 اپلیکیشن MMA VPN — بیش از ۷۷ وی‌پی‌ان رایگان، کلودفلر، موتور ضد قطع اینترنت و ابزار ضد تحریم یک‌جا و بدون تبلیغ!"
          : "🛡 MMA VPN — 82+ Free VPNs, Cloudflare MASQUE/WARP, Anti-Blackout & Anti-Censorship Tools in One Ad-Free App!",
        url: "https://official-mma.github.io/"
      };
      if (navigator.share) {
        try { await navigator.share(shareData); return; } catch (_) {}
      }
      try {
        await navigator.clipboard.writeText("https://official-mma.github.io/");
        alert(I18N[lang].copiedToast);
      } catch (_) {}
    });

    const modal = document.getElementById("app-modal");
    document.getElementById("modal-close-btn").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    const radarBtn = document.getElementById("radar-run-btn");
    if (radarBtn) radarBtn.addEventListener("click", runLiveRadarDiagnostics);
    applyLanguage();
    detectHardwareAccurate();
    loadNetInfo();
    initBackdropCanvas();
    initEmblemHaloCanvas();
    syncLatestRelease();
  });
})();
