/* reader-tools.js : أدوات القراءة في قارئ Feed — تلوين وخط تحتي (محفوظ لكل درس) وتغيير حجم الخط. */

export const RT_CSS = String.raw`
.rt-hl{color:inherit;border-radius:3px;padding:0 1px}
.rt-c1{background:rgba(250,204,21,.45)}
.rt-c2{background:rgba(74,222,128,.4)}
.rt-c3{background:rgba(96,165,250,.4)}
.rt-c4{background:rgba(244,114,182,.4)}
.rt-u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;text-decoration-color:#ef4444}
.rt-hl{cursor:pointer}
.rt-bar{position:fixed;z-index:45;display:flex;align-items:center;gap:6px;padding:6px 8px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 30px -10px rgba(0,0,0,.4);animation:fade .15s}
.rt-bar button{width:26px;height:26px;min-width:26px;padding:0;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font-size:13px;font-weight:700}
.rt-bar .b1{background:#facc15}.rt-bar .b2{background:#4ade80}.rt-bar .b3{background:#60a5fa}.rt-bar .b4{background:#f472b6}
.rt-bar .bu{background:var(--soft);text-decoration:underline;text-decoration-color:#ef4444;text-decoration-thickness:2px}
.rt-bar .bx{background:var(--soft)}
.rt-bar .bx svg{width:13px;height:13px}
.rt-fs{display:inline-flex;gap:2px;border:1px solid var(--line);border-radius:8px;padding:2px;margin-inline-end:8px}
.rt-fs button{border:0;border-radius:6px;padding:4px 9px;font-size:12px;font-weight:700;background:transparent}
`;

export const RT_JS = String.raw`
/* ===== أدوات القراءة ===== */
var RT={page:null,key:'',list:[],mk:null,bar:null,t:0};

function rtLoad(k){try{return JSON.parse(get(k)||'[]');}catch(e){return [];}}
function rtSave(){set(RT.key,JSON.stringify(RT.list));}
function rtHash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return String(h);}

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
  p.dataset.ver=String((Number(p.dataset.ver)||0)+1);
}

function rtHide(){if(RT.bar)RT.bar.hidden=true;}
function rtBusy(){return !!document.querySelector('#fdView .fd-tr button.on');}

/* مجال التحديد الحالي: من التحديد أو من النص الملوّن المضغوط */
function rtSpan(){
  var sel=window.getSelection();
  if(sel&&sel.rangeCount&&!sel.isCollapsed){
    var rg=sel.getRangeAt(0);
    if(!RT.page.contains(rg.commonAncestorContainer))return null;
    var s=rtOff(rg.startContainer,rg.startOffset),e=rtOff(rg.endContainer,rg.endOffset);
    return e>s?{s:s,e:e,rect:rg.getBoundingClientRect()}:null;
  }
  if(RT.mk&&document.contains(RT.mk)){
    var r=document.createRange();r.selectNodeContents(RT.mk);
    var s2=rtOff(r.startContainer,r.startOffset),e2=rtOff(r.endContainer,r.endOffset);
    return {s:s2,e:e2,rect:RT.mk.getBoundingClientRect()};
  }
  return null;
}
function rtApply(type,c){
  var sp=rtSpan();if(!sp)return;
  RT.list=RT.list.filter(function(h){return h.e<=sp.s||h.s>=sp.e;});
  if(type){RT.list.push({id:Date.now()+Math.random(),s:sp.s,e:sp.e,t:type,c:c||1});}
  rtSave();
  var sel=window.getSelection();if(sel)sel.removeAllRanges();
  RT.mk=null;rtHide();rtRender();hap('tap');
}
function rtShow(){
  if(!RT.page||rtBusy())return rtHide();
  var sp=rtSpan();
  if(!sp)return rtHide();
  var b=RT.bar;b.hidden=false;
  var w=b.offsetWidth,h=b.offsetHeight,r=sp.rect;
  var top=r.top-h-8;if(top<8)top=r.bottom+8;
  var left=r.left+r.width/2-w/2;
  left=Math.max(8,Math.min(left,innerWidth-w-8));
  b.style.top=top+'px';b.style.left=left+'px';
}
function rtBar(){
  var b=document.createElement('div');b.className='rt-bar';b.hidden=true;b.dir='ltr';
  [1,2,3,4].forEach(function(c){
    var x=document.createElement('button');x.className='b'+c;
    x.setAttribute('aria-label','color '+c);x.onclick=function(){rtApply('c',c);};b.appendChild(x);
  });
  var u=document.createElement('button');u.className='bu';u.textContent='U';u.onclick=function(){rtApply('u');};b.appendChild(u);
  var x=document.createElement('button');x.className='bx';x.innerHTML=ic(I.x);
  x.title=wt('مسح','Effacer','Clear');x.onclick=function(){rtApply('');};b.appendChild(x);
  b.addEventListener('mousedown',function(e){e.preventDefault();});
  b.addEventListener('touchstart',function(e){e.preventDefault();},{passive:false});
  document.body.appendChild(b);
  RT.bar=b;
}

function rtMount(v){
  var page=v.querySelector('.ws-page'),title=v.querySelector('.fd-rtitle'),rt=v.querySelector('.fd-rtop'),pr=rt&&rt.querySelector('#fdPrint');
  if(!page||!title||!rt||!pr||page.dataset.rt)return;
  page.dataset.rt='1';
  if(!RT.bar)rtBar();
  RT.page=page;RT.mk=null;rtHide();
  RT.key='rt_'+rtHash(title.textContent+'|'+page.textContent.length);
  RT.list=rtLoad(RT.key);
  if(RT.list.length)rtRender();

  /* حجم الخط */
  var fs=Number(get('rt_fs'))||100,g=document.createElement('div');
  g.className='rt-fs';g.dir='ltr';
  function setFs(n){fs=Math.max(80,Math.min(180,n));set('rt_fs',String(fs));page.style.fontSize=fs+'%';}
  btn(g,'','A−',function(){setFs(fs-10);}).title=wt('تصغير الخط','Réduire','Smaller');
  btn(g,'','A+',function(){setFs(fs+10);}).title=wt('تكبير الخط','Agrandir','Larger');
  rt.insertBefore(g,pr);
  setFs(fs);
}

(function(){
  var tmr;
  document.addEventListener('selectionchange',function(){
    clearTimeout(tmr);tmr=setTimeout(function(){
      var sel=window.getSelection();
      if(sel&&sel.isCollapsed&&!(RT.mk&&document.contains(RT.mk)))return rtHide();
      rtShow();
    },180);
  });
  function down(e){if(!e.target.closest('.rt-bar'))RT.mk=null;}
  document.addEventListener('mousedown',down);
  document.addEventListener('touchstart',down,{passive:true});
  document.addEventListener('click',function(e){
    var m=e.target.closest&&e.target.closest('.rt-hl');
    if(!m||!RT.page||!RT.page.contains(m))return;
    var sel=window.getSelection();
    if(sel&&!sel.isCollapsed)return;
    RT.mk=m;rtShow();
  });
  document.addEventListener('scroll',function(){rtHide();},true);
  new MutationObserver(function(){rtMount($('fdView'));if($('fdView').hidden)rtHide();}).observe($('fdView'),{childList:true,attributes:true,attributeFilter:['hidden']});
})();
`;