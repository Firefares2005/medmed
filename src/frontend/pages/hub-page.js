/* src/frontend/pages/hub-page.js : صفحات المكتبة والاستكشاف وتفاصيل المهارات ونوافذ الإنشاء */
export const HUB_PAGE_JS = String.raw`
  /* ===== قائمة المهارات الحقيقية (كل الإنتاج والخوارزميات ينشئها الذكاء الاصطناعي مباشرة) ===== */
  var C_ARTIFACT_ONLY_IDS={};
  function cBuiltinSkills(){
    return [
      {id:'ecg-generator',kind:'skill',icon:'ecg',letter:'E',cmd:'/ecg-generator',title:'ecg-generator',
        label:cTr('مولّد ECG بالذكاء الاصطناعي','Générateur ECG IA','AI ECG generator'),
        desc:cTr('ينشئ الذكاء الاصطناعي ورقة تخطيط قلب 12 اشتقاقاً تفاعلية مباشرة في اللوحة الجانبية','L’IA génère un ECG 12 dérivations interactif','AI generates an interactive 12-lead ECG artifact directly'),
        run:function(){cInsertOrRun('/ecg-generator ');}},
      {id:'ecos-ecg',kind:'skill',icon:'ecg',letter:'O',cmd:'/ecos-ecg',title:'ecos-ecg',
        label:cTr('محاكاة ECOS ECG بالذكاء الاصطناعي','Simulation ECOS ECG IA','AI ECOS ECG Simulator'),
        desc:cTr('ينشئ الذكاء الاصطناعي محطة ECOS بمؤقت ورسم ECG وتصحيح من 10 نقاط','L’IA crée une station ECOS ECG complète','AI creates a full timed ECOS ECG station with rubric'),
        run:function(){cInsertOrRun('/ecos-ecg ');}},
      {id:'drugs-guide',kind:'skill',icon:'drug',letter:'D',cmd:'/drugs-guide',title:'drugs-guide',
        label:cTr('دليل الأدوية','Guide des médicaments','Drugs guide'),
        desc:cTr('بحث في الأدوية والبدائل والتداخلات الدوائية عبر الذكاء الاصطناعي','Médicaments, génériques et interactions','AI medicines, generics & interactions guide'),
        run:function(){cInsertOrRun('/drugs-guide ');}},
      {id:'icu-room',kind:'skill',icon:'icu',letter:'I',cmd:'/icu-room',title:'icu-room',
        label:cTr('غرفة الإنعاش','Salle de réanimation','ICU room'),
        desc:cTr('مونيتور حي وحالات إنعاش تفاعلية عبر الذكاء الاصطناعي','Cas et moniteur de réanimation IA','AI interactive ICU case & monitor'),
        run:function(){cInsertOrRun('/icu-room ');}},
      {id:'mind-map',kind:'skill',icon:'skill',letter:'M',cmd:'/mind-map',title:'mind-map',
        label:cTr('خريطة ذهنية تفاعلية','Carte mentale IA','AI Mind map'),
        desc:cTr('ينشئ الذكاء الاصطناعي خريطة ذهنية تفاعلية في اللوحة الجانبية','Carte mentale interactive générée par l’IA','AI generates an interactive mind-map artifact'),
        run:function(){cInsertOrRun('/mind-map ');}},
      {id:'summary-pdf',kind:'skill',icon:'skill',letter:'S',cmd:'/summary-pdf',title:'summary-pdf',
        label:cTr('ملخص PDF','Résumé PDF','Summary PDF'),
        desc:cTr('تلخيص الدروس والملفات بصيغة مركّزة ومنظمة','Résumer un cours ou PDF','Create concise structured summaries'),
        run:function(){cInsertOrRun('/summary-pdf ');}},
      {id:'detailed-explain',kind:'skill',icon:'skill',letter:'X',cmd:'/detailed-explain',title:'detailed-explain',
        label:cTr('شرح مفصل','Explication détaillée','Detailed explanation'),
        desc:cTr('شرح معمّق خطوة بخطوة لأي موضوع','Explication approfondie','Step-by-step deep explanation'),
        run:function(){cInsertOrRun('/detailed-explain ');}},
      {id:'mcq-quiz',kind:'skill',icon:'skill',letter:'Q',cmd:'/mcq-quiz',title:'mcq-quiz',
        label:cTr('توليد أسئلة QCM','Générer QCM','MCQ generator'),
        desc:cTr('توليد أسئلة اختيار من متعدد مع تصحيح وشرح','Générer des QCM interactifs','Generate MCQs with explanations'),
        run:function(){cInsertOrRun('/mcq-quiz ');}},
      {id:'notes-maker',kind:'skill',icon:'skill',letter:'N',cmd:'/notes-maker',title:'notes-maker',
        label:cTr('نقاط الدرس','Notes de cours','Lesson notes'),
        desc:cTr('استخراج أهم النقاط في قائمة مرتّبة','Extraire les points essentiels','Extract key bullet notes'),
        run:function(){cInsertOrRun('/notes-maker ');}},
      {id:'summary-table',kind:'skill',icon:'skill',letter:'T',cmd:'/summary-table',title:'summary-table',
        label:cTr('جدول مقارنة','Tableau résumé','Summary table'),
        desc:cTr('بناء جدول منظم للمفاهيم والمقارنات','Créer un tableau comparatif','Generate structured comparison tables'),
        run:function(){cInsertOrRun('/summary-table ');}},
      {id:'differential-dx',kind:'skill',icon:'skill',letter:'V',cmd:'/differential-dx',title:'differential-dx',
        label:cTr('جدول فروق','Différentiel','Differential table'),
        desc:cTr('مقارنة سريعة بين موضوعين أو تشخيصين','Comparaison rapide','Side-by-side comparison table'),
        run:function(){cInsertOrRun('/differential-dx ');}},
      {id:'patient-sim',kind:'skill',icon:'skill',letter:'P',cmd:'/patient-sim',title:'patient-sim',
        label:cTr('مريض افتراضي','Patient simulé','Simulated patient'),
        desc:cTr('محاورة حالة افتراضية خطوة بخطوة','Entretien clinique simulé','Interactive virtual case conversation'),
        run:function(){cInsertOrRun('/patient-sim ');}},
      {id:'thorax-xray',kind:'skill',icon:'skill',letter:'R',cmd:'/thorax-xray',title:'thorax-xray',
        label:cTr('حالة أشعة صدر','Télé-thorax','Chest X-ray case'),
        desc:cTr('تدريب تفاعلي على قراءة صور الصدر','Lecture thoracique','Practice chest X-ray interpretation'),
        run:function(){cInsertOrRun('/thorax-xray ');}},
      {id:'tlt-reader',kind:'skill',icon:'skill',letter:'L',cmd:'/tlt-reader',title:'tlt-reader',
        label:cTr('تفسير TLT','Lecture TLT','TLT reader'),
        desc:cTr('تحليل صورة أشعة صدر مرفقة','Analyser une image radiologique','Analyze radiology images'),
        run:function(){cInsertOrRun('/tlt-reader ');}},
      {id:'observation',kind:'skill',icon:'skill',letter:'C',cmd:'/observation',title:'observation',
        label:cTr('كتابة Observation','Observation','Observation note'),
        desc:cTr('توليد نموذج حالة مكتوبة منظمة','Observation structurée','Structured written observation'),
        run:function(){cInsertOrRun('/observation ');}},
      {id:'big-case',kind:'skill',icon:'skill',letter:'B',cmd:'/big-case',title:'big-case',
        label:cTr('حالة ضخمة','Grand cas','Big case'),
        desc:cTr('تحليل حالة مركبة متعددة الخطوات','Cas complexe','Multi-step complex case'),
        run:function(){cInsertOrRun('/big-case ');}},
      {id:'transcribe',kind:'skill',icon:'skill',letter:'A',cmd:'/transcribe',title:'transcribe',
        label:cTr('تفريغ صوت','Transcrire','Audio transcribe'),
        desc:cTr('تحويل التسجيلات الصوتية إلى نص','Transcrire un audio','Convert audio into text'),
        run:function(){cInsertOrRun('/transcribe ');}},
      {id:'audio-sum',kind:'skill',icon:'skill',letter:'U',cmd:'/audio-sum',title:'audio-sum',
        label:cTr('تلخيص صوت','Résumé audio','Audio summary'),
        desc:cTr('تلخيص المحاضرات الصوتية','Résumer un audio','Summarize audio lectures'),
        run:function(){cInsertOrRun('/audio-sum ');}},
      {id:'text-to-pdf',kind:'skill',icon:'skill',letter:'F',cmd:'/text-to-pdf',title:'text-to-pdf',
        label:cTr('تصدير PDF','Texte → PDF','Text to PDF'),
        desc:cTr('تجهيز وتنسيق النص للتصدير PDF','Exporter en PDF','Prepare structured PDF text'),
        run:function(){cInsertOrRun('/text-to-pdf ');}},
      {id:'skill-creator',kind:'skill',icon:'skill',letter:'+',cmd:'/skill-creator',title:'skill-creator',
        label:'skill-creator',
        desc:cTr('إنشاء مهارات جديدة وتعديلها وحفظها في قاعدة البيانات','Créer et modifier des skills','Create and save custom skills in database'),
        run:function(){cOpenSkillModal();}}
    ];
  }

  /* ===== الموصلات الموحدة (تشتغل مباشرة داخل الدردشة بدون فتح صفحة جديدة) ===== */
  function cBuiltinConnectors(){
    return [
      {id:'qbank-connector',kind:'connector',active:true,icon:'sinusale',letter:'S',img:'/sinusale-icon',
        title:cTr('بنوك الأسئلة (sinusale)','Banques de questions','Question Bank'),
        desc:cTr('موصل موحّد لبنك الأسئلة QCM — يرتبط مباشرة بشاشة الدردشة ويعرض الأسئلة والشرح تفاعلياً','Connecteur QCM directement dans le chat','Unified QBank connector — runs interactive QCM sessions directly inside chat'),
        sub:'Connector · sinusale',verified:true,
        run:function(){
          pane('tools');
          cToggleQBankConnector(true);
          var s=$('say');if(s)s.focus();
        }}
    ];
  }

  /* ===== جلب الـ Artifacts (كل إضافات D1 من جدول plugins: ECG، أصوات القلب، إلخ) ===== */
  function cLoadD1Plugins(){
    return fetch('/api/plg',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'list'})
    }).then(function(r){return r.json();}).then(function(r){
      var list=(r&&r.list)||[];
      var mine=(r&&r.mine)||[];
      var seen={};
      C_D1_PLUGINS=[];
      list.concat(mine).forEach(function(p){
        if(!p||!p.id||seen[p.id])return;
        seen[p.id]=1;
        C_D1_PLUGINS.push(p);
      });
      cRenderHub();
      return C_D1_PLUGINS;
    }).catch(function(){return C_D1_PLUGINS;});
  }

  function cOpenD1ArtifactInline(p){
    var key='plg-'+p.id;
    cOpenArtChipAndPanel({
      key:key,
      cmd:'/'+(p.name||'artifact').toLowerCase().replace(/\s+/g,'-'),
      letter:(p.icon&&p.icon.length<=3?p.icon:'A'),
      title:p.name||'Artifact',
      sub:(p.tag||'Code · HTML')+(p.author?' · '+p.author:''),
      loading:true
    });
    fetch('/api/plg',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'get',id:p.id,rev:!!p.rev})
    }).then(function(r){return r.json();}).then(function(r){
      var tab=C_ART_TABS.filter(function(t){return t.key===key;})[0];
      if(!tab)return;
      tab.loading=false;
      if(r&&r.code){tab.plgCode=r.code;tab.code=r.code;}
      else{tab.sub=cTr('تعذر تحميل هذا الـ Artifact','Erreur de chargement','Could not load artifact');}
      if(C_ART_ACTIVE===key)cRenderArtPanel();
    }).catch(function(){
      var tab=C_ART_TABS.filter(function(t){return t.key===key;})[0];
      if(tab){tab.loading=false;tab.sub=cTr('تعذر تحميل هذا الـ Artifact','Erreur de chargement','Could not load artifact');if(C_ART_ACTIVE===key)cRenderArtPanel();}
    });
  }

  function cArtifactsList(){
    return (C_D1_PLUGINS||[]).map(function(p){
      return {
        id:'d1-'+p.id,kind:'artifact',icon:'skill',
        letter:(p.icon&&p.icon.length<=3?p.icon:(p.name||'A').charAt(0).toUpperCase()),
        title:p.name||'Artifact',
        desc:p.descr||'',
        sub:(p.tag||'Artifact')+(p.author?' · '+p.author:''),
        verified:p.status==='approved',
        run:function(){cOpenD1ArtifactInline(p);}
      };
    });
  }

  function cCustomConnectors(){
    return cGetJSON(C_CUSTOM_CONN_KEY,[]).map(function(x){
      return {
        id:'custom-'+x.id,kind:x.kind||'mcp',active:x.active!==false,icon:x.kind==='connector'?'conn':'mcp',
        letter:(x.name||'C').charAt(0).toUpperCase(),title:x.name,
        desc:x.url||cTr('موصل مخصص','Connecteur personnalisé','Custom connector'),
        custom:true,raw:x,
        run:function(){
          if(x.url&&/^https?:\/\//i.test(x.url))window.open(x.url,'_blank','noopener');
          else toast(x.name);
        }
      };
    });
  }

  function cAllPlugins(){
    var builtins=cBuiltinSkills();
    var byName={};
    builtins.forEach(function(b){byName[b.title]=b;});
    var dbSkills=(C_DB_SKILLS||[]).filter(function(s){return !C_ARTIFACT_ONLY_IDS[s.name];}).map(function(s){
      var match=byName[s.name];
      if(match&&s.builtin){
        return {
          id:'skill-'+s.id,kind:'skill',active:true,builtin:true,icon:match.icon,letter:match.letter,
          cmd:match.cmd||('/'+s.name),title:s.name,label:match.label,desc:s.descr||match.desc,run:match.run
        };
      }
      return {
        id:'uskill-'+s.id,kind:'skill',active:!s.builtin,builtin:!!s.builtin,icon:'skill',letter:'/',
        cmd:'/'+s.name,title:s.name,label:'/'+s.name,desc:s.descr||cStripScript(s.body||'').slice(0,80),
        body:s.body||'',userSkill:s,script:cExtractScript(s.body||''),
        run:function(){
          var sc=cExtractScript(s.body||'');
          if(sc){cRunSkillScriptInline(s.name,sc,'');}
          else cInsertOrRun('/'+s.name+' ');
        }
      };
    });
    var userSkills=dbSkills.filter(function(s){return !s.builtin;});
    var builtinList=dbSkills.filter(function(s){return s.builtin;});
    if(!builtinList.length)builtinList=builtins;
    return {
      connectors:cBuiltinConnectors().concat(cCustomConnectors()),
      builtin:builtinList,
      userSkills:userSkills
    };
  }

  function cLoadUserSkills(){
    return fetch('/api/skills',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'list'})
    }).then(function(r){return r.json();}).then(function(r){
      C_DB_SKILLS=r.items||[];
      C_USER_SKILLS=C_DB_SKILLS.filter(function(s){return !s.builtin;});
      cRenderHub();
      return C_DB_SKILLS;
    }).catch(function(){cRenderHub();return C_DB_SKILLS;});
  }

  function cInsertOrRun(cmd){
    pane('tools');
    var s=$('say');
    if(!s)return;
    s.value=cmd.slice(-1)===' '?cmd:(cmd+' ');
    s.dispatchEvent(new Event('input'));
    s.focus();
  }

  /* ===== بطاقة مع شارة التوثيق الزرقاء وأيقونة sinusale ===== */
  var C_VERIFIED_SVG='<span class="c-pver-blue" title="Verified"><svg viewBox="0 0 24 24"><path d="M12 2l2.35 1.85 2.95-.2.9 2.8 2.6 1.45-.5 2.9 1.7 2.4-1.7 2.4.5 2.9-2.6 1.45-.9 2.8-2.95-.2L12 22l-2.35-1.85-2.95.2-.9-2.8-2.6-1.45.5-2.9-1.7-2.4 1.7-2.4-.5-2.9 2.6-1.45.9-2.8 2.95.2z"/><path d="M8.5 12.2l2.3 2.3 4.7-5"/></svg></span>';

  function cCardHtml(item){
    var icCls=item.icon==='conn'?'conn':item.icon==='mcp'?'mcp':item.icon==='ecg'?'ecg':item.icon==='drug'?'drug':item.icon==='icu'?'icu':'skill';
    var icoHtml=item.img?'<img src="'+esc(item.img)+'" alt="">':esc(item.letter);
    var ver=item.verified?C_VERIFIED_SVG:'';
    var sub=item.sub||(item.kind==='connector'?'Connector':item.kind==='mcp'?'MCP':item.kind==='artifact'?'Artifact':'Skill');
    return '<div class="c-pico '+icCls+'">'+icoHtml+'</div>'+
      '<div class="c-pbody"><div class="c-pname"><span dir="auto">'+esc(item.title)+'</span>'+ver+'</div>'+
      '<div class="c-pdesc" dir="auto">'+esc(item.desc||'')+'</div>'+
      '<div class="c-pcard-sub">'+esc(sub)+'</div></div>';
  }

  /* ===== صفحة تفاصيل المهارة / الـ Artifact / الموصل (مطابقة للصورة) ===== */
  function cOpenDetail(item,returnPane){
    C_DETAIL_ITEM=item;
    C_DETAIL_RETURN=returnPane||'plug';
    cRenderHub();
  }

  function cRenderDetailInto(root,item){
    if(!root||!item)return;
    var added=cIsAdded(item.id)||!!item.userSkill;
    var dtTab=root._dtTab||'overview';
    var selFile=root._selFile||'SKILL.md';
    var bodyTxt=cStripScript(item.body||item.desc||'');
    var scriptTxt=item.script||cExtractScript(item.body||'');
    var files=[
      {name:'plugin.json',content:JSON.stringify({name:item.title,kind:item.kind||'skill',version:'1.0.0',description:item.desc||'',command:item.cmd||('/'+item.title),hasScript:!!scriptTxt},null,2)},
      {name:'SKILL.md',content:'# '+item.title+'\n\n'+(item.desc||'')+'\n\n## Instructions\n'+(bodyTxt||item.desc||'')+'\n\n## Usage\n'+(item.cmd||('/'+item.title))}
    ];
    if(scriptTxt)files.push({name:'script.js',content:scriptTxt});
    var activeFile=files.filter(function(f){return f.name===selFile;})[0]||files[0];

    var icoHtml=item.img?'<img src="'+esc(item.img)+'" alt="">':esc(item.letter||'S');
    var ver=item.verified?C_VERIFIED_SVG:'';
    var sub=item.sub||(item.userSkill?cTr('مهارة خاصة بك','Private skill','Private skill'):'sinusale/skills');

    var h='<div class="c-dt">';
    h+='<button type="button" class="c-dt-back" id="cDtBack">← '+esc(cTr('رجوع','Retour','Back'))+'</button>';
    h+='<div class="c-dt-head">'+
      '<div class="c-dt-ico">'+icoHtml+'</div>'+
      '<div class="c-dt-meta"><div class="c-dt-title"><span>'+esc(item.title)+'</span>'+ver+'</div><div class="c-dt-sub">'+esc(sub)+'</div></div>'+
      '<div class="c-dt-acts">'+
        '<button type="button" class="c-dt-btn" id="cDtTry">'+esc(cTr('تشغيل في الدردشة','Ouvrir','Open in chat'))+'</button>'+
        (item.userSkill?'':'<button type="button" class="c-dt-add'+(added?' added':'')+'" id="cDtAdd">'+(added?esc(cTr('تمت الإضافة ✓','Ajouté ✓','Added ✓')):esc(cTr('إضافة','Ajouter','Add')))+'</button>')+
      '</div></div>';

    h+='<div class="c-dt-tabs">'+
      '<button type="button" data-dtt="overview" class="'+(dtTab==='overview'?'on':'')+'">Overview</button>'+
      '<button type="button" data-dtt="files" class="'+(dtTab==='files'?'on':'')+'">Files · '+files.length+'</button>'+
    '</div>';

    if(dtTab==='overview'){
      h+='<div class="c-dt-body">';
      h+='<p>'+esc(item.desc||'')+'</p>';
      h+='<div class="c-dt-card"><b>'+esc(cTr('طريقة الاستعمال','Utilisation','Installation & Usage'))+'</b><pre>'+esc(item.cmd||('/'+item.title))+'</pre></div>';
      if(scriptTxt){
        h+='<div class="c-dt-card"><b>script.js</b><pre>'+esc(scriptTxt)+'</pre></div>';
      }
      h+='</div>';
    }else{
      h+='<div class="c-files-box">'+
        '<div class="c-files-tree"><div class="c-ft-dir">skills / '+esc(item.title)+'</div>'+
        files.map(function(f){return '<button type="button" class="c-ft-it'+(f.name===activeFile.name?' on':'')+'" data-fn="'+esc(f.name)+'">'+esc(f.name)+'</button>';}).join('')+
        '</div>'+
        '<div class="c-files-view"><div class="c-fv-h"><span>/'+esc(activeFile.name)+'</span></div><div class="c-fv-b"><pre>'+esc(activeFile.content)+'</pre></div></div>'+
      '</div>';
    }
    h+='</div>';
    root.innerHTML=h;

    root.querySelector('#cDtBack').onclick=function(){C_DETAIL_ITEM=null;cRenderHub();};
    root.querySelector('#cDtTry').onclick=function(){C_DETAIL_ITEM=null;item.run();};
    var addBtn=root.querySelector('#cDtAdd');
    if(addBtn){
      addBtn.onclick=function(){
        var now=cToggleAdd(item.id);
        toast(now?('✓ '+cTr('تمت الإضافة إلى مكتبتك و +','Ajouté à votre bibliothèque','Added to your library & +')):cTr('تمت الإزالة','Retiré','Removed'));
        cRenderDetailInto(root,item);
      };
    }
    root.querySelectorAll('[data-dtt]').forEach(function(b){b.onclick=function(){root._dtTab=b.dataset.dtt;cRenderDetailInto(root,item);};});
    root.querySelectorAll('[data-fn]').forEach(function(b){b.onclick=function(){root._selFile=b.dataset.fn;cRenderDetailInto(root,item);};});
  }

  function cRenderHubInto(root,heading,onlyMine){
    if(!root)return;
    if(C_DETAIL_ITEM&&((onlyMine&&C_DETAIL_RETURN==='lib')||(!onlyMine&&C_DETAIL_RETURN==='plug'))){
      cRenderDetailInto(root,C_DETAIL_ITEM);
      return;
    }
    var all=cAllPlugins();
    var arts=cArtifactsList();
    var addedIds=cGetAdded();
    var q=C_HUB_Q.toLowerCase().trim();
    var match=function(x){
      if(!q)return true;
      return (x.title+' '+(x.label||'')+' '+(x.desc||'')+' '+(x.sub||'')).toLowerCase().indexOf(q)>=0;
    };

    var conns=all.connectors.filter(function(c){return !onlyMine||addedIds.indexOf(c.id)>=0;}).filter(match);
    var skills=(onlyMine?all.userSkills.concat(all.builtin.filter(function(s){return addedIds.indexOf(s.id)>=0;})):all.userSkills.concat(all.builtin)).filter(match);
    var artifacts=arts.filter(function(a){return !onlyMine||addedIds.indexOf(a.id)>=0;}).filter(match);

    var h='';
    h+='<div class="c-hub-bar">';
    h+='<div class="c-hub-search" style="flex:1;max-width:440px">'+ic(C_SVG.search)+'<input class="cHubQ" type="search" value="'+esc(C_HUB_Q)+'" placeholder="'+esc(cTr('بحث…','Rechercher…','Search'))+'"></div>';
    h+='<div class="c-hub-ctrls">';
    h+='<div class="c-seg-tabs">';
    [['all',cTr('الكل','Tout','All')],
     ['connectors','Connectors'],
     ['skills','Skills'],
     ['artifacts','Artifacts']].forEach(function(t){
      h+='<button type="button" data-ht="'+t[0]+'" class="'+(C_HUB_TAB===t[0]?'on':'')+'">'+esc(t[1])+'</button>';
    });
    h+='</div>';
    h+='<button type="button" class="c-new-btn cHubNew">'+esc(cTr('إضافة ▾','Ajouter ▾','Add ▾'))+'</button>';
    h+='</div></div>';

    if(onlyMine&&!conns.length&&!skills.length&&!artifacts.length&&!q){
      h+='<div class="c-empty-lib"><b>'+esc(cTr('مكتبتك فارغة حالياً','Votre bibliothèque est vide','Your library is empty'))+'</b>'+
        '<span>'+esc(cTr('افتح Explore لإضافة المهارات أو الموصلات أو Artifacts، وستظهر هنا وفي زر +','Ouvrez Explore pour ajouter des skills','Open Explore to add skills, connectors, or artifacts — they will appear here and in the + menu.'))+'</span><br>'+
        '<button type="button" id="cGoExpBtn">Explore</button></div>';
    }else{
      if(C_HUB_TAB==='all'||C_HUB_TAB==='connectors'){
        if(!onlyMine||conns.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Connectors</b><span>'+conns.length+'</span></div><div class="c-pgrid cGridConn"></div></div>';
      }
      if(C_HUB_TAB==='all'||C_HUB_TAB==='artifacts'){
        if(!onlyMine||artifacts.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Artifacts</b><span>'+artifacts.length+'</span></div><div class="c-pgrid cGridArt"></div></div>';
      }
      if(C_HUB_TAB==='all'||C_HUB_TAB==='skills'){
        if(!onlyMine||skills.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Skills</b><span>'+skills.length+'</span></div><div class="c-pgrid cGridSkill"></div></div>';
      }
    }

    root.innerHTML=h;

    var goExp=root.querySelector('#cGoExpBtn');if(goExp)goExp.onclick=function(){pane('plug');};
    var qi=root.querySelector('.cHubQ');
    if(qi)qi.oninput=function(){C_HUB_Q=qi.value;cRenderHub();var n=root.querySelector('.cHubQ');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);}};
    root.querySelectorAll('[data-ht]').forEach(function(b){b.onclick=function(){C_HUB_TAB=b.dataset.ht;cRenderHub();};});
    var nb=root.querySelector('.cHubNew');
    if(nb)nb.onclick=function(e){e.stopPropagation();cOpenNewDropdown(nb);};

    var fillGrid=function(cls,list){
      var g=root.querySelector('.'+cls);if(!g)return;
      if(!list.length){el(g,'div','mut',esc(cTr('لا توجد عناصر','Aucun élément','No items')));return;}
      list.forEach(function(item){
        var b=btn(g,'c-pcard',cCardHtml(item),function(){cOpenDetail(item,onlyMine?'lib':'plug');});
        b.title=item.desc||item.title;
      });
    };
    fillGrid('cGridConn',conns);
    fillGrid('cGridArt',artifacts);
    fillGrid('cGridSkill',skills);
  }

  function cRenderHub(){
    cRenderHubInto($('cHub'),cTr('مكتبتك','Votre bibliothèque','Your library'),true);
    cRenderHubInto($('cHubExplore'),'Explore',false);
  }

  /* ===== قائمة New v ===== */
  function cOpenNewDropdown(anchor){
    cCloseMenus();
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop';
    var add=function(ico,txt,fn){btn(pop,'c-pop-it',ic(ico)+'<span>'+esc(txt)+'</span>',function(){cCloseMenus();fn();});};
    add(C_SVG.conn,cTr('إضافة موصل / MCP مخصص','Ajouter un connecteur MCP','Add custom connector / MCP'),cOpenConnectorModal);
    add(C_SVG.file,cTr('إنشاء مهارة (Skill)','Créer un skill','Create a skill'),cOpenSkillModal);
    add('M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z',cTr('الإنشاء بالذكاء الاصطناعي','Créer avec l’IA','Create with AI'),function(){cInsertOrRun('/skill-creator ');});
    document.body.appendChild(pop);
    pop.style.top=(r.bottom+6)+'px';
    pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rtl()?r.left:r.right-pop.offsetWidth))+'px';
    C_PLUS_EL=pop;
  }

  /* ===== مودال إنشاء Skill (يحفظ في جدول skills بقاعدة البيانات) ===== */
  function cOpenSkillModal(){
    var ov=document.createElement('div');
    ov.className='c-modal-ov';
    ov.innerHTML='<div class="c-modal"><div class="c-modal-h"><b>'+esc(cTr('إنشاء مهارة جديدة','Nouveau skill','Create a skill'))+'</b><button type="button" id="cmX">✕</button></div>'+
      '<div class="c-modal-b">'+
      '<div><label>'+esc(cTr('اسم الأمر (a-z, 0-9, -)','Nom (a-z, 0-9, -)','Name (a-z, 0-9, -)'))+'</label><input id="cmSkName" dir="ltr" placeholder="my-skill"></div>'+
      '<div><label>'+esc(cTr('الوصف','Description','Description'))+'</label><input id="cmSkDesc" placeholder="'+esc(cTr('ماذا تفعل هذه المهارة؟','Que fait ce skill ?','What does this skill do?'))+'"></div>'+
      '<div><label>'+esc(cTr('التعليمات','Instructions','Instructions'))+'</label><textarea id="cmSkBody" rows="4" dir="auto" placeholder="'+esc(cTr('اكتب التعليمات التي سيتبعها المساعد...','Écrivez les instructions...','Write instructions for the assistant...'))+'"></textarea></div>'+
      '<div><label>'+esc(cTr('سكربت برمجي اختياري (JavaScript)','Script JS (optionnel)','Executable Script (JS, optional)'))+'</label><textarea id="cmSkScript" rows="4" dir="ltr" style="font-family:ui-monospace,Consolas,monospace;font-size:12.5px" placeholder="print(&quot;Hello from skill!&quot;);"></textarea></div>'+
      '</div><div class="c-modal-f"><button type="button" id="cmCancel">'+esc(cTr('إلغاء','Annuler','Cancel'))+'</button><button type="button" class="solid" id="cmSave">'+esc(cTr('حفظ','Enregistrer','Save'))+'</button></div></div>';
    document.body.appendChild(ov);
    var close=function(){ov.remove();};
    ov.querySelector('#cmX').onclick=close;
    ov.querySelector('#cmCancel').onclick=close;
    ov.onclick=function(e){if(e.target===ov)close();};
    ov.querySelector('#cmSave').onclick=function(){
      if(needLogin()){close();return;}
      var rawBody=ov.querySelector('#cmSkBody').value.trim();
      var rawScript=ov.querySelector('#cmSkScript').value.trim();
      var finalBody=rawBody+(rawScript?('\n\n\x60\x60\x60js-script\n'+rawScript+'\n\x60\x60\x60'):'');
      post('/api/skills',{act:'save',name:ov.querySelector('#cmSkName').value,descr:ov.querySelector('#cmSkDesc').value,body:finalBody})
        .then(function(){toast('✓ '+cTr('تم حفظ المهارة الخاصة بك','Skill privé enregistré','Private skill saved'));close();cLoadUserSkills();})
        .catch(function(){toast(cTr('تحقق من الاسم (a-z, 0-9, -) والتعليمات','Vérifiez le nom et les instructions','Check name (a-z, 0-9, -) and instructions'));});
    };
  }

  /* ===== مودال إضافة Connector / MCP مخصص ===== */
  function cOpenConnectorModal(){
    var ov=document.createElement('div');
    ov.className='c-modal-ov';
    ov.innerHTML='<div class="c-modal"><div class="c-modal-h"><b>'+esc(cTr('إضافة موصل أو خادم MCP','Ajouter un connecteur / MCP','Add custom connector / MCP'))+'</b><button type="button" id="cmX">✕</button></div>'+
      '<div class="c-modal-b">'+
      '<div><label>'+esc(cTr('النوع','Type','Type'))+'</label><select id="cmCnKind"><option value="mcp">MCP Server</option><option value="connector">Connector</option></select></div>'+
      '<div><label>'+esc(cTr('الاسم','Nom','Name'))+'</label><input id="cmCnName" placeholder="e.g. GitHub, Supabase, Notion"></div>'+
      '<div><label>'+esc(cTr('الرابط / Endpoint','URL / Endpoint','URL / Endpoint'))+'</label><input id="cmCnUrl" dir="ltr" placeholder="https://..."></div>'+
      '</div><div class="c-modal-f"><button type="button" id="cmCancel">'+esc(cTr('إلغاء','Annuler','Cancel'))+'</button><button type="button" class="solid" id="cmSave">'+esc(cTr('إضافة','Ajouter','Add'))+'</button></div></div>';
    document.body.appendChild(ov);
    var close=function(){ov.remove();};
    ov.querySelector('#cmX').onclick=close;
    ov.querySelector('#cmCancel').onclick=close;
    ov.onclick=function(e){if(e.target===ov)close();};
    ov.querySelector('#cmSave').onclick=function(){
      var nm=ov.querySelector('#cmCnName').value.trim();
      var url=ov.querySelector('#cmCnUrl').value.trim();
      var kind=ov.querySelector('#cmCnKind').value;
      if(!nm){toast(cTr('أدخل الاسم','Entrez un nom','Enter a name'));return;}
      var list=cGetJSON(C_CUSTOM_CONN_KEY,[]);
      list.push({id:Date.now(),name:nm,url:url,kind:kind,active:true});
      cSetJSON(C_CUSTOM_CONN_KEY,list);
      toast('✓ '+nm);close();cRenderHub();
    };
  }

`;
