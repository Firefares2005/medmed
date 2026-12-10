/* plugins-page.js : تبويب «الإضافات» (متصفح plugins) */
export const PLG_CSS = String.raw`
#p-plug{overflow:hidden}
#plgList{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#plgView{height:100%;display:flex;flex-direction:column}
#plgView .plgbar{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line);flex:none}
#plgView .plgbar b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#plgView .plgbody{flex:1;min-height:0;position:relative;overflow:hidden}
.plgc svg.pi{width:28px;height:28px;flex:none}
.plgc .tag{display:inline-block;margin-top:6px;font-size:11px}
`;

export const PLG_HTML = String.raw`
<div class="wrap">
  <div class="hd"><h1 id="plgH"></h1></div>
  <div class="mut sub" id="plgSub"></div>
  <div class="tools"><div class="sbox" id="plgSb"></div></div>
  <div class="grid" id="plgGrid"></div>
</div>
`;

export const PLG_JS = String.raw`
/* ========== متصفح الإضافات ========== */
/* لإضافة plugin جديد: أضف عنصراً هنا + div بالمعرّف body داخل #plgView في site-page.js */
var PLUGINS=[
  {id:'ecg',body:'p-ecg',
   icon:'M3 12h4l2-6 4 12 2-6h6',
   name:{ar:'مولّد ECG',fr:'Générateur d’ECG',en:'ECG generator'},
   desc:{ar:'ورقة ECG بـ 12 اشتقاقاً لأكثر من 50 حالة قابلة للتعديل',fr:'ECG 12 dérivations, +50 cas modifiables',en:'12-lead ECG sheet, 50+ editable cases'},
   tag:{ar:'قلب',fr:'Cardio',en:'Cardio'},
   open:function(){ecgRedraw();}}
];
var PLGL={
  title:{ar:'الإضافات',fr:'Plugins',en:'Plugins'},
  sub:{ar:'تصفّح الأدوات الإضافية وافتح ما تحتاجه.',fr:'Parcourez les outils et ouvrez celui qu’il vous faut.',en:'Browse extra tools and open what you need.'},
  back:{ar:'رجوع',fr:'Retour',en:'Back'},
  search:{ar:'ابحث في الإضافات…',fr:'Rechercher un plugin…',en:'Search plugins…'},
  none:{ar:'لا توجد نتائج',fr:'Aucun résultat',en:'No results'}
};
var plgQ='',plgCur='';
function plgT(k){return tr(PLGL[k]);}
function plgDraw(){
  var g=$('plgGrid');if(!g)return;
  g.innerHTML='';
  var q=norm(plgQ),n=0;
  PLUGINS.forEach(function(p,k){
    var nm=tr(p.name),ds=tr(p.desc);
    if(q&&norm(nm+' '+ds+' '+tr(p.tag)).indexOf(q)<0)return;
    n++;
    var b=btn(g,'card plgc','<div><b dir="auto">'+esc(nm)+'</b><span class="mut" dir="auto">'+esc(ds)+'</span><span class="badge tag">'+esc(tr(p.tag))+'</span></div>'+ic(p.icon).replace('<svg','<svg class="pi"'),function(){hap('tap');plgOpen(p.id);});
    b.style.setProperty('--i',Math.min(k,14));
  });
  if(!n)el(g,'p','mut none',esc(plgT('none')));
}
function plgOpen(id){
  var p=PLUGINS.filter(function(x){return x.id===id;})[0];if(!p)return;
  plgCur=id;
  $('plgList').hidden=true;$('plgView').hidden=false;
  all('#plgView .plgbody',function(b){b.hidden=b.id!==p.body;});
  $('plgName').textContent=tr(p.name);
  if(p.open)p.open();
}
function plgClose(){
  plgCur='';
  $('plgView').hidden=true;$('plgList').hidden=false;
}
function plgShow(){
  var p=PLUGINS.filter(function(x){return x.id===plgCur;})[0];
  if(p&&p.open)p.open();
}
function plgLang(){
  var b=document.querySelector('[data-p=plug]');
  if(b){
    b.innerHTML=ic('M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z')+'<span>'+esc(plgT('title'))+'</span>';
    b.title=plgT('title');b.setAttribute('aria-label',plgT('title'));
  }
  $('plgH').textContent=plgT('title');$('plgSub').textContent=plgT('sub');
  var sb=$('plgSb');
  sb.innerHTML=ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" autocomplete="off"><button class="x" type="button"></button>';
  var i=sb.querySelector('input'),x=sb.querySelector('.x');
  i.placeholder=plgT('search');i.setAttribute('aria-label',plgT('search'));i.value=plgQ;
  x.innerHTML=ic('M6 6l12 12M18 6L6 18');x.hidden=!plgQ;
  i.oninput=function(){plgQ=i.value;x.hidden=!plgQ;plgDraw();};
  x.onclick=function(){plgQ='';i.value='';x.hidden=true;plgDraw();i.focus();};
  var bk=$('plgBack');bk.innerHTML=(rtl()?ic('M9 6l6 6-6 6'):ic('M15 6l-6 6 6 6'))+'<span>'+esc(plgT('back'))+'</span>';
  bk.onclick=plgClose;
  var p=PLUGINS.filter(function(z){return z.id===plgCur;})[0];
  if(p)$('plgName').textContent=tr(p.name);
  plgDraw();
}
`;
