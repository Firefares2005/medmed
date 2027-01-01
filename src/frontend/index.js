/* src/frontend/index.js : نقطة التجميع الرئيسية للواجهة الأمامية */
import { THEME_CSS } from "./styles/theme.css.js";
import { QBANK_CARD_JS } from "./components/qbank-card.js";
import { ARTIFACT_PANEL_JS } from "./components/artifact-panel.js";
import { SIDEBAR_JS } from "./components/sidebar.js";
import { MODEL_PICKER_JS } from "./components/model-picker.js";
import { COMPOSER_JS } from "./components/composer.js";
import { HUB_PAGE_JS } from "./pages/hub-page.js";

export const FRONTEND_CSS = THEME_CSS;

const CORE_HEAD_JS = String.raw`
/* ========== طبقة الواجهة الموحدة: كل شيء داخل الدردشة + Artifacts + جلسات محفوظة لكل مستخدم ========== */
(function(){
  var C_SVG={
    star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.2l1.45 6.4 5.7-3.25-3.25 5.7 6.4 1.45-6.4 1.45 3.25 5.7-5.7-3.25L12 22.8l-1.45-6.4-5.7 3.25 3.25-5.7L1.7 12.5l6.4-1.45-3.25-5.7 5.7 3.25z"/></svg>',
    plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    lib:'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4 1-3 14-4-1',
    compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',
    search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',
    file:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
    up:'M12 16V4M7 9l5-5 5 5M4 20h16',
    arrow:'M9 6l6 6-6 6',
    ext:'M7 17L17 7M9 7h8v8',
    check:'M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
    conn:'M8 12h8M12 8v8M5 12a7 7 0 1 0 14 0a7 7 0 0 0-14 0',
    mcp:'M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4',
    trash:'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
    full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'
  };
  var C_CUSTOM_CONN_KEY='c_custom_connectors_v1';
  var C_DB_SKILLS=[];
  var C_USER_SKILLS=[];
  var C_D1_PLUGINS=[];
  var C_HUB_TAB='all';
  var C_HUB_Q='';
  var C_CUR_SESSION=null;
  var C_DETAIL_ITEM=null;
  var C_DETAIL_RETURN='plug';
  var C_ACTIVE_CONNECTOR=null;
  var C_MODEL=get('c_model')||'nephron';
  var C_EFFORT=get('c_effort')||'medium';
`;

const CORE_BOOT_JS = String.raw`
  /* ===== بناء الهيكل ===== */
  function cSetupShell(){
    var aside=document.querySelector('aside');
    if(!aside||aside.dataset.claudeReady)return;
    aside.dataset.claudeReady='1';

    if(!window.matchMedia||!window.matchMedia('(max-width:700px)').matches){
      document.body.classList.add('wide');
    }

    /* صف العلامة التجارية */
    var brand=document.createElement('div');
    brand.className='c-brand-row';
    var wideBtn=$('wide');
    var bname=document.createElement('span');
    bname.className='c-brand-name';
    bname.textContent='sinusale';
    brand.appendChild(wideBtn);
    brand.appendChild(bname);
    aside.insertBefore(brand,aside.firstChild);

    /* قسم سجل الجلسات */
    var rec=document.createElement('div');
    rec.className='c-recents';
    rec.innerHTML='<div class="c-rec-hd"><span id="cRecTitle"></span></div><div class="c-rec-list" id="cRecList"></div>';
    aside.insertBefore(rec,$('me'));

    /* شريط الخطة */
    var hdr=document.querySelector('main > header');
    if(hdr){
      var pill=document.createElement('div');
      pill.className='c-plan-pill';
      pill.id='cPlanPill';
      hdr.appendChild(pill);
    }

    /* التحية في شاشة المحادثة */
    var hero=document.querySelector('#p-tools .hero');
    if(hero){
      var gr=document.createElement('h1');
      gr.className='c-greet';
      gr.id='cGreet';
      hero.insertBefore(gr,hero.firstChild);
    }

    /* زر اختيار الموديل والجهد في شريط الإدخال (مثل Claude) */
    var crow=document.querySelector('#p-tools .crow');
    if(crow){
      var mb=document.createElement('button');
      mb.type='button';
      mb.id='cModelBtn';
      mb.className='c-model-btn';
      crow.insertBefore(mb,$('mic'));
      mb.onclick=function(e){
        e.stopPropagation();
        if(C_PLUS_EL)cCloseMenus();
        else cOpenModelMenu(mb);
      };
      cUpdateModelBtn();
    }

    /* تهيئة #p-lib و #p-plug لعرض نفس صفحة Artifacts فوراً */
    var plib=$('p-lib');
    if(plib){plib.innerHTML='<div class="c-hub" id="cHub"></div>';}
    var pplug=$('p-plug');
    if(pplug&&!$('cHubExplore')){
      var wrap=document.createElement('div');
      wrap.className='c-hub-wrap';
      wrap.innerHTML='<div class="c-hub" id="cHubExplore"></div>';
      pplug.insertBefore(wrap,pplug.firstChild);
      var plgList=$('plgList');if(plgList)plgList.style.display='none';
      var plgProf=$('plgProf');if(plgProf)plgProf.style.display='none';
    }

    /* زر + New يبدأ جلسة جديدة */
    $('new').onclick=cNewChat;
    $('clr').onclick=cNewChat;

    /* زر + يفتح قائمة Skills & Artifacts */
    $('plus').onclick=function(e){
      e.stopPropagation();
      if(C_PLUS_EL)cCloseMenus();
      else cOpenPlusMenu(e.currentTarget);
    };

    /* دردشة عادية مثل Claude + حفظ الجلسة لكل مستخدم */
    sendNow=function(){
      var v=$('say').value.trim();
      if(needLogin())return;
      if(PEND){if(!v)return toast(tr(TX.askph));return fire(PEND,v);}
      if(!v)return;

      /* إذا كان الأمر مطابقاً لمهارة تفاعلية (ECG / Drugs / ICU / Mind Map) نفتحها مباشرة داخل الدردشة */
      if(C_ACTIVE_CONNECTOR==='qbank'&&v.charAt(0)!=='/'){
        cPushMsg('user',v);
        $('say').value='';grow();
        return run({text:v,connector:'qbank',model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,{n:'sinusale QBank',i:'chat',c:1});
      }

      if(v.charAt(0)==='/'){
        var cmd0=v.split(/\s+/)[0].slice(1).toLowerCase();
        var rest=v.slice(cmd0.length+1).trim();
        var dbSk=(C_DB_SKILLS||[]).filter(function(s){return s.name.toLowerCase()===cmd0;})[0];
        if(dbSk){
          var sc=cExtractScript(dbSk.body||'');
          if(sc){$('say').value='';grow();cCloseSlash();cRunSkillScriptInline(dbSk.name,sc,rest);return;}
        }
        if(cmd0==='skill-creator'){$('say').value='';grow();cCloseSlash();cOpenSkillModal();return;}
      }

      cPushMsg('user',v);
      $('say').value='';grow();
      if(v.charAt(0)==='/'){
        var a=actOf(v);
        SIM=!!(a&&a[4]==='sim'&&!(a[3]&1));drawAtts();
        return run({text:v,model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,a?{n:tr(a[2]),i:a[0],c:1}:{n:v.split(/\s+/)[0],i:'chat',c:1});
      }
      if(SRC)return run({text:'/ask '+v,model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,{n:tr(ACTS[7][2]),i:'chat',c:1});
      if(SIM)return run({text:v,model:C_MODEL,effort:C_EFFORT,replyText:lastBot()},v,{n:'',i:'user',c:1});
      return run({text:v,model:C_MODEL,effort:C_EFFORT,src:null},v,{n:'',i:'chat',c:1});
    };
    $('send').onclick=sendNow;

    /* حفظ رد المساعد + عرض التفكير المنظم + فتح أي Artifact تلقائياً في اللوحة الجانبية + عرض جلسة QBank */
    function cRenderThinking(thinking,model,effort){
      if(!thinking)return;
      var feed=$('feed');if(!feed)return;
      var det=document.createElement('details');
      det.className='c-think';
      det.innerHTML='<summary><span>💭 '+esc(cTr('التفكير المنظم','Réflexion','Thinking'))+' · '+esc(model||'Nephron')+' ('+esc(effort||'medium')+')</span></summary><div class="c-think-body" dir="auto">'+esc(thinking)+'</div>';
      feed.appendChild(det);
    }

    var _origApplyOut=applyOut;
    applyOut=function(out){
      var restOut=[];
      var qbItems=[];
      (out||[]).forEach(function(o){
        if(o&&o.thinking)cRenderThinking(o.thinking,o.model,o.effort);
        if(o&&o.t==='qbank')qbItems.push(o);
        else restOut.push(o);
      });
      if(restOut.length)_origApplyOut(restOut);
      qbItems.forEach(function(qb){cRenderQBankCard(qb);});
      try{
        restOut.forEach(function(o){
          if(!o||o.t!=='msg'||!o.text)return;
          cPushMsg('assistant',o.text);
          var hm=/\x60\x60\x60(html|svg|javascript|js|css|python|py|json)\s*\n([\s\S]*?)\x60\x60\x60/i.exec(o.text);
          if(hm){
            var langTag=hm[1].toLowerCase();
            var code=hm[2].trim();
            var isVisual=(langTag==='html'||langTag==='svg');
            var tm=/<title>([^<]+)<\/title>/i.exec(code);
            var title=(tm&&tm[1].trim())||(isVisual?'artifact.html':'code.'+langTag);
            var key='ai-art-'+Date.now();
            cOpenArtChipAndPanel({
              key:key,cmd:'',letter:'</>',title:title,
              sub:'Code · '+langTag.toUpperCase(),
              plgCode:isVisual?code:null,
              code:code,
              defaultMode:isVisual?'preview':'code'
            });
          }
        });
      }catch(e){}
    };

    $('say').addEventListener('keydown',function(e){
      if(C_SLASH_EL&&C_SLASH_LIST.length){
        if(e.key==='ArrowDown'){e.preventDefault();C_SLASH_IDX=(C_SLASH_IDX+1)%C_SLASH_LIST.length;cRenderSlash();return;}
        if(e.key==='ArrowUp'){e.preventDefault();C_SLASH_IDX=(C_SLASH_IDX-1+C_SLASH_LIST.length)%C_SLASH_LIST.length;cRenderSlash();return;}
        if(e.key==='Escape'){e.preventDefault();cCloseSlash();return;}
        if((e.key==='Enter'||e.key==='Tab')&&!e.shiftKey){
          e.preventDefault();e.stopImmediatePropagation();
          var picked=C_SLASH_LIST[C_SLASH_IDX];
          if(picked){cCloseSlash();picked.run();}
          return;
        }
      }
    },true);
    $('say').addEventListener('input',cOnSlashInput);

    document.addEventListener('click',function(e){
      if(C_PLUS_EL&&!e.target.closest('.c-pop')&&!e.target.closest('#plus')&&!e.target.closest('#cModelBtn'))cCloseMenus();
      if(C_SLASH_EL&&!e.target.closest('.c-slash')&&!e.target.closest('#say'))cCloseSlash();
    });

    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  }

  function cUpdateTexts(){
    var nm=get('uname')||(tgUser&&tgUser().first_name)||'';
    var gr=$('cGreet');
    if(gr){
      var hi=nm?cTr('مرحباً، ','Bonjour, ','Welcome, ')+esc(nm):cTr('كيف أساعدك اليوم؟','Comment puis-je vous aider ?','How can I help you today?');
      gr.innerHTML='<span dir="auto">'+hi+'</span>';
    }
    var say=$('say');
    if(say&&!SRC&&!PEND)say.placeholder=cTr('كيف أساعدك اليوم؟ (اكتب / للمهارات)','Comment puis-je vous aider ? (/ pour les skills)','How can I help you today? (type / for skills)');
    var pp=$('cPlanPill');
    if(pp)pp.innerHTML='';
    var rt=$('cRecTitle');if(rt)rt.textContent=cTr('جلساتك','Vos sessions','Your chats');

    /* الشريط الجانبي: New + Your library + Explore */
    var newB=$('new');if(newB)newB.innerHTML=ic(I.plus)+'<span>'+esc(cTr('جلسة جديدة','Nouveau','New'))+'</span>';
    var navs=[
      ['lib',C_SVG.lib,cTr('مكتبتك','Bibliothèque','Your library')],
      ['plug',C_SVG.compass,'Explore']
    ];
    navs.forEach(function(a){
      var b=document.querySelector('aside [data-p='+a[0]+']');
      if(b){
        b.innerHTML=ic(a[1])+'<span>'+esc(a[2])+'</span>';
        b.title=a[2];b.setAttribute('aria-label',a[2]);
      }
    });
  }

  /* ===== قائمة (+) المنبثقة ===== */
  /* ===== ربط مع pane() و setLang() ===== */
  var _origPane=pane;
  pane=function(p){
    cCloseMenus();cCloseSlash();
    document.body.classList.toggle('c-subpane',p!=='tools');
    _origPane(p);
    if(p==='lib'||p==='plug'){
      C_DETAIL_ITEM=null;
      cRenderHub();
      ready.then(function(){cLoadUserSkills();cLoadD1Plugins();});
    }
    if(p==='tools'){$('p-tools').classList.remove('show-src');cUpdateTexts();cRenderRecents();}
  };
  var _origSetLang=setLang;
  setLang=function(l){
    _origSetLang(l);
    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  };

  /* تهيئة فورية */
  cSetupShell();
  pane('tools');
  ready.then(function(){
    cLoadUserSkills();
    cLoadD1Plugins();
    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  });
})();
`;

export const FRONTEND_JS = [
  CORE_HEAD_JS,
  QBANK_CARD_JS,
  ARTIFACT_PANEL_JS,
  SIDEBAR_JS,
  HUB_PAGE_JS,
  MODEL_PICKER_JS,
  COMPOSER_JS,
  CORE_BOOT_JS,
].join("\n");
