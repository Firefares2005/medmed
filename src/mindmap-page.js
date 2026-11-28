export const MINDMAP_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>Mind Map</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
:root{--bg:#f3ead7;--panel:#faf4e4;--line:#dfd2b4;--ink:#2b2418;--mut:#7d705a;--pri:#0b6fa8;--red:#d9483b}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;overflow:hidden;background:var(--bg);color:var(--ink);font-family:'Cairo','Segoe UI',Tahoma,sans-serif;font-size:14px}
#bar{position:fixed;top:0;left:0;right:0;height:57px;z-index:20;display:flex;gap:8px;align-items:center;padding:0 10px;background:#fbf5e5;border-bottom:1px solid var(--line);overflow-x:auto;white-space:nowrap;scrollbar-width:none}
#bar::-webkit-scrollbar{display:none}
.pill{display:flex;align-items:center;gap:6px;background:#eadfc3;border:1px solid var(--line);border-radius:999px;padding:0 14px;height:40px;color:var(--ink);font:inherit;font-weight:600;flex:none;cursor:pointer}
.pill.pri{background:var(--pri);color:#fff;border-color:var(--pri);box-shadow:0 4px 12px rgba(11,111,168,.35)}
.pill:disabled{opacity:.5}
.pill input,.pill select{background:transparent;border:0;outline:0;font:inherit;color:inherit;font-weight:700}
.pill input{width:130px}
.pill select{max-width:170px}
.grp{gap:2px;padding:0 6px;cursor:default}
.ib{background:transparent;border:0;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--ink);cursor:pointer}
.ib:disabled{opacity:.3}
.ib:active{background:rgba(0,0,0,.08)}
.sep{width:1px;height:22px;background:var(--line);margin:0 3px}
svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#vp{position:fixed;left:0;right:0;top:57px;bottom:0;overflow:hidden;touch-action:none;background-image:radial-gradient(circle,#cdbd98 1.3px,transparent 1.5px);background-size:30px 30px}
#world{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
#edges{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none}
.nd{position:absolute;left:0;top:0;min-width:120px;max-width:260px;padding:10px 20px;background:var(--panel);border:2px solid var(--c);border-radius:24px;text-align:center;font-weight:700;font-size:15px;line-height:1.5;cursor:grab;-webkit-user-select:none;user-select:none;box-shadow:0 2px 8px rgba(60,40,0,.12);overflow-wrap:anywhere}
.nd.col{border-top-width:7px}
.nd.sel{z-index:5;box-shadow:0 0 0 4px rgba(11,111,168,.3),0 6px 16px rgba(0,0,0,.18)}
.nd[contenteditable=true]{cursor:text;outline:none;-webkit-user-select:text;user-select:text;background:#fff}
#tb{position:fixed;z-index:30;display:none;gap:2px;background:#fbf5e5;border:1px solid var(--line);border-radius:999px;padding:4px 8px;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.tbn{display:flex;align-items:center;gap:4px;border:0;background:transparent;font:inherit;font-size:12.5px;font-weight:600;padding:6px 8px;border-radius:999px;color:var(--ink);cursor:pointer;white-space:nowrap}
.tbn svg.i{width:15px;height:15px}
.tbn.on{background:#d7ecf7;color:var(--pri)}
.tbn.del{color:var(--red)}
.dot{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #b8a982}
#st{position:fixed;bottom:10px;left:12px;z-index:15;font-size:11.5px;color:var(--mut);background:#fbf5e5;border:1px solid var(--line);border-radius:999px;padding:3px 10px}
#ts{position:fixed;bottom:56px;left:50%;transform:translateX(-50%);z-index:60;background:#2b2418;color:#fff;border-radius:999px;padding:9px 18px;font-weight:600;display:none;max-width:90%;text-align:center}
#md{position:fixed;inset:0;z-index:50;background:rgba(30,20,0,.4);display:none;align-items:flex-end;justify-content:center}
#md .sh{background:var(--panel);width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:18px;max-height:92%;overflow:auto}
#md h3{margin:0 0 6px;font-size:17px}
#md label{display:block;margin:12px 0 4px;font-weight:700;font-size:13px}
#md textarea,#md select{width:100%;border:1px solid var(--line);border-radius:12px;background:#fff;padding:9px 12px;font:inherit;resize:none}
.row{display:flex;gap:8px;margin-top:16px}
.row .pill{flex:1;justify-content:center}
.col1{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.col1 .pill{justify-content:center}
.mut{color:var(--mut);font-size:12.5px;margin:4px 0}
</style></head><body>
<div id="bar"></div>
<div id="vp"><div id="world"><svg id="edges"></svg><div id="nodes"></div></div></div>
<div id="tb"></div><div id="st"></div><div id="ts"></div>
<div id="md"><div class="sh" id="mdc"></div></div>
<script>
(function(){
var TG=window.Telegram&&window.Telegram.WebApp;
if(TG){try{TG.ready();TG.expand();if(TG.disableVerticalSwipes)TG.disableVerticalSwipes();if(TG.setHeaderColor)TG.setHeaderColor('#fbf5e5');}catch(e){}}
var INIT=TG?TG.initData:'';
var $=function(i){return document.getElementById(i);};
if(!INIT){document.body.innerHTML='<div style="padding:60px 20px;text-align:center;font-weight:700;font-size:16px">🧠 افتح المحرر من داخل البوت:<br>اكتب /mind في المحادثة الخاصة</div>';return;}

var COLORS=['#3b3326','#0f9d6e','#2b6f8a','#6a58a6','#c0662f','#b64a5c','#a8851f','#2a8a8a'];
var IC={
plus:'<path d="M5 12h14M12 5v14"/>',
undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
redo:'<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>',
zin:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
zout:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/>',
fit:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
lay:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4M17.5 10v4"/>',
trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
pen:'<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
ai:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
dl:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24">'+IC[n]+'</svg>';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

var S={maps:[],cur:0,sel:null,edge:null,link:false,hist:[],fut:[],v:{x:0,y:0,k:1},src:null};
var els={},editing=null,ptrs={},drag=null,pinch=null,lastTap={id:'',t:0},saveT=null;
function uid(){return Math.random().toString(36).slice(2,9);}
function M(){return S.maps[S.cur];}
function node(id){var a=M().nodes;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
function edgeById(id){var a=M().edges;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
function size(n){var e=els[n.id];return e?{w:e.offsetWidth,h:e.offsetHeight}:{w:150,h:46};}
function starter(){return {id:uid(),name:'خريطتي الأولى',nodes:[{id:uid(),x:0,y:0,t:'الموضوع الرئيسي',c:0}],edges:[]};}

$('bar').innerHTML=
'<label class="pill">'+ic('pen')+'<input id="nm" maxlength="60" placeholder="اسم الخريطة"></label>'+
'<label class="pill"><select id="ms"></select></label>'+
'<button class="pill" id="bnew">'+ic('plus')+' خريطة جديدة</button>'+
'<div class="pill grp"><button class="ib" id="bun">'+ic('undo')+'</button><button class="ib" id="bre">'+ic('redo')+'</button><span class="sep"></span><button class="ib" id="bzo">'+ic('zout')+'</button><b id="zl" style="min-width:44px;text-align:center">100%</b><button class="ib" id="bzi">'+ic('zin')+'</button><span class="sep"></span><button class="ib" id="bfit">'+ic('fit')+'</button><button class="ib" id="blay" title="ترتيب تلقائي">'+ic('lay')+'</button></div>'+
'<button class="pill" id="bai">'+ic('ai')+' ذكاء اصطناعي</button>'+
'<button class="pill" id="bex">'+ic('dl')+' تصدير</button>'+
'<button class="pill" id="bdm" style="color:#d9483b">'+ic('trash')+'</button>'+
'<button class="pill pri" id="badd">'+ic('plus')+' إضافة</button>';

// ---------- أدوات واجهة ----------
var tsT=null;
function toast(m){var t=$('ts');t.textContent=m;t.style.display='block';clearTimeout(tsT);tsT=setTimeout(function(){t.style.display='none';},2600);}
function stat(m){$('st').textContent=m;}
function errMsg(e){var c=e&&e.err;return {auth:'افتح المحرر من داخل البوت',quota:'انتهت حصتك اليوم من الذكاء الاصطناعي (/subscribe لإزالة الحدود)',nosrc:'لا يوجد مصدر: أرسل ملفاً للبوت ثم اكتب /mind رداً عليه، أو ألصق نصاً',empty:'لا يوجد في المصدر ما يخص هذه العقدة',ai:'فشل التوليد، أعد المحاولة',bad:'طلب غير صالح',send:'تعذر الإرسال إلى المحادثة'}[c]||'حدث خطأ، أعد المحاولة';}
function ask(msg,cb){if(TG&&TG.showConfirm){TG.showConfirm(msg,function(ok){if(ok)cb();});}else if(confirm(msg))cb();}
function modal(h){$('mdc').innerHTML=h;$('md').style.display='flex';}
function closeModal(){$('md').style.display='none';}
$('md').addEventListener('pointerdown',function(e){if(e.target===$('md'))closeModal();});

function api(act,data){
  var body=Object.assign({initData:INIT,act:act},data||{});
  return fetch('/api/mm',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
function save(){stat('…');clearTimeout(saveT);saveT=setTimeout(doSave,1200);}
function doSave(){clearTimeout(saveT);saveT=null;api('save',{maps:S.maps}).then(function(){stat('تم الحفظ ✓');}).catch(function(){stat('تعذّر الحفظ ⚠️');});}
document.addEventListener('visibilitychange',function(){if(document.hidden&&saveT)doSave();});

// ---------- السجل (تراجع/إعادة) ----------
function snap(){var m=M();return JSON.stringify({nodes:m.nodes,edges:m.edges});}
function pushH(){S.hist.push(snap());if(S.hist.length>80)S.hist.shift();S.fut=[];updBtns();}
function restore(s){var o=JSON.parse(s),m=M();m.nodes=o.nodes;m.edges=o.edges;S.sel=null;S.edge=null;renderAll();save();}
function undo(){commitEdit();if(!S.hist.length)return;S.fut.push(snap());restore(S.hist.pop());}
function redo(){commitEdit();if(!S.fut.length)return;S.hist.push(snap());restore(S.fut.pop());}
function updBtns(){$('bun').disabled=!S.hist.length;$('bre').disabled=!S.fut.length;}

// ---------- الرسم ----------
function place(el,n){el.style.transform='translate('+n.x+'px,'+n.y+'px) translate(-50%,-50%)';}
function renderNodes(){
  var m=M(),host=$('nodes'),keep={};
  m.nodes.forEach(function(n){
    keep[n.id]=1;var el=els[n.id];
    if(!el){el=document.createElement('div');el.className='nd';el.dataset.id=n.id;el.setAttribute('dir','auto');host.appendChild(el);els[n.id]=el;}
    if(el.dataset.editing!=='1')el.textContent=n.t;
    el.style.setProperty('--c',COLORS[n.c||0]);
    el.classList.toggle('col',(n.c||0)>0);
    el.classList.toggle('sel',S.sel===n.id);
    place(el,n);
  });
  Object.keys(els).forEach(function(id){if(!keep[id]){els[id].remove();delete els[id];}});
}
function geom(a,b){
  var sa=size(a),sb=size(b),dx=b.x-a.x,dy=b.y-a.y,x1,y1,x2,y2,k;
  if(Math.abs(dx)>(sa.w+sb.w)/2+16){
    var s=dx<0?-1:1;x1=a.x+s*sa.w/2;y1=a.y;x2=b.x-s*sb.w/2;y2=b.y;k=Math.max(40,Math.abs(x2-x1)/2);
    return {x1:x1,y1:y1,x2:x2,y2:y2,c1x:x1+s*k,c1y:y1,c2x:x2-s*k,c2y:y2};
  }
  var t=dy<0?-1:1;x1=a.x;y1=a.y+t*sa.h/2;x2=b.x;y2=b.y-t*sb.h/2;k=Math.max(30,Math.abs(y2-y1)/2);
  return {x1:x1,y1:y1,x2:x2,y2:y2,c1x:x1,c1y:y1+t*k,c2x:x2,c2y:y2-t*k};
}
function edgePath(a,b){var g=geom(a,b);return 'M'+g.x1+' '+g.y1+' C'+g.c1x+' '+g.c1y+' '+g.c2x+' '+g.c2y+' '+g.x2+' '+g.y2;}
function renderEdges(){
  var m=M(),by={};m.nodes.forEach(function(n){by[n.id]=n;});
  var h='<defs>'+COLORS.map(function(c,i){return '<marker id="ar'+i+'" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L10,5L0,10z" fill="'+c+'"/></marker>';}).join('')+'</defs>';
  m.edges.forEach(function(e){
    var a=by[e.a],b=by[e.b];if(!a||!b)return;
    var p=edgePath(a,b),c=a.c||0,on=S.edge===e.id;
    h+='<path d="'+p+'" fill="none" stroke="'+(on?'#0b6fa8':COLORS[c])+'" stroke-width="'+(on?4:2.5)+'" marker-end="url(#ar'+c+')"/>';
    h+='<path data-e="'+e.id+'" class="hit" d="'+p+'" fill="none" stroke="transparent" stroke-width="20" style="pointer-events:stroke;cursor:pointer"/>';
  });
  $('edges').innerHTML=h;
}
function buildSel(){$('ms').innerHTML=S.maps.map(function(m,i){return '<option value="'+i+'">'+esc(m.name)+' ('+m.nodes.length+' عقد)</option>';}).join('');$('ms').value=S.cur;}
function updSel(){var o=$('ms').options[S.cur];if(o)o.text=M().name+' ('+M().nodes.length+' عقد)';}
function renderAll(){renderNodes();renderEdges();updSel();updBtns();updTb();}
function applyView(){
  var v=S.v;$('world').style.transform='translate('+v.x+'px,'+v.y+'px) scale('+v.k+')';
  var vp=$('vp');vp.style.backgroundSize=(30*v.k)+'px '+(30*v.k)+'px';vp.style.backgroundPosition=v.x+'px '+v.y+'px';
  $('zl').textContent=Math.round(v.k*100)+'%';floatTb();
}
function zoomAt(sx,sy,nk){nk=Math.max(.2,Math.min(2.5,nk));var v=S.v;v.x=sx-(sx-v.x)*nk/v.k;v.y=sy-(sy-v.y)*nk/v.k;v.k=nk;applyView();}
function bounds(m){var x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;m.nodes.forEach(function(n){var s=size(n);x1=Math.min(x1,n.x-s.w/2);y1=Math.min(y1,n.y-s.h/2);x2=Math.max(x2,n.x+s.w/2);y2=Math.max(y2,n.y+s.h/2);});return {x1:x1,y1:y1,x2:x2,y2:y2};}
function fit(){
  var m=M(),vp=$('vp'),W=vp.clientWidth,H=vp.clientHeight;
  if(!m.nodes.length){S.v={x:W/2,y:H/2,k:1};applyView();return;}
  var b=bounds(m),bw=Math.max(b.x2-b.x1,1),bh=Math.max(b.y2-b.y1,1);
  var k=Math.max(.2,Math.min((W-60)/bw,(H-100)/bh,1.1));
  S.v.k=k;S.v.x=W/2-(b.x1+bw/2)*k;S.v.y=H/2-(b.y1+bh/2)*k;applyView();
}

// ---------- الشريط العائم ----------
function tbHtml(){
  if(S.edge)return '<button class="tbn del" data-a="edel">'+ic('trash')+' حذف الرابط</button>';
  var n=S.sel&&node(S.sel);if(!n)return '';
  return '<button class="tbn" data-a="branch">'+ic('plus')+' تفرع</button>'+
  '<button class="tbn'+(S.link?' on':'')+'" data-a="link">'+ic('link')+' وصل</button>'+
  '<button class="tbn" data-a="copy">'+ic('copy')+'</button>'+
  '<button class="tbn" data-a="color"><i class="dot" style="background:'+COLORS[n.c||0]+'"></i></button>'+
  '<button class="tbn" data-a="edit">'+ic('pen')+'</button>'+
  '<button class="tbn" data-a="ai">'+ic('ai')+'</button>'+
  '<button class="tbn del" data-a="del">'+ic('trash')+' حذف</button>';
}
function updTb(){var tb=$('tb'),h=tbHtml();tb.innerHTML=h;tb.style.display=(h&&!editing)?'flex':'none';floatTb();}
function floatTb(){
  var tb=$('tb');if(tb.style.display==='none')return;
  var vr=$('vp').getBoundingClientRect(),x,top;
  if(S.edge){
    var e=edgeById(S.edge),a=e&&node(e.a),b=e&&node(e.b);
    if(!a||!b){tb.style.display='none';return;}
    x=vr.left+S.v.x+(a.x+b.x)/2*S.v.k;top=vr.top+S.v.y+(a.y+b.y)/2*S.v.k-tb.offsetHeight-12;
  }else{
    var el=els[S.sel];if(!el){tb.style.display='none';return;}
    var r=el.getBoundingClientRect();x=r.left+r.width/2;top=r.top-tb.offsetHeight-10;
    if(top<vr.top+6)top=r.bottom+10;
  }
  var w=tb.offsetWidth;
  tb.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+'px';
  tb.style.top=Math.max(vr.top+4,Math.min(innerHeight-tb.offsetHeight-6,top))+'px';
}

// ---------- العمليات ----------
function select(id){S.sel=id;S.edge=null;renderNodes();updTb();}
function selectEdge(id){S.edge=id;S.sel=null;S.link=false;renderNodes();renderEdges();updTb();}
function clearSel(){S.sel=null;S.edge=null;S.link=false;renderNodes();renderEdges();updTb();}
function dirOf(pid){var m=M(),p=node(pid);for(var i=0;i<m.edges.length;i++)if(m.edges[i].b===pid){var q=node(m.edges[i].a);if(q)return q.x>p.x?-1:1;break;}return -1;}
function free(x,y,m){var g=0;while(g++<40&&m.nodes.some(function(o){return Math.abs(o.x-x)<200&&Math.abs(o.y-y)<56;}))y+=62;return y;}
function addChild(pid){
  var m=M(),p=node(pid),dir=dirOf(pid),sibs=m.edges.filter(function(e){return e.a===pid;}).length;
  var x=p.x+dir*(size(p).w/2+170),y=free(x,p.y+(sibs%2?1:-1)*Math.ceil(sibs/2)*66,m);
  pushH();var n={id:uid(),x:Math.round(x),y:Math.round(y),t:'عقدة جديدة',c:p.c||0};
  m.nodes.push(n);m.edges.push({id:uid(),a:pid,b:n.id});
  S.sel=n.id;S.edge=null;S.link=false;renderAll();save();startEdit(n.id);
}
function addMany(pid,items){
  var m=M(),p=node(pid),dir=dirOf(pid),x=p.x+dir*(size(p).w/2+190),base=p.y-(items.length-1)*33;
  pushH();
  items.forEach(function(t,i){var n={id:uid(),x:Math.round(x),y:Math.round(free(x,base+i*66,m)),t:t,c:p.c||0};m.nodes.push(n);m.edges.push({id:uid(),a:pid,b:n.id});});
  renderAll();save();toast('✅ أُضيفت '+items.length+' عقد');
}
function addFree(){
  commitEdit();var vr=$('vp').getBoundingClientRect(),m=M();
  var cx=(vr.width/2-S.v.x)/S.v.k+(Math.random()-.5)*80,cy=(vr.height/2-S.v.y)/S.v.k+(Math.random()-.5)*80;
  pushH();var n={id:uid(),x:Math.round(cx),y:Math.round(cy),t:'عقدة جديدة',c:0};m.nodes.push(n);
  S.sel=n.id;S.edge=null;renderAll();save();startEdit(n.id);
}
function addEdge(a,b){var m=M();if(a===b||m.edges.some(function(e){return e.a===a&&e.b===b;})){toast('الرابط موجود');return;}pushH();m.edges.push({id:uid(),a:a,b:b});renderEdges();save();}
function delNode(id){pushH();var m=M();m.nodes=m.nodes.filter(function(n){return n.id!==id;});m.edges=m.edges.filter(function(e){return e.a!==id&&e.b!==id;});S.sel=null;S.link=false;renderAll();save();}
function delEdge(id){pushH();var m=M();m.edges=m.edges.filter(function(e){return e.id!==id;});S.edge=null;renderAll();save();}
function copyNode(id){var n=node(id);pushH();var c={id:uid(),x:n.x+30,y:n.y+30,t:n.t,c:n.c||0};M().nodes.push(c);S.sel=c.id;renderAll();save();}
function pathOf(id){var m=M(),out=[],cur=id,g=0;while(g++<5){var e=null;for(var i=0;i<m.edges.length;i++)if(m.edges[i].b===cur){e=m.edges[i];break;}if(!e)break;var q=node(e.a);if(!q)break;out.unshift(q.t);cur=q.id;}return out;}

$('tb').addEventListener('click',function(e){
  var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,id=S.sel;
  if(a==='edel')return delEdge(S.edge);
  if(!id)return;
  if(a==='branch')addChild(id);
  else if(a==='link'){S.link=!S.link;updTb();if(S.link)toast('اضغط على العقدة المراد وصلها');}
  else if(a==='copy')copyNode(id);
  else if(a==='color'){var n=node(id);pushH();n.c=((n.c||0)+1)%COLORS.length;renderAll();save();}
  else if(a==='edit')startEdit(id);
  else if(a==='ai')openAI('expand',id);
  else if(a==='del')delNode(id);
});

// ---------- التحرير النصي ----------
function startEdit(id){
  var el=els[id];if(!el)return;editing=id;el.dataset.editing='1';el.contentEditable='true';el.focus();
  var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);updTb();
}
function commitEdit(){
  if(!editing)return;var id=editing,el=els[id];editing=null;if(!el)return;
  el.contentEditable='false';delete el.dataset.editing;
  var n=node(id),t=(el.innerText||'').replace(/\s+/g,' ').trim()||'عقدة';
  if(n&&n.t!==t){pushH();n.t=t;save();}
  el.textContent=n?n.t:'';renderEdges();updTb();
}
$('vp').addEventListener('focusout',function(e){if(editing&&e.target===els[editing])commitEdit();});
$('vp').addEventListener('input',function(){if(editing)renderEdges();});
document.addEventListener('keydown',function(e){
  if(editing){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();commitEdit();}else if(e.key==='Escape')commitEdit();return;}
  if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  var ctrl=e.ctrlKey||e.metaKey;
  if(ctrl&&e.key==='z'){e.preventDefault();if(e.shiftKey)redo();else undo();}
  else if(ctrl&&e.key==='y'){e.preventDefault();redo();}
  else if(e.key==='Delete'||e.key==='Backspace'){if(S.sel)delNode(S.sel);else if(S.edge)delEdge(S.edge);}
  else if(e.key==='Tab'&&S.sel){e.preventDefault();addChild(S.sel);}
  else if(e.key==='Enter'&&S.sel)startEdit(S.sel);
});

// ---------- اللمس والتحريك ----------
var vp=$('vp');
function tapNode(id){
  var now=Date.now();
  if(S.link&&S.sel&&S.sel!==id){addEdge(S.sel,id);S.link=false;updTb();return;}
  if(lastTap.id===id&&now-lastTap.t<350){lastTap.t=0;select(id);startEdit(id);return;}
  lastTap={id:id,t:now};select(id);
}
function startPinch(){var k=Object.keys(ptrs),a=ptrs[k[0]],b=ptrs[k[1]],r=vp.getBoundingClientRect();pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:S.v.k,vx:S.v.x,vy:S.v.y,cx:(a.x+b.x)/2-r.left,cy:(a.y+b.y)/2-r.top};}
vp.addEventListener('pointerdown',function(e){
  var nd=e.target.closest('.nd');
  if(nd&&nd.dataset.editing==='1')return;
  if(editing)commitEdit();
  vp.setPointerCapture(e.pointerId);
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(ptrs).length===2){drag=null;startPinch();return;}
  var hit=e.target.closest('.hit');
  if(nd){var n=node(nd.dataset.id);drag={t:'node',id:n.id,sx:e.clientX,sy:e.clientY,nx:n.x,ny:n.y,moved:false};}
  else if(hit)drag={t:'edge',id:hit.dataset.e,sx:e.clientX,sy:e.clientY,moved:false};
  else drag={t:'pan',sx:e.clientX,sy:e.clientY,vx:S.v.x,vy:S.v.y,moved:false};
});
vp.addEventListener('pointermove',function(e){
  if(ptrs[e.pointerId]){ptrs[e.pointerId].x=e.clientX;ptrs[e.pointerId].y=e.clientY;}
  if(pinch&&Object.keys(ptrs).length>=2){
    var k=Object.keys(ptrs),a=ptrs[k[0]],b=ptrs[k[1]],r=vp.getBoundingClientRect();
    var nk=Math.max(.2,Math.min(2.5,pinch.k*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d)),cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;
    S.v.k=nk;S.v.x=cx-(pinch.cx-pinch.vx)*nk/pinch.k;S.v.y=cy-(pinch.cy-pinch.vy)*nk/pinch.k;applyView();return;
  }
  if(!drag)return;
  var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<6)return;
  if(!drag.moved){drag.moved=true;if(drag.t==='node')pushH();}
  if(drag.t==='pan'){S.v.x=drag.vx+dx;S.v.y=drag.vy+dy;applyView();}
  else if(drag.t==='node'){var n=node(drag.id);n.x=Math.round(drag.nx+dx/S.v.k);n.y=Math.round(drag.ny+dy/S.v.k);place(els[n.id],n);renderEdges();floatTb();}
});
function up(e){
  delete ptrs[e.pointerId];if(pinch&&Object.keys(ptrs).length<2)pinch=null;
  if(!drag)return;var d=drag;drag=null;
  if(d.t==='node'){if(d.moved)save();else tapNode(d.id);}
  else if(d.t==='edge'){if(!d.moved)selectEdge(d.id);}
  else if(!d.moved)clearSel();
}
vp.addEventListener('pointerup',up);
vp.addEventListener('pointercancel',up);
vp.addEventListener('contextmenu',function(e){e.preventDefault();});
vp.addEventListener('wheel',function(e){e.preventDefault();var r=vp.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,S.v.k*(e.deltaY<0?1.1:.9));},{passive:false});
window.addEventListener('resize',floatTb);

// ---------- ترتيب تلقائي ----------
function layout(){
  var m=M();renderNodes();
  var by={},kids={},hasIn={},seen={},cur=0;
  m.nodes.forEach(function(n){by[n.id]=n;kids[n.id]=[];});
  m.edges.forEach(function(e){if(by[e.a]&&by[e.b]&&e.a!==e.b){kids[e.a].push(e.b);hasIn[e.b]=1;}});
  function go(id,d){
    seen[id]=1;var n=by[id],s=size(n),ys=[];
    kids[id].forEach(function(c){if(!seen[c])ys.push(go(c,d+1));});
    n.x=-d*320;
    if(ys.length)n.y=(ys[0]+ys[ys.length-1])/2;else{n.y=cur+s.h/2;cur+=s.h+24;}
    return n.y;
  }
  m.nodes.filter(function(n){return !hasIn[n.id];}).forEach(function(n){if(!seen[n.id])go(n.id,0);});
  m.nodes.forEach(function(n){if(!seen[n.id])go(n.id,0);});
}

// ---------- الخرائط ----------
function switchMap(i){
  commitEdit();S.cur=i;S.sel=null;S.edge=null;S.link=false;S.hist=[];S.fut=[];els={};$('nodes').innerHTML='';
  $('ms').value=i;$('nm').value=M().name;renderAll();fit();
}
$('ms').onchange=function(){switchMap(+this.value);};
$('nm').oninput=function(){M().name=this.value||'خريطة';updSel();save();};
$('bnew').onclick=function(){if(S.maps.length>=30)return toast('الحد الأقصى 30 خريطة');var m=starter();m.name='خريطة جديدة';S.maps.push(m);buildSel();switchMap(S.maps.length-1);save();};
$('bdm').onclick=function(){ask('حذف الخريطة «'+M().name+'» نهائياً؟',function(){S.maps.splice(S.cur,1);if(!S.maps.length)S.maps.push(starter());buildSel();switchMap(Math.min(S.cur,S.maps.length-1));save();});};
$('bun').onclick=undo;$('bre').onclick=redo;
$('bzi').onclick=function(){zoomAt(vp.clientWidth/2,vp.clientHeight/2,S.v.k*1.2);};
$('bzo').onclick=function(){zoomAt(vp.clientWidth/2,vp.clientHeight/2,S.v.k/1.2);};
$('bfit').onclick=fit;
$('blay').onclick=function(){commitEdit();pushH();layout();renderAll();fit();save();};
$('badd').onclick=addFree;
$('bai').onclick=function(){openAI('gen');};
$('bex').onclick=openExport;

// ---------- الذكاء الاصطناعي ----------
function fromTree(t){
  if(S.maps.length>=30)return toast('الحد الأقصى 30 خريطة');
  var m={id:uid(),name:t.t,nodes:[],edges:[]},root={id:uid(),x:0,y:0,t:t.t,c:0};
  m.nodes.push(root);
  function walk(x,pid,col){var n={id:uid(),x:0,y:0,t:x.t,c:col};m.nodes.push(n);m.edges.push({id:uid(),a:pid,b:n.id});(x.children||[]).forEach(function(k){walk(k,n.id,col);});}
  (t.children||[]).forEach(function(c,i){walk(c,root.id,1+(i%7));});
  S.maps.push(m);buildSel();switchMap(S.maps.length-1);layout();renderAll();fit();save();
}
function openAI(mode,nid){
  commitEdit();var n=mode==='expand'?node(nid):null;
  var src=S.src?('📎 المصدر: '+esc(S.src.name)+' ('+S.src.len+' حرف)'):'⚠️ لا يوجد ملف. أرسل ملفاً للبوت ثم اكتب /mind رداً عليه، أو ألصق نصاً أدناه';
  modal('<h3>'+(mode==='expand'?'✨ تفريع بالذكاء: «'+esc(n.t)+'»':'✨ توليد خريطة من ملف')+'</h3><p class="mut">'+src+'</p>'+
    '<label>'+(mode==='expand'?'ماذا تريد في التفريعات؟ (اختياري)':'على ماذا يركز؟ (اختياري)')+'</label>'+
    '<textarea id="af" rows="2" placeholder="'+(mode==='expand'?'مثال: الأسباب فقط':'مثال: ركز على العلاج والمضاعفات فقط')+'"></textarea>'+
    '<label>أو ألصق نصاً بدل الملف</label><textarea id="at" rows="3"></textarea>'+
    '<label>اللغة</label><select id="al"><option value="auto">لغة الدرس</option><option value="ar">العربية</option><option value="fr">Français</option></select>'+
    '<div class="row"><button class="pill pri" id="ago">'+(mode==='expand'?'تفريع':'توليد')+'</button><button class="pill" id="acx">إلغاء</button></div>');
  $('acx').onclick=closeModal;
  $('ago').onclick=function(){
    var b=this,label=b.textContent;b.disabled=true;b.textContent='⏳ جاري العمل…';
    var d={focus:$('af').value.trim(),text:$('at').value.trim(),lang:$('al').value};
    function fail(e){b.disabled=false;b.textContent=label;toast(errMsg(e));}
    if(mode==='gen')api('gen',d).then(function(r){closeModal();fromTree(r.tree);toast('✅ تم إنشاء الخريطة');}).catch(fail);
    else{d.node=n.t;d.path=pathOf(nid);api('expand',d).then(function(r){closeModal();addMany(nid,r.items);}).catch(fail);}
  };
}

// ---------- التصدير ----------
function rr(g,x,y,w,h,r){r=Math.min(r,h/2,w/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function wrap(g,t,w){var ws=t.split(' '),ls=[],cur='';ws.forEach(function(x){var tt=cur?cur+' '+x:x;if(g.measureText(tt).width>w&&cur){ls.push(cur);cur=x;}else cur=tt;});if(cur)ls.push(cur);return ls;}
function drawPng(m){
  if(!m.nodes.length)return '';
  var b=bounds(m),P=60,W=b.x2-b.x1+2*P,H=b.y2-b.y1+2*P,sc=Math.min(2,4096/Math.max(W,H));
  var cv=document.createElement('canvas');cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);
  var g=cv.getContext('2d');g.scale(sc,sc);g.fillStyle='#f3ead7';g.fillRect(0,0,W,H);g.translate(P-b.x1,P-b.y1);
  var by={};m.nodes.forEach(function(n){by[n.id]=n;});
  m.edges.forEach(function(e){
    var a=by[e.a],c=by[e.b];if(!a||!c)return;var q=geom(a,c),col=COLORS[a.c||0];
    g.beginPath();g.moveTo(q.x1,q.y1);g.bezierCurveTo(q.c1x,q.c1y,q.c2x,q.c2y,q.x2,q.y2);g.strokeStyle=col;g.lineWidth=2.5;g.stroke();
    var an=Math.atan2(q.y2-q.c2y,q.x2-q.c2x);g.beginPath();g.moveTo(q.x2,q.y2);
    g.lineTo(q.x2-12*Math.cos(an-.4),q.y2-12*Math.sin(an-.4));g.lineTo(q.x2-12*Math.cos(an+.4),q.y2-12*Math.sin(an+.4));g.closePath();g.fillStyle=col;g.fill();
  });
  m.nodes.forEach(function(n){
    var s=size(n),x=n.x-s.w/2,y=n.y-s.h/2,col=COLORS[n.c||0];
    rr(g,x,y,s.w,s.h,24);g.fillStyle='#faf4e4';g.fill();
    if(n.c>0){g.save();rr(g,x,y,s.w,s.h,24);g.clip();g.fillStyle=col;g.fillRect(x,y,s.w,7);g.restore();}
    rr(g,x,y,s.w,s.h,24);g.lineWidth=2;g.strokeStyle=col;g.stroke();
    g.font='700 15px Cairo,sans-serif';g.fillStyle='#2b2418';g.textAlign='center';g.textBaseline='middle';
    g.direction=/[\u0600-\u06ff]/.test(n.t)?'rtl':'ltr';
    var ls=wrap(g,n.t,s.w-40),lh=23,y0=n.y-(ls.length-1)*lh/2+(n.c>0?3:0);
    ls.forEach(function(l,i){g.fillText(l,n.x,y0+i*lh);});
  });
  return cv.toDataURL('image/png');
}
function exportMap(fmt){
  commitEdit();var m=M(),body={fmt:fmt,name:m.name};
  if(fmt==='json')body.map=m;else body.png=drawPng(m);
  closeModal();toast('⏳ جاري الإرسال إلى المحادثة…');
  api('export',body).then(function(){toast('✅ وصلك الملف في محادثة البوت');}).catch(function(e){toast(errMsg(e));});
}
function openExport(){
  modal('<h3>📤 تصدير «'+esc(M().name)+'»</h3><p class="mut">يُرسل الملف إلى محادثتك مع البوت</p>'+
   '<div class="col1"><button class="pill" id="ep">🖼 صورة PNG</button><button class="pill" id="ef">📄 ملف PDF</button><button class="pill" id="ej">💾 نسخة JSON</button><button class="pill" id="ec">إلغاء</button></div>');
  $('ep').onclick=function(){exportMap('png');};$('ef').onclick=function(){exportMap('pdf');};$('ej').onclick=function(){exportMap('json');};$('ec').onclick=closeModal;
}

// ---------- البداية ----------
api('load').then(function(r){
  S.maps=(r.maps&&r.maps.length)?r.maps:[starter()];S.src=r.src||null;
  buildSel();switchMap(0);
  if(!r.maps||!r.maps.length){save();toast('اضغط مرتين على أي عقدة لتعديلها');}
}).catch(function(e){toast(errMsg(e));});
})();
</script></body></html>`;