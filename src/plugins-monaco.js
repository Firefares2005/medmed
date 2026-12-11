/* plugins-monaco.js : محرر الكود (Monaco = محرك VS Code)
 * يصدّر MONACO_CSS و MONACO_JS. لا تستعمل علامة الاقتباس المائلة ولا ${ داخلهما. */

export const MONACO_CSS = String.raw`
.mcw{margin-top:8px;display:flex;flex-direction:column;direction:ltr}
.mct{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border:1px solid var(--line);border-bottom:0;border-radius:12px 12px 0 0;background:var(--soft)}
.mct button{font-size:11px;padding:3px 9px}
.mcb{display:flex;height:540px;border:1px solid var(--line)}
.mce{flex:1;min-width:0;position:relative}
.mcp{flex:1;min-width:0;display:none;border-inline-start:1px solid var(--line)}
.mcw.pv .mcp{display:block}
.mcp iframe{width:100%;height:100%;border:0;background:var(--bg)}
.mcs{display:flex;gap:16px;padding:3px 12px;font:11px ui-monospace,Consolas,monospace;background:#007acc;color:#fff;border-radius:0 0 12px 12px}
.mcw.full{position:fixed;inset:0;z-index:45;margin:0;padding:8px;background:var(--bg)}
.mcw.full .mcb{flex:1;height:auto}
.mcl{padding:20px;color:var(--mut)}
/* منع أنماط الموقع العامة من إفساد عناصر Monaco */
#plgMake .monaco-editor textarea{min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;resize:none!important;box-shadow:none!important}
.mcw .monaco-editor input{margin:0!important;max-width:none!important;border-radius:0!important;box-shadow:none!important;background:transparent}
`;

export const MONACO_JS = String.raw`
/* ========== محرر الكود (Monaco) ========== */
var mcI=null,mcP=null,mcObs=null,mcT=0,mcSn=0;

function plgEdKill(){
  clearTimeout(mcT);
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
function mcTheme(){return document.documentElement.getAttribute('data-theme')==='dark'?'vs-dark':'vs';}
function mcPlain(wrap,obj){
  wrap.innerHTML='';
  var ta=el(wrap,'textarea','code');
  ta.dir='ltr';ta.spellcheck=false;ta.value=obj.code||'';
  ta.placeholder='<h1>…</h1> <style>…</style> <script>…<\/script>';
  ta.oninput=function(){obj.code=ta.value;plgSave();};
}
function mcSnippets(m){
  if(mcSn)return;mcSn=1;
  m.languages.registerCompletionItemProvider('html',{provideCompletionItems:function(model,pos){
    var w=model.getWordUntilPosition(pos),r={startLineNumber:pos.lineNumber,endLineNumber:pos.lineNumber,startColumn:w.startColumn,endColumn:w.endColumn};
    return {suggestions:[{
      label:'plg-calc',kind:m.languages.CompletionItemKind.Snippet,detail:'Calculator starter',range:r,
      insertText:'<label>$1 <input id="x" type="number" value="0"></label>\n<h3 id="out"></h3>\n<script>\nvar x=document.getElementById("x"),out=document.getElementById("out");\nfunction calc(){out.textContent=x.value;}\nx.oninput=calc;calc();\n<\/script>',
      insertTextRules:m.languages.CompletionItemInsertTextRule.InsertAsSnippet
    }]};
  }});
}

function plgCodeEditor(par,obj){
  el(par,'div','mut',esc(pl('الكود (HTML / CSS / JS)','Code (HTML / CSS / JS)','Code (HTML / CSS / JS)'))).style.cssText='font-size:12px;margin-top:8px';
  var wrap=el(par,'div','mcw');
  if(innerWidth<=700)return mcPlain(wrap,obj);
  var tb=el(wrap,'div','mct'),host=el(wrap,'div','mcb'),ed=el(host,'div','mce'),pv=el(host,'div','mcp'),sb=el(wrap,'div','mcs');
  ed.innerHTML='<div class="mcl">'+esc(pl('جارٍ تحميل المحرر…','Chargement…','Loading editor…'))+'</div>';
  var stPos=el(sb,'span',''),stLen=el(sb,'span',''),stLang=el(sb,'span','','HTML');
  mcLoad().then(function(m){
    if(!ed.isConnected||plgCur!=='make')return;
    ed.innerHTML='';mcSnippets(m);
    var fs=14,mm=true,wr=true;
    var e=mcI=m.editor.create(ed,{
      value:obj.code||'',language:'html',theme:mcTheme(),automaticLayout:true,
      fontSize:fs,tabSize:2,minimap:{enabled:true},wordWrap:'on',scrollBeyondLastLine:false,
      formatOnPaste:true,bracketPairColorization:{enabled:true},guides:{bracketPairs:true,indentation:true},
      quickSuggestions:{other:true,comments:false,strings:true},suggestOnTriggerCharacters:true,
      autoClosingBrackets:'always',autoClosingQuotes:'always',autoSurround:'languageDefined',
      multiCursorModifier:'alt',cursorSmoothCaretAnimation:'on',smoothScrolling:true,
      renderWhitespace:'selection',folding:true,linkedEditing:true,padding:{top:8}
    });
    function run(){pv.innerHTML='';plgFrame(pv,e.getValue());}
    function refresh(){if(wrap.classList.contains('pv'))run();}
    function info(){
      var p=e.getPosition();
      stPos.textContent='Ln '+p.lineNumber+', Col '+p.column;
      stLen.textContent=e.getValue().length+' chars';
    }
    e.onDidChangeModelContent(function(){
      obj.code=e.getValue();plgSave();info();
      clearTimeout(mcT);mcT=setTimeout(refresh,600);
    });
    e.onDidChangeCursorPosition(info);info();
    e.addCommand(m.KeyMod.CtrlCmd|m.KeyCode.KeyS,function(){wrap.classList.add('pv');run();});
    mcObs=new MutationObserver(function(){m.editor.setTheme(mcTheme());});
    mcObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    function act(id){var a=e.getAction(id);if(a)a.run();}
    function B(label,fn){return btn(tb,'',esc(label),fn);}
    B('{ } '+pl('تنسيق','Formater','Format'),function(){act('editor.action.formatDocument');});
    B('🔍 '+pl('بحث','Chercher','Find'),function(){act('actions.find');});
    B('⇄ '+pl('استبدال','Remplacer','Replace'),function(){act('editor.action.startFindReplace');});
    B('⌘ '+pl('الأوامر','Commandes','Commands'),function(){e.focus();e.trigger('mc','editor.action.quickCommand',null);});
    B('A−',function(){fs=Math.max(10,fs-1);e.updateOptions({fontSize:fs});});
    B('A+',function(){fs=Math.min(28,fs+1);e.updateOptions({fontSize:fs});});
    B('▤ Minimap',function(){mm=!mm;e.updateOptions({minimap:{enabled:mm}});});
    B('↵ Wrap',function(){wr=!wr;e.updateOptions({wordWrap:wr?'on':'off'});});
    B('▶ '+pl('معاينة حية','Aperçu live','Live preview'),function(){wrap.classList.toggle('pv');refresh();});
    var fsb=B('⛶ '+pl('ملء الشاشة','Plein écran','Fullscreen'),function(){
      wrap.classList.toggle('full');e.layout();
    });
    fsb.setAttribute('aria-label','fullscreen');
  }).catch(function(){if(wrap.isConnected)mcPlain(wrap,obj);});
}
`;