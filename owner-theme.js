// Owner theme: one theme system; UI colours come from CSS variables set from saved settings.
(function(){try{var p=(location.pathname.split("/").pop()||"").replace(/\.html$/i,"").toLowerCase();var PUB={"":1,"index":1,"login":1,"subscription":1,"checkout":1,"hub":1,"guide":1,"faq":1,"terms":1,"reset-password":1,"partner":1,"bio":1,"status":1};if(PUB[p])return;var ok=false;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/^sb-.*-auth-token$/.test(k)&&(localStorage.getItem(k)||"").indexOf("access_token")>-1){ok=true;break;}}if(!ok){document.documentElement.style.visibility="hidden";location.replace("/login.html?next="+encodeURIComponent(p+".html"));}}catch(e){}})();
(function(){try{
 var SOFT="gadms",URL_="https://knobvpnvbvdgogkmldby.supabase.co",KEY_="sb_publishable_X6wRW5Z4zvMg-bndKplOcA_s9CcRtIa";
 function hex(v,d){return /^#[0-9a-fA-F]{6}$/.test(v||"")?v:d;}
 function lum(h){h=h.replace("#","");var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;function f(v){return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);}return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);}
 function on(h){var L=lum(h);return (L+0.05)/0.05>1.05/(L+0.05)?"#000000":"#ffffff";}
 function ink(h){return lum(h)>0.16?"color-mix(in srgb,"+h+" 38%,#000000)":h;}
 function apply(s){
  function v(f,d){return hex(s["owner_theme_"+SOFT+"_"+f]||s["color_"+f]||s.brand_color,d);}
  var sidebar=v("sidebar","#0a7d4f"),btn=v("button","#0a7d4f"),head=v("heading","#0a7d4f"),
      card=hex(s["owner_theme_"+SOFT+"_card"]||s.color_card,"#ffffff"),
      bg1=hex(s["owner_theme_"+SOFT+"_bg1"]||s.color_bg1,"#e8f5ee"),
      bg2=hex(s["owner_theme_"+SOFT+"_bg2"]||s.color_bg2,"#ffffff");
  var r=document.documentElement.style;
  r.setProperty("--brand",btn);r.setProperty("--brand-sidebar",sidebar);
  r.setProperty("--brand-heading",head);r.setProperty("--brand-card",card);
  r.setProperty("--brand-bg1",bg1);r.setProperty("--brand-bg2",bg2);
  r.setProperty("--brand-dark","color-mix(in srgb,"+btn+" 76%,#000)");
  r.setProperty("--brand-soft","color-mix(in srgb,"+btn+" 12%,#fff)");
  r.setProperty("--g-green",btn);r.setProperty("--g-green-d",sidebar);r.setProperty("--g-bg",bg1);r.setProperty("--g-card",card);r.setProperty("--brand-on",on(btn));r.setProperty("--brand-ink",ink(btn));
  r.setProperty("--brand-on-sidebar",on(sidebar));r.setProperty("--brand-sidebar-ink",ink(sidebar));
  r.setProperty("--brand-heading-ink",ink(head));
  r.setProperty("--brand-on-card",on(card));
  r.setProperty("--brand-card-muted","color-mix(in srgb,"+on(card)+" 72%,"+card+")");
  r.setProperty("--brand-on-bg",on(bg1));
  r.setProperty("--brand-sidebar-deep","color-mix(in srgb,"+sidebar+" 58%,#000000)");
  r.setProperty("--brand-shade",on(btn)==="#ffffff"?"color-mix(in srgb,"+btn+" 70%,#000000)":"color-mix(in srgb,"+btn+" 80%,#ffffff)");
  r.setProperty("--brand-sidebar-shade",on(sidebar)==="#ffffff"?"color-mix(in srgb,"+sidebar+" 66%,#000000)":"color-mix(in srgb,"+sidebar+" 82%,#ffffff)");
  r.setProperty("--brand-sidebar-soft-text","color-mix(in srgb,"+on(sidebar)+" 80%,"+sidebar+")");
  r.setProperty("--brand-on-soft",ink(btn));
  r.setProperty("--brand-on-card",on(card));
  r.setProperty("--brand-card-muted","color-mix(in srgb,"+on(card)+" 72%,"+card+")");
  r.setProperty("--brand-on-bg",on(bg1));
  r.setProperty("--brand-sidebar-deep","color-mix(in srgb,"+sidebar+" 58%,#000000)");
  r.setProperty("--brand-shade",on(btn)==="#ffffff"?"color-mix(in srgb,"+btn+" 70%,#000000)":"color-mix(in srgb,"+btn+" 80%,#ffffff)");
  r.setProperty("--brand-sidebar-shade",on(sidebar)==="#ffffff"?"color-mix(in srgb,"+sidebar+" 66%,#000000)":"color-mix(in srgb,"+sidebar+" 82%,#ffffff)");
  r.setProperty("--brand-sidebar-soft-text","color-mix(in srgb,"+on(sidebar)+" 80%,"+sidebar+")");
  r.setProperty("--brand-on-soft",ink(btn));
  try{var cache={color:btn,sidebar:sidebar,button:btn,heading:head,bg1:bg1,bg2:bg2,card:card,style:s.theme_style||"matte"};
      localStorage.setItem("lm_theme_"+SOFT,JSON.stringify(cache));
      localStorage.setItem("lm_theme",JSON.stringify(cache));}catch(e){}
  var css=""
   +"html body{background:linear-gradient(135deg,var(--brand-bg1),var(--brand-bg2) 60%,var(--brand-bg1))!important}"
   +"html body .sidebar,html body>.topbar{background:linear-gradient(180deg,var(--brand-sidebar-shade),var(--brand-sidebar))!important}html body .layout .topbar{background:transparent!important}"
   +"html body .sidebar a,html body .brand,html body .brandsub,html body .logout,html body>.topbar a{color:var(--brand-on-sidebar)!important}html body .layout .topbar h1,html body .layout .topbar h2,html body .layout .topbar h3{color:var(--brand-heading-ink)!important}"
   +"html body .sidebar a.active{background:#fff!important;color:var(--brand-sidebar-ink)!important}"
   +"html body .logout{border-color:var(--brand-on-sidebar)!important;background:transparent!important}"
   +"html body :is(h1,h2,h3,h4,h5,h6):not(.sidebar *):not(.topbar *):not(.hero *):not(.cta *):not(.pro-hero *):not(.footer *):not(.bl-public-bar *):not(.pro-device *){color:var(--brand-heading-ink)!important}"
   +"html body .hero,html body .cta{background:linear-gradient(135deg,var(--brand-shade),var(--brand))!important;color:var(--brand-on)!important}"
   +"html body .hero :is(h1,h2,h3,p),html body .cta :is(h1,h2,h3,p){color:var(--brand-on)!important}"
   +"html body a{color:var(--brand-ink)}"
   +"html body .mainbtn,html body .btn:not(.ghost):not(.white),html body .sendbtn,html body .approvebtn,html body .linkbtn,html body .svc a.btn,html body .actions a,html body .btn.green,html body .stepnum,html body button[type=submit]{background:var(--brand)!important;color:var(--brand-on)!important;border-color:var(--brand)!important}"
   +"html body .btn.white{background:#fff!important;color:var(--brand-ink)!important}"
   +"html body .btn.ghost,html body .varbtn,html body .toolbtn,html body .refreshbtn,html body .tabs button,html body .toggle button,html body .styleBtn,html body .sb-chips button{background:#fff!important;color:var(--brand-ink)!important;border-color:var(--brand)!important}"
   +"html body .tabs button.active,html body .toggle button.on,html body .styleBtn.on,html body .seg button.on,html body .chip.on,html body .pill.on,html body button.on:not(.ghost){background:var(--brand)!important;color:var(--brand-on)!important;border-color:var(--brand)!important}"
   +"html body .danger,html body .rejectbtn,html body .pausebtn,html body .cancelbtn{background:#fff!important;color:#c62828!important;border-color:#c62828!important}"
   +"html body .resumebtn{background:#fff!important;color:#1565c0!important;border-color:#1565c0!important}"
   +"html body .card,html body .panel,html body .campaign,html body .stat{background:var(--brand-card)!important;color:var(--brand-on-card)!important}"
   +"html body .stat{border-top:4px solid var(--brand)!important}html body .stat b{color:var(--brand-ink)!important}"
   +"html body .chip,html body .tag,html body .badge{background:var(--brand-soft)!important;color:var(--brand-ink)!important;border-color:var(--brand)!important}"
   +"html body .link,html body .prevnext a{color:var(--brand-ink)!important;border-color:var(--brand)!important}"
   +"html body .barfill,html body .progress-bar,html body .fill{background:var(--brand)!important}"
   +"html body summary,html body .campaign b,html body .row b,html body .cell b{color:var(--brand-heading-ink)!important}"
   +"html body .price,html body .amount{color:var(--brand-ink)!important}"
   +"html body input:focus,html body select:focus,html body textarea:focus{outline-color:var(--brand)!important;border-color:var(--brand)!important}"
   +"html body input[type=checkbox],html body input[type=radio],html body input[type=range]{accent-color:var(--brand)}"
   +"html body :focus-visible{outline-color:var(--brand)}"
   +"::selection{background:var(--brand);color:var(--brand-on)}"
   +"html body table th{border-bottom:2px solid var(--brand)}"
   +"html body .spinner,html body .loader{border-top-color:var(--brand)!important}"
   +"html body progress::-webkit-progress-value{background:var(--brand)}html body progress::-moz-progress-bar{background:var(--brand)}";
  var st=document.getElementById("ownerThemeStyle");
  if(!st){st=document.createElement("style");st.id="ownerThemeStyle";(document.head||document.documentElement).appendChild(st);}
  st.textContent=css;
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=btn;
 }
 // Cache-first (per software, before paint)
 try{var t=JSON.parse(localStorage.getItem("lm_theme_"+SOFT)||localStorage.getItem("lm_theme")||"{}");
     if(t.button)apply({brand_color:t.button,color_sidebar:t.sidebar,color_button:t.button,color_heading:t.heading,color_card:t.card,color_bg1:t.bg1,color_bg2:t.bg2,theme_style:t.style});}catch(e){}
 // Saved owner settings, refreshed on load (one system)
 fetch(URL_+"/rest/v1/settings?select=key,value",{headers:{apikey:KEY_,Authorization:"Bearer "+KEY_},cache:"no-store"})
  .then(function(r){return r.json();})
  .then(function(rows){var s={};(rows||[]).forEach(function(x){s[x.key]=x.value;});apply(s);})
  .catch(function(){});
 // Reset button
 window.resetTheme=function(){try{localStorage.removeItem("lm_theme");localStorage.removeItem("lm_theme_"+SOFT);}catch(e){}location.reload();};
}catch(e){}})();
