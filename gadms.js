// GADMS shared helpers — Branleash on top, GADMS under it.
// One account, one wallet, one language across every Branleash software.
// Honest labels only: a thing is Connected/Live only when it really is.
window.GADMS = (function () {
  "use strict";
  var version = "gadms23";
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  // Price badges: Free / Premium / Credits / Coming Soon — shown before any spend.
  function badge(kind) {
    var map = { "Free": "live", "Premium": "soon", "Credits": "soon", "Coming Soon": "soon", "Live": "live", "Ready": "live" };
    return '<span class="badge ' + (map[kind] || "soon") + '">' + esc(kind) + "</span>";
  }
  // Calculation + approval box. rows: [[label, amountText],...]; onApprove runs
  // only after the customer taps Approve. Nothing is charged by this box:
  // wallet deduction is server-enforced in the coming soon.
  function calcBox(el, title, rows, onApprove) {
    if (!el) return;
    el.innerHTML = '<div class="panel" style="border:2px solid #0a7d4f"><h3>🧾 Calculation before you spend</h3>' +
      "<p><b>" + esc(title) + "</b></p><table>" +
      rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td><b>" + esc(r[1]) + "</b></td></tr>"; }).join("") +
      '</table><p>Nothing is charged yet — wallet connection is Coming Soon.</p>' +
      '<div class="row"><button class="btn" id="gadmsApproveBtn">✅ Approve and continue</button>' +
      '<button class="btn ghost" id="gadmsCancelBtn">Cancel</button></div></div>';
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("gadmsApproveBtn").onclick = function () { this.disabled = true; el.innerHTML = ""; if (onApprove) onApprove(); };
    document.getElementById("gadmsCancelBtn").onclick = function () { el.innerHTML = ""; };
  }
  function recordPlay(genre, score) {
    var s = load("gadms_play_stats", {});
    if (!s[genre]) s[genre] = { plays: 0, best: 0, total: 0 };
    s[genre].plays++; s[genre].total += score;
    if (score > s[genre].best) s[genre].best = score;
    store("gadms_play_stats", s);
    return s[genre];
  }

  /* ---------------- Playable game engine (browser, no server) -------------
     Genres: runner, platformer, puzzle (match-3), racing, shooter, quiz,
     tycoon. Keyboard: arrows/WASD + Space. Touch/mouse: on-screen buttons
     call controller.press('left'|'right'|'up'|'down'|'action'), canvas taps
     and swipes work too. opts (tweak panel): {difficulty 0.6..1.8, lives,
     hero, theme sky|neon|sunset|forest, sound bool, coinValue}.
     Juice: particles, screen shake, combo streaks, level tiers, countdown,
     sound effects, pause when the tab hides. Progress/best saved on device. */
  var THEMES = {
    sky:    { top: "#87ceeb", bot: "#e8f6ef", ground: "#0a7d4f", accent: "#ffd54f" },
    neon:   { top: "#0b1026", bot: "#311b92", ground: "#00e5ff", accent: "#ff4081" },
    sunset: { top: "#4a2c00", bot: "#ef6c00", ground: "#6d4c41", accent: "#ffe082" },
    forest: { top: "#1b5e20", bot: "#a5d6a7", ground: "#2e7d32", accent: "#fff176" }
  };
  function play(canvas, genre, onHud, opts) {
    opts = opts || {};
    var diff = Math.max(0.6, Math.min(1.8, +opts.difficulty || 1));
    var hero = opts.hero || (genre === "platformer" ? "🦸" : "🏃");
    var theme = THEMES[opts.theme] || THEMES.sky;
    var coinVal = Math.max(1, +opts.coinValue || 10);
    var ctx = canvas.getContext("2d");
    var W = canvas.width = 640, H = canvas.height = 360;
    var keys = {}, raf = null, running = true, paused = false, over = false;
    var score = 0, lives = Math.max(1, Math.min(9, +opts.lives || 3)), frame = 0, msg = "";
    var level = 1, combo = 0, comboT = 0, countdown = 90, shake = 0, parts = [], floats = [];
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    var AC = null;
    function beep(f, d, type) {
      if (opts.sound === false) return;
      try {
        AC = AC || new (window.AudioContext || window.webkitAudioContext)();
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.08, AC.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + (d || 0.12));
        o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + (d || 0.12));
      } catch (e) {}
    }
    function burst(x, y, col, n) {
      for (var i = 0; i < (n || 10); i++) parts.push({ x: x, y: y, vx: rnd(-3, 3), vy: rnd(-4, 1), life: 26, col: col || theme.accent });
    }
    function floatTxt(t, x, y, col) { floats.push({ t: t, x: x, y: y, life: 44, col: col || "#fff" }); }
    function addScore(n, x, y) {
      combo++; comboT = 150;
      var bonus = combo >= 5 ? Math.round(n * 0.5) : 0;
      score += n + bonus;
      if (x != null) floatTxt("+" + (n + bonus) + (bonus ? " combo!" : ""), x, y, theme.accent);
      var nl = 1 + Math.floor(score / 300);
      if (nl > level && genre !== "quiz" && genre !== "tycoon") { level = nl; floatTxt("Level " + level + "!", 320, 90, "#fff"); beep(880, 0.18, "triangle"); }
    }
    function hurt(x, y) {
      lives--; combo = 0; shake = 10; burst(x || 320, y || 180, "#ef5350", 14); beep(160, 0.22, "sawtooth");
      if (lives <= 0) end("Game Over");
      hud();
    }
    function hud() { if (onHud) onHud({ score: score, lives: lives, over: over, paused: paused, msg: msg, level: level, combo: combo }); }
    function end(m) {
      if (over) return;
      over = true; msg = m || "Game Over";
      var st = recordPlay(genre, score);
      if (score >= st.best && score > 0) msg += " · New best!";
      beep(msg.indexOf("Win") >= 0 ? 1046 : 220, 0.3, "triangle");
      hud();
    }
    function bg(c1, c2) { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1 || theme.top); g.addColorStop(1, c2 || theme.bot); ctx.fillStyle = g; ctx.fillRect(-14, -14, W + 28, H + 28); }
    function txt(t, x, y, s, c) { ctx.fillStyle = c || "#fff"; ctx.font = "bold " + (s || 20) + "px Arial"; ctx.textAlign = "center"; ctx.fillText(t, x, y); }
    function emoji(e, x, y, s) { ctx.font = (s || 34) + "px Arial"; ctx.textAlign = "center"; ctx.fillText(e, x, y); }
    function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }

    var QUIZ_BANK = [
      ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Saturn"], 1],
      ["How many sides does a hexagon have?", ["5", "6", "7", "8"], 1],
      ["What is 15 + 27?", ["32", "42", "52", "41"], 1],
      ["Which ocean is the largest?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
      ["Water is made of hydrogen and…?", ["Carbon", "Oxygen", "Nitrogen", "Helium"], 1],
      ["How many minutes are in 2.5 hours?", ["120", "140", "150", "160"], 2],
      ["Which animal is the fastest on land?", ["Lion", "Horse", "Cheetah", "Gazelle"], 2],
      ["What is the capital of Japan?", ["Seoul", "Tokyo", "Beijing", "Bangkok"], 1],
      ["Which shape has three sides?", ["Square", "Circle", "Triangle", "Pentagon"], 2],
      ["How many colours are in a rainbow?", ["5", "6", "7", "8"], 2],
      ["What is the capital of Pakistan?", ["Karachi", "Lahore", "Islamabad", "Peshawar"], 2],
      ["Which gas do plants absorb?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], 1],
      ["How many players in a football team on the field?", ["9", "10", "11", "12"], 2],
      ["What is 9 × 8?", ["64", "72", "81", "56"], 1],
      ["Which is the longest river in the world?", ["Amazon", "Nile", "Indus", "Yangtze"], 1],
      ["At what temperature does water boil (°C)?", ["80", "90", "100", "120"], 2],
      ["Which organ pumps blood in the body?", ["Liver", "Brain", "Heart", "Lung"], 2],
      ["How many continents are there?", ["5", "6", "7", "8"], 2],
      ["Which instrument measures temperature?", ["Barometer", "Thermometer", "Speedometer", "Altimeter"], 1],
      ["What is the main language of Brazil?", ["Spanish", "Portuguese", "French", "Italian"], 1]
    ];
    var PLAT_LEVELS = [
      { plats: [[0, 320, 640], [110, 262, 120], [240, 202, 120], [380, 262, 120], [500, 172, 120]],
        coins: [[150, 240], [280, 180], [420, 240], [540, 150]], foe: [300, 262, 240, 360], spikes: [], door: [600, 168] },
      { plats: [[0, 320, 200], [240, 320, 160], [440, 320, 200], [90, 240, 110], [270, 180, 110], [460, 240, 110], [540, 150, 100]],
        coins: [[130, 218], [320, 158], [500, 218], [580, 128], [320, 298]], foe: [500, 320, 450, 600], spikes: [[205, 318], [405, 318]], door: [596, 146] },
      { plats: [[0, 320, 150], [190, 270, 100], [330, 220, 100], [470, 270, 100], [520, 170, 120], [60, 200, 90]],
        coins: [[100, 178], [240, 248], [380, 198], [520, 248], [580, 148]], foe: [380, 220, 335, 425], spikes: [[155, 338], [295, 338], [435, 338]], door: [600, 166] }
    ];

    var S = {};
    function platSetup(lv) {
      var L = PLAT_LEVELS[Math.min(lv - 1, PLAT_LEVELS.length - 1)];
      S = { x: 40, y: 280, vy: 0, coins: L.coins, got: L.coins.map(function () { return 0; }),
            plats: L.plats, foe: { x: L.foe[0], y: L.foe[1], a: L.foe[2], b: L.foe[3], d: 1 },
            spikes: L.spikes, door: L.door, inv: 0 };
    }
    function reset() {
      score = 0; lives = Math.max(1, Math.min(9, +opts.lives || 3)); frame = 0;
      over = false; paused = false; msg = ""; level = 1; combo = 0; countdown = 90;
      parts = []; floats = []; shake = 0;
      if (genre === "runner") S = { y: 300, vy: 0, jumps: 0, duck: false, obs: [], coins: [], hearts: [], speed: 5 * diff, t: 0, inv: 0 };
      if (genre === "platformer") platSetup(1);
      if (genre === "racing") S = { x: 320, cars: [], t: 0, speed: 5 * diff, nitro: 100, inv: 0 };
      if (genre === "shooter") S = { x: 320, shots: [], foes: [], t: 0, wave: 1, killed: 0, rapid: 0, boss: null, inv: 0 };
      if (genre === "quiz") {
        var qs = QUIZ_BANK.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10);
        S = { q: 0, qs: qs, timer: 900, streak: 0, fifty: 1, hidden: [] };
      }
      if (genre === "tycoon") S = { coins: 0, per: 1, auto: 0, shop: 0, t: 0, goal: 500, tier: 1 };
      if (genre === "puzzle") {
        S = { icons: ["🍎", "🍌", "🍇", "🍓", "🍊"], grid: [], sel: null, moves: 20, target: 600, hint: null, cascade: 0 };
        for (var i = 0; i < 36; i++) S.grid.push(Math.floor(Math.random() * 5));
        clearMatches(true);
      }
      hud();
    }
    function clearMatches(silent) {
      var g = S.grid, hit = {}, r, c, i;
      for (r = 0; r < 6; r++) for (c = 0; c < 4; c++) { i = r * 6 + c; if (g[i] === g[i + 1] && g[i] === g[i + 2]) { hit[i] = hit[i + 1] = hit[i + 2] = 1; } }
      for (c = 0; c < 6; c++) for (r = 0; r < 4; r++) { i = r * 6 + c; if (g[i] === g[i + 6] && g[i] === g[i + 12]) { hit[i] = hit[i + 6] = hit[i + 12] = 1; } }
      var n = Object.keys(hit).length;
      if (!n) return 0;
      if (!silent) {
        S.cascade++;
        var pts = n * coinVal * S.cascade;
        score += pts; combo = S.cascade; comboT = 150;
        floatTxt("+" + pts + (S.cascade > 1 ? " cascade ×" + S.cascade : ""), 320, 40, theme.accent);
        beep(520 + S.cascade * 120, 0.12, "triangle");
        Object.keys(hit).forEach(function (k) { burst(170 + (k % 6) * 52, 52 + Math.floor(k / 6) * 52, theme.accent, 4); });
      }
      Object.keys(hit).forEach(function (k) { g[k] = Math.floor(Math.random() * 5); });
      return n + clearMatches(silent);
    }
    function findHint() {
      var g = S.grid.slice();
      function hasMatch(a) {
        for (var r = 0; r < 6; r++) for (var c = 0; c < 4; c++) { var i = r * 6 + c; if (a[i] === a[i + 1] && a[i] === a[i + 2]) return true; }
        for (var c2 = 0; c2 < 6; c2++) for (var r2 = 0; r2 < 4; r2++) { var j = r2 * 6 + c2; if (a[j] === a[j + 6] && a[j] === a[j + 12]) return true; }
        return false;
      }
      for (var i = 0; i < 36; i++) {
        var nb = [i + 1, i + 6];
        for (var k = 0; k < 2; k++) {
          var j = nb[k];
          if (j > 35 || (k === 0 && i % 6 === 5)) continue;
          var t = g[i]; g[i] = g[j]; g[j] = t;
          if (hasMatch(g)) { S.hint = [i, j]; return; }
          t = g[i]; g[i] = g[j]; g[j] = t;
        }
      }
      S.hint = null;
    }
    function quizAnswer(idx) {
      if (S.q >= S.qs.length || S.hidden.indexOf(idx) >= 0) return;
      if (idx === S.qs[S.q][2]) {
        S.streak++;
        var pts = 100 + Math.round(S.timer / 9) + (S.streak >= 3 ? 50 : 0);
        score += pts; combo = S.streak; comboT = 150;
        floatTxt("+" + pts + (S.streak >= 3 ? " streak!" : ""), 320, 128, "#c8e6c9");
        beep(760, 0.14, "triangle"); burst(320, 160, "#a5d6a7", 12);
      } else { S.streak = 0; hurt(320, 200); if (over) return; }
      S.q++; S.timer = 900; S.hidden = [];
      if (S.q >= S.qs.length) end(score >= 900 ? "🏆 You Win!" : "Quiz complete");
      hud();
    }
    canvas.onclick = function (ev) {
      if (over || paused || countdown > 0) return;
      var rect = canvas.getBoundingClientRect();
      var mx = (ev.clientX - rect.left) / rect.width * W;
      var my = (ev.clientY - rect.top) / rect.height * H;
      if (genre === "quiz") {
        var idx = Math.floor((my - 150) / 46);
        if (idx >= 0 && idx <= 3 && mx >= 120 && mx <= 520) quizAnswer(idx);
        return;
      }
      if (genre === "tycoon") { tycoonTap(mx, my); return; }
      if (genre === "runner") { keys.action = true; setTimeout(function () { keys.action = false; }, 160); return; }
      if (genre !== "puzzle") return;
      var c = Math.floor((mx - 146) / 52), r = Math.floor((my - 22) / 52);
      if (c < 0 || c > 5 || r < 0 || r > 5) return;
      var i = r * 6 + c;
      if (S.sel == null) { S.sel = i; beep(440, 0.05); return; }
      var a = S.sel; S.sel = null; S.hint = null;
      if (!((Math.abs(a - i) === 1 && Math.floor(a / 6) === Math.floor(i / 6)) || Math.abs(a - i) === 6)) { S.sel = i; return; }
      var tmp = S.grid[a]; S.grid[a] = S.grid[i]; S.grid[i] = tmp;
      S.cascade = 0;
      if (!clearMatches(false)) { tmp = S.grid[a]; S.grid[a] = S.grid[i]; S.grid[i] = tmp; beep(200, 0.1, "square"); }
      else {
        S.moves--;
        if (score >= S.target) { end("🏆 You Win! " + (S.moves >= 8 ? "★★★" : S.moves >= 4 ? "★★" : "★")); }
        else if (S.moves <= 0) end("Game Over");
      }
      hud();
    };
    function tycoonTap(mx, my) {
      if (my > 258 && mx < 218 && S.coins >= 50) { S.coins -= 50; S.auto++; beep(660, 0.1, "triangle"); }
      else if (my > 258 && mx >= 232 && mx < 428 && S.coins >= 80) { S.coins -= 80; S.per++; beep(660, 0.1, "triangle"); }
      else if (my > 258 && mx >= 442 && S.coins >= 400) { S.coins -= 400; S.shop++; beep(880, 0.16, "triangle"); floatTxt("Shop opened! Auto ×2", 320, 150, theme.accent); }
      else { S.coins += S.per; burst(320, 180, theme.accent, 5); beep(520, 0.06); }
      score = Math.floor(S.coins);
      if (S.coins >= S.goal) {
        if (S.tier >= 3) { end("🏆 You Win! Tycoon complete"); }
        else { S.tier++; S.goal = S.tier === 2 ? 2000 : 10000; floatTxt("Goal reached! Next: " + S.goal, 320, 90, "#fff"); beep(1046, 0.2, "triangle"); }
      }
      hud();
    }
    var touchStart = null;
    canvas.addEventListener("touchstart", function (e) { var t = e.changedTouches[0]; touchStart = [t.clientX, t.clientY]; }, { passive: true });
    canvas.addEventListener("touchend", function (e) {
      if (!touchStart) return;
      var t = e.changedTouches[0], dx = t.clientX - touchStart[0], dy = t.clientY - touchStart[1];
      touchStart = null;
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return;
      var k = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
      keys[k] = true; setTimeout(function () { keys[k] = false; }, 200);
    }, { passive: true });
    function onVis() { if (document.hidden && !over) { paused = true; hud(); } }
    document.addEventListener("visibilitychange", onVis);

    function step() {
      if (!running) return;
      raf = requestAnimationFrame(step);
      if (paused || over) { draw(); return; }
      if (countdown > 0) { countdown--; draw(); return; }
      frame++;
      if (comboT > 0 && --comboT === 0) combo = 0;
      if (shake > 0) shake--;
      parts = parts.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += 0.15; return --p.life > 0; });
      floats = floats.filter(function (f) { f.y -= 0.7; return --f.life > 0; });

      if (genre === "runner") {
        S.duck = !!keys.down && S.y >= 300;
        S.vy += 0.7; S.y += S.vy;
        if (S.y >= 300) { S.y = 300; S.vy = 0; S.jumps = 0; }
        if ((keys.up || keys.action) && !S.duck) {
          if (S.y >= 300) { S.vy = -13; S.jumps = 1; beep(500, 0.09); keys.up = keys.action = false; }
          else if (S.jumps === 1 && S.vy > -4) { S.vy = -11; S.jumps = 2; burst(90, S.y + 16, theme.accent, 8); beep(700, 0.09); keys.up = keys.action = false; }
        }
        if (++S.t % Math.max(42, Math.round(70 / diff)) === 0)
          S.obs.push({ x: 660, bird: Math.random() < 0.3 });
        if (S.t % 45 === 0) S.coins.push([660, rnd(190, 280)]);
        if (S.t % 900 === 0 && lives < 5) S.hearts.push([660, 240]);
        S.obs.forEach(function (o) { o.x -= S.speed; });
        S.obs = S.obs.filter(function (o) { return o.x > -40; });
        S.coins = S.coins.map(function (c) { return [c[0] - S.speed, c[1]]; }).filter(function (c) { return c[0] > -40; });
        S.hearts = S.hearts.map(function (c) { return [c[0] - S.speed, c[1]]; }).filter(function (c) { return c[0] > -40; });
        if (S.inv > 0) S.inv--;
        S.obs = S.obs.filter(function (o) {
          var hitBird = o.bird && Math.abs(o.x - 90) < 28 && !S.duck && S.y > 238;
          var hitCactus = !o.bird && Math.abs(o.x - 90) < 26 && S.y > 262;
          if ((hitBird || hitCactus) && S.inv <= 0) { S.inv = 70; hurt(90, S.y); return false; }
          return true;
        });
        S.coins = S.coins.filter(function (c) {
          if (Math.abs(c[0] - 90) < 32 && Math.abs(c[1] - S.y) < 46) { addScore(coinVal, 90, S.y - 34); burst(90, S.y - 10, theme.accent, 8); beep(990, 0.08, "triangle"); return false; }
          return true;
        });
        S.hearts = S.hearts.filter(function (c) {
          if (Math.abs(c[0] - 90) < 34 && Math.abs(c[1] - S.y) < 48) { lives = Math.min(9, lives + 1); floatTxt("+1 life", 90, S.y - 40, "#ef9a9a"); beep(880, 0.16, "triangle"); hud(); return false; }
          return true;
        });
        if (frame % 30 === 0) score += 1;
        S.speed = (5 + Math.min(4, frame / 900)) * diff;
      } else if (genre === "platformer") {
        if (keys.left) S.x -= 4; if (keys.right) S.x += 4;
        S.x = Math.max(20, Math.min(620, S.x));
        var grounded = false;
        S.vy += 0.6; S.y += S.vy;
        S.plats.forEach(function (p) {
          if (S.x > p[0] && S.x < p[0] + p[2] && S.y >= p[1] - 8 && S.y <= p[1] + 16 && S.vy >= 0) { S.y = p[1] - 6; S.vy = 0; grounded = true; }
        });
        if ((keys.up || keys.action) && grounded) { S.vy = -12.5; beep(500, 0.09); }
        if (S.y > 352) { hurt(S.x, 320); S.x = 40; S.y = 280; S.vy = 0; }
        var f = S.foe;
        f.x += f.d * 1.4 * diff;
        if (f.x < f.a || f.x > f.b) f.d *= -1;
        if (S.inv > 0) S.inv--;
        if (Math.abs(f.x - S.x) < 32 && Math.abs(f.y - 14 - S.y) < 40 && S.inv <= 0) {
          if (S.vy > 2 && S.y < f.y - 18) { addScore(50, f.x, f.y - 44); burst(f.x, f.y - 14, "#ce93d8", 14); f.x = -999; f.a = f.b = -999; S.vy = -9; beep(760, 0.14, "triangle"); }
          else { S.inv = 80; hurt(S.x, S.y); }
        }
        S.spikes.forEach(function (sp) {
          if (Math.abs(sp[0] - S.x) < 22 && S.y > sp[1] - 34 && S.inv <= 0) { S.inv = 80; hurt(S.x, S.y); S.y -= 60; S.vy = -8; }
        });
        S.coins.forEach(function (c, i) {
          if (!S.got[i] && Math.abs(c[0] - S.x) < 32 && Math.abs(c[1] - S.y) < 42) {
            S.got[i] = 1; addScore(coinVal * 2 + 5, c[0], c[1] - 22); burst(c[0], c[1], theme.accent, 8); beep(990, 0.08, "triangle");
          }
        });
        if (Math.abs(S.door[0] - S.x) < 34 && Math.abs(S.door[1] - S.y) < 52) {
          score += 100; burst(S.door[0], S.door[1], theme.accent, 22); beep(1046, 0.22, "triangle");
          if (level >= PLAT_LEVELS.length) end("🏆 You Win!");
          else { level++; floatTxt("Level " + level + "!", 320, 90, "#fff"); platSetup(level); }
          hud();
        }
      } else if (genre === "racing") {
        var nitro = (keys.action || keys.up) && S.nitro > 0;
        if (nitro) { S.nitro = Math.max(0, S.nitro - 0.9); if (frame % 3 === 0) burst(S.x, 336, "#ff9800", 2); }
        else S.nitro = Math.min(100, S.nitro + 0.35);
        if (keys.left) S.x -= 6; if (keys.right) S.x += 6;
        S.x = Math.max(190, Math.min(450, S.x));
        var spd = S.speed * (nitro ? 1.7 : 1);
        if (++S.t % Math.max(34, Math.round(55 / diff)) === 0)
          S.cars.push({ x: 200 + Math.floor(Math.random() * 3) * 120, y: -50, truck: Math.random() < 0.25, passed: false });
        S.cars.forEach(function (c) { c.y += spd; });
        S.cars = S.cars.filter(function (c) { return c.y < 420; });
        if (S.inv > 0) S.inv--;
        S.cars = S.cars.filter(function (c) {
          var w = c.truck ? 56 : 44;
          if (Math.abs(c.x - S.x) < w && Math.abs(c.y - 300) < 56 && S.inv <= 0) { S.inv = 80; hurt(S.x, 300); return false; }
          if (!c.passed && c.y > 330) {
            c.passed = true;
            if (Math.abs(c.x - S.x) < 86) { addScore(15, S.x, 262); floatTxt("Near miss!", S.x, 240, theme.accent); }
            else score += nitro ? 4 : 2;
          }
          return true;
        });
        if (frame % 20 === 0) score += nitro ? 2 : 1;
        S.speed = (5 + Math.min(5, frame / 800)) * diff;
      } else if (genre === "shooter") {
        if (keys.left) S.x -= 6; if (keys.right) S.x += 6;
        S.x = Math.max(30, Math.min(610, S.x));
        if (S.rapid > 0) S.rapid--;
        var rate = S.rapid > 0 ? 6 : 12;
        if ((keys.action || keys.up) && frame % rate === 0) { S.shots.push([S.x, 300]); beep(1200, 0.04, "square"); }
        if (!S.boss && ++S.t % Math.max(30, Math.round(50 / diff)) === 0) {
          var kind = Math.random();
          S.foes.push({ x: rnd(40, 600), y: -30, hp: kind < 0.18 ? 3 : 1, fast: kind >= 0.18 && kind < 0.45, pow: Math.random() < 0.07 });
        }
        S.shots = S.shots.map(function (s) { return [s[0], s[1] - 9]; }).filter(function (s) { return s[1] > -20; });
        if (S.inv > 0) S.inv--;
        S.foes.forEach(function (fo) { fo.y += (fo.fast ? 4.2 : 2.4) * diff; });
        S.foes = S.foes.filter(function (fo) {
          if (fo.y > 348) { if (S.inv <= 0) { S.inv = 50; hurt(fo.x, 330); } return false; }
          return true;
        });
        if (S.boss) {
          var b = S.boss;
          b.x += b.d * 2.2; if (b.x < 90 || b.x > 550) b.d *= -1;
          if (frame % 70 === 0) S.foes.push({ x: b.x, y: 96, hp: 1, fast: true, pow: false });
        }
        S.shots = S.shots.filter(function (s) {
          if (S.boss && Math.abs(S.boss.x - s[0]) < 62 && Math.abs(74 - s[1]) < 44) {
            S.boss.hp--; burst(s[0], s[1], "#ff9800", 5); beep(300, 0.06, "square");
            if (S.boss.hp <= 0) {
              addScore(300, S.boss.x, 110); burst(S.boss.x, 74, theme.accent, 36); shake = 12;
              floatTxt("Boss down! +300", 320, 150, theme.accent); S.boss = null; S.wave++; beep(1046, 0.3, "triangle");
            }
            return false;
          }
          var hit = false;
          S.foes = S.foes.filter(function (fo) {
            if (!hit && Math.abs(fo.x - s[0]) < 32 && Math.abs(fo.y - s[1]) < 32) {
              hit = true; fo.hp--;
              if (fo.hp <= 0) {
                addScore(fo.fast ? 30 : 20, fo.x, fo.y - 24); burst(fo.x, fo.y, "#ce93d8", 10); beep(700, 0.08, "triangle");
                S.killed++;
                if (fo.pow) { S.rapid = 600; floatTxt("Rapid fire!", 320, 120, theme.accent); }
                if (S.killed % 12 === 0) {
                  S.wave++;
                  if (S.wave % 3 === 0 && !S.boss) { S.boss = { x: 320, d: 1, hp: 14 + S.wave * 2, max: 14 + S.wave * 2 }; floatTxt("⚠️ BOSS WAVE " + S.wave, 320, 150, "#ef9a9a"); beep(180, 0.35, "sawtooth"); }
                  else floatTxt("Wave " + S.wave + "!", 320, 120, "#fff");
                }
                return false;
              }
              burst(s[0], s[1], "#b0bec5", 4);
            }
            return true;
          });
          return !hit;
        });
      } else if (genre === "quiz") {
        if (S.q < S.qs.length && --S.timer <= 0) {
          S.streak = 0; floatTxt("Time up!", 320, 128, "#ef9a9a"); hurt(320, 200);
          if (!over) { S.q++; S.timer = 900; S.hidden = []; if (S.q >= S.qs.length) end(score >= 900 ? "🏆 You Win!" : "Quiz complete"); }
        }
      } else if (genre === "tycoon") {
        if ((keys.action || keys.up) && frame % 12 === 0) S.coins += S.per;
        if (++S.t % 60 === 0) S.coins += S.auto * (1 + S.shop);
        score = Math.floor(S.coins);
        if (S.coins >= S.goal && S.tier < 3) { S.tier++; S.goal = S.tier === 2 ? 2000 : 10000; floatTxt("Goal reached! Next: " + S.goal, 320, 90, "#fff"); }
        if (S.coins >= S.goal && S.tier >= 3) end("🏆 You Win! Tycoon complete");
      }
      if (frame % 10 === 0) hud();
      draw();
    }
    function draw() {
      ctx.save();
      if (shake > 0) ctx.translate(rnd(-shake, shake) / 2, rnd(-shake, shake) / 2);
      if (genre === "runner") {
        bg(); ctx.fillStyle = theme.ground; ctx.fillRect(-14, 322, W + 28, 52);
        ctx.fillStyle = "rgba(255,255,255,.5)";
        for (var i = 0; i < 5; i++) { var cx = ((i * 170 - frame * 1.2) % 720 + 720) % 720 - 40; ctx.beginPath(); ctx.arc(cx, 52 + (i % 3) * 26, 22, 0, 7); ctx.arc(cx + 24, 58 + (i % 3) * 26, 17, 0, 7); ctx.fill(); }
        if (!(S.inv > 0 && frame % 8 < 4)) emoji(hero, 90, S.y + 12, S.duck ? 34 : 44);
        S.obs.forEach(function (o) { emoji(o.bird ? "🦅" : "🌵", o.x, o.bird ? 258 : 318, 40); });
        S.coins.forEach(function (c) { emoji("🪙", c[0], c[1], 28); });
        S.hearts.forEach(function (c) { emoji("❤️", c[0], c[1], 30); });
      } else if (genre === "platformer") {
        bg("#1b3a5c", theme.ground);
        S.plats.forEach(function (p) { ctx.fillStyle = "#8d6e63"; ctx.fillRect(p[0], p[1], p[2], 14); ctx.fillStyle = theme.accent; ctx.fillRect(p[0], p[1], p[2], 4); });
        S.spikes.forEach(function (sp) { emoji("🔺", sp[0], sp[1], 26); });
        S.coins.forEach(function (c, i) { if (!S.got[i]) emoji("🪙", c[0], c[1], 28); });
        emoji("🚪", S.door[0], S.door[1], 42);
        if (S.foe.x > -100) emoji("👾", S.foe.x, S.foe.y - 8, 38);
        if (!(S.inv > 0 && frame % 8 < 4)) emoji(hero, S.x, S.y, 42);
        txt("Level " + level + " / " + PLAT_LEVELS.length, 320, 30, 18, "#c8e6c9");
      } else if (genre === "racing") {
        bg("#2e7d32", "#1b5e20"); ctx.fillStyle = "#37474f"; ctx.fillRect(150, -14, 340, H + 28);
        ctx.fillStyle = "#fff";
        for (var j = 0; j < 8; j++) { ctx.fillRect(262, (j * 60 + frame * 5) % H, 6, 34); ctx.fillRect(382, (j * 60 + frame * 5) % H, 6, 34); }
        S.cars.forEach(function (c) { emoji(c.truck ? "🚚" : "🚙", c.x, c.y, c.truck ? 58 : 48); });
        if (!(S.inv > 0 && frame % 8 < 4)) emoji("🏎️", S.x, 312, 52);
        ctx.fillStyle = "rgba(0,0,0,.45)"; rr(18, 318, 130, 16, 8); ctx.fill();
        ctx.fillStyle = "#ff9800"; rr(20, 320, 126 * S.nitro / 100, 12, 6); ctx.fill();
        txt("NITRO 🔥", 83, 312, 13, "#ffe0b2");
      } else if (genre === "shooter") {
        bg("#0b1026", "#1b3a5c");
        for (var k = 0; k < 40; k++) { ctx.fillStyle = "#fff"; ctx.fillRect((k * 97) % W, (k * 57 + frame) % H, 2, 2); }
        S.foes.forEach(function (fo) { emoji(fo.hp > 1 ? "🛸" : fo.fast ? "🦟" : "👾", fo.x, fo.y, fo.hp > 1 ? 48 : 38); });
        if (S.boss) {
          emoji("👹", S.boss.x, 84, 96);
          ctx.fillStyle = "rgba(0,0,0,.5)"; rr(190, 14, 260, 16, 8); ctx.fill();
          ctx.fillStyle = "#ef5350"; rr(192, 16, 256 * Math.max(0, S.boss.hp) / S.boss.max, 12, 6); ctx.fill();
        }
        ctx.fillStyle = theme.accent; S.shots.forEach(function (s) { ctx.fillRect(s[0] - 3, s[1], 6, 16); });
        emoji("🚀", S.x, 330, 46);
        txt("Wave " + S.wave + (S.rapid > 0 ? " · RAPID" : ""), 320, 30, 17, "#bbdefb");
      } else if (genre === "quiz") {
        bg("#4a2c00", "#ef6c00");
        if (S.q < S.qs.length) {
          txt("Question " + (S.q + 1) + " / " + S.qs.length + (S.streak >= 2 ? " · 🔥 streak " + S.streak : ""), 320, 44, 19, "#ffe0b2");
          ctx.fillStyle = "rgba(0,0,0,.35)"; rr(120, 56, 400, 12, 6); ctx.fill();
          ctx.fillStyle = S.timer < 240 ? "#ef5350" : "#a5d6a7"; rr(122, 58, 396 * S.timer / 900, 8, 4); ctx.fill();
          txt(S.qs[S.q][0], 320, 112, S.qs[S.q][0].length > 42 ? 20 : 24);
          S.qs[S.q][1].forEach(function (o, i) {
            if (S.hidden.indexOf(i) >= 0) return;
            ctx.fillStyle = "rgba(255,255,255,.94)"; rr(120, 138 + i * 46, 400, 38, 10); ctx.fill();
            txt(o, 320, 164 + i * 46, 20, "#4a2c00");
          });
          if (S.fifty) txt("Press 🔥 for 50:50 (" + S.fifty + " left)", 320, 348, 14, "#ffe0b2");
        }
      } else if (genre === "tycoon") {
        bg("#00332b", "#00695c");
        txt("🏙️ City Tycoon · Tier " + S.tier, 320, 50, 28);
        txt("Coins: " + Math.floor(S.coins) + " / " + S.goal, 320, 92, 25, "#ffe082");
        ctx.fillStyle = "rgba(0,0,0,.35)"; rr(170, 104, 300, 14, 7); ctx.fill();
        ctx.fillStyle = "#ffd54f"; rr(172, 106, 296 * Math.min(1, S.coins / S.goal), 10, 5); ctx.fill();
        var pulse = 46 + Math.sin(frame / 9) * 4;
        ctx.fillStyle = "#ffd54f"; ctx.beginPath(); ctx.arc(320, 182, pulse, 0, 7); ctx.fill();
        txt("TAP", 320, 190, 22, "#4a2c00");
        txt("+" + S.per + " per tap · +" + (S.auto * (1 + S.shop)) + "/sec auto · shops " + S.shop, 320, 248, 16, "#c8e6c9");
        [["Buy auto · 50", 60], ["Upgrade tap · 80", 232], ["Open shop · 400", 442]].forEach(function (b) {
          ctx.fillStyle = "rgba(255,255,255,.94)"; rr(b[1], 266, 178, 44, 10); ctx.fill();
          txt(b[0], b[1] + 89, 294, 16, "#00332b");
        });
      } else if (genre === "puzzle") {
        bg("#4a148c", "#7b1fa2");
        for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) {
          var i2 = r * 6 + c, x = 170 + c * 52, y = 28 + r * 52;
          var isHint = S.hint && S.hint.indexOf(i2) >= 0;
          ctx.fillStyle = S.sel === i2 ? "#ffd54f" : isHint ? "rgba(165,214,167,.75)" : "rgba(255,255,255,.16)";
          rr(x - 24, y - 6, 48, 48, 10); ctx.fill();
          emoji(S.icons[S.grid[i2]], x, y + 30, 32);
        }
        txt("Moves: " + S.moves, 78, 70, 18);
        txt("Target: " + S.target, 78, 98, 16, "#e1bee7");
        txt("🔥 Hint", 566, 70, 16, "#ffe082");
      }
      parts.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life / 26); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      floats.forEach(function (fl) { ctx.globalAlpha = Math.min(1, fl.life / 24); txt(fl.t, fl.x, fl.y, 20, fl.col); });
      ctx.globalAlpha = 1;
      txt("Score: " + score, 572, 30, 20);
      if (genre !== "puzzle" && genre !== "tycoon") txt("❤️".repeat(Math.max(0, Math.min(9, lives))), 64, 30, 18);
      if (combo >= 3) txt("🔥 Combo ×" + combo, 320, 332, 18, theme.accent);
      if (countdown > 0 && !over) {
        ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(-14, -14, W + 28, H + 28);
        txt(countdown > 60 ? "3" : countdown > 30 ? "2" : countdown > 8 ? "1" : "GO!", 320, 196, 72);
      }
      if (paused && !over) { ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(-14, -14, W + 28, H + 28); txt("⏸️ Paused", 320, 188, 42); }
      if (over) {
        ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.fillRect(-14, -14, W + 28, H + 28);
        txt(msg, 320, 158, 38); txt("Score: " + score, 320, 204, 26, theme.accent);
        txt("Tap Restart to play again", 320, 244, 17, "#cfd8dc");
      }
      ctx.restore();
    }
    function onKey(down) {
      return function (e) {
        var k = e.key.toLowerCase();
        var map = { arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "up", w: "up", arrowdown: "down", s: "down", " ": "action" };
        if (map[k]) { keys[map[k]] = down; e.preventDefault(); }
        if (down && k === "p") { paused = !paused; hud(); }
      };
    }
    var kd = onKey(true), ku = onKey(false);
    document.addEventListener("keydown", kd); document.addEventListener("keyup", ku);
    reset(); step();
    return {
      press: function (k, down) {
        if (down !== false && k === "action") {
          if (genre === "puzzle" && !over) { findHint(); floatTxt(S.hint ? "Hint shown" : "No move — shuffle soon", 320, 40, "#ffe082"); return; }
          if (genre === "quiz" && S.fifty > 0 && S.q < S.qs.length) {
            S.fifty--;
            var wrong = [0, 1, 2, 3].filter(function (i) { return i !== S.qs[S.q][2]; }).sort(function () { return Math.random() - 0.5; });
            S.hidden = wrong.slice(0, 2); beep(660, 0.12, "triangle"); return;
          }
          if (genre === "tycoon" && !over && countdown <= 0) { tycoonTap(320, 182); return; }
        }
        keys[k] = down !== false;
        if (down === false) keys[k] = false;
      },
      togglePause: function () { paused = !paused; hud(); draw(); },
      restart: function () { reset(); },
      stop: function () {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        document.removeEventListener("keydown", kd); document.removeEventListener("keyup", ku);
        document.removeEventListener("visibilitychange", onVis);
      },
      state: function () { return { score: score, lives: lives, over: over, level: level, combo: combo }; }
    };
  }

  return {
    version: version,
    branleashUrl: "https://marketing-outreach-lac.vercel.app",
    honest: function (live) { return live ? "Connected" : "Coming Soon"; },
    badge: badge, calcBox: calcBox, esc: esc, store: store, load: load, play: play, recordPlay: recordPlay
  };
})();
