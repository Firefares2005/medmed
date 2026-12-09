/* ecg-page.js v2 : تبويب «مولّد ECG»
 * يصدّر ثلاث سلاسل نصية بنفس نمط tools-page.js و account-page.js:
 *   ECG_CSS  ← أنماط التبويب
 *   ECG_HTML ← محتوى الـ pane
 *   ECG_JS   ← المنطق (محرك الإشارة + رسم الورقة + الواجهة)
 * ملاحظة: لا تستعمل علامة الاقتباس المائلة ولا ${ داخل السلاسل أدناه
 * لأنها مدمجة داخل String.raw في ملف الموقع.
 *
 * بنية المحرك (قابلة للتركيب):
 *   - الإيقاع (rhythm) + الحصار AV (block) + الهاجرات (ect) + الناظمة (paced)
 *   - حصارات الحزم (bbb) + تضخم (hyp) + WPW (wpw) + إبدال الأسلاك (wire)
 *   - معاملات عامة للشكل: ST/T/U/J/PR/QT/P
 *   - ov : تجاوز أي موجة في أي اشتقاق  مثال: {V1:{r:0.4,st:0.4,t:-0.3}}
 *   - مجموعات اشتقاقات: st sl sd dp q ti hr
 * كل مرض = preset واحد (سطر) يجمع هذه العناصر.
 */

export const ECG_CSS = String.raw`
#p-ecg .ecgw{height:100%;display:flex}
#p-ecg .ecgimg{flex:1.15 1 0;min-width:0;display:flex;flex-direction:column;gap:8px;padding:12px;border-inline-end:1px solid var(--line);overflow:auto}
#p-ecg .ecgset{flex:1 1 0;min-width:0;overflow-y:auto;padding:12px 16px 24px;-webkit-overflow-scrolling:touch}
#p-ecg .ecgv{flex:none;overflow:auto;border:1px solid var(--line);border-radius:12px;background:#fff;cursor:zoom-in}
#p-ecg .ecgv canvas{display:block;width:100%;height:auto}
#p-ecg .ecgv.zoom{cursor:zoom-out}
#p-ecg .ecgv.zoom canvas{min-width:1100px}
#p-ecg #ecgHint{font-size:12px}
#p-ecg .ecgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:6px 14px;margin:6px 0 2px}
#p-ecg .ecgr label{display:flex;justify-content:space-between;gap:8px;font-size:12px}
#p-ecg input[type=range]{padding:0;border:0;margin:2px 0 6px;max-width:none;height:24px;accent-color:var(--ink);box-shadow:none;background:transparent}
#p-ecg input[type=text]{margin:0;max-width:170px}
#p-ecg select{font-size:12px;padding:4px 6px;max-width:100%;margin:2px 0 6px;border:1px solid var(--line);background:var(--card);color:inherit;border-radius:8px}
#p-ecg .ecgd{border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin:8px 0}
#p-ecg .ecgd[open]>summary{margin-bottom:8px}
#p-ecg .ecgl{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:8px 0}
#p-ecg .ecgl button,#p-ecg .chips button{font-size:11px;padding:3px 9px}
#p-ecg textarea{width:100%;min-height:90px;margin:8px 0;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:8px;font-size:12px;direction:ltr}
#p-ecg summary{cursor:pointer;font-size:13px}
@media(max-width:700px){
  #p-ecg .ecgw{flex-direction:column}
  #p-ecg .ecgimg{flex:0 0 auto;padding:8px 10px;gap:6px;border-inline-end:0;border-bottom:1px solid var(--line)}
  #p-ecg .ecgset{flex:1 1 0;min-height:0;padding:10px 12px 20px}
  #p-ecg #ecgAct button{font-size:12px;padding:4px 10px}
}
`;

export const ECG_HTML = String.raw`
<div class="ecgw">
  <div class="ecgimg">
    <div class="ecgv" id="ecgV"><canvas id="ecgCv" width="10" height="10"></canvas></div>
    <div class="chips" id="ecgAct"></div>
    <div class="mut" id="ecgHint"></div>
  </div>
  <div class="ecgset">
    <div class="hd"><h1 id="ecgH"></h1></div>
    <div class="mut sub" id="ecgSub"></div>
    <div class="chips" id="ecgCat" style="margin-top:10px"></div>
    <div class="chips" id="ecgPre" style="margin-top:6px"></div>
    <div id="ecgCtl"></div>
    <div id="ecgLeads"></div>
    <details style="margin-top:12px"><summary id="ecgJs"></summary>
      <textarea id="ecgTa" dir="ltr" spellcheck="false"></textarea>
      <button class="solid" id="ecgApply"></button>
    </details>
  </div>
</div>
`;

export const ECG_JS = String.raw`
/* ========== مولّد ECG v2 ========== */
var ecgLeads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
var ecgGrid=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']];
var ecgSets=['st','sl','sd','dp','q','ti','hr'];
var ecgNum=['rate','pr','pinc','ratio','vrate','qrs','axis','stmm','noise','seed','wpw','paced','ectp','qtadd','psc','tsc','tw','usc','stg','prd','j'];
var ecgT0=-1,ecgFs=1000,ecgRaf=0,ecgCur='normal',ecgCat='rh',ecgSet='st',ecgOpen={g1:1};

function ecgDef(){
  return {rhythm:'sinus',block:'none',bbb:'none',hyp:'none',wire:'none',ect:'none',sts:'convex',
          rate:75,pr:160,pinc:60,ratio:4,vrate:38,qrs:90,axis:60,stmm:2,noise:2,seed:7,
          wpw:0,paced:0,ectp:15,qtadd:0,psc:100,tsc:100,tw:100,usc:0,stg:0,prd:0,j:0,
          id:'ECOS-2026-N1',date:'12/2026',
          st:[],sl:[],sd:[],dp:[],q:[],ti:[],hr:[],ov:{}};
}
function Ls(s){return s.split(' ');}
function ecgOv(ls,o){var r={};Ls(ls).forEach(function(l){var c={};for(var k in o)c[k]=o[k];r[l]=c;});return r;}

/* ---------- النماذج الجاهزة: c = الفئة ، p = البراميترات ---------- */
var ecgPresets={
  /* إيقاع */
  normal:{c:'rh',p:{}},
  tachy:{c:'rh',p:{rate:135}},
  brady:{c:'rh',p:{rate:45}},
  sinarr:{c:'rh',p:{rhythm:'sinarr',rate:70}},
  sarrest:{c:'rh',p:{rhythm:'sarrest',rate:70}},
  afib:{c:'rh',p:{rhythm:'afib',rate:110,noise:3}},
  flutter:{c:'rh',p:{rhythm:'flutter',ratio:2,rate:75,noise:1}},
  svt:{c:'rh',p:{rhythm:'svt',rate:180,noise:1}},
  junc:{c:'rh',p:{rhythm:'junc',rate:50}},
  pac:{c:'rh',p:{ect:'pac',ectp:20}},
  pvc:{c:'rh',p:{ect:'pvc',ectp:20}},
  bigem:{c:'rh',p:{ect:'bigem'}},
  vt:{c:'rh',p:{rhythm:'vt',rate:170,qrs:160}},
  torsades:{c:'rh',p:{rhythm:'torsades',qtadd:140}},
  vf:{c:'rh',p:{rhythm:'vf',noise:1}},
  asys:{c:'rh',p:{rhythm:'asys',noise:1}},
  /* توصيل */
  av1:{c:'cd',p:{block:'av1',pr:320}},
  mob1:{c:'cd',p:{block:'mobitz1',rate:75,ratio:4,pr:180,pinc:60,qrs:80}},
  mob2:{c:'cd',p:{block:'mobitz2',rate:80,ratio:3,pr:200,qrs:100}},
  av21:{c:'cd',p:{block:'mobitz2',ratio:2,rate:90,pr:200}},
  bav3:{c:'cd',p:{block:'complete',rate:80,vrate:38,qrs:130}},
  lbbb:{c:'cd',p:{bbb:'lbbb'}},
  rbbb:{c:'cd',p:{bbb:'rbbb'}},
  lafb:{c:'cd',p:{bbb:'lafb'}},
  lpfb:{c:'cd',p:{bbb:'lpfb'}},
  bifasc:{c:'cd',p:{bbb:'bifasc'}},
  wpw:{c:'cd',p:{wpw:100,pr:100,qrs:120}},
  paced:{c:'cd',p:{paced:1,rate:70,qrs:140}},
  /* إقفار و ST */
  stemi:{c:'is',p:{rate:80,axis:45,stmm:3,st:Ls('V1 V2 V3 V4'),sl:Ls('I aVL V5 V6'),sd:Ls('III aVF'),q:Ls('V1 V2 V3')}},
  stemiinf:{c:'is',p:{rate:70,axis:45,stmm:3,st:Ls('II III aVF'),sd:Ls('I aVL')}},
  stemilat:{c:'is',p:{rate:80,stmm:3,st:Ls('I aVL V5 V6'),sd:Ls('III aVF')}},
  stemipost:{c:'is',p:{rate:80,stmm:2,dp:Ls('V1 V2 V3'),hr:Ls('V1 V2')}},
  nstemi:{c:'is',p:{stmm:2,dp:Ls('II aVF V4 V5 V6'),ti:Ls('V4 V5 V6'),sl:['aVR']}},
  wellens:{c:'is',p:{ov:{V2:{t:-0.55},V3:{t:-0.6}}}},
  dewinter:{c:'is',p:{ov:ecgOv('V1 V2 V3 V4 V5 V6',{st:-0.2,t:0.9})}},
  oldmi:{c:'is',p:{stmm:2.5,q:Ls('V1 V2 V3 V4'),sl:Ls('V1 V2 V3 V4'),ti:Ls('V1 V2 V3 V4')}},
  peric:{c:'is',p:{rate:90,stmm:2,sts:'concave',prd:1.5,st:Ls('I II aVF V2 V3 V4 V5 V6'),dp:['aVR']}},
  /* شوارد و أدوية */
  hyperk1:{c:'el',p:{tsc:200,tw:60,psc:80}},
  hyperk2:{c:'el',p:{tsc:230,tw:55,psc:30,pr:220,qrs:120}},
  hyperk3:{c:'el',p:{tsc:260,tw:55,psc:5,pr:300,qrs:180,rate:50}},
  hypok:{c:'el',p:{stg:-1,tsc:50,usc:2.5,qtadd:40}},
  hypoca:{c:'el',p:{qtadd:90}},
  hyperca:{c:'el',p:{qtadd:-80}},
  digoxin:{c:'el',p:{sts:'scoop',stmm:1.5,dp:Ls('I II aVF V4 V5 V6'),qtadd:-40}},
  /* أخرى */
  lvh:{c:'ot',p:{hyp:'lvh',axis:20}},
  rvh:{c:'ot',p:{hyp:'rvh',axis:110}},
  pe:{c:'ot',p:{rate:115,axis:100,ti:Ls('III V1 V2 V3'),ov:{I:{s:-0.4},III:{q:-0.3}}}},
  lqts:{c:'ot',p:{qtadd:150,rate:60}},
  sqts:{c:'ot',p:{qtadd:-90}},
  brugada:{c:'ot',p:{ov:{V1:{r:0.4,s:-0.3,st:0.45,t:-0.3},V2:{r:0.45,s:-0.4,st:0.5,t:-0.25}}}},
  osborn:{c:'ot',p:{j:4,rate:40,noise:5}},
  ere:{c:'ot',p:{j:1.5,stmm:2.5,sts:'concave',rate:60,sl:Ls('II V2 V3 V4 V5 V6')}},
  dext:{c:'ot',p:{wire:'dext'}},
  lara:{c:'ot',p:{wire:'lara'}}
};

/* ---------- النصوص ---------- */
function X(ar,fr,en){return {ar:ar,fr:fr,en:en};}
function XN(a){return X(a[0],a[1],a[2]);}
var ecgPN={
  normal:['طبيعي','Normal','Normal'],tachy:['تسرع جيبي','Tachycardie sinusale','Sinus tachy'],brady:['بطء جيبي','Bradycardie sinusale','Sinus brady'],
  sinarr:['لاانتظام جيبي','Arythmie sinusale','Sinus arrhythmia'],sarrest:['توقف جيبي','Arrêt sinusal','Sinus arrest'],
  afib:['رجفان أذيني','FA','AFib'],flutter:['رفرفة أذينية','Flutter','Flutter'],svt:['SVT','TSV','SVT'],junc:['وصلي','Jonctionnel','Junctional'],
  pac:['PAC','ESA','PAC'],pvc:['PVC','ESV','PVC'],bigem:['Bigeminy','Bigéminisme','Bigeminy'],vt:['VT','TV','VT'],
  torsades:['Torsades','Torsades','Torsades'],vf:['VF','FV','VF'],asys:['Asystole','Asystolie','Asystole'],
  av1:['BAV1','BAV1','AVB1'],mob1:['BAV2 موبيتز 1','BAV2 Mobitz 1','AVB2 Mobitz 1'],mob2:['BAV2 موبيتز 2','BAV2 Mobitz 2','AVB2 Mobitz 2'],
  av21:['BAV 2:1','BAV 2:1','AVB 2:1'],bav3:['BAV3','BAV3','AVB3'],lbbb:['LBBB','BBG','LBBB'],rbbb:['RBBB','BBD','RBBB'],
  lafb:['LAFB','HBAG','LAFB'],lpfb:['LPFB','HBPG','LPFB'],bifasc:['RBBB+LAFB','BBD+HBAG','RBBB+LAFB'],wpw:['WPW','WPW','WPW'],paced:['ناظمة','Pacemaker','Paced'],
  stemi:['STEMI أمامي','STEMI antérieur','Anterior STEMI'],stemiinf:['STEMI سفلي','STEMI inférieur','Inferior STEMI'],stemilat:['STEMI جانبي','STEMI latéral','Lateral STEMI'],
  stemipost:['احتشاء خلفي','IDM postérieur','Posterior MI'],nstemi:['NSTEMI','NSTEMI','NSTEMI'],wellens:['Wellens','Wellens','Wellens'],dewinter:['de Winter','de Winter','de Winter'],
  oldmi:['احتشاء قديم','IDM ancien','Old MI'],peric:['التهاب التامور','Péricardite','Pericarditis'],
  hyperk1:['K↑ خفيف','Hyper K léger','Mild hyperK'],hyperk2:['K↑ متوسط','Hyper K modéré','Moderate hyperK'],hyperk3:['K↑ شديد','Hyper K sévère','Severe hyperK'],
  hypok:['K↓','Hypo K','Hypo K'],hypoca:['Ca↓','Hypo Ca','Hypo Ca'],hyperca:['Ca↑','Hyper Ca','Hyper Ca'],digoxin:['ديجوكسين','Digitaline','Digoxin'],
  lvh:['LVH','HVG','LVH'],rvh:['RVH','HVD','RVH'],pe:['صمة رئوية','EP','PE'],lqts:['Long QT','QT long','Long QT'],sqts:['Short QT','QT court','Short QT'],
  brugada:['Brugada','Brugada','Brugada'],osborn:['Osborn','Osborn','Osborn'],ere:['Early repol','Repol. précoce','Early repol'],
  dext:['Dextrocardia','Dextrocardie','Dextrocardia'],lara:['عكس الأسلاك','Inversion bras','Arm lead swap']
};
var ecgOpt={
  rhythm:[['sinus','جيبي','Sinusal','Sinus'],['sinarr','لاانتظام جيبي','Arythmie sinusale','Sinus arrhythmia'],['sarrest','توقف جيبي','Arrêt sinusal','Sinus arrest'],
    ['afib','رجفان أذيني','FA','AFib'],['flutter','رفرفة','Flutter','Flutter'],['svt','SVT','TSV','SVT'],['junc','وصلي','Jonctionnel','Junctional'],
    ['vt','VT','TV','VT'],['torsades','Torsades','Torsades','Torsades'],['vf','VF','FV','VF'],['asys','Asystole','Asystolie','Asystole']],
  block:[['none','بدون','Aucun','None'],['av1','BAV1','BAV1','AVB1'],['mobitz1','موبيتز 1','Mobitz 1','Mobitz 1'],['mobitz2','موبيتز 2 / 2:1','Mobitz 2 / 2:1','Mobitz 2 / 2:1'],['complete','كامل BAV3','Complet BAV3','Complete AVB3']],
  ect:[['none','بدون','Aucune','None'],['pvc','PVC عشوائي','ESV aléatoire','Random PVC'],['pac','PAC عشوائي','ESA aléatoire','Random PAC'],['bigem','Bigeminy','Bigéminisme','Bigeminy'],['trigem','Trigeminy','Trigéminisme','Trigeminy']],
  bbb:[['none','بدون','Aucun','None'],['lbbb','LBBB','BBG','LBBB'],['rbbb','RBBB','BBD','RBBB'],['lafb','LAFB','HBAG','LAFB'],['lpfb','LPFB','HBPG','LPFB'],['bifasc','RBBB+LAFB','BBD+HBAG','RBBB+LAFB']],
  hyp:[['none','بدون','Aucune','None'],['lvh','LVH','HVG','LVH'],['rvh','RVH','HVD','RVH']],
  wire:[['none','عادي','Normal','Normal'],['lara','عكس الذراعين','Bras inversés','Arms swapped'],['dext','Dextrocardia','Dextrocardie','Dextrocardia']],
  sts:[['convex','محدّب','Convexe','Convex'],['concave','مقعّر','Concave','Concave'],['scoop','Scooped','Cupule','Scooped']]
};
var ecgSl={rate:[30,220,1],pr:[80,400,5],pinc:[10,150,5],ratio:[2,6,1],vrate:[20,80,1],ectp:[0,50,5],
  qrs:[60,200,5],axis:[-90,120,5],wpw:[0,100,10],
  stmm:[0,6,0.5],stg:[-4,4,0.5],prd:[0,3,0.5],j:[0,6,0.5],qtadd:[-120,250,10],tsc:[0,300,10],tw:[40,200,10],usc:[0,5,0.5],psc:[0,200,10],
  noise:[0,10,1]};
var ecgL={
  title:X('مولّد ECG','Générateur d’ECG','ECG generator'),
  sub:X('اختر الفئة ثم الحالة، وعدّل عند الحاجة.','Choisissez une catégorie puis un cas.','Pick a category, then a case.'),
  c_rh:X('إيقاع','Rythme','Rhythm'),c_cd:X('توصيل','Conduction','Conduction'),c_is:X('إقفار / ST','Ischémie / ST','Ischemia / ST'),
  c_el:X('شوارد / أدوية','Ionique / Médic.','Lytes / Drugs'),c_ot:X('أخرى','Autres','Other'),
  g1:X('الإيقاع','Rythme','Rhythm'),g2:X('QRS والمحور','QRS & axe','QRS & axis'),g3:X('ST / T / QT','ST / T / QT','ST / T / QT'),g4:X('ضجيج وبيانات','Bruit & infos','Noise & info'),
  rhythm:X('الإيقاع','Rythme','Rhythm'),block:X('حصار AV','Bloc AV','AV block'),ect:X('هاجرات','Ectopies','Ectopy'),
  bbb:X('حصار الحزم','Blocs de branche','Bundle block'),hyp:X('تضخم','Hypertrophie','Hypertrophy'),wire:X('الأسلاك','Câblage','Wiring'),sts:X('شكل ST','Forme ST','ST shape'),
  paced:X('ناظمة','Pacemaker','Paced'),
  rate:X('الوتيرة (bpm)','Fréquence (bpm)','Rate (bpm)'),pr:X('PR (ms)','PR (ms)','PR (ms)'),pinc:X('Δ PR (ms)','Δ PR (ms)','PR step (ms)'),
  ratio:X('N:N−1 / رفرفة','N:N−1 / flutter','N:N−1 / flutter'),vrate:X('بطيني BAV3','Ventric. BAV3','Vent. AVB3'),ectp:X('تكرار الهاجرة %','Ectopie %','Ectopy %'),
  qrs:X('QRS (ms)','QRS (ms)','QRS (ms)'),axis:X('المحور (°)','Axe (°)','Axis (°)'),wpw:X('Delta WPW %','Delta WPW %','WPW delta %'),
  stmm:X('ST (mm)','ST (mm)','ST (mm)'),stg:X('ST عام (mm)','ST global (mm)','Global ST (mm)'),prd:X('انخفاض PR (mm)','Sous-déc. PR (mm)','PR depr. (mm)'),
  j:X('J / Osborn (mm)','J / Osborn (mm)','J / Osborn (mm)'),qtadd:X('QT ± (ms)','QT ± (ms)','QT ± (ms)'),tsc:X('سعة T %','Amplitude T %','T amp %'),
  tw:X('عرض T %','Largeur T %','T width %'),usc:X('موجة U (mm)','Onde U (mm)','U wave (mm)'),psc:X('سعة P %','Amplitude P %','P amp %'),
  noise:X('ضجيج','Bruit','Noise'),id:X('المعرّف','Identifiant','ID'),date:X('التاريخ','Date','Date'),
  leads:X('الاشتقاقات المتأثرة','Dérivations touchées','Affected leads'),
  s_st:X('ST ↑','ST ↑','ST ↑'),s_sl:X('ST ↑ خفيف','ST ↑ discret','Mild ST ↑'),s_sd:X('ST ↓ مرآة','ST ↓ miroir','ST ↓ mirror'),
  s_dp:X('ST ↓','ST ↓','ST ↓'),s_q:X('Q / QS','Q / QS','Q / QS'),s_ti:X('T سلبية','T négative','T inverted'),s_hr:X('R عالية','R haute','Tall R'),
  clr:X('مسح','Effacer','Clear'),
  dl:X('تحميل PNG','Télécharger PNG','Download PNG'),seed:X('توزيع جديد','Autre tirage','Re-roll'),
  copy:X('نسخ JSON','Copier JSON','Copy JSON'),copied:X('تم النسخ','Copié','Copied'),
  json:X('JSON (حفظ / استيراد)','JSON (sauvegarde / import)','JSON (save / import)'),apply:X('تطبيق','Appliquer','Apply'),
  bad:X('JSON غير صالح','JSON invalide','Invalid JSON'),fail:X('تعذر التنفيذ','Échec','Failed'),
  hint:X('اضغط على الصورة لتكبيرها','Touchez l’image pour agrandir','Tap the image to zoom')
};
var EP=ecgDef();

/* ---------- مولّد أرقام عشوائية ثابت ---------- */
function ecgRnd(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ---------- موجات ---------- */
function ecgAdd(a,tc,amp,sg){
  if(!amp)return;
  var i0=Math.max(0,Math.floor((tc-4*sg-ecgT0)*ecgFs)),i1=Math.min(a.length-1,Math.ceil((tc+4*sg-ecgT0)*ecgFs));
  for(var i=i0;i<=i1;i++){var d=(i/ecgFs+ecgT0-tc)/sg;a[i]+=amp*Math.exp(-0.5*d*d);}
}
function ecgSm(x){return x<=0?0:x>=1?1:x*x*(3-2*x);}
function ecgSt(a,tj,te,amp,sh){
  if(!amp)return;
  var i0=Math.max(0,Math.floor((tj-0.02-ecgT0)*ecgFs)),i1=Math.min(a.length-1,Math.ceil((te+0.06-ecgT0)*ecgFs));
  var d=Math.max(0.05,te-0.05-tj),du=Math.max(0.05,te-tj),u,v;
  for(var i=i0;i<=i1;i++){
    var t=i/ecgFs+ecgT0;
    if(sh==='concave'){u=(t-tj)/d;v=amp*ecgSm((t-tj)/0.025)*Math.pow(Math.max(0,1-u),1.6);}
    else if(sh==='scoop'){u=Math.min(1,Math.max(0,(t-tj)/du));v=amp*ecgSm((t-tj)/0.02)*Math.sin(3.1416*u);}
    else v=amp*ecgSm((t-tj)/0.025)*(1-ecgSm((t-(te-0.05))/0.1));
    a[i]+=v;
  }
}

/* ---------- شكل الموجات (mV) لكل اشتقاق ---------- */
function ecgBase(L,ax){
  var i=ecgLeads.indexOf(L);
  if(i<6){
    var ang=[0,60,120,-150,-30,90][i],rd=Math.PI/180;
    var fq=Math.cos((ax-ang)*rd),fp=Math.cos((55-ang)*rd),ft=Math.cos((45+(ax-60)*0.5-ang)*rd);
    return {p:0.15*fp,q:fq>0.35?-0.12*fq:0,r:fq>0?1.1*fq+0.1*(1-fq):0.1*(1+fq),s:fq>=0?-0.18*(1-fq):1.1*fq,t:0.35*ft,st:0,c:null};
  }
  var j=i-6;
  return {p:[0.06,0.1,0.14,0.15,0.15,0.13][j],q:[0,0,0,0,-0.08,-0.1][j],r:[0.25,0.5,0.9,1.4,1.5,1.2][j],s:[-1.1,-1.3,-0.9,-0.45,-0.2,-0.08][j],t:[-0.05,0.25,0.45,0.55,0.45,0.35][j],st:0,c:null};
}
/* m.c = مكوّنات QRS مخصّصة [[إزاحة (×QRS), سعة, عرض (×QRS)], ...] */
function ecgMorph(L,P){
  var i=ecgLeads.indexOf(L),src=L,inv=0,bb=P.bbb,k;
  var ax=(bb==='lafb'||bb==='bifasc')?-50:bb==='lpfb'?110:P.axis;
  if(P.wire==='lara'||P.wire==='dext'){
    var mp={I:'I',II:'III',III:'II',aVR:'aVL',aVL:'aVR',aVF:'aVF'};
    if(mp[L])src=mp[L];
    if(L==='I')inv=1;
    if(P.wire==='dext'&&i>5)src=ecgLeads[17-i];
  }
  var m=ecgBase(src,ax);
  if(inv)for(k in m)if(typeof m[k]==='number')m[k]=-m[k];
  var A=function(s){return s.split(' ').indexOf(L)>-1;};
  if(bb==='lbbb'){
    if(A('I aVL V5 V6')){var h=Math.max(0.9,m.r);m.q=0;m.s=0;m.c=[[0.05,0.7*h,0.2],[0.55,h,0.22]];m.st=-0.12;m.t=-0.3;}
    else if(A('V1 V2 V3')){var d=[1.3,1.6,1.1][i-6];m.c=[[0.4,-d,0.24]];m.st=0.25;m.t=0.35;}
  }
  if(bb==='rbbb'||bb==='bifasc'){
    if(A('V1 V2')){m.c=[[-0.3,0.2,0.09],[0.1,-0.35,0.1],[0.6,L==='V1'?1:0.9,0.17]];m.st=-0.05;m.t=-0.3;}
    else if(A('I V4 V5 V6'))m.c=[[-0.27,m.q,0.09],[0,m.r,0.11],[0.7,-0.45,0.2]];
    else if(L==='V3')m.t=-0.15;
  }
  if(P.hyp==='lvh'){
    if(A('I aVL V5 V6')){m.r*=1.7;m.st=-0.1;m.t=-0.3;}
    else if(A('V1 V2 V3'))m.s*=1.8;
  }else if(P.hyp==='rvh'){
    if(L==='V1'){m.r=1.3;m.s=-0.2;m.st=-0.1;m.t=-0.35;}
    else if(L==='V2'){m.r=0.9;m.t=-0.25;}
    else if(A('V5 V6'))m.s=-0.8;
  }
  var o=P.ov&&P.ov[L];
  if(o)for(k in o)m[k]=o[k];
  return m;
}
function ecgNorm(o){
  var D=ecgDef(),r={},v;
  for(var k in D){
    v=(o&&o[k]!=null)?o[k]:D[k];
    if(v&&typeof v==='object')v=JSON.parse(JSON.stringify(v));
    r[k]=v;
  }
  ecgNum.forEach(function(k){r[k]=+r[k];if(!isFinite(r[k]))r[k]=D[k];});
  ecgSets.forEach(function(k){if(!Array.isArray(r[k]))r[k]=[];});
  if(!r.ov||typeof r.ov!=='object'||Array.isArray(r.ov))r.ov={};
  return r;
}

/* ---------- الإشارة: 12 اشتقاقاً × 12000 عينة (1000 Hz من -1 s إلى 11 s) ---------- */
function ecgSignal(P){
  var n=Math.round((11-ecgT0)*ecgFs),rnd=ecgRnd(P.seed*7919+13),bb=P.bbb;
  var Q=Math.max(P.qrs,bb==='lbbb'?130:(bb==='rbbb'||bb==='bifasc')?125:0,P.wpw>0?110:0)/1000;
  var rate=Math.max(25,P.rate),RR=60/rate,rh=P.rhythm,bl=P.block,rat=Math.max(2,Math.round(P.ratio));
  var A=[],V=[],t,c,pr,cond,bi,lastE,ex,tp,step;
  /* --- جدولة الدقّات: A = موجات P ، V = بطينية {t,ty} --- */
  if(rh==='asys'||rh==='vf'||rh==='torsades'){}
  else if(rh==='afib'){t=0.25;while(t<11){V.push({t:t,ty:'n'});t+=Math.max(0.3,RR*(0.5+rnd()));}}
  else if(rh==='flutter'){t=0.2;while(t<11){V.push({t:t,ty:'n'});t+=rat*0.2;}}
  else if(rh==='vt'){t=0.2;while(t<11){V.push({t:t,ty:'w'});t+=RR*(1+0.02*(rnd()-0.5));}}
  else if(rh==='svt'){t=0.2;while(t<11){V.push({t:t,ty:'n'});t+=RR;}}
  else if(rh==='junc'){t=0.2;while(t<11){V.push({t:t,ty:'n'});A.push({t:t+0.1+0.5*Q,inv:1,amp:0.8});t+=RR*(1+0.02*(rnd()-0.5));}}
  else if(bl==='complete'){
    t=0.1;while(t<11){A.push({t:t+0.05,inv:0,amp:1});t+=RR;}
    t=0.45;var vr0=60/Math.max(15,P.vrate);while(t<11){V.push({t:t,ty:'n'});t+=vr0;}
  }else{
    t=0.1;c=0;bi=0;lastE=false;
    if(rh==='sarrest')V.push({t:6.4,ty:'n'});
    while(t<11){
      step=RR*(rh==='sinarr'?1+0.18*Math.sin(6.283*t/4.5):1+(bl==='none'?0.02*(rnd()-0.5):0));
      if(rh==='sarrest'&&t>4&&t<6.9){t+=step;continue;}
      bi++;
      ex=P.ect==='bigem'?bi%2===0:P.ect==='trigem'?bi%3===0:((P.ect==='pvc'||P.ect==='pac')&&bi>2&&!lastE&&rnd()<P.ectp/100);
      lastE=ex;
      if(ex&&P.ect==='pac'){
        tp=t-0.3*RR;A.push({t:tp+0.05,inv:0,amp:0.6});V.push({t:tp+P.pr/1000+0.5*Q,ty:'n'});t=tp;
      }else if(ex){
        V.push({t:t-0.3*RR,ty:'pvc'});
      }else{
        A.push({t:t+0.05,inv:0,amp:1});cond=true;pr=P.pr/1000;
        if(bl==='mobitz1'){cond=c<rat-1;pr+=P.pinc/1000*c;}
        else if(bl==='mobitz2'){cond=c<rat-1;}
        if(cond)V.push({t:t+pr+0.5*Q,ty:'n'});
        c++;if(c>=rat)c=0;
      }
      t+=step;
    }
  }
  if(P.paced)V.forEach(function(b){b.sp=1;if(b.ty==='n')b.ty='w';});
  var vavg=rh==='flutter'?300/rat:bl==='complete'?P.vrate:(bl==='mobitz1'||bl==='mobitz2')?rate*(rat-1)/rat:rate;
  var QT=Math.min(0.7,Math.max(0.2,0.4*Math.sqrt(60/Math.max(30,vavg))+P.qtadd/1000));
  var FF=[0,0.87,0.87,-0.5,-0.5,1,0.45,0.3,0.2,0.1,0.05,0];
  var sig={};
  ecgLeads.forEach(function(L,li){
    var a=new Float32Array(n),m=ecgMorph(L,P),r2=ecgRnd(P.seed*31+li*977+5),i,tt,u,ph1,ph2,ph3,amp;
    var sp=P.stmm/10;
    var qs=P.q.indexOf(L)>-1,inUp=P.st.indexOf(L)>-1,inLo=P.sl.indexOf(L)>-1,inDn=P.sd.indexOf(L)>-1,inDp=P.dp.indexOf(L)>-1,inHr=P.hr.indexOf(L)>-1;
    var upS=inUp?sp:inLo?0.4*sp:inDn?-0.5*sp:inDp?-sp:0;
    if(P.ti.indexOf(L)>-1)m.t=-(Math.abs(m.t)+0.12);
    if(upS>0)m.t+=0.5*upS;
    if((inDn||inDp)&&!inHr)m.t-=0.1;
    if(inHr){m.r=m.r*2.2+0.2;m.s*=0.4;}
    var up=upS+m.st+P.stg/10,pol=(m.r>=-m.s)?1:-1;
    var dl=P.wpw/100*0.35*pol,jw=P.j/10*(L==='aVR'?-1:1);
    /* P */
    A.forEach(function(x){ecgAdd(a,x.t,m.p*(P.psc/100)*(x.inv?-1:1)*x.amp,0.024);});
    /* QRS + ST + T */
    V.forEach(function(b){
      var tR=b.t,ty=b.ty,tv=m.t,W,sg,Qw,cs,tj,te,tc;
      if(b.sp)ecgAdd(a,tR-0.045,0.7,0.0013);
      if(ty==='w'||ty==='pvc'){
        Qw=ty==='pvc'?Math.max(Q,0.14):Q;
        W=Math.max(0.04,Qw*0.36);
        sg=pol*(0.8+0.3*Math.min(1.5,Math.abs(pol>0?m.r:m.s)));
        ecgAdd(a,tR,sg,W);ecgAdd(a,tR-W*1.4,sg*0.3,W*0.6);
        ecgAdd(a,tR+0.5*Qw+0.15,-sg*0.4,0.065);
        return;
      }
      cs=qs?[[0,(li<6?-0.6:-0.95),0.14]]:(m.c||[[-0.27,m.q,0.09],[0,m.r,0.11],[0.28,m.s,0.1]]);
      cs.forEach(function(w){ecgAdd(a,tR+w[0]*Q,w[1],w[2]*Q);});
      if(dl){ecgAdd(a,tR-0.55*Q,dl,0.55*Q);tv=-pol*Math.abs(m.t)*0.8;}
      if(P.prd)ecgAdd(a,tR-Q-0.03,-P.prd/10*(L==='aVR'?-1:1),0.025);
      tj=tR+0.6*Q;te=tR-0.5*Q+QT;tc=tj+(te-tj)*0.58;
      ecgAdd(a,tc,tv*(P.tsc/100),(te-tj)*0.19*(P.tw/100));
      if(P.usc)ecgAdd(a,te+0.12,(P.usc/10)*(m.t<0?-1:1),0.045);
      if(jw)ecgAdd(a,tj+0.01,jw,0.016);
      ecgSt(a,tj,te,up,P.sts);
    });
    /* موجات مستمرة: رجفان / رفرفة / VF / Torsades */
    if(rh==='afib'){
      amp=(L==='V1')?0.08:(L==='II'||L==='III'||L==='aVF')?0.06:0.03;
      ph1=r2()*6.28;ph2=r2()*6.28;ph3=r2()*6.28;
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=amp*(0.5*Math.sin(6.283*5.9*tt+ph1)+0.3*Math.sin(6.283*7.7*tt+ph2)+0.2*Math.sin(6.283*9.1*tt+ph3));}
    }else if(rh==='flutter'){
      amp=0.2*FF[li];ph1=r2();
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;u=tt*5+ph1;u-=Math.floor(u);a[i]+=amp*(u<0.8?0.5-u/0.8:-0.5+(u-0.8)/0.2);}
    }else if(rh==='vf'){
      amp=0.25+0.1*((li*5)%4);ph1=r2()*6.28;ph2=r2()*6.28;ph3=r2()*6.28;
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=amp*(0.7+0.3*Math.sin(6.283*0.35*tt+ph3))*(Math.sin(6.283*4.3*tt+ph1)+0.6*Math.sin(6.283*6.7*tt+ph2));}
    }else if(rh==='torsades'){
      amp=0.5+0.3*Math.abs(Math.sin(li+1));ph1=li*0.6;
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=amp*(0.2+0.8*Math.abs(Math.sin(3.1416*tt/1.6)))*Math.sin(6.283*3.9*tt+ph1);}
    }
    /* ضجيج وتموج */
    var wn=0.012*P.noise,gn=0.006*P.noise,phw=r2()*6.28;
    if(wn>0)for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=wn*Math.sin(6.283*0.28*tt+phw)+gn*(r2()+r2()+r2()-1.5)*1.6;}
    sig[L]=a;
  });
  return sig;
}

/* ---------- الرسم على Canvas (ورقة 25 mm/s و 10 mm/mV) ---------- */
function ecgSeg(g,a,ta,tb,x,yb,S){
  var i0=Math.round((ta-ecgT0)*ecgFs),i1=Math.round((tb-ecgT0)*ecgFs);
  g.beginPath();
  for(var i=i0;i<=i1;i+=2){
    var v=Math.max(-19,Math.min(19,a[i]*10)),xx=x+(i-i0)/ecgFs*25*S,yy=yb-v*S;
    if(i===i0)g.moveTo(xx,yy);else g.lineTo(xx,yy);
  }
  g.stroke();
}
function ecgCal(g,yb,S){
  g.beginPath();g.moveTo(3*S,yb);g.lineTo(5*S,yb);g.lineTo(5*S,yb-10*S);g.lineTo(10*S,yb-10*S);g.lineTo(10*S,yb);g.lineTo(13*S,yb);g.stroke();
}
function ecgPaint(cv,P0){
  var P=ecgNorm(P0),S=8,X0=22,CW=62.5,HH=14,RH=38,W=X0+CW*4+4,H=HH+RH*4+4;
  cv.width=Math.round(W*S);cv.height=Math.round(H*S);
  var g=cv.getContext('2d'),sig=ecgSignal(P),x,y;
  g.fillStyle='#fffaf7';g.fillRect(0,0,cv.width,cv.height);
  /* الشبكة */
  g.lineWidth=1;g.strokeStyle='#f4cdc7';g.beginPath();
  for(x=0;x<=W;x++)if(x%5){g.moveTo(x*S+0.5,0);g.lineTo(x*S+0.5,H*S);}
  for(y=0;y<=H;y++)if(y%5){g.moveTo(0,y*S+0.5);g.lineTo(W*S,y*S+0.5);}
  g.stroke();
  g.lineWidth=1.6;g.strokeStyle='#e8a29b';g.beginPath();
  for(x=0;x<=W;x+=5){g.moveTo(x*S+0.5,0);g.lineTo(x*S+0.5,H*S);}
  for(y=0;y<=H;y+=5){g.moveTo(0,y*S+0.5);g.lineTo(W*S,y*S+0.5);}
  g.stroke();
  /* العنوان */
  g.fillStyle='#111';g.font='22px Inter, Arial, sans-serif';g.textBaseline='alphabetic';
  g.fillText('ECG 12 dérivations | 25 mm/s - 10 mm/mV | ID : '+P.id+' | Date : '+P.date,3*S,8*S);
  /* الاشتقاقات */
  function yb(r){return (HH+RH*r+RH/2+1)*S;}
  g.strokeStyle='#111';g.lineWidth=1.8;g.lineJoin='round';g.lineCap='round';
  g.font='bold 22px Inter, Arial, sans-serif';
  ecgGrid.forEach(function(row,r){
    row.forEach(function(L,c){
      var xx=(X0+c*CW)*S,yy=yb(r);
      ecgSeg(g,sig[L],2.5*c,2.5*(c+1),xx,yy,S);
      g.fillText(L,xx+2*S,yy-14*S);
      if(c>0){g.beginPath();g.moveTo(xx,yy-3*S);g.lineTo(xx,yy+3*S);g.stroke();}
    });
  });
  ecgSeg(g,sig.II,0,10,X0*S,yb(3),S);
  g.fillText('II',(X0+2)*S,yb(3)-14*S);
  ecgCal(g,yb(0),S);ecgCal(g,yb(3),S);
}

/* ---------- الواجهة ---------- */
function ecgRedraw(){
  if(ecgRaf)return;
  ecgRaf=requestAnimationFrame(function(){
    ecgRaf=0;
    try{ecgPaint($('ecgCv'),EP);}catch(e){}
    var ta=$('ecgTa');if(ta&&document.activeElement!==ta)ta.value=JSON.stringify(EP);
  });
}
function ecgApplyObj(o,keepId){
  var id=EP.id,dt=EP.date;
  EP=ecgNorm(o);
  if(keepId){EP.id=id;EP.date=dt;}
  ecgUi();
}
function ecgDownload(){
  $('ecgCv').toBlob(function(b){
    if(!b)return toast(tr(ecgL.fail));
    var u=URL.createObjectURL(b),a=document.createElement('a');
    a.href=u;a.download='ecg-'+String(EP.id||'ecg').replace(/[^\w-]+/g,'_')+'.png';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u);},4000);
  },'image/png');
}
function ecgUi(){
  var q=function(k){return tr(ecgL[k]);};
  $('ecgH').textContent=q('title');$('ecgSub').textContent=q('sub');$('ecgHint').textContent=q('hint');
  $('ecgV').onclick=function(){$('ecgV').classList.toggle('zoom');};
  /* الفئات */
  var cat=$('ecgCat');cat.innerHTML='';
  ['rh','cd','is','el','ot'].forEach(function(k){
    btn(cat,ecgCat===k?'on':'',esc(q('c_'+k)),function(){ecgCat=k;ecgUi();});
  });
  /* نماذج الفئة المختارة */
  var pre=$('ecgPre');pre.innerHTML='';
  Object.keys(ecgPresets).forEach(function(k){
    if(ecgPresets[k].c!==ecgCat)return;
    btn(pre,ecgCur===k?'on':'',esc(tr(XN(ecgPN[k]))),function(){ecgCur=k;ecgApplyObj(ecgPresets[k].p,true);});
  });
  /* مجموعات الإعدادات (details) */
  var ctl=$('ecgCtl');ctl.innerHTML='';
  function grp(key){
    var d=document.createElement('details');d.className='ecgd';d.open=!!ecgOpen[key];
    d.innerHTML='<summary>'+esc(q(key))+'</summary>';
    d.ontoggle=function(){ecgOpen[key]=d.open;};
    ctl.appendChild(d);
    var g=document.createElement('div');g.className='ecgg';d.appendChild(g);
    return g;
  }
  function selr(g,key){
    var d=el(g,'div','ecgr'),s=document.createElement('select');
    el(d,'label','','<span>'+esc(q(key))+'</span>');
    ecgOpt[key].forEach(function(o){
      var x=document.createElement('option');x.value=o[0];x.textContent=tr(X(o[1],o[2],o[3]));s.appendChild(x);
    });
    s.value=EP[key];
    s.onchange=function(){EP[key]=s.value;ecgCur='';ecgUi();};
    d.appendChild(s);
  }
  function slr(g,k){
    var f=ecgSl[k],d=el(g,'div','ecgr'),i=document.createElement('input');
    var lb=el(d,'label','','<span>'+esc(q(k))+'</span><b dir="ltr">'+EP[k]+'</b>');
    i.type='range';i.min=f[0];i.max=f[1];i.step=f[2];i.value=EP[k];
    i.oninput=function(){EP[k]=+i.value;lb.lastChild.textContent=i.value;ecgRedraw();};
    d.appendChild(i);
  }
  var g1=grp('g1');
  selr(g1,'rhythm');selr(g1,'block');selr(g1,'ect');
  ['rate','pr','pinc','ratio','vrate','ectp'].forEach(function(k){slr(g1,k);});
  var g2=grp('g2');
  selr(g2,'bbb');selr(g2,'hyp');selr(g2,'wire');
  var pd=el(g2,'div','ecgr');
  btn(pd,EP.paced?'on':'',esc(q('paced')),function(){EP.paced=EP.paced?0:1;ecgCur='';ecgUi();});
  ['qrs','axis','wpw'].forEach(function(k){slr(g2,k);});
  var g3=grp('g3');
  selr(g3,'sts');
  ['stmm','stg','prd','j','qtadd','tsc','tw','usc','psc'].forEach(function(k){slr(g3,k);});
  var g4=grp('g4');
  slr(g4,'noise');
  var bx=el(g4,'div','chips');bx.style.gridColumn='1/-1';
  ['id','date'].forEach(function(k){
    var i=document.createElement('input');i.type='text';i.maxLength=24;i.value=EP[k];i.placeholder=q(k);i.setAttribute('aria-label',q(k));
    i.oninput=function(){EP[k]=i.value;ecgRedraw();};bx.appendChild(i);
  });
  /* الاشتقاقات المتأثرة: مجموعة واحدة نشطة */
  var lg=$('ecgLeads');lg.innerHTML='';
  el(lg,'div','mut',esc(q('leads'))).style.marginTop='12px';
  var sc=el(lg,'div','chips');sc.style.marginTop='6px';
  ecgSets.forEach(function(k){
    btn(sc,ecgSet===k?'on':'',esc(q('s_'+k)),function(){ecgSet=k;ecgUi();});
  });
  var lb=el(lg,'div','ecgl');
  ecgLeads.forEach(function(L){
    var b=btn(lb,EP[ecgSet].indexOf(L)>-1?'on':'',L,function(){
      var a=EP[ecgSet],i=a.indexOf(L);
      if(i>-1)a.splice(i,1);else a.push(L);
      b.classList.toggle('on',i<0);ecgCur='';ecgRedraw();
    });
  });
  btn(lb,'',esc(q('clr')),function(){EP[ecgSet]=[];ecgUi();});
  /* الأزرار */
  var ac=$('ecgAct');ac.innerHTML='';
  btn(ac,'solid',esc(q('dl')),ecgDownload);
  btn(ac,'',esc(q('seed')),function(){EP.seed=(+EP.seed||1)+1;ecgRedraw();});
  btn(ac,'',esc(q('copy')),function(){
    var s=JSON.stringify(EP);
    try{navigator.clipboard.writeText(s).then(function(){toast(q('copied'));},function(){$('ecgTa').value=s;});}
    catch(e){$('ecgTa').value=s;}
  });
  $('ecgJs').textContent=q('json');$('ecgApply').textContent=q('apply');
  $('ecgApply').onclick=function(){
    try{var o=JSON.parse($('ecgTa').value);if(!o||typeof o!=='object')throw 0;ecgCur='';ecgApplyObj(o,false);}
    catch(e){toast(q('bad'));}
  };
  ecgRedraw();
}
function ecgLang(){
  var b=document.querySelector('[data-p=ecg]');
  if(b){b.innerHTML=ic('M3 12h4l2-6 4 12 2-6h6')+'<span>ECG</span>';b.title='ECG';b.setAttribute('aria-label','ECG');}
  ecgUi();
}
`;
