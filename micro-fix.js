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
