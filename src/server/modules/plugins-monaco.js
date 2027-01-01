/* plugins-monaco.js : محرر الكود (Monaco) متعدد الملفات داخل الاستوديو
 * لا تستعمل علامة الاقتباس المائلة ولا ${ داخل النصوص. */

export const MONACO_CSS = String.raw`
.mcw{position:absolute;inset:0;display:flex;flex-direction:column}
.mce{flex:1;min-height:0;position:relative}
.mct{display:flex;align-items:stretch;height:36px;flex:none;background:var(--side);border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.mct::-webkit-scrollbar{display:none}
.mct>*{flex:none}
#plgStudio .mct button{border:0;border-right:1px solid var(--line);border-radius:0;background:transparent;padding:0 12px;display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--mut);position:relative}
#plgStudio .mct button.on{background:var(--bg);color:var(--ink)}
#plgStudio .mct button.on::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:#007acc}
#plgStudio .mct button .pi{width:14px;height:14px}
#plgStudio .mct .tx{padding:0 4px;margin-inline-start:2px;border-radius:4px;display:inline-grid;place-items:center;width:18px;height:18px}
#plgStudio .mct .tx:hover{background:var(--soft)}
#plgStudio .mct .tx .pi{width:11px;height:11px}
#plgStudio .mct .pl{padding:0 14px}
#plgStudio .mct input.mci{margin:5px 8px;width:150px;max-width:none;padding:0 8px;border-radius:4px;font-size:12px;height:26px}
.mcl{padding:20px;color:var(--mut);font-size:13px}
#plgStudio textarea.stta{position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0;border:0;border-radius:0;resize:none;padding:12px;font:13px/1.6 ui-monospace,Consolas,monospace;direction:ltr;text-align:left;white-space:pre;background:var(--bg);color:var(--ink);box-shadow:none}
#plgStudio .monaco-editor textarea{min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;resize:none!important;box-shadow:none!important}
#plgStudio .monaco-editor input{margin:0!important;max-width:none!important;border-radius:0!important;box-shadow:none!important}
`;

export const MONACO_JS = String.raw`
/* ========== محرر الكود (Monaco) ========== */
var mcI=null,mcP=null,mcObs=null,mcTh=0,mcS=null,mcMon=null,mcMods={},mcTa=null;

function mcSet(){
  if(mcS)return mcS;
  var d={fs:14,mm:true,wr:true,ws:false},o={};
  try{o=JSON.parse(get('mcset')||'{}');}catch(e){}
  mcS={};for(var k in d)mcS[k]=o[k]!=null?o[k]:d[k];
  return mcS;
}
function mcStore(){set('mcset',JSON.stringify(mcS));}
function mcLang(n){var e=plgExt(n);return e==='css'?'css':e==='js'?'javascript':e==='py'?'python':e==='json'?'json':'html';}
function plgEdKill(){
  if(mcObs){mcObs.disconnect();mcObs=null;}
  if(mcI){try{mcI.dispose();}catch(e){}mcI=null;}
  for(var k in mcMods){try{mcMods[k].dispose();}catch(e){}}
  mcMods={};mcTa=null;
}
function mcModel(i){
  var f=plgD.files[i];if(!f||!mcMon)return null;
  if(!mcMods[f.k])mcMods[f.k]=mcMon.editor.createModel(f.c||'',mcLang(f.n));
  return mcMods[f.k];
}
function mcLoad(){
  if(mcP)return mcP;
  var B='https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/';
  mcP=new Promise(function(ok,no){
    var s=document.createElement('script');
    s.src=B+'vs/loader.js';
    s.onload=function(){
      require.config({paths:{vs:B+'vs'}});
      window.MonacoEnvironment={getWorkerUrl:function(){
        return 'data:text/javascript;charset=utf-8,'+encodeURIComponent("self.MonacoEnvironment={baseUrl:'"+B+"'};importScripts('"+B+"vs/base/worker/workerMain.js');");
      }};
      require(['vs/editor/editor.main'],function(){ok(window.monaco);},no);
    };
    s.onerror=no;document.head.appendChild(s);
  });
  mcP.catch(function(){mcP=null;});
  return mcP;
}
function mcThemes(m){
  if(mcTh)return;mcTh=1;
  [['sin-light','vs','#ffffff','#f3f3f3'],['sin-cream','vs','#f6efdf','#ede3cb'],['sin-dark','vs-dark','#0d0d0d','#1a1a1a']].forEach(function(t){
    m.editor.defineTheme(t[0],{base:t[1],inherit:true,rules:[],colors:{
      'editor.background':t[2],'editorGutter.background':t[2],'minimap.background':t[2],'editor.lineHighlightBackground':t[3]}});
  });
}
function mcTheme(){
  var t=document.documentElement.getAttribute('data-theme');
  return t==='dark'?'sin-dark':t==='cream'?'sin-cream':'sin-light';
}

/* ---------- تبويبات الملفات ---------- */
function mcCur(){return plgD.files[plgD.act];}
function mcFilesUI(){mcTabs();if(stuSide==='tools')stuSideFill();}
function mcTabs(){
  var bar=$('stuTabs');if(!bar||!plgD)return;
  bar.innerHTML='';
  plgD.files.forEach(function(f,i){
    var b=btn(bar,i===plgD.act?'on':'',pic(plgExt(f.n)==='html'?'file':'code')+'<span>'+esc(f.n)+'</span>',function(){mcOpen(i);});
    if(i>0){
      b.ondblclick=function(){mcAsk(f.n,function(v){mcRename(i,v);});};
      var x=el(b,'span','tx',pic('x'));
      x.onclick=function(e){e.stopPropagation();mcDel(i);};
    }
  });
  var add=btn(bar,'pl',pic('filep'),function(){mcAsk('',function(v){mcAdd(v);});});
  add.title=pl('ملف جديد (css أو js أو py)','Nouveau fichier (css/js/py)','New file (css, js or py)');
}
function mcAsk(init,cb){
  var bar=$('stuTabs');if(!bar)return;
  var i=document.createElement('input');i.className='mci';i.value=init;i.placeholder='style.css';i.dir='ltr';
  bar.appendChild(i);i.focus();i.select();
  var done=0;
  i.onkeydown=function(e){
    if(e.key==='Enter'){done=1;cb(i.value.trim());}
    else if(e.key==='Escape'){done=1;mcTabs();}
  };
  i.onblur=function(){setTimeout(function(){if(!done&&i.isConnected)mcTabs();},150);};
}
function mcValid(n,skip){
  if(!/^[\w\-]{1,30}\.(css|js|py)$/i.test(n)){toast(pl('اسم غير صالح (name.css / name.js / name.py)','Nom invalide (x.css / x.js / x.py)','Invalid name (x.css, x.js or x.py)'));return false;}
  var dup=plgD.files.some(function(f,i){return i!==skip&&f.n.toLowerCase()===n.toLowerCase();});
  if(dup){toast(pl('الاسم مستعمل','Nom déjà utilisé','Name already used'));return false;}
  return true;
}
function mcAdd(n){
  if(!mcValid(n,-1))return mcTabs();
  if(plgD.files.length>=6){toast(pl('الحد 6 ملفات','Maximum 6 fichiers','Max 6 files'));return mcTabs();}
  plgD.files.push({n:n,c:'',k:'f'+Math.random().toString(36).slice(2,8)});
  mcOpen(plgD.files.length-1);
}
function mcRename(i,n){
  if(n===plgD.files[i].n||!mcValid(n,i))return mcTabs();
  var f=plgD.files[i];
  if(plgExt(f.n)!==plgExt(n)){toast(pl('لا يمكن تغيير نوع الملف','Type de fichier fixe','File type cannot change'));return mcTabs();}
  f.n=n;plgSave();mcFilesUI();stuPreview(1);
}
function mcDel(i){
  var f=plgD.files[i];if(!f||i===0)return;
  if(mcMods[f.k]){try{mcMods[f.k].dispose();}catch(e){}delete mcMods[f.k];}
  plgD.files.splice(i,1);
  plgD.act=Math.min(plgD.act>i?plgD.act-1:plgD.act,plgD.files.length-1);
  mcOpen(plgD.act);stuPreview(1);
}
function mcOpen(i){
  plgD.act=i;plgSave();
  var f=mcCur();
  if(mcI){mcI.setModel(mcModel(i));mcI.focus();}
  else if(mcTa){mcTa.value=f.c;}
  stuStat(1,f.n);
  mcFilesUI();
}

function mcPlain(ed){
  ed.innerHTML='';
  var ta=mcTa=el(ed,'textarea','stta');
  ta.dir='ltr';ta.spellcheck=false;ta.value=mcCur().c||'';
  ta.placeholder='<h1>…</h1>';
  ta.oninput=function(){mcCur().c=ta.value;plgSave();stuStat(2,ta.value.length+' chars');stuPreview();};
  stuStat(2,ta.value.length+' chars');
}

function plgCodeEditor(host,obj){
  var wrap=el(host,'div','mcw'),bar=el(wrap,'div','mct');bar.id='stuTabs';
  var ed=el(wrap,'div','mce');
  mcTabs();
  if(innerWidth<=700)return mcPlain(ed);
  ed.innerHTML='<div class="mcl">'+esc(pl('جارٍ تحميل المحرر…','Chargement…','Loading editor…'))+'</div>';
  mcLoad().then(function(m){
    if(!ed.isConnected||plgCur!=='make'||plgD.mode!=='code')return;
    mcMon=m;ed.innerHTML='';mcThemes(m);
    var S=mcSet();
    var e=mcI=m.editor.create(ed,{
      model:mcModel(plgD.act),theme:mcTheme(),automaticLayout:true,
      fontSize:S.fs,fontLigatures:true,tabSize:2,minimap:{enabled:S.mm},wordWrap:S.wr?'on':'off',
      renderWhitespace:S.ws?'all':'selection',scrollBeyondLastLine:false,
      formatOnPaste:true,formatOnType:true,bracketPairColorization:{enabled:true},
      guides:{bracketPairs:true,indentation:true},stickyScroll:{enabled:true},
      quickSuggestions:{other:true,comments:false,strings:true},suggestOnTriggerCharacters:true,
      autoClosingBrackets:'always',autoClosingQuotes:'always',autoSurround:'languageDefined',
      multiCursorModifier:'alt',cursorSmoothCaretAnimation:'on',cursorBlinking:'smooth',smoothScrolling:true,
      renderLineHighlight:'all',folding:true,linkedEditing:true,padding:{top:10}
    });
    function info(){
      var p=e.getPosition();
      stuStat(1,mcCur().n+'  Ln '+p.lineNumber+', Col '+p.column);
      stuStat(2,e.getValue().length+' chars');
    }
    e.onDidChangeModelContent(function(){mcCur().c=e.getValue();plgSave();info();stuPreview();});
    e.onDidChangeCursorPosition(info);info();
    e.addCommand(m.KeyMod.CtrlCmd|m.KeyCode.KeyS,function(){$('plgStudio').classList.add('pvon');stuPreview(1);});
    mcObs=new MutationObserver(function(){m.editor.setTheme(mcTheme());});
    mcObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    e.focus();
  }).catch(function(){if(ed.isConnected)mcPlain(ed);});
}

/* ---------- اللوحة الجانبية ---------- */
function mcInsert(txt){
  if(mcI){mcI.executeEdits('snip',[{range:mcI.getSelection(),text:txt,forceMoveMarkers:true}]);mcI.focus();}
  else if(mcTa){mcTa.setRangeText(txt,mcTa.selectionStart,mcTa.selectionEnd,'end');mcCur().c=mcTa.value;plgSave();stuPreview();}
  stuDrawer();
}
function mcSnips(){
  var J=function(a){return a.join('\n');};
  return [
    [pl('حاسبة بسيطة','Calculateur','Calculator'),J([
      '<label>Value <input id="x" type="number" value="0"></label>',
      '<h3 id="out"></h3>',
      '<script>',
      'var x=document.getElementById("x"),out=document.getElementById("out");',
      'function calc(){out.textContent=Math.round(x.value*100)/100;}',
      'x.oninput=calc;calc();',
      '<\/script>'])],
    [pl('نقاط معايير','Score à critères','Checklist score'),J([
      '<h3>Score: <span id="s">0</span></h3>',
      '<label><input type="checkbox" data-p="1"> Criterion 1</label><br>',
      '<label><input type="checkbox" data-p="2"> Criterion 2</label>',
      '<script>',
      'var s=document.getElementById("s");',
      'function upd(){var t=0;document.querySelectorAll("input[data-p]").forEach(function(c){if(c.checked)t+=+c.dataset.p;});s.textContent=t;}',
      'document.addEventListener("change",upd);',
      '<\/script>'])],
    ['QCM',J([
      '<b>Question?</b><br>',
      '<button data-ok="0">A</button> <button data-ok="1">B</button>',
      '<p id="why" hidden>Explanation</p>',
      '<script>',
      'document.querySelectorAll("button[data-ok]").forEach(function(b){b.onclick=function(){b.style.borderColor=b.dataset.ok==="1"?"#15803d":"#c0362c";document.getElementById("why").hidden=false;};});',
      '<\/script>'])],
    [pl('بطاقة حفظ','Flashcard','Flashcard'),J([
      '<button id="c" style="width:100%;min-height:90px">Front</button>',
      '<script>',
      'var c=document.getElementById("c"),f=true;',
      'c.onclick=function(){f=!f;c.textContent=f?"Front":"Back";};',
      '<\/script>'])]
  ];
}
function mcAddImg(){
  var d0=plgD;
  if(d0.imgs.length>=5)return toast(pl('الحد 5 صور','Maximum 5 images','Max 5 images'));
  var i=document.createElement('input');i.type='file';i.accept='image/*';
  i.onchange=function(){
    var f=i.files[0];if(!f)return;
    var url=URL.createObjectURL(f),im=new Image();
    im.onerror=function(){URL.revokeObjectURL(url);toast(T.fail);};
    im.onload=function(){
      var max=1000,u='';
      do{
        var k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');
        cv.width=Math.max(1,Math.round(im.width*k));cv.height=Math.max(1,Math.round(im.height*k));
        var x=cv.getContext('2d');x.drawImage(im,0,0,cv.width,cv.height);
        u=cv.toDataURL('image/webp',.8);
        if(u.indexOf('data:image/webp')!==0){
          x.globalCompositeOperation='destination-over';x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);
          u=cv.toDataURL('image/jpeg',.8);
        }
        max=Math.round(max*.8);
      }while(u.length>150000&&max>200);
      URL.revokeObjectURL(url);
      if(plgD!==d0)return;
      var n=1;while(d0.imgs.some(function(m){return m.n==='img'+n;}))n++;
      d0.imgs.push({n:'img'+n,u:u});plgSave();
      mcUseImg('img'+n);stuSideFill();
    };
    im.src=url;
  };
  i.click();
}
function mcUseImg(n){
  var html=plgExt(mcCur().n)==='html';
  mcInsert(html?'<img src="img:'+n+'" alt="" style="max-width:100%">':'img:'+n);
  stuPreview(1);
}
function mcPanel(sd){
  var S=mcSet();
  function H(t){el(sd,'div','sth',esc(t));}
  function need(fn){return function(){if(!mcI)return toast(pl('المحرر لم يُحمَّل بعد','Éditeur non chargé','Editor not loaded yet'));fn(mcI);};}
  function act(id){return need(function(e){var a=e.getAction(id);e.focus();if(a)a.run();stuDrawer();});}

  H(pl('الملفات','Fichiers','Files'));
  var fl=el(sd,'div','stlist');
  plgD.files.forEach(function(f,i){
    var row=el(fl,'div','mfr'+(i===plgD.act?' on':''));
    btn(row,'mff',pic(plgExt(f.n)==='html'?'file':'code')+'<span>'+esc(f.n)+'</span>',function(){mcOpen(i);stuDrawer();});
    if(i>0){
      btn(row,'mfx',pic('edit'),function(){mcOpen(i);mcAsk(f.n,function(v){mcRename(i,v);});stuDrawer();});
      var sure=0,d=btn(row,'mfx',pic('trash'),function(){
        if(!sure){sure=1;d.innerHTML=pic('check');setTimeout(function(){if(d.isConnected){sure=0;d.innerHTML=pic('trash');}},2500);return;}
        mcDel(i);
      });
    }
  });
  btn(fl,'',pic('filep')+'<span>'+esc(pl('ملف جديد (css / js / py)','Nouveau fichier','New file'))+'</span>',function(){stuDrawer();mcAsk('',function(v){mcAdd(v);});});

  H(pl('الصور','Images','Images'));
  var il=el(sd,'div','stlist');
  plgD.imgs.forEach(function(m,k){
    var row=el(il,'div','mfr');
    btn(row,'mff','<img src="'+esc(m.u)+'" alt="" style="width:28px;height:28px;object-fit:cover;border-radius:4px"><span>img:'+esc(m.n)+'</span>',function(){mcUseImg(m.n);});
    btn(row,'mfx',pic('trash'),function(){plgD.imgs.splice(k,1);plgSave();stuSideFill();stuPreview(1);});
  });
  btn(il,'',pic('plus')+'<span>'+esc(pl('إضافة صورة','Ajouter une image','Add image'))+'</span>',mcAddImg);

  H(pl('أوامر','Actions','Actions'));
  var g=el(sd,'div','stlist row');
  btn(g,'','{ } '+esc(pl('تنسيق','Formater','Format')),act('editor.action.formatDocument'));
  btn(g,'',pic('search')+'<span>'+esc(pl('بحث','Chercher','Find'))+'</span>',act('actions.find'));
  btn(g,'','⇄ '+esc(pl('استبدال','Remplacer','Replace')),act('editor.action.startFindReplace'));
  btn(g,'','↧ '+esc(pl('اذهب لسطر','Aller à la ligne','Go to line')),act('editor.action.gotoLine'));
  btn(g,'','⌘ '+esc(pl('لوحة الأوامر','Palette','Commands')),need(function(e){e.focus();e.trigger('mc','editor.action.quickCommand',null);stuDrawer();}));
  btn(g,'','▾ '+esc(pl('طيّ الكل','Tout replier','Fold all')),act('editor.foldAll'));
  btn(g,'','▸ '+esc(pl('فتح الكل','Tout déplier','Unfold all')),act('editor.unfoldAll'));
  btn(g,'','↶',need(function(e){e.focus();e.trigger('mc','undo',null);}));
  btn(g,'','↷',need(function(e){e.focus();e.trigger('mc','redo',null);}));

  H(pl('إعدادات','Réglages','Settings'));
  var st=el(sd,'div','stlist row');
  btn(st,'','A−',need(function(e){S.fs=Math.max(10,S.fs-1);e.updateOptions({fontSize:S.fs});mcStore();}));
  btn(st,'','A+',need(function(e){S.fs=Math.min(28,S.fs+1);e.updateOptions({fontSize:S.fs});mcStore();}));
  var b1=btn(st,S.mm?'on':'','▤ Minimap',need(function(e){S.mm=!S.mm;e.updateOptions({minimap:{enabled:S.mm}});b1.classList.toggle('on',S.mm);mcStore();}));
  var b2=btn(st,S.wr?'on':'','↵ Wrap',need(function(e){S.wr=!S.wr;e.updateOptions({wordWrap:S.wr?'on':'off'});b2.classList.toggle('on',S.wr);mcStore();}));
  var b3=btn(st,S.ws?'on':'','· Whitespace',need(function(e){S.ws=!S.ws;e.updateOptions({renderWhitespace:S.ws?'all':'selection'});b3.classList.toggle('on',S.ws);mcStore();}));

  H(pl('مقتطفات جاهزة','Modèles','Snippets'));
  var sn=el(sd,'div','stlist');
  mcSnips().forEach(function(x){btn(sn,'',pic('plus')+'<span>'+esc(x[0])+'</span>',function(){mcInsert(x[1]);});});

  H(pl('اختصارات','Raccourcis','Shortcuts'));
  [['Ctrl+S',pl('معاينة','Aperçu','Preview')],['Ctrl+F / H','Find / Replace'],['Ctrl+D','Next match'],['Alt+Click','Multi-cursor'],
   ['Alt+↑/↓','Move line'],['Shift+Alt+↓','Copy line'],['Ctrl+/','Comment'],['Shift+Alt+F','Format'],['F1','Commands']].forEach(function(k){
    el(sd,'div','stkb','<span>'+esc(k[0])+'</span><span>'+esc(k[1])+'</span>');
  });
}
`;