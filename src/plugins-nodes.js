/* plugins-nodes.js : محرر العُقد (Nodes) داخل الاستوديو
 * يصدّر NODES_CSS و NODES_JS. لا تستعمل علامة الاقتباس المائلة ولا ${ داخلهما. */

export const NODES_CSS = String.raw`
.ndv{position:absolute;inset:0;overflow:hidden;direction:ltr;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;background-color:var(--soft);background-image:radial-gradient(var(--line) 1.2px,transparent 1.2px);background-size:20px 20px}
.ndw{position:absolute;left:0;top:0;transform-origin:0 0}
.ndsv{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none}
.ndsv path{fill:none;stroke:var(--mut);stroke-width:2.4;stroke-linecap:round}
.ndsv path.hit{stroke:transparent;stroke-width:16;pointer-events:stroke;cursor:pointer}
.ndsv path.hit:hover{stroke:rgba(220,38,38,.28)}
.ndsv path.tmp{stroke-dasharray:6 5}
.ndn{position:absolute;width:210px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 24px -14px rgba(0,0,0,.5);font-size:12px;cursor:default;direction:ltr;user-select:text}
.ndn.sel{border-color:var(--ink);box-shadow:0 0 0 2px var(--ink),0 10px 24px -14px rgba(0,0,0,.5)}
.ndh{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:11px 11px 0 0;background:var(--nc);color:#fff;font-weight:700;cursor:move}
.ndh button{padding:0 7px;height:20px;border:0;background:rgba(255,255,255,.22);color:#fff;font-size:11px}
.ndr{display:flex;align-items:center;gap:6px;padding:4px 14px;position:relative;min-height:24px}
.ndr.o{justify-content:flex-end}
.pt{position:absolute;top:50%;width:13px;height:13px;margin-top:-6.5px;border-radius:50%;background:var(--card);border:2.5px solid var(--nc);cursor:crosshair;touch-action:none}
.pt::after{content:"";position:absolute;inset:-8px}
.pt.in{left:-7px}
.pt.out{right:-7px;background:var(--nc)}
.ndf{padding:2px 10px 10px}
.ndf label{display:block;color:var(--mut);font-size:11px;margin-top:6px}
#plgStudio .ndf input,#plgStudio .ndf textarea,#plgStudio .ndf select{width:100%;max-width:none;margin:2px 0 0;padding:4px 8px;font-size:12px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:inherit;resize:vertical;box-shadow:none}
#plgStudio .ndf textarea{min-height:56px}
.ndtb{position:absolute;left:12px;bottom:12px;z-index:5;display:flex;gap:2px;padding:4px;background:var(--card);border:1px solid var(--line);border-radius:999px;box-shadow:0 8px 24px -12px rgba(0,0,0,.5)}
.ndtb button{padding:3px 11px;font-size:13px;border:0;background:transparent}
.ndempty{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:var(--mut);text-align:center;padding:30px;font-size:13px}
.ndp{display:flex;align-items:center;gap:8px;width:100%;border-radius:10px;padding:6px 10px;font-size:12px;text-align:start;cursor:grab}
.ndp i{width:10px;height:10px;border-radius:3px;flex:none}
`;

export const NODES_JS = String.raw`
/* ========== محرر العُقد ========== */
var ndEl={V:null,W:null,S:null,sel:null,ro:null,raf:0,emp:null},ndZ=1,ndNS='http://www.w3.org/2000/svg',ndIdN=0;
var ndHist=[],ndHi=-1,ndSnapT=0,ndKeysOn=0;

function ndNew(){return 'n'+Date.now().toString(36)+(++ndIdN);}
function ndLive(){stuPreview();}

function ndDefs(){
  var L=function(a,f,e){return pl(a,f,e);};
  var AB=['a','b','c','d'],A6=['a','b','c','d','e','f'];
  return {
    num:{t:L('رقم','Nombre','Number'),c:'#2563eb',ins:[],out:1,f:[['label',L('العنوان','Libellé','Label'),'t',L('قيمة','Valeur','Value')],['def',L('الابتدائية','Défaut','Default'),'n','0'],['min',L('الأدنى','Min','Min'),'n',''],['max',L('الأعلى','Max','Max'),'n','']]},
    check:{t:L('معيار','Critère','Criterion'),c:'#2563eb',ins:[],out:1,f:[['label',L('العنوان','Libellé','Label'),'t',L('معيار','Critère','Criterion')],['pts',L('النقاط','Points','Points'),'n','1']]},
    select:{t:L('قائمة','Liste','List'),c:'#2563eb',ins:[],out:1,f:[['label',L('العنوان','Libellé','Label'),'t',L('قائمة','Liste','List')],['opts',L('سطر لكل خيار: الاسم=النقاط','Option=points','Option=points'),'a','No=0\nYes=1']]},
    const:{t:L('ثابت','Constante','Constant'),c:'#0d9488',ins:[],out:1,f:[['value',L('القيمة','Valeur','Value'),'n','0']]},
    add:{t:L('جمع','Somme','Add'),c:'#7c3aed',ins:A6,out:1,f:[]},
    sub:{t:L('طرح','Soustraction','Subtract'),c:'#7c3aed',ins:['a','b'],out:1,f:[]},
    mul:{t:L('ضرب','Produit','Multiply'),c:'#7c3aed',ins:A6,out:1,f:[]},
    div:{t:L('قسمة','Division','Divide'),c:'#7c3aed',ins:['a','b'],out:1,f:[]},
    formula:{t:L('معادلة','Formule','Formula'),c:'#7c3aed',ins:AB,out:1,f:[['expr',L('المعادلة (a b c d ودوال مثل sqrt, log)','Formule (a b c d, sqrt, log…)','Formula (a b c d, sqrt, log…)'),'t','a/(b*b)']]},
    if:{t:L('شرط','Condition','If'),c:'#7c3aed',ins:['x','✓','✗'],out:1,f:[['op',L('المقارنة','Comparaison','Compare'),'o:>=,>,<=,<,==','>='],['thr',L('الحد','Seuil','Threshold'),'n','0']]},
    range:{t:L('تفسير بمجالات','Interprétation','Ranges'),c:'#7c3aed',ins:['x'],out:1,f:[['table',L('سطر لكل مجال، من الأدنى: 3:خطر','min:texte','min:text'),'a','0:Low\n3:High']]},
    result:{t:L('نتيجة','Résultat','Result'),c:'#16a34a',ins:['value','note'],out:0,f:[['label',L('العنوان','Libellé','Label'),'t',L('النتيجة =','Résultat =','Result =')],['unit',L('الوحدة','Unité','Unit'),'t','']]},
    gauge:{t:L('مقياس','Jauge','Gauge'),c:'#16a34a',ins:['value'],out:0,f:[['label',L('العنوان','Libellé','Label'),'t',''],['min',L('الأدنى','Min','Min'),'n','0'],['max',L('الأعلى','Max','Max'),'n','100']]},
    text:{t:L('نص','Texte','Text'),c:'#64748b',ins:[],out:0,f:[['content',L('النص','Texte','Text'),'a','']]},
    quiz:{t:'QCM',c:'#64748b',ins:[],out:0,f:[['q',L('السؤال','Question','Question'),'t',''],['opts',L('خيار في كل سطر، * قبل الصحيح','* avant la bonne réponse','* marks the right option'),'a','*A\nB'],['expl',L('الشرح','Explication','Explanation'),'a','']]},
    card:{t:L('بطاقة حفظ','Flashcard','Flashcard'),c:'#64748b',ins:[],out:0,f:[['front',L('الوجه','Recto','Front'),'a',''],['back',L('الظهر','Verso','Back'),'a','']]}
  };
}
var ND_GROUPS=[['num','check','select'],['const','add','sub','mul','div','formula','if','range'],['result','gauge','text','quiz','card']];

function ndGraph(){
  if(!plgD.graph||!plgD.graph.nodes)plgD.graph={nodes:[],edges:[],view:{x:30,y:30,k:1}};
  if(!plgD.graph.edges)plgD.graph.edges=[];
  if(!plgD.graph.view)plgD.graph.view={x:30,y:30,k:1};
  return plgD.graph;
}

/* ---------- التاريخ (تراجع / إعادة) ---------- */
function ndStr(){var G=ndGraph();return JSON.stringify({nodes:G.nodes,edges:G.edges});}
function ndSnap(){
  clearTimeout(ndSnapT);
  var s=ndStr();if(ndHist[ndHi]===s)return;
  ndHist=ndHist.slice(0,ndHi+1);ndHist.push(s);
  if(ndHist.length>80)ndHist.shift();
  ndHi=ndHist.length-1;
}
function ndSnapSoon(){clearTimeout(ndSnapT);ndSnapT=setTimeout(ndSnap,500);}
function ndRestore(){
  var o=JSON.parse(ndHist[ndHi]),G=ndGraph();
  G.nodes=o.nodes;G.edges=o.edges;ndEl.sel=null;ndRender();plgSave();
}
function ndUndo(){ndSnap();if(ndHi>0){ndHi--;ndRestore();}}
function ndRedo(){if(ndHi<ndHist.length-1){ndHi++;ndRestore();}}

/* ---------- الإحداثيات ---------- */
function ndPt(cx,cy){
  var r=ndEl.V.getBoundingClientRect(),v=ndGraph().view;
  return {x:(cx-r.left-v.x)/v.k,y:(cy-r.top-v.y)/v.k};
}
function ndPortPos(p){var r=p.getBoundingClientRect();return ndPt(r.left+r.width/2,r.top+r.height/2);}
function ndCurve(a,b){
  var dx=Math.max(40,Math.abs(b.x-a.x)/2);
  return 'M'+a.x+' '+a.y+'C'+(a.x+dx)+' '+a.y+' '+(b.x-dx)+' '+b.y+' '+b.x+' '+b.y;
}
function ndPath(cls){var p=document.createElementNS(ndNS,'path');p.setAttribute('class',cls);return p;}
function ndApply(){
  if(!ndEl.V)return;
  var v=ndGraph().view,V=ndEl.V;
  ndEl.W.style.transform='translate('+v.x+'px,'+v.y+'px) scale('+v.k+')';
  V.style.backgroundPosition=v.x+'px '+v.y+'px';
  V.style.backgroundSize=(20*v.k)+'px '+(20*v.k)+'px';
}
function ndZoom(f,cx,cy){
  var v=ndGraph().view,V=ndEl.V,r=V.getBoundingClientRect();
  var mx=(cx==null?r.width/2:cx-r.left),my=(cy==null?r.height/2:cy-r.top);
  var k0=v.k,k1=Math.min(2,Math.max(0.3,k0*f));
  v.x=mx-(mx-v.x)*k1/k0;v.y=my-(my-v.y)*k1/k0;v.k=k1;
  ndApply();plgSave();
}
function ndFit(){
  var G=ndGraph(),V=ndEl.V;if(!V||!G.nodes.length)return;
  var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  G.nodes.forEach(function(n){
    var e=ndEl.W.querySelector('.ndn[data-id="'+n.id+'"]'),h=e?e.offsetHeight:120;
    x0=Math.min(x0,n.x);y0=Math.min(y0,n.y);x1=Math.max(x1,n.x+210);y1=Math.max(y1,n.y+h);
  });
  var k=Math.min(1.2,Math.max(0.3,Math.min((V.clientWidth-60)/(x1-x0),(V.clientHeight-60)/(y1-y0))));
  G.view={k:k,x:(V.clientWidth-(x1-x0)*k)/2-x0*k,y:(V.clientHeight-(y1-y0)*k)/2-y0*k};
  ndApply();plgSave();
}
function ndEmpty(){
  var G=ndGraph();
  if(ndEl.emp)ndEl.emp.hidden=G.nodes.length>0;
  stuStat(1,G.nodes.length+' nodes · '+G.edges.length+' links');
}

/* ---------- الخيوط ---------- */
function ndWires(){
  var S=ndEl.S,G=ndGraph();if(!S||!ndEl.W)return;
  while(S.firstChild)S.removeChild(S.firstChild);
  G.edges.forEach(function(e){
    var a=ndEl.W.querySelector('.pt.out[data-n="'+e.from+'"]'),b=ndEl.W.querySelector('.pt.in[data-n="'+e.to+'"][data-i="'+e.port+'"]');
    if(!a||!b)return;
    var d=ndCurve(ndPortPos(a),ndPortPos(b)),w=ndPath('w'),h=ndPath('hit');
    w.setAttribute('d',d);h.setAttribute('d',d);
    h.setAttribute('data-to',e.to);h.setAttribute('data-port',e.port);
    S.appendChild(w);S.appendChild(h);
  });
}
function ndCut(to,port,quiet){
  var G=ndGraph();
  G.edges=G.edges.filter(function(e){return !(e.to===to&&e.port===port);});
  if(!quiet){ndWires();ndEmpty();plgSave();ndLive();ndSnap();}
}
function ndConn(ev,t){
  ev.preventDefault();ev.stopPropagation();
  var G=ndGraph(),from=null;
  if(t.classList.contains('out'))from=t.dataset.n;
  else{
    var to=t.dataset.n,pi=+t.dataset.i,idx=-1;
    G.edges.forEach(function(x,k){if(x.to===to&&x.port===pi)idx=k;});
    if(idx<0)return;
    from=G.edges[idx].from;G.edges.splice(idx,1);ndWires();ndLive();
  }
  var src=ndEl.W.querySelector('.pt.out[data-n="'+from+'"]');if(!src)return;
  var tmp=ndPath('tmp');ndEl.S.appendChild(tmp);
  function mv(m){tmp.setAttribute('d',ndCurve(ndPortPos(src),ndPt(m.clientX,m.clientY)));}
  function up(m){
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    if(tmp.parentNode)tmp.parentNode.removeChild(tmp);
    var x=document.elementFromPoint(m.clientX,m.clientY),p=x&&x.closest?x.closest('.pt.in'):null;
    if(p&&p.dataset.n!==from){
      ndCut(p.dataset.n,+p.dataset.i,1);
      G.edges.push({from:from,to:p.dataset.n,port:+p.dataset.i});
    }
    ndWires();ndEmpty();plgSave();ndLive();ndSnap();
  }
  mv(ev);
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}

/* ---------- العُقد ---------- */
function ndSelect(id){
  if(!ndEl.W)return;
  var o=ndEl.W.querySelector('.ndn.sel');if(o)o.classList.remove('sel');
  ndEl.sel=id;
  if(id){var e=ndEl.W.querySelector('.ndn[data-id="'+id+'"]');if(e){e.classList.add('sel');e.style.zIndex=++ndZ;}}
}
function ndNode(n){
  var d=ndDefs()[n.type];if(!d)return;
  n.p=n.p||{};
  var e=document.createElement('div');
  e.className='ndn';e.dataset.id=n.id;
  e.style.cssText='left:'+n.x+'px;top:'+n.y+'px;--nc:'+d.c;
  var h=el(e,'div','ndh','<span>'+esc(d.t)+'</span>');
  var x=btn(h,'','✕',function(){ndDel(n.id);});x.setAttribute('aria-label','delete');
  d.ins.forEach(function(nm,i){
    el(e,'div','ndr','<i class="pt in" data-n="'+n.id+'" data-i="'+i+'"></i><span>'+esc(nm)+'</span>');
  });
  if(d.f.length){
    var fb=el(e,'div','ndf');
    d.f.forEach(function(f){
      var w=el(fb,'div',''),i;
      el(w,'label','',esc(f[1]));
      if(f[2]==='a')i=el(w,'textarea','');
      else if(f[2].indexOf('o:')===0){
        i=el(w,'select','');
        f[2].slice(2).split(',').forEach(function(o){var op=el(i,'option','',esc(o));op.value=o;});
      }else{i=el(w,'input','');if(f[2]==='n'){i.type='number';i.step='any';}}
      i.dir='auto';
      i.value=n.p[f[0]]!=null?n.p[f[0]]:f[3];
      i.oninput=i.onchange=function(){n.p[f[0]]=i.value;plgSave();ndLive();ndSnapSoon();};
    });
  }
  if(d.out)el(e,'div','ndr o','<span>'+esc(pl('خرج','Sortie','Output'))+'</span><i class="pt out" data-n="'+n.id+'"></i>');
  ndEl.W.appendChild(e);
  if(ndEl.ro)ndEl.ro.observe(e);
  if(ndEl.sel===n.id)e.classList.add('sel');
  h.addEventListener('pointerdown',function(ev){
    if(ev.target.closest('button'))return;
    ev.stopPropagation();ev.preventDefault();
    ndSelect(n.id);
    var k=ndGraph().view.k,sx=ev.clientX,sy=ev.clientY,ox=n.x,oy=n.y;
    function mv(m){
      n.x=Math.round(ox+(m.clientX-sx)/k);n.y=Math.round(oy+(m.clientY-sy)/k);
      e.style.left=n.x+'px';e.style.top=n.y+'px';ndWires();
    }
    function up(){
      window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
      plgSave();ndLive();ndSnap();
    }
    window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  });
}
function ndAdd(t,pos){
  var G=ndGraph(),d=ndDefs()[t],V=ndEl.V,p={};
  if(!d||!V)return;
  d.f.forEach(function(f){p[f[0]]=f[3];});
  var r=V.getBoundingClientRect(),c=pos||ndPt(r.left+r.width/2-105,r.top+r.height/2-60),j=pos?0:(G.nodes.length%6)*18;
  var n={id:ndNew(),type:t,x:Math.round(c.x+j),y:Math.round(c.y+j),p:p};
  G.nodes.push(n);ndNode(n);ndSelect(n.id);ndWires();ndEmpty();plgSave();ndLive();ndSnap();
}
function ndDel(id){
  var G=ndGraph();
  G.nodes=G.nodes.filter(function(n){return n.id!==id;});
  G.edges=G.edges.filter(function(e){return e.from!==id&&e.to!==id;});
  var e=ndEl.W.querySelector('.ndn[data-id="'+id+'"]');if(e)e.remove();
  if(ndEl.sel===id)ndEl.sel=null;
  ndWires();ndEmpty();plgSave();ndLive();ndSnap();
}
function ndDup(){
  var G=ndGraph(),src=null;
  G.nodes.forEach(function(n){if(n.id===ndEl.sel)src=n;});
  if(!src)return;
  var n={id:ndNew(),type:src.type,x:src.x+30,y:src.y+30,p:JSON.parse(JSON.stringify(src.p||{}))};
  G.nodes.push(n);ndNode(n);ndSelect(n.id);ndWires();ndEmpty();plgSave();ndLive();ndSnap();
}
function ndRender(){
  var G=ndGraph();
  Array.prototype.slice.call(ndEl.W.querySelectorAll('.ndn')).forEach(function(e){e.remove();});
  G.nodes.forEach(ndNode);
  ndApply();ndWires();ndEmpty();ndLive();
  setTimeout(ndWires,120);
}
function ndTemplate(kind){
  var G=ndGraph(),oy=0;
  G.nodes.forEach(function(n){oy=Math.max(oy,n.y+260);});
  function mk(type,x,y,p){var n={id:ndNew(),type:type,x:x,y:oy+y,p:p};G.nodes.push(n);return n.id;}
  if(kind==='bmi'){
    var w=mk('num',0,0,{label:pl('الوزن (kg)','Poids (kg)','Weight (kg)'),def:'70',min:'',max:''});
    var h=mk('num',0,170,{label:pl('الطول (m)','Taille (m)','Height (m)'),def:'1.7',min:'',max:''});
    var f=mk('formula',300,50,{expr:'a/(b*b)'});
    var r=mk('range',300,230,{table:'0:'+pl('نحافة','Maigreur','Underweight')+'\n18.5:'+pl('طبيعي','Normal','Normal')+'\n25:'+pl('زيادة وزن','Surpoids','Overweight')+'\n30:'+pl('سمنة','Obésité','Obese')});
    var o=mk('result',600,150,{label:'BMI =',unit:'kg/m²'});
    G.edges.push({from:w,to:f,port:0},{from:h,to:f,port:1},{from:f,to:o,port:0},{from:f,to:r,port:0},{from:r,to:o,port:1});
  }else{
    var cs=[0,1,2,3].map(function(i){return mk('check',0,i*95,{label:pl('معيار ','Critère ','Criterion ')+(i+1),pts:'1'});});
    var ad=mk('add',300,100,{});
    var rg=mk('range',560,100,{table:'0:Low\n2:Moderate\n3:High'});
    var rs=mk('result',830,60,{label:pl('النقاط =','Score =','Score ='),unit:''});
    cs.forEach(function(c,i){G.edges.push({from:c,to:ad,port:i});});
    G.edges.push({from:ad,to:rg,port:0},{from:ad,to:rs,port:0},{from:rg,to:rs,port:1});
  }
  ndRender();ndFit();ndSnap();plgSave();
}

/* ---------- اللوحة الجانبية (الأدوات) ---------- */
function ndPalette(sd){
  var defs=ndDefs();
  var T3=[pl('مدخلات','Entrées','Inputs'),pl('عمليات','Opérations','Logic'),pl('مخرجات','Sorties','Outputs')];
  ND_GROUPS.forEach(function(g,gi){
    el(sd,'div','sth',esc(T3[gi]));
    var l=el(sd,'div','stlist');
    g.forEach(function(t){
      var b=btn(l,'ndp','<i style="background:'+defs[t].c+'"></i>'+esc(defs[t].t),function(){ndAdd(t);stuDrawer();});
      b.draggable=true;
      b.ondragstart=function(e){e.dataTransfer.setData('text/plain','nd:'+t);};
    });
  });
  el(sd,'div','sth',esc(pl('قوالب','Modèles','Templates')));
  var tp=el(sd,'div','stlist');
  btn(tp,'','＋ BMI',function(){ndTemplate('bmi');stuDrawer();});
  btn(tp,'','＋ '+esc(pl('نقاط معايير (قابل للتعديل)','Score à critères (modifiable)','Criteria score (editable)')),function(){ndTemplate('score');stuDrawer();});
  el(sd,'div','sth',esc(pl('أوامر','Actions','Actions')));
  var ac=el(sd,'div','stlist row');
  btn(ac,'','↶',ndUndo);btn(ac,'','↷',ndRedo);
  btn(ac,'','⤢ '+esc(pl('ملاءمة','Ajuster','Fit')),function(){ndFit();stuDrawer();});
  btn(ac,'','⧉ '+esc(pl('تكرار','Dupliquer','Duplicate')),ndDup);
  btn(ac,'','🗑 '+esc(pl('مسح الكل','Tout effacer','Clear all')),function(){
    var G=ndGraph();G.nodes=[];G.edges=[];ndEl.sel=null;ndRender();plgSave();ndSnap();
  });
  btn(ac,'','💻 '+esc(pl('تحويل إلى كود','Convertir en code','Convert to code')),function(){
    plgD.code=ndBuild();plgD.mode='code';plgSave();stuRender();
  });
  el(sd,'div','sth',esc(pl('اختصارات','Raccourcis','Shortcuts')));
  [['Ctrl+Z / Y',pl('تراجع / إعادة','Annuler / Rétablir','Undo / Redo')],['Ctrl+D',pl('تكرار العقدة','Dupliquer','Duplicate')],['Delete',pl('حذف العقدة','Supprimer','Delete')],
   [pl('عجلة / قرص','Molette / pinch','Wheel / pinch'),'Zoom'],[pl('اضغط خيطاً','Clic sur un fil','Click a wire'),pl('حذفه','Supprimer','Delete')]].forEach(function(k){
    el(sd,'div','stkb','<span>'+esc(k[0])+'</span><span>'+esc(k[1])+'</span>');
  });
  el(sd,'div','mut','').style.cssText='font-size:11px;margin-top:10px;line-height:1.6';
  sd.lastChild.textContent=pl('ترتيب ظهور العناصر في الإضافة حسب مواقع العُقد من الأعلى إلى الأسفل.','L’ordre d’affichage suit la position verticale des nœuds.','Display order follows the vertical position of nodes.');
}

/* ---------- التركيب ---------- */
function ndKeys(){
  if(ndKeysOn)return;ndKeysOn=1;
  document.addEventListener('keydown',function(e){
    if(plgCur!=='make'||!plgD||plgD.mode!=='nodes'||!ndEl.V||!ndEl.V.isConnected)return;
    var t=e.target,tag=t&&t.tagName;
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
    var k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
    if(mod&&k==='z'){e.preventDefault();if(e.shiftKey)ndRedo();else ndUndo();}
    else if(mod&&k==='y'){e.preventDefault();ndRedo();}
    else if(mod&&k==='d'){e.preventDefault();ndDup();}
    else if((k==='delete'||k==='backspace')&&ndEl.sel){e.preventDefault();ndDel(ndEl.sel);}
  });
}
function ndKill(){
  clearTimeout(ndSnapT);
  if(ndEl.raf){cancelAnimationFrame(ndEl.raf);}
  if(ndEl.ro){try{ndEl.ro.disconnect();}catch(e){}}
  ndEl={V:null,W:null,S:null,sel:null,ro:null,raf:0,emp:null};
}
function ndMount(host){
  ndKeys();
  var V=el(host,'div','ndv'),W=el(V,'div','ndw'),S=document.createElementNS(ndNS,'svg');
  S.setAttribute('class','ndsv');W.appendChild(S);
  ndEl.V=V;ndEl.W=W;ndEl.S=S;ndEl.sel=null;
  ndEl.ro=window.ResizeObserver?new ResizeObserver(function(){
    if(ndEl.raf)return;
    ndEl.raf=requestAnimationFrame(function(){ndEl.raf=0;ndWires();});
  }):null;
  if(ndEl.ro)ndEl.ro.observe(V);
  ndEl.emp=el(V,'div','ndempty',esc(pl(
    'اللوحة فارغة. أضف عُقداً من «أدوات» على اليسار، أو ابدأ بقالب جاهز.',
    'Canvas vide. Ajoutez des nœuds depuis « Outils » ou partez d’un modèle.',
    'Empty canvas. Add nodes from “Tools” or start from a template.')));
  var tb=el(V,'div','ndtb');
  btn(tb,'','↶',ndUndo).title='Ctrl+Z';
  btn(tb,'','↷',ndRedo).title='Ctrl+Y';
  btn(tb,'','−',function(){ndZoom(0.85);});
  btn(tb,'','+',function(){ndZoom(1.18);});
  btn(tb,'','⤢',ndFit).title=pl('ملاءمة','Ajuster','Fit');

  /* سحب اللوحة + قرص بإصبعين */
  var pts={},g0=null,live=0;
  function ids(){return Object.keys(pts);}
  function begin(){
    var k=ids(),v=ndGraph().view,a,b;
    if(k.length===1){a=pts[k[0]];g0={m:'pan',sx:a.x,sy:a.y,ox:v.x,oy:v.y};}
    else if(k.length>=2){
      a=pts[k[0]];b=pts[k[1]];
      g0={m:'pinch',d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:v.k,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,ox:v.x,oy:v.y};
    }else g0=null;
  }
  function mv(e){
    if(!pts[e.pointerId]||!g0)return;
    pts[e.pointerId]={x:e.clientX,y:e.clientY};
    var v=ndGraph().view,k=ids();
    if(g0.m==='pan'&&k.length===1){v.x=g0.ox+e.clientX-g0.sx;v.y=g0.oy+e.clientY-g0.sy;}
    else if(g0.m==='pinch'&&k.length>=2){
      var a=pts[k[0]],b=pts[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y)||1,r=V.getBoundingClientRect();
      var k1=Math.min(2,Math.max(0.3,g0.k*d/g0.d)),wx=(g0.cx-r.left-g0.ox)/g0.k,wy=(g0.cy-r.top-g0.oy)/g0.k;
      v.k=k1;v.x=(a.x+b.x)/2-r.left-wx*k1;v.y=(a.y+b.y)/2-r.top-wy*k1;
    }
    ndApply();
  }
  function up(e){
    delete pts[e.pointerId];
    if(ids().length){begin();return;}
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    live=0;g0=null;V.style.cursor='';plgSave();
  }
  V.addEventListener('pointerdown',function(ev){
    var t=ev.target;
    if(t.classList&&t.classList.contains('pt'))return ndConn(ev,t);
    if(t.getAttribute&&t.getAttribute('class')==='hit'){ndCut(t.getAttribute('data-to'),+t.getAttribute('data-port'));return;}
    if(t.closest&&(t.closest('.ndn')||t.closest('.ndtb')))return;
    ev.preventDefault();ndSelect(null);
    pts[ev.pointerId]={x:ev.clientX,y:ev.clientY};begin();
    if(!live){
      live=1;
      window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
    }
    V.style.cursor='grabbing';
  });
  V.addEventListener('wheel',function(ev){
    ev.preventDefault();ndZoom(ev.deltaY<0?1.1:0.9,ev.clientX,ev.clientY);
  },{passive:false});
  /* إسقاط عقدة من اللوحة الجانبية */
  V.addEventListener('dragover',function(ev){ev.preventDefault();});
  V.addEventListener('drop',function(ev){
    var d=ev.dataTransfer?ev.dataTransfer.getData('text/plain'):'';
    if(d.indexOf('nd:')!==0)return;
    ev.preventDefault();
    ndAdd(d.slice(3),ndPt(ev.clientX-105,ev.clientY-20));
  });
  ndRender();
  ndHist=[ndStr()];ndHi=0;
}

/* ---------- التوليد: يتحول الرسم إلى صفحة تعمل داخل الـ sandbox ---------- */
function ndBuild(){
  var G=plgD&&plgD.graph;
  if(!G||!G.nodes||!G.nodes.length)return '';
  var lite={nodes:G.nodes.map(function(n){return {id:n.id,type:n.type,x:n.x,y:n.y,p:n.p};}),edges:G.edges};
  var js=JSON.stringify(lite).replace(/</g,'\\u003c');
  /* تعليق يحمل الرسم نفسه ليمكن تعديل الإضافة لاحقاً بمحرر العُقد */
  return '<body><script>('+ndRuntime.toString()+')('+js+')<\/script></body>\n<!--SINGRAPH:'+encodeURIComponent(JSON.stringify(lite))+'-->';
}
function ndParse(code){
  var m=/<!--SINGRAPH:([^>]*?)-->/.exec(String(code||''));
  if(!m)return null;
  try{
    var o=JSON.parse(decodeURIComponent(m[1]));
    if(o&&o.nodes)return {nodes:o.nodes,edges:o.edges||[],view:{x:30,y:30,k:1}};
  }catch(e){}
  return null;
}

/* يُنفَّذ داخل الـ iframe: لا يعتمد على أي متغير خارجي */
function ndRuntime(G){
  var N={},E=G.edges||[],vals={},outs=[],memo={};
  G.nodes.forEach(function(n){N[n.id]=n;});
  function add(p,tag,text){var e=document.createElement(tag);if(text!=null)e.textContent=text;p.appendChild(e);return e;}
  function lines(s){return String(s||'').split('\n').filter(function(x){return x.trim();});}
  function src(id,i){for(var k=0;k<E.length;k++)if(E[k].to===id&&E[k].port===i)return E[k].from;return null;}
  function val(id,i,st){var f=src(id,i);return f===null?undefined:ev(f,st);}
  function fmt(v){
    if(typeof v==='number')return isFinite(v)?String(Math.round(v*100)/100):'—';
    return v===undefined?'—':String(v);
  }
  function ev(id,st){
    if(memo.hasOwnProperty(id))return memo[id];
    var n=N[id];if(!n||st.indexOf(id)>-1)return NaN;
    st=st.concat(id);
    var p=n.p||{},v,a=[],i,x;
    switch(n.type){
      case 'num':case 'check':case 'select':v=vals[id]||0;break;
      case 'const':v=parseFloat(p.value)||0;break;
      case 'add':case 'mul':
        for(i=0;i<6;i++){x=val(id,i,st);if(x!==undefined)a.push(+x);}
        v=a.length?a.reduce(function(s,y){return n.type==='add'?s+y:s*y;}):0;break;
      case 'sub':v=(+val(id,0,st)||0)-(+val(id,1,st)||0);break;
      case 'div':v=(+val(id,0,st)||0)/(+val(id,1,st));break;
      case 'formula':
        for(i=0;i<4;i++){x=val(id,i,st);a.push(x===undefined?0:+x);}
        try{v=new Function('a','b','c','d','with(Math){return('+(p.expr||'a')+')}').apply(null,a);}catch(e){v=NaN;}
        break;
      case 'if':
        x=+val(id,0,st);
        var t=parseFloat(p.thr)||0,o=p.op,ok=o==='>='?x>=t:o==='>'?x>t:o==='<='?x<=t:o==='<'?x<t:x===t;
        v=val(id,ok?1:2,st);if(v===undefined)v=ok?1:0;
        break;
      case 'range':
        x=+val(id,0,st);v='—';
        var best=-Infinity;
        lines(p.table).forEach(function(l){
          var k=l.indexOf(':'),m=parseFloat(l);
          if(k>0&&x>=m&&m>=best){best=m;v=l.slice(k+1).trim();}
        });
        break;
      default:v=undefined;
    }
    memo[id]=v;return v;
  }
  function render(){
    memo={};
    outs.forEach(function(o){
      var n=o.n,p=n.p||{},v=val(n.id,0,[]);
      if(n.type==='result'){
        var nt=val(n.id,1,[]);
        o.e.textContent=(p.label||'')+' '+fmt(v)+(p.unit?' '+p.unit:'')+(nt!==undefined&&nt!==''?' — '+fmt(nt):'');
      }else{
        var mn=parseFloat(p.min)||0,mx=parseFloat(p.max),pc;
        if(!isFinite(mx)||mx===mn)mx=mn+100;
        pc=Math.max(0,Math.min(1,(+v-mn)/(mx-mn)));
        o.f.style.width=(isFinite(pc)?pc*100:0)+'%';
        o.e.textContent=(p.label||'')+' '+fmt(v);
      }
    });
  }
  var show=['num','check','select','result','gauge','text','quiz','card'];
  var vis=G.nodes.filter(function(n){return show.indexOf(n.type)>-1;}).sort(function(a,b){return (a.y-b.y)||(a.x-b.x);});
  vis.forEach(function(n){
    var p=n.p||{},d=add(document.body,'div'),id=n.id;
    d.style.cssText='margin:0 auto 12px;max-width:640px';d.dir='auto';
    if(n.type==='num'){
      var l=add(d,'label',(p.label||'')+' '),i=add(l,'input');
      i.type='number';i.step='any';
      if(p.min!==''&&p.min!=null)i.min=p.min;
      if(p.max!==''&&p.max!=null)i.max=p.max;
      i.value=p.def!=null?p.def:0;vals[id]=parseFloat(i.value)||0;
      i.oninput=function(){vals[id]=parseFloat(i.value)||0;render();};
    }
    if(n.type==='check'){
      var l2=add(d,'label',(p.label||'')+' '),c=add(l2,'input'),pt=parseFloat(p.pts)||0;
      c.type='checkbox';vals[id]=0;
      c.onchange=function(){vals[id]=c.checked?pt:0;render();};
    }
    if(n.type==='select'){
      var l3=add(d,'label',(p.label||'')+' '),s=add(l3,'select');
      lines(p.opts).forEach(function(x){var q=x.split('='),o=add(s,'option',q[0]);o.value=parseFloat(q[1])||0;});
      vals[id]=parseFloat(s.value)||0;
      s.onchange=function(){vals[id]=parseFloat(s.value)||0;render();};
    }
    if(n.type==='result'){outs.push({n:n,e:add(d,'h3')});}
    if(n.type==='gauge'){
      var t2=add(d,'div'),tr=add(d,'div'),f=add(tr,'div');
      tr.style.cssText='height:12px;border-radius:99px;background:var(--line);overflow:hidden;margin-top:6px';
      f.style.cssText='height:100%;width:0;background:var(--ink);transition:width .3s';
      outs.push({n:n,e:t2,f:f});
    }
    if(n.type==='text')add(d,'p',p.content||'').style.whiteSpace='pre-wrap';
    if(n.type==='quiz'){
      add(d,'b',p.q||'');var why;
      lines(p.opts).forEach(function(x){
        var ok=x.trim().charAt(0)==='*',o=add(d,'button',x.trim().replace(/^\*/,''));
        o.style.cssText='display:block;width:100%;margin-top:6px;text-align:start';
        o.onclick=function(){o.style.borderColor=ok?'#15803d':'#c0362c';o.textContent+=ok?' ✓':' ✗';o.disabled=true;why.hidden=false;};
      });
      why=add(d,'p',p.expl||'');why.hidden=true;
    }
    if(n.type==='card'){
      var cb=add(d,'button',p.front||''),front=true;cb.style.cssText='width:100%;min-height:90px;white-space:pre-wrap';
      cb.onclick=function(){front=!front;cb.textContent=front?p.front:p.back;};
    }
  });
  render();
}
`;