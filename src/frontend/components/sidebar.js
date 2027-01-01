/* src/frontend/components/sidebar.js : الشريط الجانبي وإدارة الجلسات المحفوظة لكل مستخدم */
export const SIDEBAR_JS = String.raw`
  /* ===== معرّف المستخدم الحالي لعزل الجلسات ===== */
  function cUid(){
    try{
      if(TOK&&TOK.indexOf('.')>0){
        var p=TOK.split('.')[0];
        if(p)return p;
      }
      var tu=tgUser&&tgUser();
      if(tu&&tu.id)return 'tg_'+tu.id;
    }catch(e){}
    return 'guest';
  }
  function cSessKey(){return 'c_sessions_u_'+cUid();}
  function cLoadSessions(){return cGetJSON(cSessKey(),[]);}
  function cSaveSessions(list){cSetJSON(cSessKey(),(list||[]).slice(0,30));}

  function cEnsureSession(firstText){
    if(C_CUR_SESSION)return C_CUR_SESSION;
    var title=String(firstText||cTr('محادثة جديدة','Nouvelle discussion','New chat')).trim().replace(/\s+/g,' ').slice(0,60);
    C_CUR_SESSION='s_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
    var list=cLoadSessions();
    list.unshift({id:C_CUR_SESSION,title:title,ts:Date.now(),msgs:[]});
    cSaveSessions(list);
    cRenderRecents();
    return C_CUR_SESSION;
  }
  function cPushMsg(role,text){
    var sid=cEnsureSession(role==='user'?text:'');
    var list=cLoadSessions();
    var s=list.filter(function(x){return x.id===sid;})[0];
    if(!s){s={id:sid,title:String(text||'').slice(0,60),ts:Date.now(),msgs:[]};list.unshift(s);}
    s.msgs=s.msgs||[];
    s.msgs.push({role:role,text:String(text||'').slice(0,12000),ts:Date.now()});
    s.ts=Date.now();
    cSaveSessions(list);
    cRenderRecents();
  }
  function cRestoreSession(sid){
    var list=cLoadSessions();
    var s=list.filter(function(x){return x.id===sid;})[0];
    if(!s)return;
    cStashInteractive();
    C_CUR_SESSION=s.id;
    pane('tools');
    var feed=$('feed');
    if(feed)feed.innerHTML='';
    ITEMS={};PEND=null;SIM=false;
    (s.msgs||[]).forEach(function(m){
      if(m.role==='user'){
        el(feed,'div','msg me').textContent=m.text;
      }else{
        var d=el(feed,'div','msg bot plain');
        var md=el(d,'div','md');md.setAttribute('dir','auto');
        md.innerHTML=(typeof tmd==='function')?tmd(m.text):esc(m.text);
      }
    });
    tl().classList.toggle('empty',!(s.msgs&&s.msgs.length));
    tstate();cRenderRecents();
  }
  function cDeleteSession(sid){
    var list=cLoadSessions().filter(function(x){return x.id!==sid;});
    cSaveSessions(list);
    if(C_CUR_SESSION===sid){cNewChat();}
    else cRenderRecents();
  }
  /* ===== إغلاق اللوحة الجانبية ومسح عناصر الـ DOM التفاعلية بأمان ===== */
  function cNewChat(){
    C_ART_TABS=[];C_ART_ACTIVE=null;
    cStashInteractive();
    var ptools=$('p-tools');if(ptools)ptools.classList.remove('has-art');
    C_CUR_SESSION=null;
    var feed=$('feed');if(feed)feed.innerHTML='';
    ITEMS={};PEND=null;SIM=false;
    tl().classList.add('empty');
    drawAtts();tstate();
    pane('tools');cRenderRecents();
    var say=$('say');if(say){say.value='';grow();setTimeout(function(){say.focus();},50);}
  }

  /* ===== إرجاع العناصر التفاعلية (ECG / Drugs / ICU / QB) لمكانها الآمن قبل مسح المحادثة ===== */
  function cStashInteractive(){
    var pv=$('plgView');
    ['p-ecg','p-drugs','p-etio'].forEach(function(id){
      var node=$(id);
      if(node&&pv&&node.parentNode!==pv){
        node.hidden=true;
        pv.appendChild(node);
      }
    });
    var qbNode=$('p-qb'),panesEl=$('panes');
    if(qbNode&&panesEl&&qbNode.parentNode!==panesEl){panesEl.appendChild(qbNode);}
    C_MOUNTED={};
  }

  /* ===== عرض الجلسات المحفوظة في الشريط الجانبي (لكل مستخدم وحده) ===== */
  function cRenderRecents(){
    var box=$('cRecList');if(!box)return;
    var list=cLoadSessions();
    box.innerHTML='';
    if(!list.length){
      el(box,'div','c-rec-empty',esc(cTr('لا توجد جلسات بعد','Aucune session','No sessions yet')));
      return;
    }
    list.forEach(function(item){
      var row=el(box,'div','c-rec-row'+(item.id===C_CUR_SESSION?' on':''));
      var b=btn(row,'c-rec-item','<span class="c-rec-t" dir="auto">'+esc(item.title)+'</span>',function(){
        cRestoreSession(item.id);
      });
      b.title=item.title;
      var del=btn(row,'c-rec-del',ic(C_SVG.trash),function(ev){
        ev.stopPropagation();
        cDeleteSession(item.id);
      });
      del.title=cTr('حذف','Supprimer','Delete');
    });
  }

`;
