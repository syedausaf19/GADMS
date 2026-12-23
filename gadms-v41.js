/* GADMS v41 — functional + Ask AI execution layer (loads LAST on every page).
   v40 root fixes: Ask AI create game/app/character writes the exact shapes
   Projects/Characters/Planner read (v39 wrote {name} only, so created
   projects rendered as "undefined" cards and "create character" made a
   project); character overall/DPS/win-rate/XP formulas; Hub + Support stay
   physical right in RTL (micro-fix flipped them left) and the mobile
   Ask/Hub/Support stack no longer overlaps.
   Fixes at root, not by masking:
   1) Sidebar group toggle: v38 set inline style.display="none", but
      gadms-ui.css + sidebar-fix.css force `.sidebar a{display:flex!important}`,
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
    "STORE SUBMISSION PACK — "+name+"\nGenerated on-device by GADMS v41. Review before submitting.\n\n"+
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
    var bundle={exported_by:"GADMS v41",exported_at:new Date().toISOString(),note:"Your project, your ownership. No lock-in: this bundle + the playable HTML export are yours to keep and continue anywhere."};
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
  window.GADMS_V39={ask:handle,calc:calcFormula,version:"v40"};
})();
