/* src/frontend/components/artifact-panel.js : اللوحة الجانبية للـ Artifacts وعارض الكود المرقّم والملوّن */
export const ARTIFACT_PANEL_JS = String.raw`
    cSetJSON(cAddedKey(),list);
    return idx<0;
  }

  /* استخراج سكربت برمجي اختياري من body المهارة */
  function cExtractScript(body){
    var m=/\x60\x60\x60js-script\s*\n([\s\S]*?)\x60\x60\x60/i.exec(String(body||''));
    return m?m[1].trim():'';
  }
  function cStripScript(body){
    return String(body||'').replace(/\x60\x60\x60js-script\s*\n[\s\S]*?\x60\x60\x60/ig,'').trim();
  }
  var C_ART_TABS=[];
  var C_ART_ACTIVE=null;
  var C_ART_MODE='preview';

  function cEnsureArtPanel(){
    var tlEl=document.querySelector('#p-tools .tl');
    if(!tlEl)return null;
    var p=$('cArtPanel');
    if(p)return p;
    p=document.createElement('div');
    p.className='c-art-panel';
    p.id='cArtPanel';
    p.innerHTML=
      '<div class="c-ap-tabs" id="cApTabs"></div>'+
      '<div class="c-ap-bar">'+
        '<div class="c-ap-seg">'+
          '<button type="button" id="cApPrev" class="on" title="Preview">👁 '+esc(cTr('معاينة','Aperçu','Preview'))+'</button>'+
          '<button type="button" id="cApCode" title="Code">&lt;/&gt; '+esc(cTr('كود','Code','Code'))+'</button>'+
        '</div>'+
        '<button type="button" class="c-ap-copy" id="cApCopy">'+esc(cTr('نسخ','Copier','Copy'))+'</button>'+
      '</div>'+
      '<div class="c-ap-body" id="cApBody"></div>';
    tlEl.appendChild(p);
    p.querySelector('#cApPrev').onclick=function(){C_ART_MODE='preview';cRenderArtPanel();};
    p.querySelector('#cApCode').onclick=function(){C_ART_MODE='code';cRenderArtPanel();};
    p.querySelector('#cApCopy').onclick=function(){
      var cur=C_ART_TABS.filter(function(t){return t.key===C_ART_ACTIVE;})[0];
      if(!cur)return;
      var txt=cur.code||cur.title||'';
      if(typeof tcopy==='function')tcopy(txt);
      else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){toast('✓ Copied');});
    };
    return p;
  }

  function cCloseArtTab(key){
    var idx=-1;
    for(var i=0;i<C_ART_TABS.length;i++)if(C_ART_TABS[i].key===key)idx=i;
    if(idx<0)return;
    var t=C_ART_TABS[idx];
    if(t.domId){
      var node=$(t.domId),holder=t.domId==='p-qb'?$('panes'):$('plgView');
      if(node&&holder){if(t.domId!=='p-qb')node.hidden=true;holder.appendChild(node);}
    }
    C_ART_TABS.splice(idx,1);
    if(C_ART_ACTIVE===key)C_ART_ACTIVE=C_ART_TABS.length?C_ART_TABS[C_ART_TABS.length-1].key:null;
    cRenderArtPanel();
  }

  function cRenderArtPanel(){
    var panel=cEnsureArtPanel();
    var ptools=$('p-tools');
    if(!panel||!ptools)return;
    if(!C_ART_TABS.length){
      ptools.classList.remove('has-art');
      panel.classList.remove('full');
      cStashInteractive();
      all('.c-art-chip',function(c){c.classList.remove('on');});
      return;
    }
    ptools.classList.add('has-art');
    var tabsEl=panel.querySelector('#cApTabs');
    tabsEl.innerHTML='';
    C_ART_TABS.forEach(function(t){
      var btnT=document.createElement('div');
      btnT.className='c-ap-tab'+(t.key===C_ART_ACTIVE?' on':'');
      btnT.innerHTML='<span>'+esc(t.letter||'A')+'</span><span dir="auto">'+esc(t.title)+'</span><button type="button" class="c-tx" title="Close">✕</button>';
      btnT.onclick=function(e){if(e.target.closest('.c-tx'))return;C_ART_ACTIVE=t.key;C_ART_MODE='preview';cRenderArtPanel();};
      btnT.querySelector('.c-tx').onclick=function(e){e.stopPropagation();cCloseArtTab(t.key);};
      tabsEl.appendChild(btnT);
    });
    var sp=document.createElement('div');sp.className='c-ap-sp';tabsEl.appendChild(sp);
    var fBtn=btn(tabsEl,'c-ap-ib',ic(C_SVG.full),function(){panel.classList.toggle('full');});fBtn.title='Fullscreen';
    var xBtn=btn(tabsEl,'c-ap-ib','✕',function(){
      C_ART_TABS.slice().forEach(function(t){cCloseArtTab(t.key);});
    });xBtn.title='Close panel';

    var cur=C_ART_TABS.filter(function(t){return t.key===C_ART_ACTIVE;})[0]||C_ART_TABS[0];
    C_ART_ACTIVE=cur.key;
    panel.querySelector('#cApPrev').classList.toggle('on',C_ART_MODE==='preview');
    panel.querySelector('#cApCode').classList.toggle('on',C_ART_MODE==='code');

    all('.c-art-chip',function(c){c.classList.toggle('on',c.dataset.iaKey===cur.key);});

    var body=panel.querySelector('#cApBody');
    /* إرجاع أي DOM تفاعلي لمكانه مؤقتاً قبل التبديل */
    ['p-ecg','p-drugs','p-etio'].forEach(function(id){
      var n=$(id),pv=$('plgView');
      if(n&&pv&&n.parentNode===body){n.hidden=true;pv.appendChild(n);}
    });
    var qbNode=$('p-qb'),panesEl=$('panes');
    if(qbNode&&panesEl&&qbNode.parentNode===body){panesEl.appendChild(qbNode);}
    body.innerHTML='';

    if(C_ART_MODE==='code'){
      cRenderCodeViewer(body,cur.code||('// '+cur.title+'\n// '+(cur.sub||'Interactive Artifact')));
      return;
    }

    if(cur.domId){
      var node=$(cur.domId);
      if(node){
        node.hidden=false;
        body.appendChild(node);
        if(typeof cur.onMount==='function'){try{cur.onMount();}catch(e){}}
      }
    }else if(cur.iframe){
      body.innerHTML='<iframe src="'+esc(cur.iframe)+'"></iframe>';
    }else if(cur.plgCode){
      cRunPluginHtml(body,cur.plgCode);
    }else if(cur.srcdoc){
      var ifr=document.createElement('iframe');
      ifr.setAttribute('sandbox','allow-scripts');
      ifr.srcdoc=cur.srcdoc;
      body.appendChild(ifr);
    }else if(cur.loading){
      body.innerHTML='<div class="mut" style="padding:36px;text-align:center">'+esc(cTr('جارٍ تحميل الـ Artifact…','Chargement…','Loading artifact…'))+'</div>';
    }else{
      body.innerHTML='<div class="mut" style="padding:36px;text-align:center">'+esc(cur.sub||'Artifact')+'</div>';
    }
  }

  /* ===== تلوين الكود البرمجي مع أرقام الأسطر ===== */
  function cHighlightLine(line){
    var s=esc(line);
    /* تعليقات */
    if(/^\s*(\/\/|#|&lt;!--)/.test(s))return '<span class="c-hl-com">'+s+'</span>';
    /* نصوص بين علامات اقتباس */
    s=s.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g,'<span class="c-hl-str">$1</span>');
    /* وسوم HTML */
    s=s.replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9:-]*)/g,'<span class="c-hl-tag">$1</span>');
    s=s.replace(/(\/?&gt;)/g,'<span class="c-hl-tag">$1</span>');
    /* خصائص CSS و HEX */
    s=s.replace(/(#[0-9a-fA-F]{3,8}\b)/g,'<span class="c-hl-val">$1</span>');
    s=s.replace(/\b([a-z-]+)\s*:(?!\/)/g,'<span class="c-hl-prop">$1</span>:');
    /* كلمات مفتاحية JS / Python */
    s=s.replace(/\b(const|let|var|function|return|if|else|for|while|import|export|from|def|class|try|catch|async|await|new|true|false|null)\b/g,'<span class="c-hl-kw">$1</span>');
    /* أرقام */
    s=s.replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?)\b/g,'<span class="c-hl-num">$1</span>');
    return s;
  }

  function cRenderCodeViewer(container,code){
    var lines=String(code||'').replace(/\r/g,'').split('\n');
    var wrap=document.createElement('div');
    wrap.className='c-code-wrap';
    var html='';
    for(var i=0;i<lines.length;i++){
      html+='<div class="c-code-row"><span class="c-code-ln">'+(i+1)+'</span><span class="c-code-txt">'+cHighlightLine(lines[i]||' ')+'</span></div>';
    }
    wrap.innerHTML=html;
    container.appendChild(wrap);
  }

  function cOpenArtChipAndPanel(opts){
    pane('tools');
    tl().classList.remove('empty');
    var feed=$('feed');
    cEnsureSession(opts.title);

    if(!document.querySelector('.c-art-chip[data-ia-key="'+opts.key+'"]')){
      var userMsg=el(feed,'div','msg me');
      userMsg.textContent=opts.cmd||('/'+opts.key);
      var chip=btn(feed,'c-art-chip',
        '<span class="c-art-chip-ico">'+esc(opts.letter||'A')+'</span>'+
        '<span class="c-art-chip-t"><b dir="auto">'+esc(opts.title)+'</b><small dir="auto">'+esc(opts.sub||'Interactive Artifact')+'</small></span>',
        function(){C_ART_ACTIVE=opts.key;C_ART_MODE='preview';cRenderArtPanel();}
      );
      chip.dataset.iaKey=opts.key;
      tstate();tscroll(chip,'end');
    }

    var existing=C_ART_TABS.filter(function(t){return t.key===opts.key;})[0];
    if(!existing){C_ART_TABS.push(opts);}
    else{Object.assign(existing,opts);}
    C_ART_ACTIVE=opts.key;
    C_ART_MODE=opts.defaultMode||'preview';
    cRenderArtPanel();
  }

  /* ===== تشغيل سكربت Skill في اللوحة الجانبية ===== */
  function cRunSkillScriptInline(title,script,inputText){
    var safeInput=JSON.stringify(String(inputText||''));
    var html='<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Inter,sans-serif;padding:24px;margin:0;color:#141413;background:#f8fafb;font-size:14px;line-height:1.6}pre{background:#fff;border:1px solid #e6e2da;padding:14px;border-radius:10px;overflow:auto}</style></head><body><div id="out"></div><script>'+
      'var INPUT='+safeInput+';var _out=document.getElementById("out");function print(x){var p=document.createElement("pre");p.textContent=typeof x==="object"?JSON.stringify(x,null,2):String(x);_out.appendChild(p);}'+
      'try{'+script.replace(/<\/script/gi,'<\\/script')+'}catch(e){print("Error: "+e.message);}'+
      '<\/script></body></html>';
    cOpenArtChipAndPanel({key:'sc-'+title,cmd:'/'+title,letter:'</>',title:title,sub:'Code · JavaScript',srcdoc:html,code:script});
  }

  function cTr(ar,fr,en){return tr({ar:ar,fr:fr,en:en});}
  function cGetJSON(k,def){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v!=null?v:def;}catch(e){return def;}}
  function cSetJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

  /* ===== تشغيل أي مهارة تفاعلية في اللوحة الجانبية (Split-Pane) ===== */
  function cMountInlineArtifact(opts){
    cOpenArtChipAndPanel(opts);
  }

`;
