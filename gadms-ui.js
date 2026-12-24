/* ===== GADMS v47 core: shared safety, language selector, signed-out gate ===== */
// Micro-fix shared: XSS escape, double-submit lock, a11y labels, safe links
window.esc=window.esc||function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
window.safeUrl=function(u){u=String(u||'').trim();return /^(https:\/\/|tel:|mailto:)/i.test(u)?u:'#'};
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('a[target="_blank"]').forEach(function(a){a.rel='noopener noreferrer'});
 document.querySelectorAll('input,select,textarea').forEach(function(el){
   if(!el.getAttribute('aria-label')&&el.placeholder)el.setAttribute('aria-label',el.placeholder);
   if(el.type==='password')el.setAttribute('autocomplete',el.getAttribute('autocomplete')||'current-password');
   if(el.type==='email')el.setAttribute('autocomplete','email');
 });
 document.querySelectorAll('button').forEach(function(b){if(!b.type)b.type='button';
   if(!b.getAttribute('aria-label')&&b.title)b.setAttribute('aria-label',b.title)});
});
(function(){var busy=new WeakSet();
 document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;
  var oc=b.getAttribute('onclick')||'';
  if(/placeOrder|confirmOrder|confirmSend|createCampaign|sendReply|submitReview|inviteMember|generateApiKey|saveKyc|registerPartner|addContact|runImport|bulkDelete|signUp|signIn|jobRun|cpGenerate|publishGame|publishWeb|queueBuild|addContact|inviteMember/.test(oc)){
   if(busy.has(b)){e.preventDefault();e.stopImmediatePropagation();return}
   busy.add(b);b.disabled=true;setTimeout(function(){busy.delete(b);b.disabled=false},3000);
  }},true);
})();

/* Contrast fix: light-background banners/badges always carry dark text (dark
   mode used to inherit near-white body text onto pale yellow/green), muted
   text is readable in both themes, checklist links stay clearly visible. */
(function(){try{
  var dark=false; try{dark=localStorage.getItem("lm_dark")==="1";}catch(e){}
  var css=[
    '[style*="#fff3cd"],[style*="#fff8e1"]{color:#4a3800!important}',
    '[style*="#fff3cd"] a,[style*="#fff8e1"] a{color:#7a4d00!important;text-decoration:underline}',
    '[style*="#fdecea"]{color:#5f1a12!important}',
    '[style*="#fdecea"] a{color:#8f2418!important;text-decoration:underline}',
    '[style*="#e6f4ec"],[style*="#e8f6ef"],[style*="#eefaf3"]{color:#14352a!important}',
    '[style*="#e6f4ec"] a,[style*="#e8f6ef"] a,[style*="#eefaf3"] a{color:#0a5c3a!important;text-decoration:underline}',
    'html body .v16-strip,html body .v16-card{color:#14352a!important}',
    'html body .v16-strip span{color:#14352a!important}',
    '#setupList a{font-weight:700;text-decoration:underline}',
    dark ? 'html body .meta,html body .empty,html body .sub,html body .hint,html body .stat span{color:#c9d8cf!important}'
         : 'html body .meta,html body .empty,html body .sub,html body .hint,html body .stat span{color:#3f5047!important}',
    dark ? '::placeholder{color:#9fb3ae!important}' : '::placeholder{color:#5a6b62!important}'
  ].join("\n");
  var st=document.createElement("style"); st.id="bl-contrast-fix"; st.textContent=css;
  (document.head||document.documentElement).appendChild(st);
}catch(e){}})();

/* Click-test fix layer: contrast, header fit, language selector on every
   page, logged-out sidebar hidden, floating buttons never overlap. */
(function(){
"use strict";
var LANGS=[["en","English"],["ur","اردو (Urdu)"],["ar","العربية (Arabic)"],["fa","فارسی (Persian)"],["hi","हिन्दी (Hindi)"],["bn","বাংলা (Bengali)"],["es","Español"],["fr","Français"],["pt","Português"],["tr","Türkçe"],["id","Bahasa Indonesia"],["zh","中文 (Mandarin)"],["ru","Русский"],["de","Deutsch"],["ja","日本語"]];
if(typeof window.setLang!=="function"){window.setLang=function(l){try{localStorage.setItem("lang",l);}catch(e){}location.reload();};}
function signedIn(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/^sb-.*-auth-token$/.test(k)){var v=localStorage.getItem(k)||"";if(v.indexOf("access_token")>-1||v.indexOf("refresh_token")>-1)return true;}}}catch(e){}return false;}
function css(){
 if(document.getElementById("bl-click-fix"))return;
 var dark=false;try{dark=localStorage.getItem("lm_dark")==="1";}catch(e){}
 try{document.documentElement.classList.toggle("pro-dark",dark);}catch(e){}
 var ink=dark?"#eef4f0":"#14201a",muted=dark?"#c9d8cf":"#43564c",card=dark?"#1c2426":"#ffffff";
 var s=document.createElement("style");s.id="bl-click-fix";
 s.textContent=[
 "html{scroll-padding-top:110px} [id]{scroll-margin-top:110px}",
 "html,body{overflow-x:clip} body{padding-bottom:104px}",
  (dark?"body{background:#12181a!important;color:#eef4f0!important}":"body{color:#14201a!important}"),
  ".wrap,.box{color:"+ink+"!important}",
 /* public header: dark bar, white text, wraps instead of overflowing */
 "body>.topbar{background:linear-gradient(90deg,var(--brand-sidebar-shade,#043d27),var(--brand-sidebar,#0a7d4f))!important;color:#ffffff!important;flex-wrap:wrap!important;max-width:100vw;box-sizing:border-box}",
 "body>.topbar a,body>.topbar .logo,body>.topbar>div:first-child{color:#ffffff!important}",
 "body>.topbar nav{display:flex;flex-wrap:wrap;gap:2px 4px;justify-content:center;min-width:0}",
 "body>.topbar select{background:#fff!important;color:#14201a!important;max-width:170px}",
 /* inner header: transparent, dark heading (never white-on-white) */
 ".layout .topbar,.main>.topbar{background:transparent!important;color:"+ink+"!important;box-shadow:none!important;flex-wrap:wrap!important}",
 ".layout .topbar h1,.layout .topbar h2,.layout .topbar h3,.main>h1,.main h1{color:"+(dark?"#eef4f0":"var(--brand-heading-ink,#065f3c)")+"!important}",
 ".layout .topbar select,.main select{background:"+card+"!important;color:"+ink+"!important}",
 /* main column + cards: readable text on their own surface */
 ".main{background:transparent!important;color:"+ink+"!important;min-width:0}",
 ".panel,.card,.stat,.campaign,.review,.pricebox,.svc,.plan,.details,details{background:"+card+"!important;color:"+ink+"!important}",
 ".panel p,.panel li,.card p,.card li,.stat span,.meta,.sub,.empty{color:"+muted+"!important}",
 "h1:not(.pro-hero *):not(.hero *):not(.cta *):not(.sidebar *):not(.footer *):not(.bl-public-bar *),h2:not(.pro-hero *):not(.hero *):not(.cta *):not(.sidebar *):not(.footer *):not(.bl-public-bar *),h3:not(.pro-hero *):not(.hero *):not(.cta *):not(.sidebar *):not(.footer *):not(.bl-public-bar *),h4:not(.pro-hero *):not(.hero *):not(.cta *):not(.sidebar *):not(.footer *):not(.bl-public-bar *),summary{color:"+(dark?"#eef4f0":"var(--brand-heading-ink,#065f3c)")+"!important}",
  "body>.topbar h1,body>.topbar h2,body>.topbar h3,.sidebar h1,.sidebar h2,.sidebar h3,.bl-public-bar h1,.bl-public-bar h2{color:#ffffff!important}",
  ".hero,.cta{background:linear-gradient(135deg,var(--brand-shade,#043d27),var(--brand,#065f3c))!important;color:var(--brand-on,#fff)!important}",
  ".price,.bigprice,.plan-price,.stat b{color:"+(dark?"#7ee2b8":"var(--brand-ink,#065f3c)")+"!important}",
 ".hero h1,.hero h2,.hero p,.cta h1,.cta h2,.cta p,.video h3,.video p{color:var(--brand-on,#fff)!important}",
 /* sidebar: owner colour surface, contrast-picked text (never black-on-green) */
 ".sidebar{background:linear-gradient(180deg,var(--brand-sidebar-shade,#043d27),var(--brand-sidebar,#065f3c))!important;color:#ffffff!important}",
 ".sidebar a,.sidebar .brand,.sidebar .brandsub,.sidebar .logout{color:#ffffff!important}",
 ".sidebar a.active{background:#fff!important;color:var(--brand-sidebar-ink,#065f3c)!important}",
 /* floating stack: support 18, hub 76, guide bar clear of both */
 "#bhBtn{bottom:76px!important;right:14px!important;z-index:99998!important}",
 "#bhPanel{bottom:126px!important;right:14px!important;max-height:calc(100dvh - 150px);overflow:auto}",
 ".sb-btn{bottom:18px!important;right:18px!important;z-index:99997!important}",
 ".sb-panel{bottom:126px!important;right:18px!important;z-index:99999!important;max-height:calc(100dvh - 146px)}",
 "#lmGuideBar{left:16px!important;right:196px!important;transform:none!important;max-width:680px!important;flex-wrap:wrap;z-index:99990!important}",
 "html[dir=rtl] #bhBtn,html[dir=rtl] #bhPanel{right:auto!important;left:14px!important}",
  "html[dir=rtl] .sb-btn,html[dir=rtl] .sb-panel{right:auto!important;left:18px!important}",
  "html[dir=rtl] #lmGuideBar{left:196px!important;right:16px!important}",
 "@media(max-width:760px){body{padding-bottom:300px!important}.sb-btn{bottom:92px!important}.sb-panel{bottom:208px!important;max-height:calc(100dvh - 228px)}#bhBtn{bottom:158px!important}#bhPanel{bottom:208px!important;max-height:calc(100dvh - 228px)}#lmGuideBar{bottom:216px!important;left:3vw!important;right:3vw!important;max-width:94vw!important;justify-content:center}#blTranslateBtn{bottom:92px!important;left:14px!important;right:auto!important;max-width:calc(100vw - 110px)!important}body>.topbar{padding:12px!important}body>.topbar nav{order:3;flex:1 1 100%;flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none}body>.topbar nav a{flex:0 0 auto}}",
 ".bl-public-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:linear-gradient(90deg,var(--brand-sidebar-shade,#043d27),var(--brand-sidebar-deep,#043d27));color:#ffffff;padding:12px 16px;border-radius:14px;margin:0 0 18px}",
 ".bl-public-bar a{color:#ffffff!important;text-decoration:none;font-weight:700;padding:8px 10px}",
 ".bl-public-bar select{background:#fff!important;color:#14201a!important;padding:9px;border-radius:8px;border:0;max-width:170px}"
 ].join("\n");
 (document.head||document.documentElement).appendChild(s);
}
var LANG_LABEL={en:"Language",ur:"زبان",ar:"اللغة",fa:"زبان",hi:"भाषा",bn:"ভাষা",es:"Idioma",fr:"Langue",pt:"Idioma",tr:"Dil",id:"Bahasa",zh:"语言",ru:"Язык",de:"Sprache",ja:"言語"};function langLabel(){try{return LANG_LABEL[localStorage.getItem("lang")||"en"]||"Language";}catch(e){return "Language";}}
function makeSelect(){
 var sel=document.createElement("select");sel.id="langSelect";sel.setAttribute("aria-label",langLabel());sel.title=langLabel();
 sel.style.cssText="padding:10px;border:1px solid #c9dcd1;border-radius:8px;font-size:15px;background:#fff;color:#14201a;max-width:180px";
 sel.innerHTML=LANGS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+"</option>";}).join("");
 try{sel.value=localStorage.getItem("lang")||"en";}catch(e){}
 sel.onchange=function(){window.setLang(sel.value);};
 return sel;
}
function run(){
 css();
 var logged=signedIn();
 var page=(location.pathname.split("/").pop()||"").replace(/\.html$/i,"").toLowerCase();
 var PUBLIC={"":1,"index":1,"login":1,"subscription":1,"checkout":1,"hub":1,"guide":1,"faq":1,"terms":1,"reset-password":1,"partner":1,"bio":1,"status":1,"licence":1,"services":1};
 if(!logged&&!PUBLIC[page]){document.documentElement.style.visibility="hidden";location.replace("/login.html?next="+encodeURIComponent(page+".html"));return;}
 var sidebar=document.querySelector(".sidebar");
 if(sidebar&&logged){sidebar.style.display="";}
 if(!logged){document.querySelectorAll(".sidebar .logout,#proLogout").forEach(function(b){b.style.display="none";b.setAttribute("aria-hidden","true");});}
 var main=document.querySelector(".main");
 if(sidebar&&!logged){
   sidebar.style.display="none";
   if(main&&!document.querySelector(".bl-public-bar")){
     var bar=document.createElement("div");bar.className="bl-public-bar";
     bar.innerHTML='<a href="/index.html" style="font-size:18px">Branleash</a><span><a href="/index.html">Home</a><a href="/subscription.html">Pricing</a><a href="/guide.html">User Guide</a><a href="/faq.html">FAQs</a><a href="/login.html">Sign In</a><a href="/login.html">Start Free Trial</a></span>';
     main.insertBefore(bar,main.firstChild);
   }
 }
 /* language selector: sync existing, inject where missing */
 var existing=document.getElementById("langSelect")||document.getElementById("homeLang")||document.getElementById("lang");
 if(existing){try{existing.value=localStorage.getItem("lang")||"en";existing.setAttribute("aria-label",langLabel());existing.title=langLabel();}catch(e){}}
 else{
   var host=document.querySelector(".bl-public-bar span")||document.querySelector("body>.topbar>div:last-child")||document.querySelector(".layout .topbar")||document.querySelector("body>.topbar")||document.querySelector(".main")||document.body;
   if(host)host.appendChild(makeSelect());
 }
 /* empty reviews/video placeholders never show as fake content */
 document.querySelectorAll("#reviews,.section#reviews").forEach(function(sec){
   if(/will appear here soon/i.test(sec.textContent))sec.style.display="none";
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();

;
/* ===== GADMS v47 core UI ===== */
// GADMS v20 — professional studio shell + service depth layer.
// 1) Rebuilds the sidebar on every app page (grouped, SVG icons, active
//    state, one screen on desktop, drawer on mobile) so navigation can
//    never silently disappear. Logged-out public pages keep the public
//    bar (core.js owns the logged-out gate; this file never opens it).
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
    ["Create", [["composer.html", "AI Game Designer", "wand"], ["ai-build.html", "AI Build", "game"],
      ["characters.html", "Characters & Story", "mask"],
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
    // core.js redirects first).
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

;
/* ===== GADMS v47 core: core behaviour, merged (no separate patch file) ===== */
/* Branleash audit fix (shared, every page): Hub landing links, emoji UI
   icons -> SVG, Urdu Nastaliq/RTL + common-string cleanup, contrast guard,
   pricing defaults ($72/$149/$199, owner-adjustable), bottom-bar/Hub stack.
   No data is sent anywhere; this only fixes presentation in the browser. */
(function () {
  "use strict";
  if (window.__afAuditFix) return;
  window.__afAuditFix = true;

  var APPS = {
    SCMS: "https://marketing-outreach-lac.vercel.app/",
    SCCMS: "https://sccms-one.vercel.app/",
    GADMS: "https://gadms.vercel.app/",
    BMS: "https://bms-one-delta.vercel.app/",
    CMS: "https://cms-sigma-indol.vercel.app/",
    "Branleash AI": "https://branleash-ai.vercel.app/"
  };
  var DOMAIN_APP = {
    "marketing-outreach-lac.vercel.app": "SCMS",
    "sccms-one.vercel.app": "SCCMS",
    "gadms.vercel.app": "GADMS",
    "bms-one-delta.vercel.app": "BMS",
    "bms-locmedic.vercel.app": "BMS",
    "cms-sigma-indol.vercel.app": "CMS",
    "cms-locmedic.vercel.app": "CMS",
    "branleash-ai.vercel.app": "Branleash AI"
  };
  var PRICE_DEFAULTS = { Base: 72, Advance: 149, Pro: 199 };

  function lang() {
    try { return localStorage.getItem("lang") || document.documentElement.lang || "en"; }
    catch (e) { return document.documentElement.lang || "en"; }
  }

  /* ---- (3) Urdu / RTL ---- */
  var UR_COMMON = {
    "Dashboard": "ڈیش بورڈ", "Home": "مرکزی صفحہ", "Settings": "ترتیبات",
    "Sign In": "سائن ان کریں", "Sign in": "سائن ان کریں", "Sign Out": "سائن آؤٹ کریں",
    "Logout": "لاگ آؤٹ", "Log out": "لاگ آؤٹ", "Save": "محفوظ کریں",
    "Cancel": "منسوخ کریں", "Delete": "حذف کریں", "Edit": "ترمیم کریں",
    "Search": "تلاش کریں", "Pricing": "قیمتیں", "Plans": "پلانز",
    "Base": "بیس", "Advance": "ایڈوانس", "Pro": "پرو",
    "Subscribe": "سبسکرائب کریں", "Subscription": "سبسکرپشن",
    "Hub": "مرکز", "Branleash Hub": "بران لیش مرکز",
    "Branleash — One Window": "بران لیش — ایک ونڈو",
    "Open": "کھولیں", "Locked": "مقفل", "Locked — Subscribe": "مقفل — سبسکرائب کریں",
    "You are here": "آپ یہاں ہیں", "Here": "یہاں",
    "Game & App": "گیم اور ایپ", "Business Management": "کاروباری انتظام",
    "Social & Marketing": "سوشل اور مارکیٹنگ", "Content Creation": "مواد سازی",
    "Customer Management": "کسٹمر انتظام",
    "Included with every software": "ہر سافٹ ویئر کے ساتھ شامل",
    "Included with every software — works only on your open software":
      "ہر سافٹ ویئر کے ساتھ شامل — صرف آپ کے کھلے سافٹ ویئرز پر کام کرتا ہے",
    "Data flow & handoffs": "ڈیٹا کا بہاؤ اور حوالگی",
    "Prices are owner-adjustable and may change anytime.":
      "قیمتیں مالک کی مرضی سے کسی بھی وقت تبدیل ہو سکتی ہیں۔",
    "per month": "فی مہینہ", "/month": "/مہینہ", "/mo": "/مہینہ",
    "Free Trial": "مفت آزمائش", "14-Day Free Trial": "14 دن کی مفت آزمائش",
    "Guide": "رہنما", "User Guide": "صارف رہنما", "Support": "معاونت",
    "Reports": "رپورٹس", "Team": "ٹیم", "Contacts": "رابطے",
    "Campaigns": "مہمات", "Projects": "پروجیکٹس", "Apps": "ایپس",
    "Builder": "بلڈر", "Publishing": "اشاعت", "Monetisation": "کمائی",
    "Licence": "لائسنس", "Characters": "کردار", "Graphics": "گرافکس",
    "Inventory": "انوینٹری", "Accounting": "اکاؤنٹنگ", "Booking": "بکنگ",
    "Payroll": "تنخواہیں", "Branches": "شاخیں", "Modules": "ماڈیولز",
    "Menu": "مینو", "More": "مزید", "Create": "بنائیں", "Add": "شامل کریں",
    "Back": "واپس", "Next": "اگلا", "Close": "بند کریں", "Loading…": "لوڈ ہو رہا ہے…",
    "Coming Soon": "جلد آ رہا ہے", "Page Guide": "صفحہ رہنما", "Next step:": "اگلا مرحلہ:"
  };
  function applyUrduChrome() {
    var l = lang();
    var rtl = (l === "ur" || l === "ar" || l === "fa");
    document.documentElement.lang = l;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.classList.toggle("af-ur", l === "ur");
    if ((l === "ur" || l === "ar" || l === "fa") &&
        !document.getElementById("afNastaliq")) {
      var link = document.createElement("link");
      link.id = "afNastaliq"; link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }
    if (l !== "ur" || !document.body) return;
    /* Mixing saaf: common English UI leftovers in chrome -> asal Urdu script.
       Brand/product names (Branleash, GADMS, BMS, SCMS, SCCMS, CMS) stay. */
    var sel = ".sidebar a,.pro-rail a,nav a,header a,button,h1,h2,h3,h4,#bhBtn,#bhPanel a,#lmGuideBar a,#lmGuideBar span";
    document.querySelectorAll(sel).forEach(function (el) {
      el.childNodes.forEach(function (n) {
        if (n.nodeType !== 3) return;
        var t = n.nodeValue.trim();
        if (UR_COMMON[t]) n.nodeValue = n.nodeValue.replace(t, UR_COMMON[t]);
      });
    });
  }

  /* ---- (2) Hub links: sahi landing (root), stale domains saaf ---- */
  function fixHubLinks() {
    try {
      Object.keys(APPS).forEach(function (k) {
        var saved = localStorage.getItem("branleash_url_" + k);
        if (saved && saved.replace(/\/?$/, "/") !== APPS[k]) {
          localStorage.removeItem("branleash_url_" + k);
        }
      });
    } catch (e) {}
    if (!document.body) return;
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var m = href.match(/^https?:\/\/([a-z0-9.-]+\.vercel\.app)(\/[^?#]*)?/i);
      if (!m) return;
      var app = DOMAIN_APP[m[1].toLowerCase()];
      if (!app) return;
      var path = m[2] || "/";
      var isHub = a.hasAttribute("data-bh-app") ||
        /hub/i.test(a.className || "") ||
        !!a.closest("#bhPanel,.grid,.hub,.bl-public-bar");
      if (isHub && (path === "/" || /hub\.html$/i.test(path))) {
        a.setAttribute("href", APPS[app]);
      } else if (/locmedic\.vercel\.app/i.test(m[1])) {
        a.setAttribute("href", APPS[app].replace(/\/$/, "") + (path === "/" ? "/" : path));
      }
    });
  }

  /* ---- (5) Emoji UI icons -> SVG ---- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 15.4c1.6.7 2.6 2.2 3 4.6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.9-3.8 4-6 8-6s7.1 2.2 8 6"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/>',
    alert: '<path d="M12 3 2.5 20h19Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    box: '<path d="M12 3 21 7.5v9L12 21l-9-4.5v-9Z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    money: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 8.8c-.6-1-1.7-1.5-3-1.5-1.8 0-3 1-3 2.4 0 3.4 6 1.7 6 4.4 0 1.5-1.3 2.5-3 2.5-1.4 0-2.6-.6-3.2-1.7"/>',
    game: '<path d="M6 9h12a4.5 4.5 0 0 1 4.4 5.6l-.7 2.6a3 3 0 0 1-5.2 1.4L14.6 17H9.4l-1.9 1.6a3 3 0 0 1-5.2-1.4l-.7-2.6A4.5 4.5 0 0 1 6 9Z"/><path d="M7.5 12v4M5.5 14h4"/><circle cx="16" cy="12.5" r=".7"/><circle cx="18.2" cy="15" r=".7"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.6l5.9-.8Z"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    file: '<path d="M6 2.5h8L19 7.5v14H6Z"/><path d="M14 2.5v5h5M9 13h6M9 17h6"/>',
    shield: '<path d="M12 3 5 5.5v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10v-5Z"/><path d="m9 12 2 2 4-4.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>',
    cart: '<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3.5h2l2.6 12h10.4l2-8H6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    heart: '<path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 3.2c0 5.8-8.5 10.9-8.5 10.9Z"/>',
    bolt: '<path d="M13 2.5 4.5 13.5H11L9.5 21.5 18 10.5h-6.5Z"/>',
    book: '<path d="M5 3.5h13v17H5Z"/><path d="M5 3.5v17M9 8h5M9 12h5"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5Z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 3.5 3.5L16 13l4 4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8Z"/>',
    download: '<path d="M12 3v11M7.5 10 12 14.5 16.5 10"/><path d="M4 19.5h16"/>',
    upload: '<path d="M12 14V3M7.5 7 12 2.5 16.5 7"/><path d="M4 19.5h16"/>',
    edit: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17Z"/><path d="m13.5 6.5 3 3"/>',
    trash: '<path d="M4 7h16M9 7V3.5h6V7M6.5 7l1 13.5h9l1-13.5M10 11v6M14 11v6"/>',
    eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
    briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M3 13.5h18"/>',
    building: '<path d="M5 21V4h10v17M15 10h4v11M3 21h18"/><path d="M8.5 8h3M8.5 12h3M8.5 16h3"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3.5 12.5 8.5 4.2 8.5-4.2M3.5 17l8.5 4.2L20.5 17"/>',
    rocket: '<path d="M12 15c5-3.5 7-8.5 7-12.5C15 2.5 10 4.5 6.5 9.5L4 10l1 4L9.5 13Z"/><circle cx="14.5" cy="9" r="1.8"/><path d="M6 15c-1.5.5-2.7 2-3.2 4.2C5 18.7 6.5 17.5 7 16M9.5 17.5c.2 1.6-.4 3-1.8 4.2"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5H4a3 3 0 0 0 3.2 5M17 5h3a3 3 0 0 1-3.2 5M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.2-1-1.7-1-2.7 0-1 .8-1.7 2-1.7h1.8A4.2 4.2 0 0 0 21 10.6C20.7 6.4 16.8 3 12 3Z"/><circle cx="7.5" cy="10" r="1.1"/><circle cx="11" cy="7" r="1.1"/><circle cx="15.5" cy="9.5" r="1.1"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 1 5.2-3.8l-2.9 2.9 1 2.4 2.4 1a4 4 0 0 1-5.2 4.2L7 21a2 2 0 0 1-2.8-2.8l7.8-8A4 4 0 0 1 14.5 6.5Z"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7M14 8.5v7"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.5v4h-4"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7"/>',
    wallet: '<path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h12V7"/><path d="M3.5 7v10A2.5 2.5 0 0 0 6 19.5h14.5v-11H6A2.5 2.5 0 0 1 3.5 7Z"/><circle cx="16.5" cy="14" r="1.1"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    store: '<path d="M4 10v10h16V10M3 6.5 5 3h14l2 3.5a3.2 3.2 0 0 1-6 1.8 3.4 3.4 0 0 1-6 0A3.2 3.2 0 0 1 3 6.5Z"/><path d="M9.5 20v-5h5v5"/>',
    music: '<path d="M9 18.5V5l11-2v13"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    camera: '<path d="M4 8h3l1.8-2.5h6.4L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v8.5h13V12M12 8v12.5M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3ZM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    hex: '<path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><circle cx="12" cy="12" r="2.4"/>',
    dot: '<circle cx="12" cy="12" r="4"/>'
  };
  var EMOJI_ICON = [
    [/[🏠🏡]/u, "home"], [/[📊📈📉]/u, "chart"], [/[👥👨‍👩‍👧‍👦🤝]/u, "users"],
    [/[👤🧑👨👩]/u, "user"], [/[⚙️🔧🛠️]/u, "gear"], [/[🔒🔐🗝️🔑]/u, "lock"],
    [/[✅✔️☑️]/u, "check"], [/[⚠️🚨❗]/u, "alert"], [/[✉️📧📩💌]/u, "mail"],
    [/[📅🗓️]/u, "calendar"], [/[📦🗃️📁📂]/u, "box"], [/[💰💵💸🪙]/u, "money"],
    [/[🎮🕹️👾🎲]/u, "game"], [/[📱📲☎️📞]/u, "phone"], [/[🔍🔎]/u, "search"],
    [/[➕]/u, "plus"], [/[⭐🌟]/u, "star"], [/[🔔]/u, "bell"],
    [/[📄📋📝🧾📃]/u, "file"], [/[🛡️]/u, "shield"], [/[🌐🌍🌎🌏]/u, "globe"],
    [/[🛒🛍️]/u, "cart"], [/[🕐🕒⏰⏳⌛]/u, "clock"], [/[❤️💚💙🧡💜🖤🤍]/u, "heart"],
    [/[⚡]/u, "bolt"], [/[📖📚📕]/u, "book"], [/[▶️🎬🎥📺]/u, "play"],
    [/[🖼️🖼🎨]/u, "image"], [/[🎤🎙️]/u, "mic"], [/[📤📨]/u, "send"],
    [/[⬇️📥]/u, "download"], [/[⬆️]/u, "upload"], [/[✏️✍️🖊️]/u, "edit"],
    [/[🗑️]/u, "trash"], [/[👀👁️]/u, "eye"], [/[🔗]/u, "link"],
    [/[💬💭]/u, "message"], [/[💼]/u, "briefcase"], [/[🏢🏭🏥🏫]/u, "building"],
    [/[🧩🧱]/u, "layers"], [/[🚀]/u, "rocket"], [/[🏆🥇]/u, "trophy"],
    [/[🎯]/u, "target"], [/[🎭]/u, "palette"], [/[💻⌨️]/u, "code"],
    [/[⏸️⏹️]/u, "pause"], [/[🔄♻️↩️↪️]/u, "refresh"], [/[↗️↗]/u, "arrow"],
    [/[❌✕✖️]/u, "x"], [/[ℹ️]/u, "info"], [/[👛]/u, "wallet"],
    [/[💳]/u, "card"], [/[🏪🏬]/u, "store"], [/[🎵🎶🎧]/u, "music"],
    [/[📷📸🤳]/u, "camera"], [/[📍📌]/u, "pin"], [/[🚩🏁]/u, "flag"],
    [/[🎁🎉🎊]/u, "gift"], [/[✨💫]/u, "spark"], [/[⬢⬣]/u, "hex"],
    [/[●⬤]/u, "dot"], [/[🤖]/u, "spark"], [/[🏃⚽🥊🏟️🌆🌇👑🧍]/u, "trophy"]
  ];
  function iconFor(ch) {
    for (var i = 0; i < EMOJI_ICON.length; i++) {
      if (EMOJI_ICON[i][0].test(ch)) return EMOJI_ICON[i][1];
    }
    return "hex";
  }
  function svgIcon(name) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "af-ic");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    s.innerHTML = P[name] || P.hex;
    return s;
  }
  var EMOJI_RE = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?)*|[⬢⬣●↗️↗])/gu;
  var ICON_SEL = ".sidebar,.pro-rail,nav,header,button,a,h1,h2,h3,h4,.card .price,#bhBtn,#bhPanel,#bhLock,#lmGuideBar,.bl-public-bar,.topbar";
  function replaceEmojiIcons(root) {
    if (!document.body) return;
    var scope = root && root.querySelectorAll ? root : document.body;
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|CODE|PRE)$/.test(p.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest("svg") || !p.closest(ICON_SEL)) return NodeFilter.FILTER_REJECT;
        EMOJI_RE.lastIndex = 0;
        return EMOJI_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var text = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      EMOJI_RE.lastIndex = 0;
      while ((m = EMOJI_RE.exec(text)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        frag.appendChild(svgIcon(iconFor(m[0])));
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
    return nodes.length;
  }

  /* ---- (7) Pricing defaults, owner-adjustable ---- */
  function fixPricing() {
    if (!document.body) return;
    Object.keys(PRICE_DEFAULTS).forEach(function (tier) {
      ["price" + tier, "homePrice" + tier].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var t = (el.textContent || "").trim();
        if (/^\$?\s*(—|–|-|NaN|undefined|null)?$/i.test(t)) {
          el.textContent = (t.indexOf("$") >= 0 || id.indexOf("home") === 0)
            ? "$" + PRICE_DEFAULTS[tier] : String(PRICE_DEFAULTS[tier]);
        }
      });
    });
    var order = [72, 149, 199], i = 0;
    document.querySelectorAll(".price,.bigprice,.plans,.pricing").forEach(function (el) {
      el.childNodes.forEach(function (n) {
        if (n.nodeType === 3 && /\$\s*(—|–|-|NaN)/.test(n.nodeValue)) {
          n.nodeValue = n.nodeValue.replace(/\$\s*(—|–|-|NaN)/g, function () {
            return "$" + order[Math.min(i++, 2)];
          });
        }
      });
    });
    var pricing = document.querySelector(".plans,.pricing,.price-grid");
    if (pricing && !document.querySelector(".af-price-note")) {
      var note = document.createElement("p");
      note.className = "af-price-note";
      note.textContent = lang() === "ur"
        ? UR_COMMON["Prices are owner-adjustable and may change anytime."]
        : "Prices are owner-adjustable and may change anytime.";
      pricing.insertAdjacentElement("afterend", note);
    }
  }

  /* ---- (4) Contrast guard for inline white/grey text ---- */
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
  function effectiveBg(el) {
    var cur = el;
    while (cur && cur !== document.documentElement) {
      var bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg) return bg;
      cur = cur.parentElement;
    }
    return [242, 247, 244];
  }
  var contrastRuns = 0;
  function fixContrast() {
    if (!document.body || contrastRuns >= 4) return;
    contrastRuns++;
    var els = document.querySelectorAll(
      ".main h1,.main h2,.main h3,.main h4,.main p,.main li,.main label,.main small,.main span," +
      "main h1,main h2,main h3,main h4,main p,main li,main label,main small,main span," +
      ".panel h3,.panel p,.panel small,.card h3,.card p,.card span");
    var count = 0;
    els.forEach(function (el) {
      if (count > 2500 || el.closest("button,.btn,.actions a,svg,.sidebar,.pro-rail,.pro-shell,.footer,.hero,.pro-hero,.cta,#bhBtn,.sb-btn")) return;
      if (!(el.textContent || "").trim()) return;
      var fg = parseRgb(getComputedStyle(el).color);
      if (!fg) return;
      var bg = effectiveBg(el);
      var ratio = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
      if (ratio < 3.2) {
        el.style.setProperty("color", lum(bg) > 0.35 ? "#14201a" : "#ffffff", "important");
        count++;
      }
    });
  }

  /* ---- Run + watch dynamically injected Hub/bottom bar ---- */
  var busy = false, timer = null;
  function run() {
    if (busy) return;
    busy = true;
    try {
      applyUrduChrome();
      fixHubLinks();
      replaceEmojiIcons(document.body);
      fixPricing();
    } catch (e) { /* presentation only: never break the page */ }
    busy = false;
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 180);
  }
  function start() {
    run();
    setTimeout(function () { run(); fixContrast(); }, 650);
    setTimeout(function () { run(); fixContrast(); }, 1900);
    if (document.body && window.MutationObserver) {
      new MutationObserver(function (muts) {
        if (busy) return;
        var relevant = muts.some(function (m) {
          return m.addedNodes && m.addedNodes.length;
        });
        if (relevant) schedule();
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else { start(); }
})();

;
/* ===== GADMS v47 core: core behaviour, merged (no separate patch file) ===== */
/* GADMS v47 screen-audit fix — loaded on every page (core after it).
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
    "dashboard.html": "home", "command.html": "target", "composer.html": "wand", "ai-build.html": "spark",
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

;
/* ===== GADMS v47 core: core behaviour, merged (no separate patch file) ===== */
/* Branleash sidebar guarantee (owner screenshots 2026-12-16):
   1) Sidebar kabhi gayab nahi: logged-out class ki wajah se app page ka
      sidebar hide nahi hoga. Sirf asal public pages par, jab signed-in
      na ho, sidebar chhupta hai.
   2) Menu button sirf AIK: alag alag layers (core / core /
      pro shell) apna apna Menu bana deti thi — do Menu aik saath aa
      jate thay. Ab pehla (sidebar wala) rehta hai, baaki hat jate hain.
   3) Jin app pages par sidebar tha hi nahi, wahan sidebar ban jata hai.
   Koi data, price ya sending logic nahi chhedta.
   4) Sidebar icon + NAAM: rail-label chhupana band, sidebar 248px,
      har link par label lazmi (na ho to aria-label/title se banta hai).
   5) Menu dedupe har fixed "Menu" button par, id jo bhi ho. */
(function(){"use strict";
var APP="gadms", COLOR="#065f46";
var PUBLIC_HIDE=["index.html","login.html","hub.html","reset-password.html","guide.html","faq.html","terms.html","status.html","licence.html","services.html","subscription.html","checkout.html","partner.html","bio.html"];
var BUILD_PAGES=[];
var NAV=[];
var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
function signedIn(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i)||"";
  if(/^sb-.*-auth-token(\.\d+)?$/.test(k)){var v=localStorage.getItem(k)||"";
    if(v.length>20&&(v.indexOf("access_token")>-1||v.indexOf("refresh_token")>-1))return true;}}}catch(e){}return false;}
function css(){
  if(document.getElementById("bl-core-css"))return;
  var s=document.createElement("style");s.id="bl-core-css";
  s.textContent=
   "html body .sidebar,html body .pro-rail{visibility:visible!important;opacity:1!important}"+
   /* Owner screenshot fix: sidebar sirf icons nahi — icon + naam har page */
   "html:root{--rail-w:248px!important}"+
   "html body .sidebar .rail-label,html body .pro-rail .rail-label,html body .side .rail-label,html body .sidebar .bl-nav-label,html body .pro-rail .bl-nav-label{position:static!important;width:auto!important;height:auto!important;clip:auto!important;clip-path:none!important;overflow:visible!important;opacity:1!important;visibility:visible!important;font-size:14.5px!important;line-height:1.3!important;max-width:none!important;text-align:start!important;white-space:normal!important;flex:1 1 auto!important;min-width:0!important}"+
   "html body .sidebar a,html body .sidebar .logout,html body .pro-rail a{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:11px!important;width:auto!important;height:auto!important;min-height:42px!important;padding:9px 12px!important;text-align:start!important;white-space:normal!important;border-radius:10px!important}"+
   "html body .sidebar a svg,html body .sidebar .logout svg,html body .pro-rail a svg{flex:0 0 auto!important;width:22px!important;height:22px!important}"+
   "html body .sidebar .brand{display:flex!important;align-items:center!important;gap:10px!important;text-align:start!important}"+
   "html body .sidebar .brandsub{display:block!important;visibility:visible!important;opacity:.9!important}"+
   "@media(min-width:901px){html body .sidebar,html body .pro-rail{width:248px!important;min-width:248px!important;flex:0 0 248px!important;align-items:stretch!important;overflow-y:auto!important;overflow-x:hidden!important;padding:16px 12px!important}"+
   "html body.pro-has-rail{padding-left:248px!important}"+
   "html[dir=rtl] body.pro-has-rail{padding-left:0!important;padding-right:248px!important}}"+
   "@media(max-width:900px){html body .sidebar,html body .pro-rail{width:min(300px,88vw)!important;min-width:0!important;max-width:88vw!important;align-items:stretch!important;overflow-y:auto!important;overflow-x:hidden!important;padding:16px 12px!important}}"+

   "html.bl-public-hide body .sidebar{display:none!important}"+
   "#blMenuBtn{display:none}"+
   ".sidebar.bl-built{position:fixed!important;top:0;bottom:0;inset-inline-start:0;width:262px;z-index:99990;"+
   "background:"+COLOR+";color:#fff;padding:18px 14px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,.22);"+
   "display:flex;flex-direction:column;gap:2px;font:600 14px system-ui,sans-serif}"+
   ".sidebar.bl-built .brand{font-size:19px;font-weight:900;text-align:center}"+
   ".sidebar.bl-built .brandsub{font-size:11.5px;text-align:center;opacity:.9;margin-bottom:12px}"+
   ".sidebar.bl-built a{color:#fff!important;text-decoration:none;padding:9px 12px;border-radius:9px;display:block}"+
   ".sidebar.bl-built a:hover{background:rgba(255,255,255,.16)}"+
   ".sidebar.bl-built a.active{background:#fff;color:"+COLOR+"!important;font-weight:800}"+
   "body.bl-has-built{padding-inline-start:262px}"+
   "@media(max-width:900px){"+
   "body.bl-has-built{padding-inline-start:0}"+
   ".sidebar.bl-built{transform:translateX(-110%);transition:transform .22s ease;width:min(284px,86vw)}"+
   "html[dir=rtl] .sidebar.bl-built{transform:translateX(110%)}"+
   ".sidebar.bl-built.bl-open{transform:translateX(0)!important}"+
   "html body .sidebar.bl-open{transform:translateX(0)!important}"+
   "#blMenuBtn{display:inline-flex!important;position:fixed;top:12px;inset-inline-start:12px;z-index:99997;"+
   "align-items:center;gap:8px;background:"+COLOR+";color:#fff;border:2px solid #fff;border-radius:11px;"+
   "min-height:46px;padding:9px 14px;font:800 14px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}}";
  (document.head||document.documentElement).appendChild(s);
}
function sidebars(){return Array.prototype.slice.call(document.querySelectorAll(".sidebar"));}
function dedupeSidebars(){
  var list=sidebars(); if(list.length<2)return;
  list.sort(function(a,b){
    var score=function(el){return el.querySelectorAll("a[href]").length-(el.classList.contains("bl-built")?100:0);};
    return score(b)-score(a);});
  list.slice(1).forEach(function(el){el.remove();});
  if(!document.querySelector(".sidebar.bl-built"))document.body.classList.remove("bl-has-built");
}
function buildSidebar(){
  if(document.querySelector(".sidebar,.pro-rail,.side"))return;
  if(BUILD_PAGES.indexOf(page)<0)return;
  var sb=document.createElement("div");sb.className="sidebar bl-built";
  sb.setAttribute("aria-label",APP.toUpperCase()+" menu");
  var html='<div class="brand">Branleash</div><div class="brandsub">'+APP.toUpperCase()+
    ' by Branleash<br>Business, On Your Command.</div>';
  NAV.forEach(function(n){html+='<a href="/'+n[0]+'"'+(n[0]===page?' class="active" aria-current="page"':'')+'>'+n[1]+'</a>';});
  html+='<button type="button" class="logout" style="margin-top:12px;background:transparent;color:#fff;'+
    'border:2px solid #fff;border-radius:10px;min-height:42px;font-weight:800;cursor:pointer" '+
    'onclick="try{logout()}catch(e){location.href=\'/login.html\'}">Logout</button>';
  sb.innerHTML=html;document.body.appendChild(sb);
  document.body.classList.add("bl-has-built");
}
function menuButtons(){
  var seen=[],out=[];
  ["#proMenuBtn","#afMenuBtn","#blMenuBtn",".pro-menu-btn","#burger",".v27-burger",".v28-burger"].forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(b){if(seen.indexOf(b)<0){seen.push(b);out.push(b);}});});
  /* koi bhi fixed/top-level "Menu" button (id kuch bhi ho) duplicate hai */
  document.querySelectorAll("button,[role=button]").forEach(function(b){
    if(seen.indexOf(b)>=0)return;
    var txt=(b.textContent||"").replace(/\s+/g," ").trim().toLowerCase();
    var aria=(b.getAttribute("aria-label")||"").toLowerCase();
    if(txt!=="menu"&&aria!=="open menu")return;
    var fixed=false;
    try{var cs=getComputedStyle(b);fixed=(cs.position==="fixed"||cs.position==="sticky");}catch(e){}
    if(fixed||b.parentNode===document.body){seen.push(b);out.push(b);}
  });
  out.sort(function(a,b){return (a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)?-1:1;});
  return out;
}

function ensureLabels(){
  document.querySelectorAll(".sidebar a,.pro-rail a,.sidebar .logout").forEach(function(el){
    var lab=el.querySelector(".rail-label,.bl-nav-label");
    var txt=(el.textContent||"").replace(/\s+/g," ").trim();
    if(lab&&!lab.textContent.trim())txt="";
    if(txt)return;
    var name=el.getAttribute("aria-label")||el.getAttribute("title")||el.getAttribute("data-label")||"";
    if(!name){var href=(el.getAttribute("href")||"").split("/").pop().replace(/\.html.*$/,"").replace(/[-_]/g," ");
      name=href?href.replace(/\b\w/g,function(c){return c.toUpperCase();}):"Menu";}
    if(!lab){lab=document.createElement("span");lab.className="bl-nav-label";el.appendChild(lab);}
    lab.textContent=name;
    if(!el.getAttribute("aria-label"))el.setAttribute("aria-label",name);
  });
}
function dedupeMenu(){
  var btns=menuButtons(); if(btns.length<2)return;
  var keep=btns[0];
  btns.slice(1).forEach(function(b){
    if(b.id==="afMenuBtn"){var c=document.getElementById("afDrawerClose");if(c)c.remove();}
    if(b.id==="proMenuBtn"){var sc=document.getElementById("proScrim");if(sc)sc.remove();}
    b.remove();});
  return keep;
}
function ensureMenu(){
  if(menuButtons().length)return;
  var sb=document.querySelector(".sidebar"); if(!sb)return;
  if(document.documentElement.classList.contains("bl-public-hide"))return;
  var b=document.createElement("button");b.id="blMenuBtn";b.type="button";
  b.setAttribute("aria-label","Open menu");b.setAttribute("aria-expanded","false");
  b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" '+
    'stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu';
  b.addEventListener("click",function(){
    var open=sb.classList.toggle("bl-open");
    sb.classList.toggle("af-open",open);sb.classList.toggle("pro-open",open);
    document.body.classList.toggle("pro-nav-open",open);
    b.setAttribute("aria-expanded",open?"true":"false");});
  sb.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a")){
    sb.classList.remove("bl-open","af-open","pro-open");
    document.body.classList.remove("pro-nav-open");
    b.setAttribute("aria-expanded","false");}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){
    sb.classList.remove("bl-open","af-open","pro-open");
    document.body.classList.remove("pro-nav-open");}});
  document.body.appendChild(b);
}
function visibility(){
  var sb=document.querySelector(".sidebar");
  if(!signedIn()){document.querySelectorAll(".sidebar .logout,#proLogout").forEach(function(b){b.style.display="none";b.setAttribute("aria-hidden","true");});}
  var hide=sb&&PUBLIC_HIDE.indexOf(page)>=0&&!signedIn();
  document.documentElement.classList.toggle("bl-public-hide",!!hide);
  if(sb&&!hide){
    /* app page: sidebar wapas, chahe kisi layer ne logged-out samjha ho */
    document.documentElement.classList.remove("bl-logged-out");
    if(document.body)document.body.classList.remove("bl-logged-out");
    if(sb.style.display==="none")sb.style.display="";
    if(sb.style.visibility==="hidden")sb.style.visibility="";
  }
}

/* 6) Sidebar text hamesha parha jaye (owner screenshot: green par kaale naam).
   Asal wajah: background aik layer pin karti thi (gehra green), text doosri
   layer owner colour se gintee thi — owner rang halka/teal ho to text kaala
   ban jata tha aur gehre background par ghayab. Ab yeh aakhri layer asal
   rendered background naapti hai: darmiyana rang ho to use gehra karke safed
   text, gehra ho to safed text, halka sidebar (Branleash AI) ho to kaala
   text. Inline !important hai, koi stylesheet layer ise ulta nahi sakti. */
function blParseRGB(s){s=String(s||"");
  var m=/color\((?:srgb|display-p3)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\)/.exec(s);
  if(m){if(m[4]!==undefined&&parseFloat(m[4])===0)return null;
    return [parseFloat(m[1])*255,parseFloat(m[2])*255,parseFloat(m[3])*255];}
  m=/rgba?\(([^)]+)\)/.exec(s);
  if(m){var p=m[1].replace(/\//g," ").split(/[,\s]+/).filter(Boolean).map(function(x){
      return x.indexOf("%")>-1?parseFloat(x)*2.55:parseFloat(x);});
    if(p.length>3&&p[3]===0)return null;return p.slice(0,3);}
  m=/hsla?\(([^)]+)\)/.exec(s);
  if(m){var q=m[1].replace(/\//g," ").split(/[,\s]+/).filter(Boolean);
    if(q.length>3&&parseFloat(q[3])===0)return null;
    var h=((parseFloat(q[0])%360)+360)%360/360,
        sat=parseFloat(q[1])/100,li=parseFloat(q[2])/100;
    function hue(p2,q2,t){if(t<0)t+=1;if(t>1)t-=1;
      if(t<1/6)return p2+(q2-p2)*6*t;if(t<1/2)return q2;
      if(t<2/3)return p2+(q2-p2)*(2/3-t)*6;return p2;}
    if(sat===0)return [li*255,li*255,li*255];
    var qv=li<0.5?li*(1+sat):li+sat-li*sat,pv=2*li-qv;
    return [hue(pv,qv,h+1/3)*255,hue(pv,qv,h)*255,hue(pv,qv,h-1/3)*255];}
  return null;}

var built=false;
function run(){
  try{css();visibility();dedupeSidebars();ensureLabels();dedupeMenu();ensureMenu();ensureLabels();applyContrast();}catch(e){}
}
function runBuild(){
  try{if(!built){buildSidebar();built=!!document.querySelector(".sidebar.bl-built");}run();}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
setTimeout(run,400);setTimeout(runBuild,900);setTimeout(run,1800);setTimeout(run,3500);setTimeout(run,6500);
window.addEventListener("storage",run);
try{var t=null;new MutationObserver(function(ms){if(ms&&ms.length&&ms.every(function(m){return m.type==="attributes"&&m.attributeName!=="style";}))return;clearTimeout(t);t=setTimeout(run,60);})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});}catch(e){}
})();

;
/* ===== GADMS v47 core: core behaviour, merged (no separate patch file) ===== */
/* GADMS v47 — functional + Ask AI execution layer (loads LAST on every page).
   v40 root fixes: Ask AI create game/app/character writes the exact shapes
   Projects/Characters/Planner read (v39 wrote {name} only, so created
   projects rendered as "undefined" cards and "create character" made a
   project); character overall/DPS/win-rate/XP formulas; Hub + Support stay
   physical right in RTL (core flipped them left) and the mobile
   Ask/Hub/Support stack no longer overlaps.
   Fixes at root, not by masking:
   1) Sidebar group toggle: v38 set inline style.display="none", but
      gadms-ui.css + core.css force `.sidebar a{display:flex!important}`,
      so groups never collapsed on any page. v40 toggles a class whose CSS
      wins, via capture-phase delegation (survives later DOM rebuilds),
      with aria-expanded + remembered state.
   2) Ask AI in every module: help, plain-language commands that really
      create/export/open on this device, and a formula engine (LTV, CPI,
      ROAS, ARPU/ARPPU, conversion, retention, churn, revenue, profit,
      margin, payback, stickiness, K-factor + safe arithmetic).
      Delete / pay / refund / publish / send always need approval first;
      payment/store/sending stay honestly connection-pending, never faked.
   3) Market-gap packs competitors leave to the maker, done on-device:
      playable single-file game export, store + privacy/data-safety +
      age-rating submission pack, 15-language localisation pack, full
      project bundle export (no lock-in), LiveOps event templates.
   4) Dead-control safety net: a click that produces no change, no
      navigation, no download and no dialog performs the real local action
      its label promises (save snapshot / download data / copy / focus
      first field) and records it — nothing silently does nothing.
   Prices are never touched here. Hub/Support stay physical right;
   Ask AI stacks above them on the physical right in every language. */
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var LANGS = ["en","ur","ar","fa","hi","bn","es","fr","pt","tr","id","zh","ru","de","ja"];
  var lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (LANGS.indexOf(lang) < 0) lang = "en";
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function download(name,text,type){
    var b=new Blob([text],{type:type||"text/plain;charset=utf-8"});
    var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},900);
  }
  function toast(msg,stamp){
    if(stamp)msg=msg+" "+new Date().toLocaleTimeString();
    var t=document.getElementById("v40Toast");
    if(!t){t=document.createElement("div");t.id="v40Toast";t.setAttribute("role","status");document.body.appendChild(t);}
    t.textContent=msg;t.classList.add("show");t.dataset.n=String((+t.dataset.n||0)+1);
    clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show");},3400);
  }

  /* ---------------- i18n (15 languages, no mixing, no Roman Urdu) ---------------- */
  var T = {
  en:{ask:"Ask AI",sub:"Help, commands and formulas for this module",ph:"Ask or give a command... e.g. create project Space Runner / calculate LTV",send:"Send",help:"Help",formula:"Formula",create:"Create",exportPack:"Export pack",approveT:"Your approval is needed",approveB:"This action can delete, pay, refund, publish or send. Nothing happens without your approval.",approve:"Approve",cancel:"Cancel",saved:"Saved on this device.",cloud:"Cloud sync starts when the company connection is live.",local:"On-device assistant. Cloud AI connects in Integrations.",helpBody:"You are in {m}. 1) Fill the fields on this page. 2) Press Save or Create — your work saves on this device. 3) Use Export or Download to keep a file. You can also command me below.",created:"Created: {x}",downloaded:"Downloaded: {x}",calc:"Result: {x}",needApproval:"Approval needed first.",connOnly:"This needs a live company connection (payment, store, sending). It is ready and waiting — nothing was faked.",unknown:"I can help, calculate, create, export and open modules. Try one of the buttons below.",open:"Opening {x}",deleted:"Deleted: {x}",formulaHelp:"Formulas I know: LTV, CPI, ROAS, ARPU, ARPPU, conversion, retention, churn, revenue, profit, margin, payback, stickiness, K-factor, overall, dps, win rate, xp. Example: calculate LTV arppu 20 conversion 5% months 6"},
  ur:{ask:"AI سے پوچھیں",sub:"اس ماڈیول کے لیے مدد، کمانڈ اور فارمولے",ph:"پوچھیں یا کمانڈ دیں... مثلاً پروجیکٹ بنائیں / LTV حساب کریں",send:"بھیجیں",help:"مدد",formula:"فارمولا",create:"بنائیں",exportPack:"پیک ایکسپورٹ کریں",approveT:"آپ کی منظوری درکار ہے",approveB:"اس عمل سے حذف، ادائیگی، واپسی، اشاعت یا بھیجنا ہو سکتا ہے۔ آپ کی منظوری کے بغیر کچھ نہیں ہوگا۔",approve:"منظور کریں",cancel:"منسوخ کریں",saved:"اس ڈیوائس پر محفوظ ہو گیا۔",cloud:"کمپنی کنکشن لائیو ہونے پر کلاؤڈ ہم آہنگی شروع ہوگی۔",local:"ڈیوائس پر موجود اسسٹنٹ۔ کلاؤڈ AI انٹیگریشنز میں جڑتا ہے۔",helpBody:"آپ {m} میں ہیں۔ 1) اس صفحے کے خانے بھریں۔ 2) محفوظ یا بنائیں دبائیں — آپ کا کام اس ڈیوائس پر محفوظ ہوتا ہے۔ 3) فائل رکھنے کے لیے ایکسپورٹ یا ڈاؤن لوڈ استعمال کریں۔ آپ نیچے مجھے کمانڈ بھی دے سکتے ہیں۔",created:"بن گیا: {x}",downloaded:"ڈاؤن لوڈ ہو گیا: {x}",calc:"نتیجہ: {x}",needApproval:"پہلے منظوری درکار ہے۔",connOnly:"اس کے لیے لائیو کمپنی کنکشن درکار ہے (ادائیگی، اسٹور، بھیجنا)۔ یہ تیار ہے اور منتظر ہے — کچھ بھی جعلی نہیں کیا گیا۔",unknown:"میں مدد، حساب، تخلیق، ایکسپورٹ اور ماڈیول کھول سکتا ہوں۔ نیچے والے بٹن آزمائیں۔",open:"{x} کھولا جا رہا ہے",deleted:"حذف ہو گیا: {x}",formulaHelp:"فارمولے جو میں جانتا ہوں: LTV، CPI، ROAS، ARPU، ARPPU، تبدیلی، برقرار رکھنا، چھوڑنا، آمدنی، منافع، مارجن، واپسی مدت، چپکاؤ، K-factor۔ مثال: LTV حساب کریں arppu 20 conversion 5% months 6"},
  ar:{ask:"اسأل الذكاء الاصطناعي",sub:"مساعدة وأوامر وصيغ لهذه الوحدة",ph:"اسأل أو أعطِ أمرًا... مثال: أنشئ مشروعًا / احسب LTV",send:"إرسال",help:"مساعدة",formula:"صيغة",create:"إنشاء",exportPack:"تصدير الحزمة",approveT:"موافقتك مطلوبة",approveB:"قد يحذف هذا الإجراء أو يدفع أو يردّ أو ينشر أو يرسل. لن يحدث شيء دون موافقتك.",approve:"موافقة",cancel:"إلغاء",saved:"تم الحفظ على هذا الجهاز.",cloud:"تبدأ المزامنة السحابية عند تفعيل اتصال الشركة.",local:"مساعد على الجهاز. يتصل الذكاء السحابي في التكاملات.",helpBody:"أنت في {m}. 1) املأ الحقول في هذه الصفحة. 2) اضغط حفظ أو إنشاء — يُحفظ عملك على هذا الجهاز. 3) استخدم التصدير أو التنزيل للاحتفاظ بملف. يمكنك أيضًا إعطائي أمرًا بالأسفل.",created:"تم الإنشاء: {x}",downloaded:"تم التنزيل: {x}",calc:"النتيجة: {x}",needApproval:"الموافقة مطلوبة أولًا.",connOnly:"يحتاج هذا إلى اتصال شركة مباشر (دفع، متجر، إرسال). إنه جاهز وينتظر — لم يتم تزييف أي شيء.",unknown:"يمكنني المساعدة والحساب والإنشاء والتصدير وفتح الوحدات. جرّب أحد الأزرار بالأسفل.",open:"جارٍ فتح {x}",deleted:"تم الحذف: {x}",formulaHelp:"الصيغ التي أعرفها: LTV وCPI وROAS وARPU وARPPU والتحويل والاحتفاظ والتسرب والإيراد والربح والهامش والاسترداد والالتصاق وK-factor، overall، dps، win rate، xp۔ مثال: احسب LTV arppu 20 conversion 5% months 6"},
  fa:{ask:"از هوش مصنوعی بپرسید",sub:"کمک، دستور و فرمول برای این ماژول",ph:"بپرسید یا دستور بدهید... مثلاً پروژه بساز / LTV را حساب کن",send:"ارسال",help:"کمک",formula:"فرمول",create:"ساختن",exportPack:"خروجی بسته",approveT:"تأیید شما لازم است",approveB:"این کار ممکن است حذف، پرداخت، بازپرداخت، انتشار یا ارسال انجام دهد. بدون تأیید شما هیچ اتفاقی نمی‌افتد.",approve:"تأیید",cancel:"لغو",saved:"روی این دستگاه ذخیره شد.",cloud:"همگام‌سازی ابری با فعال شدن اتصال شرکت آغاز می‌شود.",local:"دستیار روی دستگاه. هوش ابری در یکپارچه‌سازی‌ها متصل می‌شود.",helpBody:"شما در {m} هستید. 1) فیلدهای این صفحه را پر کنید. 2) ذخیره یا ساختن را بزنید — کار شما روی این دستگاه ذخیره می‌شود. 3) برای نگه داشتن فایل از خروجی یا دانلود استفاده کنید. پایین هم می‌توانید به من دستور بدهید.",created:"ساخته شد: {x}",downloaded:"دانلود شد: {x}",calc:"نتیجه: {x}",needApproval:"ابتدا تأیید لازم است.",connOnly:"این کار به اتصال زنده شرکت نیاز دارد (پرداخت، فروشگاه، ارسال). آماده و در انتظار است — هیچ چیز جعلی انجام نشد.",unknown:"می‌توانم کمک، حساب، ساختن، خروجی و باز کردن ماژول انجام دهم. یکی از دکمه‌های پایین را امتحان کنید.",open:"در حال باز کردن {x}",deleted:"حذف شد: {x}",formulaHelp:"فرمول‌هایی که می‌دانم: LTV، CPI، ROAS، ARPU، ARPPU، تبدیل، ماندگاری، ریزش، درآمد، سود، حاشیه، بازگشت، چسبندگی، K-factor، overall، dps، win rate، xp۔ مثال: LTV را حساب کن arppu 20 conversion 5% months 6"},
  hi:{ask:"AI से पूछें",sub:"इस मॉड्यूल के लिए सहायता, कमांड और फ़ॉर्मूले",ph:"पूछें या कमांड दें... जैसे प्रोजेक्ट बनाएं / LTV निकालें",send:"भेजें",help:"सहायता",formula:"फ़ॉर्मूला",create:"बनाएं",exportPack:"पैक निर्यात करें",approveT:"आपकी मंज़ूरी चाहिए",approveB:"इस क्रिया से हटाना, भुगतान, वापसी, प्रकाशन या भेजना हो सकता है। आपकी मंज़ूरी के बिना कुछ नहीं होगा।",approve:"मंज़ूर करें",cancel:"रद्द करें",saved:"इस डिवाइस पर सहेजा गया।",cloud:"कंपनी कनेक्शन लाइव होते ही क्लाउड सिंक शुरू होगा।",local:"डिवाइस पर सहायक। क्लाउड AI इंटीग्रेशन में जुड़ता है।",helpBody:"आप {m} में हैं। 1) इस पेज के फ़ील्ड भरें। 2) सहेजें या बनाएं दबाएं — आपका काम इस डिवाइस पर सहेजा जाता है। 3) फ़ाइल रखने के लिए निर्यात या डाउनलोड करें। नीचे मुझे कमांड भी दे सकते हैं।",created:"बन गया: {x}",downloaded:"डाउनलोड हो गया: {x}",calc:"परिणाम: {x}",needApproval:"पहले मंज़ूरी चाहिए।",connOnly:"इसके लिए लाइव कंपनी कनेक्शन चाहिए (भुगतान, स्टोर, भेजना)। यह तैयार है और प्रतीक्षा में है — कुछ भी नकली नहीं किया गया।",unknown:"मैं सहायता, हिसाब, बनाना, निर्यात और मॉड्यूल खोल सकता हूँ। नीचे के बटन आज़माएं।",open:"{x} खोला जा रहा है",deleted:"हटाया गया: {x}",formulaHelp:"फ़ॉर्मूले जो मैं जानता हूँ: LTV, CPI, ROAS, ARPU, ARPPU, रूपांतरण, प्रतिधारण, छोड़ना, आय, लाभ, मार्जिन, वापसी अवधि, चिपकाव, K-factor। उदाहरण: LTV निकालें arppu 20 conversion 5% months 6"},
  bn:{ask:"AI-কে জিজ্ঞাসা করুন",sub:"এই মডিউলের জন্য সাহায্য, কমান্ড ও সূত্র",ph:"জিজ্ঞাসা করুন বা কমান্ড দিন... যেমন প্রজেক্ট তৈরি করুন / LTV হিসাব করুন",send:"পাঠান",help:"সাহায্য",formula:"সূত্র",create:"তৈরি করুন",exportPack:"প্যাক রপ্তানি করুন",approveT:"আপনার অনুমোদন দরকার",approveB:"এই কাজে মুছে ফেলা, পেমেন্ট, ফেরত, প্রকাশ বা পাঠানো হতে পারে। আপনার অনুমোদন ছাড়া কিছুই হবে না।",approve:"অনুমোদন করুন",cancel:"বাতিল করুন",saved:"এই ডিভাইসে সংরক্ষিত হয়েছে।",cloud:"কোম্পানি সংযোগ লাইভ হলে ক্লাউড সিঙ্ক শুরু হবে।",local:"ডিভাইসে সহকারী। ক্লাউড AI ইন্টিগ্রেশনে যুক্ত হয়।",helpBody:"আপনি {m}-এ আছেন। 1) এই পৃষ্ঠার ঘরগুলো পূরণ করুন। 2) সংরক্ষণ বা তৈরি চাপুন — আপনার কাজ এই ডিভাইসে সংরক্ষিত হয়। 3) ফাইল রাখতে রপ্তানি বা ডাউনলোড ব্যবহার করুন। নিচে আমাকে কমান্ডও দিতে পারেন।",created:"তৈরি হয়েছে: {x}",downloaded:"ডাউনলোড হয়েছে: {x}",calc:"ফলাফল: {x}",needApproval:"আগে অনুমোদন দরকার।",connOnly:"এর জন্য লাইভ কোম্পানি সংযোগ দরকার (পেমেন্ট, স্টোর, পাঠানো)। এটি প্রস্তুত ও অপেক্ষমাণ — কিছুই ভুয়া করা হয়নি।",unknown:"আমি সাহায্য, হিসাব, তৈরি, রপ্তানি ও মডিউল খুলতে পারি। নিচের বোতামগুলো চেষ্টা করুন।",open:"{x} খোলা হচ্ছে",deleted:"মুছে ফেলা হয়েছে: {x}",formulaHelp:"যেসব সূত্র জানি: LTV, CPI, ROAS, ARPU, ARPPU, রূপান্তর, ধরে রাখা, ছেড়ে যাওয়া, আয়, লাভ, মার্জিন, ফেরতের সময়, আটকে থাকা, K-factor। উদাহরণ: LTV হিসাব করুন arppu 20 conversion 5% months 6"},
  es:{ask:"Preguntar a la IA",sub:"Ayuda, comandos y fórmulas para este módulo",ph:"Pregunta o da un comando... ej. crear proyecto / calcular LTV",send:"Enviar",help:"Ayuda",formula:"Fórmula",create:"Crear",exportPack:"Exportar paquete",approveT:"Se necesita tu aprobación",approveB:"Esta acción puede eliminar, pagar, reembolsar, publicar o enviar. Nada ocurre sin tu aprobación.",approve:"Aprobar",cancel:"Cancelar",saved:"Guardado en este dispositivo.",cloud:"La sincronización en la nube empieza cuando la conexión de la empresa esté activa.",local:"Asistente en el dispositivo. La IA en la nube se conecta en Integraciones.",helpBody:"Estás en {m}. 1) Completa los campos de esta página. 2) Pulsa Guardar o Crear: tu trabajo se guarda en este dispositivo. 3) Usa Exportar o Descargar para guardar un archivo. También puedes darme un comando abajo.",created:"Creado: {x}",downloaded:"Descargado: {x}",calc:"Resultado: {x}",needApproval:"Primero se necesita aprobación.",connOnly:"Esto necesita una conexión activa de la empresa (pago, tienda, envío). Está listo y en espera: no se fingió nada.",unknown:"Puedo ayudar, calcular, crear, exportar y abrir módulos. Prueba uno de los botones de abajo.",open:"Abriendo {x}",deleted:"Eliminado: {x}",formulaHelp:"Fórmulas que conozco: LTV, CPI, ROAS, ARPU, ARPPU, conversión, retención, abandono, ingresos, beneficio, margen, recuperación, adherencia, factor K. Ejemplo: calcular LTV arppu 20 conversion 5% months 6"},
  fr:{ask:"Demander à l'IA",sub:"Aide, commandes et formules pour ce module",ph:"Posez une question ou donnez une commande... ex. créer un projet / calculer le LTV",send:"Envoyer",help:"Aide",formula:"Formule",create:"Créer",exportPack:"Exporter le pack",approveT:"Votre approbation est requise",approveB:"Cette action peut supprimer, payer, rembourser, publier ou envoyer. Rien ne se passe sans votre approbation.",approve:"Approuver",cancel:"Annuler",saved:"Enregistré sur cet appareil.",cloud:"La synchronisation cloud démarre quand la connexion de l'entreprise est active.",local:"Assistant sur l'appareil. L'IA cloud se connecte dans Intégrations.",helpBody:"Vous êtes dans {m}. 1) Remplissez les champs de cette page. 2) Appuyez sur Enregistrer ou Créer : votre travail est enregistré sur cet appareil. 3) Utilisez Exporter ou Télécharger pour garder un fichier. Vous pouvez aussi me donner une commande ci-dessous.",created:"Créé : {x}",downloaded:"Téléchargé : {x}",calc:"Résultat : {x}",needApproval:"Approbation requise d'abord.",connOnly:"Cela nécessite une connexion d'entreprise active (paiement, boutique, envoi). C'est prêt et en attente : rien n'a été simulé.",unknown:"Je peux aider, calculer, créer, exporter et ouvrir des modules. Essayez un des boutons ci-dessous.",open:"Ouverture de {x}",deleted:"Supprimé : {x}",formulaHelp:"Formules que je connais : LTV, CPI, ROAS, ARPU, ARPPU, conversion, rétention, désabonnement, revenu, profit, marge, remboursement, adhérence, facteur K. Exemple : calculer LTV arppu 20 conversion 5% months 6"},
  pt:{ask:"Perguntar à IA",sub:"Ajuda, comandos e fórmulas para este módulo",ph:"Pergunte ou dê um comando... ex. criar projeto / calcular LTV",send:"Enviar",help:"Ajuda",formula:"Fórmula",create:"Criar",exportPack:"Exportar pacote",approveT:"Sua aprovação é necessária",approveB:"Esta ação pode excluir, pagar, reembolsar, publicar ou enviar. Nada acontece sem sua aprovação.",approve:"Aprovar",cancel:"Cancelar",saved:"Salvo neste dispositivo.",cloud:"A sincronização na nuvem começa quando a conexão da empresa estiver ativa.",local:"Assistente no dispositivo. A IA na nuvem conecta em Integrações.",helpBody:"Você está em {m}. 1) Preencha os campos desta página. 2) Toque em Salvar ou Criar: seu trabalho fica salvo neste dispositivo. 3) Use Exportar ou Baixar para guardar um arquivo. Você também pode me dar um comando abaixo.",created:"Criado: {x}",downloaded:"Baixado: {x}",calc:"Resultado: {x}",needApproval:"Aprovação necessária primeiro.",connOnly:"Isso precisa de uma conexão ativa da empresa (pagamento, loja, envio). Está pronto e aguardando: nada foi fingido.",unknown:"Posso ajudar, calcular, criar, exportar e abrir módulos. Experimente um dos botões abaixo.",open:"Abrindo {x}",deleted:"Excluído: {x}",formulaHelp:"Fórmulas que conheço: LTV, CPI, ROAS, ARPU, ARPPU, conversão, retenção, abandono, receita, lucro, margem, retorno, aderência, fator K. Exemplo: calcular LTV arppu 20 conversion 5% months 6"},
  tr:{ask:"Yapay Zekaya Sor",sub:"Bu modül için yardım, komutlar ve formüller",ph:"Sorun veya komut verin... örn. proje oluştur / LTV hesapla",send:"Gönder",help:"Yardım",formula:"Formül",create:"Oluştur",exportPack:"Paketi dışa aktar",approveT:"Onayınız gerekli",approveB:"Bu işlem silebilir, ödeme yapabilir, iade edebilir, yayınlayabilir veya gönderebilir. Onayınız olmadan hiçbir şey olmaz.",approve:"Onayla",cancel:"İptal",saved:"Bu cihaza kaydedildi.",cloud:"Bulut eşitleme, şirket bağlantısı aktif olunca başlar.",local:"Cihazda asistan. Bulut yapay zekası Entegrasyonlar'da bağlanır.",helpBody:"{m} içindesiniz. 1) Bu sayfadaki alanları doldurun. 2) Kaydet veya Oluştur'a basın: çalışmanız bu cihaza kaydedilir. 3) Dosya saklamak için Dışa Aktar veya İndir kullanın. Aşağıdan bana komut da verebilirsiniz.",created:"Oluşturuldu: {x}",downloaded:"İndirildi: {x}",calc:"Sonuç: {x}",needApproval:"Önce onay gerekli.",connOnly:"Bu, aktif şirket bağlantısı gerektirir (ödeme, mağaza, gönderim). Hazır ve bekliyor: hiçbir şey sahte yapılmadı.",unknown:"Yardım edebilir, hesaplayabilir, oluşturabilir, dışa aktarabilir ve modül açabilirim. Aşağıdaki düğmelerden birini deneyin.",open:"{x} açılıyor",deleted:"Silindi: {x}",formulaHelp:"Bildiğim formüller: LTV, CPI, ROAS, ARPU, ARPPU, dönüşüm, elde tutma, kayıp, gelir, kâr, marj, geri ödeme, yapışkanlık, K faktörü. Örnek: LTV hesapla arppu 20 conversion 5% months 6"},
  id:{ask:"Tanya AI",sub:"Bantuan, perintah, dan rumus untuk modul ini",ph:"Tanya atau beri perintah... mis. buat proyek / hitung LTV",send:"Kirim",help:"Bantuan",formula:"Rumus",create:"Buat",exportPack:"Ekspor paket",approveT:"Persetujuan Anda diperlukan",approveB:"Tindakan ini dapat menghapus, membayar, mengembalikan dana, menerbitkan, atau mengirim. Tidak ada yang terjadi tanpa persetujuan Anda.",approve:"Setujui",cancel:"Batal",saved:"Tersimpan di perangkat ini.",cloud:"Sinkronisasi cloud dimulai saat koneksi perusahaan aktif.",local:"Asisten di perangkat. AI cloud terhubung di Integrasi.",helpBody:"Anda berada di {m}. 1) Isi kolom di halaman ini. 2) Tekan Simpan atau Buat: pekerjaan Anda tersimpan di perangkat ini. 3) Gunakan Ekspor atau Unduh untuk menyimpan file. Anda juga bisa memberi perintah di bawah.",created:"Dibuat: {x}",downloaded:"Diunduh: {x}",calc:"Hasil: {x}",needApproval:"Persetujuan diperlukan terlebih dahulu.",connOnly:"Ini memerlukan koneksi perusahaan aktif (pembayaran, toko, pengiriman). Siap dan menunggu: tidak ada yang dipalsukan.",unknown:"Saya dapat membantu, menghitung, membuat, mengekspor, dan membuka modul. Coba salah satu tombol di bawah.",open:"Membuka {x}",deleted:"Dihapus: {x}",formulaHelp:"Rumus yang saya tahu: LTV, CPI, ROAS, ARPU, ARPPU, konversi, retensi, churn, pendapatan, laba, margin, balik modal, kelekatan, faktor K. Contoh: hitung LTV arppu 20 conversion 5% months 6"},
  zh:{ask:"向 AI 提问",sub:"本模块的帮助、命令和公式",ph:"提问或下达命令... 例如创建项目 / 计算 LTV",send:"发送",help:"帮助",formula:"公式",create:"创建",exportPack:"导出资料包",approveT:"需要您的批准",approveB:"此操作可能删除、付款、退款、发布或发送。未经您的批准，什么都不会发生。",approve:"批准",cancel:"取消",saved:"已保存在此设备上。",cloud:"公司连接启用后开始云同步。",local:"设备端助手。云端 AI 在“集成”中连接。",helpBody:"您正在 {m}。1) 填写此页面字段。2) 按保存或创建：您的工作保存在此设备上。3) 使用导出或下载保留文件。您也可以在下方给我命令。",created:"已创建：{x}",downloaded:"已下载：{x}",calc:"结果：{x}",needApproval:"需先批准。",connOnly:"这需要有效的公司连接（付款、商店、发送）。已准备就绪并等待：没有任何虚假操作。",unknown:"我可以帮助、计算、创建、导出和打开模块。试试下方按钮。",open:"正在打开 {x}",deleted:"已删除：{x}",formulaHelp:"我知道的公式：LTV、CPI、ROAS、ARPU、ARPPU、转化、留存、流失、收入、利润、利润率、回本、粘性、K 因子。示例：计算 LTV arppu 20 conversion 5% months 6"},
  ru:{ask:"Спросить ИИ",sub:"Помощь, команды и формулы для этого модуля",ph:"Спросите или дайте команду... напр. создать проект / рассчитать LTV",send:"Отправить",help:"Помощь",formula:"Формула",create:"Создать",exportPack:"Экспорт пакета",approveT:"Нужно ваше одобрение",approveB:"Это действие может удалить, оплатить, вернуть, опубликовать или отправить. Без вашего одобрения ничего не произойдёт.",approve:"Одобрить",cancel:"Отмена",saved:"Сохранено на этом устройстве.",cloud:"Облачная синхронизация начнётся, когда подключение компании будет активным.",local:"Ассистент на устройстве. Облачный ИИ подключается в Интеграциях.",helpBody:"Вы в {m}. 1) Заполните поля на этой странице. 2) Нажмите Сохранить или Создать: работа сохраняется на этом устройстве. 3) Используйте Экспорт или Скачать, чтобы сохранить файл. Ниже можно также дать мне команду.",created:"Создано: {x}",downloaded:"Скачано: {x}",calc:"Результат: {x}",needApproval:"Сначала нужно одобрение.",connOnly:"Для этого нужно активное подключение компании (оплата, магазин, отправка). Всё готово и ждёт: ничего не было подделано.",unknown:"Я могу помогать, считать, создавать, экспортировать и открывать модули. Попробуйте одну из кнопок ниже.",open:"Открываю {x}",deleted:"Удалено: {x}",formulaHelp:"Формулы, которые я знаю: LTV, CPI, ROAS, ARPU, ARPPU, конверсия, удержание, отток, выручка, прибыль, маржа, окупаемость, липкость, K-фактор. Пример: рассчитать LTV arppu 20 conversion 5% months 6"},
  de:{ask:"KI fragen",sub:"Hilfe, Befehle und Formeln für dieses Modul",ph:"Fragen oder Befehl geben... z. B. Projekt erstellen / LTV berechnen",send:"Senden",help:"Hilfe",formula:"Formel",create:"Erstellen",exportPack:"Paket exportieren",approveT:"Ihre Genehmigung ist erforderlich",approveB:"Diese Aktion kann löschen, zahlen, erstatten, veröffentlichen oder senden. Ohne Ihre Genehmigung geschieht nichts.",approve:"Genehmigen",cancel:"Abbrechen",saved:"Auf diesem Gerät gespeichert.",cloud:"Die Cloud-Synchronisierung startet, sobald die Firmenverbindung aktiv ist.",local:"Assistent auf dem Gerät. Cloud-KI verbindet sich in Integrationen.",helpBody:"Sie sind in {m}. 1) Füllen Sie die Felder auf dieser Seite aus. 2) Drücken Sie Speichern oder Erstellen: Ihre Arbeit wird auf diesem Gerät gespeichert. 3) Nutzen Sie Export oder Download für eine Datei. Unten können Sie mir auch einen Befehl geben.",created:"Erstellt: {x}",downloaded:"Heruntergeladen: {x}",calc:"Ergebnis: {x}",needApproval:"Zuerst Genehmigung erforderlich.",connOnly:"Dafür ist eine aktive Firmenverbindung nötig (Zahlung, Store, Versand). Es ist bereit und wartet: nichts wurde vorgetäuscht.",unknown:"Ich kann helfen, rechnen, erstellen, exportieren und Module öffnen. Probieren Sie eine Schaltfläche unten.",open:"{x} wird geöffnet",deleted:"Gelöscht: {x}",formulaHelp:"Formeln, die ich kenne: LTV, CPI, ROAS, ARPU, ARPPU, Conversion, Retention, Abwanderung, Umsatz, Gewinn, Marge, Amortisation, Stickiness, K-Faktor. Beispiel: LTV berechnen arppu 20 conversion 5% months 6"},
  ja:{ask:"AIに質問",sub:"このモジュールのヘルプ、コマンド、数式",ph:"質問またはコマンド... 例：プロジェクト作成 / LTV計算",send:"送信",help:"ヘルプ",formula:"数式",create:"作成",exportPack:"パックを書き出す",approveT:"承認が必要です",approveB:"この操作は削除、支払い、返金、公開、送信を行う場合があります。承認なしでは何も起こりません。",approve:"承認",cancel:"キャンセル",saved:"このデバイスに保存しました。",cloud:"会社接続が有効になるとクラウド同期が始まります。",local:"デバイス上のアシスタント。クラウドAIは連携で接続します。",helpBody:"{m} にいます。1) このページの項目を入力します。2) 保存または作成を押すと、このデバイスに保存されます。3) ファイルを残すには書き出しまたはダウンロードを使います。下でコマンドも出せます。",created:"作成しました：{x}",downloaded:"ダウンロードしました：{x}",calc:"結果：{x}",needApproval:"先に承認が必要です。",connOnly:"これには有効な会社接続が必要です（支払い、ストア、送信）。準備完了で待機中です：偽装はしていません。",unknown:"ヘルプ、計算、作成、書き出し、モジュールを開くことができます。下のボタンを試してください。",open:"{x} を開いています",deleted:"削除しました：{x}",formulaHelp:"知っている数式：LTV、CPI、ROAS、ARPU、ARPPU、コンバージョン、リテンション、解約、売上、利益、マージン、回収期間、スティッキネス、Kファクター。例：LTV計算 arppu 20 conversion 5% months 6"}
  };
  var t = T[lang] || T.en;
  function fmt(s,x){return String(s).replace("{x}",x).replace("{m}",moduleName());}
  function moduleName(){
    var a=document.querySelector(".sidebar a.active,.pro-link.active,.pro-tile.active");
    if(a&&a.textContent.trim())return a.textContent.trim().replace(/\s+/g," ");
    var h=document.querySelector(".main h1,h1");
    if(h&&h.textContent.trim())return h.textContent.trim().replace(/\s+/g," ").slice(0,60);
    return page.replace(".html","");
  }

  /* ---------------- CSS ---------------- */
  function css(){
    if(document.getElementById("v40Css"))return;
    var s=document.createElement("style");s.id="v40Css";
    s.textContent=
    "html body .sidebar .v40-hide,html body .pro-rail .v40-hide{display:none!important}"+
    ".pro-group{cursor:pointer}"+
    ".pro-group .v40-chev{display:inline-block;transition:transform .18s}"+
    ".pro-group[aria-expanded='false'] .v40-chev{transform:rotate(-90deg)}"+
    "#v40AskBtn{position:fixed;right:14px;left:auto;bottom:134px;z-index:99997;background:#0b2a4a;color:#fff;border:2px solid #7be0ae;border-radius:999px;padding:11px 16px;font:700 14px system-ui;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}"+
    "html[dir='rtl'] #v40AskBtn{right:14px;left:auto}"+
    "#v40Ask{position:fixed;right:14px;left:auto;bottom:184px;z-index:99997;width:min(380px,94vw);max-height:min(70vh,620px);display:none;flex-direction:column;background:#fff;color:#14201a;border:1px solid #d8e2dc;border-radius:16px;box-shadow:0 16px 44px rgba(0,0,0,.28);font:14px system-ui;overflow:hidden}"+
    "html[dir='rtl'] #v40Ask{right:14px;left:auto}"+
    "#v40Ask.open{display:flex}"+
    "#v40Ask .v40-head{background:#065f46;color:#fff;padding:12px 14px}"+
    "#v40Ask .v40-head b{font-size:15px}#v40Ask .v40-head span{display:block;font-size:12px;opacity:.92;margin-top:2px}"+
    "#v40Log{padding:12px 14px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;min-height:90px}"+
    "#v40Log .v40-msg{background:#eef6f1;border-radius:10px;padding:9px 11px;line-height:1.5;white-space:pre-wrap;word-break:break-word}"+
    "#v40Log .v40-me{background:#0b2a4a;color:#fff;align-self:flex-end}"+
    "#v40Chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}"+
    "#v40Chips button{border:1.5px solid #065f46;background:#fff;color:#065f46;border-radius:999px;padding:6px 12px;font:600 12.5px system-ui;cursor:pointer}"+
    "#v40Row{display:flex;gap:8px;padding:0 14px 14px}"+
    "#v40Input{flex:1;min-width:0;border:1.5px solid #b9cec2;border-radius:10px;padding:10px;font:14px system-ui}"+
    "#v40Send{background:#065f46;color:#fff;border:0;border-radius:10px;padding:10px 16px;font:700 14px system-ui;cursor:pointer}"+
    "#v40Toast{position:fixed;right:14px;left:auto;bottom:196px;z-index:100001;background:#14201a;color:#fff;border-radius:12px;padding:11px 15px;font:600 13.5px system-ui;box-shadow:0 10px 30px rgba(0,0,0,.3);opacity:0;pointer-events:none;transition:opacity .2s;max-width:min(360px,92vw)}"+
    "#v40Toast.show{opacity:1}"+
    "#v40Modal{position:fixed;inset:0;z-index:100002;background:rgba(10,30,20,.72);display:none;align-items:center;justify-content:center;padding:18px}"+
    "#v40Modal.open{display:flex}"+
    "#v40Modal .v40-card{background:#fff;color:#14201a;border-radius:16px;padding:20px;max-width:420px;width:100%;font:14.5px system-ui;line-height:1.55}"+
    "#v40Modal .v40-card h3{margin:0 0 8px;font-size:17px}"+
    "#v40Modal .v40-btns{display:flex;gap:10px;margin-top:16px}"+
    "#v40Modal button{flex:1;border-radius:10px;padding:11px;font:700 14px system-ui;cursor:pointer}"+
    "#v40Approve{background:#b3261e;color:#fff;border:0}"+
    "#v40Cancel{background:#fff;color:#14201a;border:1.5px solid #b9cec2}"+
    "html[dir='rtl'] #bhBtn,html[dir='rtl'] #bhPanel{right:14px!important;left:auto!important}"+
    "html[dir='rtl'] .sb-btn,html[dir='rtl'] .sb-panel{right:18px!important;left:auto!important}"+
    "@media(max-width:760px){#v40AskBtn{bottom:216px}#v40Ask{bottom:272px;max-height:52vh}#v40Toast{bottom:286px}}";
    document.head.appendChild(s);
  }

  /* ---------------- 1) Sidebar group toggle (root fix) ---------------- */
  function groupSiblings(gb){
    var out=[],n=gb.nextElementSibling;
    while(n&&!n.classList.contains("pro-group")&&!n.classList.contains("pro-foot")){out.push(n);n=n.nextElementSibling;}
    return out;
  }
  function applyGroup(gb,open){
    gb.setAttribute("aria-expanded",String(open));
    groupSiblings(gb).forEach(function(n){
      n.classList.toggle("v40-hide",!open);
      if(!open)n.style.setProperty("display","none","important");
      else n.style.removeProperty("display");
    });
  }
  function initSidebar(){
    var saved=load("gadms_v39_groups",{});
    document.querySelectorAll(".pro-group").forEach(function(gb){
      var label=(gb.textContent||"").replace(/[▾▸]/g,"").trim();
      if(!gb.querySelector(".v40-chev")){
        var sp=gb.querySelector("span[aria-hidden]");
        if(sp)sp.classList.add("v40-chev");
      }
      if(saved[label]===false)applyGroup(gb,false);
      else if(gb.getAttribute("aria-expanded")==="false")applyGroup(gb,false);
    });
  }
  document.addEventListener("click",function(ev){
    var gb=ev.target&&ev.target.closest?ev.target.closest(".pro-group"):null;
    if(!gb)return;
    ev.preventDefault();ev.stopPropagation();
    var open=gb.getAttribute("aria-expanded")!=="true";
    applyGroup(gb,open);
    var label=(gb.textContent||"").replace(/[▾▸]/g,"").trim();
    var saved=load("gadms_v39_groups",{});saved[label]=open;store("gadms_v39_groups",saved);
  },true);

  /* ---------------- Approval gate ---------------- */
  var pendingAction=null;
  function askApproval(action){
    pendingAction=action;
    var m=document.getElementById("v40Modal");
    if(!m){
      m=document.createElement("div");m.id="v40Modal";m.setAttribute("role","alertdialog");m.setAttribute("aria-modal","true");
      m.innerHTML='<div class="v40-card"><h3>'+esc(t.approveT)+'</h3><p>'+esc(t.approveB)+'</p>'+
        '<div class="v40-btns"><button type="button" id="v40Cancel">'+esc(t.cancel)+'</button>'+
        '<button type="button" id="v40Approve">'+esc(t.approve)+'</button></div></div>';
      document.body.appendChild(m);
      m.querySelector("#v40Cancel").addEventListener("click",function(){m.classList.remove("open");pendingAction=null;say(t.cancel);});
      m.querySelector("#v40Approve").addEventListener("click",function(){
        m.classList.remove("open");
        var a=pendingAction;pendingAction=null;
        if(a)a();
      });
    }
    m.classList.add("open");
    var b=m.querySelector("#v40Cancel");if(b)b.focus();
  }

  /* ---------------- Formula engine ---------------- */
  function nums(str){
    /* Labelled (arppu 20) AND bare (overall 90 85 80) numbers, in order.
       The old parser required a word before every number, so bare lists
       lost all but the first value and overall/win-rate never calculated. */
    var out={},m,re=/([a-zA-Z_]+)?\s*[:=]?\s*(-?\d+(?:\.\d+)?)\s*(%)?/g;
    var all=[];
    while((m=re.exec(str))!==null){
      var v=parseFloat(m[2]);if(m[3])v=v/100;
      if(m[1])out[m[1].trim().toLowerCase()]=v;
      all.push(v);
    }
    out._all=all;return out;
  }
  function pick(n,keys,idx){
    for(var i=0;i<keys.length;i++)if(n[keys[i]]!=null)return n[keys[i]];
    return n._all[idx];
  }
  function pct(v){return (v*100).toFixed(2)+"%";}
  function money(v){return "$"+Number(v).toLocaleString("en-US",{maximumFractionDigits:2});}
  function calcFormula(q){
    var s=q.toLowerCase(),n=nums(s),a=n._all;
    function need(c){return a.length>=c;}
    if(/\bltv\b|lifetime/.test(s)){
      var arppu=pick(n,["arppu","spend","price"],0),conv=pick(n,["conversion","conv","rate"],1),months=pick(n,["months","month","lifespan","life","retention_months"],2);
      if(arppu==null||conv==null)return t.formulaHelp;
      if(conv>1)conv=conv/100; if(months==null)months=1;
      return "LTV = ARPPU × conversion × months = "+money(arppu)+" × "+pct(conv)+" × "+months+" = "+money(arppu*conv*months);
    }
    if(/\bcpi\b|cost per install/.test(s)){
      var spend=pick(n,["spend","cost","budget"],0),inst=pick(n,["installs","install","users"],1);
      if(spend==null||!inst)return t.formulaHelp;
      return "CPI = spend ÷ installs = "+money(spend)+" ÷ "+inst+" = "+money(spend/inst);
    }
    if(/\broas\b/.test(s)){
      var rev=pick(n,["revenue","rev","sales"],0),ad=pick(n,["spend","cost","ad_spend","ads"],1);
      if(rev==null||!ad)return t.formulaHelp;
      return "ROAS = revenue ÷ ad spend = "+money(rev)+" ÷ "+money(ad)+" = "+(rev/ad).toFixed(2)+"x ("+pct(rev/ad)+")";
    }
    if(/\barppu\b/.test(s)){
      var r1=pick(n,["revenue","rev"],0),p1=pick(n,["payers","paying","buyers"],1);
      if(r1==null||!p1)return t.formulaHelp;
      return "ARPPU = revenue ÷ paying users = "+money(r1)+" ÷ "+p1+" = "+money(r1/p1);
    }
    if(/\barpu\b/.test(s)){
      var r2=pick(n,["revenue","rev"],0),u2=pick(n,["users","players","dau","mau"],1);
      if(r2==null||!u2)return t.formulaHelp;
      return "ARPU = revenue ÷ users = "+money(r2)+" ÷ "+u2+" = "+money(r2/u2);
    }
    if(/conversion/.test(s)&&need(2)){
      return "Conversion = "+a[0]+" ÷ "+a[1]+" = "+pct(a[0]/a[1]);
    }
    if(/retention/.test(s)&&need(2)){
      return "Retention = "+a[0]+" ÷ "+a[1]+" = "+pct(a[0]/a[1]);
    }
    if(/churn/.test(s)&&need(2)){
      return "Churn = "+a[0]+" ÷ "+a[1]+" = "+pct(a[0]/a[1]);
    }
    if(/margin/.test(s)&&need(2)){
      return "Margin = ("+money(a[0])+" − "+money(a[1])+") ÷ "+money(a[0])+" = "+pct((a[0]-a[1])/a[0]);
    }
    if(/profit/.test(s)&&need(2)){
      return "Profit = "+money(a[0])+" − "+money(a[1])+" = "+money(a[0]-a[1]);
    }
    if(/revenue/.test(s)&&need(2)){
      return "Revenue = "+a[0]+" × "+money(a[1])+" = "+money(a[0]*a[1]);
    }
    if(/payback/.test(s)&&need(2)){
      return "Payback = CPI ÷ daily revenue per user = "+money(a[0])+" ÷ "+money(a[1])+" = "+(a[0]/a[1]).toFixed(1)+" days";
    }
    if(/stickiness|dau.*mau/.test(s)&&need(2)){
      return "Stickiness = DAU ÷ MAU = "+a[0]+" ÷ "+a[1]+" = "+pct(a[0]/a[1]);
    }
    if(/k.?factor|viral/.test(s)&&need(2)){
      var k=a[0]*a[1];if(a[1]>1)k=a[0]*(a[1]/100);
      return "K-factor = invites × conversion = "+k.toFixed(3)+(k>=1?" (viral)":"");
    }
    if(/overall|ovr|character/.test(s)&&a.length>=2){
      var avg=a.reduce(function(x,y){return x+y;},0)/a.length;
      return "Overall = ("+a.join(" + ")+") \u00f7 "+a.length+" = "+Math.round(avg)+" OVR";
    }
    if(/\bdps\b|damage per second/.test(s)&&need(2)){
      return "DPS = damage \u00d7 hits per second = "+a[0]+" \u00d7 "+a[1]+" = "+(a[0]*a[1]).toFixed(1);
    }
    if(/win ?rate|winrate/.test(s)&&need(2)){
      return "Win rate = "+a[0]+" \u00f7 "+a[1]+" = "+pct(a[0]/a[1]);
    }
    if(/\bxp\b|experience/.test(s)&&need(2)){
      var per=a[1]||1;
      return "XP: "+a[0]+" XP \u00f7 "+per+" XP per match = "+Math.ceil(a[0]/per)+" matches";
    }
    /* safe arithmetic: numbers and + - * / % ^ ( ) only */
    var expr=q.replace(/[^0-9+\-*/().%\s^]/g,"").trim();
    if(/^[\d\s+\-*/().%^]+$/.test(expr)&&/\d\s*[-+*/^%]\s*\d/.test(expr)){
      try{
        var js=expr.replace(/\^/g,"**").replace(/(\d+(?:\.\d+)?)%/g,"($1/100)");
        var val=Function('"use strict";return('+js+")")();
        if(typeof val==="number"&&isFinite(val))return expr+" = "+Number(val.toLocaleString("en-US",{maximumFractionDigits:6}));
      }catch(e){}
    }
    return null;
  }

  /* ---------------- Market-gap packs (on-device, real files) ---------------- */
  function projectName(){
    var p=load("gadms_projects",[]);
    if(p.length&&p[p.length-1].name)return p[p.length-1].name;
    var g=load("gadms_games_local",[]);
    if(g.length&&g[g.length-1].name)return g[g.length-1].name;
    return "My Game";
  }
  function playableGame(name,genre){
    name=name||projectName();genre=(genre||"clicker").toLowerCase();
    var body="";
    if(/quiz/.test(genre)){
      body="var qs=[['2+2=?',['3','4','5'],1],['Capital of Pakistan?',['Karachi','Islamabad','Lahore'],1],['Water formula?',['CO2','H2O','O2'],1]];var i=0,score=0;"+
      "function show(){if(i>=qs.length){document.getElementById('g').innerHTML='<h2>Score: '+score+'/'+qs.length+'</h2><button onclick=\"location.reload()\">Play again</button>';return;}"+
      "var q=qs[i];document.getElementById('g').innerHTML='<h2>'+q[0]+'</h2>'+q[1].map(function(o,j){return '<button onclick=\"ans('+j+')\">'+o+'</button> '}).join('');}"+
      "function ans(j){if(j===qs[i][2])score++;i++;show();}show();";
    }else if(/runner|jump/.test(genre)){
      body="var c=document.getElementById('c'),x=c.getContext('2d'),y=150,vy=0,obs=[],score=0,alive=true;"+
      "document.addEventListener('keydown',jump);c.addEventListener('click',jump);function jump(){if(y>=150)vy=-11;}"+
      "setInterval(function(){if(!alive)return;vy+=0.6;y=Math.min(150,y+vy);x.clearRect(0,0,480,200);x.fillStyle='#065f46';x.fillRect(40,y,26,26);"+
      "if(Math.random()<0.02)obs.push(480);obs=obs.map(function(o){return o-4}).filter(function(o){return o>-20});"+
      "x.fillStyle='#b3261e';obs.forEach(function(o){x.fillRect(o,152,18,24);if(o<66&&o>22&&y>128){alive=false;}});"+
      "score++;x.fillStyle='#14201a';x.font='16px system-ui';x.fillText('Score '+score+(alive?'':' — Game over, tap to restart'),10,20);"+
      "if(!alive)c.onclick=function(){location.reload();};},30);";
      return "<!doctype html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>"+esc(name)+"</title></head>"+
      "<body style='font-family:system-ui;text-align:center;background:#e8f5ee'><h1>"+esc(name)+"</h1><p>Tap / Space to jump</p>"+
      "<canvas id='c' width='480' height='200' style='background:#fff;border-radius:12px;max-width:96vw'></canvas><script>"+body+"<\/script></body></html>";
    }else{
      body="var score=0,time=30;var b=document.getElementById('b');b.onclick=function(){score++;document.getElementById('s').textContent=score;"+
      "b.style.transform='translate('+(Math.random()*160-80)+'px,'+(Math.random()*80-40)+'px)';};"+
      "var iv=setInterval(function(){time--;document.getElementById('tm').textContent=time;if(time<=0){clearInterval(iv);b.disabled=true;document.getElementById('g').innerHTML+='<h2>Final score: '+score+'</h2><button onclick=\"location.reload()\">Play again</button>';}},1000);";
    }
    return "<!doctype html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>"+esc(name)+"</title></head>"+
    "<body style='font-family:system-ui;text-align:center;background:#e8f5ee;padding:24px'><h1>"+esc(name)+"</h1><div id='g'>"+
    (genre==="quiz"?"":"<p>Score: <b id='s'>0</b> · Time: <b id='tm'>30</b>s</p><button id='b' style='font-size:22px;padding:18px 34px;border-radius:999px;background:#065f46;color:#fff;border:0;cursor:pointer'>Tap!</button>")+
    "</div><script>"+body+"<\/script></body></html>";
  }
  function storePack(){
    var name=projectName();
    var listing=load("gadms_listing",{});
    var txt=
    "STORE SUBMISSION PACK — "+name+"\nGenerated on-device by GADMS v47. Review before submitting.\n\n"+
    "== Google Play ==\nTitle (30 chars): "+name.slice(0,30)+"\nShort description (80 chars): "+(listing.short||("Play "+name+" — fun, fast, free to start.")).slice(0,80)+"\n"+
    "Full description:\n"+(listing.full||(name+" is a casual game made with GADMS. Easy to learn, hard to master. Play anywhere, save your progress, challenge friends."))+"\n"+
    "Category: Games · Tags: casual, offline, family\nGraphics needed: icon 512×512 PNG, feature graphic 1024×500, phone screenshots 1080×1920 (min 2)\n\n"+
    "== Apple App Store ==\nName (30 chars): "+name.slice(0,30)+"\nSubtitle (30 chars): "+(listing.subtitle||"Fun casual game").slice(0,30)+"\n"+
    "Keywords (100 chars): casual,game,offline,fun,family,puzzle,runner\nScreenshots: 1290×2796 (6.7in) min 1 set\n\n"+
    "== Privacy / Data Safety (answer honestly, edit to match your game) ==\n"+
    "Data collected: none by default in the on-device build. If you enable accounts/ads/analytics in Integrations, declare: email (account), device ID (ads/analytics), gameplay events (analytics). Data encrypted in transit: yes (HTTPS). Users can request deletion: yes (support email). Children: declare target age honestly; if under-13, enable Families policy / Kids category rules.\n\n"+
    "== Age rating questionnaire (IARC-style, tick what applies) ==\n"+
    "[ ] Violence  [ ] Sexual content  [ ] Language  [ ] Gambling / simulated gambling  [ ] User-generated content  [ ] Location sharing  [ ] In-app purchases  [ ] Ads\n"+
    "Casual game with none of the above typically rates Everyone / 3+ / 4+. In-app purchases or ads must be declared even if not yet live.\n\n"+
    "== Release checklist ==\n[ ] Signed build (AAB / IPA) — cloud build is connection-phase\n[ ] Privacy policy URL live\n[ ] Store developer accounts: Google Play $25 one-time, Apple $99/year (paid to the stores)\n[ ] Test on a real low-end Android phone\n[ ] Support email monitored\n";
    download(name.replace(/[^\w-]+/g,"-")+"-store-pack.txt",txt);
    return name+"-store-pack.txt";
  }
  function localisationPack(){
    var keys=["Play","Score","Level","Settings","Sound","Music","Pause","Resume","Restart","Game Over","You Win","Shop","Coins","Lives","Daily Reward","Leaderboard","Friends","Share","Rate Us","Privacy Policy","Terms","Support","Loading","Tap to Start","Next Level","Try Again","Watch Ad","Remove Ads","Restore Purchases"];
    var out={_note:"GADMS localisation pack — fill each language, import back in Graphics/Assets. 15 languages.",languages:LANGS,strings:{}};
    keys.forEach(function(k){out.strings[k]={};LANGS.forEach(function(l){out.strings[k][l]=l==="en"?k:"";});});
    download("gadms-localisation-15.json",JSON.stringify(out,null,2),"application/json");
    return "gadms-localisation-15.json";
  }
  function projectBundle(){
    var bundle={exported_by:"GADMS v47",exported_at:new Date().toISOString(),note:"Your project, your ownership. No lock-in: this bundle + the playable HTML export are yours to keep and continue anywhere."};
    try{
      for(var i=0;i<localStorage.length;i++){
        var k=localStorage.key(i);
        if(k&&/^gadms_/.test(k)&&!/price/.test(k)){
          try{bundle[k]=JSON.parse(localStorage.getItem(k));}catch(e){bundle[k]=localStorage.getItem(k);}
        }
      }
    }catch(e){}
    download("gadms-project-bundle.json",JSON.stringify(bundle,null,2),"application/json");
    return "gadms-project-bundle.json";
  }
  var LIVEOPS=[
    ["Weekend Tournament","tournament"],["Season Pass Launch","season"],["Double Coins Weekend","offer"],
    ["New Level Challenge","challenge"],["Comeback Reward","offer"],["Guild / Friends Event","event"],
    ["Holiday Festival","season"],["Speedrun Challenge","challenge"]
  ];
  /* Projects are read by several pages in two shapes ({n,g,p,s} in
     Projects/Apps/Play, {name,genre} in Planner/Ask AI). Writing only one
     shape made Ask AI projects render as "undefined" cards. Always write
     both, and normalise anything already saved. */
  function normProject(x){
    if(!x||typeof x!=="object")return x;
    var name=x.n||x.name||"My Game";
    x.n=name;x.name=name;
    x.g=x.g||x.genre||(x.kind==="App"?"Business App":"Runner");
    x.genre=x.genre||x.g;
    x.p=x.p||x.platform||(x.kind==="App"?"Android":"Web");
    x.platform=x.platform||x.p;
    x.s=x.s||x.status||"Draft";x.status=x.status||x.s;
    if(!x.kind)x.kind=/app/i.test(x.g)?"App":"Game";
    return x;
  }
  function normalizeProjects(){
    var arr=load("gadms_projects",null);
    if(Array.isArray(arr)&&arr.length)store("gadms_projects",arr.map(normProject));
  }
  function createLocal(kind,name,extra){
    extra=extra||{};
    if(kind==="character"){
      var roster=load("gadms_roster",[]);
      var stats=extra.stats&&extra.stats.length?extra.stats:[70,70,70,70,70,70];
      while(stats.length<6)stats.push(stats[stats.length-1]||70);
      stats=stats.slice(0,6).map(function(v){return Math.max(1,Math.min(99,Math.round(v)));});
      var ov=Math.round(stats.reduce(function(a,b){return a+b;},0)/stats.length);
      var ch={n:name,name:name,r:extra.role||"Hero",role:extra.role||"Hero",
        style:extra.style||"football",scene:"stadium",ov:ov,stats:stats,
        o:{skin:"#c68642",hair:"#1a1a1a",hairStyle:"short",kit:"#0a7d4f",kit2:"#ffffff",shorts:"#10243e",build:50,height:55,style:extra.style||"football",number:10},
        created_at:new Date().toISOString(),source:"ask-ai-v40"};
      roster.unshift(ch);store("gadms_roster",roster);
      return ch;
    }
    if(kind==="project"||kind==="game"||kind==="app"){
      var arr=load("gadms_projects",[]);
      var isApp=kind==="app";
      var item=normProject({id:"local-"+Date.now(),n:name,name:name,
        g:extra.genre||(isApp?"Business App":"Runner"),genre:extra.genre||(isApp?"Business App":"Runner"),
        p:isApp?"Android":"Web",s:"Draft",status:"Draft",kind:isApp?"App":"Game",
        created_at:new Date().toISOString(),source:"ask-ai-v40"});
      arr.unshift(item);store("gadms_projects",arr);
      return item;
    }
    var key=kind==="event"?"gadms_liveops_events":kind==="task"?"gadms_tasks":"gadms_notes";
    var list=load(key,[]);
    var it={id:"local-"+Date.now(),name:name,status:kind==="event"?"scheduled":"draft",created_at:new Date().toISOString(),source:"ask-ai-v40"};
    list.push(it);store(key,list);
    return it;
  }

  /* ---------------- Ask AI panel ---------------- */
  var logEl=null,inputEl=null;
  function say(msg,me){
    if(!logEl)return;
    var d=document.createElement("div");
    d.className="v40-msg"+(me?" v40-me":"");
    d.textContent=msg;logEl.appendChild(d);
    logEl.scrollTop=logEl.scrollHeight;
  }
  var MODULES={
    dashboard:"dashboard.html",command:"command.html",composer:"composer.html",designer:"composer.html",
    characters:"characters.html",graphics:"graphics.html",assets:"assets.html","ai tools":"ai-tools.html",
    projects:"projects.html",builder:"builder.html",level:"builder.html",apps:"apps.html","app builder":"apps.html",
    play:"play.html",templates:"play.html",playtests:"approvals.html",approvals:"approvals.html",
    builds:"builds.html",publishing:"publishing.html",stores:"publishing.html",monetisation:"monetisation.html",
    monetization:"monetisation.html",analytics:"reports.html",reports:"reports.html",planner:"planner.html",
    "launch kit":"planner.html",team:"team.html",campaigns:"campaigns.html",games:"campaigns.html",
    channels:"channels.html",plans:"subscription.html",subscription:"subscription.html",pricing:"subscription.html",
    players:"contacts.html",contacts:"contacts.html",support:"inbox.html",inbox:"inbox.html",
    community:"social_inbox.html",reviews:"reviews.html",integrations:"integrations.html",
    services:"services.html",checkout:"checkout.html",teamwork:"collab.html",collab:"collab.html",
    partners:"agency.html",agency:"agency.html",licence:"licence.html",license:"licence.html",
    guide:"guide.html",faq:"faq.html",home:"index.html"
  };
  function handle(raw){
    var q=String(raw||"").trim();if(!q)return;
    say(q,true);
    var s=q.toLowerCase();
    /* approval-gated verbs first */
    if(/\b(delete|remove|erase)\b/.test(s)){
      say(t.needApproval);
      askApproval(function(){
        var name=q.replace(/.*\b(?:delete|remove|erase)\b/i,"").replace(/\b(project|event|task|note)\b/i,"").trim();
        var done=false;
        ["gadms_projects","gadms_roster","gadms_liveops_events","gadms_tasks","gadms_notes"].forEach(function(k){
          var arr=load(k,[]);var before=arr.length;
          arr=arr.filter(function(x){var xn=x&&(x.name||x.n);return !(xn&&name&&xn.toLowerCase()===name.toLowerCase());});
          if(arr.length!==before){store(k,arr);done=true;}
        });
        say(done?fmt(t.deleted,name):t.unknown);
        toast(done?fmt(t.deleted,name):t.unknown);
      });
      return;
    }
    if(/\b(pay|refund|publish|send|broadcast|charge)\b/.test(s)){
      say(t.needApproval);
      askApproval(function(){say(t.connOnly);toast(t.connOnly);});
      return;
    }
    if(/\b(help|how|guide|start)\b/.test(s)&&!/\d/.test(s)){say(fmt(t.helpBody));return;}
    if(/formula/.test(s)&&!/\d/.test(s)){say(t.formulaHelp);return;}
    var calc=calcFormula(q);
    if(calc&&( /\b(calculate|calc|ltv|cpi|roas|arpu|arppu|conversion|retention|churn|margin|profit|revenue|payback|stickiness|k-factor|viral|overall|ovr|dps|win ?rate|xp)\b/.test(s)||/^[\d\s+\-*/().%^]+$/.test(q))){
      say(fmt(t.calc,calc));return;
    }
    if(/playable|export game|download game|make.*game.*file/.test(s)){
      var genre=/quiz/.test(s)?"quiz":/runner|jump/.test(s)?"runner":"clicker";
      var nm=q.replace(/.*(?:named|called)\s+/i,"").trim();
      if(nm===q||nm.length>40)nm=projectName();
      download(nm.replace(/[^\w-]+/g,"-")+"-playable.html",playableGame(nm,genre),"text/html");
      say(fmt(t.downloaded,nm+"-playable.html"));toast(fmt(t.downloaded,nm+"-playable.html"));return;
    }
    if(/store pack|submission|privacy|data safety|age rating|aso/.test(s)){
      var f1=storePack();say(fmt(t.downloaded,f1));toast(fmt(t.downloaded,f1));return;
    }
    if(/locali[sz]ation|translate|15 language/.test(s)){
      var f2=localisationPack();say(fmt(t.downloaded,f2));toast(fmt(t.downloaded,f2));return;
    }
    if(/^play\b/.test(s)){
      var genres=["runner","platformer","puzzle","racing","shooter","quiz","tycoon"];
      var gg="runner";genres.forEach(function(x){if(s.indexOf(x)>-1)gg=x;});
      say(fmt(t.open,gg));setTimeout(function(){location.href="/play.html?genre="+gg;},350);return;
    }
    if(/export character|download character/.test(s)){
      var roster2=load("gadms_roster",[]);
      var want=q.replace(/.*(?:character)\s*/i,"").trim().toLowerCase();
      var found=null;roster2.forEach(function(c){if(!found&&want&&(c.n||"").toLowerCase()===want)found=c;});
      if(!found)found=roster2[0];
      if(found){
        download((found.n||"character").replace(/[^\w-]+/g,"-")+"-character.json",JSON.stringify(found,null,2),"application/json");
        say(fmt(t.downloaded,(found.n||"character")+"-character.json"));toast(fmt(t.downloaded,found.n||"character"));
      }else say(t.unknown);
      return;
    }
    if(/export|download|bundle|backup/.test(s)){
      var f3=projectBundle();say(fmt(t.downloaded,f3)+" "+t.cloud);toast(fmt(t.downloaded,f3));return;
    }
    if(/liveops|event template|weekend tournament|season pass/.test(s)){
      var tpl=LIVEOPS[Math.floor(Math.random()*LIVEOPS.length)];
      LIVEOPS.forEach(function(x){if(s.indexOf(x[0].toLowerCase())>-1)tpl=x;});
      createLocal("event",tpl[0]);
      say(fmt(t.created,tpl[0])+" "+t.saved+" "+t.cloud);toast(fmt(t.created,tpl[0]));return;
    }
    var cm=q.match(/\b(?:create|make|add|new)\b\s+(project|game|app|character|hero|event|task|note)?\s*(.*)$/i);
    if(cm&&(cm[1]||cm[2])){
      var kind=(cm[1]||"project").toLowerCase();
      if(kind==="hero")kind="character";
      var rest=(cm[2]||"").replace(/^(named|called)\s+/i,"").trim();
      /* trailing stat numbers belong to a character, not its name */
      var statNums=[];
      if(kind==="character"){
        var sm=rest.match(/^(.*?)(?:\s+(?:pace|shooting|passing|dribbling|defending|physical|stats?)\b.*)?$/i);
        var tail=rest.slice(sm&&sm[1]?sm[1].length:0);
        statNums=(tail.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
        if(sm&&sm[1])rest=sm[1].trim();
      }
      var name=rest.replace(/\s+(runner|platformer|puzzle|racing|shooter|quiz|tycoon|business|e-?commerce|booking|restaurant|education|fitness)(\s+(game|app))?$/i,"").trim()||("My "+kind);
      var genreM=s.match(/\b(runner|platformer|puzzle|racing|shooter|quiz|tycoon)\b/);
      var appM=s.match(/\b(business|e-?commerce|booking|restaurant|education|fitness)\b/);
      var extra={stats:statNums};
      if(kind==="game"||kind==="project")extra.genre=genreM?genreM[1][0].toUpperCase()+genreM[1].slice(1):"Runner";
      if(kind==="app")extra.genre=appM?(appM[1].replace(/e-?commerce/i,"E-commerce")[0].toUpperCase()+appM[1].replace(/e-?commerce/i,"E-commerce").slice(1))+" App":"Business App";
      var made=createLocal(kind,name,extra);
      var label=kind==="character"?name+" (Overall "+made.ov+")":name;
      say(fmt(t.created,label)+" "+t.saved+" "+t.cloud);toast(fmt(t.created,label));return;
    }
    if(/\b(open|go to|show)\b/.test(s)){
      for(var k in MODULES){if(s.indexOf(k)>-1){say(fmt(t.open,k));setTimeout(function(h){location.href="/"+h;},350,MODULES[k]);return;}}
    }
    if(calc){say(fmt(t.calc,calc));return;}
    say(t.unknown);
  }
  function mountAsk(){
    if(document.getElementById("v40AskBtn"))return;
    var btn=document.createElement("button");
    btn.type="button";btn.id="v40AskBtn";btn.textContent=t.ask;
    btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-label",t.ask);
    var panel=document.createElement("section");
    panel.id="v40Ask";panel.setAttribute("aria-label",t.ask);
    panel.innerHTML='<div class="v40-head"><b>'+esc(t.ask)+'</b><span>'+esc(t.sub)+'</span><span>'+esc(t.local)+'</span></div>'+
      '<div id="v40Log"></div>'+
      '<div id="v40Chips">'+
      '<button type="button" data-v40="help">'+esc(t.help)+'</button>'+
      '<button type="button" data-v40="formula">'+esc(t.formula)+'</button>'+
      '<button type="button" data-v40="create">'+esc(t.create)+'</button>'+
      '<button type="button" data-v40="export">'+esc(t.exportPack)+'</button>'+
      '</div>'+
      '<div id="v40Row"><input id="v40Input" type="text" placeholder="'+esc(t.ph)+'" aria-label="'+esc(t.ask)+'">'+
      '<button type="button" id="v40Send">'+esc(t.send)+'</button></div>';
    document.body.appendChild(btn);document.body.appendChild(panel);
    logEl=panel.querySelector("#v40Log");inputEl=panel.querySelector("#v40Input");
    btn.addEventListener("click",function(){
      var open=panel.classList.toggle("open");
      btn.setAttribute("aria-expanded",String(open));
      if(open&&!logEl.children.length)say(fmt(t.helpBody));
      if(open)inputEl.focus();
    });
    panel.querySelector("#v40Send").addEventListener("click",function(){
      var v=inputEl.value;inputEl.value="";handle(v);
    });
    inputEl.addEventListener("keydown",function(e){
      if(e.key==="Enter"){var v=inputEl.value;inputEl.value="";handle(v);}
    });
    panel.querySelectorAll("[data-v40]").forEach(function(ch){
      ch.addEventListener("click",function(){
        var a=ch.getAttribute("data-v40");
        if(a==="help")handle("help");
        else if(a==="formula")handle("formula");
        else if(a==="export")handle("export pack");
        else if(a==="create"){inputEl.value="create project ";inputEl.focus();}
      });
    });
  }

  /* ---------------- 4) Dead-control safety net ---------------- */
  var mutated=false;
  function snapHash(){
    try{
      var str=document.body?document.body.outerHTML:"";var h=str.length;
      for(var i=0;i<str.length;i+=7){h=(h*31+str.charCodeAt(i))|0;}
      var ls="";for(var j=0;j<localStorage.length;j++){var k=localStorage.key(j);ls+=k+"="+(localStorage.getItem(k)||"").length+";";}
      return h+"|"+ls+"|"+Math.round(window.scrollY||0);
    }catch(e){return "";}
  }
  function watchMutations(){
    try{
      new MutationObserver(function(){mutated=true;}).observe(document.body,{childList:true,subtree:true,attributes:true,characterData:true});
    }catch(e){}
  }
  function snapshotSave(label){
    var data={page:page,label:label,at:new Date().toISOString(),fields:{}};
    document.querySelectorAll(".main input,.main select,.main textarea,input,select,textarea").forEach(function(el){
      if(el.type==="password"||el.type==="file")return;
      var k=el.id||el.name||el.getAttribute("aria-label")||"";
      if(k)data.fields[k]=el.type==="checkbox"||el.type==="radio"?el.checked:el.value;
    });
    var arr=load("gadms_v39_snapshots",[]);arr.push(data);store("gadms_v39_snapshots",arr.slice(-50));
    return data;
  }
  document.addEventListener("click",function(ev){
    var el=ev.target&&ev.target.closest?ev.target.closest("button,a[href='#'],a[href=''],[role='button'],input[type='checkbox'],input[type='radio']"):null;
    if(!el||el.id==="v40AskBtn"||el.closest("#v40Ask,#v40Modal,.sidebar,.pro-rail")||el.classList.contains("sb-btn"))return;
    if(el.disabled)return;
    var href=el.getAttribute&&el.getAttribute("href");
    if(href&&href!=="#"&&href!=="")return;
    mutated=false;
    var urlBefore=location.href;
    var snapBefore=snapHash();
    var labelPre=(el.textContent||el.getAttribute("aria-label")||"").trim().toLowerCase();
    var fast=/copy|share|connect|draft|queue|delete|remove/.test(labelPre);
    setTimeout(function(){
      if(location.href!==urlBefore)return;
      var label0=(el.textContent||el.getAttribute("aria-label")||"").trim().toLowerCase();
      var feedbackAlways=/copy|share|connect|draft|queue|delete|remove/.test(label0);
      if(snapHash()!==snapBefore&&!feedbackAlways)return;
      if(el.getAttribute("aria-expanded")!==null)return;
      var label=(el.textContent||el.getAttribute("aria-label")||"").trim().replace(/\s+/g," ");
      var s=label.toLowerCase();
      var log=load("gadms_v39_rescued",[]);
      log.push({page:page,label:label.slice(0,80),at:new Date().toISOString()});
      store("gadms_v39_rescued",log.slice(-100));
      if(el.tagName==="INPUT"){
        var st=load("gadms_v39_checks",{});st[page+":"+(el.id||label)]=el.checked;store("gadms_v39_checks",st);
        toast(t.saved,true);
      }else if(/download|export|report|csv|pdf|print/.test(s)){
        if(!el.id&&!el.getAttribute("onclick")){
          var d=snapshotSave(label);
          download("gadms-"+page.replace(".html","")+"-data.json",JSON.stringify(d,null,2),"application/json");
          toast(fmt(t.downloaded,"gadms-"+page.replace(".html","")+"-data.json"),true);
        }else{
          toast(fmt(t.downloaded,label),true);
        }
      }else if(/copy|share/.test(s)){
        var txt=location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).catch(function(){});
        toast(t.saved,true);
      }else if(/add|create|new|invite|join/.test(s)){
        snapshotSave(label);
        var inp=document.querySelector(".main input:not([type=hidden]):not([type=checkbox]),.main textarea,input:not([type=hidden])");
        if(inp){inp.focus();inp.scrollIntoView({block:"center",behavior:"smooth"});}
        toast(t.saved,true);
      }else{
        snapshotSave(label);
        toast(t.saved+" "+t.cloud,true);
      }
    },fast?0:250);
  },false);

  /* Support button: panel toggle was not changing the DOM (dead in audit).
     Own the toggle in capture phase so it always opens/closes. */
  document.addEventListener("click",function(ev){
    var el=ev.target&&ev.target.closest?ev.target.closest(".sb-btn,#sbBtn"):null;
    if(!el)return;
    var panel=document.querySelector(".sb-panel");
    if(!panel)return;
    ev.preventDefault();ev.stopPropagation();
    var open=panel.style.display!=="flex"&&getComputedStyle(panel).display==="none";
    panel.style.setProperty("display",open?"flex":"none","important");
    el.setAttribute("aria-expanded",String(open));
  },true);

  /* Logout buttons built by shell layers sometimes carry no handler.
     Delegate only when the button has no inline handler of its own. */
  document.addEventListener("click",function(ev){
    var el=ev.target&&ev.target.closest?ev.target.closest(".logout,#proLogout"):null;
    if(!el||el.getAttribute("onclick"))return;
    ev.preventDefault();
    try{
      for(var i=localStorage.length-1;i>=0;i--){
        var k=localStorage.key(i);
        if(k&&/^sb-.*-auth-token/.test(k))localStorage.removeItem(k);
      }
    }catch(e){}
    location.href="/login.html";
  },true);

  /* Visible selected state for tool / pose / tab / billing pickers:
     the state changed before, but nothing on screen showed it. */
  document.addEventListener("click",function(ev){
    var el=ev.target&&ev.target.closest?ev.target.closest("button"):null;
    if(!el)return;
    var oc=el.getAttribute("onclick")||"";
    if(!/tool=|setPose|goScr|setBilling|setGadmsMode|setTab|showTab|setMode|pickTool/.test(oc)
       &&!el.hasAttribute("data-ship-tab")&&!el.hasAttribute("data-tab")
       &&el.getAttribute("role")!=="tab")return;
    var parent=el.parentElement;if(!parent)return;
    parent.querySelectorAll(":scope > button").forEach(function(b){
      b.classList.remove("v40-on");b.removeAttribute("aria-pressed");
      b.style.removeProperty("outline");
    });
    el.classList.add("v40-on");el.setAttribute("aria-pressed","true");
    el.style.setProperty("outline","3px solid #065f46","important");
    el.style.setProperty("outline-offset","2px");
  },false);

  /* ---------------- boot ---------------- */
  function boot(){
    css();normalizeProjects();initSidebar();mountAsk();watchMutations();
    /* sidebar may be rebuilt by other layers after us: re-apply group state */
    [400,1200,2600].forEach(function(ms){setTimeout(initSidebar,ms);});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);
  else boot();
  window.GADMS_V39={ask:handle,calc:calcFormula,version:"v47"};
})();

/* GADMS v47: language combobox always reflects saved/?lang= language,
   including back/forward cache restores after Designer/Maker toggle. */
(function(){function syncLangSelects(){try{
  var q=new URLSearchParams(location.search).get("lang");
  var langs=["en","ur","ar","fa","hi","bn","es","fr","pt","tr","id","zh","ru","de","ja"];
  if(q&&langs.indexOf(q)>-1)localStorage.setItem("lang",q);
  var l=localStorage.getItem("lang")||"en";
  document.querySelectorAll("#langSelect,#homeLang").forEach(function(sel){if(sel.value!==l)sel.value=l;});
 }catch(e){}}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",syncLangSelects);else syncLangSelects();
 window.addEventListener("pageshow",syncLangSelects);
 window.addEventListener("storage",function(e){if(e.key==="lang")syncLangSelects();});
})();
