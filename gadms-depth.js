// GADMS Depth Studio — browser-real depth tools for every service.
// Everything here runs on this device: tweak, validate, calculate, generate
// and download. Nothing spends, sends or publishes. Android/iOS packaged
// builds, store publishing, cloud save and live ads/IAP stay Coming Soon.
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function el(id) { return document.getElementById(id); }
  function num(id, d) { var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isNaN(v) ? (d || 0) : v; }
  function val(id) { var e = el(id); return e ? e.value : ""; }
  function money(n) { return "$" + (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function download(name, content, type) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function slug(s) { return String(s || "my-game").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-game"; }
  function panel(title, badge, sub, inner) {
    var main = document.querySelector(".main") || document.querySelector(".wrap");
    if (!main) return null;
    var d = document.createElement("section");
    d.className = "panel depth-panel";
    d.innerHTML = "<h3>" + esc(title) + (badge ? ' <span class="badge ' + (badge === "Coming Soon" ? "soon" : "live") + '">' + esc(badge) + "</span>" : "") + "</h3>" +
      (sub ? '<p class="sub">' + esc(sub) + "</p>" : "") + inner;
    var slot = el("calcSlot");
    if (slot && slot.parentNode === main) main.insertBefore(d, slot); else main.appendChild(d);
    return d;
  }
  function field(label, inner) { return '<div style="flex:1;min-width:160px"><label>' + esc(label) + "</label>" + inner + "</div>"; }
  function inp(id, type, v, extra) { return '<input id="' + id + '" type="' + type + '" value="' + esc(v) + '" ' + (extra || "") + ">"; }
  function kpis(rows) {
    return '<div class="grid" style="margin:12px 0">' + rows.map(function (r) {
      return '<div class="card"><b style="font-size:21px;color:var(--brand,#0a7d4f)">' + esc(r[1]) + "</b><br><span>" + esc(r[0]) + "</span>" +
        (r[2] ? "<br><small>" + esc(r[2]) + "</small>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function checksHtml(list) {
    return "<table>" + list.map(function (c) {
      return "<tr><td>" + (c[1] ? "✅" : "⬜") + "</td><td>" + esc(c[0]) + "</td></tr>";
    }).join("") + "</table>";
  }

  /* ================= PLAY: tweak panel + leaderboard ================= */
  function playDepth() {
    var saved = load("gadms_tweak", {});
    window.GADMS_TWEAK = saved;
    var p = panel("Tweak Panel — make it yours", "Live",
      "The template builds it, you change it here — speed, lives, hero, theme, sound. Applying restarts the game; nothing breaks.",
      '<div class="row" style="align-items:flex-start">' +
      field("Difficulty (speed)", '<input id="twDiff" type="range" min="60" max="180" value="' + Math.round((saved.difficulty || 1) * 100) + '"><b id="twDiffV">' + Math.round((saved.difficulty || 1) * 100) + "%</b>") +
      field("Lives", '<select id="twLives">' + [1, 2, 3, 4, 5].map(function (n) { return "<option" + ((saved.lives || 3) === n ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select>") +
      field("Hero", '<select id="twHero">' + ["🏃", "🦸", "🐰", "🚀", "🏎️", "🍄", "🦊", "🐼"].map(function (h) { return "<option" + (saved.hero === h ? " selected" : "") + ">" + h + "</option>"; }).join("") + "</select>") +
      field("Theme", '<select id="twTheme">' + [["sky", "Sky"], ["neon", "Neon"], ["sunset", "Sunset"], ["forest", "Forest"]].map(function (t) { return '<option value="' + t[0] + '"' + (saved.theme === t[0] ? " selected" : "") + ">" + t[1] + "</option>"; }).join("") + "</select>") +
      field("Coin value", '<select id="twCoin">' + [5, 10, 25, 50].map(function (n) { return "<option" + ((saved.coinValue || 10) === n ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select>") +
      field("Sound", '<select id="twSound"><option value="on"' + (saved.sound !== false ? " selected" : "") + '>On</option><option value="off"' + (saved.sound === false ? " selected" : "") + ">Off</option></select>") +
      '</div><div class="row"><button type="button" class="btn" id="twApply">Apply and restart</button>' +
      '<button type="button" class="btn ghost" id="twReset">Reset to standard</button>' +
      '<span class="badge live">Saved on this device</span></div><p class="msg" id="twMsg"></p>');
    if (!p) return;
    el("twDiff").addEventListener("input", function () { el("twDiffV").textContent = this.value + "%"; });
    function apply(t) {
      window.GADMS_TWEAK = t; store("gadms_tweak", t);
      if (typeof window.__gadmsRestart === "function") window.__gadmsRestart();
      el("twMsg").textContent = "Tweak applied — game restarted with your settings.";
    }
    el("twApply").addEventListener("click", function () {
      apply({ difficulty: num("twDiff", 100) / 100, lives: num("twLives", 3), hero: val("twHero"),
              theme: val("twTheme"), coinValue: num("twCoin", 10), sound: val("twSound") === "on" });
    });
    el("twReset").addEventListener("click", function () { apply({}); });

    var stats = load("gadms_play_stats", {});
    var rows = Object.keys(stats).map(function (g) { return [g, stats[g]]; })
      .sort(function (a, b) { return b[1].best - a[1].best; });
    var totalPlays = rows.reduce(function (a, r) { return a + (r[1].plays || 0); }, 0);
    var lb = panel("Leaderboard & Share Score", "Live",
      "Best scores on this device. Online leaderboards and cloud save are Coming Soon — download a backup from Ship Studio to keep this record safe.",
      kpis([["Total plays", totalPlays], ["Genres played", rows.length],
            ["Top score", rows.length ? rows[0][1].best : 0, rows.length ? rows[0][0] : "play a template first"]]) +
      (rows.length ? "<table><tr><th>Genre</th><th>Plays</th><th>Best</th><th>Average</th></tr>" + rows.map(function (r) {
        return "<tr><td>" + esc(r[0]) + "</td><td>" + r[1].plays + "</td><td><b>" + r[1].best + "</b></td><td>" +
          (r[1].plays ? Math.round(r[1].total / r[1].plays) : 0) + "</td></tr>";
      }).join("") + "</table>" : "<p>No scores yet — play a template above first.</p>") +
      '<div class="row" style="margin-top:12px">' + field("Your name", inp("lbName", "text", load("gadms_player_name", ""))) +
      '</div><div class="row"><button type="button" class="btn" id="lbShare">Copy share text</button>' +
      '<a class="btn ghost" id="lbWa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=">Share on WhatsApp</a></div>' +
      '<p class="msg" id="lbMsg"></p>');
    if (!lb) return;
    function shareText() {
      var name = val("lbName") || "I";
      store("gadms_player_name", val("lbName"));
      return "🎮 " + name + " scored " + (rows.length ? rows[0][1].best : 0) + " in " +
        (rows.length ? rows[0][0] : "a game") + " on GADMS by Branleash! Beat my best score 🏆";
    }
    el("lbShare").addEventListener("click", function () {
      var t = shareText();
      if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function(){});
      el("lbMsg").textContent = "Share text ready: " + t;
    });
    el("lbWa").addEventListener("click", function () { this.href = "https://wa.me/?text=" + encodeURIComponent(shareText()); });
  }

  /* ================= BUILDER: library + validator + playable export ================= */
  function builderDepth() {
    var COLS = 12, ROWS = 5;
    function current() { return load("gadms_level", []); }
    function levels() { return load("gadms_levels", []); }
    var p = panel("Level Library, Validator & Playable Export", "Live",
      "Save many levels, validate that a level can actually be won before you ship it, and export the whole level as one playable HTML5 file.",
      '<div class="row" style="align-items:flex-start">' + field("Level name", inp("lvName", "text", "Level 1")) + "</div>" +
      '<div class="row"><button type="button" class="btn" id="lvSave">Save current level to library</button>' +
      '<button type="button" class="btn ghost" id="lvCheck">Validate level</button>' +
      '<button type="button" class="btn ghost" id="lvPlayable">Download playable level (HTML5)</button>' +
      '<button type="button" class="btn ghost" id="lvPack">Download level pack (JSON)</button></div>' +
      '<div id="lvList"></div><div id="lvOut"></div><p class="msg" id="lvMsg"></p>');
    if (!p) return;
    function drawList() {
      var lv = levels();
      el("lvList").innerHTML = lv.length ? "<table><tr><th>Level</th><th>Coins</th><th>Enemies</th><th></th></tr>" +
        lv.map(function (l, i) {
          return "<tr><td><b>" + esc(l.name) + "</b></td><td>" + l.cells.filter(function (c) { return c === "🪙"; }).length +
            "</td><td>" + l.cells.filter(function (c) { return c === "👾"; }).length +
            '</td><td><button type="button" class="btn ghost" data-lv-load="' + i + '">Load</button> ' +
            '<button type="button" class="btn ghost" data-lv-dup="' + i + '">Duplicate</button> ' +
            '<button type="button" class="btn ghost" data-lv-del="' + i + '">Delete</button></td></tr>';
        }).join("") + "</table>" : "<p>Library empty — paint a level above, then save it here.</p>";
      el("lvList").querySelectorAll("[data-lv-load]").forEach(function (b) {
        b.addEventListener("click", function () {
          var l = levels()[+b.getAttribute("data-lv-load")];
          store("gadms_level", l.cells);
          el("lvMsg").textContent = "Loaded " + l.name + " — refreshing so it shows on the board.";
          setTimeout(function () { location.reload(); }, 600);
        });
      });
      el("lvList").querySelectorAll("[data-lv-dup]").forEach(function (b) {
        b.addEventListener("click", function () {
          var lv2 = levels(), l = lv2[+b.getAttribute("data-lv-dup")];
          lv2.push({ name: l.name + " copy", cells: l.cells.slice() }); store("gadms_levels", lv2); drawList();
        });
      });
      el("lvList").querySelectorAll("[data-lv-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          var lv2 = levels(); lv2.splice(+b.getAttribute("data-lv-del"), 1); store("gadms_levels", lv2); drawList();
        });
      });
    }
    function validate(cells) {
      var hero = cells.indexOf("🦸"), door = cells.indexOf("🚪");
      var coins = cells.filter(function (c) { return c === "🪙"; }).length;
      var foes = cells.filter(function (c) { return c === "👾"; }).length;
      var walls = cells.filter(function (c) { return c === "🧱"; }).length;
      var reachable = false, reachCoins = 0;
      if (hero >= 0) {
        var seen = {}, q = [hero]; seen[hero] = 1;
        while (q.length) {
          var i = q.pop(), r = Math.floor(i / COLS), c = i % COLS;
          [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (n) {
            if (n[0] < 0 || n[0] >= ROWS || n[1] < 0 || n[1] >= COLS) return;
            var j = n[0] * COLS + n[1];
            if (seen[j] || cells[j] === "🧱") return;
            seen[j] = 1; q.push(j);
          });
        }
        reachable = door >= 0 && !!seen[door];
        reachCoins = cells.filter(function (c, i) { return c === "🪙" && seen[i]; }).length;
      }
      var diffScore = Math.min(100, foes * 18 + walls * 2 + (coins ? 10 : 0));
      var checks = [
        ["Hero placed", hero >= 0],
        ["Exactly one hero", cells.filter(function (c) { return c === "🦸"; }).length === 1],
        ["Door (goal) placed", door >= 0],
        ["Door reachable from hero (not walled in)", reachable],
        ["At least 3 coins to collect", coins >= 3],
        ["All coins reachable", coins > 0 && reachCoins === coins],
        ["At least 1 enemy for challenge", foes >= 1],
        ["Not overcrowded (walls under 40% of board)", walls < COLS * ROWS * 0.4]
      ];
      var score = Math.round(checks.filter(function (c) { return c[1]; }).length / checks.length * 100);
      return { checks: checks, score: score, coins: coins, foes: foes, walls: walls,
               difficulty: diffScore < 30 ? "Easy" : diffScore < 60 ? "Medium" : "Hard", winnable: hero >= 0 && reachable };
    }
    el("lvSave").addEventListener("click", function () {
      var cells = current();
      if (!cells.length) { el("lvMsg").textContent = "Paint a level on the board first, then save it here (also press the board Save)."; return; }
      var lv = levels();
      lv.push({ name: val("lvName") || "Level " + (lv.length + 1), cells: cells.slice() });
      store("gadms_levels", lv); drawList();
      el("lvMsg").textContent = "Level saved to library (" + lv.length + " levels).";
    });
    el("lvCheck").addEventListener("click", function () {
      var v = validate(current());
      el("lvOut").innerHTML = kpis([["Quality score", v.score + "%"], ["Winnable", v.winnable ? "Yes" : "No"],
        ["Difficulty", v.difficulty], ["Coins / Enemies / Walls", v.coins + " / " + v.foes + " / " + v.walls]]) +
        checksHtml(v.checks) +
        (v.winnable ? "<p>✅ This level can be won. Playtest it, then export the playable file.</p>"
                    : "<p>⚠️ This level cannot be won yet — fix the unticked checks above.</p>");
    });
    el("lvPlayable").addEventListener("click", function () {
      var cells = current(), v = validate(cells);
      if (!v.winnable) { el("lvMsg").textContent = "Pass the validator first — hero and door are required and the door must be reachable."; return; }
      download(slug(val("lvName")) + "-playable.html", playableLevel(val("lvName") || "My Level", cells), "text/html");
      el("lvMsg").textContent = "Playable level downloaded — opens in any browser and works offline.";
    });
    el("lvPack").addEventListener("click", function () {
      download("gadms-level-pack.json", JSON.stringify({ app: "GADMS", levels: levels() }, null, 2), "application/json");
    });
    drawList();
  }
  function playableLevel(name, cells) {
    var engine = [
      "var COLS=12,ROWS=5,cells=" + JSON.stringify(cells) + ",hero=cells.indexOf('🦸'),score=0,lives=3,over=false;",
      "var board=document.getElementById('b'),hud=document.getElementById('hud');",
      "function draw(){board.innerHTML=cells.map(function(c,i){return '<div class=cell>'+(i===hero?'🦸':c==='🦸'?'':c)+'</div>';}).join('');hud.textContent='Score '+score+' · Lives '+lives+(over?' · '+(lives>0?'🏆 You Win!':'Game Over'):'');}",
      "function move(dr,dc){if(over)return;var r=Math.floor(hero/COLS)+dr,c=hero%COLS+dc;if(r<0||r>=ROWS||c<0||c>=COLS)return;var j=r*COLS+c,t=cells[j];if(t==='🧱')return;hero=j;if(t==='🪙'){score+=25;cells[j]='';}if(t==='❤️'){lives++;cells[j]='';}if(t==='👾'){lives--;cells[j]='';if(lives<=0)over=true;}if(t==='🚪'){score+=100;over=true;}draw();}",
      "addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='arrowup'||k==='w')move(-1,0);if(k==='arrowdown'||k==='s')move(1,0);if(k==='arrowleft'||k==='a')move(0,-1);if(k==='arrowright'||k==='d')move(0,1);});",
      "draw();"
    ].join("\n");
    return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
      "<title>" + esc(name) + "</title><style>body{font-family:Arial,sans-serif;text-align:center;background:#0b2a4a;color:#fff;margin:0;padding:16px}" +
      "#b{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;max-width:640px;margin:14px auto}.cell{aspect-ratio:1;background:#e8f6ef;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:22px}" +
      "button{background:#0a7d4f;color:#fff;border:0;border-radius:10px;padding:13px 18px;font-size:18px;margin:3px;cursor:pointer}</style></head><body>" +
      "<h1>🧱 " + esc(name) + "</h1><p id=\"hud\"></p><div id=\"b\"></div>" +
      "<div><button onclick=\"move(-1,0)\">⬆️</button></div><div><button onclick=\"move(0,-1)\">⬅️</button>" +
      "<button onclick=\"move(1,0)\">⬇️</button><button onclick=\"move(0,1)\">➡️</button>" +
      "<button onclick=\"location.reload()\">↻ Restart</button></div>" +
      "<p>Collect coins, avoid enemies, reach the door · Made with GADMS by Branleash</p>" +
      "<script>" + engine + "<\/script></body></html>";
  }

  /* ================= CHARACTERS: compare + team builder ================= */
  function charactersDepth() {
    var p = panel("Compare & Team Builder", "Live",
      "Put two roster characters head to head, build a team of 5 and check team rating + chemistry. Team card PNG included.",
      '<div id="cmpOut"></div><div class="row"><button type="button" class="btn" id="teamMake">Build best team (top 5)</button>' +
      '<button type="button" class="btn ghost" id="teamCard">Download team card PNG</button></div>' +
      '<div id="teamOut"></div><p class="msg" id="cmpMsg"></p>');
    if (!p) return;
    function roster() { return load("gadms_roster", []); }
    function drawCompare() {
      var r = roster();
      if (r.length < 2) { el("cmpOut").innerHTML = "<p>Save at least 2 characters in your roster — then compare appears here.</p>"; return; }
      var opts = r.map(function (c, i) { return '<option value="' + i + '">' + esc(c.n || "Character") + " (" + (c.ov || 50) + ")</option>"; }).join("");
      el("cmpOut").innerHTML = '<div class="row" style="align-items:flex-start">' +
        field("Character A", '<select id="cmpA">' + opts + "</select>") +
        field("Character B", '<select id="cmpB">' + opts + "</select>") + '</div><div id="cmpRes"></div>';
      el("cmpB").selectedIndex = 1;
      function show() {
        var a = r[+val("cmpA")], b = r[+val("cmpB")];
        var winner = (a.ov || 0) === (b.ov || 0) ? "Draw!" : ((a.ov || 0) > (b.ov || 0) ? a.n : b.n) + " leads";
        el("cmpRes").innerHTML = "<table><tr><th></th><th>" + esc(a.n) + "</th><th>" + esc(b.n) + "</th></tr>" +
          "<tr><td>Overall</td><td><b>" + (a.ov || 50) + "</b></td><td><b>" + (b.ov || 50) + "</b></td></tr>" +
          "<tr><td>Role</td><td>" + esc(a.r || "Hero") + "</td><td>" + esc(b.r || "Hero") + "</td></tr>" +
          "<tr><td>Type</td><td>" + esc(a.style || "football") + "</td><td>" + esc(b.style || "football") + "</td></tr></table>" +
          "<p><b>" + esc(winner) + "</b></p>";
      }
      el("cmpA").addEventListener("change", show);
      el("cmpB").addEventListener("change", show);
      show();
    }
    function bestTeam() {
      var r = roster().slice().sort(function (a, b) { return (b.ov || 0) - (a.ov || 0); }).slice(0, 5);
      if (!r.length) return null;
      var rating = Math.round(r.reduce(function (a, c) { return a + (c.ov || 50); }, 0) / r.length);
      var roles = {};
      r.forEach(function (c) { roles[c.r || "Hero"] = 1; });
      var chem = Math.min(100, 55 + Object.keys(roles).length * 12 + (r.length === 5 ? 9 : 0));
      return { team: r, rating: rating, chem: chem };
    }
    el("teamMake").addEventListener("click", function () {
      var t = bestTeam();
      if (!t) { el("cmpMsg").textContent = "Save characters in your roster first."; return; }
      el("teamOut").innerHTML = kpis([["Team rating", t.rating], ["Chemistry", t.chem + "%"],
        ["Players", t.team.length + " / 5"]]) +
        "<table><tr><th>#</th><th>Name</th><th>Role</th><th>Overall</th></tr>" +
        t.team.map(function (c, i) { return "<tr><td>" + (i + 1) + "</td><td><b>" + esc(c.n) + "</b></td><td>" + esc(c.r || "Hero") + "</td><td>" + (c.ov || 50) + "</td></tr>"; }).join("") + "</table>" +
        (t.chem < 80 ? "<p>Mix different roles (Hero, Helper, Boss) to raise chemistry.</p>" : "<p>✅ Strong chemistry — a good mix of roles.</p>");
    });
    el("teamCard").addEventListener("click", function () {
      var t = bestTeam();
      if (!t) { el("cmpMsg").textContent = "Save characters in your roster first."; return; }
      var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1080;
      var x = cv.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 1080);
      g.addColorStop(0, "#0b2a4a"); g.addColorStop(1, "#0a7d4f");
      x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
      x.fillStyle = "#fff"; x.textAlign = "center";
      x.font = "bold 72px Arial"; x.fillText("⭐ My Team", 540, 130);
      x.font = "bold 44px Arial"; x.fillText("Rating " + t.rating + " · Chemistry " + t.chem + "%", 540, 200);
      t.team.forEach(function (c, i) {
        x.font = "bold 52px Arial"; x.textAlign = "left";
        x.fillText((i + 1) + ". " + (c.n || "Character"), 140, 330 + i * 130);
        x.textAlign = "right"; x.fillText(String(c.ov || 50), 940, 330 + i * 130);
      });
      x.textAlign = "center"; x.font = "36px Arial"; x.fillText("Made with GADMS by Branleash", 540, 1020);
      cv.toBlob(function (b) { download("gadms-team-card.png", b); });
    });
    drawCompare();
  }

  /* ================= GRAPHICS: store screenshot set + icon masks ================= */
  function graphicsDepth() {
    var p = panel("Store Screenshot Set & App Icon", "Live",
      "Three captioned store screenshots (1080×1920) from your scene canvas, plus app icons in every shape (512 + 1024) — ready for your store kit.",
      '<div class="row" style="align-items:flex-start">' +
      field("Screenshot 1 caption", inp("ssCap1", "text", "Play free, anywhere")) +
      field("Screenshot 2 caption", inp("ssCap2", "text", "Beat your best score")) +
      field("Screenshot 3 caption", inp("ssCap3", "text", "New levels every week")) + "</div>" +
      '<div class="row"><button type="button" class="btn" id="ssMake">Download 3 store screenshots</button></div>' +
      '<div class="row" style="align-items:flex-start">' +
      field("Icon symbol (emoji or letter)", inp("icSym", "text", "🎮")) +
      field("Icon background", '<input id="icBg" type="color" value="#0a7d4f">') +
      field("Icon shape", '<select id="icShape"><option value="squircle">Squircle (iOS style)</option><option value="circle">Circle</option><option value="rounded">Rounded square</option><option value="square">Square (store master)</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="icMake">Download icon 512 + 1024</button>' +
      '<span class="badge live">Free</span></div><p class="msg" id="gfxMsg"></p>');
    if (!p) return;
    el("ssMake").addEventListener("click", function () {
      var src = el("gfxCanvas");
      if (!src) { el("gfxMsg").textContent = "Scene canvas not found — make a scene first."; return; }
      [val("ssCap1"), val("ssCap2"), val("ssCap3")].forEach(function (cap, i) {
        var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920;
        var x = cv.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 1920);
        g.addColorStop(0, "#0b2a4a"); g.addColorStop(1, "#0a7d4f");
        x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
        x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "bold 84px Arial";
        var words = String(cap || "").split(" "), line = "", lines = [];
        words.forEach(function (w) { if ((line + " " + w).length > 18) { lines.push(line); line = w; } else line = line ? line + " " + w : w; });
        if (line) lines.push(line);
        lines.slice(0, 3).forEach(function (l, j) { x.fillText(l, 540, 200 + j * 100); });
        var sy = 520, sh = 1080 * src.height / src.width;
        x.drawImage(src, 40, sy, 1000, Math.min(sh, 1100));
        x.font = "44px Arial"; x.fillText("Made with GADMS by Branleash", 540, 1820);
        cv.toBlob(function (b) { download("store-screenshot-" + (i + 1) + ".png", b); });
      });
      el("gfxMsg").textContent = "Downloading 3 store screenshots (1080×1920).";
    });
    el("icMake").addEventListener("click", function () {
      [512, 1024].forEach(function (size) {
        var cv = document.createElement("canvas"); cv.width = cv.height = size;
        var x = cv.getContext("2d"), shape = val("icShape");
        x.fillStyle = val("icBg") || "#0a7d4f";
        x.beginPath();
        if (shape === "circle") x.arc(size / 2, size / 2, size / 2, 0, 7);
        else if (shape === "square") x.rect(0, 0, size, size);
        else if (x.roundRect) x.roundRect(0, 0, size, size, size * (shape === "squircle" ? 0.28 : 0.18));
        else x.rect(0, 0, size, size);
        x.fill();
        x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
        x.font = "bold " + Math.round(size * 0.52) + "px Arial";
        x.fillText((val("icSym") || "🎮").slice(0, 2), size / 2, size / 2 + size * 0.03);
        cv.toBlob(function (b) { download("app-icon-" + size + ".png", b); });
      });
      el("gfxMsg").textContent = "Downloading app icon 512 and 1024.";
    });
  }

  /* ================= PUBLISHING: ASO studio + submission pack ================= */
  function publishingDepth() {
    var p = panel("ASO Studio & Submission Pack", "Live",
      "Keyword analysis, three listing variants, Data Safety / App Privacy answers, age-rating questionnaire and a full submission pack download. Actual store submission stays Coming Soon until your store accounts are connected.",
      '<div class="row" style="align-items:flex-start">' +
      field("Game / app name (title, max 30)", inp("asoName", "text", "My Runner", 'maxlength="40"')) +
      field("Main keyword", inp("asoKw", "text", "runner game")) +
      field("Genre", inp("asoGenre", "text", "runner")) +
      field("Support email", inp("asoEmail", "email", "support@example.com")) + "</div>" +
      '<div class="row" style="align-items:flex-start">' +
      field("Short description (max 80)", inp("asoShort", "text", "Run, jump and collect coins. Play free, beat your best score!", 'maxlength="120"')) +
      field("About your game (1-2 lines)", inp("asoAbout", "text", "Made for players who love quick, fun sessions.")) + "</div>" +
      '<div class="row"><button type="button" class="btn" id="asoAnalyse">Analyse ASO</button>' +
      '<button type="button" class="btn ghost" id="asoVariants">Generate 3 listing variants</button>' +
      '<button type="button" class="btn ghost" id="asoPack">Download submission pack</button></div>' +
      '<div id="asoOut"></div>' +
      "<h4>Age rating questionnaire</h4>" +
      '<div class="row" style="align-items:flex-start">' +
      field("Violence", '<select id="ageViolence"><option value="0">None</option><option value="1">Cartoon / mild</option><option value="2">Realistic</option></select>') +
      field("Ads shown", '<select id="ageAds"><option value="0">No ads</option><option value="1">Ads (family-safe)</option><option value="2">Ads (general)</option></select>') +
      field("In-app purchases", '<select id="ageIap"><option value="0">None</option><option value="1">Yes</option></select>') +
      field("Chat / user content", '<select id="ageChat"><option value="0">None</option><option value="1">Yes, moderated</option><option value="2">Yes, open</option></select>') +
      field("Gambling / loot boxes", '<select id="ageGamble"><option value="0">None</option><option value="1">Simulated / loot boxes</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="ageCalc">Calculate age rating</button></div>' +
      '<div id="ageOut"></div><p class="msg" id="asoMsg"></p>');
    if (!p) return;
    function density(text, kw) {
      if (!kw) return 0;
      var words = text.toLowerCase().split(/\s+/).filter(Boolean).length || 1;
      var hits = text.toLowerCase().split(kw.toLowerCase()).length - 1;
      return Math.round(hits * kw.split(/\s+/).length / words * 1000) / 10;
    }
    function listing(tone) {
      var name = val("asoName") || "My Game", kw = val("asoKw") || "game", genre = val("asoGenre") || "fun";
      var hooks = {
        fun: "Jump in and play in seconds — no account, no waiting, just fun.",
        pro: "A polished " + genre + " experience with levels, combos and a leaderboard to climb.",
        family: "Safe, simple and fun for the whole family — easy to learn, hard to put down."
      };
      return {
        title: name.slice(0, 30),
        short: (val("asoShort") || (name + " — " + kw + ". Play free!")).slice(0, 80),
        full: name + " is a " + genre + " " + kw + " made with GADMS by Branleash.\n\n" + hooks[tone] + "\n\n" +
          "• Easy to play, hard to master\n• Works on low-end Android phones\n• No account needed to start\n" +
          "• Levels, combos and best-score chasing\n• New content and events on the way\n\n" +
          (val("asoAbout") || "") + "\n\nDownload " + name + " and beat your best score today!"
      };
    }
    function analyse() {
      var l = listing("fun"), kw = val("asoKw").toLowerCase();
      var checks = [
        ["Title within 30 characters (" + l.title.length + "/30)", l.title.length > 0 && l.title.length <= 30],
        ["Short description within 80 characters (" + l.short.length + "/80)", l.short.length > 0 && l.short.length <= 80],
        ["Main keyword in short description", kw && l.short.toLowerCase().indexOf(kw) >= 0],
        ["Main keyword in full description", kw && l.full.toLowerCase().indexOf(kw) >= 0],
        ["Keyword density healthy (1-3%, now " + density(l.full, kw) + "%)", density(l.full, kw) >= 0.5 && density(l.full, kw) <= 3.5],
        ["Full description 300+ characters (" + l.full.length + ")", l.full.length >= 300],
        ["Call to action present", /download|play|beat/i.test(l.full)],
        ["Support email looks valid", /.+@.+\..+/.test(val("asoEmail"))]
      ];
      var score = Math.round(checks.filter(function (c) { return c[1]; }).length / checks.length * 100);
      return { listing: l, checks: checks, score: score };
    }
    el("asoAnalyse").addEventListener("click", function () {
      var a = analyse();
      el("asoOut").innerHTML = kpis([["ASO score", a.score + "%"], ["Title", a.listing.title.length + " / 30"],
        ["Short", a.listing.short.length + " / 80"], ["Full", a.listing.full.length + " chars"]]) + checksHtml(a.checks);
    });
    el("asoVariants").addEventListener("click", function () {
      el("asoOut").innerHTML = ["fun", "pro", "family"].map(function (tone) {
        var l = listing(tone);
        return '<div class="card" style="margin:8px 0"><h3>' + tone.toUpperCase() + " variant</h3><p><b>" + esc(l.title) +
          "</b><br>" + esc(l.short) + "</p><pre style=\"white-space:pre-wrap\">" + esc(l.full) + "</pre></div>";
      }).join("");
    });
    function ageRating() {
      var v = num("ageViolence"), ads = num("ageAds"), iap = num("ageIap"), chat = num("ageChat"), g = num("ageGamble");
      var age = 3;
      if (v === 1) age = Math.max(age, 7);
      if (v === 2) age = Math.max(age, 16);
      if (chat === 1) age = Math.max(age, 12);
      if (chat === 2) age = Math.max(age, 16);
      if (g === 1) age = Math.max(age, 12);
      if (ads === 2) age = Math.max(age, 12);
      return { age: age, ads: ads, iap: iap, chat: chat };
    }
    el("ageCalc").addEventListener("click", function () {
      var r = ageRating();
      el("ageOut").innerHTML = kpis([["Suggested age rating", r.age + "+"],
        ["Ads declaration", r.ads ? "Contains ads" : "No ads"],
        ["In-app purchases", r.iap ? "Yes — declare price range" : "None"]]) +
        (r.age <= 7 && r.ads ? "<p>⚠️ Young audience + ads: family-safe ad settings and kids privacy rules apply. Keep ad content family-safe and collect no personal data from children.</p>" : "") +
        "<p>Final rating is set by the store questionnaire (Google IARC / Apple) — answer it exactly like this form.</p>";
    });
    el("asoPack").addEventListener("click", function () {
      var a = analyse(), r = ageRating(), name = val("asoName") || "My Game";
      var pack = "# Submission Pack — " + name + "\n\n" +
        "## Store listing\nTITLE (" + a.listing.title.length + "/30): " + a.listing.title +
        "\nSHORT (" + a.listing.short.length + "/80): " + a.listing.short +
        "\n\nFULL DESCRIPTION:\n" + a.listing.full + "\n\n" +
        "## Privacy policy\nPrivacy Policy — " + name + "\n\nWe collect only the data needed to run the game (scores and settings on your device). " +
        "We do not sell personal data. Ads and in-app purchases, when enabled, are handled by the store and ad provider under their policies. " +
        "Contact: " + val("asoEmail") + ". You may request deletion of your data at any time by email.\n\n" +
        "## Google Play Data Safety answers\n- Data collected: none by default (scores stay on device)\n" +
        "- Data shared: none\n- Encrypted in transit: yes (HTTPS)\n- Deletion request: by email to " + val("asoEmail") + "\n" +
        "- Ads: " + (r.ads ? "contains ads — declare ad ID use" : "no ads") + "\n\n" +
        "## Apple App Privacy answers\n- Data used to track you: none\n- Data linked to you: none by default\n" +
        "- Demo account: not needed (no login) — if your game has login, provide a demo login or Apple will reject\n\n" +
        "## Age rating\nSuggested: " + r.age + "+ (confirm in the store questionnaire)\n\n" +
        "## Submission checklist\n- [ ] Icon 512×512 + feature graphic 1024×500\n- [ ] At least 3 screenshots 1080×1920\n" +
        "- [ ] Privacy policy URL live\n- [ ] Support email monitored\n- [ ] Age/content questionnaire answered\n" +
        "- [ ] Ads + IAP declarations match the build\n- [ ] Google Play: new personal accounts need 12 testers for 14 days closed testing before production\n" +
        "- [ ] Apple: complete build, no placeholder screens, demo login if login exists\n" +
        "- [ ] Store fees ready: Google Play $25 once, Apple $99/year (your own developer account)\n\n" +
        "Note: Android/iOS packaged builds and store publishing in GADMS are Coming Soon. This pack prepares everything so submission is fast when they open — or submit the HTML5/web version to web portals today.";
      download(slug(name) + "-submission-pack.md", pack);
      el("asoMsg").textContent = "Submission pack downloaded.";
    });
  }

  /* ================= MONETISATION: calculators depth ================= */
  function monetisationDepth() {
    var p = panel("Revenue Calculators — LTV, Retention, Ads, Price Ladder", "Live",
      "Estimate only — real revenue depends on your game and players. No fake revenue is ever shown; live ads and payments open with your store and ad accounts (Coming Soon).",
      '<div class="row" style="align-items:flex-start">' +
      field("Installs per day", inp("mcInstalls", "number", 1000)) +
      field("Cost per install $ (CPI)", inp("mcCpi", "number", "0.10", 'step="0.01"')) +
      field("Paying players %", inp("mcPay", "number", 2, 'step="0.1"')) +
      field("Average spend $ / payer / month", inp("mcSpend", "number", 3, 'step="0.1"')) +
      field("Ad impressions / player / day", inp("mcImp", "number", 3)) +
      field("eCPM $", inp("mcEcpm", "number", 8, 'step="0.1"')) + "</div>" +
      '<div class="row" style="align-items:flex-start">' +
      field("Day 1 retention %", inp("mcD1", "number", 35)) +
      field("Day 7 retention %", inp("mcD7", "number", 12)) +
      field("Day 30 retention %", inp("mcD30", "number", 5)) +
      field("Store fee %", inp("mcFee", "number", 15)) + "</div>" +
      '<div class="row"><button type="button" class="btn" id="mcCalc">Calculate LTV & profit</button>' +
      '<button type="button" class="btn ghost" id="mcLadder">Test IAP price ladder</button>' +
      '<button type="button" class="btn ghost" id="mcAds">Plan ad placements</button></div>' +
      '<div id="mcOut"></div>');
    if (!p) return;
    function model() {
      var installs = num("mcInstalls"), cpi = num("mcCpi"), pay = num("mcPay") / 100,
          spend = num("mcSpend"), imp = num("mcImp"), ecpm = num("mcEcpm"), fee = num("mcFee") / 100;
      var d1 = num("mcD1") / 100, d7 = num("mcD7") / 100, d30 = num("mcD30") / 100;
      // Expected active days in first 90 days from retention curve (trapezoid).
      var days = 1 + 6 * (d1 + d7) / 2 + 23 * (d7 + d30) / 2 + 60 * d30 * 0.7;
      var adPerDay = imp * ecpm / 1000;
      var iapPerDay = pay * spend / 30;
      var arpDau = adPerDay + iapPerDay;
      var ltv = arpDau * days * (1 - fee);
      var profitPerInstall = ltv - cpi;
      return { installs: installs, cpi: cpi, days: days, arpDau: arpDau, ltv: ltv,
               profitPerInstall: profitPerInstall, monthlyProfit: profitPerInstall * installs * 30,
               breakEvenCpi: ltv, paybackDays: arpDau > 0 ? cpi / (arpDau * (1 - fee)) : Infinity };
    }
    el("mcCalc").addEventListener("click", function () {
      var m = model();
      el("mcOut").innerHTML = kpis([
        ["ARPDAU", money(m.arpDau), "revenue per active player per day"],
        ["Expected active days (90d)", m.days.toFixed(1)],
        ["LTV per install", money(m.ltv), "after store fee"],
        ["Profit per install", money(m.profitPerInstall), "LTV minus CPI"],
        ["Monthly profit at this volume", money(m.monthlyProfit)],
        ["Max CPI you can pay", money(m.breakEvenCpi), "above this, ads lose money"]
      ]) + (m.profitPerInstall > 0
        ? "<p>✅ Numbers work: each install earns more than it costs. Scale slowly and watch retention — if D1 drops, LTV drops with it.</p>"
        : "<p>⚠️ At these numbers each install loses money. Improve retention, paying % or ad value before spending on installs — never buy installs for a game that does not retain.</p>") +
        "<p>Payback time per install: about " + (isFinite(m.paybackDays) ? Math.ceil(m.paybackDays) + " active days" : "never at this ARPDAU") + ".</p>";
    });
    el("mcLadder").addEventListener("click", function () {
      var base = num("mcPay") / 100, installs = num("mcInstalls") * 30;
      var prices = [0.99, 1.99, 2.99, 4.99, 9.99, 19.99];
      var rows = prices.map(function (price) {
        var conv = base * Math.pow(2.99 / price, 0.65); // price elasticity model
        return { price: price, conv: conv, revenue: installs * conv * price * (1 - num("mcFee") / 100) };
      });
      var best = rows.reduce(function (a, r) { return r.revenue > a.revenue ? r : a; }, rows[0]);
      el("mcOut").innerHTML = "<table><tr><th>Price</th><th>Buyers % (model)</th><th>Monthly net revenue</th></tr>" +
        rows.map(function (r) {
          return "<tr" + (r === best ? ' style="font-weight:800"' : "") + "><td>" + money(r.price) + "</td><td>" +
            (r.conv * 100).toFixed(2) + "%</td><td>" + money(r.revenue) + (r === best ? " ⭐" : "") + "</td></tr>";
        }).join("") + "</table><p>Model only — test two prices with real players before locking. Offer a ladder (small pack + best-value pack), not one price.</p>";
    });
    el("mcAds").addEventListener("click", function () {
      var imp = num("mcImp"), ecpm = num("mcEcpm"), installs = num("mcInstalls");
      var plans = [
        ["Rewarded only (player chooses)", Math.min(imp, 2), ecpm * 1.8, "Low — players opt in"],
        ["Rewarded + interstitial after level", imp, ecpm, "Medium — cap 1 per 3 minutes"],
        ["Heavy interstitials", imp * 2, ecpm * 0.7, "High — churn and bad reviews"]
      ];
      el("mcOut").innerHTML = "<table><tr><th>Placement plan</th><th>Impressions/day</th><th>Est. ad revenue/day</th><th>Churn risk</th></tr>" +
        plans.map(function (pl) {
          return "<tr><td>" + esc(pl[0]) + "</td><td>" + pl[1].toFixed(1) + "</td><td>" +
            money(installs * pl[1] * pl[2] / 1000) + "</td><td>" + esc(pl[3]) + "</td></tr>";
        }).join("") + "</table><p>Policy-safe rule: rewarded ads first, interstitials capped, never ads in the first session minute, never ads aimed at children. Revenue goes to your own ad account.</p>";
    });
  }

  /* ================= APPS: WhatsApp catalog / booking / loyalty exports ================= */
  function appsDepth() {
    var p = panel("Business App Exports — Catalog, Booking, Loyalty", "Live",
      "Real downloadable HTML5 business apps: WhatsApp-order catalog, booking slots and a loyalty stamp card. They save on the customer device; store publishing and push stay Coming Soon.",
      '<div class="row" style="align-items:flex-start">' +
      field("Business name", inp("baName", "text", "My Shop")) +
      field("WhatsApp number (with country code)", inp("baWa", "text", "923001234567")) +
      field("Colour", '<input id="baColor" type="color" value="#0a7d4f">') + "</div>" +
      field("Items (one per line, Name | Price)", '<textarea id="baItems" rows="4">Burger | Rs 450\nPizza | Rs 1,200\nCold Drink | Rs 120</textarea>') +
      '<div class="row"><button type="button" class="btn" id="baCatalog">Download WhatsApp catalog app</button>' +
      '<button type="button" class="btn ghost" id="baBooking">Download booking app</button>' +
      '<button type="button" class="btn ghost" id="baLoyalty">Download loyalty card app</button></div>' +
      '<p class="msg" id="baMsg"></p>');
    if (!p) return;
    function shell(title, body, script) {
      return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
        "<title>" + esc(title) + "</title><style>body{font-family:Arial,sans-serif;margin:0;background:#f4f7f5}" +
        "header{background:" + val("baColor") + ";color:#fff;padding:22px;text-align:center}" +
        ".card{background:#fff;margin:12px;padding:16px;border-radius:14px;box-shadow:0 2px 8px rgba(0,0,0,.08)}" +
        "button{background:" + val("baColor") + ";color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer;margin:3px}" +
        "#bar{position:sticky;bottom:0;background:#123;color:#fff;padding:14px;text-align:center}</style></head><body>" +
        "<header><h1>" + esc(title) + "</h1></header>" + body +
        "<p style=\"text-align:center;color:#567\">Made with GADMS by Branleash</p>" +
        "<script>" + script + "<\/script></body></html>";
    }
    el("baCatalog").addEventListener("click", function () {
      var items = val("baItems").split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      var cards = items.map(function (it, i) {
        var parts = it.split("|");
        return '<div class="card"><h3>' + esc((parts[0] || it).trim()) + "</h3><p>" + esc((parts[1] || "").trim()) +
          '</p><button onclick="add(' + i + ')">Add to order</button></div>';
      }).join("");
      var script = "var items=" + JSON.stringify(items) + ",cart=JSON.parse(localStorage.getItem('cart')||'[]');" +
        "function draw(){document.getElementById('n').textContent=cart.length;}" +
        "function add(i){cart.push(items[i]);localStorage.setItem('cart',JSON.stringify(cart));draw();}" +
        "function order(){if(!cart.length){alert('Cart is empty');return;}" +
        "var t='Assalam-o-Alaikum! I want to order:\\n'+cart.join('\\n');" +
        "location.href='https://wa.me/" + val("baWa").replace(/\D/g, "") + "?text='+encodeURIComponent(t);}" +
        "draw();";
      download(slug(val("baName")) + "-catalog.html",
        shell(val("baName"), cards + '<div id="bar">Items: <span id="n">0</span> · <button onclick="order()">Order on WhatsApp</button></div>', script),
        "text/html");
      el("baMsg").textContent = "Catalog app downloaded — orders open in WhatsApp with the cart filled in.";
    });
    el("baBooking").addEventListener("click", function () {
      var days = ["Today", "Tomorrow", "Day after"], times = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
      var body = days.map(function (d) {
        return '<div class="card"><h3>' + d + "</h3>" + times.map(function (t) {
          return '<button onclick="book(\'' + d + " " + t + '\')">' + t + "</button>";
        }).join("") + "</div>";
      }).join("") + '<div id="bar">Your booking: <span id="sel">none</span></div>';
      var script = "function book(s){localStorage.setItem('booking',s);document.getElementById('sel').textContent=s;" +
        "var t='Assalam-o-Alaikum! I want to book: '+s;" +
        "if(confirm('Confirm booking '+s+' on WhatsApp?'))location.href='https://wa.me/" + val("baWa").replace(/\D/g, "") + "?text='+encodeURIComponent(t);}" +
        "document.getElementById('sel').textContent=localStorage.getItem('booking')||'none';";
      download(slug(val("baName")) + "-booking.html", shell(val("baName") + " — Book", body, script), "text/html");
      el("baMsg").textContent = "Booking app downloaded — slot choice confirms on WhatsApp.";
    });
    el("baLoyalty").addEventListener("click", function () {
      var body = '<div class="card" style="text-align:center"><h3>⭐ Loyalty Card</h3><p>Collect 8 stamps, get 1 free!</p>' +
        '<div id="stamps" style="font-size:40px"></div><button onclick="stamp()">Add stamp (shop only)</button></div>';
      var script = "var n=+localStorage.getItem('stamps')||0;" +
        "function draw(){document.getElementById('stamps').textContent='⭐'.repeat(n)+'☆'.repeat(Math.max(0,8-n));" +
        "if(n>=8)document.getElementById('stamps').textContent+=' 🎉 FREE!';}" +
        "function stamp(){var pin=prompt('Shop PIN');if(pin!=='1234'){alert('Wrong PIN');return;}" +
        "n=n>=8?1:n+1;localStorage.setItem('stamps',n);draw();}draw();";
      download(slug(val("baName")) + "-loyalty.html", shell(val("baName") + " — Loyalty", body, script), "text/html");
      el("baMsg").textContent = "Loyalty app downloaded — stamps save on the customer device (shop PIN 1234, change it in the file).";
    });
  }

  /* ================= BUILDS: portal readiness + snapshots + QA script ================= */
  function buildsDepth() {
    var p = panel("Web Portal Readiness, Snapshots & QA Script", "Live",
      "Check your HTML5 against itch.io / CrazyGames / Poki-style portal rules, keep settings snapshots for rollback, and download a device QA script. Android/iOS cloud builds are Coming Soon.",
      '<div class="row"><button type="button" class="btn" id="bdPortal">Check portal readiness</button>' +
      '<button type="button" class="btn ghost" id="bdSnap">Save settings snapshot</button>' +
      '<button type="button" class="btn ghost" id="bdQa">Download QA test script</button></div>' +
      '<div id="bdOut"></div><div id="bdSnaps"></div><p class="msg" id="bdMsg"></p>');
    if (!p) return;
    el("bdPortal").addEventListener("click", function () {
      var sizeKb = null;
      if (window.GADMS7 && window.GADMS7.exportedGame) {
        var cfg = load("gadms_ship_last", { name: "My Game", genre: "runner", hero: "🏃", color: "#0a7d4f", difficulty: 1 });
        sizeKb = Math.round(new Blob([window.GADMS7.exportedGame(cfg)]).size / 1024);
      }
      var checks = [
        ["Single HTML file, no external requests (portal-safe)", true],
        ["File size under 1 MB" + (sizeKb != null ? " (now about " + sizeKb + " KB)" : ""), sizeKb == null || sizeKb < 1024],
        ["Plays offline after load", true],
        ["Responsive canvas (phone + desktop)", true],
        ["Touch controls included", true],
        ["Best score saved on device", true],
        ["No login wall before first play", true],
        ["Portal SDK (ads/leaderboard) — Coming Soon, optional on itch.io", false]
      ];
      var score = Math.round(checks.filter(function (c) { return c[1]; }).length / checks.length * 100);
      el("bdOut").innerHTML = kpis([["Portal readiness", score + "%"],
        ["Export size", sizeKb != null ? sizeKb + " KB" : "export first"],
        ["Fastest route", "itch.io today"]]) + checksHtml(checks) +
        "<p>itch.io accepts a single HTML file or zip with index.html today. CrazyGames/Poki review quality and loading — polish first, then submit. Store builds stay Coming Soon.</p>";
    });
    function drawSnaps() {
      var snaps = load("gadms_snapshots", []);
      el("bdSnaps").innerHTML = snaps.length ? "<table><tr><th>Snapshot</th><th>Saved</th><th></th></tr>" +
        snaps.map(function (s, i) {
          return "<tr><td><b>" + esc(s.name) + "</b></td><td>" + esc(s.at) + '</td><td>' +
            '<button type="button" class="btn ghost" data-snap-restore="' + i + '">Restore (rollback)</button> ' +
            '<button type="button" class="btn ghost" data-snap-del="' + i + '">Delete</button></td></tr>';
        }).join("") + "</table>" : "<p>No snapshots yet — save one before big changes so rollback is one tap.</p>";
      el("bdSnaps").querySelectorAll("[data-snap-restore]").forEach(function (b) {
        b.addEventListener("click", function () {
          var s = load("gadms_snapshots", [])[+b.getAttribute("data-snap-restore")];
          Object.keys(s.data).forEach(function (k) { localStorage.setItem(k, s.data[k]); });
          el("bdMsg").textContent = "Snapshot “" + s.name + "” restored. Refresh the page to see it everywhere.";
        });
      });
      el("bdSnaps").querySelectorAll("[data-snap-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          var snaps2 = load("gadms_snapshots", []);
          snaps2.splice(+b.getAttribute("data-snap-del"), 1); store("gadms_snapshots", snaps2); drawSnaps();
        });
      });
    }
    el("bdSnap").addEventListener("click", function () {
      var data = {};
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("gadms") === 0 && k !== "gadms_snapshots") data[k] = localStorage.getItem(k);
      }
      var snaps = load("gadms_snapshots", []);
      snaps.unshift({ name: "Snapshot " + (snaps.length + 1), at: new Date().toISOString().slice(0, 16).replace("T", " "), data: data });
      store("gadms_snapshots", snaps.slice(0, 10)); drawSnaps();
      el("bdMsg").textContent = "Snapshot saved on this device.";
    });
    el("bdQa").addEventListener("click", function () {
      var qa = "# QA Test Script — GADMS game/app\n\n" +
        "Devices: low-end Android (2-3 GB RAM), mid Android, iPhone, desktop Chrome.\n" +
        "Network: slow 3G profile + offline after load.\n\n" +
        "## Every device\n- [ ] First play starts under 5 seconds on slow network\n- [ ] No placeholder text or broken images\n" +
        "- [ ] Pause works; tab switch auto-pauses\n- [ ] Game over → restart works\n- [ ] Best score survives refresh\n" +
        "- [ ] Sound on/off respected\n- [ ] Touch, mouse and keyboard controls all work\n- [ ] Text readable, nothing cut off at 360px width\n\n" +
        "## Gameplay\n- [ ] Difficulty fair for a first-time player (test with 3 new people)\n- [ ] Win and lose both reachable\n" +
        "- [ ] No stuck states (player cannot get trapped)\n\n## Store readiness\n- [ ] Icon, screenshots, listing, privacy policy ready (ASO Studio)\n" +
        "- [ ] Age rating + ads/IAP declarations match the build\n- [ ] Google closed test: 12 testers × 14 days planned\n";
      download("gadms-qa-test-script.md", qa);
    });
    drawSnaps();
  }

  /* ================= PLANNER: 90-day dated launch plan + calendar ================= */
  function plannerDepth() {
    var today = new Date().toISOString().slice(0, 10);
    var p = panel("90-Day Launch Plan Generator", "Live",
      "Pick a start date — get a fully dated plan: build, playtest, store kit, closed test (12 testers × 14 days), soft launch, grow. Calendar (.ics) and checklist included.",
      '<div class="row" style="align-items:flex-start">' +
      field("Game / app name", inp("lp90Name", "text", "My Game")) +
      field("Start date", inp("lp90Date", "date", today)) +
      field("Route", '<select id="lp90Route"><option value="web">Web portals first</option><option value="play">Google Play</option><option value="both">Web + Google Play</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="lp90Make">Generate 90-day plan</button>' +
      '<button type="button" class="btn ghost" id="lp90Ics">Download calendar (.ics)</button>' +
      '<button type="button" class="btn ghost" id="lp90Md">Download checklist (.md)</button></div>' +
      '<div id="lp90Out"></div>');
    if (!p) return;
    function tasks() {
      var route = val("lp90Route");
      var t = [
        [0, "Kickoff: finalise genre, name and one-line promise"],
        [3, "First playable version ready in GADMS"],
        [7, "Playtest with 5-10 people; fix top 3 problems"],
        [14, "Tweak difficulty from playtest; add sound and polish"],
        [21, "Store kit: listing, icon, screenshots, privacy policy (ASO Studio + Graphics Studio)"],
        [28, "Web launch: publish HTML5 link / itch.io; share on WhatsApp and social via Branleash"],
        [35, "Collect reviews; fix biggest drop-off; ship update 1.1"],
        [49, "Small test campaign with full calculation and approval first"],
        [63, "Content update: new levels/event for returning players"],
        [77, "Decide from real numbers: scale, improve, or next game"],
        [90, "90-day review: retention, revenue, next quarter plan"]
      ];
      if (route !== "web") {
        t.push([24, "Create Google Play developer account ($25 once, your own account)"]);
        t.push([30, "Start closed test: recruit 12 testers (SCMS campaign can help)"]);
        t.push([44, "Closed test complete (14 days) — apply for production access"]);
        t.push([52, "Production release on Google Play (build via GADMS when cloud build opens — Coming Soon)"]);
      }
      return t.sort(function (a, b) { return a[0] - b[0]; });
    }
    function dated() {
      var start = new Date(val("lp90Date") || today);
      return tasks().map(function (t) {
        var d = new Date(start.getTime() + t[0] * 86400000);
        return { day: t[0], date: d, text: t[1] };
      });
    }
    el("lp90Make").addEventListener("click", function () {
      var rows = dated();
      store("gadms_launch90", { name: val("lp90Name"), start: val("lp90Date"), route: val("lp90Route") });
      el("lp90Out").innerHTML = "<table><tr><th>Day</th><th>Date</th><th>Milestone</th></tr>" +
        rows.map(function (r) {
          return "<tr><td>" + r.day + "</td><td>" + r.date.toISOString().slice(0, 10) + "</td><td>" + esc(r.text) + "</td></tr>";
        }).join("") + "</table><p>Rule: calculation first, approval always. Never spend on ads before the game retains players.</p>";
    });
    el("lp90Md").addEventListener("click", function () {
      var md = "# 90-Day Launch Plan — " + val("lp90Name") + "\n\n" +
        dated().map(function (r) { return "- [ ] Day " + r.day + " (" + r.date.toISOString().slice(0, 10) + ") — " + r.text; }).join("\n") +
        "\n\nRule: calculation first, approval always.\n";
      download(slug(val("lp90Name")) + "-90-day-plan.md", md);
    });
    el("lp90Ics").addEventListener("click", function () {
      var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GADMS//Launch Plan//EN\r\n" +
        dated().map(function (r, i) {
          var d = r.date.toISOString().slice(0, 10).replace(/-/g, "");
          return "BEGIN:VEVENT\r\nUID: gadms-" + i + "-" + d + "@branleash\r\nDTSTAMP:" + d + "T090000Z\r\nDTSTART;VALUE=DATE:" + d +
            "\r\nSUMMARY:" + val("lp90Name") + " — " + r.text.replace(/,/g, "\\,") + "\r\nEND:VEVENT\r\n";
        }).join("") + "END:VCALENDAR\r\n";
      download(slug(val("lp90Name")) + "-launch-plan.ics", ics, "text/calendar");
    });
  }

  /* ================= PROJECTS: health score + next actions ================= */
  function projectsDepth() {
    var projects = load("gadms_projects", []);
    var stats = load("gadms_play_stats", {});
    var levels = load("gadms_levels", []);
    var roster = load("gadms_roster", []);
    var listing = load("gadms_listing", null);
    var signals = [
      ["At least one project created", projects.length > 0, "Create a project from a template"],
      ["Template playtested on this device", Object.keys(stats).length > 0, "Play a template in Play Templates"],
      ["Level saved in Level Library", levels.length > 0, "Paint and save a level in Level Builder"],
      ["Character in roster", roster.length > 0, "Design a character in Characters & Story"],
      ["Store listing started", !!listing, "Write your listing in Publishing & Stores"],
      ["Launch plan generated", !!load("gadms_launch90", null), "Generate the 90-day plan in Launch Kit"]
    ];
    var score = Math.round(signals.filter(function (s) { return s[1]; }).length / signals.length * 100);
    panel("Studio Health & Next Actions", "Live",
      "Your studio readiness from real data on this device — done items ticked, the rest shown as next actions.",
      kpis([["Studio health", score + "%"], ["Projects", projects.length], ["Levels", levels.length], ["Characters", roster.length]]) +
      "<table>" + signals.map(function (s) {
        return "<tr><td>" + (s[1] ? "✅" : "⬜") + "</td><td>" + esc(s[0]) + "</td><td>" + (s[1] ? "" : esc(s[2])) + "</td></tr>";
      }).join("") + "</table>");
  }

  /* ================= REPORTS: real device analytics ================= */
  function reportsDepth() {
    var stats = load("gadms_play_stats", {});
    var genres = Object.keys(stats);
    var totalPlays = genres.reduce(function (a, g) { return a + (stats[g].plays || 0); }, 0);
    var totalScore = genres.reduce(function (a, g) { return a + (stats[g].total || 0); }, 0);
    var p = panel("Device Play Analytics (real data)", "Live",
      "These numbers come from real playtests on this device — not a sample. Online player analytics and crash reports arrive with the cloud phase (Coming Soon).",
      kpis([["Total plays", totalPlays], ["Genres played", genres.length],
            ["Average score", totalPlays ? Math.round(totalScore / totalPlays) : 0],
            ["Best genre", genres.length ? genres.sort(function (a, b) { return stats[b].best - stats[a].best; })[0] : "—"]]) +
      (genres.length ? "<table><tr><th>Genre</th><th>Plays</th><th>Share</th><th>Best</th><th>Average</th></tr>" +
        genres.map(function (g) {
          var s = stats[g];
          return "<tr><td>" + esc(g) + "</td><td>" + s.plays + "</td><td>" +
            (totalPlays ? Math.round(s.plays / totalPlays * 100) : 0) + "%</td><td><b>" + s.best + "</b></td><td>" +
            (s.plays ? Math.round(s.total / s.plays) : 0) + "</td></tr>";
        }).join("") + "</table>" : "<p>No play data yet — playtest a template first.</p>") +
      '<div class="row"><button type="button" class="btn ghost" id="repCsv">Download analytics CSV</button></div>');
    if (!p) return;
    el("repCsv").addEventListener("click", function () {
      var csv = "Genre,Plays,Best,Average\n" + genres.map(function (g) {
        var s = stats[g];
        return g + "," + s.plays + "," + s.best + "," + (s.plays ? Math.round(s.total / s.plays) : 0);
      }).join("\n");
      download("gadms-device-analytics.csv", csv, "text/csv");
    });
  }


  /* ================= v25: depth for the remaining services =================
     Same rule as the rest of Depth Studio: real on-device tools only.
     Nothing sends, spends or publishes; live sending/payment/store steps
     stay Coming Soon and are labelled as such. */
  function copyText(id, msgId) {
    var e = el(id); if (!e) return;
    var done = function () { if (el(msgId)) el(msgId).textContent = "Copied — paste it where you need it."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(e.value).then(done, function () { e.select(); document.execCommand("copy"); done(); });
    } else { e.select(); try { document.execCommand("copy"); } catch (err) {} done(); }
  }
  function outArea(id, label) {
    return '<div style="margin-top:10px"><label>' + esc(label) + '</label>' +
      '<textarea id="' + id + '" rows="5" readonly style="width:100%"></textarea></div>';
  }

  /* ---- Players & Playtesters: cohort planner (opt-in only) ---- */
  function contactsDepth() {
    var p = panel("Playtester Cohort Planner", "Live",
      "Plan a test wave from your own opted-in players. Only people who agreed to hear from you are counted — never a bought or scraped list.",
      '<div class="row" style="align-items:flex-start">' +
      field("Total players on your list", inp("coTotal", "number", 500, 'min="0"')) +
      field("Opted in (%)", inp("coOpt", "number", 60, 'min="0" max="100"')) +
      field("Invites per day (safe pace)", inp("coPerDay", "number", 50, 'min="1"')) +
      field("Android share (%)", inp("coAnd", "number", 70, 'min="0" max="100"')) +
      '</div><div class="row"><button type="button" class="btn" id="coCalc">Plan the wave</button>' +
      '<button type="button" class="btn ghost" id="coDl">Download wave checklist</button></div>' +
      '<div id="coOut"></div>');
    if (!p) return;
    function calc() {
      var total = Math.max(0, num("coTotal")), opt = Math.min(100, Math.max(0, num("coOpt")));
      var perDay = Math.max(1, num("coPerDay", 50)), and = Math.min(100, Math.max(0, num("coAnd")));
      var reachable = Math.round(total * opt / 100);
      var days = reachable ? Math.ceil(reachable / perDay) : 0;
      var android = Math.round(reachable * and / 100);
      el("coOut").innerHTML = kpis([["Reachable (opted in)", reachable], ["Invite days", days],
        ["Android testers", android], ["iOS / web testers", reachable - android]]) +
        (reachable < 12 ? '<p class="sub">Google Play closed testing needs at least 12 testers for 14 days — grow the opted-in list first.</p>' : "");
      return { reachable: reachable, days: days, android: android, other: reachable - android, perDay: perDay };
    }
    el("coCalc").addEventListener("click", calc); calc();
    el("coDl").addEventListener("click", function () {
      var r = calc();
      download("gadms-playtester-wave.md",
        "# Playtester wave checklist\n\n- Reachable (opted in): " + r.reachable +
        "\n- Pace: " + r.perDay + " invites/day over " + r.days + " day(s)" +
        "\n- Android: " + r.android + " · iOS/web: " + r.other +
        "\n\n- [ ] Every tester opted in\n- [ ] Test build link + feedback form ready\n" +
        "- [ ] Day 1: first wave out\n- [ ] Day 7: reminder to non-responders (once)\n" +
        "- [ ] Day 14: collect feedback, thank testers\n", "text/markdown");
    });
  }

  /* ---- Player Support: triage + first reply ---- */
  function inboxDepth() {
    var p = panel("Support Triage & First Reply", "Live",
      "Paste a player message. It is scored on this device and a first reply is drafted for you to edit — nothing is sent from here.",
      '<div class="row" style="align-items:flex-start">' +
      field("Category", '<select id="inCat"><option>Cannot play / crash</option><option>Payment or credits</option><option>Account / login</option><option>Bug report</option><option>Suggestion</option><option>Other</option></select>') +
      field("Player name (optional)", inp("inName", "text", "")) + '</div>' +
      '<label>Player message</label><textarea id="inMsg" rows="4" style="width:100%" placeholder="Paste the message here"></textarea>' +
      '<div class="row"><button type="button" class="btn" id="inGo">Triage & draft reply</button>' +
      '<button type="button" class="btn ghost" id="inCopy">Copy reply</button></div>' +
      '<div id="inOut"></div>' + outArea("inReply", "Draft reply (edit before sending)") + '<p class="msg" id="inCopyMsg"></p>');
    if (!p) return;
    el("inGo").addEventListener("click", function () {
      var m = val("inMsg").toLowerCase(), cat = val("inCat"), name = val("inName").trim();
      var urgent = ["crash", "cannot", "can't", "cant", "stuck", "lost", "charged", "refund", "angry", "urgent", "broken", "error"]
        .filter(function (w) { return m.indexOf(w) > -1; }).length;
      var score = Math.min(100, 20 + urgent * 18 + (cat.indexOf("crash") > -1 || cat.indexOf("Payment") > -1 ? 25 : 0));
      var level = score >= 70 ? "High — reply today" : score >= 45 ? "Medium — reply within a day" : "Normal queue";
      el("inOut").innerHTML = kpis([["Priority score", score + " / 100"], ["Queue", level], ["Urgency signals", urgent]]);
      var hi = name ? "Hi " + name + "," : "Hi there,";
      var body = cat.indexOf("Payment") > -1
        ? "thank you for telling us. Please share the date and amount of the charge (never your full card number) and we will check it against your account and reply with the result."
        : cat.indexOf("crash") > -1
        ? "sorry the game stopped on you. Please tell us your device model and what you tapped just before it closed — that is exactly what we need to fix it in the next update."
        : cat.indexOf("Account") > -1
        ? "let us get you back in. Use Forgot Password on the sign-in page first; if that email does not arrive in 10 minutes, reply here and we will help manually. Never share your password with anyone."
        : "thank you for writing in. We have noted it and will reply here once we have checked. Screenshots help us fix things faster, if you can add one.";
      el("inReply").value = hi + " " + body + "\n\n— Player Support";
    });
    el("inCopy").addEventListener("click", function () { copyText("inReply", "inCopyMsg"); });
  }

  /* ---- Community Inbox: policy-safe reply drafts ---- */
  function socialDepth() {
    var p = panel("Community Reply Studio", "Live",
      "Draft replies that stay inside platform rules: answer people who wrote to you first, inside their reply window. No bulk DM to followers — ever.",
      '<div class="row" style="align-items:flex-start">' +
      field("Platform", '<select id="soPlat"><option>Facebook</option><option>Instagram</option><option>TikTok</option><option>YouTube</option><option>WhatsApp</option><option>Telegram</option></select>') +
      field("Tone", '<select id="soTone"><option>Friendly</option><option>Professional</option><option>Playful</option></select>') +
      field("Topic", '<select id="soTopic"><option>Question about the game</option><option>Complaint</option><option>Praise</option><option>Price / where to play</option><option>Bug</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="soGo">Draft reply</button>' +
      '<button type="button" class="btn ghost" id="soCopy">Copy reply</button></div>' +
      outArea("soReply", "Draft reply (edit before posting)") + '<p class="msg" id="soCopyMsg"></p>' +
      '<p class="sub">Live posting from here connects with the company phase (Coming Soon). Until then, copy the draft into the platform yourself.</p>');
    if (!p) return;
    el("soGo").addEventListener("click", function () {
      var tone = val("soTone"), topic = val("soTopic");
      var open = tone === "Playful" ? "Hey! 🎮 " : tone === "Professional" ? "Thank you for your message. " : "Hi, thanks for reaching out! ";
      var body = topic === "Complaint" ? "We are sorry about that experience. Please send us the details in a private message so we can make it right."
        : topic === "Praise" ? "That made our day — thank you for playing. New levels are on the way."
        : topic === "Price / where to play" ? "You can play the web version from the link on our page, and the store version is coming soon. Prices are shown before you spend anything."
        : topic === "Bug" ? "Thanks for spotting it. Tell us your device and the level you were on, and we will include the fix in the next update."
        : "Great question. The short answer is on our page, and if you tell us a little more we will point you to the exact step.";
      el("soReply").value = open + body;
    });
    el("soCopy").addEventListener("click", function () { copyText("soReply", "soCopyMsg"); });
  }

  /* ---- Player Reviews: response studio ---- */
  function reviewsDepth() {
    var p = panel("Review Response Studio", "Live",
      "Turn a store review into a calm, public reply. No incentives for ratings, no arguing — thank, fix, invite back.",
      '<div class="row" style="align-items:flex-start">' +
      field("Stars", '<select id="rvStars"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>') +
      field("Reviewer name (optional)", inp("rvName", "text", "")) + '</div>' +
      '<label>Review text</label><textarea id="rvMsg" rows="3" style="width:100%" placeholder="Paste the review"></textarea>' +
      '<div class="row"><button type="button" class="btn" id="rvGo">Draft response</button>' +
      '<button type="button" class="btn ghost" id="rvCopy">Copy response</button>' +
      '<button type="button" class="btn ghost" id="rvLog">Save to response log</button></div>' +
      outArea("rvReply", "Draft response (edit before posting)") + '<p class="msg" id="rvCopyMsg"></p>');
    if (!p) return;
    el("rvGo").addEventListener("click", function () {
      var stars = parseInt(val("rvStars"), 10), name = val("rvName").trim();
      var hi = name ? "Hi " + name + ", " : "";
      el("rvReply").value = stars >= 4
        ? hi + "thank you for the " + stars + "-star review! Players like you keep the studio going. A new update is in the works — hope you enjoy it."
        : stars === 3
        ? hi + "thank you for the honest review. We are improving the parts you mentioned in the next update and would love another chance after it lands."
        : hi + "we are sorry the game let you down. Please contact support from inside the game with your device model so we can fix your exact issue — and thank you for telling us plainly.";
    });
    el("rvCopy").addEventListener("click", function () { copyText("rvReply", "rvCopyMsg"); });
    el("rvLog").addEventListener("click", function () {
      var log = load("gadms_review_log", []);
      log.push({ date: new Date().toISOString().slice(0, 10), stars: val("rvStars"),
                 review: val("rvMsg").slice(0, 300), reply: val("rvReply").slice(0, 500) });
      store("gadms_review_log", log);
      el("rvCopyMsg").textContent = "Saved. Response log now has " + log.length + " entr" + (log.length === 1 ? "y." : "ies.");
    });
  }

  /* ---- Agency: package calculator (owner-set prices) ---- */
  function agencyDepth() {
    var p = panel("Agency Package Calculator", "Live",
      "Model your client pricing. Every price here is yours to set — change the numbers and the maths follows. Nothing is charged from this page.",
      '<div class="row" style="align-items:flex-start">' +
      field("Clients", inp("agClients", "number", 10, 'min="0"')) +
      field("Price per client / month ($)", inp("agPrice", "number", 149, 'min="0"')) +
      field("Your cost per client / month ($)", inp("agCost", "number", 40, 'min="0"')) +
      field("Setup fee per client ($)", inp("agSetup", "number", 99, 'min="0"')) +
      '</div><div class="row"><button type="button" class="btn" id="agCalc">Calculate</button></div><div id="agOut"></div>');
    if (!p) return;
    function calc() {
      var c = Math.max(0, num("agClients")), price = Math.max(0, num("agPrice")),
          cost = Math.max(0, num("agCost")), setup = Math.max(0, num("agSetup"));
      var mrr = c * price, profit = c * (price - cost);
      el("agOut").innerHTML = kpis([["Monthly revenue", money(mrr)], ["Monthly profit", money(profit)],
        ["Margin", price ? Math.round((price - cost) / price * 100) + "%" : "—"],
        ["Year 1 (incl. setup)", money(mrr * 12 + c * setup)]]) +
        (price <= cost ? '<p class="sub">Price is at or below your cost — raise the price or lower the cost before selling this package.</p>' : "");
    }
    el("agCalc").addEventListener("click", calc); calc();
  }

  /* ---- Partner: revenue-share calculator + term sheet ---- */
  function partnerDepth() {
    var p = panel("Partner Share Calculator", "Live",
      "Work out a fair split before you promise anything. The term sheet is a draft for discussion — final terms are agreed in writing, not on this page.",
      '<div class="row" style="align-items:flex-start">' +
      field("Monthly revenue ($)", inp("paRev", "number", 5000, 'min="0"')) +
      field("Monthly costs ($)", inp("paCost", "number", 1500, 'min="0"')) +
      field("Partner share of profit (%)", inp("paShare", "number", 30, 'min="0" max="100"')) +
      '</div><div class="row"><button type="button" class="btn" id="paCalc">Calculate split</button>' +
      '<button type="button" class="btn ghost" id="paDl">Download draft term sheet</button></div><div id="paOut"></div>');
    if (!p) return;
    function calc() {
      var rev = Math.max(0, num("paRev")), cost = Math.max(0, num("paCost")),
          share = Math.min(100, Math.max(0, num("paShare")));
      var profit = rev - cost, partner = profit * share / 100;
      el("paOut").innerHTML = kpis([["Monthly profit", money(profit)], ["Partner gets", money(partner)],
        ["You keep", money(profit - partner)], ["Partner / year", money(partner * 12)]]);
      return { rev: rev, cost: cost, share: share, profit: profit, partner: partner };
    }
    el("paCalc").addEventListener("click", calc); calc();
    el("paDl").addEventListener("click", function () {
      var r = calc();
      download("gadms-partner-term-sheet-draft.md",
        "# Partner term sheet (DRAFT for discussion)\n\n- Monthly revenue assumption: " + money(r.rev) +
        "\n- Monthly costs assumption: " + money(r.cost) +
        "\n- Monthly profit: " + money(r.profit) +
        "\n- Partner share: " + r.share + "% of profit = " + money(r.partner) + "/month at these assumptions" +
        "\n\n- [ ] Roles and responsibilities written down\n- [ ] Who owns the brand, code and customer data\n" +
        "- [ ] Payout day and method\n- [ ] Exit terms\n- [ ] Signed agreement before money moves\n", "text/markdown");
    });
  }

  /* ---- Game Preview: device sizes + safe-area checklist ---- */
  function previewDepth() {
    var DEVICES = [["Budget Android (360×800)", 360, 800], ["Android (412×915)", 412, 915],
      ["iPhone (390×844)", 390, 844], ["iPhone Max (430×932)", 430, 932],
      ["Tablet (820×1180)", 820, 1180], ["Desktop (1280×720)", 1280, 720]];
    var p = panel("Device Preview Planner", "Live",
      "Check your game against the screens players actually use — budget Android first, because that is where most players are.",
      '<div class="row" style="align-items:flex-start">' +
      field("Device", '<select id="pvDev">' + DEVICES.map(function (d, i) {
        return '<option value="' + i + '">' + esc(d[0]) + "</option>"; }).join("") + "</select>") +
      field("Orientation", '<select id="pvOri"><option>Portrait</option><option>Landscape</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="pvGo">Show preview plan</button>' +
      '<button type="button" class="btn ghost" id="pvDl">Download QA checklist</button></div><div id="pvOut"></div>');
    if (!p) return;
    function calc() {
      var d = DEVICES[parseInt(val("pvDev"), 10) || 0], land = val("pvOri") === "Landscape";
      var w = land ? d[2] : d[1], h = land ? d[1] : d[2];
      el("pvOut").innerHTML = kpis([["Viewport", w + "×" + h], ["Aspect ratio", (w / h).toFixed(2) + " : 1"],
        ["Safe tap target", "44px+"], ["Keep HUD inside", "5% margins"]]) +
        checksHtml([["Title and score readable without zoom", true],
          ["Buttons at least 44px and away from screen edges", true],
          ["Game still playable with one thumb", w <= 430],
          ["No horizontal scrolling", true]]);
      return d;
    }
    el("pvGo").addEventListener("click", calc); calc();
    el("pvDl").addEventListener("click", function () {
      var d = calc();
      download("gadms-device-qa.md", "# Device QA — " + d[0] + "\n\n" +
        "- [ ] Opens in under 3 seconds on a slow connection\n- [ ] Sound on/off works\n" +
        "- [ ] Pause when the tab/app is hidden\n- [ ] Text readable in sunlight\n" +
        "- [ ] One-thumb play\n- [ ] Back button does not lose progress\n", "text/markdown");
    });
  }

  /* ---- Integrations: connection readiness (company phase, honest) ---- */
  function integrationsDepth() {
    var ITEMS = [["Company registered (SMC) with matching legal name", "company"],
      ["Business bank account open", "bank"],
      ["Domain + business email with matching name/address/phone", "domain"],
      ["Meta business verification approved", "meta"],
      ["Payment processor chosen and connected", "pay"],
      ["AI keys connected inside Branleash (your own keys)", "ai"]];
    var saved = load("gadms_conn_ready", {});
    var p = panel("Connection Readiness", "Live",
      "Live channels switch on in this order — company first, then bank, then verification. Tick what is done; the next step is shown honestly. Nothing here connects an account by itself.",
      ITEMS.map(function (it) {
        return '<label style="display:block;margin:7px 0"><input type="checkbox" id="cr_' + it[1] + '"' +
          (saved[it[1]] ? " checked" : "") + "> " + esc(it[0]) + "</label>";
      }).join("") +
      '<div class="row"><button type="button" class="btn" id="crGo">Check readiness</button></div><div id="crOut"></div>');
    if (!p) return;
    function calc() {
      var state = {}, done = 0, next = "";
      ITEMS.forEach(function (it) {
        state[it[1]] = !!(el("cr_" + it[1]) && el("cr_" + it[1]).checked);
        if (state[it[1]]) done++; else if (!next) next = it[0];
      });
      store("gadms_conn_ready", state);
      el("crOut").innerHTML = kpis([["Ready", Math.round(done / ITEMS.length * 100) + "%"],
        ["Done", done + " / " + ITEMS.length], ["Next step", next || "All connected"]]) +
        (next ? '<p class="sub">Until then, channels that need verification stay Coming Soon — drafts and previews still work.</p>' : "");
    }
    el("crGo").addEventListener("click", calc); calc();
  }

  /* ---- Services & AI Credits: prepaid runway ---- */
  function servicesDepth() {
    var p = panel("AI Credits Runway", "Live",
      "Prepaid means no surprise bill: see exactly what a batch of work costs before you approve it. Unit costs are yours to adjust.",
      '<div class="row" style="align-items:flex-start">' +
      field("Credit balance ($)", inp("svBal", "number", 50, 'min="0"')) +
      field("AI designs planned", inp("svDesign", "number", 10, 'min="0"')) +
      field("Cost per design ($)", inp("svDesignCost", "number", 1.5, 'min="0" step="0.1"')) +
      field("Graphics / sound jobs", inp("svMedia", "number", 20, 'min="0"')) +
      field("Cost per media job ($)", inp("svMediaCost", "number", 0.8, 'min="0" step="0.1"')) +
      '</div><div class="row"><button type="button" class="btn" id="svCalc">Calculate before spending</button></div><div id="svOut"></div>');
    if (!p) return;
    function calc() {
      var bal = Math.max(0, num("svBal"));
      var total = Math.max(0, num("svDesign")) * Math.max(0, num("svDesignCost")) +
                  Math.max(0, num("svMedia")) * Math.max(0, num("svMediaCost"));
      el("svOut").innerHTML = kpis([["Batch cost", money(total)], ["Balance after", money(bal - total)],
        ["Covered?", total <= bal ? "Yes" : "No — top up first"]]) +
        (total > bal ? '<p class="sub">This batch is bigger than your balance. Reduce the batch or recharge first — work never starts without balance and your approval.</p>' : "");
    }
    el("svCalc").addEventListener("click", calc); calc();
  }

  /* ---- Command Center: estimate before approval ---- */
  function commandDepth() {
    var p = panel("Command Cost Estimator", "Live",
      "Estimate a command before you give it. Paid work always shows the total first and runs only after your approval — this estimator spends nothing.",
      '<div class="row" style="align-items:flex-start">' +
      field("Job", '<select id="cmJob"><option>Game design document</option><option>Level pack</option><option>Character set</option><option>Store listing kit</option><option>Launch campaign draft</option></select>') +
      field("Quantity", inp("cmQty", "number", 1, 'min="1"')) +
      field("Unit cost ($) — owner adjustable", inp("cmUnit", "number", 5, 'min="0" step="0.5"')) +
      field("Redo rounds included", '<select id="cmRedo"><option>2</option><option>3</option></select>') +
      '</div><div class="row"><button type="button" class="btn" id="cmCalc">Estimate</button>' +
      '<button type="button" class="btn ghost" id="cmDl">Download estimate</button></div><div id="cmOut"></div>');
    if (!p) return;
    function calc() {
      var qty = Math.max(1, num("cmQty", 1)), unit = Math.max(0, num("cmUnit"));
      var total = qty * unit;
      el("cmOut").innerHTML = kpis([["Estimated total", money(total)], ["Per job", money(unit)],
        ["Approval", "Required before spend"]]);
      return total;
    }
    el("cmCalc").addEventListener("click", calc); calc();
    el("cmDl").addEventListener("click", function () {
      download("gadms-command-estimate.md",
        "# Command estimate\n\n- Job: " + val("cmJob") + "\n- Quantity: " + val("cmQty") +
        "\n- Unit cost: " + money(num("cmUnit")) + "\n- Estimated total: " + money(calc()) +
        "\n- Redo rounds included: " + val("cmRedo") +
        "\n\nPaid work runs only after the total is shown and approved.\n", "text/markdown");
    });
  }

  /* ================= Init ================= */
  var PAGES = {
    "play.html": playDepth, "builder.html": builderDepth, "characters.html": charactersDepth,
    "graphics.html": graphicsDepth, "publishing.html": publishingDepth, "channels.html": publishingDepth,
    "monetisation.html": monetisationDepth, "apps.html": appsDepth, "builds.html": buildsDepth,
    "planner.html": plannerDepth, "projects.html": projectsDepth, "campaigns.html": projectsDepth,
    "reports.html": reportsDepth, "post-crm.html": reportsDepth,
    "contacts.html": contactsDepth, "inbox.html": inboxDepth,
    "social_inbox.html": socialDepth, "reviews.html": reviewsDepth,
    "agency.html": agencyDepth, "partner.html": partnerDepth,
    "preview.html": previewDepth, "integrations.html": integrationsDepth,
    "services.html": servicesDepth, "command.html": commandDepth
  };
  function init() { if (PAGES[page] && (document.querySelector(".main") || document.querySelector(".wrap"))) PAGES[page](); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* GADMS v36 Depth Studio — real usable builders (browser only).
   Physics platformer + multi-level export, app screens/data builder,
   character stat lab, graphics scene maker, economy/cohort simulator,
   release gate. Store/cloud/ads/IAP stay Coming Soon. */
(function(){
"use strict";
var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function el(id){return document.getElementById(id);}
function num(id,d){var e=el(id),v=e?parseFloat(e.value):NaN;return isNaN(v)?(d||0):v;}
function val(id){var e=el(id);return e?e.value:"";}
function dl(name,content,type){var b=content instanceof Blob?content:new Blob([content],{type:type||"text/plain"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function panel(title,sub,inner){var main=document.querySelector(".main")||document.querySelector(".wrap");if(!main)return null;var d=document.createElement("section");d.className="panel depth-panel v36-panel";d.innerHTML="<h3>"+esc(title)+' <span class="badge live">Live</span></h3>'+(sub?'<p class="sub">'+esc(sub)+"</p>":"")+inner;main.appendChild(d);return d;}
function field(label,inner){return '<div style="flex:1;min-width:150px"><label>'+esc(label)+"</label>"+inner+"</div>";}
function range(id,label,min,max,step,v){return field(label,'<input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"><b id="'+id+'V">'+v+"</b>");}
function bindRange(id){var e=el(id);if(e)e.addEventListener("input",function(){el(id+"V").textContent=this.value;});}
function kpis(rows){return '<div class="grid" style="margin:12px 0">'+rows.map(function(r){return '<div class="card"><b style="font-size:20px;color:var(--brand,#0a7d4f)">'+esc(r[1])+"</b><br><span>"+esc(r[0])+"</span></div>";}).join("")+"</div>";}

/* ---------- GAME: physics platformer studio ---------- */
function gameStudio(){
 var cfg=load("gadms_physics",{gravity:0.55,jump:11,speed:3.2,enemy:1.2,damage:1,coin:25,lives:3,time:90});
 var p=panel("Physics Platformer Studio","Real gravity, jumping, moving enemies, coins, timer and lives. Tune it, play it here, then export a playable game file.",
 '<div class="row">'+range("phGrav","Gravity",0.2,1.2,0.05,cfg.gravity)+range("phJump","Jump power",7,16,0.5,cfg.jump)+range("phSpeed","Hero speed",1.5,6,0.1,cfg.speed)+range("phEnemy","Enemy speed",0,3,0.1,cfg.enemy)+"</div>"+
 '<div class="row">'+range("phCoin","Coin value",5,100,5,cfg.coin)+range("phLives","Lives",1,9,1,cfg.lives)+range("phTime","Time limit (seconds)",30,300,10,cfg.time)+range("phDmg","Enemy damage",1,3,1,cfg.damage)+"</div>"+
 '<canvas id="phCanvas" width="720" height="300" style="width:100%;max-width:720px;border-radius:14px;background:#0b2a4a;display:block"></canvas>'+
 '<p id="phHud"></p><div class="pad"><button type="button" class="btn" id="phPlay">Play physics level</button>'+
 '<button type="button" class="btn ghost" id="phLeft">◀</button><button type="button" class="btn ghost" id="phJumpBtn">Jump</button><button type="button" class="btn ghost" id="phRight">▶</button>'+
 '<button type="button" class="btn ghost" id="phSave">Save physics settings</button>'+
 '<button type="button" class="btn" id="phExport">Export playable game (HTML)</button></div><p class="msg" id="phMsg"></p>');
 if(!p)return;
 ["phGrav","phJump","phSpeed","phEnemy","phCoin","phLives","phTime","phDmg"].forEach(bindRange);
 function readCfg(){return{gravity:num("phGrav",0.55),jump:num("phJump",11),speed:num("phSpeed",3.2),enemy:num("phEnemy",1.2),coin:num("phCoin",25),lives:num("phLives",3),time:num("phTime",90),damage:num("phDmg",1)};}
 var cv=el("phCanvas"),x=cv.getContext("2d"),raf=null,keys={},st=null;
 var plats=[[0,262,720,38],[90,205,130,14],[300,160,130,14],[510,205,130,14],[380,105,110,14]];
 var coins=[[130,175],[350,130],[560,175],[425,75],[240,232],[650,232]];
 function start(){var c=readCfg();st={c:c,hx:30,hy:220,vx:0,vy:0,ground:false,score:0,lives:c.lives,t:c.time*60,coins:coins.map(function(q){return[q[0],q[1],false];}),foes:[[260,232,1],[560,232,-1]],over:false,win:false,inv:0};
  if(raf)cancelAnimationFrame(raf);loop();}
 function loop(){if(!st)return;step();draw();if(!st.over)raf=requestAnimationFrame(loop);}
 function step(){var c=st.c;st.vx=(keys.left?-c.speed:0)+(keys.right?c.speed:0);
  if(keys.jump&&st.ground){st.vy=-c.jump;st.ground=false;}
  st.vy+=c.gravity;st.hx+=st.vx;st.hy+=st.vy;st.ground=false;
  plats.forEach(function(q){if(st.hx+26>q[0]&&st.hx<q[0]+q[2]&&st.hy+30>=q[1]&&st.hy+30<=q[1]+18&&st.vy>=0){st.hy=q[1]-30;st.vy=0;st.ground=true;}});
  st.hx=Math.max(0,Math.min(694,st.hx));if(st.hy>300){st.lives--;st.hx=30;st.hy=220;st.vy=0;}
  st.coins.forEach(function(q){if(!q[2]&&Math.abs(st.hx+13-q[0])<24&&Math.abs(st.hy+15-q[1])<28){q[2]=true;st.score+=c.coin;}});
  if(st.inv>0)st.inv--;
  st.foes.forEach(function(f){f[0]+=f[2]*c.enemy;if(f[0]<180||f[0]>660)f[2]*=-1;
   if(st.inv===0&&Math.abs(st.hx-f[0])<26&&Math.abs(st.hy-f[1])<30){st.lives-=c.damage;st.inv=90;st.vy=-7;}});
  if(st.hx>665&&st.hy>200){st.win=true;st.over=true;st.score+=100;}
  st.t--;if(st.t<=0||st.lives<=0)st.over=true;
  el("phHud").innerHTML="<b>Score:</b> "+st.score+" · <b>Lives:</b> "+Math.max(0,st.lives)+" · <b>Time:</b> "+Math.max(0,Math.ceil(st.t/60))+(st.over?(st.win?" · 🏆 You Win!":" · Game Over"):"");
  if(st.over){var best=load("gadms_physics_best",0);if(st.score>best)store("gadms_physics_best",st.score);}}
 function draw(){x.clearRect(0,0,720,300);var g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,"#123a6b");g.addColorStop(1,"#0a7d4f");x.fillStyle=g;x.fillRect(0,0,720,300);
  x.fillStyle="#14532d";plats.forEach(function(q){x.fillRect(q[0],q[1],q[2],q[3]);});
  x.font="24px serif";st.coins.forEach(function(q){if(!q[2])x.fillText("🪙",q[0]-12,q[1]+8);});
  st.foes.forEach(function(f){x.fillText("👾",f[0],f[1]+24);});
  x.fillText("🚪",672,256);if(st.inv%10<7)x.fillText("🦸",st.hx,st.hy+26);}
 document.addEventListener("keydown",function(e){if(!st||st.over)return;if(e.key==="ArrowLeft")keys.left=true;if(e.key==="ArrowRight")keys.right=true;if(e.key==="ArrowUp"||e.key===" "){keys.jump=true;e.preventDefault();}});
 document.addEventListener("keyup",function(e){if(e.key==="ArrowLeft")keys.left=false;if(e.key==="ArrowRight")keys.right=false;if(e.key==="ArrowUp"||e.key===" ")keys.jump=false;});
 function hold(id,k){var b=el(id);b.addEventListener("pointerdown",function(){keys[k]=true;});b.addEventListener("pointerup",function(){keys[k]=false;});b.addEventListener("pointerleave",function(){keys[k]=false;});}
 hold("phLeft","left");hold("phRight","right");hold("phJumpBtn","jump");
 el("phPlay").addEventListener("click",start);
 el("phSave").addEventListener("click",function(){store("gadms_physics",readCfg());el("phMsg").textContent="Physics settings saved on this device.";});
 el("phExport").addEventListener("click",function(){var c=readCfg();store("gadms_physics",c);
  var html="<!DOCTYPE html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>My GADMS Game</title></head><body style='font-family:system-ui;text-align:center;background:#0b2a4a;color:#fff'><h1>My GADMS Game</h1><p id=hud></p><canvas id=cv width=720 height=300 style='max-width:96vw;background:#123a6b;border-radius:14px'></canvas><p>Arrow keys / touch buttons</p><button id=L>◀</button> <button id=J>Jump</button> <button id=R>▶</button><script>var C="+JSON.stringify(c)+";"+
  "var cv=document.getElementById('cv'),x=cv.getContext('2d'),keys={},plats=[[0,262,720,38],[90,205,130,14],[300,160,130,14],[510,205,130,14],[380,105,110,14]],coins=[[130,175,0],[350,130,0],[560,175,0],[425,75,0],[240,232,0],[650,232,0]],foes=[[260,232,1],[560,232,-1]],hx=30,hy=220,vy=0,ground=0,score=0,lives=C.lives,t=C.time*60,over=0,win=0,inv=0;"+
  "function loop(){var vx=(keys.l?-C.speed:0)+(keys.r?C.speed:0);if(keys.j&&ground){vy=-C.jump;ground=0;}vy+=C.gravity;hx+=vx;hy+=vy;ground=0;plats.forEach(function(q){if(hx+26>q[0]&&hx<q[0]+q[2]&&hy+30>=q[1]&&hy+30<=q[1]+18&&vy>=0){hy=q[1]-30;vy=0;ground=1;}});hx=Math.max(0,Math.min(694,hx));coins.forEach(function(q){if(!q[2]&&Math.abs(hx+13-q[0])<24&&Math.abs(hy+15-q[1])<28){q[2]=1;score+=C.coin;}});if(inv>0)inv--;foes.forEach(function(f){f[0]+=f[2]*C.enemy;if(f[0]<180||f[0]>660)f[2]*=-1;if(!inv&&Math.abs(hx-f[0])<26&&Math.abs(hy-f[1])<30){lives-=C.damage;inv=90;vy=-7;}});if(hx>665&&hy>200){win=1;over=1;score+=100;}t--;if(t<=0||lives<=0)over=1;"+
  "x.clearRect(0,0,720,300);x.fillStyle='#14532d';plats.forEach(function(q){x.fillRect(q[0],q[1],q[2],q[3]);});x.font='24px serif';coins.forEach(function(q){if(!q[2])x.fillText('🪙',q[0]-12,q[1]+8);});foes.forEach(function(f){x.fillText('👾',f[0],f[1]+24);});x.fillText('🚪',672,256);x.fillText('🦸',hx,hy+26);document.getElementById('hud').textContent='Score '+score+' · Lives '+Math.max(0,lives)+' · Time '+Math.max(0,Math.ceil(t/60))+(over?(win?' · You Win!':' · Game Over'):'');if(!over)requestAnimationFrame(loop);}"+
  "addEventListener('keydown',function(e){if(e.key==='ArrowLeft')keys.l=1;if(e.key==='ArrowRight')keys.r=1;if(e.key==='ArrowUp'||e.key===' ')keys.j=1;});addEventListener('keyup',function(e){if(e.key==='ArrowLeft')keys.l=0;if(e.key==='ArrowRight')keys.r=0;if(e.key==='ArrowUp'||e.key===' ')keys.j=0;});"+
  "[['L','l'],['R','r'],['J','j']].forEach(function(p){var b=document.getElementById(p[0]);b.onpointerdown=function(){keys[p[1]]=1;};b.onpointerup=b.onpointerleave=function(){keys[p[1]]=0;};});loop();<\/script></body></html>";
  dl("my-gadms-game.html",html,"text/html");el("phMsg").textContent="Playable game file downloaded. Open it in any browser.";});
 start();
}

/* ---------- APP: screens / data / forms builder ---------- */
function appStudio(){
 var app=load("gadms_app_studio",{name:"My App",screens:[{name:"Home",items:["Welcome","Shop now","Featured products"]},{name:"Orders",items:["Order list","Track order"]},{name:"Profile",items:["Name","Phone","Save"]}],fields:["name","phone","address"]});
 var cur=0;
 var p=panel("App Studio — Screens, Data & Forms","Add screens and items, set your data fields, preview on the phone, then export a working app file and a developer blueprint.",
 '<div class="row">'+field("App name",'<input id="asName" value="'+esc(app.name)+'">')+field("New screen name",'<input id="asScreen" placeholder="e.g. Checkout">')+
 '<button type="button" class="btn" id="asAddScreen">Add screen</button></div>'+
 '<div class="row" id="asTabs"></div>'+
 '<div class="row">'+field("New item on this screen",'<input id="asItem" placeholder="e.g. Pay now">')+
 '<button type="button" class="btn ghost" id="asAddItem">Add item</button>'+
 '<button type="button" class="btn ghost" id="asDelScreen">Delete screen</button></div>'+
 field("Data fields (comma separated)",'<input id="asFields" value="'+esc(app.fields.join(", "))+'">')+
 '<div class="phone"><div class="scr" id="asPreview"></div><div class="bar" id="asBar"></div></div>'+
 '<div class="pad"><button type="button" class="btn" id="asSave">Save app</button>'+
 '<button type="button" class="btn" id="asExport">Export working app (HTML)</button>'+
 '<button type="button" class="btn ghost" id="asBlueprint">Export developer blueprint (JSON)</button></div>'+
 '<p class="msg" id="asMsg"></p><p><span class="badge soon">Coming Soon</span> <span>Android/iOS store builds and push notifications open in the company phase.</span></p>');
 if(!p)return;
 function sync(){app.name=val("asName")||"My App";app.fields=val("asFields").split(",").map(function(s){return s.trim();}).filter(Boolean);}
 function draw(){sync();if(cur>=app.screens.length)cur=0;var s=app.screens[cur]||{name:"Home",items:[]};
  el("asTabs").innerHTML=app.screens.map(function(q,i){return '<button type="button" class="btn '+(i===cur?"":"ghost")+'" data-as-tab="'+i+'">'+esc(q.name)+"</button>";}).join("");
  el("asTabs").querySelectorAll("[data-as-tab]").forEach(function(b){b.addEventListener("click",function(){cur=+b.getAttribute("data-as-tab");draw();});});
  el("asPreview").innerHTML="<h3>"+esc(app.name)+"</h3><h4>"+esc(s.name)+"</h4>"+s.items.map(function(it,i){return '<div class="card" style="margin:8px 0"><b>'+esc(it)+'</b> <button type="button" class="btn ghost" data-as-del="'+i+'">Delete</button></div>';}).join("")+
   app.fields.map(function(f){return '<label>'+esc(f)+'</label><input placeholder="'+esc(f)+'">';}).join("")+'<button type="button" class="btn">Submit</button>';
  el("asPreview").querySelectorAll("[data-as-del]").forEach(function(b){b.addEventListener("click",function(){s.items.splice(+b.getAttribute("data-as-del"),1);draw();});});
  el("asBar").innerHTML=app.screens.map(function(q,i){return '<button type="button" class="'+(i===cur?"on":"")+'" data-as-bar="'+i+'">'+esc(q.name)+"</button>";}).join("");
  el("asBar").querySelectorAll("[data-as-bar]").forEach(function(b){b.addEventListener("click",function(){cur=+b.getAttribute("data-as-bar");draw();});});}
 el("asAddScreen").addEventListener("click",function(){var n=val("asScreen").trim();if(!n)return;app.screens.push({name:n,items:[]});cur=app.screens.length-1;el("asScreen").value="";draw();});
 el("asAddItem").addEventListener("click",function(){var n=val("asItem").trim();if(!n||!app.screens[cur])return;app.screens[cur].items.push(n);el("asItem").value="";draw();});
 el("asDelScreen").addEventListener("click",function(){if(app.screens.length<=1)return;app.screens.splice(cur,1);cur=0;draw();});
 el("asName").addEventListener("input",draw);el("asFields").addEventListener("input",draw);
 el("asSave").addEventListener("click",function(){sync();store("gadms_app_studio",app);el("asMsg").textContent="App saved on this device.";});
 el("asBlueprint").addEventListener("click",function(){sync();store("gadms_app_studio",app);
  dl("app-blueprint.json",JSON.stringify({app:app.name,version:1,screens:app.screens,dataFields:app.fields,navigation:app.screens.map(function(s){return s.name;}),storeBuilds:"Coming Soon"},null,2),"application/json");
  el("asMsg").textContent="Developer blueprint downloaded.";});
 el("asExport").addEventListener("click",function(){sync();store("gadms_app_studio",app);
  var html="<!DOCTYPE html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>"+esc(app.name)+"</title><style>body{font-family:system-ui;margin:0;background:#f2f7f4}header{background:#0a7d4f;color:#fff;padding:16px}.card{background:#fff;margin:12px;padding:14px;border-radius:12px}nav{position:fixed;bottom:0;left:0;right:0;background:#fff;display:flex;justify-content:space-around;padding:10px;border-top:1px solid #ddd}nav button{border:0;background:none;font-weight:700}input{width:92%;padding:10px;margin:6px 0}button.go{background:#0a7d4f;color:#fff;border:0;padding:12px 18px;border-radius:10px}</style></head><body><header><h2>"+esc(app.name)+"</h2></header><main id=m style='padding-bottom:80px'></main><nav id=n></nav><script>var APP="+JSON.stringify(app)+",cur=0;"+
  "function draw(){var s=APP.screens[cur];document.getElementById('m').innerHTML='<div class=card><h3>'+s.name+'</h3>'+s.items.map(function(i){return '<p><b>'+i+'</b></p>';}).join('')+APP.fields.map(function(f){return '<label>'+f+'</label><input id=f_'+f+' placeholder='+f+'>';}).join('')+'<button class=go onclick=submitForm()>Submit</button><p id=msg></p></div>';document.getElementById('n').innerHTML=APP.screens.map(function(q,i){return '<button onclick=\"cur='+i+';draw()\">'+q.name+'</button>';}).join('');}"+
  "function submitForm(){var d={};for(var i=0;i<APP.fields.length;i++){var f=APP.fields[i],v=document.getElementById('f_'+f).value.trim();if(!v){document.getElementById('msg').textContent='Please fill: '+f;return;}d[f]=v;}var all=JSON.parse(localStorage.getItem('submissions')||'[]');all.push(d);localStorage.setItem('submissions',JSON.stringify(all));document.getElementById('msg').textContent='Saved. Total submissions: '+all.length;}draw();<\/script></body></html>";
  dl("my-gadms-app.html",html,"text/html");el("asMsg").textContent="Working app file downloaded. Open it in any browser.";});
 draw();
}

/* ---------- CHARACTER stat lab ---------- */
function charLab(){
 var p=panel("Character Stat Lab & Balance","Set stats and ability, check balance score, save to roster and download a player card.",
 '<div class="row">'+field("Character name",'<input id="clName" value="Hero One">')+
 field("Role",'<select id="clRole"><option>Hero</option><option>Striker</option><option>Defender</option><option>Goalkeeper</option><option>Fighter</option><option>Support</option></select>')+
 field("Special ability",'<input id="clAbility" value="Power shot">')+"</div>"+
 '<div class="row">'+range("clAtk","Attack",1,99,1,72)+range("clDef","Defence",1,99,1,64)+range("clSpd","Speed",1,99,1,78)+range("clSta","Stamina",1,99,1,70)+"</div>"+
 '<div id="clOut"></div><div class="pad"><button type="button" class="btn" id="clCalc">Check balance</button>'+
 '<button type="button" class="btn ghost" id="clSave">Save to roster</button>'+
 '<button type="button" class="btn ghost" id="clCard">Download player card (PNG)</button></div><p class="msg" id="clMsg"></p>');
 if(!p)return;["clAtk","clDef","clSpd","clSta"].forEach(bindRange);
 function stats(){var a=num("clAtk"),d=num("clDef"),s=num("clSpd"),t=num("clSta");var ov=Math.round((a+d+s+t)/4);
  var spread=Math.max(a,d,s,t)-Math.min(a,d,s,t);var bal=Math.max(0,100-spread);
  return{a:a,d:d,s:s,t:t,ov:ov,bal:bal,rarity:ov>=85?"Legend":ov>=75?"Epic":ov>=65?"Rare":"Common"};}
 function calc(){var q=stats();el("clOut").innerHTML=kpis([["Overall",q.ov],["Balance score",q.bal],["Rarity",q.rarity],["Weakest stat",Math.min(q.a,q.d,q.s,q.t)]]);return q;}
 el("clCalc").addEventListener("click",calc);
 el("clSave").addEventListener("click",function(){var q=calc();var r=load("gadms_roster",[]);
  r.push({n:val("clName")||"Hero",r:val("clRole"),ov:q.ov,atk:q.a,def:q.d,spd:q.s,sta:q.t,ability:val("clAbility")});
  store("gadms_roster",r);el("clMsg").textContent="Saved to roster on this device.";});
 el("clCard").addEventListener("click",function(){var q=calc();var cv=document.createElement("canvas");cv.width=600;cv.height=840;var x=cv.getContext("2d");
  var g=x.createLinearGradient(0,0,0,840);g.addColorStop(0,"#0a7d4f");g.addColorStop(1,"#0b2a4a");x.fillStyle=g;x.fillRect(0,0,600,840);
  x.fillStyle="#fff";x.textAlign="center";x.font="bold 54px system-ui";x.fillText(val("clName")||"Hero",300,110);
  x.font="30px system-ui";x.fillText(val("clRole")+" · "+q.rarity,300,165);x.font="150px serif";x.fillText("🦸",300,360);
  x.font="bold 90px system-ui";x.fillText(String(q.ov),300,500);x.font="28px system-ui";
  x.fillText("Attack "+q.a+"   Defence "+q.d,300,580);x.fillText("Speed "+q.s+"   Stamina "+q.t,300,630);
  x.fillText(val("clAbility"),300,700);x.font="22px system-ui";x.fillText("GADMS by Branleash",300,780);
  cv.toBlob(function(b){dl("player-card.png",b);});});
 calc();
}

/* ---------- GRAPHICS scene maker ---------- */
function sceneMaker(){
 var p=panel("Scene & Banner Maker","Pick a scene, colours and headline. Download in store and social sizes.",
 '<div class="row">'+field("Headline",'<input id="scHead" value="Play My New Game">')+
 field("Scene",'<select id="scScene"><option value="city">City</option><option value="forest">Forest</option><option value="space">Space</option><option value="stadium">Stadium</option></select>')+
 field("Main colour",'<input id="scColor" type="color" value="#0a7d4f">')+"</div>"+
 '<canvas id="scCanvas" width="1080" height="608" style="width:100%;max-width:720px;border-radius:14px;display:block"></canvas>'+
 '<div class="pad"><button type="button" class="btn" id="scDraw">Preview scene</button>'+
 '<button type="button" class="btn ghost" id="scDl">Download PNG set</button></div><p class="msg" id="scMsg"></p>');
 if(!p)return;
 function drawOn(cv,w,h){cv.width=w;cv.height=h;var x=cv.getContext("2d");var col=val("scColor")||"#0a7d4f";var sc=val("scScene");
  var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0b2a4a");g.addColorStop(1,col);x.fillStyle=g;x.fillRect(0,0,w,h);
  x.font=Math.round(h*0.28)+"px serif";x.textAlign="center";
  var icons={city:"🏙️ 🚗 🌆",forest:"🌲 🦊 🌳",space:"🚀 🪐 ⭐",stadium:"🏟️ ⚽ 🏆"};
  x.fillText(icons[sc]||icons.city,w/2,h*0.52);
  x.fillStyle="#fff";x.font="bold "+Math.round(h*0.09)+"px system-ui";
  x.fillText(val("scHead")||"Play My New Game",w/2,h*0.78);
  x.font=Math.round(h*0.045)+"px system-ui";x.fillText("GADMS by Branleash",w/2,h*0.9);}
 el("scDraw").addEventListener("click",function(){drawOn(el("scCanvas"),1080,608);});
 el("scDl").addEventListener("click",function(){[[1080,1080,"square"],[1080,1920,"story"],[1200,628,"banner"],[1024,500,"store"]].forEach(function(s,i){
   var cv=document.createElement("canvas");drawOn(cv,s[0],s[1]);
   setTimeout(function(){cv.toBlob(function(b){dl("scene-"+s[2]+"-"+s[0]+"x"+s[1]+".png",b);});},i*350);});
  el("scMsg").textContent="PNG set downloading: square, story, banner and store sizes.";});
 drawOn(el("scCanvas"),1080,608);
}

/* ---------- ECONOMY + cohort ---------- */
function economySim(){
 var p=panel("Economy & Cohort Simulator","Daily users, conversion, ads and retention together — 30 and 90 day projection before you spend.",
 '<div class="row">'+field("Daily active users",'<input id="ecDau" type="number" value="1000">')+
 field("Paying conversion %",'<input id="ecConv" type="number" value="3" step="0.1">')+
 field("Average purchase ($)",'<input id="ecPrice" type="number" value="4.99" step="0.01">')+
 field("Ad revenue per user per day ($)",'<input id="ecAds" type="number" value="0.02" step="0.001">')+"</div>"+
 '<div class="row">'+field("Day 1 retention %",'<input id="ecR1" type="number" value="35">')+
 field("Day 7 retention %",'<input id="ecR7" type="number" value="15">')+
 field("Day 30 retention %",'<input id="ecR30" type="number" value="7">')+
 field("Cost per install ($)",'<input id="ecCpi" type="number" value="0.50" step="0.01">')+"</div>"+
 '<button type="button" class="btn" id="ecCalc">Calculate projection</button><div id="ecOut"></div>'+
 '<p><span class="badge soon">Coming Soon</span> <span>Live ads and in-app purchases open in the company phase. This is a planning estimate, not a promise.</span></p>');
 if(!p)return;
 function calc(){var dau=num("ecDau"),conv=num("ecConv")/100,price=num("ecPrice"),ads=num("ecAds");
  var daily=dau*conv*price+dau*ads;var arpdau=dau?daily/dau:0;
  var lifeDays=1+num("ecR1")/100*6+num("ecR7")/100*23+num("ecR30")/100*60;
  var ltv=arpdau*lifeDays;var cpi=num("ecCpi");
  el("ecOut").innerHTML=kpis([["Revenue per day","$"+daily.toFixed(2)],["30 day projection","$"+(daily*30).toFixed(2)],
   ["90 day projection","$"+(daily*90).toFixed(2)],["Lifetime value per user","$"+ltv.toFixed(2)],
   ["Install cost payback",cpi>0&&ltv>=cpi?"Yes":"Not yet"],["LTV to install cost",cpi>0?(ltv/cpi).toFixed(2)+"x":"—"]])+
   "<table><tr><th>Cohort day</th><th>Users left</th></tr>"+
   [[1,num("ecR1")],[7,num("ecR7")],[30,num("ecR30")]].map(function(r){return "<tr><td>Day "+r[0]+"</td><td>"+Math.round(dau*r[1]/100)+"</td></tr>";}).join("")+"</table>";}
 el("ecCalc").addEventListener("click",calc);calc();
}

/* ---------- RELEASE GATE ---------- */
function releaseGate(){
 var p=panel("Release Gate — QA Before Launch","Checks your saved level, physics, app screens and listing together. Fix blockers before you submit anywhere.",
 '<button type="button" class="btn" id="rgRun">Run release checks</button> '+
 '<button type="button" class="btn ghost" id="rgDl">Download QA report</button><div id="rgOut"></div>');
 if(!p)return;var last=[];
 function run(){var cells=load("gadms_level",[]);var levels=load("gadms_levels",[]);
  var app=load("gadms_app_studio",null);var phys=load("gadms_physics",null);var roster=load("gadms_roster",[]);
  var checks=[
   ["Level has a hero",cells.indexOf("🦸")>=0],
   ["Level has a door (goal)",cells.indexOf("🚪")>=0],
   ["Level has coins to collect",cells.filter(function(c){return c==="🪙";}).length>=3],
   ["Saved level library is not empty",levels.length>0],
   ["Physics settings saved",!!phys],
   ["App has at least 3 screens",!!app&&app.screens&&app.screens.length>=3],
   ["App data fields set",!!app&&app.fields&&app.fields.length>0],
   ["Character roster is not empty",roster.length>0]];
  last=checks;var passed=checks.filter(function(c){return c[1];}).length;
  var score=Math.round(passed/checks.length*100);
  el("rgOut").innerHTML=kpis([["Release score",score+"%"],["Checks passed",passed+" / "+checks.length],
   ["Blockers left",checks.length-passed],["Ready to submit",score===100?"Yes":"Not yet"]])+
   "<table>"+checks.map(function(c){return "<tr><td>"+esc(c[0])+"</td><td>"+(c[1]?"✅":"❌")+"</td></tr>";}).join("")+"</table>"+
   '<p><span class="badge soon">Coming Soon</span> <span>Store publishing and cloud builds open in the company phase.</span></p>';
  return score;}
 el("rgRun").addEventListener("click",run);
 el("rgDl").addEventListener("click",function(){var s=run();
  dl("gadms-qa-report.txt","GADMS Release Gate\nScore: "+s+"%\n\n"+last.map(function(c){return (c[1]?"[x] ":"[ ] ")+c[0];}).join("\n")+"\n\nStore publishing: Coming Soon (company phase)\n");});
 run();
}

var PAGES={"builder.html":gameStudio,"play.html":gameStudio,"apps.html":appStudio,
 "characters.html":charLab,"graphics.html":sceneMaker,"monetisation.html":economySim,
 "reports.html":economySim,"builds.html":releaseGate,"publishing.html":releaseGate};
function init(){if(PAGES[page]&&(document.querySelector(".main")||document.querySelector(".wrap"))&&!document.querySelector(".v36-panel"))PAGES[page]();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
