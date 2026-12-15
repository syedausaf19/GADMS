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
