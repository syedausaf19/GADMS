// GADMS v7 Ship Studio — protocol execution (analysis -> competition PHD ->
// customer demand/gaps -> plan -> execution). Browser-real: export a playable
// single-file HTML5 game/app, store kit, total-cost planner, local
// leaderboard + backup/restore, 30-day launch plan. Store publishing, cloud
// builds, push, ads/IAP and multiplayer stay honest Coming Soon.
(function () {
  "use strict";
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function download(name, content, type) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }
  function slug(s) { return String(s || "my-game").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-game"; }

  /* Pure helpers (also unit-tested) */
  function costPlan(o) {
    var storeFees = (o.play ? 25 : 0) + (o.apple ? 99 : 0);
    var fixed = storeFees + (+o.backend || 0) * 12 + (+o.aiCredits || 0) + (+o.other || 0);
    var ua = (+o.installs || 0) * (+o.cpi || 0);
    var totalCost = fixed + ua;
    var iap = (+o.installs || 0) * ((+o.conv || 0) / 100) * (+o.price || 0);
    var ads = (+o.installs || 0) * (+o.adPerUser || 0);
    var gross = iap + ads;
    var net = gross * 0.85 - totalCost; // store commission estimate 15%
    var perInstall = (+o.conv || 0) / 100 * (+o.price || 0) * 0.85 + (+o.adPerUser || 0) * 0.85 - (+o.cpi || 0);
    var breakEven = perInstall > 0 ? Math.ceil(fixed / perInstall) : null;
    return { storeFees: storeFees, fixed: fixed, ua: ua, totalCost: totalCost, gross: gross, net: net, breakEven: breakEven };
  }
  function storeListing(o) {
    var kw = (o.keywords || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    return {
      title: (o.name || "My Game").slice(0, 30),
      short: ((o.name || "My Game") + " — " + (o.genre || "fun") + " game. Play free, beat your best score!").slice(0, 80),
      full: (o.name || "My Game") + " is a " + (o.genre || "fun") + " game made with GADMS by Branleash.\n\n" +
        "• Easy to play, hard to master\n• Works on low-end Android phones\n• No account needed to start\n• New levels and events coming soon\n\n" +
        (o.about || "Made for players who love quick, fun sessions.") + "\n\nKeywords: " + kw.join(", "),
      privacy: "Privacy Policy — " + (o.name || "My Game") + "\n\nWe collect only the data needed to run the game (scores and settings on your device). " +
        "We do not sell personal data. Ads and in-app purchases, when enabled, are handled by the store and ad provider under their policies. " +
        "Contact: " + (o.email || "support@example.com") + ". You may request deletion of your data at any time by email."
    };
  }
  function launchPlan(name, genre) {
    var lines = ["# 30-Day Launch Plan — " + name + " (" + genre + ")", "",
      "Week 1 — Build & test", "- Finish first playable version in GADMS", "- Playtest with 5-10 people (family, friends, WhatsApp group)", "- Fix the top 3 problems they report", "",
      "Week 2 — Store kit", "- Generate listing, privacy policy and screenshots in Ship Studio", "- Create Google Play ($25 once) / Apple ($99/year) developer account", "- Prepare icon, feature graphic and short trailer with SCCMS", "",
      "Week 3 — Soft launch", "- Publish web link first, share on WhatsApp and social via Branleash", "- Collect reviews, watch where players stop", "- One update fixing the biggest drop-off", "",
      "Week 4 — Grow", "- Run a small test campaign with full calculation and approval first", "- Add one event / reward for returning players", "- Decide from real numbers: scale, improve, or next game", "",
      "Rule: calculation first, approval always. Never spend on ads before the game retains players."];
    return lines.join("\n");
  }
  window.GADMS7 = { costPlan: costPlan, storeListing: storeListing, launchPlan: launchPlan, slug: slug };

  /* Standalone exported game (single HTML file, works offline) */
  function exportedGame(cfg) {
    var title = esc(cfg.name), hero = cfg.hero || "🏃", color = cfg.color || "#0a7d4f", diff = +cfg.difficulty || 1;
    var engine = [
      "var c=document.getElementById('g'),x=c.getContext('2d'),W=c.width=640,H=c.height=360,score=0,lives=3,over=false,keys={},frame=0;",
      "var genre=" + JSON.stringify(cfg.genre) + ",hero=" + JSON.stringify(hero) + ",diff=" + diff + ";",
      "var S={y:300,vy:0,obs:[],coins:[],t:0,lane:1,cx:320,cars:[],shots:[],foes:[],px:40,py:280,grid:[],sel:null,moves:20,qi:0,qscore:0,tcoins:0,tper:1,tauto:0,tgoal:500,paused:false};",
      "var QUIZ=[['Capital of Pakistan?',['Karachi','Islamabad','Lahore','Peshawar'],1],['2 + 2 = ?',['3','4','5','6'],1],['Which is a fruit?',['Car','Apple','Chair','Book'],1],['Water boils at?',['50C','80C','100C','120C'],2],['Largest planet?',['Mars','Earth','Jupiter','Venus'],2]];var icons=['🍎','🍌','🍇','🍓','🍊'];for(var i=0;i<36;i++)S.grid.push(Math.floor(Math.random()*5));",
      "function hud(){document.getElementById('hud').textContent='Score '+score+'  Lives '+lives+(over?'  — Game Over, tap Restart':'');}",
      "function end(){over=true;var b=+localStorage.getItem('best')||0;if(score>b)localStorage.setItem('best',score);hud();}",
      "function clearM(silent){var g=S.grid,hit={},r,cc,i;for(r=0;r<6;r++)for(cc=0;cc<4;cc++){i=r*6+cc;if(g[i]===g[i+1]&&g[i]===g[i+2])hit[i]=hit[i+1]=hit[i+2]=1;}for(cc=0;cc<6;cc++)for(r=0;r<4;r++){i=r*6+cc;if(g[i]===g[i+6]&&g[i]===g[i+12])hit[i]=hit[i+6]=hit[i+12]=1;}var n=Object.keys(hit).length;if(!n)return 0;if(!silent)score+=n*10;Object.keys(hit).forEach(function(k){g[k]=Math.floor(Math.random()*5);});return n+clearM(silent);}",
      "clearM(true);",
      "c.onclick=function(ev){if(genre==='tycoon'&&!over){var r1=c.getBoundingClientRect();var mx=(ev.clientX-r1.left)/r1.width*640,my=(ev.clientY-r1.top)/r1.height*360;if(my>258&&mx<300&&S.tcoins>=50){S.tcoins-=50;S.tauto++;}else if(my>258&&mx>=340&&S.tcoins>=80){S.tcoins-=80;S.tper++;}else S.tcoins+=S.tper;score=Math.floor(S.tcoins);if(S.tcoins>=S.tgoal)end();hud();return;}if(genre==='quiz'&&!over){var r0=c.getBoundingClientRect();var yy=(ev.clientY-r0.top)/r0.height*360;var idx=Math.floor((yy-150)/46);if(idx>=0&&idx<4){if(idx===QUIZ[S.qi][2]){score+=20;}else{lives--;}S.qi++;if(S.qi>=QUIZ.length||lives<=0)end();hud();}return;}if(genre!=='puzzle'||over)return;var r=c.getBoundingClientRect();var cc=Math.floor((ev.clientX-r.left)/r.width*6),rr=Math.floor((ev.clientY-r.top)/r.height*6);if(cc<0||cc>5||rr<0||rr>5)return;var i=rr*6+cc;if(S.sel==null){S.sel=i;return;}var a=S.sel;S.sel=null;if(Math.abs(a-i)!==1&&Math.abs(a-i)!==6)return;var t=S.grid[a];S.grid[a]=S.grid[i];S.grid[i]=t;if(!clearM(false)){t=S.grid[a];S.grid[a]=S.grid[i];S.grid[i]=t;}else{S.moves--;if(S.moves<=0)end();}hud();};",
      "function step(){requestAnimationFrame(step);if(over||S.paused){draw();return;}frame++;if(genre==='tycoon'){if(++S.t%60===0)S.tcoins+=S.tauto;score=Math.floor(S.tcoins);if(S.tcoins>=S.tgoal)end();draw();hud();return;}var sp=(4+diff)+Math.min(4,frame/900);",
      "if(genre==='runner'){S.vy+=0.7;S.y+=S.vy;if(S.y>=300){S.y=300;S.vy=0;}if((keys.up||keys.action)&&S.y>=300)S.vy=-13;if(++S.t%Math.max(38,80-diff*12)===0)S.obs.push(660);if(S.t%45===0)S.coins.push([660,190+Math.random()*90]);S.obs=S.obs.map(function(o){return o-sp;}).filter(function(o){return o>-40;});S.coins=S.coins.map(function(o){return[o[0]-sp,o[1]];}).filter(function(o){return o[0]>-40;});S.obs.forEach(function(o){if(Math.abs(o-90)<26&&S.y>262){lives--;S.obs=S.obs.filter(function(q){return q!==o;});if(lives<=0)end();}});S.coins=S.coins.filter(function(o){if(Math.abs(o[0]-90)<30&&Math.abs(o[1]-S.y)<44){score+=10;return false;}return true;});if(frame%30===0)score++;}",
      "else if(genre==='racing'){if(keys.left&&S.lane>0){S.lane--;keys.left=false;}if(keys.right&&S.lane<2){S.lane++;keys.right=false;}S.cx+=((170+S.lane*150)-S.cx)*0.2;if(++S.t%Math.max(34,70-diff*10)===0)S.cars.push([170+Math.floor(Math.random()*3)*150,-60]);S.cars=S.cars.map(function(o){return[o[0],o[1]+sp+2];}).filter(function(o){return o[1]<420;});S.cars.forEach(function(o){if(Math.abs(o[0]-S.cx)<44&&Math.abs(o[1]-300)<60){lives--;S.cars=S.cars.filter(function(q){return q!==o;});if(lives<=0)end();}});if(frame%20===0)score++;}",
      "else if(genre==='shooter'){if(keys.left)S.cx-=5;if(keys.right)S.cx+=5;S.cx=Math.max(30,Math.min(610,S.cx));if((keys.action||keys.up)&&frame%12===0)S.shots.push([S.cx,300]);if(++S.t%Math.max(30,64-diff*10)===0)S.foes.push([40+Math.random()*560,-30]);S.shots=S.shots.map(function(o){return[o[0],o[1]-8];}).filter(function(o){return o[1]>-20;});S.foes=S.foes.map(function(o){return[o[0],o[1]+2+diff*0.5];}).filter(function(o){if(o[1]>380){lives--;if(lives<=0)end();return false;}return true;});S.shots.forEach(function(s){S.foes=S.foes.filter(function(f){if(Math.abs(f[0]-s[0])<30&&Math.abs(f[1]-s[1])<30){score+=20;return false;}return true;});});}",
      "else if(genre==='platformer'){if(keys.left)S.px-=4;if(keys.right)S.px+=4;S.px=Math.max(20,Math.min(620,S.px));var plats=[[0,320,640],[110,262,120],[240,202,120],[380,262,120],[500,172,120]];S.vy+=0.6;S.py+=S.vy;plats.forEach(function(p){if(S.px>p[0]&&S.px<p[0]+p[2]&&S.py>=p[1]-6&&S.py<=p[1]+14&&S.vy>=0){S.py=p[1]-6;S.vy=0;}});if((keys.up||keys.action)&&S.vy===0)S.vy=-12;if(S.py>340){S.py=300;S.vy=0;}if(S.px>590&&S.py<200){score+=100;end();}if(frame%60===0)score++;}",
      "draw();hud();}",
      "function draw(){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#87ceeb');g.addColorStop(1,'#e8f7ee');x.fillStyle=g;x.fillRect(0,0,W,H);x.textAlign='center';",
      "if(genre==='tycoon'){x.fillStyle='#00332b';x.fillRect(0,0,W,H);x.fillStyle='#ffe082';x.font='bold 30px Arial';x.fillText('🏙️ City Tycoon',320,60);x.font='bold 26px Arial';x.fillText('Coins: '+Math.floor(S.tcoins)+' / '+S.tgoal,320,110);x.fillStyle='#ffd54f';x.beginPath();x.arc(320,182,46,0,7);x.fill();x.fillStyle='#4a2c00';x.font='bold 22px Arial';x.fillText('TAP',320,190);x.fillStyle='#fff';x.fillRect(60,268,230,44);x.fillRect(350,268,230,44);x.fillStyle='#00332b';x.font='bold 18px Arial';x.fillText('Buy auto · 50',175,296);x.fillText('Upgrade tap · 80',465,296);if(S.paused){x.fillStyle='#fff';x.font='bold 36px Arial';x.fillText('Paused',320,180);}return;}if(genre==='quiz'){x.fillStyle='#123';x.font='bold 26px Arial';if(S.qi<QUIZ.length){x.fillText(QUIZ[S.qi][0],320,110);x.font='22px Arial';QUIZ[S.qi][1].forEach(function(o,i){x.fillStyle='#fff';x.fillRect(170,150+i*46,300,38);x.fillStyle='#123';x.fillText(o,320,176+i*46);});}return;}if(genre==='puzzle'){x.font='40px Arial';for(var r=0;r<6;r++)for(var cc=0;cc<6;cc++){var i=r*6+cc;if(S.sel===i){x.fillStyle='rgba(10,125,79,.35)';x.fillRect(cc*106+8,r*58+4,92,52);}x.fillText(icons[S.grid[i]],cc*106+54,r*58+44);}x.fillStyle='#123';x.font='bold 16px Arial';x.fillText('Moves '+S.moves,320,352);return;}",
      "x.fillStyle='#3a7d44';x.fillRect(0,320,W,40);x.font='38px Arial';",
      "if(genre==='runner'){x.fillText(hero,90,S.y);S.obs.forEach(function(o){x.fillText('🌵',o,318);});S.coins.forEach(function(o){x.fillText('🪙',o[0],o[1]);});}",
      "if(genre==='racing'){x.fillStyle='#444';x.fillRect(90,0,460,H);x.fillStyle='#fff';[245,395].forEach(function(lx){for(var y=0;y<H;y+=44)x.fillRect(lx,y+(frame*4)%44,6,26);});x.font='44px Arial';x.fillText('🏎️',S.cx,316);S.cars.forEach(function(o){x.fillText('🚗',o[0],o[1]);});}",
      "if(genre==='shooter'){x.fillText('🚀',S.cx,330);S.foes.forEach(function(o){x.fillText('👾',o[0],o[1]);});x.fillStyle='#e33';S.shots.forEach(function(o){x.fillRect(o[0]-2,o[1]-12,4,14);});}",
      "if(genre==='platformer'){x.fillStyle='#8b5a2b';[[110,262,120],[240,202,120],[380,262,120],[500,172,120]].forEach(function(p){x.fillRect(p[0],p[1],p[2],14);});x.font='36px Arial';x.fillText(hero,S.px,S.py);x.fillText('🏆',600,160);}",
      "}",
      "addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')keys.left=true;if(k==='arrowright'||k==='d')keys.right=true;if(k==='arrowup'||k==='w')keys.up=true;if(k===' ')keys.action=true;if([' ','arrowup','arrowdown'].indexOf(k)>=0)e.preventDefault();});",
      "addEventListener('keyup',function(e){var k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')keys.left=false;if(k==='arrowright'||k==='d')keys.right=false;if(k==='arrowup'||k==='w')keys.up=false;if(k===' ')keys.action=false;});",
      "function press(k){keys[k]=true;setTimeout(function(){keys[k]=false;},180);}",
      "function shareScore(){var t='🎮 I scored '+score+' in '+document.title+'! Beat my best score 🏆';if(navigator.share)navigator.share({title:document.title,text:t});else if(navigator.clipboard){navigator.clipboard.writeText(t);alert('Share text copied!');}}",
      "hud();step();"
    ].join("\n");
    return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
      "<title>" + title + "</title><meta name=\"description\" content=\"" + title + " — play free in your browser, made with GADMS by Branleash.\">" +
      "<meta property=\"og:title\" content=\"" + title + "\"><meta property=\"og:description\" content=\"Play free — beat the best score!\"><style>body{font-family:Arial,sans-serif;text-align:center;background:#0b2a4a;color:#fff;margin:0;padding:16px}" +
      "canvas{max-width:96vw;height:auto;border-radius:14px;background:#87ceeb}button{background:" + color + ";color:#fff;border:0;border-radius:10px;padding:12px 18px;font-size:17px;margin:4px;cursor:pointer}</style></head><body>" +
      "<h1>" + hero + " " + title + "</h1><p id=\"hud\"></p><canvas id=\"g\" width=\"640\" height=\"360\"></canvas>" +
      "<div><button onclick=\"press('left')\">⬅️</button><button onclick=\"press('action')\">⬆️ Jump / Fire</button><button onclick=\"press('right')\">➡️</button>" +
      "<button onclick=\"S.paused=!S.paused\">⏸️ Pause</button><button onclick=\"location.reload()\">↻ Restart</button>" +
      "<button onclick=\"shareScore()\">📋 Share score</button></div>" +
      "<p>Best score: <span id=\"best\"></span> · Made with GADMS by Branleash</p>" +
      "<script>document.getElementById('best').textContent=localStorage.getItem('best')||0;\n" + engine + "<\/script></body></html>";
  }

  function exportedApp(cfg) {
    var items = (cfg.items || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    var cards = items.map(function (it, i) {
      var parts = it.split("|"); var name = esc(parts[0] || it), price = esc(parts[1] || "");
      return '<div class="card"><h3>' + name + '</h3><p>' + price + '</p><button onclick="add(' + i + ',\'' + name.replace(/'/g, "") + '\')">Add / Book</button></div>';
    }).join("");
    return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
      "<title>" + esc(cfg.name) + "</title><style>body{font-family:Arial,sans-serif;margin:0;background:#f4f7f5}header{background:" + (cfg.color || "#0a7d4f") +
      ";color:#fff;padding:22px;text-align:center}.card{background:#fff;margin:12px;padding:16px;border-radius:14px;box-shadow:0 2px 8px rgba(0,0,0,.08)}" +
      "button{background:" + (cfg.color || "#0a7d4f") + ";color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer}#cart{position:sticky;bottom:0;background:#123;color:#fff;padding:14px;text-align:center}</style></head><body>" +
      "<header><h1>" + esc(cfg.icon || "📱") + " " + esc(cfg.name) + "</h1><p>" + esc(cfg.tagline || "") + "</p></header>" + cards +
      "<div id=\"cart\">Cart / Bookings: <span id=\"n\">0</span> · <button onclick=\"checkout()\">Confirm</button></div>" +
      "<script>var cart=JSON.parse(localStorage.getItem('cart')||'[]');function draw(){document.getElementById('n').textContent=cart.length;}" +
      "function add(i,name){cart.push(name);localStorage.setItem('cart',JSON.stringify(cart));draw();alert(name+' added');}" +
      "function checkout(){if(!cart.length){alert('Cart is empty');return;}alert('Order received: '+cart.join(', '));cart=[];localStorage.removeItem('cart');draw();}draw();<\/script>" +
      "<p style=\"text-align:center;color:#567\">Made with GADMS by Branleash</p></body></html>";
  }
  window.GADMS7.exportedGame = exportedGame; window.GADMS7.exportedApp = exportedApp;

  /* ---------------- Ship Studio panel ---------------- */
  function el(id) { return document.getElementById(id); }
  function val(id) { var e = el(id); return e ? e.value : ""; }
  function num(id) { return parseFloat(val(id)) || 0; }
  function say(id, msg) { var e = el(id); if (e) e.innerHTML = msg; }

  function build() {
    var main = document.querySelector(".main") || document.body;
    if (el("gadmsShip")) return;
    var wrap = document.createElement("div");
    wrap.className = "panel"; wrap.id = "gadmsShip";
    wrap.innerHTML =
      "<h2>🚀 Ship Studio</h2>" +
      "<p>Export a real playable game or app file today. Store publishing, cloud builds, push, ads and payments stay <b>Coming Soon</b> until connected — never faked.</p>" +
      "<div class=\"row\" role=\"tablist\">" +
      ["🎮 Export Game", "📱 Export App", "🏪 Store Kit", "🧮 Cost & Profit", "🏆 Leaderboard & Backup", "🗓️ Launch Plan"].map(function (t, i) {
        return '<button class="btn' + (i ? " ghost" : "") + '" data-ship-tab="' + i + '">' + t + "</button>";
      }).join("") + "</div>" +

      '<div data-ship-page="0"><div class="row">' +
      '<label>Game name <input id="shipName" value="My Runner"></label>' +
      '<label>Genre <select id="shipGenre"><option value="runner">Runner</option><option value="platformer">Platformer</option><option value="puzzle">Puzzle</option><option value="racing">Racing</option><option value="shooter">Shooter</option><option value="quiz">Quiz</option><option value="tycoon">Tycoon</option></select></label>' +
      '<label>Hero <select id="shipHero"><option>🏃</option><option>🦸</option><option>🐰</option><option>🚀</option><option>🏎️</option><option>🍄</option></select></label>' +
      '<label>Colour <input type="color" id="shipColor" value="#0a7d4f"></label>' +
      '<label>Difficulty <select id="shipDiff"><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select></label></div>' +
      '<div class="row"><button class="btn" id="shipDlGame">⬇️ Download playable game (HTML5)</button>' +
      '<button class="btn ghost" id="shipShare">📋 Copy share text</button>' +
      '<a class="btn ghost" id="shipWa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=">💬 Share on WhatsApp</a></div>' +
      '<p id="shipGameMsg" class="msg"></p></div>' +

      '<div data-ship-page="1" style="display:none"><div class="row">' +
      '<label>App name <input id="appName" value="My Shop"></label>' +
      '<label>Tagline <input id="appTag" value="Order in one tap"></label>' +
      '<label>Icon <select id="appIcon"><option>🛒</option><option>🍔</option><option>📅</option><option>🎓</option><option>💪</option><option>🏪</option></select></label>' +
      '<label>Colour <input type="color" id="appColor" value="#0a7d4f"></label></div>' +
      '<label>Items (one per line, Name | Price)<br><textarea id="appItems" rows="5" style="width:100%">Burger | Rs 450\nPizza | Rs 1,200\nCold Drink | Rs 120</textarea></label>' +
      '<div class="row"><button class="btn" id="shipDlApp">⬇️ Download app file (HTML5)</button></div>' +
      '<p id="shipAppMsg" class="msg"></p></div>' +

      '<div data-ship-page="2" style="display:none"><div class="row">' +
      '<label>Game / app name <input id="kitName" value="My Runner"></label>' +
      '<label>Genre <input id="kitGenre" value="runner"></label>' +
      '<label>Keywords <input id="kitKw" value="runner, free game, offline"></label>' +
      '<label>Support email <input id="kitEmail" value="support@example.com"></label></div>' +
      '<div class="row"><button class="btn" id="kitMake">🏪 Generate store kit</button>' +
      '<button class="btn ghost" id="kitShot">🖼️ Download screenshot PNG</button></div>' +
      '<pre id="kitOut" style="white-space:pre-wrap"></pre></div>' +

      '<div data-ship-page="3" style="display:none"><p>Total cost before you start — no surprises. Store fees: Google Play $25 once, Apple $99/year.</p><div class="row">' +
      '<label><input type="checkbox" id="cpPlay" checked> Google Play</label>' +
      '<label><input type="checkbox" id="cpApple"> Apple</label>' +
      '<label>Backend $/month <input type="number" id="cpBackend" value="0"></label>' +
      '<label>AI credits $ <input type="number" id="cpAi" value="0"></label>' +
      '<label>Other cost $ <input type="number" id="cpOther" value="0"></label></div><div class="row">' +
      '<label>Installs <input type="number" id="cpInstalls" value="10000"></label>' +
      '<label>Cost per install $ <input type="number" id="cpCpi" value="0.10" step="0.01"></label>' +
      '<label>Buyers % <input type="number" id="cpConv" value="2" step="0.1"></label>' +
      '<label>Price $ <input type="number" id="cpPrice" value="2.99" step="0.01"></label>' +
      '<label>Ads $/user <input type="number" id="cpAds" value="0.05" step="0.01"></label></div>' +
      '<div class="row"><button class="btn" id="cpCalc">🧮 Calculate total</button></div><p id="cpOut" class="msg"></p></div>' +

      '<div data-ship-page="4" style="display:none"><div id="shipBoard"></div><div class="row">' +
      '<label>Player name <input id="shipPlayer" value=""></label>' +
      '<button class="btn ghost" id="shipSaveName">Save name</button>' +
      '<button class="btn" id="shipBackup">⬇️ Download backup (JSON)</button>' +
      '<label class="btn ghost">⬆️ Restore backup <input type="file" id="shipRestore" accept=".json" style="display:none"></label></div>' +
      '<p id="shipBoardMsg" class="msg"></p></div>' +

      '<div data-ship-page="5" style="display:none"><div class="row">' +
      '<label>Game / app name <input id="lpName" value="My Runner"></label>' +
      '<label>Genre <input id="lpGenre" value="runner"></label>' +
      '<button class="btn" id="lpMake">🗓️ Make 30-day launch plan</button></div>' +
      '<pre id="lpOut" style="white-space:pre-wrap"></pre></div>';
    main.appendChild(wrap);

    wrap.querySelectorAll("[data-ship-tab]").forEach(function (b) {
      b.onclick = function () {
        wrap.querySelectorAll("[data-ship-tab]").forEach(function (x) { x.classList.add("ghost"); });
        b.classList.remove("ghost");
        wrap.querySelectorAll("[data-ship-page]").forEach(function (p) { p.style.display = p.getAttribute("data-ship-page") === b.getAttribute("data-ship-tab") ? "" : "none"; });
        if (b.getAttribute("data-ship-tab") === "4") drawBoard();
      };
    });

    el("shipDlGame").onclick = function () {
      var cfg = { name: val("shipName"), genre: val("shipGenre"), hero: val("shipHero"), color: val("shipColor"), difficulty: val("shipDiff") };
      download(slug(cfg.name) + ".html", exportedGame(cfg), "text/html");
      store("gadms_ship_last", cfg);
      say("shipGameMsg", "✅ Game file downloaded. Open it in any browser — it plays offline. Android/iOS packaged builds: <b>Coming Soon</b>.");
    };
    function shareText() { return "🎮 Play " + val("shipName") + " — my new " + val("shipGenre") + " game made with GADMS by Branleash! Beat my best score 🏆"; }
    el("shipShare").onclick = function () {
      var t = shareText();
      if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function(){});
      el("shipWa").href = "https://wa.me/?text=" + encodeURIComponent(t);
      say("shipGameMsg", "📋 Share text ready: " + esc(t));
    };
    el("shipWa").onclick = function () { el("shipWa").href = "https://wa.me/?text=" + encodeURIComponent(shareText()); };

    el("shipDlApp").onclick = function () {
      var cfg = { name: val("appName"), tagline: val("appTag"), icon: val("appIcon"), color: val("appColor"), items: val("appItems") };
      download(slug(cfg.name) + "-app.html", exportedApp(cfg), "text/html");
      say("shipAppMsg", "✅ App file downloaded — cart/booking works and saves on the device. Store publishing: <b>Coming Soon</b>.");
    };

    el("kitMake").onclick = function () {
      var k = storeListing({ name: val("kitName"), genre: val("kitGenre"), keywords: val("kitKw"), email: val("kitEmail") });
      var text = "TITLE (30 chars): " + k.title + "\n\nSHORT DESCRIPTION (80 chars): " + k.short + "\n\nFULL DESCRIPTION:\n" + k.full + "\n\n---\n" + k.privacy;
      el("kitOut").textContent = text;
      download(slug(val("kitName")) + "-store-kit.txt", text);
    };
    el("kitShot").onclick = function () {
      var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920;
      var x = cv.getContext("2d"); var g = x.createLinearGradient(0, 0, 0, 1920);
      g.addColorStop(0, "#0b2a4a"); g.addColorStop(1, "#0a7d4f"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
      x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "220px Arial"; x.fillText("🎮", 540, 760);
      x.font = "bold 96px Arial"; x.fillText(val("kitName") || "My Game", 540, 980);
      x.font = "52px Arial"; x.fillText("Play free · Beat your best score", 540, 1080);
      x.font = "44px Arial"; x.fillText("Made with GADMS by Branleash", 540, 1780);
      cv.toBlob(function (b) { download(slug(val("kitName")) + "-screenshot.png", b); });
    };

    el("cpCalc").onclick = function () {
      var r = costPlan({ play: el("cpPlay").checked, apple: el("cpApple").checked, backend: num("cpBackend"), aiCredits: num("cpAi"), other: num("cpOther"),
        installs: num("cpInstalls"), cpi: num("cpCpi"), conv: num("cpConv"), price: num("cpPrice"), adPerUser: num("cpAds") });
      say("cpOut", "Store fees $" + r.storeFees.toFixed(2) + " · Fixed cost $" + r.fixed.toFixed(2) + " · Ads spend $" + r.ua.toFixed(2) +
        " · <b>Total cost $" + r.totalCost.toFixed(2) + "</b> · Expected gross $" + r.gross.toFixed(2) +
        " · <b>Net after 15% store commission: $" + r.net.toFixed(2) + "</b>" +
        (r.breakEven ? " · Break-even at about " + r.breakEven.toLocaleString() + " installs." : " · At these numbers each install loses money — improve price, buyers % or cost per install first.") +
        " Estimate only, not a guarantee.");
    };

    function drawBoard() {
      var stats = load("gadms_play_stats", {}), player = load("gadms_player_name", "");
      el("shipPlayer").value = player;
      var rows = Object.keys(stats).sort(function (a, b) { return stats[b].best - stats[a].best; }).map(function (g) {
        return "<tr><td>" + esc(g) + "</td><td>" + stats[g].plays + "</td><td><b>" + stats[g].best + "</b></td></tr>";
      }).join("");
      el("shipBoard").innerHTML = "<h3>🏆 Leaderboard (this device)</h3>" + (rows ?
        "<table><tr><th>Genre</th><th>Plays</th><th>Best score</th></tr>" + rows + "</table>" :
        "<p>No scores yet — play a template first.</p>") +
        "<p>Online leaderboards and cloud save: <b>Coming Soon</b>.</p>";
    }
    el("shipSaveName").onclick = function () { store("gadms_player_name", val("shipPlayer")); say("shipBoardMsg", "✅ Name saved."); };
    el("shipBackup").onclick = function () {
      var data = {};
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf("gadms") === 0) data[k] = localStorage.getItem(k); }
      download("gadms-backup.json", JSON.stringify({ app: "GADMS", version: 7, data: data }, null, 2), "application/json");
      say("shipBoardMsg", "✅ Backup downloaded. Keep it safe — device lost without backup means local data is lost.");
    };
    el("shipRestore").onchange = function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var parsed = JSON.parse(rd.result), data = parsed.data || {};
          Object.keys(data).forEach(function (k) { if (k.indexOf("gadms") === 0) localStorage.setItem(k, data[k]); });
          drawBoard(); say("shipBoardMsg", "✅ Backup restored.");
        } catch (e) { say("shipBoardMsg", "⚠️ That file is not a GADMS backup."); }
      };
      rd.readAsText(f);
    };

    el("lpMake").onclick = function () {
      var plan = launchPlan(val("lpName"), val("lpGenre"));
      el("lpOut").textContent = plan;
      download(slug(val("lpName")) + "-launch-plan.md", plan);
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
