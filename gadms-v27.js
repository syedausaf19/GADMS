/* GADMS v31 screen-audit fix — loaded on every page (sidebar-fix after it).
   Urdu supplement (real strings, Nastaliq/RTL, bidi-safe), stray-envelope
   removal, one distinct SVG icon set, Branleash Hub root links, hamburger,
   duplicate-heading removal, >=4.5:1 contrast guard, honest pricing note. */
(function () {
  "use strict";
  if (window.__gadmsV27) return;
  window.__gadmsV27 = true;
  var APPS = {
    SCMS: "https://marketing-outreach-lac.vercel.app/",
    SCCMS: "https://sccms-one.vercel.app/",
    GADMS: "https://gadms.vercel.app/",
    BMS: "https://bms-one-delta.vercel.app/",
    CMS: "https://cms-sigma-indol.vercel.app/",
    "Branleash AI": "https://branleash-ai.vercel.app/"
  };
  function lang() {
    try { return localStorage.getItem("lang") || document.documentElement.lang || "en"; }
    catch (e) { return "en"; }
  }

  /* ---------- Urdu: har section ke asal strings ---------- */
  var UR = {
    "GADMS pricing, plain:": "GADMS قیمتیں، سادہ الفاظ میں:",
    "Base $72/month, Advance $149/month, Pro $199/month. Yearly billing saves 20%: Base $691.20/year, Advance $1,430.40/year, Pro $1,910.40/year — that yearly total is the full subscription total. Build, export and the store kit are included in your plan. Store publishing, cloud build, ads and in-app purchases are Coming Soon. Store developer fees are separate and paid to the store, not to Branleash: Google Play $25 one-time, Apple Developer $99/year. Prices are owner-adjustable and may change anytime; the current price is always shown before you pay.":
      "بیس $72/مہینہ، ایڈوانس $149/مہینہ، پرو $199/مہینہ۔ سالانہ بلنگ پر 20% بچت: بیس $691.20/سال، ایڈوانس $1,430.40/سال، پرو $1,910.40/سال — یہ سالانہ مجموعہ مکمل سبسکرپشن کا مجموعہ ہے۔ بلڈ، برآمد اور اسٹور کٹ آپ کے پلان میں شامل ہیں۔ اسٹور اشاعت، کلاؤڈ بلڈ، اشتہارات اور ایپ کے اندر خریداری جلد آ رہے ہیں۔ اسٹور ڈویلپر فیس الگ ہے اور اسٹور کو ادا کی جاتی ہے، بران لیش کو نہیں: گوگل پلے $25 ایک بار، ایپل ڈویلپر $99/سال۔ قیمتیں مالک کی مرضی سے کسی بھی وقت تبدیل ہو سکتی ہیں؛ موجودہ قیمت ادائیگی سے پہلے ہمیشہ دکھائی جاتی ہے۔",
    "Android build & export, store kit, economy designer, live events, marketing kit, more games. Store publishing, ads & in-app purchases: Coming Soon.":
      "اینڈرائیڈ بلڈ اور برآمد، اسٹور کٹ، معیشت ڈیزائنر، لائیو ایونٹس، مارکیٹنگ کٹ، مزید گیمز۔ اسٹور اشاعت، اشتہارات اور ایپ کے اندر خریداری: جلد آ رہے ہیں۔",
    "Create": "بنائیں", "Build": "تعمیر", "Ship": "شائع کریں", "Grow": "بڑھائیں", "More": "مزید",
    "Dashboard": "ڈیش بورڈ", "Command Center": "کمانڈ سینٹر", "AI Game Designer": "AI گیم ڈیزائنر",
    "Characters & Story": "کردار اور کہانی", "Graphics Studio": "گرافکس اسٹوڈیو",
    "Asset Library": "اثاثہ لائبریری", "AI Game Tools": "AI گیم ٹولز", "Projects": "پروجیکٹس",
    "Level Builder": "لیول بلڈر", "App Builder": "ایپ بلڈر", "Play Templates": "کھیلنے کے ٹیمپلیٹس",
    "Playtests": "پلے ٹیسٹ", "Builds & Testing": "بلڈز اور ٹیسٹنگ",
    "Publishing & Stores": "اشاعت اور اسٹورز", "Monetisation": "کمائی", "Analytics": "تجزیات",
    "Launch Kit": "لانچ کٹ", "Studio Team": "اسٹوڈیو ٹیم", "My Games": "میری گیمز",
    "Publish": "شائع کریں", "Plans": "پلانز", "Players": "کھلاڑی", "Support": "معاونت",
    "Community": "کمیونٹی", "Reviews": "جائزے", "Integrations": "انضمام", "Services": "خدمات",
    "Checkout": "چیک آؤٹ", "Teamwork": "ٹیم ورک", "Partners": "شراکت دار", "Licence": "لائسنس",
    "Guide": "رہنما", "FAQs": "عام سوالات", "Menu": "مینو", "Logout": "لاگ آؤٹ",
    "Studio Overview": "اسٹوڈیو جائزہ", "Design": "ڈیزائن", "Test": "ٹیسٹ", "Market": "مارکیٹنگ",
    "How it works": "یہ کیسے کام کرتا ہے", "Pricing": "قیمتیں", "User Guide": "صارف رہنما",
    "Sign In": "سائن ان کریں", "Sign Up": "سائن اپ کریں", "Start Free Trial": "مفت آزمائش شروع کریں",
    "Start 14-Day Free Trial →": "14 دن کی مفت آزمائش شروع کریں ←",
    "See How It Works": "دیکھیں یہ کیسے کام کرتا ہے", "Download App": "ایپ ڈاؤن لوڈ کریں",
    "What do you want to make?": "آپ کیا بنانا چاہتے ہیں؟",
    "Playable in your browser — free preview first, calculation before you spend.":
      "آپ کے براؤزر میں کھیلنے کے قابل — پہلے مفت پیش منظر، خرچ سے پہلے حساب۔",
    "Runner": "رنر", "Platformer": "پلیٹ فارمر", "Puzzle": "پہیلی", "Racing": "ریسنگ",
    "Shooter": "شوٹر", "Business App": "کاروباری ایپ", "E-commerce App": "ای کامرس ایپ",
    "Booking App": "بکنگ ایپ", "Free": "مفت", "Credits": "کریڈٹس", "Premium": "پریمیم",
    "Play now": "ابھی کھیلیں", "Preview app": "ایپ کا پیش منظر",
    "From Idea to Earning Game in 7 Stages": "خیال سے کمائی والی گیم تک 7 مراحل میں",
    "One system. Seven stages. Full control. Each stage has AI help, a checklist and a clear “done” test.":
      "ایک نظام۔ سات مراحل۔ مکمل کنٹرول۔ ہر مرحلے میں AI مدد، چیک لسٹ اور واضح ”مکمل“ ٹیسٹ ہے۔",
    "1. Design": "1۔ ڈیزائن", "2. Build": "2۔ تعمیر", "3. Test": "3۔ ٹیسٹ",
    "4. Publish": "4۔ اشاعت", "5. Monetise": "5۔ کمائی", "6. Manage": "6۔ انتظام", "7. Market": "7۔ مارکیٹنگ",
    "AI Game Designer drafts your Game Design Document.": "AI گیم ڈیزائنر آپ کی گیم ڈیزائن دستاویز کا مسودہ بناتا ہے۔",
    "Templates + visual builder — a playable prototype.": "ٹیمپلیٹس اور بصری بلڈر — کھیلنے کے قابل نمونہ۔",
    "Playtest links, device simulator, bug reports and AI balance checks — get a fix list before you publish.":
      "پلے ٹیسٹ لنکس، ڈیوائس سمیولیٹر، بگ رپورٹس اور AI توازن جانچ — اشاعت سے پہلے اصلاحی فہرست حاصل کریں۔",
    "Shareable web link + QR, Android / iOS guidance, store listing in every language.":
      "قابلِ اشتراک ویب لنک اور QR، اینڈرائیڈ / iOS رہنمائی، ہر زبان میں اسٹور فہرست۔",
    "Ads & in-app purchases — full calculation first.": "اشتہارات اور ایپ کے اندر خریداری — پہلے مکمل حساب۔",
    "Players, events, seasons, leaderboards, retention (D1 / D7 / D30) and revenue per player.":
      "کھلاڑی، ایونٹس، سیزن، لیڈر بورڈ، برقرار رکھنا (D1 / D7 / D30) اور فی کھلاڑی آمدنی۔",
    "Branleash launch kit — social + WhatsApp.": "بران لیش لانچ کٹ — سوشل اور واٹس ایپ۔",
    "Three Modes, One Project": "تین موڈ، ایک پروجیکٹ",
    "Start simple, grow into pro — the same game, your choice.":
      "سادہ آغاز کریں، پرو بنیں — وہی گیم، آپ کی پسند۔",
    "Beginner Mode": "ابتدائی موڈ", "Creator Mode": "تخلیق کار موڈ", "Pro Mode": "پرو موڈ",
    "Templates, drag-and-drop, AI commands by text / voice. No code visible.":
      "ٹیمپلیٹس، ڈریگ اینڈ ڈراپ، متن / آواز سے AI احکامات۔ کوئی کوڈ نظر نہیں آتا۔",
    "Visual logic, level and world editor, economy and live-ops controls. No code needed.":
      "بصری منطق، لیول اور ورلڈ ایڈیٹر، معیشت اور لائیو آپس کنٹرول۔ کوڈ کی ضرورت نہیں۔",
    "Code editor (JavaScript / TypeScript), API and webhooks. Export to pro engines comes later.":
      "کوڈ ایڈیٹر (JavaScript / TypeScript)، API اور ویب ہکس۔ پرو انجنوں کو برآمد بعد میں آئے گی۔",
    "Plans — Base, Advance & Pro": "پلانز — بیس، ایڈوانس اور پرو",
    "Base": "بیس", "Advance": "ایڈوانس", "Pro": "پرو",
    "Choose Base": "بیس منتخب کریں", "Choose Advance": "ایڈوانس منتخب کریں", "Choose Pro": "پرو منتخب کریں",
    "/month": "/مہینہ", "per month": "فی مہینہ", "Monthly": "ماہانہ", "Yearly": "سالانہ",
    "Coming Soon": "جلد آ رہا ہے", "Coming Soon:": "جلد آ رہا ہے:",
    "Branleash Hub": "بران لیش مرکز", "Open": "کھولیں", "Locked": "مقفل",
    "You are here": "آپ یہاں ہیں", "Game & App": "گیم اور ایپ",
    "Social & Marketing": "سوشل اور مارکیٹنگ", "Content Creation": "مواد سازی",
    "Business Management": "کاروباری انتظام", "Customer Management": "کسٹمر انتظام",
    "Included with every software": "ہر سافٹ ویئر کے ساتھ شامل",
    "How data flows": "ڈیٹا کیسے بہتا ہے", "Send work to another software": "کام دوسرے سافٹ ویئر کو بھیجیں",
    "Handoffs for my business": "میرے کاروبار کی حوالگیاں", "Send handoff": "حوالگی بھیجیں",
    "Load handoffs": "حوالگیاں لوڈ کریں", "From": "سے", "To": "کو", "Title": "عنوان",
    "Detail / link / file name": "تفصیل / لنک / فائل کا نام",
    "Lock rule:": "لاک اصول:",
    "only the software in your subscription opens. The rest show Locked here — tap Subscribe on a card to subscribe to that software.":
      "صرف آپ کی سبسکرپشن والا سافٹ ویئر کھلتا ہے۔ باقی یہاں مقفل نظر آتے ہیں — اس سافٹ ویئر کی سبسکرپشن کے لیے کارڈ پر سبسکرائب دبائیں۔",
    "Use the same email / Google sign-in in every software — your business, wallet and data stay the same. For your security the browser asks you to sign in once in each app the first time; no password or token is ever sent in a link.":
      "ہر سافٹ ویئر میں وہی ای میل / گوگل سائن ان استعمال کریں — آپ کا کاروبار، والیٹ اور ڈیٹا وہی رہتا ہے۔ آپ کی حفاظت کے لیے براؤزر پہلی بار ہر ایپ میں ایک بار سائن ان مانگتا ہے؛ کوئی پاس ورڈ یا ٹوکن کبھی لنک میں نہیں بھیجا جاتا۔",
    "I approve this handoff (sending / spending still needs final approval in the receiving software)":
      "میں اس حوالگی کی منظوری دیتا ہوں (بھیجنے / خرچ کے لیے وصول کنندہ سافٹ ویئر میں حتمی منظوری پھر بھی درکار ہے)",
    "Sign in with your Branleash account, then load. Handoffs appear here once your business is set up.":
      "اپنے بران لیش اکاؤنٹ سے سائن ان کریں، پھر لوڈ کریں۔ کاروبار ترتیب پانے کے بعد حوالگیاں یہاں نظر آئیں گی۔",
    "— finished content to publish, approval first": "— تیار مواد شائع کرنے کے لیے، پہلے منظوری",
    "— graphics / characters / trailer for game & app": "— گیم اور ایپ کے لیے گرافکس / کردار / ٹریلر",
    "— gameplay & screenshots for trailer and ads": "— ٹریلر اور اشتہارات کے لیے گیم پلے اور اسکرین شاٹس",
    "— launch campaign, opt-in only": "— لانچ مہم، صرف اجازت دینے والوں کے لیے",
    "— customer / order / invoice follow-up": "— کسٹمر / آرڈر / انوائس کی پیروی",
    "— qualified lead / order to invoice & stock": "— اہل لیڈ / آرڈر سے انوائس اور اسٹاک تک",
    "— opt-in segment campaign, calculation + approval": "— اجازت والے طبقے کی مہم، حساب اور منظوری",
    "— replies & leads to timeline": "— جوابات اور لیڈز ٹائم لائن تک",
    "— sales results to revenue reports": "— فروخت کے نتائج آمدنی رپورٹس تک",
    "— product / offer to campaign": "— پروڈکٹ / آفر مہم تک",
    "— product list to catalogue & video": "— پروڈکٹ فہرست کیٹلاگ اور ویڈیو تک",
    "— reviews to testimonial content, consent first": "— جائزے توصیفی مواد تک، پہلے رضامندی",
    "Welcome": "خوش آمدید", "Continue with Google": "گوگل کے ساتھ جاری رکھیں",
    "or continue with email": "یا ای میل کے ساتھ جاری رکھیں",
    "Remember me": "مجھے یاد رکھیں", "Forgot password?": "پاس ورڈ بھول گئے؟",
    "Create Account": "اکاؤنٹ بنائیں", "Send Reset Link": "ری سیٹ لنک بھیجیں",
    "Show password": "پاس ورڈ دکھائیں", "Back to Sign In": "سائن ان پر واپس",
    "Price: shown before checkout": "قیمت: چیک آؤٹ سے پہلے دکھائی جاتی ہے",
    "Opted In": "اجازت دی ہوئی",
    "Your saved players and playtesters, with opt-in, phone and email counts.":
      "آپ کے محفوظ کھلاڑی اور پلے ٹیسٹرز، اجازت، فون اور ای میل کی تعداد کے ساتھ۔",
    "What kind of games can I build today?": "آج میں کس قسم کی گیمز بنا سکتا ہوں؟",
    "Cloud storage": "کلاؤڈ اسٹوریج",
    "Licence & White-Label — GADMS": "لائسنس اور وائٹ لیبل — GADMS",
    "Licence & White-Label — GADMS": "لائسنس اور وائٹ لیبل — GADMS",
    "Monetise — GADMS": "کمائیں — GADMS",
    "Dashboard — GADMS": "ڈیش بورڈ — GADMS",
    "GADMS — Game App Development and Management System | HiFive Matrix": "GADMS — گیم ایپ ڈویلپمنٹ اور مینجمنٹ سسٹم | HiFive Matrix",
    "Licence & White-Label": "لائسنس اور وائٹ لیبل",
    "Calculate": "حساب کریں", "Quiz": "کوئز",
    "Welcome back": "خوش آمدید",
    "Tell us about your studio": "اپنے اسٹوڈیو کے بارے میں بتائیں",
    "Referral partner? Register and earn commission": "ریفرل پارٹنر ہیں؟ رجسٹر کریں اور کمیشن کمائیں",
    "Platforms you want to publish on:": "جن پلیٹفارمز پر شائع کرنا چاہتے ہیں:",
    "Existing players / users": "موجودہ کھلاڑی / صارفین",
    "Team size (people)": "ٹیم کا سائز (افراد)",
    "What will you build first?": "پہلے کیا بنائیں گے؟",
    "Unlimited team users in every licence": "ہر لائسنس میں لامحدود ٹیم صارفین",
    "— never a per-seat bill.": "— کبھی فی سیٹ بل نہیں۔"
  };
  function applyUrdu() {
    var l = lang();
    var rtl = (l === "ur" || l === "ar" || l === "fa");
    document.documentElement.lang = l;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.classList.toggle("af-ur", l === "ur");
    if (rtl && !document.getElementById("v28Nastaliq")) {
      var link = document.createElement("link");
      link.id = "v28Nastaliq"; link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }
    if (!document.body) return;
    /* Stray envelopes (dict "" -> envelope bug) and bidi punctuation, har lang. */
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|CODE|PRE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var v = node.nodeValue;
      if (v.indexOf("✉") > -1 && !/email|mail|inbox/i.test((node.parentElement.textContent || ""))) {
        node.nodeValue = v.replace(/✉️?/g, "");
        v = node.nodeValue;
      }
      if (l === "ur") {
        var t = v.trim();
        if (UR[t]) { node.nodeValue = v.replace(t, UR[t]); return; }
        var bare = t.replace(/^[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\s]+/u, "").trim();
        if (bare && bare !== t && UR[bare]) { node.nodeValue = v.replace(bare, UR[bare]); return; }
        /* ".Launch" jaisi bidi punctuation saaf; Urdu jumla Urdu full-stop par. */
        if (/^\.\s*[A-Za-z]/.test(t)) node.nodeValue = v.replace(/^\s*\.\s*/, " ");
        else if (/[\u0600-\u06FF]/.test(t) && /\.$/.test(t)) node.nodeValue = v.replace(/\.\s*$/, "۔");
      }
    });
    if (l === "ur") {
      if (UR[document.title]) document.title = UR[document.title];
      document.querySelectorAll("[placeholder]").forEach(function (el) {
        var p = el.getAttribute("placeholder");
        if (p && UR[p.trim()]) el.setAttribute("placeholder", UR[p.trim()]);
      });
    }
  }

  /* ---------- Icons: one set, distinct per page/card ---------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    game: '<path d="M6 9h12a4.5 4.5 0 0 1 4.4 5.6l-.7 2.6a3 3 0 0 1-5.2 1.4L14.6 17H9.4l-1.9 1.6a3 3 0 0 1-5.2-1.4l-.7-2.6A4.5 4.5 0 0 1 6 9Z"/><path d="M7.5 12v4M5.5 14h4"/><circle cx="16" cy="12.5" r=".7"/><circle cx="18.2" cy="15" r=".7"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3.5 12.5 8.5 4.2 8.5-4.2M3.5 17l8.5 4.2L20.5 17"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    rocket: '<path d="M12 15c5-3.5 7-8.5 7-12.5C15 2.5 10 4.5 6.5 9.5L4 10l1 4L9.5 13Z"/><circle cx="14.5" cy="9" r="1.8"/><path d="M6 15c-1.5.5-2.7 2-3.2 4.2C5 18.7 6.5 17.5 7 16"/>',
    money: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 8.8c-.6-1-1.7-1.5-3-1.5-1.8 0-3 1-3 2.4 0 3.4 6 1.7 6 4.4 0 1.5-1.3 2.5-3 2.5-1.4 0-2.6-.6-3.2-1.7"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    mega: '<path d="M3 11v3l4 1 11 5V5L7 10H3z"/><path d="M7 15v4a2 2 0 0 0 4 0v-3"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 15.4c1.6.7 2.6 2.2 3 4.6"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.6l5.9-.8Z"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0Z"/><path d="M12 17v5"/>',
    cart: '<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3.5h2l2.6 12h10.4l2-8H6"/>',
    receipt: '<path d="M6 2h12v20l-2-1.5L14 22l-2-1.5L10 22l-2-1.5L6 22Z"/><path d="M9 7h6M9 11h6"/>',
    briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M3 13.5h18"/>',
    book: '<path d="M5 3.5h13v17H5Z"/><path d="M5 3.5v17M9 8h5M9 12h5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12.5V14"/><circle cx="12" cy="17" r=".7"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.2-1-1.7-1-2.7 0-1 .8-1.7 2-1.7h1.8A4.2 4.2 0 0 0 21 10.6C20.7 6.4 16.8 3 12 3Z"/><circle cx="7.5" cy="10" r="1.1"/><circle cx="11" cy="7" r="1.1"/><circle cx="15.5" cy="9.5" r="1.1"/>',
    mask: '<path d="M4 5h16v6a8 8 0 0 1-16 0Z"/><circle cx="8.5" cy="9" r=".8"/><circle cx="15.5" cy="9" r=".8"/><path d="M9 15.5a4 4 0 0 0 6 0"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    kanban: '<path d="M4 3h4v18H4zM10 3h4v12h-4zM16 3h4v15h-4z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5Z"/>',
    flask: '<path d="M10 3h4M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
    box: '<path d="M12 3 21 7.5v9L12 21l-9-4.5v-9Z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    headset: '<path d="M4 13a8 8 0 0 1 16 0"/><path d="M4 13v4a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 1ZM20 13v4a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 1Z"/>',
    handshake: '<path d="m8 12 3 3a2 2 0 0 0 3 0l2-2M3 8l5-3 4 3 4-3 5 3-3 6-2-2-2 2a2 2 0 0 1-3 0l-3-3-2 2Z"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7.5 5.5-3 5.5 3-2-7.5"/>',
    bolt: '<path d="M13 2.5 4.5 13.5H11L9.5 21.5 18 10.5h-6.5Z"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5H4a3 3 0 0 0 3.2 5M17 5h3a3 3 0 0 1-3.2 5M12 14v3M8.5 20.5h7"/>',
    hex: '<path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><circle cx="12" cy="12" r="2.4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
    download: '<path d="M12 3v11M7.5 10 12 14.5 16.5 10"/><path d="M4 19.5h16"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>',
    wand: '<path d="m6 21 9.5-9.5"/><path d="M15 4l.7 1.8L17.5 6.5l-1.8.7L15 9l-.7-1.8L12.5 6.5l1.8-.7Z"/><path d="M20 11l.5 1.2L21.7 12.7l-1.2.5L20 14.4l-.5-1.2-1.2-.5 1.2-.5Z"/><path d="M11 3l.4 1L12.4 4.4l-1 .4L11 5.8l-.4-1-1-.4 1-.4Z"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="13.5" r="1"/><circle cx="15" cy="13.5" r="1"/><path d="M9.5 17h5"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-3.6 4-5.5 7.5-5.5s6.5 1.9 7.5 5.5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    share: '<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.4 10.8 6.8-4M8.4 13.2l6.8 4"/>',
    eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
    doc: '<path d="M6 2.5h8L19 7.5v14H6Z"/><path d="M14 2.5v5h5M9 13h6M9 17h6"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>',
    key: '<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M17 6l3 3M14 9l2.5 2.5"/>',
    shield: '<path d="M12 3 5 5.5v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10v-5Z"/><path d="m9 11.5 2.2 2.2L15.5 9.5"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 3.5 3.5L16 13l4 4"/>',
    save: '<path d="M5 3h11l3 3v15H5Z"/><path d="M8 3v5h8V3M8 21v-7h8v7"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
    edit: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17Z"/><path d="m13.5 6.5 3 3"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8Z"/>',
    upload: '<path d="M12 14V3M7.5 7 12 2.5 16.5 7"/><path d="M4 19.5h16"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".8"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v9h13v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3Zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/>',
    mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
    store: '<path d="M4 10v11h16V10M3 6l1.5-3h15L21 6c0 2-1.6 3.5-3.5 3.5S14 8 12 8 8 9.5 6.5 9.5 3 8 3 6Z"/><path d="M9.5 21v-6h5v6"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4Z"/><circle cx="12" cy="13.5" r="3.5"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    heart: '<path d="M12 20.5S4 15.5 4 9.8A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v3"/><path d="M3 7v11a2 2 0 0 0 2 2h16v-9H5a2 2 0 0 1-2-4Z"/><circle cx="16.5" cy="15.5" r="1"/>'
  };
  /* Har page ka apna alag icon — koi duplicate nahi (44 pages). */
  var PAGE_ICON = {
    "index.html": "flag", "login.html": "lock", "reset-password.html": "key",
    "hub.html": "grid", "bio.html": "link", "partner.html": "handshake",
    "dashboard.html": "home", "command.html": "target", "composer.html": "wand",
    "characters.html": "mask", "graphics.html": "palette", "assets.html": "folder",
    "ai-tools.html": "bot", "projects.html": "kanban", "builder.html": "layers",
    "apps.html": "phone", "play.html": "play", "approvals.html": "flask",
    "builds.html": "box", "publishing.html": "rocket", "monetisation.html": "money",
    "reports.html": "chart", "planner.html": "calendar", "team.html": "users",
    "campaigns.html": "game", "channels.html": "mega", "subscription.html": "card",
    "contacts.html": "user", "inbox.html": "headset", "social_inbox.html": "message",
    "reviews.html": "star", "integrations.html": "plug", "services.html": "bolt",
    "cart.html": "cart", "checkout.html": "receipt", "collab.html": "share",
    "agency.html": "briefcase", "licence.html": "award", "guide.html": "book",
    "faq.html": "help", "preview.html": "eye", "post-crm.html": "trophy",
    "status.html": "pulse", "terms.html": "doc"
  };
  function svg(name, cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", cls || "v28-ic");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = P[name] || P.hex;
    return s;
  }
  var EMOJI_RE = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?)*|[↗↖⬢⬣●])/gu;
  function iconNameFor(node, ch) {
    var a = node.parentElement.closest ? node.parentElement.closest("a[href]") : null;
    if (a) {
      var href = (a.getAttribute("href") || "").split("/").pop().split("?")[0];
      if (PAGE_ICON[href]) return PAGE_ICON[href];
      var app = a.getAttribute("data-bh-app");
      if (app) return { SCMS: "mega", SCCMS: "palette", GADMS: "game", BMS: "briefcase", CMS: "users" }[app] || "hex";
    }
    var card = node.parentElement.closest ? node.parentElement.closest(".grid>div,.card") : null;
    var txt = card ? card.textContent : node.parentElement.textContent || "";
    if (/runner/i.test(txt)) return "bolt";
    if (/platformer/i.test(txt)) return "layers";
    if (/puzzle/i.test(txt)) return "hex";
    if (/racing/i.test(txt)) return "trophy";
    if (/shooter/i.test(txt)) return "target";
    if (/e-commerce/i.test(txt)) return "cart";
    if (/booking/i.test(txt)) return "calendar";
    if (/business app/i.test(txt)) return "briefcase";
    if (/branleash ai/i.test(txt)) return "spark";
    var EM = [
      [/[\u{1F3E0}\u{1F3E1}]/u,"home"],[/[\u{1F3AF}]/u,"target"],[/[\u{1F3AE}\u{1F579}]/u,"game"],
      [/[\u{1F9F1}\u{1F9E9}]/u,"layers"],[/[\u{1F4F1}\u{1F4F2}]/u,"phone"],[/[\u{1F680}]/u,"rocket"],
      [/[\u{1F4B0}\u{1F4B5}\u{1F4B1}]/u,"money"],[/[\u{1F4CA}\u{1F4C8}]/u,"chart"],
      [/[\u{1F4E3}]/u,"mega"],[/[\u{1F465}]/u,"users"],[/[\u{1F464}\u{1F9CD}]/u,"user"],
      [/[\u{1F4AC}\u{1F4AD}]/u,"message"],[/[\u2B50]/u,"star"],[/[\u{1F50C}]/u,"plug"],
      [/[\u{1F6D2}]/u,"cart"],[/[\u{1F9FE}]/u,"receipt"],[/[\u{1F4BC}]/u,"briefcase"],
      [/[\u{1F4D6}\u{1F4DA}]/u,"book"],[/[\u2753]/u,"help"],[/[\u{1F3A8}]/u,"palette"],
      [/[\u{1F3AD}]/u,"mask"],[/[\u{1F4C1}\u{1F4C2}]/u,"folder"],[/[\u2728]/u,"spark"],
      [/[\u25B6\u{1F3AC}\u{1F3A5}\u{1F4FA}]/u,"play"],[/[\u{1F9EA}]/u,"flask"],
      [/[\u{1F4E6}]/u,"box"],[/[\u{1F4C5}\u{1F5D3}]/u,"calendar"],[/[\u{1F91D}]/u,"handshake"],
      [/[\u{1F3AB}]/u,"award"],[/[\u26A1]/u,"bolt"],[/[\u{1F3C6}\u{1F947}]/u,"trophy"],
      [/[\u2709\u{1F4E9}\u{1F4E8}]/u,"mail"],[/[\u{1F310}\u{1F30D}]/u,"globe"],
      [/[\u2705\u2713\u2714]/u,"check"],[/[\u{1F512}\u{1F510}]/u,"lock"],[/[\u{1F511}]/u,"key"],
      [/[\u2B07\u{1F4E5}]/u,"download"],[/[\u2B06]/u,"upload"],[/[\u2795]/u,"bolt"],
      [/[\u{1F517}]/u,"link"],[/[\u{1F4CB}]/u,"doc"],[/[\u{1F4BE}]/u,"save"],
      [/[\u{1F440}]/u,"eye"],[/[\u{1F6E1}]/u,"shield"],[/[\u{1F4B3}]/u,"card"],
      [/[\u{1F3A4}]/u,"mic"],[/[\u{1F4E4}]/u,"send"],[/[\u270F\u270D]/u,"edit"],
      [/[\u{1F5D1}]/u,"trash"],[/[\u{1F3E2}\u{1F3ED}]/u,"building"],
      [/[\u{1F3EA}\u{1F3EC}]/u,"store"],[/[\u{1F3B5}\u{1F3B6}]/u,"music"],
      [/[\u{1F4F7}\u{1F4F8}]/u,"camera"],[/[\u{1F514}]/u,"bell"],
      [/[\u{1F4BB}]/u,"code"],[/[\u{1F504}\u21A9]/u,"refresh"],
      [/[\u274C\u2716]/u,"x"],[/[\u26A0]/u,"info"],[/[\u{1F381}\u{1F389}]/u,"gift"],
      [/[\u{1F5BC}]/u,"image"],[/[\u{1F916}]/u,"bot"],[/[\u{1F3C3}\u26BD\u{1F94A}\u{1F34E}\u{1F344}\u{1F3CE}]/u,"trophy"],
      [/[\u{1F33F}]/u,"spark"],[/[\u{1F9ED}]/u,"target"],[/[\u{1F4E1}]/u,"pulse"],
      [/[\u{1F41E}]/u,"flask"],[/[\u2696]/u,"doc"],[/[\u2601]/u,"upload"],
      [/[\u{1F9EE}]/u,"chart"],[/[\u{1F4D0}]/u,"layers"],[/[\u{1F3B2}]/u,"game"],
      [/[\u{1F552}]/u,"calendar"],[/[\u{1F4CC}]/u,"flag"],[/[\u{1F525}]/u,"bolt"],
      [/[\u23F8]/u,"play"],[/[\u{1F500}]/u,"share"],[/[\u{1F3F7}]/u,"card"],
      [/[\u{1F6AB}]/u,"x"],[/[\u{1F6E0}]/u,"gear"],[/[\u2B22]/u,"hex"],[/[\u{1F9B8}]/u,"user"],[/[\u{1F47E}]/u,"bot"],[/[\u{1F6AA}]/u,"flag"],[/[\u{1FA99}]/u,"money"],[/[\u2B1C]/u,"trash"],[/[\u2764]/u,"heart"],[/[\u{1F430}]/u,"user"],[/[\u{1F98A}]/u,"spark"],[/[\u{1F43C}]/u,"user"],[/[↗↖]/u,"arrow"],[/[⬢⬣●]/u,"hex"]
    ];
    if (ch) for (var i = 0; i < EM.length; i++) if (EM[i][0].test(ch)) return EM[i][1];
    return "hex";
  }
  function replaceEmoji() {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|CODE|PRE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest("svg")) return NodeFilter.FILTER_REJECT;
        EMOJI_RE.lastIndex = 0;
        return EMOJI_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var text = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      var big = /font-size:\s*3[0-9]px/.test(node.parentElement.getAttribute("style") || "");
      EMOJI_RE.lastIndex = 0;
      while ((m = EMOJI_RE.exec(text)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        frag.appendChild(svg(iconNameFor(node, m[0]), big ? "v28-ic v28-card-ic" : "v28-ic"));
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  /* ---------- Hub: root landings only, never /hub.html ---------- */
  function fixHub() {
    try {
      Object.keys(APPS).forEach(function (k) { localStorage.removeItem("branleash_url_" + k); });
    } catch (e) {}
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var app = a.getAttribute("data-bh-app");
      if (app && APPS[app]) { a.setAttribute("href", APPS[app]); return; }
      if (/hub\.html/i.test(href)) {
        var m = href.match(/https?:\/\/([a-z0-9.-]+\.vercel\.app)/i);
        var byDomain = {
          "marketing-outreach-lac.vercel.app": "SCMS", "sccms-one.vercel.app": "SCCMS",
          "gadms.vercel.app": "GADMS", "bms-one-delta.vercel.app": "BMS",
          "cms-sigma-indol.vercel.app": "CMS", "branleash-ai.vercel.app": "Branleash AI"
        };
        a.setAttribute("href", APPS[m ? byDomain[m[1].toLowerCase()] || "GADMS" : "GADMS"]);
      }
      Object.keys(APPS).forEach(function (k) {
        if (href.replace(/\/?$/, "/") === APPS[k]) a.setAttribute("href", APPS[k]);
      });
    });
  }

  /* ---------- Hamburger (public header) + duplicate headings ---------- */
  function chrome() {
    var bar = document.querySelector("body>.topbar");
    if (bar && !bar.querySelector(".v28-burger") && !document.getElementById("proMenuBtn") && !document.getElementById("afMenuBtn") && !document.getElementById("blMenuBtn")) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "v28-burger"; b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-label", lang() === "ur" ? "مینو" : "Menu");
      b.innerHTML = '<svg class="v28-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>' +
        (lang() === "ur" ? "مینو" : "Menu") + "</span>";
      b.addEventListener("click", function () {
        var open = bar.classList.toggle("v28-nav-open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
      bar.appendChild(b);
    }
    var h1 = document.querySelector(".main h1,main h1");
    if (h1) {
      var t = h1.textContent.replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
      document.querySelectorAll(".panel>h3,.panel>h2").forEach(function (h) {
        var ht = h.textContent.replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
        if (ht && ht === t) h.style.display = "none";
      });
    }
  }

  /* ---------- Contrast guard >=4.5:1 on main text ---------- */
  function parseRgb(s) {
    var m = String(s || "").match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(",").map(function (x) { return parseFloat(x); });
    if (p.length > 3 && p[3] === 0) return null;
    return p.slice(0, 3);
  }
  function lum(rgb) {
    var f = rgb.map(function (v) {
      v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  }
  function bgOf(el) {
    var cur = el;
    while (cur && cur !== document.documentElement) {
      var bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg) return bg;
      cur = cur.parentElement;
    }
    return [255, 255, 255];
  }
  var contrastRuns = 0;
  function fixContrast() {
    if (!document.body || contrastRuns >= 3) return;
    contrastRuns++;
    document.querySelectorAll(".main :is(h1,h2,h3,h4,p,li,label,small,span,td,th),main :is(h1,h2,h3,p,li,small,span),.section :is(h2,h3,p,span)")
      .forEach(function (el) {
        if (el.closest("button,.btn,a,svg,.sidebar,.pro-shell,.hero,.pro-hero,.footer")) return;
        if (!(el.textContent || "").trim()) return;
        var fg = parseRgb(getComputedStyle(el).color);
        if (!fg) return;
        var bg = bgOf(el);
        var ratio = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
        if (ratio < 4.5) el.style.setProperty("color", lum(bg) > 0.18 ? "#14201a" : "#ffffff", "important");
      });
  }


  /* ---------- v31: tofu/stray saaf, sidebar icon+label, ONE Menu,
     GADMS pricing note, login copy guard, button contrast ---------- */
  var TOFU_RE = /[\uFFFD\u25A1\u2610\uE000-\uF8FF\uFE0F\u200D\u20E3]/g;
  function cleanStray() {
    if (!document.body) return;
    /* Option/placeholder/title/aria mein SVG nahi ja sakta: emoji/tofu hatao,
       saaf label rehne do (login KYC options jaisi jagah). */
    var HERO = { "🏃": "Runner", "🦸": "Hero", "🐰": "Rabbit", "🚀": "Rocket",
      "🏎️": "Racer", "🏎": "Racer", "🍄": "Mushroom", "🦊": "Fox", "🐼": "Panda",
      "🛒": "Shop", "🍔": "Food", "📅": "Booking", "🎓": "Education", "💪": "Fitness", "🏪": "Store" };
    document.querySelectorAll("option").forEach(function (o) {
      var raw = o.textContent.trim();
      var t = raw.replace(/\p{Extended_Pictographic}/gu, "").replace(TOFU_RE, "").replace(/\s+/g, " ").trim();
      if (t && t !== o.textContent) { o.textContent = t; return; }
      /* Sirf-emoji option (hero picker): value wahi, label saaf naam. */
      if (!t && HERO[raw]) {
        if (!o.getAttribute("value")) o.setAttribute("value", raw);
        o.textContent = HERO[raw];
      }
    });
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(function (el) {
      ["placeholder", "title", "aria-label"].forEach(function (at) {
        var v = el.getAttribute(at);
        if (!v) return;
        var t = v.replace(TOFU_RE, "").replace(/^\s*\p{Extended_Pictographic}\s*/u, "").trim();
        if (t && t !== v) el.setAttribute(at, t);
      });
    });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|CODE|PRE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return /[\uFFFD\u25A1\u2610\uE000-\uF8FF]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) { node.nodeValue = node.nodeValue.replace(/[\uFFFD\u25A1\u2610\uE000-\uF8FF]/g, ""); });
    if (document.title) document.title = document.title.replace(TOFU_RE, "").replace(/\s+/g, " ").trim();
  }
  function sidebarGuarantee() {
    /* Har sidebar link: exactly aik sahi SVG icon (page ke hisaab se,
       duplicate nahi) + parha jaane wala label. */
    document.querySelectorAll(".sidebar a[href],.pro-rail a[href],.pro-shell a[href]").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop().split("?")[0].split("#")[0];
      var name = PAGE_ICON[href];
      if (name) {
        var svgs = a.querySelectorAll("svg");
        var keep = null;
        svgs.forEach(function (sv) { if (!keep && sv.getAttribute("data-v31-icon") === name) keep = sv; });
        if (!keep) {
          keep = svg(name, "v28-ic v31-ic");
          keep.setAttribute("data-v31-icon", name);
          a.insertBefore(keep, a.firstChild);
        }
        a.querySelectorAll("svg").forEach(function (sv) { if (sv !== keep) sv.remove(); });
      }
      var label = (a.textContent || "").replace(/\s+/g, " ").trim();
      if (!label) {
        var nm = a.getAttribute("aria-label") || a.getAttribute("title") ||
          href.replace(/\.html$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        var sp = document.createElement("span");
        sp.className = "bl-nav-label"; sp.textContent = nm || "Menu";
        a.appendChild(sp);
        if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", nm || "Menu");
      }
    });
    var logout = document.querySelector(".sidebar .logout,.pro-shell .logout");
    if (logout && !logout.querySelector("svg")) {
      var li = svg("lock", "v28-ic v31-ic");
      li.setAttribute("data-v31-icon", "lock");
      logout.insertBefore(li, logout.firstChild);
    }
  }
  function menuButtons31() {
    var seen = [], out = [];
    ["#proMenuBtn", "#afMenuBtn", "#blMenuBtn", ".pro-menu-btn", "#burger", ".v27-burger", ".v28-burger", ".v31-menu-btn"]
      .forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (b) {
          if (seen.indexOf(b) < 0) { seen.push(b); out.push(b); }
        });
      });
    document.querySelectorAll("button,[role=button]").forEach(function (b) {
      if (seen.indexOf(b) >= 0) return;
      var txt = (b.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      var aria = (b.getAttribute("aria-label") || "").toLowerCase();
      if ((txt === "menu" || txt === "مینو" || aria === "open menu" || aria === "مینو") &&
          (b.parentNode === document.body || b.closest("body>.topbar,header,.topbar"))) {
        seen.push(b); out.push(b);
      }
    });
    out.sort(function (a, b) { return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1; });
    return out;
  }
  function menuGuarantee() {
    /* Exactly ONE Menu — baaki layers ke duplicate hatao. Public pages
       (login/index) par topbar ka apna nav hai, wahan Menu nahi banta. */
    var btns = menuButtons31();
    if (btns.length > 1) {
      btns.slice(1).forEach(function (b) {
        if (b.id === "afMenuBtn") { var c = document.getElementById("afDrawerClose"); if (c) c.remove(); }
        if (b.id === "proMenuBtn") { var sc = document.getElementById("proScrim"); if (sc) sc.remove(); }
        b.remove();
      });
      btns = menuButtons31();
    }
    var sb = document.querySelector(".sidebar,.pro-rail,.pro-shell");
    if (!btns.length && sb && !document.documentElement.classList.contains("bl-public-hide")) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "v31-menu-btn";
      b.setAttribute("aria-label", lang() === "ur" ? "مینو" : "Open menu");
      b.setAttribute("aria-expanded", "false");
      b.innerHTML = '<svg class="v28-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>' +
        (lang() === "ur" ? "مینو" : "Menu") + "</span>";
      b.addEventListener("click", function () {
        var open = sb.classList.toggle("bl-open");
        sb.classList.toggle("af-open", open);
        sb.classList.toggle("pro-open", open);
        document.body.classList.toggle("pro-nav-open", open);
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.body.appendChild(b);
    }
    /* Menu label selected language mein, icon hamesha SVG. */
    menuButtons31().forEach(function (b) {
      if (!b.querySelector("svg")) {
        b.insertBefore(svg("grid", "v28-ic"), b.firstChild);
      }
      var sp = b.querySelector("span");
      var want = lang() === "ur" ? "مینو" : "Menu";
      if (sp && sp.textContent.trim() !== want) sp.textContent = want;
      else if (!sp && /menu|مینو/i.test(b.textContent)) {
        b.childNodes.forEach(function (nd) {
          if (nd.nodeType === 3 && /menu|مینو/i.test(nd.nodeValue)) nd.nodeValue = " " + want;
        });
      }
    });
  }
  var PRICE_NOTE_EN = "GADMS pricing, plain: Base $72/month, Advance $149/month, Pro $199/month " +
    "(yearly billing saves 20%: $691.20 / $1,430.40 / $1,910.40 per year). This is the GADMS subscription only — " +
    "build, export and the store kit are included in your plan; store publishing, cloud build, ads and " +
    "in-app purchases are Coming Soon. Store developer fees are separate and paid to the store, not to " +
    "Branleash: Google Play $25 one-time, Apple Developer $99/year. Prices are owner-adjustable and may " +
    "change anytime; the current price is always shown before you pay.";
  var PRICE_NOTE_UR = "GADMS قیمتیں، سادہ الفاظ میں: بیس $72/مہینہ، ایڈوانس $149/مہینہ، پرو $199/مہینہ " +
    "(سالانہ بلنگ پر 20% بچت: $691.20 / $1,430.40 / $1,910.40 فی سال)۔ یہ صرف GADMS سبسکرپشن ہے — بلڈ، برآمد اور " +
    "اسٹور کٹ آپ کے پلان میں شامل ہیں؛ اسٹور اشاعت، کلاؤڈ بلڈ، اشتہارات اور ایپ کے اندر خریداری جلد آ رہے ہیں۔ " +
    "اسٹور ڈویلپر فیس الگ ہے اور اسٹور کو ادا کی جاتی ہے، بران لیش کو نہیں: گوگل پلے $25 ایک بار، ایپل ڈویلپر " +
    "$99/سال۔ قیمتیں مالک کی مرضی سے کسی بھی وقت تبدیل ہو سکتی ہیں؛ موجودہ قیمت ادائیگی سے پہلے ہمیشہ دکھائی جاتی ہے۔";
  function pricingNote() {
    var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (["index.html", "subscription.html", "licence.html", "services.html", "checkout.html", "cart.html"].indexOf(page) < 0) return;
    if (document.querySelector(".v28-price-note,.v31-price-note")) return;
    /* Index/subscription par ye note source mein pehle se hai. */
    var bodyTxt = document.body ? document.body.textContent : "";
    if (bodyTxt.indexOf("Google Play $25") > -1 && bodyTxt.indexOf("Apple Developer $99") > -1) return;
    var anchor = document.querySelector(".plans,.pricing,.price-grid,.main .panel,main .panel,.main,main");
    if (!anchor) return;
    var note = document.createElement("p");
    note.className = "v28-price-note v31-price-note";
    note.textContent = lang() === "ur" ? PRICE_NOTE_UR : PRICE_NOTE_EN;
    if (anchor.classList.contains("main") || anchor.tagName === "MAIN") anchor.appendChild(note);
    else anchor.insertAdjacentElement("afterend", note);
  }
  function loginGuard() {
    var page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page !== "login.html") return;
    var trust = document.getElementById("trustText");
    if (trust && /anti-block/i.test(trust.textContent)) {
      trust.innerHTML = "✓ Playable templates and builder in your browser<br>" +
        "✓ Full calculation before you spend — nothing is charged without your approval<br>" +
        "✓ 15 languages • Mobile friendly";
    }
    ["loginBtn", "createBtn", "resetBtn", "contBtn", "kycBtn"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) {
        b.style.setProperty("background", "#065f3c", "important");
        b.style.setProperty("color", "#ffffff", "important");
        b.style.setProperty("opacity", "1", "important");
        b.style.setProperty("visibility", "visible", "important");
      }
    });
  }
  function contrastButtons() {
    /* Gehre green/teal button par kaala text kabhi nahi: safed, AA. */
    document.querySelectorAll("button,.btn,a.btn").forEach(function (el) {
      if (el.closest(".sidebar,.pro-shell,.hero,.pro-hero,.cta,.footer")) return;
      var bg = parseRgb(getComputedStyle(el).backgroundColor);
      if (!bg) return;
      var L = lum(bg);
      if (L < 0.18) el.style.setProperty("color", "#ffffff", "important");
      else if (L > 0.55) {
        var fg = parseRgb(getComputedStyle(el).color);
        if (fg && lum(fg) > 0.35) el.style.setProperty("color", "#14201a", "important");
      }
    });
  }

  var busy = false, timer = null;
  function run() {
    if (busy || !document.body) return;
    busy = true;
    try { applyUrdu(); replaceEmoji(); fixHub(); chrome(); cleanStray(); sidebarGuarantee(); menuGuarantee(); pricingNote(); loginGuard(); } catch (e) {}
    busy = false;
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(run, 200); }
  function start() {
    run();
    setTimeout(function () { run(); fixContrast(); contrastButtons(); }, 700);
    setTimeout(function () { run(); fixContrast(); contrastButtons(); }, 2000);
    setTimeout(function () { run(); contrastButtons(); }, 3600);
    if (document.body && window.MutationObserver) {
      new MutationObserver(function (muts) {
        if (busy) return;
        if (muts.some(function (m) { return m.addedNodes && m.addedNodes.length; })) schedule();
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
