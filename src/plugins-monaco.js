/* plugins-monaco.js : محرر الكود (Monaco = محرك VS Code) داخل الاستوديو
 * يصدّر MONACO_CSS و MONACO_JS. لا تستعمل علامة الاقتباس المائلة ولا ${ داخلهما. */

export const MONACO_CSS = String.raw`
.mce{position:absolute;inset:0}
.mcl{padding:20px;color:var(--mut);font-size:13px}
#plgStudio textarea.stta{position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0;border:0;border-radius:0;resize:none;padding:12px;font:13px/1.6 ui-monospace,Consolas,monospace;direction:ltr;text-align:left;white-space:pre;background:var(--bg);color:var(--ink);box-shadow:none}
/* منع أنماط الموقع العامة من إفساد عناصر Monaco */
#plgStudio .monaco-editor textarea{min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;resize:none!important;box-shadow:none!important}
#plgStudio .monaco-editor input{margin:0!important;max-width:none!important;border-radius:0!important;box-shadow:none!important}
`;

export const MONACO_JS = String.raw`
/* ========== محرر الكود (Monaco) ========== */
var mcI=null,mcP=null,mcObs=null,mcTh=0,mcS=null;

function mcSet(){
  if(mcS)return mcS;
  var d={fs:14,mm:true,wr:true,ws:false},o={};
  try{o=JSON.parse(get('mcset')||'{}');}catch(e){}
  mcS={};for(var k in d)mcS[k]=o[k]!=null?o[k]:d[k];
  return mcS;
}
function mcStore(){set('mcset',JSON.stringify(mcS));}
function plgEdKill(){
  if(mcObs){mcObs.disconnect();mcObs=null;}
  if(mcI){try{mcI.dispose();}catch(e){}mcI=null;}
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
/* ثيمات تطابق ألوان الموقع */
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
function mcPlain(host,ed,obj){
  ed.innerHTML='';
  var ta=el(ed,'textarea','stta');
  ta.dir='ltr';ta.spellcheck=false;ta.value=obj.code||'';
  ta.placeholder='<h1>…</h1> <style>…</style> <script>…<\/script>';
  ta.oninput=function(){obj.code=ta.value;plgSave();stuStat(2,ta.value.length+' chars');stuPreview();};
  stuStat(2,ta.value.length+' chars');
}

function plgCodeEditor(host,obj){
  var ed=el(host,'div','mce');
  if(innerWidth<=700)return mcPlain(host,ed,obj);
  ed.innerHTML='<div class="mcl">'+esc(pl('جارٍ تحميل المحرر…','Chargement…','Loading editor…'))+'</div>';
  mcLoad().then(function(m){
    if(!ed.isConnected||plgCur!=='make')return;
    ed.innerHTML='';mcThemes(m);
    var S=mcSet();
    var e=mcI=m.editor.create(ed,{
      value:obj.code||'',language:'html',theme:mcTheme(),automaticLayout:true,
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
      stuStat(1,'Ln '+p.lineNumber+', Col '+p.column);
      stuStat(2,e.getValue().length+' chars');
    }
    e.onDidChangeModelContent(function(){obj.code=e.getValue();plgSave();info();stuPreview();});
    e.onDidChangeCursorPosition(info);info();
    e.addCommand(m.KeyMod.CtrlCmd|m.KeyCode.KeyS,function(){$('plgStudio').classList.add('pvon');stuPreview(1);});
    mcObs=new MutationObserver(function(){m.editor.setTheme(mcTheme());});
    mcObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    e.focus();
  }).catch(function(){if(ed.isConnected)mcPlain(host,ed,obj);});
}

/* ---------- اللوحة الجانبية: ملفات + أوامر + مقتطفات ---------- */
function mcInsert(txt){
  if(!mcI)return;
  mcI.executeEdits('snip',[{range:mcI.getSelection(),text:txt,forceMoveMarkers:true}]);
  mcI.focus();stuDrawer();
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
function mcPanel(sd){
  var S=mcSet();
  function H(t){el(sd,'div','sth',esc(t));}
  function need(fn){return function(){if(!mcI)return toast(pl('المحرر لم يُحمَّل بعد','Éditeur non chargé','Editor not loaded yet'));fn(mcI);};}
  function act(id){return need(function(e){var a=e.getAction(id);e.focus();if(a)a.run();stuDrawer();});}

  H('Explorer');
  var fl=el(sd,'div','stlist');
  btn(fl,'on','📄 index.html',need(function(e){e.focus();}));

  H(pl('أوامر','Actions','Actions'));
  var g=el(sd,'div','stlist row');
  btn(g,'','{ } '+esc(pl('تنسيق','Formater','Format')),act('editor.action.formatDocument'));
  btn(g,'','🔍 '+esc(pl('بحث','Chercher','Find')),act('actions.find'));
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
  mcSnips().forEach(function(x){btn(sn,'','＋ '+esc(x[0]),function(){mcInsert(x[1]);});});

  H(pl('اختصارات','Raccourcis','Shortcuts'));
  [['Ctrl+S',pl('معاينة','Aperçu','Preview')],['Ctrl+F / H','Find / Replace'],['Ctrl+D','Next match'],['Alt+Click','Multi-cursor'],
   ['Alt+↑/↓','Move line'],['Shift+Alt+↓','Copy line'],['Ctrl+/','Comment'],['Shift+Alt+F','Format'],['F1','Commands']].forEach(function(k){
    el(sd,'div','stkb','<span>'+esc(k[0])+'</span><span>'+esc(k[1])+'</span>');
  });
}
`;