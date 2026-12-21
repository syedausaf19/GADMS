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
