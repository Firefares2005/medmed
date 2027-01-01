/* src/frontend/components/composer.js : قائمة + المنبثقة والإكمال التلقائي للأوامر / */
export const COMPOSER_JS = String.raw`
    var p=$('plus');if(p)p.classList.remove('open');
    var mb=$('cModelBtn');if(mb)mb.classList.remove('open');
  }
  function cShowTip(anchor,title,desc){
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var tip=document.createElement('div');
    tip.className='c-tip';
    tip.innerHTML='<b>'+esc(title)+'</b>'+esc(desc);
    document.body.appendChild(tip);
    var left=rtl()?(r.left-252):(r.right+8);
    if(left<8)left=r.right+8;
    if(left+252>innerWidth)left=Math.max(8,r.left-252);
    tip.style.left=left+'px';
    tip.style.top=Math.max(8,Math.min(innerHeight-110,r.top))+'px';
    C_TIP_EL=tip;
  }
  function cOpenPlusMenu(anchor){
    cCloseMenus();
    anchor.classList.add('open');
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop';
    var addItem=function(icon,label,extra,onClick,onHover){
      var b=btn(pop,'c-pop-it',ic(icon)+'<span>'+esc(label)+'</span>'+(extra?'<span class="c-meta">'+extra+'</span>':''),function(ev){
        cCloseMenus();onClick(ev);
      });
      if(onHover)b.onmouseenter=function(){onHover(b);};
      return b;
    };
    addItem(C_SVG.up,cTr('رفع ملف','Importer','Upload'),'<span class="c-kbd">Ctrl+U</span>',function(){if(!needLogin())$('fi').click();});
    addItem(C_SVG.file,cTr('لصق نص كمصدر','Coller un texte','Paste text'),'',function(){$('p-tools').classList.add('show-src');if(typeof openPaste==='function')openPaste();});
    addItem(C_SVG.grid,'Explore','',function(){pane('plug');});
    el(pop,'hr','');
    var skBtn=addItem(C_SVG.file,cTr('المهارات (Skills)','Skills','Skills'),ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(skBtn,'skill');
    },function(b){cOpenPluginsSub(b,'skill');});
    var artBtn=addItem(C_SVG.grid,'Artifacts',ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(artBtn,'artifact');
    },function(b){cOpenPluginsSub(b,'artifact');});
    var cnBtn=addItem(C_SVG.conn,cTr('الموصلات (Connectors)','Connectors','Connectors'),ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(cnBtn,'connector');
    },function(b){cOpenPluginsSub(b,'connector');});

    document.body.appendChild(pop);
    var top=Math.max(12,r.top-pop.offsetHeight-8);
    var left=rtl()?Math.max(8,r.right-pop.offsetWidth):Math.min(innerWidth-pop.offsetWidth-8,r.left);
    pop.style.top=top+'px';pop.style.left=left+'px';
    C_PLUS_EL=pop;
  }

  function cOpenPluginsSub(anchor,mode){
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var sub=document.createElement('div');
    sub.className='c-pop c-pop-sub';
    var ph=mode==='connector'?cTr('بحث في الموصلات…','Rechercher…','Search connectors'):mode==='artifact'?cTr('بحث في Artifacts…','Rechercher…','Search artifacts'):cTr('بحث في المهارات…','Rechercher…','Search skills');
    sub.innerHTML='<div class="c-pop-search"><input type="search" id="cSubQ" placeholder="'+esc(ph)+'"></div><div class="c-pop-scroll" id="cSubList"></div><hr>';
    var mng=btn(sub,'c-pop-it',ic(C_SVG.plug)+'<span>Explore</span><span class="c-meta">'+ic(C_SVG.ext)+'</span>',function(){
      cCloseMenus();C_HUB_TAB=mode==='connector'?'connectors':mode==='artifact'?'artifacts':'skills';pane('plug');
    });
    mng.style.fontWeight='600';

    document.body.appendChild(sub);
    var left=rtl()?(r.left-sub.offsetWidth-6):(r.right+6);
    if(left<8||left+sub.offsetWidth>innerWidth-8)left=Math.max(8,Math.min(innerWidth-sub.offsetWidth-8,r.left));
    sub.style.left=left+'px';
    sub.style.top=Math.max(12,Math.min(innerHeight-sub.offsetHeight-12,r.top-14))+'px';
    C_SUB_EL=sub;

    function fill(q){
      var box=sub.querySelector('#cSubList');box.innerHTML='';
      var ql=String(q||'').toLowerCase().trim();
      var all=cAllPlugins();
      var addedIds=cGetAdded();
      var items=[];
      if(mode==='skill')items=all.userSkills.concat(all.builtin.filter(function(s){return addedIds.indexOf(s.id)>=0;}));
      else if(mode==='artifact')items=cArtifactsList().filter(function(a){return addedIds.indexOf(a.id)>=0;});
      else items=all.connectors.filter(function(c){return c.id==='qbank-connector'||addedIds.indexOf(c.id)>=0||c.custom;});
      if(!items.length){
        el(box,'div','c-rec-empty',esc(cTr('لم تضف عناصر هنا بعد — افتح Explore للإضافة','Aucun élément ajouté — ouvrez Explore','Nothing added yet — open Explore to add')));
        return;
      }
      var ico=mode==='connector'?C_SVG.conn:mode==='artifact'?C_SVG.grid:C_SVG.file;
      items.forEach(function(it){
        var hay=(it.title+' '+(it.label||'')+' '+(it.desc||'')+' '+(it.cmd||'')).toLowerCase();
        if(ql&&hay.indexOf(ql)<0)return;
        var b=btn(box,'c-pop-it',ic(ico)+'<span>'+esc(it.title)+'</span>',function(){cCloseMenus();it.run();});
        b.onmouseenter=function(){cShowTip(b,it.title,it.desc||'');};
      });
    }
    fill('');
    var qi=sub.querySelector('#cSubQ');
    if(qi){qi.oninput=function(){fill(qi.value);};}
  }

  /* ===== الإكمال التلقائي / ===== */
  function cCloseSlash(){
    if(C_SLASH_EL){C_SLASH_EL.remove();C_SLASH_EL=null;}
    C_SLASH_LIST=[];C_SLASH_IDX=0;
  }
  function cOnSlashInput(){
    var s=$('say');if(!s)return;
    var v=s.value;
    if(!v||v.charAt(0)!=='/'||v.indexOf('\n')>=0){cCloseSlash();return;}
    var q=v.slice(1).toLowerCase().trim();
    var all=cAllPlugins();
    C_SLASH_LIST=all.userSkills.concat(all.builtin).filter(function(sk){
      if(!q)return true;
      return (sk.title+' '+(sk.cmd||'')+' '+sk.label+' '+sk.desc).toLowerCase().indexOf(q)>=0;
    }).slice(0,12);
    if(!C_SLASH_LIST.length){cCloseSlash();return;}
    C_SLASH_IDX=0;
    cRenderSlash();
  }
  function cRenderSlash(){
    var comp=document.querySelector('#p-tools .comp');if(!comp)return;
    if(!C_SLASH_EL){
      C_SLASH_EL=document.createElement('div');
      C_SLASH_EL.className='c-slash';
      comp.appendChild(C_SLASH_EL);
    }
    C_SLASH_EL.innerHTML='';
    C_SLASH_LIST.forEach(function(sk,i){
      var b=btn(C_SLASH_EL,'c-slash-it'+(i===C_SLASH_IDX?' on':''),
        '<span class="c-slash-cmd">'+esc(sk.cmd||('/'+sk.title))+'</span>'+
        '<span class="c-slash-desc">'+esc(sk.label)+'</span>'+
        '<span class="c-slash-tag">skill</span>',
        function(){cCloseSlash();sk.run();}
      );
      b.onmouseenter=function(){C_SLASH_IDX=i;all('.c-slash-it',function(x,k){x.classList.toggle('on',k===i);});};
    });
  }

`;
