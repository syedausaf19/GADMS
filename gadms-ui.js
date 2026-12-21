// GADMS v20 — professional studio shell + service depth layer.
// 1) Rebuilds the sidebar on every app page (grouped, SVG icons, active
//    state, one screen on desktop, drawer on mobile) so navigation can
//    never silently disappear. Logged-out public pages keep the public
//    bar (micro-fix.js owns the logged-out gate; this file never opens it).
// 2) Adds working, on-device professional tools per service: studio
//    overview, design brief + score, level/scene settings, character
//    stats, graphics export presets, store-listing preview, monetisation
//    calculator, analytics funnel, playtest scoring, launch planner and
//    more. Anything not live stays labelled Coming Soon; sample numbers
//    are labelled Sample. No prices are hard-coded here.
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(n) { return (Math.round(+n || 0)).toLocaleString("en-US"); }
  function money(n) { var v = +n || 0; return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: v >= 100 ? 0 : 2 }); }
  function signedIn() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) {
          var v = localStorage.getItem(k) || "";
          if (v.indexOf("access_token") > -1 || v.indexOf("refresh_token") > -1) return true;
        }
      }
    } catch (e) {}
    return false;
  }
  function download(name, text, type) {
    var b = new Blob([text], { type: type || "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = name; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 800);
  }
  function bars(rows, max) {
    max = max || Math.max.apply(null, rows.map(function (r) { return +r[1] || 0; }).concat([1]));
    return rows.map(function (r) {
      var pct = Math.max(0, Math.min(100, (+r[1] || 0) / max * 100));
      return '<div class="pro-bar-row"><span>' + esc(r[0]) + '</span><span class="pro-bar"><i style="width:' +
        pct.toFixed(1) + '%"></i></span><b>' + esc(r[2] != null ? r[2] : num(r[1])) + "</b></div>";
    }).join("");
  }
  function panel(title, badge, sub, inner) {
    var d = document.createElement("section");
    d.className = "pro-panel";
    d.innerHTML = '<div class="pro-head"><h3>' + esc(title) + "</h3>" +
      (badge ? '<span class="pro-chip' + (badge === "Coming Soon" ? " soon" : "") + '">' + esc(badge) + "</span>" : "") +
      "</div>" + (sub ? '<p class="pro-sub">' + esc(sub) + "</p>" : "") + inner;
    return d;
  }
  function mainEl() { return document.querySelector(".main"); }
  function insertTop(node) {
    var m = mainEl(); if (!m) return;
    var tb = m.querySelector(":scope > .topbar");
    if (tb && tb.nextSibling) m.insertBefore(node, tb.nextSibling);
    else if (tb) m.appendChild(node);
    else m.insertBefore(node, m.firstChild);
  }
  function appendMain(node) { var m = mainEl(); if (m) m.appendChild(node); }
  function field(label, inner) { return '<div class="pro-field"><label>' + esc(label) + "</label>" + inner + "</div>"; }
  function inp(id, type, val, extra) {
    return '<input id="' + id + '" type="' + type + '" value="' + esc(val) + '" ' + (extra || "") + ">";
  }
  function sel(id, opts, val) {
    return '<select id="' + id + '">' + opts.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
      return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("") + "</select>";
  }
  function val(id) { var e = document.getElementById(id); return e ? e.value : ""; }
  function nval(id) { return parseFloat(val(id)) || 0; }
  function on(ids, ev, fn) { ids.forEach(function (id) { var e = document.getElementById(id); if (e) e.addEventListener(ev, fn); }); }

  /* ---------------- Sidebar shell ---------------- */
  var ICONS = {
    home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
    target: "M12 3a9 9 0 109 9 9 9 0 00-9-9zm0 5a4 4 0 104 4 4 4 0 00-4-4zm0 3.5a.5.5 0 100 1 .5.5 0 000-1z",
    wand: "M5 19L15 9M15 4l.7 1.8L17.5 6.5l-1.8.7L15 9l-.7-1.8L12.5 6.5l1.8-.7L15 4zM19 11l.5 1.3L20.8 12.8l-1.3.5L19 14.6l-.5-1.3-1.3-.5 1.3-.5L19 11zM6 3l.5 1.3L7.8 4.8 6.5 5.3 6 6.6 5.5 5.3 4.2 4.8 5.5 4.3 6 3z",
    user: "M12 12a4.5 4.5 0 104.5-4.5A4.5 4.5 0 0012 12zm-7 9a7 7 0 0114 0",
    palette: "M12 3a9 9 0 100 18c1.4 0 2-1 2-2s-.6-1.4-.6-2.4c0-1.1.9-1.6 2.1-1.6H18a3.5 3.5 0 003.5-3.5C21.5 7 17.2 3 12 3zM7.5 10.5h.01M11 7.5h.01M15.5 9h.01",
    folder: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z",
    bot: "M12 3v3M5 10a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H7a2 2 0 01-2-2zM9 14h.01M15 14h.01M3 13v3M21 13v3",
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    phone: "M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zm5 18h.01",
    play: "M6 4l14 8-14 8z",
    flask: "M10 3h4M10 3v6l-5.5 9.5A2 2 0 006.2 21h11.6a2 2 0 001.7-2.5L14 9V3M8 15h8",
    box: "M12 2l9 5v10l-9 5-9-5V7l9-5zM3 7l9 5 9-5M12 12v10",
    rocket: "M12 2c3 2 5 6 5 10l-5 3-5-3c0-4 2-8 5-10zM7 12l-3 1 2 4M17 12l3 1-2 4M12 15v7M9 21h6",
    coin: "M12 3a9 9 0 109 9 9 9 0 00-9-9zm0 4v10M15 8.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.7 6 4.1 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5",
    chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
    mega: "M3 11v3l4 1 11 5V5L7 10H3zM7 15v4a2 2 0 004 0v-3",
    users: "M9 11a4 4 0 104-4 4 4 0 00-4 4zm-6 10a6 6 0 0112 0M17 4a4 4 0 010 7.5M21 21a6 6 0 00-4-5.6",
    msg: "M21 12a8 8 0 01-8 8H4l2-3a8 8 0 1115-5z",
    star: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z",
    plug: "M9 2v6M15 2v6M6 8h12v3a6 6 0 01-12 0zM12 17v5",
    cart: "M3 3h2l2.4 12.4A2 2 0 009.4 17h8.9a2 2 0 002-1.6L22 7H6M9 21a1 1 0 100-2 1 1 0 000 2zm11 0a1 1 0 100-2 1 1 0 000 2z",
    card: "M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 10h18",
    book: "M4 3h13a3 3 0 013 3v15H7a3 3 0 01-3-3zM4 18a3 3 0 013-3h13",
    help: "M12 21a9 9 0 109-9 9 9 0 00-9 9zm0-13a2.5 2.5 0 012.4 3.2c-.7.3-1.4.8-1.4 1.8M12 17h.01",
    award: "M12 14a6 6 0 106-6 6 6 0 00-6 6zm-3.5-1L7 21l5-2.6L17 21l-1.5-8",
    brief: "M3 8a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 6V5a3 3 0 016 0v1M3 13h18",
    mask: "M4 5h16v6a8 8 0 01-16 0zM8 9h.01M16 9h.01M9 15a4 4 0 006 0",
    cal: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
    kanban: "M4 3h4v18H4zM10 3h4v12h-4zM16 3h4v15h-4z",
    headset: "M4 13a8 8 0 0116 0M4 13v4a2 2 0 002 2h1v-7H6a2 2 0 00-2 1zm16 0v4a2 2 0 01-2 2h-1v-7h1a2 2 0 012 1zM18 19v1a3 3 0 01-3 3h-3",
    handshake: "M8 12l3 3a2 2 0 003 0l2-2M3 8l5-3 4 3 4-3 5 3-3 6-2-2-2 2a2 2 0 01-3 0l-3-3-2 2-3-5z",
    receipt: "M6 2h12v20l-2-1.5L14 22l-2-1.5L10 22l-2-1.5L6 22zM9 7h6M9 11h6",
    game: "M6 9h12a4 4 0 014 4v2a3 3 0 01-5.4 1.8L15 15H9l-1.6 1.8A3 3 0 012 15v-2a4 4 0 014-4zM7 12h4M9 10v4M16 11h.01M18.5 13.5h.01"
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (ICONS[name] || ICONS.grid) + '"/></svg>';
  }
  // [group, [[href, label, icon], ...]] — every section, grouped like a studio.
  var NAV = [
    ["", [["dashboard.html", "Dashboard", "home"], ["command.html", "Command Center", "target"]]],
    ["Create", [["composer.html", "AI Game Designer", "wand"], ["characters.html", "Characters & Story", "mask"],
      ["graphics.html", "Graphics Studio", "palette"], ["assets.html", "Asset Library", "folder"],
      ["ai-tools.html", "AI Game Tools", "bot"]]],
    ["Build", [["projects.html", "Projects", "kanban"], ["builder.html", "Level Builder", "layers"],
      ["apps.html", "App Builder", "phone"], ["play.html", "Play Templates", "play"]]],
    ["Ship", [["approvals.html", "Playtests", "flask"], ["builds.html", "Builds & Testing", "box"],
      ["publishing.html", "Publishing & Stores", "rocket"]]],
    ["Grow", [["monetisation.html", "Monetisation", "coin"], ["reports.html", "Analytics", "chart"],
      ["planner.html", "Launch Kit", "cal"], ["team.html", "Studio Team", "users"]]]
  ];
  var TILES = [
    ["campaigns.html", "My Games", "game"], ["channels.html", "Publish", "mega"],
    ["subscription.html", "Plans", "card"], ["contacts.html", "Players", "user"],
    ["inbox.html", "Support", "headset"], ["social_inbox.html", "Community", "msg"],
    ["reviews.html", "Reviews", "star"], ["integrations.html", "Integrations", "plug"],
    ["services.html", "Services", "cart"], ["checkout.html", "Checkout", "receipt"],
    ["collab.html", "Teamwork", "handshake"], ["agency.html", "Partners", "brief"],
    ["licence.html", "Licence", "award"], ["guide.html", "Guide", "book"],
    ["faq.html", "FAQs", "help"]
  ];
  var PUBLIC = { "": 1, "index.html": 1, "login.html": 1, "hub.html": 1, "reset-password.html": 1 };
  var ALIAS = { "cart.html": "checkout.html", "post-crm.html": "reports.html",
    "preview.html": "play.html", "status.html": "guide.html", "terms.html": "guide.html" };
  function buildShell() {
    if (PUBLIC[page]) return;
    if (document.getElementById("proMenuBtn") || document.getElementById("afMenuBtn") || document.getElementById("blMenuBtn") || document.querySelector(".v28-burger") || document.querySelector(".sidebar.pro-shell")) return;
    var layout = document.querySelector(".layout");
    var main = mainEl();
    if (!main) return;
    if (!layout) {
      layout = document.createElement("div"); layout.className = "layout";
      main.parentNode.insertBefore(layout, main); layout.appendChild(main);
    }
    var old = layout.querySelector(".sidebar") || document.querySelector(".sidebar");
    var side = document.createElement("aside");
    side.className = "sidebar pro-shell";
    side.setAttribute("aria-label", "GADMS");
    var html = '<div class="pro-brand"><div class="mark">G</div><div><b>GADMS</b>' +
      "<span>Game App Development and Management System</span></div></div>";
    NAV.forEach(function (g) {
      if (g[0]) html += '<button type="button" class="pro-group" aria-expanded="true">' + esc(g[0]) + ' <span aria-hidden="true">▾</span></button>';
      g[1].forEach(function (it) {
        var on = it[0] === page || ALIAS[page] === it[0];
        html += '<a class="pro-link' + (on ? " active" : "") + '" href="/' + it[0] + '"' +
          (on ? ' aria-current="page"' : "") + ">" + icon(it[2]) + "<span>" + esc(it[1]) + "</span></a>";
      });
    });
    html += '<button type="button" class="pro-group" aria-expanded="true">More <span aria-hidden="true">▾</span></button><div class="pro-tiles">';
    TILES.forEach(function (it) {
      var on = it[0] === page || ALIAS[page] === it[0];
      html += '<a class="pro-tile' + (on ? " active" : "") + '" href="/' + it[0] + '"' +
        (on ? ' aria-current="page"' : "") + ">" + icon(it[2]) + "<span>" + esc(it[1]) + "</span></a>";
    });
    html += '</div>' + (signedIn() ? '<div class="pro-foot"><button type="button" class="logout" id="proLogout">Logout</button></div>' : '');
    side.innerHTML = html;
    if (old) old.replaceWith(side); else layout.insertBefore(side, main);
    side.querySelectorAll(".pro-group").forEach(function(gb){gb.addEventListener("click",function(){var open=gb.getAttribute("aria-expanded")==="true";gb.setAttribute("aria-expanded",String(!open));var n=gb.nextElementSibling;while(n&&!n.classList.contains("pro-group")&&!n.classList.contains("pro-foot")){n.style.display=open?"none":"";n=n.nextElementSibling;}});});
    // Mobile drawer: menu button + scrim (sidebar never becomes a top rail).
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "pro-menu-btn"; btn.id = "proMenuBtn";
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' + "<span>Menu</span>";
    layout.parentNode.insertBefore(btn, layout);
    var scrim = document.createElement("div"); scrim.className = "pro-scrim";
    document.body.appendChild(scrim);
    function toggle(open) {
      document.body.classList.toggle("pro-nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function () { toggle(!document.body.classList.contains("pro-nav-open")); });
    scrim.addEventListener("click", function () { toggle(false); });
    side.addEventListener("click", function (e) { if (e.target.closest("a")) toggle(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
    var lo = document.getElementById("proLogout");
    if (lo) lo.addEventListener("click", function () {
      if (typeof window.logout === "function") window.logout();
      else location.href = "/login.html";
    });
  }
  function cleanHeadings() {
    // Professional typography: strip leading emoji from headings and stat
    // labels. Clean labels are in the 15-language dictionaries.
    var re = /^[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\s]+/u;
    document.querySelectorAll(".main h1, .main .panel > h3, .main .stat span, .main .actions a").forEach(function (el) {
      if (el.children.length) return;
      var t = el.textContent.replace(re, "").trim();
      if (t && t !== el.textContent.trim()) el.textContent = t;
    });
  }

  /* ---------------- Dashboard: studio overview ---------------- */
  var GENRES = [
    ["runner", "Runner", "Free", "Easy", "1–3 min", "linear-gradient(135deg,#0a7d4f,#0b2a4a)"],
    ["platformer", "Platformer", "Free", "Easy", "3–8 min", "linear-gradient(135deg,#1565c0,#0a7d4f)"],
    ["puzzle", "Puzzle", "Free", "Easy", "2–5 min", "linear-gradient(135deg,#6a1b9a,#ad1457)"],
    ["quiz", "Quiz", "Free", "Easy", "2–4 min", "linear-gradient(135deg,#ef6c00,#c62828)"],
    ["racing", "Racing", "Credits", "Medium", "2–4 min", "linear-gradient(135deg,#263238,#c62828)"],
    ["shooter", "Shooter", "Premium", "Medium", "3–6 min", "linear-gradient(135deg,#0b1026,#1565c0)"],
    ["tycoon", "Tycoon", "Free", "Medium", "5–15 min", "linear-gradient(135deg,#00695c,#f9a825)"],
    ["apps", "Business App", "Free", "Easy", "—", "linear-gradient(135deg,#37474f,#0a7d4f)"]
  ];
  function genreCards() {
    return '<div class="pro-genres">' + GENRES.map(function (g) {
      var play = g[0] === "apps" ? "/apps.html" : "/play.html?genre=" + g[0];
      var use = g[0] === "apps" ? "/apps.html" : "/projects.html";
      return '<article class="pro-genre"><div class="art" style="background:' + g[5] + '"><b>' + esc(g[1]) +
        '</b><span class="pro-chip">' + esc(g[2]) + '</span></div><div class="body">' +
        '<div class="meta">Difficulty: ' + esc(g[3]) + " · Session: " + esc(g[4]) +
        "<br>Platform: Web · Android · iOS</div>" +
        '<div class="row"><a href="' + play + '">Play now</a><a class="ghost" href="' + use + '">Use template</a></div></div></article>';
    }).join("") + "</div>";
  }
  function dashboardPro() {
    var projects = load("gadms_projects", []);
    var roster = load("gadms_roster", load("gadms_chars", []));
    var assets = load("gadms_assets", []);
    var builds = load("gadms_builds", []);
    var stats = load("gadms_play_stats", {});
    var plays = 0, best = 0;
    Object.keys(stats).forEach(function (k) { plays += stats[k].plays || 0; best = Math.max(best, stats[k].best || 0); });
    var hero = document.createElement("section");
    hero.className = "pro-hero";
    hero.innerHTML = "<h2>Studio Overview</h2><p>Design, build, test, publish, monetise and market — " +
      "one studio window. Numbers below come from your saved work on this device; account totals stay in the panels under them.</p>" +
      '<div class="pro-pipe">' +
      [["Design", "composer.html", projects.length], ["Build", "projects.html", projects.length],
       ["Test", "approvals.html", plays], ["Publish", "publishing.html", builds.length],
       ["Monetise", "monetisation.html", "—"], ["Manage", "reports.html", best],
       ["Market", "planner.html", "—"]].map(function (s) {
        return '<a href="/' + s[1] + '"><b>' + s[0] + "</b><em>" + esc(s[2]) + "</em><span>Open</span></a>";
      }).join("") + "</div>";
    insertTop(hero);
    var kpis = panel("Quick Actions", "Live", "Your saved studio work on this device — real counts, never sample numbers dressed as yours.",
      '<div class="pro-kpis">' +
      [["Projects", projects.length, "saved on this device"], ["Characters", roster.length, "in your roster"],
       ["Assets", assets.length, "in your library"], ["Builds", builds.length, "queued or exported"],
       ["Total Plays", plays, "template playtests"], ["Best score", best, "across templates"]]
        .map(function (k) { return '<div class="pro-kpi"><b>' + num(k[1]) + "</b><span>" + esc(k[0]) + "</span><small>" + esc(k[2]) + "</small></div>"; }).join("") +
      '</div><div class="pro-actions">' +
      '<a class="btn" href="/composer.html">Design a Game</a><a class="btn ghost" href="/builder.html">Level Builder</a>' +
      '<a class="btn ghost" href="/play.html">Play Templates</a><a class="btn ghost" href="/publishing.html">Publishing &amp; Stores</a>' +
      '<a class="btn ghost" href="/reports.html">View Analytics</a></div>');
    hero.after(kpis);
    var genres = panel("What do you want to make?", "Live",
      "Playable templates in your browser first — keyboard, mouse or touch. Use a template, then make it yours.", genreCards());
    kpis.after(genres);
  }

  /* ---------------- AI Game Designer: brief + design score ---------------- */
  function composerPro() {
    var p = panel("Design Brief", "Live",
      "Set the professional brief first. The on-device draft below is instant and free; the AI draft above uses credits with the calculation shown first.",
      '<div class="pro-grid">' +
      field("Genre", sel("pbGenre", ["Runner", "Platformer", "Puzzle", "Quiz", "Racing", "Shooter", "Tycoon", "Board / Card", "Educational Game"], "Puzzle")) +
      field("Platform", sel("pbPlatform", ["Web", "Android", "iOS", "Android + iOS", "PC / Web"], "Android + iOS")) +
      field("Audience", sel("pbAudience", ["Kids 6–12", "Teens 13–17", "Adults 18+", "Families", "Business"], "Families")) +
      field("Session", sel("pbSession", ["1–3 min", "3–8 min", "8–15 min", "15+ min"], "3–8 min")) +
      field("Difficulty", sel("pbDiff", ["Easy", "Medium", "Hard", "Adaptive"], "Adaptive")) +
      field("Art style", sel("pbArt", ["Flat 2D", "Pixel", "Cartoon 3D look", "Realistic 2D", "Minimal"], "Flat 2D")) +
      field("Monetisation", sel("pbMoney", ["Ads", "In-app purchases", "Ads + in-app purchases", "Subscription", "Paid download"], "Ads + in-app purchases")) +
      field("Levels", inp("pbLevels", "number", 30, 'min="1" max="500"')) +
      field("Team size", inp("pbTeam", "number", 2, 'min="1" max="100"')) +
      "</div>" +
      '<div class="pro-kpis" id="pbOut"></div><div id="pbPlan"></div>' +
      '<div class="pro-actions"><button type="button" class="btn" id="pbDownload">Download</button>' +
      '<a class="btn ghost" href="/play.html">Play Templates</a><a class="btn ghost" href="/monetisation.html">Monetisation</a></div>' +
      '<p class="pro-note">Estimate only — timeline and score guide planning; store publishing and cloud build stay Coming Soon until connected.</p>');
    insertTop(p);
    function calc() {
      var levels = Math.max(1, nval("pbLevels")), team = Math.max(1, nval("pbTeam"));
      var genreW = { Runner: 1, Puzzle: 1, Quiz: 0.8, Platformer: 1.4, Racing: 1.6, Shooter: 1.8, Tycoon: 1.7 }[val("pbGenre")] || 1.3;
      var weeks = Math.max(1, Math.round((2 + levels * 0.12) * genreW / Math.sqrt(team)));
      var score = 55 + (val("pbDiff") === "Adaptive" ? 12 : 6) + (val("pbSession") === "3–8 min" ? 10 : 5) +
        (val("pbMoney").indexOf("+") > -1 ? 10 : 6) + Math.min(13, levels / 4);
      score = Math.min(98, Math.round(score));
      document.getElementById("pbOut").innerHTML =
        [["Design score", score + " / 100"], ["Timeline", weeks + " weeks"], ["Levels", levels],
         ["Team size", team], ["Genre", val("pbGenre")], ["Platform", val("pbPlatform")]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      var phases = [["Prototype", 15], ["Core loop + first levels", 30], ["Art, sound, characters", 20],
        ["Playtests + balance", 15], ["Store listing + launch kit", 10], ["Live ops plan", 10]];
      document.getElementById("pbPlan").innerHTML = bars(phases.map(function (x) {
        return [x[0], x[1], Math.max(1, Math.round(weeks * x[1] / 100)) + " wk"];
      }), 30);
      store("gadms_brief", { genre: val("pbGenre"), platform: val("pbPlatform"), audience: val("pbAudience"),
        session: val("pbSession"), difficulty: val("pbDiff"), art: val("pbArt"), money: val("pbMoney"),
        levels: levels, team: team, score: score, weeks: weeks });
    }
    on(["pbGenre", "pbPlatform", "pbAudience", "pbSession", "pbDiff", "pbArt", "pbMoney", "pbLevels", "pbTeam"], "input", calc);
    on(["pbGenre", "pbPlatform", "pbAudience", "pbSession", "pbDiff", "pbArt", "pbMoney"], "change", calc);
    document.getElementById("pbDownload").addEventListener("click", function () {
      download("gadms-design-brief.json", JSON.stringify(load("gadms_brief", {}), null, 2));
    });
    calc();
  }

  /* ---------------- Level Builder: scene settings ---------------- */
  function builderPro() {
    var saved = load("gadms_scene", {});
    var p = panel("Level settings", "Live",
      "Scene physics, difficulty and export profile for this level. Settings save on this device and travel with the exported level file.",
      '<div class="pro-grid">' +
      field("Level name", inp("scName", "text", saved.name || "Level 1")) +
      field("Theme", sel("scTheme", ["Stadium", "Neon City", "Street", "Forest", "Space", "Desert"], saved.theme || "Stadium")) +
      field("Difficulty", sel("scDiff", ["Easy", "Medium", "Hard", "Adaptive"], saved.difficulty || "Medium")) +
      field("Gravity", inp("scGravity", "range", saved.gravity || 60, 'min="10" max="120"')) +
      field("Player speed", inp("scSpeed", "range", saved.speed || 55, 'min="10" max="120"')) +
      field("Jump power", inp("scJump", "range", saved.jump || 60, 'min="10" max="120"')) +
      field("Par time (sec)", inp("scPar", "number", saved.par || 90, 'min="10" max="1800"')) +
      field("Lives", inp("scLives", "number", saved.lives || 3, 'min="1" max="9"')) +
      field("Export options", sel("scExport", ["Web link", "Android package", "iOS package", "PC package"], saved.export || "Web link")) +
      '</div><div class="pro-kpis" id="scOut"></div>' +
      '<div class="pro-actions"><button type="button" class="btn" id="scSave">Save</button>' +
      '<button type="button" class="btn ghost" id="scDownload">Export</button>' +
      '<a class="btn ghost" href="/approvals.html">Playtests</a></div>' +
      '<p class="pro-note">Web export plays in the browser. Android, iOS and PC packaged builds need store accounts and signing — Coming Soon, never faked.</p>');
    appendMain(p);
    function read() {
      return { name: val("scName"), theme: val("scTheme"), difficulty: val("scDiff"),
        gravity: nval("scGravity"), speed: nval("scSpeed"), jump: nval("scJump"),
        par: nval("scPar"), lives: nval("scLives"), export: val("scExport") };
    }
    function show() {
      var s = read();
      var feel = s.gravity > 85 ? "Heavy" : s.gravity < 35 ? "Floaty" : "Balanced";
      document.getElementById("scOut").innerHTML =
        [["Gravity", s.gravity], ["Player speed", s.speed], ["Jump power", s.jump], ["Feel", feel]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
    }
    on(["scGravity", "scSpeed", "scJump"], "input", show); show();
    document.getElementById("scSave").addEventListener("click", function () { store("gadms_scene", read()); show(); });
    document.getElementById("scDownload").addEventListener("click", function () {
      download("gadms-level.json", JSON.stringify({ scene: read(), cells: load("gadms_level", []), rules: load("gadms_rules", []) }, null, 2));
    });
  }

  /* ---------------- Play templates: catalogue depth ---------------- */
  function playPro() {
    var stats = load("gadms_play_stats", {});
    var rows = GENRES.filter(function (g) { return g[0] !== "apps"; }).map(function (g) {
      var s = stats[g[0]] || { plays: 0, best: 0 };
      return [g[1], s.plays, s.plays + " plays · best " + s.best];
    });
    var p = panel("Template catalogue", "Live",
      "Every template below is playable in the browser now — quiz and tycoon included. 3D Casual and AI 3D generation stay Coming Soon until the engine phase.",
      genreCards() + '<h3 style="margin:18px 0 8px">Your playtest record</h3>' + bars(rows) +
      '<p class="pro-note">Keyboard, mouse and touch all work. Use a template to create a project, then edit art, levels and rules in the builders.</p>');
    appendMain(p);
  }

  /* ---------------- Characters: stat lab ---------------- */
  function charactersPro() {
    var STATS = ["Speed", "Power", "Skill", "Stamina", "Defence", "Charisma"];
    var saved = load("gadms_statlab", [72, 68, 80, 64, 58, 76]);
    var p = panel("Character Designer — Stat Lab", "Live",
      "Balance the six attributes like a studio: presets by role, overall rating, and a roster comparison. 3D character studio stays Coming Soon.",
      '<div class="pro-grid tight">' + STATS.map(function (s, i) {
        return field(s, inp("stLab" + i, "range", saved[i] || 60, 'min="1" max="99"'));
      }).join("") + "</div>" +
      '<div class="pro-kpis" id="stOut"></div><div id="stBars"></div>' +
      '<div class="pro-actions">' +
      ["Hero", "Enemy", "Helper", "Boss"].map(function (r) {
        return '<button type="button" class="btn ghost" data-preset="' + r + '">' + r + "</button>";
      }).join("") +
      '<button type="button" class="btn" id="stSave">Save</button>' +
      '<button type="button" class="btn ghost" id="stExport">Export</button></div>');
    appendMain(p);
    var PRESETS = { Hero: [78, 74, 82, 72, 66, 84], Enemy: [66, 80, 62, 70, 72, 40],
      Helper: [70, 52, 78, 64, 58, 88], Boss: [58, 94, 76, 92, 88, 70] };
    function calc() {
      var v = STATS.map(function (_, i) { return nval("stLab" + i); });
      var overall = Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length);
      var tier = overall >= 85 ? "Elite" : overall >= 72 ? "Pro" : overall >= 58 ? "Rising" : "Rookie";
      document.getElementById("stOut").innerHTML =
        [["Overall", overall], ["Tier", tier], ["Strongest", STATS[v.indexOf(Math.max.apply(null, v))]],
         ["Weakest", STATS[v.indexOf(Math.min.apply(null, v))]]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("stBars").innerHTML = bars(STATS.map(function (s, i) { return [s, v[i], v[i]]; }), 99);
      return v;
    }
    STATS.forEach(function (_, i) { on(["stLab" + i], "input", calc); });
    p.querySelectorAll("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        PRESETS[b.dataset.preset].forEach(function (v, i) { document.getElementById("stLab" + i).value = v; });
        calc();
      });
    });
    document.getElementById("stSave").addEventListener("click", function () { store("gadms_statlab", calc()); });
    document.getElementById("stExport").addEventListener("click", function () {
      var v = calc(), out = {};
      STATS.forEach(function (s, i) { out[s] = v[i]; });
      download("gadms-character-stats.json", JSON.stringify(out, null, 2));
    });
    calc();
  }

  /* ---------------- Graphics: export desk ---------------- */
  function graphicsPro() {
    var SIZES = [["Game banner", 1280, 720], ["Store screenshot", 1080, 1920], ["Social post", 1080, 1080],
      ["Video thumbnail", 1280, 720], ["Store feature graphic", 1024, 500], ["App icon", 512, 512],
      ["Story / reel cover", 1080, 1920], ["Wide banner", 1920, 1080]];
    var p = panel("Export options", "Live",
      "One scene, every size your game, store page and social posts need. PNG downloads render from the scene canvas above at full resolution.",
      '<div class="pro-grid tight">' + SIZES.map(function (s, i) {
        return '<div class="pro-kpi"><b>' + s[1] + " × " + s[2] + "</b><span>" + esc(s[0]) + "</span>" +
          '<small><button type="button" class="btn ghost" data-size="' + i + '" style="margin-top:8px;padding:7px 13px">Download PNG</button></small></div>';
      }).join("") + "</div>" +
      '<div class="pro-grid" style="margin-top:14px">' +
      field("Palette", sel("gfxPalette", ["Branleash green", "Stadium night", "Neon city", "Sunset", "Mono"], "Branleash green")) +
      field("Safe zone", sel("gfxSafe", ["Off", "Show guides"], "Off")) +
      field("File name", inp("gfxName", "text", "my-game")) + "</div>" +
      '<p class="pro-note">AI image generation stays Coming Soon until the AI engine phase — nothing is faked. Your scene, characters and exports are yours.</p>');
    appendMain(p);
    p.querySelectorAll("[data-size]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = SIZES[+b.dataset.size], src = document.getElementById("gfxCanvas");
        var c = document.createElement("canvas"); c.width = s[1]; c.height = s[2];
        var ctx = c.getContext("2d");
        var g = ctx.createLinearGradient(0, 0, s[1], s[2]);
        g.addColorStop(0, "#052e20"); g.addColorStop(1, "#0b2a4a");
        ctx.fillStyle = g; ctx.fillRect(0, 0, s[1], s[2]);
        if (src) {
          var scale = Math.max(s[1] / src.width, s[2] / src.height);
          var w = src.width * scale, h = src.height * scale;
          ctx.drawImage(src, (s[1] - w) / 2, (s[2] - h) / 2, w, h);
        }
        if (val("gfxSafe") === "Show guides") {
          ctx.strokeStyle = "rgba(255,213,79,.9)"; ctx.lineWidth = Math.max(3, s[1] / 300);
          ctx.strokeRect(s[1] * 0.06, s[2] * 0.06, s[1] * 0.88, s[2] * 0.88);
        }
        var a = document.createElement("a");
        a.href = c.toDataURL("image/png");
        a.download = (val("gfxName") || "my-game") + "-" + s[1] + "x" + s[2] + ".png";
        a.click();
      });
    });
  }

  /* ---------------- Assets / Apps / Projects ---------------- */
  function assetsPro() {
    var assets = load("gadms_assets", []);
    var p = panel("Library health", "Live",
      "Search, licence-check and export your asset register. Uploads stay in your own folder; AI asset generation stays Coming Soon.",
      '<div class="pro-grid">' + field("Search", inp("asQ", "search", "", 'placeholder="Name or type"')) +
      field("Licence", sel("asLic", ["All", "Own", "CC0", "Licensed", "Check needed"], "All")) + "</div>" +
      '<div class="pro-kpis" id="asOut"></div><div id="asList"></div>' +
      '<div class="pro-actions"><button type="button" class="btn ghost" id="asExport">Export</button></div>');
    appendMain(p);
    function show() {
      var q = val("asQ").toLowerCase(), lic = val("asLic");
      var list = assets.filter(function (a) {
        var name = (a.n || a.name || ""), type = (a.t || a.type || "");
        return (!q || (name + " " + type).toLowerCase().indexOf(q) > -1) &&
          (lic === "All" || (a.licence || "Own") === lic);
      });
      document.getElementById("asOut").innerHTML =
        [["Assets", assets.length], ["Showing", list.length], ["Licence check", assets.filter(function (a) { return a.licence === "Check needed"; }).length]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + num(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("asList").innerHTML = list.length ?
        '<table class="pro-table"><tr><th>Name</th><th>Type</th><th>Licence</th></tr>' +
        list.map(function (a) {
          return "<tr><td>" + esc(a.n || a.name || "Asset") + "</td><td>" + esc(a.t || a.type || "—") +
            "</td><td>" + esc(a.licence || "Own") + "</td></tr>";
        }).join("") + "</table>" :
        '<p class="pro-note">No assets match yet. Add assets above — they save on this device.</p>';
    }
    on(["asQ"], "input", show); on(["asLic"], "change", show); show();
    document.getElementById("asExport").addEventListener("click", function () {
      download("gadms-assets.json", JSON.stringify(assets, null, 2));
    });
  }
  function appsPro() {
    var p = panel("App Preview", "Live",
      "Design the app shell — name, template, brand colour and screens — and preview it in a phone frame. Cloud sync and push sending stay Coming Soon.",
      '<div class="pro-grid">' +
      field("App name", inp("apName", "text", "My App")) +
      field("Template", sel("apTpl", ["Business App", "E-commerce App", "Booking App", "Quiz App", "Community App"], "Business App")) +
      field("Brand colour", inp("apColor", "color", "#0a7d4f")) +
      field("Screens", sel("apScreens", ["3", "4", "5", "6"], "4")) + "</div>" +
      '<div style="margin-top:16px"><div class="pro-phone"><div class="scr" id="apScr"></div></div></div>' +
      '<div class="pro-actions"><button type="button" class="btn" id="apExport">Export</button>' +
      '<a class="btn ghost" href="/publishing.html">Publishing &amp; Stores</a></div>');
    appendMain(p);
    function show() {
      var c = val("apColor") || "#0a7d4f", n = +val("apScreens") || 4;
      var tabs = ["Home", "Catalogue", "Bookings", "Profile", "Offers", "Support"].slice(0, n);
      document.getElementById("apScr").innerHTML =
        '<div style="background:' + esc(c) + ';color:#fff;border-radius:14px;padding:16px"><b style="font-size:19px">' +
        esc(val("apName") || "My App") + '</b><div style="font-size:12px;opacity:.9">' + esc(val("apTpl")) + "</div></div>" +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:14px 0">' +
        tabs.map(function (t) {
          return '<div style="border:1px solid #dde7e0;border-radius:12px;padding:13px;font-weight:700;font-size:13px">' + esc(t) + "</div>";
        }).join("") + "</div>" +
        '<div style="background:' + esc(c) + ';color:#fff;text-align:center;border-radius:999px;padding:12px;font-weight:800">Get started</div>' +
        '<div style="display:flex;justify-content:space-around;border-top:1px solid #e3ece6;margin-top:16px;padding-top:11px;font-size:11px;font-weight:700;color:#52655b">' +
        tabs.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>";
    }
    on(["apName", "apColor"], "input", show); on(["apTpl", "apScreens"], "change", show); show();
    document.getElementById("apExport").addEventListener("click", function () {
      download("gadms-app-spec.json", JSON.stringify({ name: val("apName"), template: val("apTpl"),
        colour: val("apColor"), screens: +val("apScreens") }, null, 2));
    });
  }
  function projectsPro() {
    var projects = load("gadms_projects", []);
    var stages = ["Design", "Build", "Test", "Publish", "Monetise", "Manage", "Market"];
    var p = panel("Studio pipeline", "Live",
      "Every project by stage, with search and export. Cloud sync stays Coming Soon — export the register to move it.",
      '<div class="pro-grid">' + field("Search", inp("pjQ", "search", "", 'placeholder="Project or genre"')) +
      field("Stage", sel("pjStage", ["All"].concat(stages), "All")) + "</div>" +
      '<div class="pro-kpis" id="pjOut"></div><div id="pjBars"></div><div id="pjList"></div>' +
      '<div class="pro-actions"><button type="button" class="btn ghost" id="pjExport">Export</button>' +
      '<a class="btn" href="/composer.html">Design a Game</a></div>');
    appendMain(p);
    function stageOf(x) {
      var s = (x.s || x.stage || "Design");
      return stages.indexOf(s) > -1 ? s : (s === "Draft" ? "Design" : "Build");
    }
    function show() {
      var q = val("pjQ").toLowerCase(), st = val("pjStage");
      var list = projects.filter(function (x) {
        return (!q || ((x.n || x.name || "") + " " + (x.g || x.genre || "")).toLowerCase().indexOf(q) > -1) &&
          (st === "All" || stageOf(x) === st);
      });
      document.getElementById("pjOut").innerHTML =
        [["Projects", projects.length], ["Showing", list.length],
         ["Published", projects.filter(function (x) { return stageOf(x) === "Publish"; }).length]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + num(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("pjBars").innerHTML = bars(stages.map(function (s) {
        return [s, projects.filter(function (x) { return stageOf(x) === s; }).length];
      }));
      document.getElementById("pjList").innerHTML = list.length ?
        '<table class="pro-table"><tr><th>Project</th><th>Genre</th><th>Platform</th><th>Stage</th></tr>' +
        list.map(function (x) {
          return "<tr><td><b>" + esc(x.n || x.name || "Project") + "</b></td><td>" + esc(x.g || x.genre || "—") +
            "</td><td>" + esc(x.p || x.platform || "Web") + "</td><td>" + esc(stageOf(x)) + "</td></tr>";
        }).join("") + "</table>" :
        '<p class="pro-note">No projects match yet. Create one above or use a playable template.</p>';
    }
    on(["pjQ"], "input", show); on(["pjStage"], "change", show); show();
    document.getElementById("pjExport").addEventListener("click", function () {
      download("gadms-projects.json", JSON.stringify(projects, null, 2));
    });
  }

  /* ---------------- Ship: builds, publishing, store preview ---------------- */
  function buildsPro() {
    var p = panel("Build matrix", "Live",
      "Targets, versions and device profiles in one view. Web builds play now; cloud build and store signing stay Coming Soon.",
      '<div class="pro-grid">' +
      field("Version", inp("bdVer", "text", "1.0.0")) +
      field("Channel", sel("bdChan", ["Internal test", "Closed test", "Open test", "Production"], "Closed test")) +
      field("Device profile", sel("bdDev", [["360", "Low-end Android · 360 × 640"], ["412", "Mid Android · 412 × 915"],
        ["390", "iPhone · 390 × 844"], ["768", "Tablet · 768 × 1024"], ["1280", "PC / Web · 1280 × 720"]], "360")) +
      "</div>" +
      '<table class="pro-table" style="margin-top:14px"><tr><th>Target</th><th>Status</th><th>Needs</th></tr>' +
      [["Web link", "Live", "Nothing — share the link"], ["Android package", "Coming Soon", "Store account + signing"],
       ["iOS package", "Coming Soon", "Store account + signing"], ["PC package", "Coming Soon", "Build farm"]]
        .map(function (r) {
          return "<tr><td><b>" + r[0] + '</b></td><td><span class="pro-chip' + (r[1] === "Live" ? "" : " soon") + '">' +
            r[1] + "</span></td><td>" + r[2] + "</td></tr>";
        }).join("") + "</table>" +
      '<div style="margin-top:16px"><div class="pro-device" id="bdFrame" style="width:360px"><div class="scr" id="bdScr" style="min-height:420px"></div></div></div>' +
      '<div class="pro-actions"><button type="button" class="btn ghost" id="bdExport">Export</button>' +
      '<a class="btn" href="/play.html">Play Templates</a></div>');
    appendMain(p);
    function show() {
      var w = +val("bdDev") || 360;
      var frame = document.getElementById("bdFrame");
      frame.style.width = Math.min(w, 720) + "px";
      document.getElementById("bdScr").innerHTML =
        "<div><b style='font-size:17px;color:#fff'>v" + esc(val("bdVer") || "1.0.0") + "</b><br>" +
        esc(val("bdChan")) + "<br>Preview frame: " + w + " px wide<br>" +
        '<span class="pro-chip" style="margin-top:10px">Web build: Live</span></div>';
    }
    on(["bdVer"], "input", show); on(["bdChan", "bdDev"], "change", show); show();
    document.getElementById("bdExport").addEventListener("click", function () {
      download("gadms-build-manifest.json", JSON.stringify({ version: val("bdVer"), channel: val("bdChan"),
        deviceWidth: +val("bdDev"), targets: { web: "Live", android: "Coming Soon", ios: "Coming Soon", pc: "Coming Soon" } }, null, 2));
    });
  }
  function publishingPro() {
    var saved = load("gadms_listing_pro", {});
    var p = panel("Store Listing Preview", "Live",
      "See your store page before you submit: title and subtitle limits, keywords, age rating and an ASO checklist score. Live store publishing stays Coming Soon until store accounts are connected.",
      '<div class="pro-grid">' +
      field("Game name", inp("slName", "text", saved.name || "My Game", 'maxlength="30"')) +
      field("Subtitle", inp("slSub", "text", saved.sub || "Play free, anywhere", 'maxlength="30"')) +
      field("Category", sel("slCat", ["Puzzle", "Runner", "Racing", "Shooter", "Quiz", "Tycoon", "Education", "Business"], saved.cat || "Puzzle")) +
      field("Age rating", sel("slAge", ["3+", "7+", "12+", "16+", "18+"], saved.age || "7+")) +
      field("Keywords", inp("slKeys", "text", saved.keys || "puzzle,match,offline", 'maxlength="100"')) +
      field("Price model", sel("slPrice", ["Free + ads", "Free + in-app purchases", "Paid", "Subscription"], saved.price || "Free + ads")) +
      "</div>" +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;margin-top:18px;align-items:start">' +
      '<div class="pro-phone"><div class="scr" id="slPhone"></div></div>' +
      '<div><div class="pro-kpis" id="slOut"></div><div id="slCheck"></div>' +
      '<div class="pro-actions"><button type="button" class="btn" id="slSave">Save</button>' +
      '<button type="button" class="btn ghost" id="slExport">Export</button></div></div></div>');
    appendMain(p);
    function read() {
      return { name: val("slName"), sub: val("slSub"), cat: val("slCat"), age: val("slAge"),
        keys: val("slKeys"), price: val("slPrice") };
    }
    function show() {
      var s = read();
      var checks = [["Title within 30 characters", s.name.length > 0 && s.name.length <= 30],
        ["Subtitle within 30 characters", s.sub.length > 0 && s.sub.length <= 30],
        ["Keywords within 100 characters", s.keys.length > 0 && s.keys.length <= 100],
        ["Category set", !!s.cat], ["Age rating set", !!s.age], ["Price model set", !!s.price]];
      var score = Math.round(checks.filter(function (c) { return c[1]; }).length / checks.length * 100);
      document.getElementById("slPhone").innerHTML =
        '<div class="pro-store-head"><div class="pro-store-icon">' + esc((s.name || "G").charAt(0).toUpperCase()) +
        '</div><div><b style="font-size:17px">' + esc(s.name || "My Game") + '</b><div style="font-size:12.5px;color:#52655b">' +
        esc(s.sub) + "</div><div style='font-size:12px;color:#52655b'>" + esc(s.cat) + " · " + esc(s.age) +
        '</div></div></div><div style="background:#065f3c;color:#fff;text-align:center;border-radius:999px;padding:11px;font-weight:800;margin-top:14px">Get</div>' +
        '<div class="pro-shots">' +
        ["linear-gradient(160deg,#0a7d4f,#0b2a4a)", "linear-gradient(160deg,#6a1b9a,#ad1457)", "linear-gradient(160deg,#ef6c00,#c62828)"]
          .map(function (g) { return '<i style="background:' + g + '"></i>'; }).join("") + "</div>" +
        '<div style="font-size:12.5px;color:#52655b;line-height:1.6">' + esc(s.price) +
        "<br>Keywords: " + esc(s.keys) + "</div>";
      document.getElementById("slOut").innerHTML =
        [["Checklist", score + "%"], ["Title", s.name.length + " / 30"], ["Subtitle", s.sub.length + " / 30"],
         ["Keywords", s.keys.length + " / 100"]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("slCheck").innerHTML = checks.map(function (c) {
        return '<p style="margin:6px 0;font-size:13.5px"><span class="pro-chip' + (c[1] ? "" : " soon") + '">' +
          (c[1] ? "Done" : "To do") + "</span> " + esc(c[0]) + "</p>";
      }).join("");
    }
    on(["slName", "slSub", "slKeys"], "input", show);
    on(["slCat", "slAge", "slPrice"], "change", show); show();
    document.getElementById("slSave").addEventListener("click", function () { store("gadms_listing_pro", read()); show(); });
    document.getElementById("slExport").addEventListener("click", function () {
      download("gadms-store-listing.json", JSON.stringify(read(), null, 2));
    });
  }

  /* ---------------- Grow: monetisation, analytics, playtests, launch ---------------- */
  function monetisationPro() {
    var p = panel("Economy Calculator — Pro", "Live",
      "Full calculation before anything spends or goes live: ads, in-app purchases, store fee, lifetime value and payback. Estimate only — real revenue depends on your game and players.",
      '<div class="pro-grid">' +
      field("Players per day", inp("mnDau", "number", 1000, 'min="0"')) +
      field("Paying players %", inp("mnPay", "number", 2, 'min="0" step="0.1"')) +
      field("Average spend $", inp("mnSpend", "number", 3, 'min="0" step="0.1"')) +
      field("Ad impressions / player / day", inp("mnImp", "number", 3, 'min="0" step="0.5"')) +
      field("eCPM $", inp("mnEcpm", "number", 8, 'min="0" step="0.5"')) +
      field("Store fee %", inp("mnFee", "number", 15, 'min="0" max="50"')) +
      field("Retention D30 %", inp("mnRet", "number", 8, 'min="0" max="100" step="0.5"')) +
      field("Install cost $", inp("mnCpi", "number", 0.4, 'min="0" step="0.05"')) +
      "</div>" +
      '<div class="pro-kpis" id="mnOut"></div><div id="mnTable"></div>' +
      '<p class="pro-note">Live payments and ad networks open with the payment processor and store accounts — Coming Soon until then. Prices here are yours to set; plan prices stay owner-adjustable.</p>');
    appendMain(p);
    function calc(scale) {
      var dau = nval("mnDau") * (scale || 1);
      var iap = dau * nval("mnPay") / 100 * nval("mnSpend");
      var ads = dau * nval("mnImp") * nval("mnEcpm") / 1000;
      var gross = iap + ads, net = gross * (1 - nval("mnFee") / 100);
      return { iap: iap, ads: ads, gross: gross, net: net, arpdau: dau ? net / dau : 0 };
    }
    function show() {
      var r = calc(1);
      var ltv = r.arpdau * (30 + nval("mnRet") * 2);
      var payback = r.arpdau > 0 ? nval("mnCpi") / r.arpdau : 0;
      document.getElementById("mnOut").innerHTML =
        [["Daily net", money(r.net)], ["Monthly net", money(r.net * 30)], ["In-app purchases / day", money(r.iap)],
         ["Ads / day", money(r.ads)], ["Net per player / day", money(r.arpdau)], ["Lifetime value", money(ltv)],
         ["Payback", payback ? payback.toFixed(1) + " days" : "—"]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("mnTable").innerHTML =
        '<table class="pro-table"><tr><th>Scenario</th><th>Daily net</th><th>Monthly net</th></tr>' +
        [["Players −20%", 0.8], ["Your numbers", 1], ["Players +20%", 1.2]].map(function (s) {
          var x = calc(s[1]);
          return "<tr><td>" + s[0] + "</td><td><b>" + money(x.net) + "</b></td><td>" + money(x.net * 30) + "</td></tr>";
        }).join("") + "</table>";
    }
    on(["mnDau", "mnPay", "mnSpend", "mnImp", "mnEcpm", "mnFee", "mnRet", "mnCpi"], "input", show); show();
  }
  function analyticsPro() {
    var p = panel("Funnel & Retention", "Sample",
      "Enter your numbers to model the funnel, or read the labelled sample. Real player data connects with publishing — Coming Soon, never invented as yours.",
      '<div class="pro-grid">' +
      field("Installs", inp("anInst", "number", 10000, 'min="0"')) +
      field("Tutorial complete %", inp("anTut", "number", 62, 'min="0" max="100"')) +
      field("Retention D1 %", inp("anD1", "number", 34, 'min="0" max="100"')) +
      field("Retention D7 %", inp("anD7", "number", 14, 'min="0" max="100"')) +
      field("Retention D30 %", inp("anD30", "number", 6, 'min="0" max="100"')) +
      field("Paying players %", inp("anPay", "number", 2, 'min="0" max="100" step="0.1"')) +
      field("Revenue $", inp("anRev", "number", 1800, 'min="0"')) +
      "</div>" +
      '<div class="pro-kpis" id="anOut"></div><div id="anBars"></div>' +
      '<div class="pro-actions"><button type="button" class="btn ghost" id="anCsv">Export CSV</button></div>' +
      '<p class="pro-note">Sample defaults above — replace them with your numbers. Account analytics stay in the panels above.</p>');
    appendMain(p);
    function rows() {
      var inst = nval("anInst");
      return [["Installs", inst], ["Tutorial complete", inst * nval("anTut") / 100],
        ["Retention D1", inst * nval("anD1") / 100], ["Retention D7", inst * nval("anD7") / 100],
        ["Retention D30", inst * nval("anD30") / 100], ["Paying players", inst * nval("anPay") / 100]];
    }
    function show() {
      var inst = nval("anInst"), rev = nval("anRev");
      document.getElementById("anOut").innerHTML =
        [["Installs", num(inst)], ["Revenue", money(rev)],
         ["Revenue per player", inst ? money(rev / inst) : "—"],
         ["D30 players", num(inst * nval("anD30") / 100)]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("anBars").innerHTML = bars(rows().map(function (r) {
        return [r[0], r[1], num(r[1]) + (inst ? " · " + (r[1] / inst * 100).toFixed(1) + "%" : "")];
      }), inst || 1);
    }
    on(["anInst", "anTut", "anD1", "anD7", "anD30", "anPay", "anRev"], "input", show); show();
    document.getElementById("anCsv").addEventListener("click", function () {
      download("gadms-funnel.csv", "Stage,Players\n" + rows().map(function (r) {
        return r[0] + "," + Math.round(r[1]);
      }).join("\n"), "text/csv");
    });
  }
  function playtestsPro() {
    var scores = load("gadms_playtest_scores", []);
    var p = panel("Playtest scoring", "Live",
      "Score every session the same way — fun, difficulty, clarity — and watch the averages move as fixes land.",
      '<div class="pro-grid">' +
      field("Fun (1–5)", inp("ptFun", "range", 4, 'min="1" max="5" step="1"')) +
      field("Difficulty (1–5)", inp("ptDiff", "range", 3, 'min="1" max="5" step="1"')) +
      field("Clarity (1–5)", inp("ptClar", "range", 4, 'min="1" max="5" step="1"')) +
      field("Device", sel("ptDev", ["Low-end Android", "Mid Android", "High-end Android", "iPhone", "Desktop Web"], "Low-end Android")) +
      "</div>" +
      '<div class="pro-kpis" id="ptOut"></div><div id="ptBars"></div>' +
      '<div class="pro-actions"><button type="button" class="btn" id="ptAdd">Add session</button>' +
      '<button type="button" class="btn ghost" id="ptExport">Export</button></div>');
    appendMain(p);
    function avg(k) {
      return scores.length ? scores.reduce(function (a, s) { return a + s[k]; }, 0) / scores.length : 0;
    }
    function show() {
      document.getElementById("ptOut").innerHTML =
        [["Sessions", scores.length], ["Fun", avg("fun").toFixed(1) + " / 5"],
         ["Difficulty", avg("diff").toFixed(1) + " / 5"], ["Clarity", avg("clar").toFixed(1) + " / 5"]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("ptBars").innerHTML = bars(
        [["Fun", avg("fun"), avg("fun").toFixed(1)], ["Difficulty", avg("diff"), avg("diff").toFixed(1)],
         ["Clarity", avg("clar"), avg("clar").toFixed(1)]], 5);
    }
    document.getElementById("ptAdd").addEventListener("click", function () {
      scores.unshift({ fun: nval("ptFun"), diff: nval("ptDiff"), clar: nval("ptClar"), device: val("ptDev") });
      store("gadms_playtest_scores", scores); show();
    });
    document.getElementById("ptExport").addEventListener("click", function () {
      download("gadms-playtests.json", JSON.stringify(scores, null, 2));
    });
    show();
  }
  function plannerPro() {
    var p = panel("Launch plan", "Live",
      "Pick the launch date — the studio timeline, channel plan and budget split build themselves. Sending goes through Branleash with your approval first.",
      '<div class="pro-grid">' +
      field("Launch date", inp("lnDate", "date", new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10))) +
      field("Budget $", inp("lnBudget", "number", 500, 'min="0"')) +
      field("Goal installs", inp("lnGoal", "number", 5000, 'min="0"')) +
      "</div>" +
      '<div class="pro-kpis" id="lnOut"></div><div id="lnTable"></div><div id="lnBars"></div>');
    appendMain(p);
    function fmt(d) { return d.toISOString().slice(0, 10); }
    function show() {
      var base = new Date(val("lnDate") || Date.now());
      var steps = [[-30, "Store listing + screenshots ready"], [-21, "Closed playtest + fix list"],
        [-14, "Trailer + social drafts approved"], [-7, "Open test + launch kit scheduled"],
        [0, "Launch day — publish + announce"], [3, "Reviews + bug triage"], [7, "First live event + report"]];
      document.getElementById("lnTable").innerHTML =
        '<table class="pro-table"><tr><th>Date</th><th>Milestone</th></tr>' + steps.map(function (s) {
          return "<tr><td><b>" + fmt(new Date(base.getTime() + s[0] * 864e5)) + "</b></td><td>" + esc(s[1]) + "</td></tr>";
        }).join("") + "</table>";
      var budget = nval("lnBudget"), goal = nval("lnGoal");
      document.getElementById("lnOut").innerHTML =
        [["Budget", money(budget)], ["Goal installs", num(goal)],
         ["Cost per install", goal ? money(budget / goal) : "—"]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("lnBars").innerHTML = "<h3 style='margin:16px 0 8px'>Budget split</h3>" +
        bars([["Social ads", 45, money(budget * 0.45)], ["Creators", 25, money(budget * 0.25)],
          ["Store featuring push", 15, money(budget * 0.15)], ["Community + WhatsApp", 15, money(budget * 0.15)]], 45);
    }
    on(["lnDate", "lnBudget", "lnGoal"], "input", show); on(["lnDate"], "change", show); show();
  }
  function teamPro() {
    var p = panel("Studio capacity", "Live",
      "Plan the sprint honestly: people, hours and focus become capacity you can commit to. Live multi-user editing stays Coming Soon; boards save on this device and export to share.",
      '<div class="pro-grid">' +
      field("Team size", inp("tmSize", "number", 4, 'min="1" max="200"')) +
      field("Hours / week each", inp("tmHours", "number", 30, 'min="1" max="80"')) +
      field("Focus %", inp("tmFocus", "number", 70, 'min="10" max="100"')) +
      field("Sprint weeks", inp("tmWeeks", "number", 2, 'min="1" max="12"')) +
      "</div>" +
      '<div class="pro-kpis" id="tmOut"></div><div id="tmBars"></div>' +
      '<p class="pro-note">Publishing and spending always need owner approval first — roles above stay in force.</p>');
    appendMain(p);
    function show() {
      var cap = nval("tmSize") * nval("tmHours") * nval("tmFocus") / 100 * nval("tmWeeks");
      document.getElementById("tmOut").innerHTML =
        [["Capacity (hours)", num(cap)], ["Team size", num(nval("tmSize"))],
         ["Per person", num(cap / Math.max(1, nval("tmSize"))) + " h"]]
          .map(function (k) { return '<div class="pro-kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("");
      document.getElementById("tmBars").innerHTML = bars(
        [["Design", cap * 0.25, num(cap * 0.25) + " h"], ["Build", cap * 0.4, num(cap * 0.4) + " h"],
         ["Test + fix", cap * 0.2, num(cap * 0.2) + " h"], ["Launch + live ops", cap * 0.15, num(cap * 0.15) + " h"]], cap || 1);
    }
    on(["tmSize", "tmHours", "tmFocus", "tmWeeks"], "input", show); show();
  }
  function aiToolsPro() {
    var TOOLS = [["Game Designer draft", "Live", "Command Center"], ["Balance check", "Live", "Playtests"],
      ["Launch copy draft", "Live", "Launch Kit"], ["AI art generation", "Coming Soon", "Graphics Studio"],
      ["AI music + voice", "Coming Soon", "Asset Library"], ["AI 3D models", "Coming Soon", "Characters & Story"],
      ["Multiplayer", "Coming Soon", "Builds & Testing"]];
    var p = panel("AI tools catalogue", "Live",
      "Drafting help is live through Branleash AI. Heavy generation runs on credits with the full calculation shown first — Coming Soon until the engine phase, never faked.",
      '<table class="pro-table"><tr><th>Tool</th><th>Status</th><th>Where</th></tr>' + TOOLS.map(function (t) {
        return "<tr><td><b>" + esc(t[0]) + '</b></td><td><span class="pro-chip' + (t[1] === "Live" ? "" : " soon") + '">' +
          esc(t[1]) + "</span></td><td>" + esc(t[2]) + "</td></tr>";
      }).join("") + "</table>" +
      '<div class="pro-actions"><a class="btn" href="/command.html">Command Center</a>' +
      '<a class="btn ghost" href="/integrations.html">Integrations</a></div>');
    appendMain(p);
  }
  function subscriptionPro() {
    var p = panel("Plans — compare", "Live",
      "One subscription opens this studio. Prices are owner-adjustable and always shown before you pay; yearly is twelve monthly payments unless the owner sets a yearly price.",
      '<table class="pro-table"><tr><th>Feature</th><th>Base</th><th>Advance</th><th>Pro</th></tr>' +
      [["Playable templates + visual builder", 1, 1, 1], ["Characters, graphics, level builder", 1, 1, 1],
       ["Web publish + store listing kit", 1, 1, 1], ["Android publish guidance", 0, 1, 1],
       ["Ads + in-app purchase design", 0, 1, 1], ["Live events + launch kit", 0, 1, 1],
       ["Code mode + API / webhooks", 0, 0, 1], ["A/B testing", 0, 0, 1],
       ["Multiplayer", "soon", "soon", "soon"], ["Cloud build", "soon", "soon", "soon"]]
        .map(function (r) {
          return "<tr><td>" + esc(r[0]) + "</td>" + r.slice(1).map(function (v) {
            return "<td>" + (v === 1 ? '<span class="pro-chip">Included</span>' :
              v === "soon" ? '<span class="pro-chip soon">Coming Soon</span>' : "—") + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</table>");
    appendMain(p);
  }
  function licencePro() {
    var p = panel("Licence & White-Label", "Live",
      "Your studio, your brand: licence scope and white-label readiness in one checklist. Custom domain and store white-label publishing stay Coming Soon until connected.",
      '<table class="pro-table"><tr><th>Feature</th><th>Status</th></tr>' +
      [["Studio licence (this software)", "Live"], ["Brand colour + theme", "Live"],
       ["Team roles + owner approval", "Live"], ["Custom domain", "Coming Soon"],
       ["White-label store publishing", "Coming Soon"], ["API / webhooks (Pro)", "Coming Soon"]]
        .map(function (r) {
          return "<tr><td>" + esc(r[0]) + '</td><td><span class="pro-chip' + (r[1] === "Live" ? "" : " soon") + '">' + esc(r[1]) + "</span></td></tr>";
        }).join("") + "</table>" +
      '<div class="pro-actions"><a class="btn" href="/subscription.html">Plans</a>' +
      '<a class="btn ghost" href="/agency.html">Partners</a></div>');
    appendMain(p);
  }
  function indexPro() {
    var host = document.querySelector(".section") || document.body;
    var p = panel("What do you want to make?", "Live",
      "Playable in your browser — free preview first, calculation before you spend. Store publishing, cloud build, multiplayer and AI 3D stay honestly labelled Coming Soon.",
      genreCards());
    p.style.maxWidth = "1120px"; p.style.margin = "0 auto 22px";
    host.parentNode.insertBefore(p, host);
  }

  /* ---------------- Init ---------------- */
  function init() {
    try { if (localStorage.getItem("lm_dark") === "1") document.documentElement.classList.add("pro-dark"); } catch (e) {}
    // Public top bar: drop exact duplicate links; safe external links.
    var seen = {};
    document.querySelectorAll("body > .topbar a").forEach(function (a) {
      var key = a.getAttribute("href") + "|" + a.textContent.trim();
      if (seen[key]) a.remove(); else seen[key] = 1;
    });
    document.querySelectorAll('a[target="_blank"]').forEach(function (a) { a.rel = "noopener noreferrer"; });
    document.querySelectorAll("img:not([alt])").forEach(function (img) { img.alt = ""; });
    document.querySelectorAll("button:not([type])").forEach(function (b) { b.type = "button"; });
    if (page === "index.html" || page === "") { indexPro(); return; }
    if (PUBLIC[page]) return;
    buildShell();
    cleanHeadings();
    // Service depth. Panels are on-device tools; they never spend, send or
    // publish anything, and logged-out visitors never reach them (gate in
    // micro-fix.js redirects first).
    var PRO = {
      "dashboard.html": dashboardPro, "composer.html": composerPro, "builder.html": builderPro,
      "play.html": playPro, "characters.html": charactersPro, "graphics.html": graphicsPro,
      "assets.html": assetsPro, "apps.html": appsPro, "projects.html": projectsPro,
      "campaigns.html": projectsPro, "builds.html": buildsPro, "publishing.html": publishingPro,
      "channels.html": publishingPro, "monetisation.html": monetisationPro,
      "subscription.html": subscriptionPro, "reports.html": analyticsPro, "post-crm.html": analyticsPro,
      "approvals.html": playtestsPro, "planner.html": plannerPro, "collab.html": teamPro,
      "team.html": teamPro, "ai-tools.html": aiToolsPro, "licence.html": licencePro,
      "services.html": subscriptionPro
    };
    if (PRO[page] && mainEl()) PRO[page]();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
