export const CORE = String.raw`
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
function $(i){return document.getElementById(i);}
function all(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function jget(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ic(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';}
function btn(p,cls,html,fn){var b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;p.appendChild(b);return b;}
function el(p,tag,cls,html){var e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';p.appendChild(e);return e;}
function rtl(){return document.documentElement.dir==='rtl';}

/* الإعدادات المحلية */
var DEF={fs:14,still:0,haptic:1,auto:1,shuffle:0,timer:1,confetti:1,goal:20};
var CFG=Object.assign({},DEF,jget('cfg',{}));
function still(){return !!CFG.still||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);}
function applyCfg(){var r=document.documentElement;r.style.setProperty('--fs',CFG.fs+'px');if(CFG.still)r.setAttribute('data-still','1');else r.removeAttribute('data-still');}
function cfgSet(k,v){CFG[k]=v;jset('cfg',CFG);applyCfg();}

/* التقدم والمحفوظات (على الجهاز) */
var ST=jget('st',null)||{days:{},best:0,hist:[],total:0,ok:0},BM=jget('bm',[]),MIS=jget('mis',[]);
function ymd(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x;}
function today(){return ymd(new Date());}
function dayStreak(){var n=0,d=new Date();if(!(ST.days[ymd(d)]||{}).n)d.setDate(d.getDate()-1);while((ST.days[ymd(d)]||{}).n){n++;d.setDate(d.getDate()-1);}return n;}
function idx(a,id){for(var i=0;i<a.length;i++)if(a[i].id===id)return i;return -1;}
function fmt(s){var m=Math.floor(s/60);s%=60;return m+':'+(s<10?'0':'')+s;}

function hap(type){try{if(CFG.haptic&&TW&&TW.initData){if(type==='tap')TW.HapticFeedback.selectionChanged();else TW.HapticFeedback.notificationOccurred(type);}}catch(e){}}
var toastT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);}
var I={panel:'M4 4h16v16H4zM9 4v16',plus:'M12 5v14M5 12h14',map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',cup:'M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 20h8',chart:'M4 20V10M10 20V4M16 20v-6M2 20h20',sliders:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',coffee:'M5 9h11v6a5 5 0 0 1-11 0zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3',moon:'M20 13A8 8 0 1 1 11 4a6 6 0 0 0 9 9'};

/* الترجمات */
var L={
ar:{title:'sinusale',new:'جلسة جديدة',mind:'الخرائط',ch:'التحديات',stats:'تقدمي',set:'الإعدادات',acc:'الحساب',faculty:'اختر الكلية',year:'اختر السنة',subject:'اختر المادة',lesson:'اختر الدرس',sub:'تدرّب على درس واحد أو كل أسئلة المادة',all:'كل الأسئلة',years:'السنوات',prev:'السابق',next:'التالي',join:'دخول التحدي',out:'تسجيل الخروج',name:'اسمك في الترتيب',code:'رمز التحدي',question:'سؤال',single:'إجابة واحدة',multi:'عدة إجابات',check:'تحقق',load:'جارٍ التحميل…',empty:'لا توجد أسئلة هنا',fail:'تعذر التحميل',quota:'انتهى حدك اليومي، يتجدد غداً',guest:'تتصفح كزائر. الدخول بتلجرام اختياري ويضيف اشتراكك وخرائطك السحابية.',finish:'إنهاء',score:'نتيجتك',retry:'أعد الأخطاء',redo:'إعادة الجلسة',search:'ابحث…',close:'إغلاق',clear:'مسح',none:'لا توجد نتائج',
 today:'هدف اليوم',answered:'أسئلة أجبتها',accuracy:'الدقة',streak:'أيام متتالية',best:'أفضل سلسلة صحيحة',week:'آخر 7 أيام',history:'آخر الجلسات',nohist:'لا جلسات بعد',mistakes:'دفتر الأخطاء',bookmarks:'المحفوظة',saved:'تم الحفظ ★',unsaved:'أزيلت من المحفوظات',time:'الوقت',
 appearance:'المظهر',theme:'السمة',language:'اللغة',fontsize:'حجم الخط',behavior:'سلوك الاختبار',auto:'تصحيح فوري',autos:'يُصحَّح السؤال بمجرد اختيار الإجابة',shuffle:'ترتيب عشوائي',shuffles:'خلط الأسئلة في كل جلسة',timer:'عرض المؤقت',haptic:'الاهتزاز',confetti:'احتفال عند النجاح',still:'تقليل الحركة',stills:'إيقاف الحركات والانتقالات',goal:'الهدف اليومي (سؤال)',data:'البيانات',exp:'نسخ بياناتي',reset:'مسح بيانات الجهاز',resetq:'اضغط للتأكيد',done:'تم',copied:'تم النسخ',off:'لا يوجد اتصال بالإنترنت'},
fr:{title:'sinusale',new:'Nouvelle session',mind:'Cartes mentales',ch:'Défis',stats:'Progrès',set:'Réglages',acc:'Compte',faculty:"Choisir la faculté",year:"Choisir l’année",subject:'Choisir le module',lesson:'Choisir le cours',sub:'Un cours précis ou toutes les questions du module',all:'Toutes les questions',years:'Années',prev:'Précédent',next:'Suivant',join:'Rejoindre',out:'Déconnexion',name:'Votre nom',code:'Code du défi',question:'Question',single:'Choix unique',multi:'Choix multiple',check:'Valider',load:'Chargement…',empty:'Aucune question',fail:'Échec du chargement',quota:'Limite du jour atteinte',guest:'Mode invité. La connexion Telegram est facultative.',finish:'Terminer',score:'Votre score',retry:'Revoir les erreurs',redo:'Recommencer',search:'Rechercher…',close:'Fermer',clear:'Effacer',none:'Aucun résultat',
 today:'Objectif du jour',answered:'Questions répondues',accuracy:'Précision',streak:'Jours consécutifs',best:'Meilleure série',week:'7 derniers jours',history:'Dernières sessions',nohist:'Aucune session',mistakes:"Carnet d’erreurs",bookmarks:'Favoris',saved:'Enregistré ★',unsaved:'Retiré des favoris',time:'Temps',
 appearance:'Apparence',theme:'Thème',language:'Langue',fontsize:'Taille du texte',behavior:'Quiz',auto:'Correction immédiate',autos:'La réponse est corrigée dès le choix',shuffle:'Ordre aléatoire',shuffles:'Mélanger les questions à chaque session',timer:'Afficher le chrono',haptic:'Vibrations',confetti:'Confettis',still:'Réduire les animations',stills:'Désactive animations et transitions',goal:'Objectif quotidien (questions)',data:'Données',exp:'Copier mes données',reset:'Effacer les données locales',resetq:'Confirmer ?',done:'Terminé',copied:'Copié',off:'Hors ligne'},
en:{title:'sinusale',new:'New session',mind:'Mind maps',ch:'Challenges',stats:'Progress',set:'Settings',acc:'Account',faculty:'Select faculty',year:'Select year',subject:'Select subject',lesson:'Select lesson',sub:'Practice one lesson or every question in the subject',all:'All questions',years:'Years',prev:'Previous',next:'Next',join:'Join',out:'Sign out',name:'Your name',code:'Challenge code',question:'Question',single:'Single choice',multi:'Multiple choice',check:'Validate',load:'Loading…',empty:'No questions here',fail:'Could not load',quota:'Daily limit reached',guest:'Browsing as guest. Telegram sign-in is optional.',finish:'Finish',score:'Your score',retry:'Retry mistakes',redo:'Restart',search:'Search…',close:'Close',clear:'Clear',none:'No results',
 today:'Daily goal',answered:'Answered',accuracy:'Accuracy',streak:'Day streak',best:'Best streak',week:'Last 7 days',history:'Recent sessions',nohist:'No sessions yet',mistakes:'Mistakes',bookmarks:'Saved',saved:'Saved ★',unsaved:'Removed from saved',time:'Time',
 appearance:'Appearance',theme:'Theme',language:'Language',fontsize:'Text size',behavior:'Quiz behavior',auto:'Instant check',autos:'Single-choice answers are checked on tap',shuffle:'Shuffle questions',shuffles:'Random order every session',timer:'Show timer',haptic:'Haptics',confetti:'Confetti',still:'Reduce motion',stills:'Turn off animations and transitions',goal:'Daily goal (questions)',data:'Data',exp:'Copy my data',reset:'Reset local data',resetq:'Tap to confirm',done:'Done',copied:'Copied',off:'You are offline'}
};
function detect(){var c=((TW&&TW.initDataUnsafe&&TW.initDataUnsafe.user&&TW.initDataUnsafe.user.language_code)||navigator.language||'ar').slice(0,2).toLowerCase();return L[c]?c:'ar';}
var lang=get('lang')||detect(),T={},TOK=get('tok');

/* الشبكة والمصادقة */
function guest(){return TOK.charAt(0)==='-';}
function post(url,body){return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){j.status=r.status;throw j;}return j;});});}
function keep(j){TOK=j.token;set('tok',TOK);set('uname',j.user.name);}
function asGuest(n){return post('/api/auth/guest',{name:n||'',token:TOK}).then(keep);}

/* السمة واللغة */
function theme(t,e){
  function apply(){
    document.documentElement.setAttribute('data-theme',t);set('site_theme',t);
    set('mmtheme',t==='dark'?'dark':'light');set('mmbg',JSON.stringify({light:t==='light'?'#ffffff':'',dark:''}));
    set('ch_theme',{light:'white',cream:'cream',dark:'black'}[t]);
    all('[data-t]',function(b){b.classList.toggle('on',b.dataset.t===t);});
    try{if(TW&&TW.initData){var c=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();TW.setHeaderColor(c);TW.setBackgroundColor(c);}}catch(x){}
    if($('p-set').classList.contains('on'))settings();
  }
  if(!e||!document.startViewTransition||still())return apply();
  var x=e.clientX,y=e.clientY,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(apply).ready.then(function(){
    document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:550,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'});
  });
}
function setLang(l){
  lang=L[l]?l:'ar';set('lang',lang);T=L[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title='sinusale';
  all('[data-l]',function(b){b.classList.toggle('on',b.dataset.l===lang);});
  all('[data-k]',function(e){e.textContent=T[e.dataset.k];});
  $('title').textContent=T.title;$('name').placeholder=T.name;$('code').placeholder=T.code;
  $('new').innerHTML=ic(I.plus)+'<span>'+T['new']+'</span>';$('new').title=T['new'];
  [['mind','map'],['ch','cup'],['stats','chart'],['set','sliders']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(I[a[1]])+'<span>'+T[a[0]]+'</span>';b.title=T[a[0]];b.setAttribute('aria-label',T[a[0]]);});
  all('iframe',function(f){try{f.contentWindow.postMessage({lang:lang,dir:document.documentElement.dir},'*');}catch(e){}});
  draw();
  if($('p-stats').classList.contains('on'))stats();
  if($('p-set').classList.contains('on')){settings();account();}
  if(Z&&!$('quiz').hidden){nav();var cr=Z.rows[Z.i];if(Z.end)result(1);else if(cache[cr.id])paint(cache[cr.id],0);}
}
`;