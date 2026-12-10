/* أدوات الحل: حذف الخيارات (العين) + هايلايت + تعليم السؤال */
export const QX_CSS = String.raw`
.orow{display:flex;align-items:center;gap:6px;margin-top:10px}
.orow .opt{flex:1;min-width:0;margin:0}
.opt span{overflow-wrap:anywhere}
.eye{flex:none;width:38px;height:38px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;color:var(--mut)}
.eye svg{width:17px;height:17px}
.eye:disabled{visibility:hidden}
.orow.cut .eye{background:var(--soft);color:var(--ink)}
.orow.cut .eye:disabled{visibility:visible;opacity:.5}
.orow.cut .opt span{text-decoration:line-through;text-decoration-thickness:2px}
.orow.cut .opt:not(.ok):not(.no){opacity:.45;border-style:dashed}
#qx{position:fixed;z-index:2;inset-inline-end:6px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;background:var(--card);border:1px solid var(--line);border-radius:999px}
#qx button{width:34px;height:34px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent}
#qx button.on{background:var(--ink);color:var(--bg)}
#qx .dot i{width:16px;height:16px;border-radius:50%;border:2px solid var(--card)}
#qx .dot.sel i{box-shadow:0 0 0 2px var(--ink)}
#quiz #qb{padding-inline:56px}
@media(max-width:700px){#quiz #qb{padding-inline:8px 50px}}
mark{color:inherit;border-radius:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
mark.y,.dot.y i{background:rgba(250,204,21,.45)}
mark.g,.dot.g i{background:rgba(34,197,94,.35)}
mark.p,.dot.p i{background:rgba(236,72,153,.32)}
.marking .box p{cursor:text;-webkit-user-select:text;user-select:text}
#pal button.fl{border-style:dashed;border-width:2px;border-color:var(--ink)}
`;

export const QX_JS = String.raw`
var QX={on:false,c:'y',down:false,t:0};
var QI={
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  mark:'M4 20h6M14 4l6 6-9 9H7l-2-2v-4z',
  erase:'M7 20h13M4 16l10-10 6 6-8 8H8z',
  flag:'M5 21V4h12l-2 4 2 4H5'
};
var qxBar=el($('quiz'),'div','');qxBar.id='qx';qxBar.hidden=true;

function qxState(){var r=Z.rows[Z.i];return Z.a[r.id]||(Z.a[r.id]={sel:[]});}
function qxRepaint(){var c=cache[Z.rows[Z.i].id];if(c&&!Z.end)paint(c);}

/* الشريط الجانبي */
function qxRail(){
  var a=qxState();qxBar.innerHTML='';
  function tool(cls,html,label,fn){var b=btn(qxBar,cls,html,fn);b.title=label;b.setAttribute('aria-label',label);return b;}
  tool(QX.on?'on':'',ic(QI.mark),tr({ar:'هايلايت',fr:'Surligner',en:'Highlight'}),function(){QX.on=!QX.on;hap('tap');qxRepaint();});
  if(QX.on){
    ['y','g','p'].forEach(function(c){
      tool('dot '+c+(QX.c===c?' sel':''),'<i></i>',tr({ar:'لون',fr:'Couleur',en:'Color'})+' '+c,function(){QX.c=c;qxRail();});
    });
    tool('',ic(QI.erase),tr({ar:'مسح الهايلايت',fr:'Effacer',en:'Clear highlights'}),function(){a.hl=[];if(Z.eco)Z.chl=[];qxRepaint();});
  }
  tool(a.flag?'on':'',ic(QI.flag),tr({ar:'علّم للمراجعة',fr:'Marquer',en:'Flag for review'}),function(){a.flag=!a.flag;hap('tap');nav();qxRail();});
}

/* الأماكن القابلة للتظليل: نص السؤال ونص الحالة */
function qxTargets(){
  var out=[],q=$('qb').querySelector('.box:not(.case):not(.why)>p'),c=$('qb').querySelector('.case p'),a=qxState();
  if(q)out.push({p:q,list:a.hl||(a.hl=[])});
  if(c)out.push({p:c,list:Z.chl||(Z.chl=[])});
  return out;
}
function qxRender(t){
  var s=t.p.textContent,html='',last=0;
  t.list.sort(function(x,y){return x.s-y.s;});
  t.list.forEach(function(m,i){
    html+=esc(s.slice(last,m.s))+'<mark class="'+m.c+'" data-i="'+i+'">'+esc(s.slice(m.s,m.e))+'</mark>';last=m.e;
  });
  t.p.innerHTML=html+esc(s.slice(last));
  t.p.onclick=function(e){
    var m=e.target.closest('mark');
    if(!QX.on||!m||!getSelection().isCollapsed)return;
    t.list.splice(+m.dataset.i,1);qxRender(t);
  };
}
/* إضافة تظليل مع قص أي تظليل متداخل */
function qxAdd(list,s,e,c){
  var keep=[];
  list.forEach(function(m){
    if(m.e<=s||m.s>=e)return keep.push(m);
    if(m.s<s)keep.push({s:m.s,e:s,c:m.c});
    if(m.e>e)keep.push({s:e,e:m.e,c:m.c});
  });
  keep.push({s:s,e:e,c:c});
  list.length=0;Array.prototype.push.apply(list,keep);
}
function qxApply(){
  var sel=getSelection();
  if(!QX.on||!Z||Z.end||$('quiz').hidden||!sel.rangeCount||sel.isCollapsed)return;
  var rg=sel.getRangeAt(0),done=false;
  qxTargets().forEach(function(t){
    if(!rg.intersectsNode(t.p))return;
    function off(node,pos,fallback){
      if(!t.p.contains(node))return fallback;
      var r=document.createRange();r.selectNodeContents(t.p);r.setEnd(node,pos);return r.toString().length;
    }
    var s=off(rg.startContainer,rg.startOffset,0),e=off(rg.endContainer,rg.endOffset,t.p.textContent.length);
    if(e>s){qxAdd(t.list,s,e,QX.c);qxRender(t);done=true;}
  });
  if(done){sel.removeAllRanges();hap('tap');}
}
function qxLater(ms){clearTimeout(QX.t);QX.t=setTimeout(qxApply,ms);}
document.addEventListener('pointerdown',function(){QX.down=true;});
document.addEventListener('pointercancel',function(){QX.down=false;});
document.addEventListener('pointerup',function(e){QX.down=false;if(e.pointerType==='mouse')qxLater(10);});
document.addEventListener('selectionchange',function(){if(QX.on&&!QX.down)qxLater(700);});
/* أثناء التظليل لا ينتقل السؤال بالسحب */
$('quiz').addEventListener('touchend',function(e){if(QX.on&&$('qb').contains(e.target))e.stopPropagation();},true);

/* عين الحذف بجانب كل خيار */
function qxDecorate(){
  var a=qxState(),off=a.off||(a.off={});
  Array.prototype.forEach.call($('qb').querySelectorAll('.opt:not(.solid):not(.jg)'),function(o,k){
    var row=document.createElement('div');row.className='orow'+(off[k]?' cut':'');
    o.parentNode.insertBefore(row,o);row.appendChild(o);
    var eye=btn(row,'eye',ic(QI.eye+(off[k]?'M3 3l18 18':'')),function(){
      off[k]=!off[k];
      if(off[k])a.sel=a.sel.filter(function(x){return x!==k;});
      hap('tap');qxRepaint();
    });
    eye.disabled=!!a.done;
    var label=tr({ar:'استبعاد الخيار',fr:'Éliminer',en:'Eliminate option'});
    eye.title=label;eye.setAttribute('aria-label',label);eye.setAttribute('aria-pressed',!!off[k]);
    var pick=o.onclick;
    o.onclick=function(){if(!a.done)off[k]=false;pick();};
  });
}

/* الربط بدوال الاختبار الأصلية */
var qxPaint=paint,qxResult=result,qxNav=nav;
paint=function(q,d,fx){
  qxPaint(q,d,fx);
  qxBar.hidden=false;
  $('qb').classList.toggle('marking',QX.on);
  qxDecorate();
  qxTargets().forEach(qxRender);
  qxRail();
};
result=function(quiet){qxResult(quiet);qxBar.hidden=true;};
nav=function(){
  qxNav();
  Array.prototype.forEach.call($('pal').children,function(b,k){
    var a=Z.a[Z.rows[k].id];if(a&&a.flag)b.classList.add('fl');
  });
};
`;