// GADMS Top-5 Studio v28 — professional, browser-real tools for small,
// medium and large businesses. Everything runs on this device: plan,
// simulate, check and download. Nothing spends, sends or publishes.
// Android/iOS cloud build, store publishing, multiplayer and live
// ads/IAP stay Coming Soon (company phase) — labelled, never inflated.
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var LANG = "en";
  try { LANG = (localStorage.getItem("lang") || "en").slice(0, 2); } catch (e) {}
  // Panel titles/buttons in all 15 interface languages (en + 14).
  var T = {
    studio: {en:"Top-5 Studio",ur:"ٹاپ 5 اسٹوڈیو",ar:"استوديو أفضل 5",fa:"استودیو ۵ برتر",hi:"टॉप 5 स्टूडियो",bn:"টপ ৫ স্টুডিও",es:"Estudio Top 5",fr:"Studio Top 5",pt:"Estúdio Top 5",tr:"En İyi 5 Stüdyo",id:"Studio Top 5",zh:"五强工作室",ru:"Студия Топ-5",de:"Top-5-Studio",ja:"トップ5スタジオ"},
    live: {en:"Live",ur:"لائیو",ar:"مباشر",fa:"زنده",hi:"लाइव",bn:"লাইভ",es:"En vivo",fr:"En direct",pt:"Ao vivo",tr:"Canlı",id:"Langsung",zh:"实时",ru:"Вживую",de:"Live",ja:"ライブ"},
    download: {en:"Download",ur:"ڈاؤن لوڈ",ar:"تنزيل",fa:"دانلود",hi:"डाउनलोड",bn:"ডাউনলোড",es:"Descargar",fr:"Télécharger",pt:"Baixar",tr:"İndir",id:"Unduh",zh:"下载",ru:"Скачать",de:"Herunterladen",ja:"ダウンロード"},
    run: {en:"Run check",ur:"چیک چلائیں",ar:"تشغيل الفحص",fa:"اجرای بررسی",hi:"जाँच चलाएँ",bn:"পরীক্ষা চালান",es:"Ejecutar",fr:"Lancer",pt:"Executar",tr:"Kontrolü çalıştır",id:"Jalankan",zh:"运行检查",ru:"Запустить",de:"Prüfen",ja:"チェック実行"}
  };
  function t(k) { return (T[k] && (T[k][LANG] || T[k].en)) || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
  function el(id) { return document.getElementById(id); }
  function num(id, d) { var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isNaN(v) ? (d || 0) : v; }
  function val(id) { var e = el(id); return e ? e.value : ""; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function money(n) { return "$" + Math.round(n).toLocaleString(); }
  function download(name, content, type) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }

  function injectCss() {
    if (el("gadmsTop5Css")) return;
    var s = document.createElement("style"); s.id = "gadmsTop5Css";
    s.textContent =
      ".t5panel{background:var(--brand-card,#fff);color:var(--brand-on-card,#12211a);border:1px solid var(--brand,#0a7d4f);border-radius:16px;padding:20px;margin:18px auto;max-width:1120px;box-shadow:0 10px 30px -18px rgba(0,0,0,.35)}" +
      ".t5panel h3{color:var(--brand-heading-ink,var(--brand-ink,#065f3c));margin:0 0 6px;font-size:20px}" +
      ".t5sub{color:var(--brand-card-muted,#3d4f45);line-height:1.6;margin:0 0 14px}" +
      ".t5row{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end}" +
      ".t5field{flex:1;min-width:160px}.t5field label{display:block;font-weight:700;font-size:13px;margin-bottom:5px;color:var(--brand-on-card,#12211a)}" +
      ".t5field input,.t5field select,.t5field textarea{width:100%;box-sizing:border-box;padding:10px;border:1.5px solid var(--brand-ink,#065f3c);border-radius:10px;background:#fff;color:#12211a;font:inherit}" +
      ".t5btn{background:var(--brand,#0a7d4f);color:var(--brand-on,#fff);border:2px solid var(--brand,#0a7d4f);border-radius:999px;padding:11px 20px;font-weight:800;cursor:pointer;font:inherit}" +
      ".t5btn.ghost{background:var(--brand-card,#fff);color:var(--brand-ink,#065f3c)}" +
      ".t5badge{display:inline-block;background:var(--brand-soft,#e3f2ea);color:var(--brand-ink,#065f3c);border:1px solid var(--brand,#0a7d4f);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;vertical-align:middle}" +
      ".t5badge.soon{background:#fff3cd;color:#6b4e00;border-color:#b58900}" +
      ".t5out{margin-top:14px;line-height:1.65}.t5out table{width:100%;border-collapse:collapse;margin:10px 0}" +
      ".t5out th,.t5out td{border-bottom:1px solid var(--brand-soft,#dce8e0);padding:8px;text-align:left;vertical-align:top}" +
      ".t5kpis{display:flex;gap:12px;flex-wrap:wrap;margin:12px 0}.t5kpi{flex:1;min-width:150px;border:1px solid var(--brand,#0a7d4f);border-radius:12px;padding:14px;background:var(--brand-soft,#eef5f1);color:var(--brand-on-card,#12211a)}" +
      ".t5kpi b{font-size:22px;color:var(--brand-ink,#065f3c);display:block}" +
      ".t5bar{height:14px;border-radius:99px;background:var(--brand-soft,#e3f2ea);overflow:hidden}.t5bar i{display:block;height:100%;background:var(--brand,#0a7d4f)}" +
      ".t5panel :focus-visible{outline:3px solid var(--brand-ink,#065f3c);outline-offset:2px}";
    document.head.appendChild(s);
  }
  function panel(title, badge, sub, inner) {
    injectCss();
    var main = document.querySelector(".main") || document.querySelector(".wrap") || document.body;
    var d = document.createElement("section");
    d.className = "t5panel"; d.setAttribute("aria-label", title);
    d.innerHTML = "<h3>" + esc(t("studio")) + " — " + esc(title) +
      ' <span class="t5badge' + (badge === "Coming Soon" ? " soon" : "") + '">' +
      esc(badge === "Live" ? t("live") : badge) + "</span></h3>" +
      (sub ? '<p class="t5sub">' + esc(sub) + "</p>" : "") + inner;
    if (main === document.body) {
      var foot = document.querySelector(".footer");
      if (foot) document.body.insertBefore(d, foot); else document.body.appendChild(d);
    } else main.appendChild(d);
    return d;
  }
  function field(label, inner) { return '<div class="t5field"><label>' + esc(label) + "</label>" + inner + "</div>"; }
  function inp(id, type, v, extra) { return '<input id="' + id + '" type="' + type + '" value="' + esc(v) + '" ' + (extra || "") + ">"; }
  function sel(id, opts, cur) {
    return '<select id="' + id + '">' + opts.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
      return '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? " selected" : "") + ">" + esc(l) + "</option>";
    }).join("") + "</select>";
  }
  function kpis(rows) {
    return '<div class="t5kpis">' + rows.map(function (r) {
      return '<div class="t5kpi"><b>' + esc(r[1]) + "</b>" + esc(r[0]) + (r[2] ? "<br><small>" + esc(r[2]) + "</small>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function bar(pct) { return '<div class="t5bar"><i style="width:' + clamp(pct, 0, 100) + '%"></i></div>'; }

  /* ===== Business class parameters: small / medium / large / agency ===== */
  var CLASSES = {
    small: { label: "Small business / solo creator", team: "1–3 people", projects: "1 game or app", route: "Web playable first, then store kit",
      timeline: "Playable in days; launch-ready in 2–4 weeks", scope: "One genre template, branded; catalog/booking/loyalty app",
      support: "Self-serve guide + Branleash AI command", risk: "Doing everything alone — keep scope to one title" },
    medium: { label: "Medium business / growing studio", team: "4–20 people", projects: "2–5 titles, live-ops calendar",
      route: "Web + Google Play route (12-tester closed test planned)", timeline: "First title 4–8 weeks; monthly updates",
      scope: "Multiple genres, tweak panel, leaderboard, ASO + campaigns", support: "Team roles, playtest cohorts, funnel reports",
      risk: "Retention, not launch — budget for updates and marketing" },
    large: { label: "Large business / publisher / agency", team: "20+ people, multiple clients", projects: "Portfolio + white-label clients",
      route: "Portfolio pipeline, agency packages, client reporting", timeline: "Rolling releases; 90-day plan per title",
      scope: "All genres + business apps, economy design, A/B tests", support: "Capacity/RACI planning, partner share, priority queue",
      risk: "Quality gates across titles — release scorecard on every build" }
  };
  function classFit() {
    var p = panel("Business Class Fit — Small, Medium, Large", "Live",
      "Tell GADMS your size and goal. You get the right scope, route, timeline and credit estimate before you spend. Prices stay owner-adjustable — this shows work units, never a locked price.",
      '<div class="t5row">' +
      field("Business class", sel("t5Class", [["small","Small (1–3 people)"],["medium","Medium (4–20)"],["large","Large / agency (20+)"]], "small")) +
      field("Goal", sel("t5Goal", [["branded","Branded game for my business"],["earn","Earn from ads / purchases"],["app","Business app (orders, booking)"],["clients","Build for clients (agency)"],["learn","Learn / school / quiz"]])) +
      field("Players / customers per month (target)", inp("t5Users", "number", 5000, 'min="0"')) +
      field("Team hours per week", inp("t5Hours", "number", 10, 'min="1" max="200"')) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5FitBtn">' + esc(t("run")) + '</button>' +
      '<button type="button" class="t5btn ghost" id="t5FitDl">' + esc(t("download")) + ' plan (.md)</button></div><div class="t5out" id="t5FitOut"></div>');
    if (!p) return;
    var last = "";
    function run() {
      var c = CLASSES[val("t5Class")] || CLASSES.small;
      var users = Math.max(0, num("t5Users", 0)), hours = Math.max(1, num("t5Hours", 10));
      var goal = val("t5Goal");
      var genre = { branded: "Runner / Puzzle with your logo, colours and offer", earn: "Hyper-casual Runner or Puzzle (rewarded-ad friendly)",
        app: "Catalog + WhatsApp order, or Booking app", clients: "Template portfolio + white-label kit per client",
        learn: "Quiz game with question bank and streaks" }[goal];
      var baseUnits = { small: 120, medium: 420, large: 1200 }[val("t5Class")];
      var units = Math.round(baseUnits * (1 + Math.log10(users + 10) / 6));
      var weeks = clamp(Math.round(units / (hours * 6)), 1, 26);
      var rows = [["Class", c.label], ["Team", c.team], ["Projects", c.projects], ["Recommended build", genre],
        ["Launch route", c.route], ["Timeline", c.timeline + " (your pace: ~" + weeks + " weeks at " + hours + " hrs/week)"],
        ["Scope that fits", c.scope], ["Support level", c.support], ["Watch out", c.risk],
        ["Estimated work units", units + " credits (owner-adjustable rate; full calculation before any spend)"],
        ["Coming Soon", "Android/iOS cloud build, store publishing, multiplayer, live ads/IAP — company phase"]];
      el("t5FitOut").innerHTML = kpis([["Work units", units], ["Your pace", "~" + weeks + " weeks"], ["Route", val("t5Class") === "small" ? "Web first" : "Web + store route"]]) +
        "<table>" + rows.map(function (r) { return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>";
      last = "# GADMS Business Class Plan\n\n" + rows.map(function (r) { return "- **" + r[0] + ":** " + r[1]; }).join("\n") +
        "\n\nPrices are owner-adjustable. Android/iOS cloud build, store publishing, multiplayer and live ads/IAP are Coming Soon.\n";
      store("gadms_class_fit", { cls: val("t5Class"), goal: goal, users: users, hours: hours });
    }
    el("t5FitBtn").addEventListener("click", run);
    el("t5FitDl").addEventListener("click", function () { if (!last) run(); download("gadms-business-class-plan.md", last); });
    run();
  }

  /* ===== Game Design Document generator ===== */
  function gdd() {
    var p = panel("Game Design Document (GDD) Generator", "Live",
      "A professional one-page design brief: core loop, difficulty curve, retention hooks, monetisation fit and risks — scored before you build.",
      '<div class="t5row">' +
      field("Game name", inp("t5Name", "text", "My Game")) +
      field("Genre", sel("t5Genre", ["Runner","Platformer","Puzzle","Racing","Shooter","Quiz","Tycoon","Business App"])) +
      field("Audience", sel("t5Aud", [["kids","Kids (under 13)"],["family","Family"],["teens","Teens"],["adults","Adults"],["business","Business customers"]])) +
      field("Session length (minutes)", inp("t5Sess", "number", 3, 'min="1" max="60"')) +
      field("Earning model", sel("t5Mon", [["none","No earning (branding)"],["ads","Rewarded ads"],["iap","In-app purchases"],["both","Ads + purchases"],["leads","Leads / orders"]])) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5GddBtn">Generate GDD</button>' +
      '<button type="button" class="t5btn ghost" id="t5GddDl">' + esc(t("download")) + ' GDD (.md)</button></div><div class="t5out" id="t5GddOut"></div>');
    if (!p) return;
    var last = "";
    function run() {
      var genre = val("t5Genre"), aud = val("t5Aud"), sess = clamp(num("t5Sess", 3), 1, 60), mon = val("t5Mon");
      var loops = { Runner: "Run → dodge → collect → beat best distance", Platformer: "Jump → collect → stomp → reach the door",
        Puzzle: "Match → cascade → hit target in limited moves", Racing: "Race → near-miss → nitro → beat best time",
        Shooter: "Shoot waves → power-up → boss every 3rd wave", Quiz: "Answer fast → streak bonus → lifeline → top score",
        Tycoon: "Tap → earn → upgrade shop → hit goal tiers", "Business App": "Browse → cart/booking → WhatsApp confirm → repeat order" };
      var score = 100, notes = [];
      if (aud === "kids" && (mon === "ads" || mon === "both")) { score -= 25; notes.push("Kids + ads: strict store rules — use family-safe, non-personalised ads only, or switch to branding."); }
      if (sess > 15 && genre !== "Tycoon") { score -= 10; notes.push("Long sessions hurt casual retention — add save points every 2–3 minutes."); }
      if (mon === "iap" && aud === "business") { score -= 10; notes.push("Business customers prefer orders/leads over in-app purchases."); }
      if (!notes.length) notes.push("Design fits the audience and earning model. Keep the first 30 seconds teach-free: play first, explain inside the game.");
      var curve = [1,2,3,4,5].map(function (lv) {
        return "<tr><td>Level tier " + lv + "</td><td>Speed/density " + (70 + lv * 15) + "%</td><td>Target win rate " + (92 - lv * 9) + "%</td><td>" +
          (lv === 1 ? "Teach one mechanic" : lv === 3 ? "First boss / goal" : lv === 5 ? "Mastery + leaderboard push" : "New twist, same controls") + "</td></tr>";
      }).join("");
      el("t5GddOut").innerHTML = kpis([["Design score", score + "/100"], ["Session", sess + " min"], ["Core loop", genre]]) +
        "<p><b>Core loop:</b> " + esc(loops[genre]) + "</p><table><tr><th>Stage</th><th>Difficulty</th><th>Win rate</th><th>Job</th></tr>" + curve + "</table>" +
        "<p><b>Retention hooks:</b> daily streak, best-score chase, share-score card, new level tier weekly.</p>" +
        "<p><b>Notes:</b> " + esc(notes.join(" ")) + "</p>" +
        "<p><b>Risks:</b> no copied names/characters/music (store rejection); own/CC0 assets only; template-clone rejection — brand, levels and content must be truly yours.</p>";
      last = "# GDD — " + val("t5Name") + "\n\n- Genre: " + genre + "\n- Audience: " + aud + "\n- Session: " + sess + " min\n- Earning: " + mon +
        "\n- Core loop: " + loops[genre] + "\n- Design score: " + score + "/100\n- Notes: " + notes.join(" ") +
        "\n\nLive ads/IAP and store publishing: Coming Soon.\n";
    }
    el("t5GddBtn").addEventListener("click", run);
    el("t5GddDl").addEventListener("click", function () { if (!last) run(); download("gadms-gdd.md", last); });
    run();
  }

  /* ===== Play: performance + accessibility profiler ===== */
  function profiler() {
    var saved = load("gadms_access", {});
    var p = panel("Performance & Accessibility Check", "Live",
      "Measures this device's real frame rate, then sets accessibility options that save on this device: reduced motion, bigger touch targets, high-contrast play.",
      '<div class="t5row">' +
      field("Reduced motion", sel("t5Motion", [["off","Off"],["on","On"]], saved.motion || "off")) +
      field("Touch target size", sel("t5Touch", [["standard","Standard"],["large","Large (easier taps)"]], saved.touch || "standard")) +
      field("Colour-safe palette", sel("t5Palette", [["standard","Standard"],["safe","Colourblind-safe"]], saved.palette || "standard")) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5FpsBtn">Measure FPS (3 seconds)</button>' +
      '<button type="button" class="t5btn ghost" id="t5AccBtn">Save accessibility settings</button></div><div class="t5out" id="t5FpsOut"></div>');
    if (!p) return;
    el("t5AccBtn").addEventListener("click", function () {
      var s = { motion: val("t5Motion"), touch: val("t5Touch"), palette: val("t5Palette") };
      store("gadms_access", s); window.GADMS_ACCESS = s;
      el("t5FpsOut").innerHTML = "<p>Saved on this device. Reduced motion: <b>" + esc(s.motion) + "</b> · Touch: <b>" + esc(s.touch) +
        "</b> · Palette: <b>" + esc(s.palette) + "</b>. Keyboard: arrow keys / space work in every template; pause when the tab hides.</p>";
    });
    el("t5FpsBtn").addEventListener("click", function () {
      var frames = 0, start = performance.now(), worst = 0, lastT = start;
      el("t5FpsOut").innerHTML = "<p>Measuring… keep this tab in front.</p>";
      function tick(now) {
        frames++; worst = Math.max(worst, now - lastT); lastT = now;
        if (now - start < 3000) requestAnimationFrame(tick);
        else {
          var fps = Math.round(frames / ((now - start) / 1000));
          var verdict = fps >= 50 ? "Smooth — flagship ready" : fps >= 30 ? "Playable — good for low-end Android" : "Heavy — reduce particles/effects in Tweak Panel";
          el("t5FpsOut").innerHTML = kpis([["Frame rate", fps + " FPS"], ["Worst frame", Math.round(worst) + " ms"], ["Verdict", verdict]]) + bar(fps / 60 * 100) +
            "<p>Target: 60 FPS flagship, 30+ FPS on low-end Android. HTML5 export stays ~10 KB with zero external requests, so loading stays fast on slow internet.</p>";
        }
      }
      requestAnimationFrame(tick);
    });
  }

  /* ===== Builder: seeded level pack + difficulty curve ===== */
  function levelPack() {
    var p = panel("Level Pack Generator & Difficulty Curve", "Live",
      "Generate a seeded pack of levels (same seed = same pack, shareable with your team) and check the difficulty curve before players feel it.",
      '<div class="t5row">' +
      field("Seed (any number)", inp("t5Seed", "number", 42)) +
      field("Levels in pack", inp("t5Levels", "number", 10, 'min="1" max="100"')) +
      field("Start difficulty %", inp("t5Start", "number", 40, 'min="5" max="95"')) +
      field("End difficulty %", inp("t5End", "number", 90, 'min="10" max="100"')) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5PackBtn">Generate pack</button>' +
      '<button type="button" class="t5btn ghost" id="t5PackDl">' + esc(t("download")) + ' pack (.json)</button></div><div class="t5out" id="t5PackOut"></div>');
    if (!p) return;
    var last = "";
    function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
    function run() {
      var r = rng(Math.round(num("t5Seed", 42))), n = clamp(Math.round(num("t5Levels", 10)), 1, 100);
      var a = clamp(num("t5Start", 40), 5, 95), b = clamp(num("t5End", 90), 10, 100);
      var levels = [], rows = "";
      for (var i = 1; i <= n; i++) {
        var diff = Math.round(a + (b - a) * (n === 1 ? 0 : (i - 1) / (n - 1)) + (r() * 8 - 4));
        diff = clamp(diff, 5, 100);
        var lv = { level: i, difficulty: diff, coins: 5 + Math.round(r() * 15), enemies: Math.round(diff / 18),
          spikes: Math.round(diff / 25), theme: ["Sky","Neon","Sunset","Forest"][Math.floor(r() * 4)],
          goal: i % 5 === 0 ? "Boss / goal tier" : "Reach the door" };
        levels.push(lv);
        if (i <= 12) rows += "<tr><td>" + i + "</td><td>" + diff + "% " + bar(diff) + "</td><td>" + lv.coins + "</td><td>" + lv.enemies + "</td><td>" + esc(lv.theme) + "</td><td>" + esc(lv.goal) + "</td></tr>";
      }
      var smooth = Math.abs(b - a) / Math.max(1, n - 1) <= 12;
      el("t5PackOut").innerHTML = kpis([["Levels", n], ["Curve", a + "% → " + b + "%"], ["Verdict", smooth ? "Smooth ramp" : "Too steep — add levels"]]) +
        "<table><tr><th>#</th><th>Difficulty</th><th>Coins</th><th>Enemies</th><th>Theme</th><th>Goal</th></tr>" + rows + "</table>" +
        (n > 12 ? "<p>Showing first 12 — full pack is in the download.</p>" : "");
      last = JSON.stringify({ seed: Math.round(num("t5Seed", 42)), generatedBy: "GADMS Top-5 Studio", levels: levels }, null, 2);
    }
    el("t5PackBtn").addEventListener("click", run);
    el("t5PackDl").addEventListener("click", function () { if (!last) run(); download("gadms-level-pack.json", last, "application/json"); });
    run();
  }

  /* ===== Characters: battle balance Monte Carlo ===== */
  function balance() {
    var p = panel("Character Balance Simulator", "Live",
      "1,000 simulated battles between two characters. Fair is 45–55% — outside that, players feel it in a day.",
      '<div class="t5row">' +
      field("Hero A name", inp("t5AName", "text", "Hero A")) + field("A attack", inp("t5AAtk", "number", 30)) +
      field("A health", inp("t5AHp", "number", 300)) + field("A speed", inp("t5ASpd", "number", 10)) +
      field("Hero B name", inp("t5BName", "text", "Hero B")) + field("B attack", inp("t5BAtk", "number", 34)) +
      field("B health", inp("t5BHp", "number", 260)) + field("B speed", inp("t5BSpd", "number", 12)) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5BalBtn">Simulate 1,000 battles</button></div><div class="t5out" id="t5BalOut"></div>');
    if (!p) return;
    function run() {
      var A = { n: val("t5AName") || "A", atk: Math.max(1, num("t5AAtk", 30)), hp: Math.max(10, num("t5AHp", 300)), spd: Math.max(1, num("t5ASpd", 10)) };
      var B = { n: val("t5BName") || "B", atk: Math.max(1, num("t5BAtk", 34)), hp: Math.max(10, num("t5BHp", 260)), spd: Math.max(1, num("t5BSpd", 12)) };
      var winsA = 0, rounds = 0;
      for (var i = 0; i < 1000; i++) {
        var ha = A.hp, hb = B.hp, turnA = A.spd >= B.spd, r = 0;
        while (ha > 0 && hb > 0 && r < 200) {
          r++;
          var crit = Math.random() < 0.1 ? 1.6 : 1;
          if (turnA) hb -= A.atk * (0.8 + Math.random() * 0.4) * crit;
          else ha -= B.atk * (0.8 + Math.random() * 0.4) * crit;
          turnA = !turnA;
        }
        rounds += r; if (hb <= 0) winsA++;
      }
      var pct = Math.round(winsA / 10);
      var verdict = pct >= 45 && pct <= 55 ? "Balanced — ship it" : pct > 55 ? A.n + " is too strong — trim attack/health" : B.n + " is too strong — trim attack/health";
      el("t5BalOut").innerHTML = kpis([[A.n + " win rate", pct + "%"], [B.n + " win rate", (100 - pct) + "%"],
        ["Avg battle", Math.round(rounds / 1000) + " rounds"], ["Verdict", verdict]]) + bar(pct);
    }
    el("t5BalBtn").addEventListener("click", run); run();
  }

  /* ===== Graphics/Assets: AA contrast checker + SVG brand kit + licence ===== */
  function lum(hex) {
    hex = String(hex || "#000000").replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(function (c) { return c + c; }).join("");
    var rgb = [0, 2, 4].map(function (i) { return parseInt(hex.substr(i, 2), 16) / 255; });
    var f = rgb.map(function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function graphicsKit() {
    var p = panel("Brand Contrast (AA) Checker & SVG Kit", "Live",
      "Check your brand colours against WCAG AA (4.5:1 for text) before they reach a store screenshot — then download a clean SVG logo/icon kit.",
      '<div class="t5row">' +
      field("Brand name", inp("t5Brand", "text", "My Game")) +
      field("Brand colour", inp("t5C1", "color", "#0a7d4f")) +
      field("Text colour", inp("t5C2", "color", "#ffffff")) +
      field("Background colour", inp("t5C3", "color", "#ffffff")) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5ConBtn">' + esc(t("run")) + '</button>' +
      '<button type="button" class="t5btn ghost" id="t5SvgDl">' + esc(t("download")) + ' SVG kit</button></div><div class="t5out" id="t5ConOut"></div>');
    if (!p) return;
    function run() {
      var r1 = ratio(val("t5C2"), val("t5C1")), r2 = ratio(val("t5C1"), val("t5C3"));
      function badge(r) { return r >= 4.5 ? "✅ AA pass" : r >= 3 ? "⚠️ Large text only" : "❌ Fail — darken/lighten"; }
      el("t5ConOut").innerHTML = "<table><tr><th>Pair</th><th>Ratio</th><th>WCAG</th></tr>" +
        "<tr><td>Text on brand button</td><td>" + r1.toFixed(2) + ":1</td><td>" + badge(r1) + "</td></tr>" +
        "<tr><td>Brand headings on background</td><td>" + r2.toFixed(2) + ":1</td><td>" + badge(r2) + "</td></tr></table>" +
        "<p>Owner colour note: GADMS auto-picks black/white text on your owner colour and darkens headings when needed, so every page stays AA. Asset rule: own/CC0/licensed only — keep the source record for every asset; copied art means store rejection.</p>";
    }
    el("t5ConBtn").addEventListener("click", run);
    el("t5SvgDl").addEventListener("click", function () {
      var name = esc(val("t5Brand") || "My Game"), c = val("t5C1"), tc = val("t5C2");
      var initial = esc((val("t5Brand") || "G").trim().charAt(0).toUpperCase() || "G");
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">' +
        '<rect width="1024" height="1024" rx="220" fill="' + c + '"/>' +
        '<circle cx="512" cy="430" r="190" fill="none" stroke="' + tc + '" stroke-width="36"/>' +
        '<text x="512" y="510" font-family="Arial,sans-serif" font-size="240" font-weight="800" fill="' + tc + '" text-anchor="middle">' + initial + "</text>" +
        '<text x="512" y="800" font-family="Arial,sans-serif" font-size="92" font-weight="700" fill="' + tc + '" text-anchor="middle">' + name + "</text></svg>";
      download("gadms-brand-kit.svg", svg, "image/svg+xml");
    });
    run();
  }

  /* ===== Apps: blueprint / data model generator ===== */
  function appBlueprint() {
    var p = panel("App Blueprint — Screens, Data & Roles", "Live",
      "A professional blueprint before you build: screens, data fields, who can see what, and offline rules. Download it and build exactly that.",
      '<div class="t5row">' +
      field("Business type", sel("t5Biz", [["shop","Shop / catalog"],["clinic","Clinic / booking"],["school","School / coaching"],["salon","Salon / services"],["gym","Gym / fitness"],["agency","Agency / clients"]])) +
      field("App name", inp("t5AppName", "text", "My App")) +
      field("Login needed?", sel("t5Login", [["no","No — open + WhatsApp"],["yes","Yes — customer accounts"]])) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5BpBtn">Generate blueprint</button>' +
      '<button type="button" class="t5btn ghost" id="t5BpDl">' + esc(t("download")) + ' blueprint (.md)</button></div><div class="t5out" id="t5BpOut"></div>');
    if (!p) return;
    var last = "";
    var MAP = {
      shop: { screens: "Home, Catalog, Product, Cart, WhatsApp Order, Offers", data: "product(name, price, photo, stock), order(items, total, phone, status)", roles: "Owner: all · Staff: orders · Customer: own orders" },
      clinic: { screens: "Home, Doctors, Slots, Book, My Visits, Reminders", data: "doctor(name, specialty), slot(date, time, taken), booking(patient, phone, status)", roles: "Owner: all · Reception: bookings · Patient: own visits only" },
      school: { screens: "Home, Courses, Quiz, Results, Fees, Notices", data: "course(title, fee), student(name, class), result(score, date)", roles: "Admin: all · Teacher: own class · Student: own results" },
      salon: { screens: "Home, Services, Stylists, Book Slot, Loyalty Card", data: "service(name, price, minutes), booking(customer, slot, stylist)", roles: "Owner: all · Stylist: own bookings · Customer: own card" },
      gym: { screens: "Home, Plans, Trainers, Class Slots, Progress", data: "plan(name, price), member(name, expiry), session(date, trainer)", roles: "Owner: all · Trainer: own members · Member: own progress" },
      agency: { screens: "Clients, Projects, Approvals, Reports, Invoices", data: "client(name, brand), project(status, deadline), approval(item, decision)", roles: "Agency admin: all · Client: own projects only" }
    };
    function run() {
      var m = MAP[val("t5Biz")], login = val("t5Login") === "yes";
      var rows = [["Screens", m.screens], ["Data model", m.data], ["Roles & privacy", m.roles],
        ["Offline rule", "Catalog/screens cached on device; orders/bookings queue and send when internet returns"],
        ["Login", login ? "Customer accounts — store needs demo login + account deletion" : "No login — fastest approval, WhatsApp is the identity"],
        ["Store route", "HTML5/PWA today; Android/iOS packaged build Coming Soon"],
        ["Privacy", "Collect only what the screens need; privacy policy + Data Safety answers in Publishing pack"]];
      el("t5BpOut").innerHTML = "<table>" + rows.map(function (r) { return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>";
      last = "# App Blueprint — " + val("t5AppName") + "\n\n" + rows.map(function (r) { return "- **" + r[0] + ":** " + r[1]; }).join("\n") + "\n";
    }
    el("t5BpBtn").addEventListener("click", run);
    el("t5BpDl").addEventListener("click", function () { if (!last) run(); download("gadms-app-blueprint.md", last); });
    run();
  }

  /* ===== Builds/Publishing: release gate + version/changelog ===== */
  function releaseGate() {
    var checks = ["Playable start-to-finish, no placeholder screens", "Privacy policy page live", "Age rating + ads/IAP declarations done",
      "Icon 512 + screenshots ready", "Tested on low-end Android (30+ FPS)", "Demo login ready (if login exists)",
      "12 testers ready for 14-day closed test (new Play accounts)", "Support email + store fees ready ($25 Play / $99 Apple)",
      "No copied name/character/music; assets own/CC0", "Version + changelog written"];
    var p = panel("Release Gate — Go / No-Go Scorecard", "Live",
      "The checklist stores actually reject on. Score 90+ before you submit. Store submission itself is Coming Soon — this makes you ready the day it opens.",
      checks.map(function (c, i) {
        return '<label style="display:block;padding:7px 0"><input type="checkbox" id="t5Gate' + i + '"> ' + esc(c) + "</label>";
      }).join("") +
      '<div class="t5row" style="margin-top:10px">' + field("Current version", inp("t5Ver", "text", "1.0.0")) +
      field("Change type", sel("t5Change", [["patch","Fix (patch)"],["minor","New feature (minor)"],["major","Big release (major)"]])) + "</div>" +
      '<div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5GateBtn">Score my release</button>' +
      '<button type="button" class="t5btn ghost" id="t5GateDl">' + esc(t("download")) + ' changelog (.md)</button></div><div class="t5out" id="t5GateOut"></div>');
    if (!p) return;
    var last = "";
    function nextVer() {
      var parts = String(val("t5Ver") || "1.0.0").split(".").map(function (x) { return parseInt(x, 10) || 0; });
      while (parts.length < 3) parts.push(0);
      if (val("t5Change") === "major") { parts[0]++; parts[1] = 0; parts[2] = 0; }
      else if (val("t5Change") === "minor") { parts[1]++; parts[2] = 0; }
      else parts[2]++;
      return parts.join(".");
    }
    function run() {
      var done = checks.filter(function (_, i) { return el("t5Gate" + i).checked; }).length;
      var score = Math.round(done / checks.length * 100);
      var verdict = score >= 90 ? "GO — submission-ready" : score >= 60 ? "Nearly — finish the unchecked items" : "NO-GO — stores will reject this";
      el("t5GateOut").innerHTML = kpis([["Release score", score + "/100"], ["Verdict", verdict], ["Next version", nextVer()]]) + bar(score);
      last = "# Changelog\n\n## " + nextVer() + " — " + new Date().toISOString().slice(0, 10) + "\n\n" +
        checks.map(function (c, i) { return "- [" + (el("t5Gate" + i).checked ? "x" : " ") + "] " + c; }).join("\n") +
        "\n\nRelease score: " + score + "/100 (" + verdict + "). Store publishing: Coming Soon.\n";
    }
    el("t5GateBtn").addEventListener("click", run);
    el("t5GateDl").addEventListener("click", function () { run(); download("gadms-changelog.md", last); });
  }

  /* ===== Monetisation: 12-month cohort forecast ===== */
  function cohort() {
    var p = panel("12-Month Revenue Forecast (Cohort Model)", "Live",
      "Honest maths: players decay, revenue follows retention. Change retention and watch the year — that is why updates beat launch day.",
      '<div class="t5row">' +
      field("New players / month", inp("t5New", "number", 10000)) +
      field("D30 retention %", inp("t5Ret", "number", 8, 'min="0" max="80"')) +
      field("Revenue / active player / month ($)", inp("t5Arp", "number", 0.6, 'step="0.1" min="0"')) +
      field("Marketing cost / month ($)", inp("t5Mkt", "number", 500, 'min="0"')) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5CohBtn">Forecast 12 months</button></div><div class="t5out" id="t5CohOut"></div>');
    if (!p) return;
    function run() {
      var fresh = Math.max(0, num("t5New", 0)), ret = clamp(num("t5Ret", 8), 0, 80) / 100;
      var arp = Math.max(0, num("t5Arp", 0)), mkt = Math.max(0, num("t5Mkt", 0));
      var active = 0, totalRev = 0, rows = "";
      for (var m = 1; m <= 12; m++) {
        active = active * (0.35 + ret * 4) + fresh; // decay toward retained core
        var rev = active * arp; totalRev += rev;
        if (m === 1 || m === 3 || m === 6 || m === 12)
          rows += "<tr><td>Month " + m + "</td><td>" + Math.round(active).toLocaleString() + "</td><td>" + money(rev) + "</td><td>" + money(rev - mkt) + "</td></tr>";
      }
      el("t5CohOut").innerHTML = kpis([["Year revenue", money(totalRev)], ["Year profit after marketing", money(totalRev - mkt * 12)],
        ["Month-12 active", Math.round(active).toLocaleString()]]) +
        "<table><tr><th>Month</th><th>Active players</th><th>Revenue</th><th>After marketing</th></tr>" + rows + "</table>" +
        "<p>Live ads/IAP are Coming Soon — this forecast plans the business so launch day is not a guess. Revenue is yours; any GADMS share is written before work starts, never hidden.</p>";
    }
    el("t5CohBtn").addEventListener("click", run); run();
  }

  /* ===== Reports: funnel diagnosis ===== */
  function funnel() {
    var p = panel("Player Funnel Diagnosis", "Live",
      "Paste your numbers. GADMS finds the biggest leak and tells you the fix — in order, biggest first.",
      '<div class="t5row">' +
      field("Installs / plays", inp("t5Inst", "number", 10000)) +
      field("Finished first level %", inp("t5Tut", "number", 62, 'min="0" max="100"')) +
      field("Came back next day (D1) %", inp("t5D1", "number", 28, 'min="0" max="100"')) +
      field("Still playing D7 %", inp("t5D7", "number", 12, 'min="0" max="100"')) +
      field("Paying players %", inp("t5Pay", "number", 2, 'min="0" max="100"')) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5FunBtn">Diagnose my funnel</button></div><div class="t5out" id="t5FunOut"></div>');
    if (!p) return;
    function run() {
      var inst = Math.max(0, num("t5Inst", 0));
      var stages = [
        ["First level finish", clamp(num("t5Tut", 0), 0, 100), 75, "First 30 seconds: remove text, teach by playing, make level 1 almost impossible to lose."],
        ["D1 retention", clamp(num("t5D1", 0), 0, 100), 35, "End session 1 on a cliffhanger: unlock pending, streak started, best-score chase."],
        ["D7 retention", clamp(num("t5D7", 0), 0, 100), 15, "Weekly new level tier + live event; share-score card brings friends back."],
        ["Payer conversion", clamp(num("t5Pay", 0), 0, 100), 3, "First offer after first win, rewarded ads before paywalls, price ladder test."]
      ];
      var rows = stages.map(function (s) {
        var gap = s[2] - s[1];
        return "<tr><td>" + esc(s[0]) + "</td><td>" + s[1] + "% (" + Math.round(inst * s[1] / 100).toLocaleString() + ")</td><td>" + s[2] +
          "%</td><td>" + (gap > 0 ? "⚠️ " + esc(s[3]) : "✅ Healthy — protect it") + "</td></tr>";
      }).join("");
      var worst = stages.slice().sort(function (a, b) { return (b[2] - b[1]) - (a[2] - a[1]); })[0];
      el("t5FunOut").innerHTML = kpis([["Biggest leak", worst[0]], ["Fix first", worst[1] + "% → " + worst[2] + "%"]]) +
        "<table><tr><th>Stage</th><th>You</th><th>Healthy</th><th>Fix</th></tr>" + rows + "</table>" +
        "<p>Online analytics/crash reporting: Coming Soon. Device play analytics on this page are real.</p>";
    }
    el("t5FunBtn").addEventListener("click", run); run();
  }

  /* ===== Planner: 12-week LiveOps calendar ===== */
  function liveOps() {
    var p = panel("12-Week LiveOps Calendar", "Live",
      "Retention is a calendar, not luck: events, seasons, offers and content drops — generated and downloadable.",
      '<div class="t5row">' + field("Game / app name", inp("t5LoName", "text", "My Game")) +
      field("Start date", inp("t5LoDate", "date", new Date().toISOString().slice(0, 10))) + "</div>" +
      '<div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5LoBtn">Generate calendar</button>' +
      '<button type="button" class="t5btn ghost" id="t5LoDl">' + esc(t("download")) + ' (.csv)</button></div><div class="t5out" id="t5LoOut"></div>');
    if (!p) return;
    var last = "";
    var PLAN = ["Launch week: share-score push", "New level tier + streak event", "Community challenge (WhatsApp/social)",
      "Rewarded-ad offer test", "Season theme + character drop", "Leaderboard tournament", "Quiz/brand collab week",
      "Difficulty tune from funnel data", "New genre twist event", "Referral week: invite = reward",
      "Anniversary sale / bonus coins", "Season finale + next-season teaser"];
    function run() {
      var start = new Date(val("t5LoDate") || Date.now());
      var rows = "", csv = "week,start,event\n";
      PLAN.forEach(function (ev, i) {
        var d = new Date(start.getTime() + i * 7 * 864e5);
        var ds = d.toISOString().slice(0, 10);
        rows += "<tr><td>Week " + (i + 1) + "</td><td>" + ds + "</td><td>" + esc(ev) + "</td></tr>";
        csv += (i + 1) + "," + ds + ',"' + ev + '"\n';
      });
      el("t5LoOut").innerHTML = "<table><tr><th>Week</th><th>Starts</th><th>Event</th></tr>" + rows + "</table>" +
        "<p>Run each event's marketing from SCMS/SCCMS in the same Branleash window — game, content and campaign together.</p>";
      last = csv;
    }
    el("t5LoBtn").addEventListener("click", run);
    el("t5LoDl").addEventListener("click", function () { if (!last) run(); download("gadms-liveops-12weeks.csv", last, "text/csv"); });
    run();
  }

  /* ===== Team/Agency: capacity + RACI ===== */
  function capacity() {
    var p = panel("Team Capacity & RACI Planner", "Live",
      "Who does what, and can this team actually ship it? Capacity maths for small, medium and large teams — no over-promising to clients.",
      '<div class="t5row">' +
      field("Team size", inp("t5Team", "number", 4, 'min="1" max="500"')) +
      field("Hours / person / week", inp("t5Hrs", "number", 30, 'min="1" max="80"')) +
      field("Titles in flight", inp("t5Titles", "number", 2, 'min="1" max="50"')) +
      field("Weeks to launch", inp("t5Weeks", "number", 6, 'min="1" max="52"')) +
      '</div><div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5CapBtn">Check capacity</button></div><div class="t5out" id="t5CapOut"></div>');
    if (!p) return;
    function run() {
      var team = Math.max(1, num("t5Team", 1)), hrs = Math.max(1, num("t5Hrs", 30));
      var titles = Math.max(1, num("t5Titles", 1)), weeks = Math.max(1, num("t5Weeks", 6));
      var capacityHrs = team * hrs * weeks * 0.75; // meetings/support eat 25%
      var needPerTitle = 180; // design+build+test+kit, template-based
      var need = needPerTitle * titles;
      var verdict = capacityHrs >= need * 1.2 ? "Comfortable — room for polish" : capacityHrs >= need ? "Tight — protect scope" : "Overloaded — cut titles or add weeks";
      el("t5CapOut").innerHTML = kpis([["Real capacity", Math.round(capacityHrs) + " hrs"], ["Work needed", need + " hrs"], ["Verdict", verdict]]) +
        bar(capacityHrs / need * 100) +
        "<table><tr><th>Job</th><th>Responsible</th><th>Accountable</th><th>Consulted</th><th>Informed</th></tr>" +
        "<tr><td>Design / GDD</td><td>Designer / Branleash AI</td><td>Owner</td><td>Players (playtest)</td><td>Team</td></tr>" +
        "<tr><td>Build / levels</td><td>Builder</td><td>Lead</td><td>Designer</td><td>Client</td></tr>" +
        "<tr><td>Store kit / ASO</td><td>Marketer (SCCMS)</td><td>Owner</td><td>Designer</td><td>Team</td></tr>" +
        "<tr><td>Launch campaign</td><td>SCMS operator</td><td>Owner</td><td>Support</td><td>Players</td></tr></table>";
    }
    el("t5CapBtn").addEventListener("click", run); run();
  }

  /* ===== Feedback analyzer ===== */
  function feedback() {
    var p = panel("Playtest & Review Feedback Analyzer", "Live",
      "Paste reviews or playtest notes (one per line). GADMS counts themes and sentiment, then ranks your fix list.",
      field("Feedback (one comment per line)", '<textarea id="t5Fb" rows="6" placeholder="Too hard on level 3&#10;Love the graphics!&#10;Ads too often&#10;Crashes on my phone"></textarea>') +
      '<div class="t5row" style="margin-top:12px"><button type="button" class="t5btn" id="t5FbBtn">Analyze feedback</button>' +
      '<button type="button" class="t5btn ghost" id="t5FbDl">' + esc(t("download")) + ' fix list (.md)</button></div><div class="t5out" id="t5FbOut"></div>');
    if (!p) return;
    var last = "";
    var THEMES = [["Difficulty", /hard|difficult|stuck|impossible|مشکل/i, "Ease the curve: Tweak Panel difficulty, hint button, win-rate targets."],
      ["Bugs / crash", /crash|bug|freeze|error|not working|band/i, "Reproduce on low-end Android first; fix before any new feature."],
      ["Ads", /ads|advert|commercial/i, "Cap interstitials, reward-first placement, never mid-level."],
      ["Graphics / look", /graphic|look|beautiful|ugly|design|colour|color/i, "Screenshot set + icon refresh in Graphics Studio."],
      ["Controls", /control|tap|swipe|button|touch/i, "Bigger touch targets, swipe + tap both supported."],
      ["Fun / love", /love|fun|great|awesome|best|maz/i, "Protect this — quote it in store listing and campaigns."],
      ["Price / pay", /price|expensive|pay|money|coins/i, "Price ladder test; first offer after first win."]];
    function run() {
      var lines = val("t5Fb").split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      var sample = false;
      if (!lines.length) {
        sample = true;
        lines = ["Too hard on level 3", "Love the graphics!", "Ads too often", "Crashes on my phone"];
        el("t5Fb").value = lines.join("\n");
      }
      var pos = lines.filter(function (l) { return /love|fun|great|awesome|best|good|maz/i.test(l); }).length;
      var neg = lines.filter(function (l) { return /hard|crash|bug|hate|bad|worst|ads|stuck/i.test(l); }).length;
      var found = THEMES.map(function (th) {
        return { name: th[0], count: lines.filter(function (l) { return th[1].test(l); }).length, fix: th[2] };
      }).filter(function (x) { return x.count > 0; }).sort(function (a, b) { return b.count - a.count; });
      el("t5FbOut").innerHTML = kpis([["Comments", lines.length], ["Positive", pos], ["Negative", neg]]) +
        "<table><tr><th>Theme</th><th>Mentions</th><th>Fix</th></tr>" +
        (found.length ? found.map(function (f) { return "<tr><td>" + esc(f.name) + "</td><td>" + f.count + "</td><td>" + esc(f.fix) + "</td></tr>"; }).join("")
          : "<tr><td colspan='3'>No known theme matched — read them once yourself, then re-run.</td></tr>") + "</table>";
      last = "# Feedback Fix List" + (sample ? " (sample comments — paste your real feedback and re-run)" : "") + "\n\nComments: " + lines.length + " · Positive: " + pos + " · Negative: " + neg + "\n\n" +
        found.map(function (f, i) { return (i + 1) + ". **" + f.name + "** (" + f.count + ") — " + f.fix; }).join("\n") + "\n";
    }
    el("t5FbBtn").addEventListener("click", run);
    el("t5FbDl").addEventListener("click", function () { if (!last) run(); if (last) download("gadms-feedback-fix-list.md", last); });
  }

  /* ===== Ownership / export manifest ===== */
  function ownership() {
    var p = panel("Your Project, Your Ownership — Export Manifest", "Live",
      "No lock-in silence: your game, HTML5 build, levels, characters and store kit are yours. Generate a signed-style manifest of what you own and can take with you.",
      '<div class="t5row">' + field("Project name", inp("t5OwnName", "text", "My Game")) +
      field("Owner / business", inp("t5OwnBy", "text", "My Business")) + "</div>" +
      '<div class="t5row" style="margin-top:12px"><button type="button" class="t5btn ghost" id="t5OwnDl">' + esc(t("download")) + ' ownership manifest (.md)</button></div><div class="t5out" id="t5OwnOut"></div>');
    if (!p) return;
    el("t5OwnOut").innerHTML = "<table><tr><th>Item</th><th>Yours?</th><th>Export today</th></tr>" +
      "<tr><td>Game design, name, brand</td><td>✅ Yours</td><td>GDD + brand kit download</td></tr>" +
      "<tr><td>Playable HTML5 build</td><td>✅ Yours</td><td>Single-file export, runs anywhere</td></tr>" +
      "<tr><td>Levels, characters, tweaks</td><td>✅ Yours</td><td>JSON pack export</td></tr>" +
      "<tr><td>Store kit, listing, ASO</td><td>✅ Yours</td><td>Submission pack download</td></tr>" +
      "<tr><td>Player data you collect</td><td>✅ Yours</td><td>CSV export; never used for AI training</td></tr>" +
      "<tr><td>Android/iOS packaged build</td><td>Coming Soon</td><td>Cloud build is company phase</td></tr></table>" +
      "<p>If a subscription ends, exported builds and files you downloaded keep working. Developer accounts (Google $25 / Apple $99) are in your name — your game, your store page.</p>";
    el("t5OwnDl").addEventListener("click", function () {
      download("gadms-ownership-manifest.md",
        "# Ownership Manifest — " + val("t5OwnName") + "\n\nOwner: " + val("t5OwnBy") + "\nDate: " + new Date().toISOString().slice(0, 10) +
        "\n\nOwned by the customer: game design, name and brand; playable HTML5 build; levels/characters/tweaks (JSON); store kit and listing; player data collected (CSV export, never used for AI training)." +
        "\n\nComing Soon: Android/iOS cloud build, store publishing, multiplayer, live ads/IAP." +
        "\n\nPrices are owner-adjustable. Store developer accounts are in the customer's name.\n");
    });
  }

  function boot() {
    try {
      if (/^(index|dashboard|services|projects|subscription|guide|faq)\.html$/.test(page) || page === "") classFit();
      if (/^(composer|ai-tools|command)\.html$/.test(page)) gdd();
      if (/^(play|preview)\.html$/.test(page)) profiler();
      if (page === "builder.html") levelPack();
      if (page === "characters.html") balance();
      if (/^(graphics|assets)\.html$/.test(page)) graphicsKit();
      if (page === "apps.html") appBlueprint();
      if (/^(builds|publishing|channels|status)\.html$/.test(page)) releaseGate();
      if (page === "monetisation.html") cohort();
      if (/^(reports|post-crm)\.html$/.test(page)) funnel();
      if (/^(planner|campaigns)\.html$/.test(page)) liveOps();
      if (/^(collab|team|agency|partner)\.html$/.test(page)) capacity();
      if (/^(approvals|contacts|reviews|inbox|social_inbox)\.html$/.test(page)) feedback();
      if (/^(integrations|licence|terms|projects|dashboard)\.html$/.test(page)) ownership();
    } catch (e) { /* never break the page for a studio panel */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
