/* ui-clean.js : تصميم منظم لتبويبتي Workspace و Feed. يُدمج بعد WS و FEED فيستبدل دوال العرض فقط، والمنطق و API كما هي */

export const UI_CSS = String.raw`
#p-ws .wrap,#p-feed .wrap{max-width:1280px;padding-top:16px}
.ux-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ux-head .wsh,.ux-head .fdh{margin:0}
.ux-head .hi{display:none!important}
.ux-acts{display:flex;gap:8px}
.ux-bar{position:sticky;top:0;z-index:5;background:var(--bg);display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 0;margin-top:6px;border-bottom:1px solid var(--line)}
.ux-bar .sbox{flex:1 1 240px;max-width:none}
.ux-bar .sbox input{border-radius:8px;height:36px}
.ux-bar select,.ux-btn{height:36px;border:1px solid var(--line);border-radius:8px!important;background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;padding:0 10px}
.ux-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:36px}
.ux-btn svg{width:15px;height:15px}
#p-ws .wsf,#p-feed .fd-modes{flex:1 1 100%;display:flex;flex-wrap:nowrap;gap:2px;margin:0;overflow-x:auto;scrollbar-width:none}
#p-ws .wsf button,#p-feed .fd-modes button{flex:none;border:0;background:transparent;color:var(--mut);font-size:12.5px;font-weight:600;padding:6px 12px}
#p-ws .wsf button.on,#p-feed .fd-modes button.on{background:var(--soft);color:var(--ink)}
#p-ws .ws-fstrip{display:flex;flex-wrap:nowrap;gap:6px;margin:0;padding:0;border:0;background:none}
#p-feed .fd-fbar{display:contents}
#p-feed .fd-fbar select{flex:1 1 140px;max-width:none}
#p-ws .ws-grid,#p-feed .fd-grid{grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;margin-top:16px}
.ux-card{display:flex;flex-direction:column;align-items:stretch;text-align:start;padding:0;border-radius:12px!important;overflow:hidden;min-width:0}
.ux-card:hover{border-color:var(--mut)}
.ux-cov{height:112px;background:var(--soft);display:grid;place-items:center;border-bottom:1px solid var(--line);color:var(--mut)}
.ux-cov img{width:100%;height:112px;object-fit:cover;display:block}
.ux-cov svg{width:26px;height:26px;stroke-width:1.5}
.ux-body{padding:11px 12px;display:flex;flex-direction:column;gap:6px;min-width:0;border-inline-start:3px solid transparent;flex:1}
.ux-body b{font-size:14px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ux-sub,.ux-meta span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ux-sub{font-size:12px;color:var(--mut)}
.ux-meta{display:flex;align-items:center;gap:8px;margin-top:auto;font-size:11.5px;color:var(--mut);min-width:0}
.ux-meta .end{margin-inline-start:auto;display:inline-flex;align-items:center;gap:4px;flex:none}
.ux-meta svg{width:12px;height:12px}
/* المحرر: مساحة أوسع */
#p-ws .ws-scroll{padding:10px 10px 32px}
#p-ws .ws-sheet{max-width:1080px;border-radius:10px;padding:20px clamp(14px,4vw,48px) 40px;box-shadow:none}
#p-ws .ws-page{min-height:60vh}
#p-ws .ws-tb{width:max-content;max-width:100%;margin:0 auto}
.ws-callout>span:first-child{display:none}
#p-ws .ws-page img{max-width:100%;border-radius:8px}
#p-ws .ws-page table{display:block;overflow-x:auto}
#p-ws .ws-page li{margin:3px 0}
.ux-file{display:inline-flex;align-items:center;gap:7px;min-width:0;font-weight:600}
.ux-file span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:700px){
  .ux-acts{width:100%}.ux-acts button{flex:1;justify-content:center}
  .ux-bar{position:static}
  #p-ws .ws-fstrip{flex:1 1 100%}
  #p-ws .ws-fstrip select{flex:1;min-width:0}
  #p-ws .ws-grid,#p-feed .fd-grid{grid-template-columns:1fr;gap:8px}
  .ux-card{flex-direction:row;min-height:96px}
  .ux-cov{width:88px;flex:none;height:auto;border-bottom:0;border-inline-end:1px solid var(--line)}
  .ux-cov img{height:100%}
}
`;

export const UI_JS = String.raw`
/* ===== واجهة منظمة (تستبدل دوال العرض) ===== */
var UXI={note:'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6',folder:'M3 6h6l2 3h10v11H3z',edit:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',down:'M12 3v12M7 10l5 5 5-5M4 21h16'};

function toast(m){
  var t=$('toast'),s=String(m);
  s=s.indexOf('🔥')===0?wt('متتالية: ','Série : ','Streak: ')+s.slice(2).trim():s.replace(/[\u2300-\u27BF\uD800-\uDFFF\uFE0F]/g,'').trim();
  t.textContent=s||wt('تم','Terminé','Done');t.classList.add('on');
  clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);
}

(function(){
  function bar(wrap,head){
    var h=document.createElement('div'),b=document.createElement('div');
    h.className='ux-head';b.className='ux-bar';
    wrap.insertBefore(h,wrap.firstChild);h.appendChild(head);wrap.insertBefore(b,h.nextSibling);
    return {head:h,bar:b};
  }
  var w=bar($('wsHome').firstElementChild,document.querySelector('#wsHome .wsh'));
  var acts=el(w.head,'div','ux-acts');acts.appendChild($('wsNew'));acts.appendChild($('wsNewMedia'));
  var old=document.querySelector('#wsHome .wst');
  ['wsSb','wsFolders','wsFilters'].forEach(function(id){w.bar.appendChild($(id));});
  old.remove();
  var f=bar($('fdList').firstElementChild,document.querySelector('#fdList .fdh'));
  var tools=document.querySelector('#fdList .fd-tools');
  f.bar.appendChild($('fdSb'));f.bar.appendChild($('fdFbar'));
  var clr=btn(f.bar,'ux-btn',ic(I.x),function(){FD.fid=FD.dept=FD.sid=FD.lid='';$('fdFac').value='';fdFillDepts();fdFetch();});
  clr.title='Reset';clr.setAttribute('aria-label','Reset filters');
  f.bar.appendChild($('fdModes'));tools.remove();
  /* إزالة الرموز من قائمة الإدراج */
  new MutationObserver(function(){
    all('#wsTbWrap .ws-mi',function(b){var n=b.firstChild;if(n&&n.nodeType===3){var s=n.nodeValue.replace(/^[^\p{L}\p{N}]+/u,'');if(s!==n.nodeValue)n.nodeValue=s;}});
  }).observe($('wsTbWrap'),{childList:true,subtree:true});
})();

function uxSelect(box,list,value,fn){
  var s=el(box,'select','');
  list.forEach(function(o){var x=document.createElement('option');x.value=o[0];x.textContent=o[1];s.appendChild(x);});
  s.value=value;s.onchange=function(){fn(s.value);};return s;
}
function uxIcon(box,path,title,fn){
  var b=btn(box,'ux-btn',ic(path),fn);b.title=title;b.setAttribute('aria-label',title);return b;
}

function wsDrawFolders(){
  var box=$('wsFolders');box.innerHTML='';
  var counts={};
  WS.list.forEach(function(n){var f=Number(n.folder_id)||0;counts[f]=(counts[f]||0)+1;});
  var opts=[['all',wt('كل المجلدات','Tous les dossiers','All folders')+' ('+WS.list.length+')'],['0',wt('بدون مجلد','Sans dossier','Unfiled')+' ('+(counts[0]||0)+')']];
  WS.folders.forEach(function(f){opts.push([String(f.id),f.name+' ('+(counts[f.id]||0)+')']);});
  uxSelect(box,opts,String(WS.folder),function(v){WS.folder=v==='all'?v:Number(v);wsDrawList();});
  var cur=WS.folders.filter(function(f){return f.id===WS.folder;})[0];
  if(cur){
    uxIcon(box,UXI.edit,wt('تعديل الاسم','Renommer','Rename'),function(){
      var nm=prompt(wt('اسم المجلد:','Nom du dossier :','Folder name:'),cur.name);
      if(!nm||!nm.trim())return;
      wsApi({act:'folder_save',id:cur.id,name:nm.trim(),icon:cur.icon||'📁'}).then(function(){wsShow();toast('✅');}).catch(function(){toast(T.fail);});
    });
    uxIcon(box,WI.trash,wt('حذف المجلد','Supprimer','Delete'),function(){
      if(!confirm(wt('حذف المجلد؟ (ستبقى الدروس محفوظة)','Supprimer ce dossier ?','Delete this folder?')))return;
      wsApi({act:'folder_delete',id:cur.id}).then(function(){WS.folder='all';wsShow();toast('✅');}).catch(function(){toast(T.fail);});
    });
  }
  uxIcon(box,I.plus,wt('مجلد جديد','Nouveau dossier','New folder'),function(){
    var nm=prompt(wt('اسم المجلد الجديد:','Nom du nouveau dossier :','New folder name:'));
    if(!nm||!nm.trim())return;
    wsApi({act:'folder_save',name:nm.trim(),icon:'📁'}).then(function(r){
      if(r.folder){WS.folders.push(r.folder);WS.folder=r.folder.id;}
      wsDrawList();toast('✅');
    }).catch(function(){toast(T.fail);});
  });
}

function uxCard(g,n,i,sub,who,end,fn){
  var type=n.kind==='media'?WI.clip:n.kind==='mindmap'?I.map:UXI.note;
  var c=btn(g,'ux-card',
    '<div class="ux-cov">'+(n.cover?'<img src="'+esc(n.cover)+'" alt="" loading="lazy">':ic(type))+'</div>'+
    '<div class="ux-body"'+(n.color?' style="border-inline-start-color:'+esc(n.color)+'"':'')+'><b dir="auto">'+esc(n.title)+'</b>'+
    '<div class="ux-sub" dir="auto">'+esc(sub)+'</div><div class="ux-meta">'+who+'<span class="end">'+end+'</span></div></div>',
    function(){hap('tap');fn();});
  c.style.setProperty('--i',Math.min(i,12));
  return c;
}
function uxDate(n){return new Date(Number(n.updated)||Date.now()).toLocaleDateString(lang==='ar'?'ar-DZ':lang);}
function uxFiles(n){var c=Array.isArray(n.files)?n.files.length:0;return c?ic(WI.clip)+c:'';}

function wsDrawList(){
  wsDrawFolders();
  var g=$('wsGrid'),fb=$('wsFilters');fb.innerHTML='';g.innerHTML='';
  [['all',wt('الكل','Tout','All')],['note',wt('دروس مكتوبة','Cours écrits','Written')],['media',wt('ملفات ووسائط','Fichiers','Files')],['linked',wt('مرتبطة','Liés','Linked')],['free',wt('حرة','Libres','Free')]].forEach(function(t){
    btn(fb,WS.filter===t[0]?'on':'',esc(t[1]),function(){WS.filter=t[0];wsDrawList();});
  });
  var subjs={};
  WS.list.forEach(function(n){if(n.subject_name)subjs[n.subject_name]=1;});
  var opts=[['',wt('كل المواد','Tous modules','All subjects')]].concat(Object.keys(subjs).sort().map(function(s){return ['subj:'+s,s];}));
  uxSelect($('wsFolders'),opts,WS.filter.indexOf('subj:')===0?WS.filter:'',function(v){WS.filter=v||'all';wsDrawList();});

  var q=norm(WS.q);
  var rows=WS.list.filter(function(n){
    var k=n.kind||'note',F=WS.filter,linked=!!(n.lesson_id||n.subject_id);
    if(WS.folder!=='all'&&(Number(n.folder_id)||0)!==WS.folder)return false;
    if((F==='note'||F==='media')&&k!==F)return false;
    if(F==='linked'&&!linked)return false;
    if(F==='free'&&linked)return false;
    if(F.indexOf('subj:')===0&&n.subject_name!==F.slice(5))return false;
    return !q||norm([n.title,n.subject_name,n.lesson_name,wsStrip(n.preview)].join(' ')).indexOf(q)>=0;
  });
  if(!rows.length){el(g,'p','mut none',esc(WS.list.length?T.none:wt('لا توجد مشاريع بعد','Aucun projet','No projects yet')));return;}
  rows.forEach(function(n,i){
    var sub=[n.subject_name,n.lesson_name].filter(Boolean).join(' › ')||wt('مشروع حر','Projet libre','Free project');
    uxCard(g,n,i,sub,'<span>'+esc(uxDate(n))+'</span>',uxFiles(n)+ic(n.is_public?WI.globe:WI.lock),function(){wsOpen(n.id);});
  });
}

function fdDrawGrid(){
  var g=$('fdGrid');g.innerHTML='';
  var q=norm(FD.q);
  var rows=FD.list.filter(function(n){
    return !q||norm([n.title,n.author,n.faculty_name,n.subject_name,n.lesson_name,wsStrip(n.preview)].join(' ')).indexOf(q)>=0;
  });
  if(!rows.length){el(g,'p','mut none',esc(wt('لا توجد منشورات مطابقة','Aucune publication','No matching posts')));return;}
  rows.forEach(function(n,i){
    var sub=n.subject_name||n.lesson_name||wt('حر','Libre','Free');
    var c=uxCard(g,n,i,sub,fdAv(n.author,n.photo)+'<span dir="auto">'+esc(n.author||'?')+'</span>',uxFiles(n),function(){fdOpen(n.id);});
    var k=n.kind==='mindmap'?'mindmap':n.kind==='media'?'media':'note';
    if(typeof libMakeBtn==='function')c.querySelector('.end').appendChild(libMakeBtn({kind:k,ref_id:String(n.id),title:n.title,sub:sub,cover:n.cover||''},false));
  });
}

function wsDrawFolderSel(){
  var s=$('wsFolder');s.innerHTML='';
  [{id:0,name:wt('بدون مجلد','Sans dossier','No folder')}].concat(WS.folders).forEach(function(f){
    var o=document.createElement('option');o.value=String(f.id);o.textContent=f.name;s.appendChild(o);
  });
  s.value=String(Number(WS.cur.folder_id)||0);
}

function uxDl(url,nm){return '<a class="ws-dl" href="'+url+'" target="_blank" rel="noopener" download="'+nm+'">'+ic(UXI.down)+esc(wt('تحميل','Télécharger','Download'))+'</a>';}
function uxMedia(f){
  var m=String(f.mime||''),url=esc(f.url),nm=esc(f.name||'file');
  if(m.indexOf('image/')===0)return '<img src="'+url+'" alt="'+nm+'">';
  if(m.indexOf('audio/')===0)return '<audio controls src="'+url+'"></audio>';
  if(m.indexOf('video/')===0)return '<video controls src="'+url+'"></video>';
  return '';
}
function uxName(f){return '<span class="ux-file">'+ic(UXI.note)+'<span dir="auto">'+esc(f.name||'file')+'</span></span>';}

function wsDrawFiles(){
  var box=$('wsFileList');box.innerHTML='';
  (WS.cur.files||[]).forEach(function(f,idx){
    var item=el(box,'div','ws-fitem',uxMedia(f));
    var row=el(item,'div','ws-frow',uxName(f)+'<div style="display:flex;gap:6px;flex:none">'+uxDl(esc(f.url),esc(f.name||'file'))+'</div>');
    uxIcon(row.lastChild,I.x,wt('إزالة','Supprimer','Remove'),function(){WS.cur.files.splice(idx,1);wsDrawFiles();wsMarkDirty();});
  });
}

function fdFileBlock(f){
  return '<div class="fd-fitem">'+uxMedia(f)+'<div class="fd-fdoc">'+uxName(f)+uxDl(esc(f.url),esc(f.name||'file'))+'</div></div>';
}

/* ===== اللصق المنظم في المحرر ===== */
function pzInline(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');}
var PZ_UL=/^\s*(?:[•·▪●◦■□➢➤✓\uF0B7\uF0A7]\s*|[-–*o]\s+)/,PZ_OL=/^\s*(?:\d{1,3}|[٠-٩]{1,3})[.)\-]\s+/;

/* نص عادي (PDF أو ملف نصي) ← عناوين وقوائم وجداول وفقرات */
function pzText(text){
  var out='',para='',list='',rows=[],prev=0;
  function flushP(){if(para){out+='<p dir="auto">'+pzInline(para)+'</p>';para='';}}
  function flushL(){if(list){out+='</'+list+'>';list='';}}
  function flushT(){
    if(rows.length>1)out+='<table><tbody>'+rows.map(function(r,i){var t=i?'td':'th';return '<tr>'+r.map(function(c){return '<'+t+' dir="auto">'+pzInline(c.trim())+'</'+t+'>';}).join('')+'</tr>';}).join('')+'</tbody></table>';
    else if(rows.length)out+='<p dir="auto">'+pzInline(rows[0].join(' '))+'</p>';
    rows=[];
  }
  function flush(){flushP();flushL();flushT();}
  text.replace(/\r/g,'').split('\n').forEach(function(raw){
    var l=raw.trim(),m;
    if(!l){flush();return;}
    if(l.indexOf('\t')>0){flushP();flushL();rows.push(l.split('\t'));return;}
    flushT();
    if((m=l.match(/^(#{1,6})\s+(.*)/))){flush();var h=Math.min(m[1].length,3);out+='<h'+h+' dir="auto">'+pzInline(m[2])+'</h'+h+'>';return;}
    var kind=PZ_UL.test(l)?'ul':PZ_OL.test(l)?'ol':'';
    if(kind){flushP();if(list!==kind){flushL();out+='<'+kind+'>';list=kind;}out+='<li dir="auto">'+pzInline(l.replace(kind==='ul'?PZ_UL:PZ_OL,''))+'</li>';return;}
    flushL();
    if(l.length<60&&/[:：]$/.test(l)){flushP();out+='<h3 dir="auto">'+pzInline(l.slice(0,-1))+'</h3>';return;}
    /* دمج الأسطر المقطوعة */
    if(para&&(prev<45||/[.!?؟:]$/.test(para)))flushP();
    para=para?para+' '+l:l;prev=l.length;
  });
  flush();return out;
}

/* محتوى منسق (Word / مواقع) ← وسوم نظيفة فقط */
function pzHtml(html){
  var doc=new DOMParser().parseFromString(html,'text/html');
  function walk(node){
    var out='';
    Array.prototype.forEach.call(node.childNodes,function(n){
      if(n.nodeType===3){out+=esc(n.nodeValue.replace(/\s+/g,' '));return;}
      if(n.nodeType!==1)return;
      var t=n.tagName.toLowerCase();
      if(/^(script|style|meta|title|head|noscript|iframe|object|button|input|svg)$/.test(t))return;
      var st=n.getAttribute('style')||'';
      if(/mso-list:\s*ignore/i.test(st)){out+='• ';return;}
      if(t==='br'){out+='<br>';return;}
      if(t==='hr'){out+='<hr>';return;}
      if(t==='img'){var s=n.getAttribute('src')||'';if(/^https:\/\//i.test(s))out+='<img src="'+esc(s)+'" alt="">';return;}
      var inner=walk(n),text=inner.replace(/<[^>]+>|&nbsp;/g,'').trim();
      if(!text&&!/<(img|hr|td|th)/.test(inner)&&!/^(td|th)$/.test(t)){out+=/^(span|b|i|em|strong)$/.test(t)?inner:'';return;}
      if(/^h[1-6]$/.test(t)){var h=Math.min(Number(t[1]),3);out+='<h'+h+' dir="auto">'+inner+'</h'+h+'>';}
      else if(/^(ul|ol|li|table|tbody|thead|tr|blockquote)$/.test(t))out+='<'+t+(t==='li'?' dir="auto"':'')+'>'+inner+'</'+t+'>';
      else if(t==='td'||t==='th')out+='<'+t+' dir="auto">'+inner.replace(/<\/?p[^>]*>/g,' ').trim()+'</'+t+'>';
      else if(t==='a'){var u=n.getAttribute('href')||'';out+=/^https?:\/\//i.test(u)?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+inner+'</a>':inner;}
      else if(t==='strong'||(t==='b'&&!/font-weight:\s*normal/i.test(st))||(t==='span'&&/font-weight:\s*(bold|[6-9]00)/i.test(st)))out+='<strong>'+inner+'</strong>';
      else if(t==='em'||t==='i')out+='<em>'+inner+'</em>';
      else if(t==='u'||t==='code')out+='<'+t+'>'+inner+'</'+t+'>';
      else if(t==='pre')out+='<p><code>'+inner+'</code></p>';
      else if(t==='p'||t==='div')out+=/<(p|div|h\d|ul|ol|table|blockquote)[ >]/.test(inner)?inner:'<p dir="auto">'+inner.trim()+'</p>';
      else out+=inner;
    });
    return out;
  }
  var box=document.createElement('div');box.innerHTML=walk(doc.body);
  /* فقرات Word النقطية ← قوائم حقيقية، والسطر العريض القصير ← عنوان */
  var list=null;
  Array.prototype.slice.call(box.querySelectorAll('p')).forEach(function(p){
    if(p.closest('li'))return;
    var tx=p.textContent.trim(),kind=PZ_UL.test(tx)?'UL':PZ_OL.test(tx)?'OL':'';
    if(kind){
      if(!list||list.tagName!==kind||p.previousElementSibling!==list){list=document.createElement(kind);p.parentNode.insertBefore(list,p);}
      var li=el(list,'li','',p.innerHTML.replace(/^(\s|&nbsp;|<[^>]+>)*(?:[•·▪●◦■□➢➤✓\uF0B7\uF0A7o*–-]|[\d٠-٩]{1,3}[.)-])(\s|&nbsp;)*/,'$1'));li.dir='auto';p.remove();return;
    }
    var f=p.firstElementChild;
    if(tx.length<70&&f&&f.tagName==='STRONG'&&f.textContent.trim()===tx){var h=document.createElement('h3');h.dir='auto';h.textContent=tx;p.replaceWith(h);}
  });
  return box.innerHTML;
}

/* ملف أو صورة منسوخة ← مرفق */
function pzUpload(files){
  toast(wt('جارٍ الرفع…','Envoi…','Uploading…'));
  var note=WS.cur;
  Promise.all(files.map(function(file){
    var fd=new FormData();fd.append('file',file);
    return fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
      .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});});
  })).then(function(added){
    if(WS.cur!==note)return;
    note.files=(note.files||[]).concat(added);wsDrawFiles();wsMarkDirty();toast(wt('أُضيف إلى المرفقات','Ajouté aux pièces jointes','Added to attachments'));
  }).catch(function(e){toast((e&&e.msg)||T.fail);});
}

$('wsPage').addEventListener('paste',function(e){
  var cd=e.clipboardData;if(!cd)return;
  var html=cd.getData('text/html'),text=cd.getData('text/plain'),files=Array.prototype.slice.call(cd.files||[]);
  if(files.length&&!html){e.preventDefault();pzUpload(files);return;}
  var clean=html?pzHtml(html):'';
  if(!clean&&text)clean=text.indexOf('\n')<0&&text.indexOf('\t')<0?esc(text):pzText(text);
  if(!clean)return;
  e.preventDefault();
  document.execCommand('insertHTML',false,clean);
  wsSyncCheckboxes();wsMarkDirty();
});
`;