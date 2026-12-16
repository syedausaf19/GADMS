// GADMS v7 shared helpers — Branleash on top, GADMS under it.
// One account, one wallet, one language across every Branleash software.
// Honest labels only: a thing is Connected/Live only when it really is.
window.GADMS = (function () {
  "use strict";
  var version = "gadms7";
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

  /* ---------------- Playable mini-game engine (browser, no server) -------
     Genres: runner, platformer, puzzle (match-3), racing, shooter.
     Keyboard: arrows/WASD + Space. Touch/mouse: on-screen buttons call
     controller.press('left'|'right'|'up'|'down'|'action'), puzzle uses taps. */
  function play(canvas, genre, onHud) {
    var ctx = canvas.getContext("2d");
    var W = canvas.width = 640, H = canvas.height = 360;
    var keys = {}, raf = null, running = true, paused = false, over = false;
    var score = 0, lives = 3, frame = 0, msg = "";
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    function hud() { if (onHud) onHud({ score: score, lives: lives, over: over, paused: paused, msg: msg }); }
    function end(m) { over = true; msg = m || "Game Over"; recordPlay(genre, score); hud(); }
    function bg(c1, c2) { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    function txt(t, x, y, s, c) { ctx.fillStyle = c || "#fff"; ctx.font = "bold " + (s || 20) + "px Arial"; ctx.textAlign = "center"; ctx.fillText(t, x, y); }
    function emoji(e, x, y, s) { ctx.font = (s || 34) + "px Arial"; ctx.textAlign = "center"; ctx.fillText(e, x, y); }

    var S = {};
    function reset() {
      score = 0; lives = 3; frame = 0; over = false; paused = false; msg = "";
      if (genre === "runner") S = { y: 300, vy: 0, obs: [], coins: [], speed: 5, t: 0 };
      if (genre === "platformer") S = { x: 40, y: 280, vy: 0, coins: [[150, 240], [280, 180], [420, 240], [540, 150]], got: [0, 0, 0, 0] };
      if (genre === "racing") S = { lane: 1, x: 320, cars: [], t: 0, speed: 5 };
      if (genre === "shooter") S = { x: 320, shots: [], foes: [], t: 0 };
      if (genre === "quiz") S = { q: 0, sel: -1, qs: [
        ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Saturn"], 1],
        ["How many sides does a hexagon have?", ["5", "6", "7", "8"], 1],
        ["What is 15 + 27?", ["32", "42", "52", "41"], 1],
        ["Which ocean is the largest?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
        ["Water is made of hydrogen and…?", ["Carbon", "Oxygen", "Nitrogen", "Helium"], 1],
        ["How many minutes are in 2.5 hours?", ["120", "140", "150", "160"], 2],
        ["Which animal is the fastest on land?", ["Lion", "Horse", "Cheetah", "Gazelle"], 2],
        ["What is the capital of Japan?", ["Seoul", "Tokyo", "Beijing", "Bangkok"], 1],
        ["Which shape has three sides?", ["Square", "Circle", "Triangle", "Pentagon"], 2],
        ["How many colours are in a rainbow?", ["5", "6", "7", "8"], 2]] };
      if (genre === "tycoon") S = { coins: 0, per: 1, auto: 0, t: 0, goal: 500 };
      if (genre === "puzzle") {
        var icons = ["🍎", "🍌", "🍇", "🍓", "🍊"];
        S = { icons: icons, grid: [], sel: null, moves: 20 };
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
      if (!silent) score += n * 10;
      Object.keys(hit).forEach(function (k) { g[k] = Math.floor(Math.random() * 5); });
      return n + clearMatches(silent);
    }
    canvas.onclick = function (ev) {
      if (over || paused) return;
      var rect0 = canvas.getBoundingClientRect();
      var mx = (ev.clientX - rect0.left) / rect0.width * W;
      var my = (ev.clientY - rect0.top) / rect0.height * H;
      if (genre === "quiz") {
        if (S.q >= S.qs.length) return;
        var idx = Math.floor((my - 150) / 46);
        if (idx < 0 || idx > 3 || mx < 120 || mx > 520) return;
        if (idx === S.qs[S.q][2]) score += 100; else { lives--; if (lives <= 0) { end("Game Over"); return; } }
        S.q++;
        if (S.q >= S.qs.length) end(score >= 700 ? "🏆 You Win!" : "Quiz complete");
        hud(); return;
      }
      if (genre === "tycoon") {
        if (my > 250 && mx < 300 && S.coins >= 50) { S.coins -= 50; S.auto++; }
        else if (my > 250 && mx >= 340 && S.coins >= 80) { S.coins -= 80; S.per++; }
        else S.coins += S.per;
        score = Math.floor(S.coins);
        if (S.coins >= S.goal) end("🏆 You Win!");
        hud(); return;
      }
      if (genre !== "puzzle") return;
      var rect = canvas.getBoundingClientRect();
      var c = Math.floor((ev.clientX - rect.left) / rect.width * 6);
      var r = Math.floor((ev.clientY - rect.top) / rect.height * 6);
      if (c < 0 || c > 5 || r < 0 || r > 5) return;
      var i = r * 6 + c;
      if (S.sel == null) { S.sel = i; return; }
      var a = S.sel; S.sel = null;
      if (Math.abs(a - i) !== 1 && Math.abs(a - i) !== 6) return;
      var tmp = S.grid[a]; S.grid[a] = S.grid[i]; S.grid[i] = tmp;
      if (!clearMatches(false)) { tmp = S.grid[a]; S.grid[a] = S.grid[i]; S.grid[i] = tmp; }
      else { S.moves--; if (S.moves <= 0) end("Game Over"); }
      hud();
    };
    function step() {
      if (!running) return;
      raf = requestAnimationFrame(step);
      if (paused || over) { draw(); return; }
      frame++;
      if (genre === "runner") {
        S.vy += 0.7; S.y += S.vy;
        if (S.y >= 300) { S.y = 300; S.vy = 0; }
        if ((keys.up || keys.action) && S.y >= 300) S.vy = -13;
        if (++S.t % 70 === 0) S.obs.push(660);
        if (S.t % 45 === 0) S.coins.push([660, rnd(190, 280)]);
        S.obs = S.obs.map(function (x) { return x - S.speed; }).filter(function (x) { return x > -40; });
        S.coins = S.coins.map(function (c) { return [c[0] - S.speed, c[1]]; }).filter(function (c) { return c[0] > -40; });
        S.obs.forEach(function (x) { if (Math.abs(x - 90) < 26 && S.y > 262) { lives--; S.obs = S.obs.filter(function (o) { return o !== x; }); if (lives <= 0) end(); } });
        S.coins = S.coins.filter(function (c) { if (Math.abs(c[0] - 90) < 30 && Math.abs(c[1] - S.y) < 44) { score += 10; return false; } return true; });
        score += frame % 30 === 0 ? 1 : 0; S.speed = 5 + Math.min(4, frame / 900);
      } else if (genre === "platformer") {
        if (keys.left) S.x -= 4; if (keys.right) S.x += 4;
        S.x = Math.max(20, Math.min(620, S.x));
        var plats = [[0, 320, 640], [110, 262, 120], [240, 202, 120], [380, 262, 120], [500, 172, 120]];
        S.vy += 0.6; S.y += S.vy;
        plats.forEach(function (p) { if (S.x > p[0] && S.x < p[0] + p[2] && S.y >= p[1] - 6 && S.y <= p[1] + 14 && S.vy >= 0) { S.y = p[1] - 6; S.vy = 0; } });
        if ((keys.up || keys.action) && S.vy === 0) S.vy = -12;
        if (S.y > 340) { S.y = 300; S.vy = 0; }
        S.coins.forEach(function (c, i) { if (!S.got[i] && Math.abs(c[0] - S.x) < 30 && Math.abs(c[1] - S.y) < 40) { S.got[i] = 1; score += 25; } });
        if (S.x > 590 && S.y < 200) { score += 100; end("🏆 You Win!"); }
      } else if (genre === "racing") {
        if (keys.left) S.x -= 6; if (keys.right) S.x += 6;
        S.x = Math.max(190, Math.min(450, S.x));
        if (++S.t % 55 === 0) S.cars.push([200 + Math.floor(Math.random() * 3) * 120, -40]);
        S.cars = S.cars.map(function (c) { return [c[0], c[1] + S.speed]; }).filter(function (c) { return c[1] < 400; });
        S.cars.forEach(function (c) { if (Math.abs(c[0] - S.x) < 44 && Math.abs(c[1] - 300) < 54) { lives--; S.cars = S.cars.filter(function (o) { return o !== c; }); if (lives <= 0) end(); } });
        score += frame % 20 === 0 ? 1 : 0; S.speed = 5 + Math.min(5, frame / 800);
      } else if (genre === "shooter") {
        if (keys.left) S.x -= 6; if (keys.right) S.x += 6;
        S.x = Math.max(30, Math.min(610, S.x));
        if ((keys.action || keys.up) && frame % 12 === 0) S.shots.push([S.x, 300]);
        if (++S.t % 50 === 0) S.foes.push([rnd(40, 600), -30]);
        S.shots = S.shots.map(function (s) { return [s[0], s[1] - 9]; }).filter(function (s) { return s[1] > -20; });
        S.foes = S.foes.map(function (f) { return [f[0], f[1] + 2.6]; }).filter(function (f) {
          if (f[1] > 340) { lives--; if (lives <= 0) end(); return false; } return true;
        });
        S.shots = S.shots.filter(function (s) {
          var hit = false;
          S.foes = S.foes.filter(function (f) { if (!hit && Math.abs(f[0] - s[0]) < 30 && Math.abs(f[1] - s[1]) < 30) { hit = true; score += 20; return false; } return true; });
          return !hit;
        });
      } else if (genre === "tycoon") {
        if ((keys.action || keys.up) && frame % 12 === 0) S.coins += S.per;
        if (++S.t % 60 === 0) S.coins += S.auto;
        score = Math.floor(S.coins);
        if (S.coins >= S.goal) end("🏆 You Win!");
      }
      if (frame % 10 === 0) hud();
      draw();
    }
    function draw() {
      if (genre === "runner") {
        bg("#87ceeb", "#e8f6ef"); ctx.fillStyle = "#0a7d4f"; ctx.fillRect(0, 322, W, 38);
        emoji("🏃", 90, S.y + 12, 44);
        S.obs.forEach(function (x) { emoji("🌵", x, 318, 40); });
        S.coins.forEach(function (c) { emoji("🪙", c[0], c[1], 28); });
      } else if (genre === "platformer") {
        bg("#1b3a5c", "#0a7d4f");
        [[0, 320, 640], [110, 262, 120], [240, 202, 120], [380, 262, 120], [500, 172, 120]].forEach(function (p) { ctx.fillStyle = "#8d6e63"; ctx.fillRect(p[0], p[1], p[2], 14); });
        S.coins.forEach(function (c, i) { if (!S.got[i]) emoji("🪙", c[0], c[1], 28); });
        emoji("🚪", 600, 168, 42); emoji("🦸", S.x, S.y, 42);
      } else if (genre === "racing") {
        bg("#2e7d32", "#1b5e20"); ctx.fillStyle = "#37474f"; ctx.fillRect(150, 0, 340, H);
        ctx.fillStyle = "#fff";
        for (var i = 0; i < 8; i++) { ctx.fillRect(262, (i * 60 + frame * 4) % H, 6, 34); ctx.fillRect(382, (i * 60 + frame * 4) % H, 6, 34); }
        S.cars.forEach(function (c) { emoji("🚙", c[0], c[1], 48); });
        emoji("🏎️", S.x, 312, 52);
      } else if (genre === "shooter") {
        bg("#0b1026", "#1b3a5c");
        for (var j = 0; j < 40; j++) { ctx.fillStyle = "#fff"; ctx.fillRect((j * 97) % W, (j * 57 + frame) % H, 2, 2); }
        S.foes.forEach(function (f) { emoji("👾", f[0], f[1], 40); });
        ctx.fillStyle = "#ffd54f"; S.shots.forEach(function (s) { ctx.fillRect(s[0] - 3, s[1], 6, 16); });
        emoji("🚀", S.x, 330, 46);
      } else if (genre === "quiz") {
        bg("#4a2c00", "#ef6c00");
        if (S.q < S.qs.length) {
          txt("Question " + (S.q + 1) + " / " + S.qs.length, 320, 52, 20, "#ffe0b2");
          txt(S.qs[S.q][0], 320, 104, 24);
          S.qs[S.q][1].forEach(function (o, i) {
            ctx.fillStyle = "rgba(255,255,255,.92)";
            ctx.beginPath(); ctx.roundRect(120, 138 + i * 46, 400, 38, 10); ctx.fill();
            txt(o, 320, 164 + i * 46, 20, "#4a2c00");
          });
        }
      } else if (genre === "tycoon") {
        bg("#00332b", "#00695c");
        txt("🏙️ City Tycoon", 320, 56, 30);
        txt("Coins: " + Math.floor(S.coins) + " / " + S.goal, 320, 104, 26, "#ffe082");
        ctx.fillStyle = "#ffd54f"; ctx.beginPath(); ctx.arc(320, 180, 46, 0, 7); ctx.fill();
        txt("TAP", 320, 188, 22, "#4a2c00");
        txt("+" + S.per + " per tap · +" + S.auto + "/sec auto", 320, 248, 17, "#c8e6c9");
        ctx.fillStyle = "rgba(255,255,255,.92)";
        ctx.beginPath(); ctx.roundRect(60, 268, 230, 44, 10); ctx.fill();
        ctx.beginPath(); ctx.roundRect(350, 268, 230, 44, 10); ctx.fill();
        txt("Buy auto · 50", 175, 296, 18, "#00332b");
        txt("Upgrade tap · 80", 465, 296, 18, "#00332b");
      } else if (genre === "puzzle") {
        bg("#4a148c", "#7b1fa2");
        for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) {
          var i2 = r * 6 + c, x = 170 + c * 52, y = 28 + r * 52;
          ctx.fillStyle = S.sel === i2 ? "#ffd54f" : "rgba(255,255,255,.16)";
          ctx.beginPath(); ctx.roundRect(x - 24, y - 6, 48, 48, 10); ctx.fill();
          emoji(S.icons[S.grid[i2]], x, y + 30, 32);
        }
        txt("Moves: " + S.moves, 80, 60, 18);
      }
      txt("Score: " + score, 580, 30, 20);
      if (genre !== "puzzle") txt("❤️".repeat(Math.max(0, lives)), 60, 30, 20);
      if (paused) txt("Pause", 320, 180, 40);
      if (over) { ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(0, 0, W, H); txt(msg, 320, 165, 42); txt("Score: " + score, 320, 210, 26); }
    }
    function onKey(down) {
      return function (e) {
        var k = e.key.toLowerCase();
        var map = { arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "up", w: "up", arrowdown: "down", s: "down", " ": "action" };
        if (map[k]) { keys[map[k]] = down; e.preventDefault(); }
      };
    }
    var kd = onKey(true), ku = onKey(false);
    document.addEventListener("keydown", kd); document.addEventListener("keyup", ku);
    reset(); step();
    return {
      press: function (k, down) { keys[k] = down !== false; if (down === false) keys[k] = false; },
      togglePause: function () { paused = !paused; hud(); draw(); },
      restart: function () { reset(); },
      stop: function () { running = false; if (raf) cancelAnimationFrame(raf); document.removeEventListener("keydown", kd); document.removeEventListener("keyup", ku); },
      state: function () { return { score: score, lives: lives, over: over }; }
    };
  }

  return {
    version: version,
    branleashUrl: "https://marketing-outreach-lac.vercel.app",
    honest: function (live) { return live ? "Connected" : "Coming Soon"; },
    badge: badge, calcBox: calcBox, esc: esc, store: store, load: load, play: play, recordPlay: recordPlay
  };
})();
