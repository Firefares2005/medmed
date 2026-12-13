/* reader-tools.js : شريط أدوات جانبي ثابت في قارئ Feed — تلوين، حجم الخط، ترجمة (AR / FR / EN). */

export const RT_CSS = String.raw`
.rt-hl{color:inherit;border-radius:3px;padding:0 1px}
.rt-c1{background:rgba(250,204,21,.45)}
.rt-c2{background:rgba(74,222,128,.4)}
.rt-c3{background:rgba(96,165,250,.4)}
.rt-c4{background:rgba(244,114,182,.4)}
.rt-u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;text-decoration-color:#ef4444}
#fdView.rr-on .rt-hl{cursor:pointer}
#rr{position:fixed;z-index:30;inset-inline-start:var(--rro,8px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:5px;padding:6px;max-height:calc(100dvh - 150px);overflow-y:auto;scrollbar-width:none;background:var(--card);border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 28px -12px rgba(0,0,0,.28);animation:fade .25s}
#rr::-webkit-scrollbar{display:none}
#rr button{position:relative;overflow:visible;width:38px;height:38px;min-height:38px;flex:none;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;color:var(--mut);border-radius:50%;font-weight:700;font-size:14px}
#rr button:hover{background:var(--soft);color:var(--ink)}
#rr button.on{background:var(--ink);color:var(--bg)}
#rr button.spin svg{animation:rrspin .9s linear infinite}
#rr .rr-sep{width:20px;height:1px;background:var(--line);margin:2px 0;flex:none}
#rr .dot i{display:block;width:18px;height:18px;border-radius:50%;border:2px solid var(--card)}
#rr .dot.c1 i{background:#facc15}
#rr .dot.c2 i{background:#4ade80}
#rr .dot.c3 i{background:#60a5fa}
#rr .dot.c4 i{background:#f472b6}
#rr .dot.sel i{box-shadow:0 0 0 2px var(--ink)}
#rr .ul{text-decoration:underline;text-decoration-color:#ef4444;text-decoration-thickness:2px;text-underline-offset:3px}
#rr .ul.sel{background:var(--soft);color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
#rr .rrtl{position:absolute;top:-2px;inset-inline-end:-2px;padding:0 4px;height:15px;border-radius:999px;background:var(--ok);color:#fff;font-size:9px;font-weight:700;line-height:15px;text-transform:uppercase;border:1.5px solid var(--card)}
.rr-pop{position:fixed;z-index:31;inset-inline-start:calc(var(--rro,8px) + 48px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px;padding:6px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 30px -12px rgba(0,0,0,.28);animation:up .18s var(--ease) backwards}
.rr-pop button{border:0;background:transparent;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;text-align:center;white-space:nowrap}
.rr-pop button:hover{background:var(--soft)}
.rr-pop button.on{background:var(--ink);color:var(--bg)}
.rr-pop .pct{text-align:center;font-size:12px;color:var(--mut);padding:2px 0}
@keyframes rrspin{to{transform:rotate(360deg)}}
@media(max-width:1000px){#fdView .fd-read{padding-inline-start:58px}}
@media(max-width:700px){
  #rr{inset-inline-start:var(--rro,6px);padding:5px}
  #rr button{width:36px;height:36px;min-height:36px}
  .rr-pop{inset-inline-start:calc(var(--rro,6px) + 46px)}
  #fdView .fd-read{padding-inline:58px 12px}
}
`;

export const RT_JS = String.raw`
/* ===== شريط أدوات القارئ ===== */
var RT={page:null,title:null,key:'',list:[],on:false,pick:1,pop:'',busy:false,tx:{cur:''},fs:Number(get('rt_fs'))||100,t:0,down:false};
var RI={
  mark:'M4 20h6M14 4l6 6-9 9H7l-2-2v-4z',
  erase:'M7 20h13M4 16l10-10 6 6-8 8H8z',
  tr:'M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6'
};
var TRL=[['ar','العربية'],['fr','Français'],['en','English']];

var rr=document.createElement('div');rr.id='rr';rr.hidden=true;document.body.appendChild(rr);
var rrPop=document.createElement('div');rrPop.className='rr-pop';rrPop.hidden=true;document.body.appendChild(rrPop);
rr.addEventListener('mousedown',function(e){e.preventDefault();});

/* ---------- الترجمة ---------- */
function trClean(t){return t.replace(/\s+/g,' ').trim();}
function trBatch(texts,tl){
  return post('/api/qb',{act:'trlines',lang:tl,lines:texts}).then(function(r){
    if(!r.lines||r.lines.length!==texts.length)throw new Error('bad response');
    return r.lines;
  });
}
function trPool(items,fn,lim){
  return new Promise(function(res,rej){
    var i=0,done=0,fail=false;
    if(!items.length)return res();
    function next(){
      if(fail)return;
      if(i>=items.length){if(done>=items.length)res();return;}
      var k=i++;
      fn(items[k],k).then(function(){done++;next();},function(e){fail=true;rej(e);});
    }
    for(var j=0;j<Math.min(lim,items.length);j++)next();
  });
}
function trNodes(roots){
  var a=[];
  roots.forEach(function(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){
      if(!n.nodeValue.trim())continue;
      if(n.parentNode.closest('pre,code,script,style'))continue;
      a.push(n);
    }
  });
  return a;
}
function trAll(orig,tl,store){
  var need=[],seen={};
  orig.forEach(function(t){
    var c=trClean(t);
    if(!c||seen[c]||store[c]!==undefined||!/\p{L}/u.test(c))return;
    seen[c]=1;need.push(c);
  });
  var batches=[],cur=[],len=0;
  need.forEach(function(c){
    if(cur.length&&(cur.length>=40||len+c.length>3500)){batches.push(cur);cur=[];len=0;}
    cur.push(c);len+=c.length;
  });
  if(cur.length)batches.push(cur);
  return trPool(batches,function(b){
    return trBatch(b,tl).then(function(r){b.forEach(function(c,k){store[c]=r[k]||c;});});
  },2);
}
function rrTx(X,l,i){
  var t=X.orig[i],v=X.cache[l][trClean(t)];
  if(v===undefined)return t;
  return t.match(/^\s*/)[0]+v+t.match(/\s*$/)[0];
}
function rrTrApply(l){
  var X=RT.tx;
  X.nodes.forEach(function(n,i){n.nodeValue=l?rrTx(X,l,i):X.orig[i];});
  X.cur=l;
  var d=l==='ar'?'rtl':l?'ltr':'auto';
  RT.title.dir=d;RT.page.dir=d;
  if(l)RT.on=false;
  RT.pop='';rrDraw();
}
function rrTr(l){
  var X=RT.tx;
  if(RT.busy)return;
  if(!l||X.cur===l){if(X.cur)rrTrApply('');else{RT.pop='';rrDraw();}return;}
  if(!X.cur){
    X.nodes=trNodes([RT.title,RT.page]);
    X.orig=X.nodes.map(function(n){return n.nodeValue;});
  }
  RT.busy=true;RT.pop='';rrDraw();
  trAll(X.orig,l,X.cache[l]||(X.cache[l]={})).then(function(){
    RT.busy=false;
    if(RT.tx!==X)return rrDraw();
    rrTrApply(l);
  }).catch(function(e){
    console.error('translate failed:',e);
    RT.busy=false;rrDraw();toast(T.fail);
  });
}

/* ---------- التلوين ---------- */
function rtLoad(k){try{return JSON.parse(get(k)||'[]');}catch(e){return [];}}
function rtSave(){set(RT.key,JSON.stringify(RT.list));}
function rtHash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return String(h);}
function rtId(){return String(Date.now())+Math.floor(Math.random()*1e4);}
function rtOff(node,o){
  var r=document.createRange();r.selectNodeContents(RT.page);r.setEnd(node,o);
  return r.toString().length;
}
function rtTexts(){
  var a=[],w=document.createTreeWalker(RT.page,NodeFilter.SHOW_TEXT,null),n;
  while((n=w.nextNode()))a.push(n);
  return a;
}
function rtWrap(h){
  var pos=0;
  rtTexts().forEach(function(n){
    var len=n.nodeValue.length,from=Math.max(h.s,pos)-pos,to=Math.min(h.e,pos+len)-pos;
    pos+=len;
    if(to<=from||!n.nodeValue.trim())return;
    var mid=from>0?n.splitText(from):n;
    if(to-from<mid.nodeValue.length)mid.splitText(to-from);
    var sp=document.createElement('span');
    sp.className='rt-hl '+(h.t==='u'?'rt-u':'rt-c'+h.c);sp.dataset.id=h.id;
    mid.parentNode.insertBefore(sp,mid);sp.appendChild(mid);
  });
}
function rtRender(){
  var p=RT.page;
  Array.prototype.forEach.call(p.querySelectorAll('.rt-hl'),function(m){
    var par=m.parentNode;while(m.firstChild)par.insertBefore(m.firstChild,m);par.removeChild(m);
  });
  p.normalize();
  RT.list.forEach(rtWrap);
}
function rtAdd(s,e){
  var keep=[];
  RT.list.forEach(function(m){
    if(m.e<=s||m.s>=e)return keep.push(m);
    if(m.s<s)keep.push({id:rtId(),s:m.s,e:s,t:m.t,c:m.c});
    if(m.e>e)keep.push({id:rtId(),s:e,e:m.e,t:m.t,c:m.c});
  });
  var u=RT.pick==='u';
  keep.push({id:rtId(),s:s,e:e,t:u?'u':'c',c:u?0:RT.pick});
  RT.list=keep;rtSave();rtRender();
}
function rtApply(){
  if(!RT.on||!RT.page||rr.hidden||RT.tx.cur)return;
  var sel=getSelection();
  if(!sel.rangeCount||sel.isCollapsed)return;
  var rg=sel.getRangeAt(0);
  if(!RT.page.contains(rg.commonAncestorContainer))return;
  var s=rtOff(rg.startContainer,rg.startOffset),e=rtOff(rg.endContainer,rg.endOffset);
  if(e<=s)return;
  rtAdd(s,e);sel.removeAllRanges();hap('tap');
}

/* ---------- الشريط ---------- */
function rrDraw(){
  rr.innerHTML='';
  $('fdView').classList.toggle('rr-on',RT.on);
  function tool(cls,html,label,fn){var b=btn(rr,cls,html,fn);b.title=label;b.setAttribute('aria-label',label);return b;}

  tool(RT.on?'on':'',ic(RI.mark),wt('تلوين','Surligner','Highlight'),function(){
    if(RT.tx.cur)return toast(wt('أوقف الترجمة لاستعمال التلوين','Désactivez la traduction','Turn off translation to highlight'));
    RT.on=!RT.on;RT.pop='';hap('tap');rrDraw();
  });
  if(RT.on){
    [1,2,3,4].forEach(function(c){
      tool('dot c'+c+(RT.pick===c?' sel':''),'<i></i>',wt('لون','Couleur','Color')+' '+c,function(){RT.pick=c;rrDraw();});
    });
    tool('ul'+(RT.pick==='u'?' sel':''),'U',wt('خط تحتي','Souligner','Underline'),function(){RT.pick='u';rrDraw();});
    tool('',ic(RI.erase),wt('مسح كل التلوين','Tout effacer','Clear all'),function(){
      if(!RT.list.length)return;
      if(!confirm(wt('مسح كل التلوين في هذا الدرس؟','Effacer tout le surlignage ?','Clear all highlights in this lesson?')))return;
      RT.list=[];rtSave();rtRender();hap('tap');
    });
  }
  el(rr,'span','rr-sep');

  tool(RT.pop==='fs'?'on':'','Aa',wt('حجم الخط','Taille du texte','Text size'),function(e){
    e.stopPropagation();RT.pop=RT.pop==='fs'?'':'fs';hap('tap');rrDraw();
  });
  tool((RT.tx.cur||RT.pop==='tr'?'on':'')+(RT.busy?' spin':''),ic(RI.tr)+(RT.tx.cur?'<span class="rrtl">'+esc(RT.tx.cur)+'</span>':''),wt('ترجمة','Traduire','Translate'),function(e){
    e.stopPropagation();
    if(RT.busy)return;
    RT.pop=RT.pop==='tr'?'':'tr';hap('tap');rrDraw();
  }).disabled=RT.busy;
  rrPopDraw();
}
function rrFs(n){
  RT.fs=Math.max(80,Math.min(180,n));set('rt_fs',String(RT.fs));
  if(RT.page)RT.page.style.fontSize=RT.fs+'%';
  rrPopDraw();
}
function rrPopDraw(){
  rrPop.innerHTML='';rrPop.hidden=!RT.pop;
  if(!RT.pop)return;
  if(RT.pop==='tr'){
    TRL.forEach(function(x){
      btn(rrPop,RT.tx.cur===x[0]?'on':'',esc(x[1]),function(e){e.stopPropagation();hap('tap');rrTr(x[0]);});
    });
    if(RT.tx.cur)btn(rrPop,'',esc(wt('الأصل','Original','Original')),function(e){e.stopPropagation();hap('tap');rrTr('');});
  }else{
    btn(rrPop,'','A+',function(e){e.stopPropagation();rrFs(RT.fs+10);});
    el(rrPop,'div','pct',RT.fs+'%');
    btn(rrPop,'','A−',function(e){e.stopPropagation();rrFs(RT.fs-10);});
  }
}
function rrPlace(){
  var pane=$('fdView');if(!pane||pane.hidden)return;
  var r=pane.getBoundingClientRect();
  var rtl=getComputedStyle(pane).direction==='rtl';
  var off=rtl?(window.innerWidth-r.right):r.left;
  var v=Math.max(0,Math.round(off))+8+'px';
  rr.style.setProperty('--rro',v);
  rrPop.style.setProperty('--rro',v);
}
function rrSync(){
  var show=!!RT.page&&RT.page.isConnected&&!$('fdView').hidden&&$('p-feed').classList.contains('on');
  rr.hidden=!show;
  if(show)rrPlace();
  if(!show){RT.pop='';rrPop.hidden=true;}
}
function rrMount(){
  var v=$('fdView'),page=v.querySelector('.ws-page'),title=v.querySelector('.fd-rtitle');
  if(!page||!title){RT.page=null;return rrSync();}
  if(page.dataset.rt)return rrSync();
  page.dataset.rt='1';
  RT.page=page;RT.title=title;RT.on=false;RT.pop='';RT.busy=false;
  RT.tx={nodes:null,orig:[],cache:{},cur:''};
  RT.key='rt_'+rtHash(title.textContent+'|'+page.textContent.length);
  RT.list=rtLoad(RT.key);
  page.style.fontSize=RT.fs+'%';
  if(RT.list.length)rtRender();
  rrDraw();rrSync();
}

(function(){
  function later(ms){clearTimeout(RT.t);RT.t=setTimeout(rtApply,ms);}
  document.addEventListener('pointerdown',function(){RT.down=true;clearTimeout(RT.t);});
  document.addEventListener('pointercancel',function(){RT.down=false;if(RT.on)later(450);});
  document.addEventListener('pointerup',function(e){RT.down=false;if(RT.on)later(e.pointerType==='mouse'?10:450);});
  document.addEventListener('selectionchange',function(){if(RT.on&&!RT.down)later(650);});
  document.addEventListener('click',function(e){
    var m=e.target.closest&&e.target.closest('.rt-hl');
    if(m&&RT.on&&RT.page&&RT.page.contains(m)&&getSelection().isCollapsed){
      RT.list=RT.list.filter(function(h){return String(h.id)!==m.dataset.id;});
      rtSave();rtRender();hap('tap');
    }
    if(RT.pop&&!e.target.closest('#rr,.rr-pop')){RT.pop='';rrDraw();}
  });
  new MutationObserver(rrMount).observe($('fdView'),{childList:true,attributes:true,attributeFilter:['hidden']});
  new MutationObserver(rrSync).observe($('p-feed'),{attributes:true,attributeFilter:['class']});
  new MutationObserver(function(){setTimeout(rrPlace,60);}).observe(document.documentElement,{attributes:true,attributeFilter:['dir','lang','data-theme']});
  window.addEventListener('resize',rrPlace);
})();
`;