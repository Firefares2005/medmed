/* library-page.js : تبويب مكتبتي (حفظ الإضافات، الدروس، الخرائط، الملفات، والمصادر) */
export const LIB_CSS = String.raw`
#p-lib .wrap{max-width:1280px;padding-top:16px}
.lib-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.lib-head h1{margin:0;display:flex;align-items:center;gap:10px}
.lib-bar{position:sticky;top:0;z-index:5;background:var(--bg);display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 0;margin-top:6px;border-bottom:1px solid var(--line)}
.lib-bar .sbox{flex:1 1 240px;max-width:none}
.lib-bar .sbox input{border-radius:8px;height:36px}
.lib-tabs{flex:1 1 100%;display:flex;flex-wrap:nowrap;gap:2px;margin:0;overflow-x:auto;scrollbar-width:none}
.lib-tabs::-webkit-scrollbar{display:none}
.lib-tabs button{flex:none;border:0;background:transparent;color:var(--mut);font-size:12.5px;font-weight:600;padding:6px 12px}
.lib-tabs button.on{background:var(--soft);color:var(--ink)}
.lib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;margin-top:16px}
.lib-card{position:relative;display:flex;flex-direction:column;align-items:stretch;text-align:start;padding:0;border-radius:12px!important;overflow:hidden;min-width:0}
.lib-card:hover{border-color:var(--mut)}
.lib-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--line);background:var(--card);color:var(--mut);border-radius:999px;padding:4px 9px;font-size:12px;font-weight:600;flex:none;transition:transform .2s var(--spring),color .2s,border-color .2s,background-color .2s}
.lib-btn svg{width:14px;height:14px}
.lib-btn.on{color:var(--ink);border-color:var(--ink);background:var(--soft)}
.lib-btn.on svg{fill:currentColor}
.lib-btn.ico{padding:5px;width:28px;height:28px;border-radius:50%}
.lib-kind{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--soft);color:var(--ink)}
@media(max-width:700px){
  .lib-bar{position:static}
  .lib-grid{grid-template-columns:1fr;gap:8px}
  .lib-card{flex-direction:row;min-height:96px}
}
`;

export const LIB_HTML = String.raw`
<div class="wrap">
  <div class="lib-head">
    <h1><span id="libTitle"></span> <span class="badge" id="libCnt">0</span></h1>
  </div>
  <div class="lib-bar">
    <div class="sbox" id="libSb">
      <svg viewBox="0 0 24 24"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3"/></svg>
      <input type="search" id="libQ" dir="auto" autocomplete="off">
      <button class="x" id="libClr" type="button" hidden></button>
    </div>
    <div class="lib-tabs" id="libTabs"></div>
  </div>
  <div class="lib-grid" id="libGrid"></div>
</div>
`;

export const LIB_JS = String.raw`
/* ========== مكتبتي ========== */
var LIB={items:[],filter:'all',q:'',loaded:false,loading:false,busy:{}};
var LIB_BM='M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z';
function lt(a,f,e){return tr({ar:a,fr:f,en:e});}
function libCacheSave(){try{localStorage.setItem('lib_items_v1',JSON.stringify(LIB.items));}catch(e){}}
function libCacheRead(){try{var r=JSON.parse(localStorage.getItem('lib_items_v1')||'[]');return Array.isArray(r)?r:[];}catch(e){return [];}}
LIB.items=libCacheRead();

function libIsSaved(kind,refId){
  var k=String(kind||''),id=String(refId||'');
  return LIB.items.some(function(x){return x.kind===k&&String(x.ref_id)===id;});
}
function libSyncBtns(){
  all('.lib-btn[data-lib-k]',function(b){
    var on=libIsSaved(b.dataset.libK,b.dataset.libId);
    b.classList.toggle('on',on);
    var sp=b.querySelector('.lib-lbl');
    if(sp)sp.textContent=on?lt('محفوظ','Enregistré','Saved'):lt('حفظ','Enregistrer','Save');
    var ttl=on?lt('إزالة من مكتبتي','Retirer de ma bibliothèque','Remove from library'):lt('حفظ في مكتبتي','Enregistrer dans ma bibliothèque','Save to library');
    b.title=ttl;b.setAttribute('aria-label',ttl);
  });
}
function libLoad(force){
  if(LIB.loading)return Promise.resolve(LIB.items);
  if(LIB.loaded&&!force)return Promise.resolve(LIB.items);
  LIB.loading=true;
  return post('/api/lib',{act:'list'}).then(function(r){
    LIB.loading=false;LIB.loaded=true;
    LIB.items=Array.isArray(r.items)?r.items:[];
    libCacheSave();libSyncBtns();
    if($('p-lib')&&$('p-lib').classList.contains('on'))libDraw();
    return LIB.items;
  }).catch(function(){
    LIB.loading=false;
    if(!LIB.items.length)LIB.items=libCacheRead();
    libSyncBtns();
    return LIB.items;
  });
}
function libToggle(item){
  if(!item||!item.kind||!item.ref_id)return;
  var key=item.kind+':'+item.ref_id;
  if(LIB.busy[key])return;
  LIB.busy[key]=1;
  var payload={
    act:'toggle',
    kind:String(item.kind),
    ref_id:String(item.ref_id),
    title:String(item.title||'').slice(0,200),
    sub:String(item.sub||'').slice(0,200),
    cover:String(item.cover||'').slice(0,500),
    url:String(item.url||'').slice(0,1000),
    meta:item.meta||{}
  };
  return post('/api/lib',payload).then(function(r){
    delete LIB.busy[key];
    if(r.saved&&r.item){
      LIB.items=LIB.items.filter(function(x){return !(x.kind===payload.kind&&String(x.ref_id)===payload.ref_id);});
      LIB.items.unshift(r.item);
      toast(lt('تم الحفظ في مكتبتي','Enregistré dans ma bibliothèque','Saved to My Library'));
    }else{
      LIB.items=LIB.items.filter(function(x){return !(x.kind===payload.kind&&String(x.ref_id)===payload.ref_id);});
      toast(lt('تمت الإزالة من مكتبتي','Retiré de ma bibliothèque','Removed from My Library'));
    }
    libCacheSave();libSyncBtns();
    if($('p-lib')&&$('p-lib').classList.contains('on'))libDraw();
  }).catch(function(){
    delete LIB.busy[key];
    toast(T.fail);
  });
}
function libMakeBtn(item,withLabel){
  var b=document.createElement('button');
  b.type='button';
  b.className='lib-btn'+(withLabel?'':' ico');
  b.dataset.libK=String(item.kind||'');
  b.dataset.libId=String(item.ref_id||'');
  b.innerHTML=ic(LIB_BM)+(withLabel?'<span class="lib-lbl"></span>':'');
  b.onclick=function(e){e.stopPropagation();hap('tap');libToggle(item);};
  var on=libIsSaved(item.kind,item.ref_id);
  b.classList.toggle('on',on);
  var sp=b.querySelector('.lib-lbl');
  if(sp)sp.textContent=on?lt('محفوظ','Enregistré','Saved'):lt('حفظ','Enregistrer','Save');
  var ttl=on?lt('إزالة من مكتبتي','Retirer de ma bibliothèque','Remove from library'):lt('حفظ في مكتبتي','Enregistrer dans ma bibliothèque','Save to library');
  b.title=ttl;b.setAttribute('aria-label',ttl);
  return b;
}
function libKindLabel(k){
  var m={
    plugin:lt('إضافة','Plugin','Plugin'),
    note:lt('درس','Cours','Lesson'),
    mindmap:lt('خريطة','Carte','Mind map'),
    media:lt('ملف','Fichier','File'),
    feed:lt('منشور','Publication','Post'),
    file:lt('مرفق','Pièce jointe','Attachment'),
    resource:lt('مصدر','Ressource','Resource')
  };
  return m[k]||lt('عنصر','Élément','Item');
}
function libKindIcon(k){
  if(k==='plugin')return 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4';
  if(k==='mindmap')return I.map;
  if(k==='media'||k==='file')return 'M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5';
  if(k==='resource')return I.globe;
  return I.doc;
}
function libOpenItem(it){
  var k=it.kind;
  if(k==='plugin'){
    pane('plug');
    ready.then(function(){
      var builtin=PLUGINS.filter(function(x){return x.id===it.ref_id;})[0];
      if(builtin){plgOpen(builtin);return;}
      var m=it.meta||{};
      plgOpen({id:it.ref_id,name:it.title,descr:it.sub||'',icon:m.icon||'puzzle',tag:m.tag||'',uid:m.uid||0,author:m.author||'',photo:m.photo||'',status:'approved'});
    });
    return;
  }
  if(k==='note'||k==='mindmap'||k==='media'||k==='feed'){
    pane('feed');
    ready.then(function(){fdOpen(it.ref_id);});
    return;
  }
  if(it.url){
    if(typeof TW!=='undefined'&&TW&&TW.initData&&!/^\//.test(it.url))TW.openLink(it.url);
    else window.open(it.url,'_blank','noopener,noreferrer');
  }
}
function libDraw(){
  var g=$('libGrid'),tb=$('libTabs');if(!g||!tb)return;
  tb.innerHTML='';g.innerHTML='';
  var tabs=[
    ['all',lt('الكل','Tout','All')],
    ['plugin',lt('الإضافات','Plugins','Plugins')],
    ['note',lt('الدروس','Cours','Lessons')],
    ['mindmap',lt('الخرائط','Cartes','Mind maps')],
    ['files',lt('الملفات','Fichiers','Files')],
    ['resource',lt('المصادر','Ressources','Resources')]
  ];
  tabs.forEach(function(t){
    btn(tb,LIB.filter===t[0]?'on':'',esc(t[1]),function(){LIB.filter=t[0];libDraw();});
  });
  var q=norm(LIB.q);
  var rows=LIB.items.filter(function(it){
    var F=LIB.filter;
    if(F==='plugin'&&it.kind!=='plugin')return false;
    if(F==='note'&&it.kind!=='note'&&it.kind!=='feed')return false;
    if(F==='mindmap'&&it.kind!=='mindmap')return false;
    if(F==='files'&&it.kind!=='media'&&it.kind!=='file')return false;
    if(F==='resource'&&it.kind!=='resource')return false;
    return !q||norm([it.title,it.sub,libKindLabel(it.kind)].join(' ')).indexOf(q)>=0;
  });
  $('libCnt').textContent=String(LIB.items.length);
  if(!rows.length){
    el(g,'p','mut none',esc(LIB.items.length?T.none:lt('مكتبتك فارغة — اضغط زر الحفظ على أي إضافة أو منشور أو ملف أو مصدر لإضافته هنا','Votre bibliothèque est vide — cliquez sur Enregistrer sur n’importe quel élément','Your library is empty — click Save on any plugin, post, file or resource')));
    return;
  }
  rows.forEach(function(it,i){
    var cov=it.cover?'<img src="'+esc(it.cover)+'" alt="" loading="lazy">':ic(libKindIcon(it.kind));
    var c=btn(g,'ux-card lib-card',
      '<div class="ux-cov">'+cov+'</div>'+
      '<div class="ux-body"><b dir="auto">'+esc(it.title)+'</b>'+
      '<div class="ux-sub" dir="auto">'+esc(it.sub||libKindLabel(it.kind))+'</div>'+
      '<div class="ux-meta"><span class="lib-kind">'+esc(libKindLabel(it.kind))+'</span><span class="end"></span></div></div>',
      function(){hap('tap');libOpenItem(it);});
    c.style.setProperty('--i',Math.min(i,12));
    var end=c.querySelector('.end');
    end.appendChild(libMakeBtn({kind:it.kind,ref_id:it.ref_id,title:it.title,sub:it.sub,cover:it.cover,url:it.url,meta:it.meta},false));
  });
}
function libShow(){
  libDraw();
  libLoad(true);
}
function libLang(){
  if($('libTitle'))$('libTitle').textContent=lt('مكتبتي','Ma bibliothèque','My library');
  if($('libQ'))$('libQ').placeholder=T.search;
  if($('libClr')){$('libClr').innerHTML=ic(I.x);$('libClr').setAttribute('aria-label',T.clear);}
  libSyncBtns();
  if($('p-lib')&&$('p-lib').classList.contains('on'))libDraw();
}
(function(){
  var q=$('libQ'),clr=$('libClr');
  if(q)q.oninput=function(){LIB.q=q.value;if(clr)clr.hidden=!LIB.q;libDraw();};
  if(clr)clr.onclick=function(){LIB.q='';q.value='';clr.hidden=true;libDraw();q.focus();};
})();
`;
