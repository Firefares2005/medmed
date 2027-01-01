/* plugins-page.js : تبويب «الإضافات» + الاستوديو (ذكاء اصطناعي + محرر كود متعدد الملفات) */
import { ECG_HTML } from './ecg-page.js';
import { DRUGS_HTML } from './drugs-page.js';
import { ETIO_CSS, ETIO_HTML, ETIO_JS } from './etiolo-page.js';

export const PLG_CSS = String.raw`
.pi{width:18px;height:18px;stroke-width:1.7;flex:none}
.pie{line-height:1}
#p-plug{overflow:hidden}
#plgList{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#plgView{height:100%;display:flex;flex-direction:column}
#plgList button,#plgView .plgbar button{border-radius:6px}
.plgh{display:flex;align-items:center;gap:14px;margin:2px 0 6px}
.plgh .hi{width:48px;height:48px;border-radius:8px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;flex:none}
.plgh .hi .pi{width:23px;height:23px}
.plgh h1{margin:0}
.plgt{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 4px}
.plgt .sbox input{border-radius:6px}
#plgAdd{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;font-weight:600}
#plgAdd .pi{width:16px;height:16px}
.ptg{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.ptg button{font-size:12px;padding:4px 12px;font-weight:600}
.plgs{display:flex;align-items:center;gap:8px;margin-top:22px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.plgs::after{content:"";flex:1;height:1px;background:var(--line)}
.plgbar{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line);flex:none;flex-wrap:wrap;background:var(--side)}
.plgbar b{flex:1;min-width:80px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.plgbar button{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;font-size:12px}
.plgbar button .pi{width:15px;height:15px}
.plgbar input{width:150px;margin:0;padding:5px 10px;border-radius:6px;font-size:13px}
.plgbody{flex:1;min-height:0;position:relative;overflow:auto}
.plgbody iframe{width:100%;height:100%;border:0}
.plgbody pre{margin:0;padding:16px;font:12.5px/1.6 ui-monospace,Consolas,monospace;direction:ltr;white-space:pre-wrap}

/* بطاقة الإضافة */
.card.plgc{flex-direction:column;align-items:stretch;justify-content:space-between;gap:14px;min-height:156px;padding:16px;border-radius:8px;position:relative;overflow:hidden}
.card.plgc::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--ink);opacity:0;transition:opacity .2s}
.card.plgc:hover::before{opacity:1}
.pct{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}
.pic{width:42px;height:42px;border-radius:8px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;font-size:20px;flex:none}
.pic .pi{width:21px;height:21px}
.pcd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;margin-top:2px}
.pnote{display:block;margin-top:6px;font-size:11.5px;color:var(--no)}
.pcf{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--mut)}
.pcu{display:flex;align-items:center;gap:8px;min-width:0}
.pcu>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pcu .pvf{width:16px;height:16px;fill:#1d9bf0;stroke:none;margin-inline-start:-4px}
.pcu .pvf path+path{fill:none;stroke:#fff;stroke-width:2.4}
.pva{position:relative;display:grid;place-items:center;width:24px;height:24px;min-width:24px;border-radius:6px;overflow:hidden;background:var(--ink);color:var(--bg);font-size:11px;font-weight:700;flex:none}
.pva img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#fff}
.pcg{border:1px solid var(--line);border-radius:4px;padding:1px 8px;font-size:11px;white-space:nowrap}
.pst{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;border:1px solid currentColor}
.pst .pi{width:12px;height:12px}
.pst.pending{color:#b45309}.pst.approved{color:var(--ok)}.pst.rejected{color:var(--no)}

/* ===== الاستوديو ===== */
#plgStudio{position:fixed;inset:0;z-index:28;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);direction:ltr;animation:qin .3s var(--ease) backwards}
#plgStudio button{font-size:12px;border-radius:6px}
#plgStudio .pi{width:16px;height:16px}
.stt{display:flex;align-items:center;gap:8px;padding:6px 10px;padding-top:calc(6px + env(safe-area-inset-top));border-bottom:1px solid var(--line);background:var(--side);flex:none;overflow-x:auto;scrollbar-width:none}
.stt::-webkit-scrollbar{display:none}
.stt>*{flex:none}
.stt button.ib{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;font-weight:600}
.stic{width:30px;height:30px;border-radius:6px;border:1px solid var(--line);background:var(--card);display:grid;place-items:center;font-size:15px}
.stn{font-size:14px;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.stt .sp,.stf .sp{flex:1;min-width:6px}
.stmodes{display:flex;gap:2px;border:1px solid var(--line);border-radius:8px;padding:3px;background:var(--card)}
.stmodes button{border:0;padding:5px 12px;font-weight:600;display:inline-flex;align-items:center;gap:6px;border-radius:5px;background:transparent}
.stmodes button.on{background:var(--ink);color:var(--bg)}
.stm{flex:1;min-height:0;display:flex;position:relative}
.sta{width:48px;flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;background:var(--side);border-right:1px solid var(--line)}
.sta button{width:38px;height:38px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;border-radius:8px;position:relative}
.sta button .pi{width:19px;height:19px}
.sta button.on{background:var(--soft);color:var(--ink)}
.sta button.on::before{content:"";position:absolute;left:-5px;top:8px;bottom:8px;width:2px;background:#007acc;border-radius:2px}
.sts{display:none;width:272px;flex:none;overflow-y:auto;padding:10px 12px 24px;background:var(--side);border-right:1px solid var(--line);-webkit-overflow-scrolling:touch}
.sdon .sts{display:block}
.sth{font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--mut);margin:16px 0 6px;text-transform:uppercase}
.sth:first-child{margin-top:2px}
.stl{font-size:11px;color:var(--mut);margin-top:10px}
.stlist{display:flex;flex-direction:column;gap:4px}
.stlist.row{flex-direction:row;flex-wrap:wrap}
.stlist button{border-radius:6px;padding:6px 10px;text-align:start;display:flex;align-items:center;gap:8px}
.stlist.row button{padding:4px 9px}
.icg{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}
.icg button{padding:0!important;height:34px;justify-content:center}
.stkb{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:var(--mut);padding:2px}
.stkb span:first-child{font-family:ui-monospace,Consolas,monospace;color:var(--ink)}
#plgStudio .f input,#plgStudio .f textarea{width:100%;max-width:none;margin:4px 0 0;border:1px solid var(--line);background:var(--card);border-radius:6px;padding:8px 10px;resize:vertical;font-size:13px}
.mfr{display:flex;gap:2px;align-items:stretch}
.mfr .mff{flex:1;min-width:0}
.mfr .mff span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mfr.on .mff{background:var(--soft);border-color:var(--ink)}
.mfr .mfx{padding:0 7px!important;border-color:transparent;background:transparent}
.stc{flex:1;min-width:0;display:flex;flex-direction:column}
.stab{display:flex;align-items:center;gap:8px;height:34px;flex:none;border-bottom:1px solid var(--line);background:var(--side);padding:0 10px;font-size:12px}
.stab b{font-weight:600}
.stab button{padding:2px 9px;margin-inline-start:auto;display:inline-flex;align-items:center;gap:5px}
.stbody{flex:1;min-height:0;position:relative;overflow:hidden}
.stai{position:absolute;inset:0;overflow:auto;padding:22px 24px}
.stai>*{max-width:760px;margin-inline:auto}
.stai h2{margin:0 0 6px;font-size:20px;display:flex;align-items:center;gap:10px}
.stai h2 .pi{width:22px;height:22px}
.stai .chips{margin-top:12px}
.stai .chips button{display:inline-flex;align-items:center;gap:7px;padding:7px 14px}
.stg{display:none;width:5px;flex:none;cursor:col-resize;background:var(--line)}
.stg:hover{background:var(--mut)}
.pvon .stg{display:block}
.stp{display:none;flex:none;width:var(--pvw,40%);min-width:0;flex-direction:column;background:var(--bg)}
.pvon .stp{display:flex}
.stpb{flex:1;min-height:0;position:relative;background:var(--soft)}
.stpb iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--bg)}
.plglk{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg)}
.plglkbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:var(--card);border-bottom:1px solid var(--line);font-size:12px;flex:0 0 auto}
.plglkbar .mut{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:ltr}
.plglkbar .btn{padding:4px 10px;font-size:12px;flex:0 0 auto;display:inline-flex;align-items:center;gap:5px}
.plglkbar .btn svg{width:14px;height:14px}
.plglk iframe{position:static;flex:1 1 auto;min-height:0;width:100%;height:auto;border:0;background:#fff}
.stpb.mob iframe{left:50%;width:390px;max-width:100%;transform:translateX(-50%);border-left:1px solid var(--line);border-right:1px solid var(--line)}
#plgStudio.drag iframe{pointer-events:none}
#plgStudio.drag{cursor:col-resize;user-select:none}
.stempty{display:grid;place-items:center;height:100%;color:var(--mut);padding:20px;text-align:center;font-size:13px}
.stf{display:flex;align-items:center;gap:14px;padding:2px 12px;padding-bottom:calc(2px + env(safe-area-inset-bottom));font:11px ui-monospace,Consolas,monospace;background:#007acc;color:#fff;flex:none}
/* ===== شات الذكاء ===== */
.stchat{position:absolute;inset:0;display:flex;flex-direction:column}
.stlog{flex:1;min-height:0;overflow:auto;padding:18px 16px;display:flex;flex-direction:column;gap:14px}
.stlog>*{max-width:760px;width:100%;margin-inline:auto}
.stmsg{display:flex;gap:10px;align-items:flex-start}
.stmsg.u{justify-content:flex-end}
.stmsg .bb{max-width:85%;padding:9px 13px;border-radius:16px;font-size:13.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word}
.stmsg.u .bb{background:var(--soft);border:1px solid var(--line);border-end-end-radius:4px}
.stmsg.a .bb{padding-inline:2px}
.stmsg .av{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);background:var(--card);flex:none}
.stmsg .av .pi{width:15px!important;height:15px!important}
.stmsg.err .bb{color:var(--no)}
.stmsg .dots::after{content:"● ● ●";letter-spacing:2px;color:var(--mut);animation:fade .8s infinite alternate}
.stwel{margin:auto;text-align:center;color:var(--mut);max-width:440px;font-size:13px}
.stwel h2{color:var(--ink);font-size:19px;margin:0 0 6px;display:flex;justify-content:center;align-items:center;gap:8px}
.stcomp{flex:none;padding:8px 14px 14px}
.stbox{position:relative;max-width:760px;margin:0 auto;background:var(--soft);border:1px solid var(--line);border-radius:24px;padding:14px 12px 10px}
#plgStudio .stbox textarea{display:block;width:100%;max-width:none;min-height:24px;max-height:160px;margin:0;border:0;border-radius:0;background:transparent;resize:none;padding:0 6px;font-size:15px;line-height:1.5;box-shadow:none;outline:0}
.stbar{display:flex;align-items:center;gap:8px;margin-top:12px}
.stbar .sp{flex:1}
#plgStudio .stbar button{width:40px;height:40px;padding:0;border-radius:50%;display:grid;place-items:center;background:var(--card)}
#plgStudio .stbar button.go{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#plgStudio .stbar button.rec{background:var(--no);color:#fff;border-color:var(--no)}
.stmenu{position:absolute;bottom:62px;left:10px;z-index:5;width:min(330px,calc(100% - 20px));max-height:300px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 16px 34px -16px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:2px}
#plgStudio .stmenu button{border:0;background:transparent;text-align:start;padding:9px 10px;display:flex;gap:8px;align-items:center;border-radius:8px}
#plgStudio .stmenu button:hover{background:var(--soft)}
#plgProf{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#plgProf button{border-radius:6px}
.pcu.lnk{cursor:pointer}
.pcu.lnk:hover>span:nth-child(2){text-decoration:underline}
.plgbar .plgby{gap:7px;max-width:45%}
.plgby>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.plgpf{display:flex;align-items:center;gap:14px;margin:16px 0}
.plgpf .pva{width:72px;height:72px;min-width:72px;border-radius:50%;font-size:28px}
#plgProf textarea{display:block;width:100%;max-width:560px;margin:0 0 8px;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--card);resize:vertical}
@media(max-width:700px){
  .sts{position:absolute;left:48px;top:0;bottom:0;z-index:6;width:min(300px,calc(100% - 48px));box-shadow:12px 0 30px -12px rgba(0,0,0,.5)}
  .pvon .stc{display:none}
  .pvon .stp{width:auto;flex:1}
  .stg{display:none!important}
  .stn{max-width:110px}
  .stai{padding:16px 14px}
}
` + ETIO_CSS;

export const PLG_HTML = String.raw`
<div id="plgList"><div class="wrap">
  <div class="plgh"><span class="hi" id="plgHi"></span><div><h1 id="plgH"></h1><div class="mut sub" id="plgSub"></div></div></div>
  <div class="plgt"><div class="sbox" id="plgSb"></div><button id="plgAdd" class="solid"></button></div>
  <div class="ptg" id="plgTags"></div>
  <div id="plgExtra"></div>
  <div class="grid" id="plgGrid"></div>
</div></div>
<div id="plgProf" hidden></div>
<div id="plgView" hidden>
  <div class="plgbar"><button id="plgBack"></button><b id="plgName" dir="auto"></b><button id="plgBy" class="plgby" hidden></button><span id="plgActs" class="chips"></span></div>
  <div class="plgbody" id="plgRun" hidden></div>
  <div class="plgbody" id="p-ecg" hidden>${ECG_HTML}</div>
  <div class="plgbody" id="p-drugs" hidden>${DRUGS_HTML}</div>
  <div class="plgbody" id="p-etio" hidden>${ETIO_HTML}</div>
</div>
`;

export const PLG_JS = String.raw`
/* ========== متصفح الإضافات ========== */
var PLUGINS=[
  {id:'ecg',pane:'ecg',icon:'heart',name:{ar:'مولّد ECG',fr:'Générateur d’ECG',en:'ECG generator'},
   desc:{ar:'ورقة ECG بـ 12 اشتقاقاً لأكثر من 50 حالة',fr:'ECG 12 dérivations, +50 cas',en:'12-lead ECG, 50+ cases'},
   tag:{ar:'قلب',fr:'Cardio',en:'Cardio'}},
  {id:'drugs',pane:'drugs',icon:'pill',name:{ar:'دليل الأدوية',fr:'Guide des médicaments',en:'Drugs guide'},
   desc:{ar:'بحث في الأدوية، البدائل، التداخلات الدوائية وملاحظات الصيادلة',fr:'Médicaments, génériques, interactions et notes',en:'Medicines, generics, drug interactions & pharmacist notes'},
   tag:{ar:'صيدلة',fr:'Pharma',en:'Pharma'}},
  {id:'etio',pane:'etio',icon:'heart',name:{ar:'غرفة الإنعاش',fr:'Salle de réanimation',en:'ICU room'},
   desc:{ar:'مونيتور حي و56 حالة إنعاش مع الأسباب والتكفل واختبار',fr:'Moniteur en direct, 56 situations de réanimation, étiologies, CAT et quiz',en:'Live monitor, 56 ICU cases, etiologies, management and quiz'},
   tag:{ar:'إنعاش',fr:'Réa',en:'ICU'}}
];
var plgQ='',plgTag='',plgCur='',plgData={list:[],mine:[],queue:[],owner:false},plgD,plgDev='d',stuSide='info',stuT=0;
function pl(a,f,e){return tr({ar:a,fr:f,en:e});}
function plgShareUrl(p){
  var nm=p.pane?tr(p.name):p.name;
  var slug=String(nm||'plugin').trim().replace(/\s+/g,'-').replace(/--+/g,'-').slice(0,60);
  return location.origin+'/p/'+encodeURIComponent(slug)+'--'+encodeURIComponent(p.id);
}
function plgDoShare(p){
  var url=plgShareUrl(p),nm=p.pane?tr(p.name):p.name;
  var ov=el(document.body,'div','');
  ov.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.45);display:grid;place-items:center;padding:16px';
  var bx=el(ov,'div','');
  bx.style.cssText='width:100%;max-width:440px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;box-shadow:0 20px 44px -16px rgba(0,0,0,.4)';
  el(bx,'h3','','🔗 '+esc(nm)).style.cssText='margin:0 0 12px;font-size:16px';
  var row=el(bx,'div','');row.style.cssText='display:flex;gap:8px;align-items:center';
  var inp=document.createElement('input');inp.readOnly=true;inp.value=url;inp.dir='ltr';
  inp.style.cssText='flex:1;min-width:0;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font-size:13px';
  row.appendChild(inp);
  var cp=btn(row,'solid',esc(pl('نسخ الرابط','Copier','Copy')),function(){
    inp.select();
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).catch(function(){document.execCommand('copy');});
    else document.execCommand('copy');
    cp.textContent='✅';toast(pl('✅ تم نسخ الرابط','✅ Lien copié','✅ Link copied'));
  });
  btn(row,'','✕',function(){ov.remove();});
  ov.onclick=function(e){if(e.target===ov)ov.remove();};
  inp.select();
}
function plgApi(b){return post('/api/plg',b);}
function plgErr(j){
  var m={auth:pl('سجّل الدخول بتلجرام أولاً','Connectez-vous avec Telegram','Sign in with Telegram first'),
    quota:pl('انتهت توكنز الذكاء لليوم، تتجدد غداً','Jetons IA épuisés, renouvelés demain','Daily AI tokens used up, renewed tomorrow'),
    max:pl('الحد إضافتان لغير المشتركين، احذف واحدة أو اشترك','Limite : 2 plugins sans abonnement','Limit: 2 plugins without a subscription'),
    big:pl('الكود كبير جداً على الذكاء، عدّله يدوياً','Code trop long pour l’IA','Code too long for the AI'),
    toobig:pl('حجم الإضافة أو الصور كبير جداً (الحد 500KB للكود / 1.6MB مع الصور)','Plugin ou images trop volumineux (max 500 Ko / 1,6 Mo)','Plugin or images too large (max 500KB / 1.6MB)'),
    bad:pl('تحقق من الاسم والمحتوى ثم أعد المحاولة','Vérifiez le nom et le contenu puis réessayez','Check the name and content and try again'),
    db:pl('تعذر الحفظ مؤقتاً، أعد المحاولة','Sauvegarde temporairement impossible, réessayez','Temporary save error, please retry'),
    secret:pl('يبدو أن الكود يحتوي مفتاحاً سرياً أو رابط قاعدة بيانات خاص — احذفه واستعمل مفتاح قراءة عام فقط','Le code semble contenir une clé secrète privée — retirez-la et utilisez uniquement une clé publique en lecture seule','Code appears to contain a private secret key — remove it and use a read-only public key instead'),
    many:pl('لديك 5 إضافات قيد المراجعة','5 plugins déjà en attente','5 plugins already pending'),
    changed:pl('عدّلها صاحبها، أعد فتحها','Modifié, rouvrez-le','It changed, reopen it')};
  toast(m[j&&j.err]||T.fail);
}

/* ---------- الملفات المتعددة: تُدمج في ملف HTML واحد عند الحفظ وتُفصل عند التعديل ---------- */
function plgExt(n){return (String(n).split('.').pop()||'').toLowerCase();}
function plgBundle(fs){
  var html='',css='',js='',py='';
  fs.forEach(function(f,i){
    var e=plgExt(f.n),c=String(f.c||'');
    if(i===0)html=c;
    else if(e==='css')css+='<style data-f="'+f.n+'">\n'+c+'\n</style>\n';
    else if(e==='js')js+='\n<script data-f="'+f.n+'">\n'+c.replace(/<\/script/gi,'<\\/script')+'\n<\/script>';
    else if(e==='py')py+='\n<script type="text/x-python" data-f="'+f.n+'">\n'+c.replace(/<\/script/gi,'<\\/script')+'\n<\/script>';
  });
  if(!html.trim()&&!css&&!js&&!py)return '';
  return css+html+js+py;
}
function plgSplit(code){
  var fs=[],h=String(code||'');
  h=h.replace(/<style data-f="([^"]+)">\n?([\s\S]*?)\n?<\/style>\n?/g,function(m,n,c){fs.push({n:n,c:c});return '';});
  h=h.replace(/\n?<script type="text\/x-python" data-f="([^"]+)">\n?([\s\S]*?)\n?<\/script>/g,function(m,n,c){fs.push({n:n,c:c.replace(/<\\\/script/gi,'</script')});return '';});
  h=h.replace(/\n?<script data-f="([^"]+)">\n?([\s\S]*?)\n?<\/script>/g,function(m,n,c){fs.push({n:n,c:c});return '';});
  fs.unshift({n:'index.html',c:h.replace(/^\n+/,'')});
  return fs;
}
function plgNorm(){
  if(!plgD||typeof plgD!=='object')plgD={};
  ['id','name','descr','tag','prompt','url'].forEach(function(k){if(typeof plgD[k]!=='string')plgD[k]='';});
  if(!plgD.icon)plgD.icon='puzzle';
  if(plgD.mode!=='ai'&&plgD.mode!=='code'&&plgD.mode!=='link')plgD.mode=plgD.code||plgD.files?'code':'ai';
  if(!Array.isArray(plgD.files)||!plgD.files.length)plgD.files=plgSplit(plgD.code||'');
  plgD.files.forEach(function(f){if(!f.k)f.k='f'+Math.random().toString(36).slice(2,8);if(typeof f.c!=='string')f.c='';});
  plgD.files[0].n='index.html';
  if(!(plgD.act>=0&&plgD.act<plgD.files.length))plgD.act=0;
  if(!Array.isArray(plgD.imgs))plgD.imgs=[];
  plgD.files[0].c=plgD.files[0].c.replace(/\n?<template data-img="([\w-]+)">(data:image\/[^<"]+)<\/template>/g,function(m,n,u){
    if(!plgD.imgs.some(function(x){return x.n===n;}))plgD.imgs.push({n:n,u:u});
    return '';
  });
  delete plgD.graph;delete plgD.code;
}
function plgCode(){
  if(!plgD)return '';
  if(plgD.mode==='link'){var u=plgUrl(plgD.url);return u?'<!--link:'+u+'-->':'';}
  var c=plgBundle(plgD.files);
  if(c)(plgD.imgs||[]).forEach(function(m){c+='\n<template data-img="'+m.n+'">'+m.u+'</template>';});
  return c;
}
function plgSetCode(code){
  plgD.files=plgSplit(code);plgD.act=0;plgNorm();
}

/* تشغيل معزول: بلا وصول للتوكن أو الشبكة */
function plgDoc(code){
  var im={};
  code=String(code)
    .replace(/\n?<template data-img="([\w-]+)">(data:image\/[^<"]+)<\/template>/g,function(m,n,u){im[n]=u;return '';})
    .replace(/img:([\w-]+)/g,function(m,n){return im[n]||m;});
  var c=getComputedStyle(document.documentElement),v=['bg','card','ink','line'].map(function(k){return '--'+k+':'+c.getPropertyValue('--'+k);}).join(';');
  return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';connect-src https:;script-src \'unsafe-inline\' \'unsafe-eval\';style-src \'unsafe-inline\' https://fonts.googleapis.com;img-src https: data: blob:;font-src https: data:;media-src https: data: blob:"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{'+v+'}body{margin:0;padding:14px;background:var(--bg);color:var(--ink);font-family:system-ui,sans-serif;line-height:1.6}input,select,button,textarea{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:8px 12px}</style><script>document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(h.charAt(0)==="#"){e.preventDefault();try{location.hash=h.slice(1);}catch(x){}return;}if(/^(https?:|mailto:|tel:)/i.test(h)){e.preventDefault();window.open(h,"_blank","noopener,noreferrer");}},true);<\/script>'+String(code).replace(/^\s*<!doctype[^>]*>/i,'');
}
function plgUrl(s){
  s=String(s||'').trim();
  if(!s)return '';
  if(!/^[a-z][a-z0-9+.-]*:/i.test(s))s='https://'+s;
  try{
    var u=new URL(s);
    if(/^l\.(facebook|instagram|messenger)\.com$/i.test(u.hostname)&&u.searchParams.get('u'))u=new URL(u.searchParams.get('u'));
    if(/(^|\.)google\./i.test(u.hostname)&&u.pathname==='/url'&&u.searchParams.get('q'))u=new URL(u.searchParams.get('q'));
    ['fbclid','gclid','igsh','igshid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){u.searchParams.delete(k);});
    return u.protocol==='https:'&&u.hostname.indexOf('.')>0&&u.host!==location.host&&u.href.length<=1000?u.href:'';
  }catch(e){return '';}
}
function plgLink(code){var m=String(code||'').match(/^<!--link:(\S+)-->$/);return m?plgUrl(m[1]):'';}
function plgExtOpen(u){if(typeof TW!=='undefined'&&TW&&TW.initData)TW.openLink(u);else window.open(u,'_blank','noopener,noreferrer');}
function plgFrame(par,code){
  var f=document.createElement('iframe'),u=plgLink(code);
  if(u){
    var wrap=el(par,'div','plglk');
    var bar=el(wrap,'div','plglkbar');
    var info=el(bar,'span','mut','');
    try{info.textContent=new URL(u).hostname;}catch(e){info.textContent=u;}
    btn(bar,'',ic(I.globe)+'<span>'+esc(pl('فتح في تبويب جديد','Ouvrir dans un nouvel onglet','Open in new tab'))+'</span>',function(){plgExtOpen(u);});
    f.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
    f.setAttribute('referrerpolicy','no-referrer');
    f.allow='fullscreen';
    f.src=u;
    wrap.appendChild(f);
    return f;
  }
  f.setAttribute('sandbox','allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox');f.srcdoc=plgDoc(code);
  par.appendChild(f);return f;
}

/* ---------- القائمة ---------- */
var PST={pending:['clock',pl('قيد المراجعة','En attente','Pending')],approved:['checkc',pl('مقبولة','Acceptée','Approved')],rejected:['xc',pl('مرفوضة','Refusée','Rejected')]};
function plgAv(who,photo){
  return '<span class="pva">'+esc(String(who).charAt(0).toUpperCase())+(/^(https:\/\/|data:image\/)/.test(photo)?'<img src="'+esc(photo)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>';
}
function plgBadge(cls,icon,text){return '<span class="pst '+cls+'">'+pic(icon)+esc(text)+'</span>';}
function plgCard(g,p,mine){
  var local=!!p.pane,nm=local?tr(p.name):p.name,ds=local?tr(p.desc):(p.descr||''),tg=local?tr(p.tag):(p.tag||'');
  var who=local?'sinusale':(p.author||'?'),photo=local?((document.querySelector('link[rel=icon]')||{}).href||''):(p.photo||(mine?get('uphoto'):''));
  var st='',nt='';
  if(p.rev)st=plgBadge('pending','edit',pl('تعديل','Modification','Update'));
  else if(mine&&p.rstatus==='pending')st=plgBadge('pending','clock',pl('التعديل قيد المراجعة','Modification en attente','Update pending'));
  else if(mine&&p.rstatus==='rejected'){st=plgBadge('rejected','xc',pl('رُفض التعديل','Modification refusée','Update rejected'));nt=p.rnote;}
  else if(mine&&PST[p.status]){st=plgBadge(esc(p.status),PST[p.status][0],PST[p.status][1]);nt=p.note;}
  var note=nt?'<span class="pnote" dir="auto">'+esc(nt)+'</span>':'';
  var vf=local?'<svg class="pvf" viewBox="0 0 24 24" role="img"><title>'+esc(pl('موثّقة','Vérifié','Verified'))+'</title><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z"/><path d="m9 12 2 2 4-4"/></svg>':'';
  var b=btn(g,'card plgc',
    '<div><div class="pct"><span class="pic">'+iconHtml(p.icon||'puzzle')+'</span>'+st+'</div><b dir="auto">'+esc(nm)+'</b><span class="mut pcd" dir="auto">'+esc(ds)+'</span>'+note+'</div>'+
    '<div class="pcf"><span class="pcu">'+plgAv(who,photo)+'<span dir="auto">'+esc(who)+'</span>'+vf+'</span>'+(tg?'<span class="pcg" dir="auto">'+esc(tg)+'</span>':'')+'</div>',
    function(){hap('tap');plgOpen(p,mine);});
  b.style.setProperty('--i',Math.min(g.children.length-1,14));
  if(!local){
    var u=b.querySelector('.pcu');u.classList.add('lnk');
    u.onclick=function(e){e.stopPropagation();hap('tap');plgProfile(p);};
  }
  if(typeof libMakeBtn==='function'&&(!mine||p.status==='approved')){
    b.querySelector('.pcf').appendChild(libMakeBtn({kind:'plugin',ref_id:String(p.id),title:nm,sub:ds,meta:{icon:p.icon||'puzzle',tag:tg,uid:p.uid||0,author:who,photo:photo}},false));
  }
}
function plgSection(par,title,items,mine){
  if(!items.length)return;
  el(par,'div','plgs',esc(title));
  var g=el(par,'div','grid');items.forEach(function(p){plgCard(g,p,mine);});
}
function plgAllTags(){
  var m={},out=[];
  PLUGINS.forEach(function(p){var t=tr(p.tag);if(t)m[t]=1;});
  plgData.list.forEach(function(p){if(p.tag)m[p.tag]=1;});
  for(var k in m)out.push(k);
  return out.sort();
}
function plgDraw(){
  var g=$('plgGrid');if(!g)return;
  var q=norm(plgQ),x=$('plgExtra'),tg=$('plgTags');g.innerHTML='';x.innerHTML='';tg.innerHTML='';
  var tags=plgAllTags();
  if(tags.length>1)[''].concat(tags).forEach(function(t){btn(tg,plgTag===t?'on':'',t?esc(t):esc(pl('الكل','Tout','All')),function(){plgTag=t;plgDraw();});});
  if(plgData.owner)plgSection(x,pl('للمراجعة','À valider','To review'),plgData.queue,false);
  plgSection(x,pl('إضافاتي','Mes plugins','My plugins'),plgData.mine,true);
  PLUGINS.concat(plgData.list).forEach(function(p){
    var t=p.pane?tr(p.tag):p.tag;
    if(plgTag&&t!==plgTag)return;
    var s=p.pane?tr(p.name)+' '+tr(p.desc):p.name+' '+p.descr+' '+p.tag+' '+p.author;
    if(norm(s).indexOf(q)>-1)plgCard(g,p);
  });
  if(!g.children.length)el(g,'p','mut none',esc(pl('لا توجد نتائج','Aucun résultat','No results')));
}
function plgShow(ret){
  plgDraw();
  plgApi({act:'list',photo:get('uphoto')}).then(function(r){plgData=r;plgDraw();}).catch(function(e){
    if(!ret)return setTimeout(function(){plgShow(1);},800);
    if(!plgData||!plgData.list||!plgData.list.length)plgErr(e);
  });
}

/* ---------- العرض ---------- */
var plgPU=null;
function plgView(id,title){
  $('plgList').hidden=true;$('plgProf').hidden=true;$('plgBy').hidden=true;
  $('plgView').hidden=false;$('plgName').textContent=title;$('plgActs').innerHTML='';
  all('#plgView .plgbody',function(b){b.hidden=b.id!==id;});
}
function plgClose(){
  if(typeof drgCloseDrawer==='function')drgCloseDrawer();
  if(typeof etiStop==='function')etiStop();
  stuHide();plgCur='';$('plgRun').innerHTML='';$('plgView').hidden=true;
  if(plgPU){var u=plgPU;plgPU=null;plgProfile(u);return;}
  $('plgProf').hidden=true;$('plgList').hidden=false;plgShow();
}
function plgShowBy(p){
  var b=$('plgBy'),who=p.author||'?';
  b.hidden=false;b.innerHTML=plgAv(who,p.photo||'')+'<span dir="auto">'+esc(who)+'</span>';
  b.title=pl('الملف الشخصي','Profil','Profile');
  b.onclick=function(){hap('tap');plgProfile(p);};
}

/* ---------- الملف الشخصي (صفحة مستقلة /profile) ---------- */
function plgProfile(p){
  if(!p||!p.uid)return;
  location.href='/profile?uid='+encodeURIComponent(p.uid)+'&lang='+encodeURIComponent(lang)+'&theme='+encodeURIComponent(document.documentElement.dataset.theme||'light');
}

function plgOpen(p,mine){
  if(p.pane){
    plgCur=p.id;plgView('p-'+p.pane,tr(p.name));
    if(p.pane==='drugs'&&typeof drgInit==='function')drgInit();
    if(p.pane==='etio'&&typeof etiInit==='function')etiInit();
    if(typeof libMakeBtn==='function')$('plgActs').appendChild(libMakeBtn({kind:'plugin',ref_id:String(p.id),title:tr(p.name),sub:tr(p.desc),meta:{icon:p.icon||'puzzle',tag:tr(p.tag),author:'sinusale'}},true));
    btn($('plgActs'),'',ic('M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13')+'<span>'+esc(pl('مشاركة','Partager','Share'))+'</span>',function(){plgDoShare(p);});
    return;
  }
  var rev=!!p.rev,own=!!mine||plgData.mine.some(function(x){return x.id===p.id;});
  plgCur=p.id;plgView('plgRun',p.name);plgShowBy(p);
  $('plgRun').innerHTML='';
  plgApi({act:'get',id:p.id,rev:rev}).then(function(r){
    if(plgCur!==p.id)return;
    var run=$('plgRun'),a=$('plgActs');run.innerHTML='';a.innerHTML='';plgFrame(run,r.code);
    function done(){toast('✅');plgClose();}
    if(p.status==='approved'||!mine){
      if(typeof libMakeBtn==='function')a.appendChild(libMakeBtn({kind:'plugin',ref_id:String(p.id),title:p.name,sub:p.descr||'',meta:{icon:p.icon||'puzzle',tag:p.tag||'',uid:p.uid||0,author:p.author||'',photo:p.photo||''}},true));
      btn(a,'',ic('M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13')+'<span>'+esc(pl('مشاركة','Partager','Share'))+'</span>',function(){plgDoShare(p);});
    }
    var link=plgLink(r.code);
    if(link)btn(a,'',ic(I.globe)+'<span>'+esc(pl('فتح في المتصفح','Ouvrir','Open'))+'</span>',function(){
      if(TW&&TW.initData)TW.openLink(link);else window.open(link,'_blank','noopener');
    });
    if(plgData.owner&&(rev||p.status==='pending')){
      btn(a,'',pic('code')+'<span>'+esc(pl('الكود','Code','Code'))+'</span>',function(){
        if(run.querySelector('pre')){run.innerHTML='';plgFrame(run,r.code);return;}
        run.innerHTML='';el(run,'pre','').textContent=r.code;
      });
      var note=document.createElement('input');note.placeholder=pl('سبب الرفض','Motif','Reason');a.appendChild(note);
      [[true,'check',pl('قبول','Accepter','Approve')],[false,'x',pl('رفض','Refuser','Reject')]].forEach(function(o){
        btn(a,o[0]?'solid':'',pic(o[1])+'<span>'+esc(o[2])+'</span>',function(){
          plgApi({act:'review',id:p.id,rev:rev,ok:o[0],note:note.value,v:r.v}).then(done).catch(plgErr);
        });
      });
    }
    if(own&&!rev)btn(a,'',pic('edit')+'<span>'+esc(pl('تعديل','Modifier','Edit'))+'</span>',function(){
      // نكمل من آخر تعديل أرسله إن وُجد
      plgApi({act:'get',id:p.id,rev:true}).then(function(v){
        var l=plgLink(v.code);
        plgMake({id:p.id,mode:l?'link':'code',url:l,name:v.name,descr:v.descr,tag:v.tag,icon:v.icon,files:plgSplit(l?'':v.code),act:0,prompt:''});
      }).catch(plgErr);
    });
    if(!rev&&(own||plgData.owner)){
      var sure=0,d=btn(a,'',pic('trash'),function(){
        if(!sure){sure=1;d.innerHTML=pic('trash')+'<span>'+esc(pl('تأكيد الحذف؟','Confirmer ?','Confirm delete?'))+'</span>';return;}
        plgApi({act:'delete',id:p.id}).then(done).catch(plgErr);
      });
    }
  }).catch(plgErr);
}

/* ========== الاستوديو ========== */
function plgSave(){try{set('plgDraft',JSON.stringify(plgD));}catch(e){}}
function plgField(par,key,label,area,obj){
  var f=el(par,'div','f');
  el(f,'div','stl',esc(label));
  var i=el(f,area?'textarea':'input','');
  i.placeholder=label;i.setAttribute('aria-label',label);i.dir='auto';i.value=obj[key]||'';
  i.oninput=function(){obj[key]=i.value;plgSave();};
  return i;
}
function stuStat(i,t){var e=$('stuS'+i);if(e)e.textContent=t;}
function stuAct(){
  var s=$('plgStudio');if(!s)return;
  all('#plgStudio .sta button',function(b){b.classList.toggle('on',s.classList.contains('sdon')&&b.dataset.a===stuSide);});
}
function stuDrawer(){
  if(innerWidth>700)return;
  var s=$('plgStudio');if(s){s.classList.remove('sdon');stuAct();}
}
function stuPreview(now){
  clearTimeout(stuT);
  stuT=setTimeout(function(){
    var s=$('plgStudio'),pv=$('stuPv');
    if(!s||s.hidden||!pv||plgCur!=='make'||!plgD||!s.classList.contains('pvon'))return;
    pv.innerHTML='';pv.classList.toggle('mob',plgDev==='m');
    var c=plgCode();
    if(c)plgFrame(pv,c);else el(pv,'div','stempty',esc(pl('لا يوجد محتوى بعد','Rien à afficher','Nothing to preview yet')));
  },now?0:550);
}
function plgMake(d){
  if(d)plgD=d;
  if(!plgD){try{plgD=JSON.parse(get('plgDraft'));}catch(e){}}
  if(!plgD||typeof plgD!=='object'||!plgD.mode)plgD={id:'',mode:'ai',name:'',descr:'',tag:'',icon:'puzzle',files:null,prompt:''};
  plgNorm();
  plgCur='make';
  var s=$('plgStudio');
  if(!s){s=el(document.body,'div','');s.id='plgStudio';}
  s.hidden=false;
  var w=innerWidth>700;
  s.classList.toggle('sdon',w);s.classList.toggle('pvon',w);
  stuSide='info';
  stuRender();
}
function stuHide(){
  plgEdKill();clearTimeout(stuT);
  var s=$('plgStudio');if(s){s.hidden=true;s.innerHTML='';}
}
function stuRender(){
  var s=$('plgStudio');if(!s||!plgD)return;
  plgEdKill();
  s.innerHTML='';
  var M=[['ai','sparkles',pl('صفها وننشئها','Décrire (IA)','Describe (AI)')],
         ['code','code',pl('محرر الكود','Code','Code')],
         ['link','globe',pl('رابط موقع','Lien','Link')]];

  var t=el(s,'div','stt');
  btn(t,'ib',pic('back')+'<span>'+esc(pl('رجوع','Retour','Back'))+'</span>',function(){plgClose();});
  el(t,'span','stic',iconHtml(plgD.icon)).id='stuIc';
  var nm=el(t,'b','stn');nm.id='stuNm';nm.dir='auto';
  nm.textContent=plgD.name||pl('إضافة جديدة','Nouveau plugin','New plugin');
  var md=el(t,'div','stmodes');
  M.forEach(function(m){
    btn(md,plgD.mode===m[0]?'on':'',(m[0]==='link'?ic(I.globe):pic(m[1]))+'<span>'+esc(m[2])+'</span>',function(){plgD.mode=m[0];plgSave();stuRender();});
  });
  el(t,'span','sp','');
  var pb0=btn(t,'ib'+(s.classList.contains('pvon')?' on':''),pic('play')+'<span>'+esc(pl('معاينة','Aperçu','Preview'))+'</span>',function(){
    s.classList.toggle('pvon');pb0.classList.toggle('on',s.classList.contains('pvon'));stuPreview(1);
  });
  var dv=btn(t,'ib',pic(plgDev==='m'?'phone':'monitor'),function(){
    plgDev=plgDev==='m'?'d':'m';dv.innerHTML=pic(plgDev==='m'?'phone':'monitor');stuPreview(1);
  });
  dv.title=pl('تبديل حجم المعاينة','Taille de l’aperçu','Toggle preview size');
  var nd=btn(t,'ib',pic('reset')+'<span>'+esc(pl('مسودة جديدة','Nouveau brouillon','New draft'))+'</span>',function(){
    if(!nd.dataset.s){
      nd.dataset.s=1;nd.innerHTML=pic('reset')+'<span>'+esc(pl('تأكيد المسح؟','Confirmer ?','Confirm?'))+'</span>';
      setTimeout(function(){if(nd.isConnected){delete nd.dataset.s;nd.innerHTML=pic('reset')+'<span>'+esc(pl('مسودة جديدة','Nouveau brouillon','New draft'))+'</span>';}},3000);
      return;
    }
    plgD=null;set('plgDraft','');plgMake();
  });
  var sub=btn(t,'ib solid',pic('send')+'<span>'+esc(pl('إرسال للمراجعة','Envoyer pour validation','Submit for review'))+'</span>',function(){stuSubmit(sub);});

  var m=el(s,'div','stm'),ac=el(m,'div','sta');
  [['info','info',pl('معلومات','Infos','Info')],['tools','grid',pl('أدوات','Outils','Tools')]].forEach(function(a){
    var b=btn(ac,'',pic(a[1]),function(){
      if(s.classList.contains('sdon')&&stuSide===a[0])s.classList.remove('sdon');
      else{stuSide=a[0];s.classList.add('sdon');}
      stuSideFill();stuAct();
    });
    b.title=a[2];b.setAttribute('aria-label',a[2]);b.dataset.a=a[0];
  });
  var sd=el(m,'div','sts');sd.id='stuSd';
  var c=el(m,'div','stc');
  if(plgD.mode==='ai')el(c,'div','stab',pic('sparkles')+' <b>prompt.md</b>');
  var body=el(c,'div','stbody');
  var g=el(m,'div','stg');
  var p=el(m,'div','stp'),ptab=el(p,'div','stab',pic('play')+' <b>'+esc(pl('معاينة','Aperçu','Preview'))+'</b>');
  btn(ptab,'',pic('refresh'),function(){stuPreview(1);});
  el(p,'div','stpb','').id='stuPv';
  var f=el(s,'div','stf');
  el(f,'span','','').id='stuS1';el(f,'span','','').id='stuS2';el(f,'span','sp','');el(f,'span','','sinusale studio');
  stuStat(1,plgD.mode==='ai'?'prompt.md':plgD.files[plgD.act].n);

  g.onpointerdown=function(ev){
    ev.preventDefault();s.classList.add('drag');
    var r=m.getBoundingClientRect();
    function mv(e){s.style.setProperty('--pvw',Math.min(r.width-320,Math.max(240,r.right-e.clientX))+'px');}
    function up(){
      s.classList.remove('drag');
      window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    }
    window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  };

  if(plgD.mode==='code')plgCodeEditor(body,plgD);else if(plgD.mode==='link')stuLink(body);else stuAI(body);
  stuSideFill();stuAct();stuPreview(1);
}
function stuSideFill(){
  var sd=$('stuSd');if(!sd||!plgD)return;
  sd.innerHTML='';
  if(stuSide==='info'||plgD.mode==='link')return stuInfo(sd);
  if(plgD.mode==='code')return mcPanel(sd);
  stuAiSide(sd);
}
function stuInfo(sd){
  el(sd,'div','sth',esc(pl('معلومات الإضافة','Informations','Plugin info')));
  var n=plgField(sd,'name',pl('اسم الإضافة','Nom','Name'),0,plgD);n.maxLength=50;
  var o=n.oninput;
  n.oninput=function(){o();var t=$('stuNm');if(t)t.textContent=plgD.name||pl('إضافة جديدة','Nouveau plugin','New plugin');};
  var ds=plgField(sd,'descr',pl('وصف قصير','Description','Short description'),1,plgD);ds.rows=3;ds.maxLength=140;
  plgField(sd,'tag',pl('التصنيف (قلب، صدر...)','Catégorie','Category'),0,plgD).maxLength=20;
  el(sd,'div','stl',esc(pl('الأيقونة','Icône','Icon')));
  var g=el(sd,'div','icg');
  PI_PICK.forEach(function(k){
    var b=btn(g,plgD.icon===k?'on':'',pic(k),function(){
      plgD.icon=k;plgSave();
      var ic0=$('stuIc');if(ic0)ic0.innerHTML=iconHtml(k);
      all('#stuSd .icg button',function(x){x.classList.remove('on');});b.classList.add('on');
    });
    b.title=k;
  });
}
function stuEx(){
  return [pl('حاسبة CHA₂DS₂-VASc مع التفسير','Calculateur de score avec interprétation','Score calculator with interpretation'),
   pl('بطاقات حفظ لأدوية القلب','Flashcards de pharmacologie cardiaque','Cardiac drug flashcards'),
   pl('حاسبة BMI بمقياس ملوّن','Calculateur IMC avec jauge','BMI calculator with gauge'),
   pl('اختبار QCM قصير مع شرح','Mini QCM avec explications','Short MCQ quiz with explanations')];
}
function stuAiSide(sd){
  el(sd,'div','sth',esc(pl('أمثلة','Exemples','Examples')));
  var l=el(sd,'div','stlist');
  stuEx().forEach(function(x){
    btn(l,'',pic('sparkles')+'<span>'+esc(x)+'</span>',function(){plgD.prompt=x;plgSave();stuRender();stuDrawer();});
  });
}
function stuAI(body){
  if(!Array.isArray(plgD.chat))plgD.chat=[];
  var w=el(body,'div','stchat'),log=el(w,'div','stlog'),comp=el(w,'div','stcomp'),box=el(comp,'div','stbox');
  var ta=el(box,'textarea','');
  ta.rows=1;ta.dir='auto';ta.value=plgD.prompt||'';
  ta.placeholder=pl('صف الإضافة أو التعديل الذي تريده…','Décrivez l’outil ou la modification…','Describe the tool or the change…');
  var bar=el(box,'div','stbar'),menu=null,rec=null,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  var plus=btn(bar,'',ic(I.plus),function(e){e.stopPropagation();toggleMenu();});
  plus.title=pl('خيارات','Options','Options');
  el(bar,'span','sp','');
  var mic=SR?btn(bar,'',ic(I.mic),voice):null;
  if(mic)mic.title=pl('إملاء صوتي','Dictée vocale','Voice input');
  var go=btn(bar,'go',ic(I.send),send);
  go.title=pl('إرسال','Envoyer','Send');

  function fit(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,160)+'px';}
  ta.oninput=function(){plgD.prompt=ta.value;plgSave();fit();};
  ta.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&innerWidth>700){e.preventDefault();send();}};
  w.onclick=function(){if(menu){menu.remove();menu=null;}};

  function bubble(m){
    var row=el(log,'div','stmsg '+(m.r==='u'?'u':'a')+(m.e?' err':''));
    if(m.r!=='u')el(row,'span','av',pic('sparkles'));
    var b=el(row,'div','bb');b.dir='auto';
    if(m.p)b.classList.add('dots');else b.textContent=m.t;
    return row;
  }
  function draw(){
    log.innerHTML='';
    if(!plgD.chat.length){
      var wl=el(log,'div','stwel');
      el(wl,'h2','',pic('sparkles')+'<span>'+esc(pl('اصنع إضافتك بالدردشة','Créez en discutant','Build by chatting'))+'</span>');
      el(wl,'div','',esc(pl('صف الأداة، ثم واصل طلب التعديلات في نفس المحادثة، والمعاينة تتحدث بعد كل رد.','Décrivez l’outil, puis demandez des modifications dans la même conversation.','Describe the tool, then keep asking for changes in the same chat.')));
    }
    plgD.chat.forEach(bubble);
    log.scrollTop=log.scrollHeight;
  }
  function toggleMenu(){
    if(menu){menu.remove();menu=null;return;}
    menu=el(box,'div','stmenu');
    menu.onclick=function(e){e.stopPropagation();};
    btn(menu,'',pic('reset')+'<span>'+esc(pl('محادثة جديدة','Nouvelle conversation','New chat'))+'</span>',function(){
      plgD.chat=[];plgSave();toggleMenu();draw();
    });
    if(plgCode())btn(menu,'',pic('code')+'<span>'+esc(pl('فتح في محرر الكود','Ouvrir dans l’éditeur','Open in code editor'))+'</span>',function(){
      plgD.mode='code';plgSave();stuRender();
    });
    stuEx().forEach(function(x){
      btn(menu,'',pic('sparkles')+'<span>'+esc(x)+'</span>',function(){ta.value=plgD.prompt=x;plgSave();fit();toggleMenu();ta.focus();});
    });
  }
  function voice(){
    if(rec){rec.stop();return;}
    rec=new SR();rec.lang={ar:'ar-DZ',fr:'fr-FR',en:'en-US'}[lang]||'ar-DZ';rec.interimResults=true;
    var base=ta.value?ta.value.replace(/\s*$/,' '):'';
    rec.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;ta.value=base+t;plgD.prompt=ta.value;fit();};
    rec.onend=function(){rec=null;mic.classList.remove('rec');plgSave();};
    mic.classList.add('rec');
    try{rec.start();}catch(e){rec=null;mic.classList.remove('rec');}
  }
  function send(){
    var t=ta.value.trim();
    if(!t||go.disabled)return;
    if(menu){menu.remove();menu=null;}
    if(rec)rec.stop();
    go.disabled=true;
    var d0=plgD;
    var hist=d0.chat.filter(function(m){return !m.e;}).slice(-8).map(function(m){return {r:m.r,t:m.t};});
    d0.chat.push({r:'u',t:t});
    ta.value=d0.prompt='';fit();plgSave();draw();
    bubble({r:'a',p:1});log.scrollTop=log.scrollHeight;
    function done(){if(plgCur==='make'&&plgD===d0)stuRender();}
    plgApi({act:'ai',prompt:t,code:plgBundle(d0.files),imgs:d0.imgs.map(function(m){return m.n;}),hist:hist}).then(function(r){
      if(plgD!==d0)return;
      if(r.code)plgSetCode(r.code);
      var msg=r.reply||(r.code?pl('تم تحديث الإضافة ✅','Plugin mis à jour ✅','Plugin updated ✅'):'…');
      if(r.left>=0)msg+='\n\n🪙 '+pl('متبقي اليوم: ','Restant aujourd’hui : ','Left today: ')+r.left;
      d0.chat.push({r:'a',t:msg});
      d0.chat=d0.chat.slice(-30);plgSave();
      if(r.code&&innerWidth>700)$('plgStudio').classList.add('pvon');
      done();
    }).catch(function(e){
      plgErr(e);
      if(plgD!==d0)return;
      d0.chat.push({r:'a',e:1,t:'⚠️ '+pl('تعذر التنفيذ، أعد المحاولة','Échec, réessayez','Failed, try again')});
      plgSave();done();
    });
  }
  draw();fit();
  if(innerWidth>700)setTimeout(function(){ta.focus();},0);
}
function stuLink(body){
  var w=el(body,'div','stai');
  el(w,'h2','',ic(I.globe)+'<span>'+esc(pl('الصق رابط الموقع','Collez le lien','Paste the link'))+'</span>');
  el(w,'div','mut',esc(pl('بعض المواقع (مثل Google Sites وClaude) تمنع عرضها داخل إطار؛ عندها سيفتح الرابط بزر «فتح في تبويب جديد».','Certains sites (Google Sites, Claude, etc.) bloquent l’intégration iframe : les utilisateurs pourront l’ouvrir via le bouton « Ouvrir dans un nouvel onglet ».','Some sites (Google Sites, Claude, etc.) block iframe embedding: users can still open them via the “Open in new tab” button.')));
  var f=el(w,'div','f'),i=el(f,'input','');
  i.type='url';i.dir='ltr';i.placeholder='https://example.com';i.value=plgD.url;
  var testBox=el(w,'div','');testBox.style.cssText='margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap';
  function showTest(){
    testBox.innerHTML='';
    var u=plgUrl(i.value);
    if(!u)return;
    var ob=btn(testBox,'',ic(I.globe)+'<span>'+esc(pl('اختبار في تبويب جديد','Tester dans un nouvel onglet','Test in new tab'))+'</span>',function(){plgExtOpen(u);});
    ob.style.cssText='display:inline-flex;align-items:center;gap:6px';
  }
  i.oninput=function(){plgD.url=i.value;plgSave();showTest();stuPreview();};
  i.onchange=function(){
    var u=plgUrl(i.value);
    if(!u)return i.value.trim()&&toast(pl('رابط غير صالح (https فقط)','Lien invalide (https)','Invalid link (https only)'));
    if(i.value.trim()!==u){i.value=u;plgD.url=u;plgSave();stuPreview();}
    showTest();
    if(!plgD.name.trim()){
      plgD.name=new URL(u).hostname.replace(/^www\./,'').slice(0,50);plgSave();
      $('stuNm').textContent=plgD.name;stuSideFill();
    }
  };
  showTest();
}
function stuSubmit(b){
  var code=plgCode();
  if(!plgD.name.trim()){
    toast(pl('أدخل اسم الإضافة','Nom requis','Name required'));
    var s=$('plgStudio');stuSide='info';s.classList.add('sdon');stuSideFill();stuAct();
    var i=s.querySelector('#stuSd input');if(i)i.focus();
    return;
  }
  if(!code.trim())return toast(pl('أنشئ المحتوى أولاً','Contenu requis','Content required'));
  b.disabled=true;
  plgApi({act:'submit',id:plgD.id,name:plgD.name,descr:plgD.descr,tag:plgD.tag,icon:plgD.icon,code:code,photo:get('uphoto')}).then(function(){
    toast(pl('أُرسلت للمراجعة ✅','Envoyé ✅','Submitted ✅'));plgD=null;set('plgDraft','');plgClose();
  }).catch(function(e){b.disabled=false;plgErr(e);});
}
document.addEventListener('keydown',function(e){
  var s=$('plgStudio');
  if(plgCur!=='make'||!s||s.hidden)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();s.classList.add('pvon');stuPreview(1);}
});

function plgLang(){
  var title=pl('الإضافات','Plugins','Plugins'),b=document.querySelector('[data-p=plug]');
  if(b){b.innerHTML=pic('puzzle')+'<span>'+esc(title)+'</span>';b.title=title;b.setAttribute('aria-label',title);}
  $('plgH').textContent=title;$('plgHi').innerHTML=pic('puzzle');
  $('plgSub').textContent=pl('أدوات صنعها الطلاب. افتح ما تحتاجه أو أضف أداتك.','Des outils créés par les étudiants.','Tools made by students. Open one or add yours.');
  var sb=$('plgSb');sb.innerHTML=pic('search')+'<input type="search" dir="auto" autocomplete="off">';
  var i=sb.querySelector('input');i.value=plgQ;i.placeholder=pl('ابحث في الإضافات…','Rechercher…','Search plugins…');
  i.oninput=function(){plgQ=i.value;plgDraw();};
  $('plgAdd').innerHTML=pic('plus')+'<span>'+esc(pl('أضف إضافة','Ajouter un plugin','Add plugin'))+'</span>';
  $('plgAdd').onclick=function(){
    if(guest())return plgErr({err:'auth'});
    var dd={};try{dd=JSON.parse(get('plgDraft'))||{};}catch(e){}
    if(plgData.limit&&plgData.mine.length>=plgData.limit&&!dd.id)return plgErr({err:'max'});
    plgMake();
  };
  $('plgBack').innerHTML=pic('back')+'<span>'+esc(pl('رجوع','Retour','Back'))+'</span>';$('plgBack').onclick=plgClose;
  plgDraw();
}
` + ETIO_JS;