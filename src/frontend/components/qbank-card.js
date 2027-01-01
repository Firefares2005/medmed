/* src/frontend/components/qbank-card.js : موصل بنوك الأسئلة داخل الدردشة وبطاقة الجلسة التفاعلية */
export const QBANK_CARD_JS = String.raw`
  var C_MODEL_LIST=[
    {id:'cortex',name:'Cortex',badge:'Ultra 550B',desc:cTr('الأقوى للتفكير العميق والمهام المعقدة (OpenRouter)','Ultra 550B (OpenRouter)','For your toughest challenges (Nemotron Ultra 550B)')},
    {id:'nephron',name:'Nephron',badge:'GPT-OSS 120B',desc:cTr('متوازن وعالي الكفاءة للمهام اليومية والطبية','Équilibré (GPT-OSS 120B)','Most efficient for everyday & medical tasks')},
    {id:'shiro',name:'Shiro',badge:'Fast',desc:cTr('الأسرع للإجابات السريعة','Le plus rapide','Fastest for quick answers')}
  ];
  var C_MOUNTED={};
  var C_PLUS_EL=null,C_SUB_EL=null,C_TIP_EL=null,C_SLASH_EL=null,C_SLASH_IDX=0,C_SLASH_LIST=[];

  function cToggleQBankConnector(on){
    C_ACTIVE_CONNECTOR=on?'qbank':null;
    var bar=$('cConnBar');
    if(!bar){
      var comp=document.querySelector('#p-tools .comp');
      if(comp){
        bar=document.createElement('div');
        bar.id='cConnBar';bar.className='c-conn-bar';
        comp.insertBefore(bar,comp.firstChild);
      }
    }
    if(bar){
      bar.innerHTML='';
      bar.hidden=!C_ACTIVE_CONNECTOR;
      if(C_ACTIVE_CONNECTOR){
        var pill=el(bar,'span','c-conn-pill','<img src="/sinusale-icon" alt=""><span>'+esc(cTr('بنوك الأسئلة (sinusale)','Banques de questions','Question Bank'))+'</span>');
        btn(pill,'','✕',function(){cToggleQBankConnector(false);});
      }
    }
    var say=$('say');
    if(say){
      say.placeholder=C_ACTIVE_CONNECTOR
        ?cTr('اكتب المادة أو الدرس أو اطلب سيشن كاملة (مثال: 10 أسئلة في الكارديو)...','Sujet, module ou session complète…','Ask for a topic or full exam session…')
        :cTr('كيف أساعدك اليوم؟ (اكتب / للمهارات)','Comment puis-je vous aider ? (/ pour les skills)','How can I help you today? (type / for skills)');
    }
  }

  /* تشغيل إضافات D1 داخل iframe معزول */
  function cRunPluginHtml(box,code){
    var ifr=document.createElement('iframe');
    ifr.setAttribute('sandbox','allow-scripts allow-forms');
    ifr.style.cssText='width:100%;height:100%;border:0;background:#fff';
    var raw=String(code||'');
    var doc=/^\s*<!doctype|^\s*<html/i.test(raw)?raw:
      '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{--bg:#fff;--card:#fff;--soft:#f3f1ec;--ink:#141413;--mut:#6e6b64;--line:#e6e2da}*{box-sizing:border-box}body{margin:0;padding:14px;font-family:Inter,sans-serif;background:var(--bg);color:var(--ink)}</style></head><body>'+raw+'</body></html>';
    ifr.srcdoc=doc;
    box.innerHTML='';
    box.appendChild(ifr);
  }

  /* ===== بطاقة جلسة بنوك الأسئلة التفاعلية داخل الدردشة ===== */
  function cRenderQBankCard(data){
    var feed=$('feed');if(!feed)return;
    var qs=(data&&data.questions)||[];
    if(!qs.length)return;
    var card=el(feed,'div','msg c-qb-card');
    var st={i:0,ans:{},checked:{},qs:qs,title:data.title||'QCM',source:data.source||'sinusale QBank',end:false};

    function draw(){
      var n=st.qs.length,i=st.i,q=st.qs[i];
      var okN=0,noN=0;
      st.qs.forEach(function(item,idx){
        if(!st.checked[idx])return;
        var picked=st.ans[idx]||[];
        var right=item.ans||[0];
        var same=picked.length===right.length&&picked.every(function(v,k){return v===right[k];});
        if(same)okN++;else noN++;
      });

      var h='<div class="c-qb-h">'+
        '<img src="/sinusale-icon" alt="">'+
        '<div class="c-qb-ht"><b dir="auto">'+esc(st.title)+'</b><small>'+esc(st.source)+'</small></div>'+
        '<div class="c-qb-stats"><span dir="ltr">'+(st.end?n:i+1)+' / '+n+'</span><span style="color:var(--ok)" dir="ltr">✓ '+okN+'</span><span style="color:var(--no)" dir="ltr">✗ '+noN+'</span></div>'+
      '</div>'+
      '<div class="c-qb-prog"><i style="width:'+Math.round((Object.keys(st.checked).length/n)*100)+'%"></i></div>';

      if(st.end){
        var pct=n?Math.round((okN/n)*100):0;
        h+='<div class="c-qb-res">'+
          '<div class="c-qb-ring" style="--p:'+pct+'"><span dir="ltr">'+pct+'%</span></div>'+
          '<h3 style="margin:0 0 6px">'+esc(cTr('نتيجة الجلسة','Score de la session','Session Score'))+'</h3>'+
          '<div class="mut">✓ '+okN+' &nbsp;·&nbsp; ✗ '+noN+'</div>'+
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px">'+
            '<button type="button" id="cQbReview">'+esc(cTr('مراجعة الأسئلة','Revoir','Review'))+'</button>'+
            '<button type="button" class="solid" id="cQbRedo">'+esc(cTr('إعادة الجلسة','Recommencer','Restart'))+'</button>'+
          '</div></div>';
        card.innerHTML=h;
        card.querySelector('#cQbReview').onclick=function(){st.end=false;st.i=0;draw();};
        card.querySelector('#cQbRedo').onclick=function(){st.end=false;st.i=0;st.ans={};st.checked={};draw();};
        return;
      }

      var multi=(q.ans&&q.ans.length>1);
      var picked=st.ans[i]||[];
      var isDone=!!st.checked[i];
      var right=q.ans||[0];

      h+='<div class="c-qb-b">';
      h+='<div class="c-qb-tags">';
      if(q.subject)h+='<span>'+esc(q.subject)+'</span>';
      if(q.year)h+='<span>'+esc(q.year)+'</span>';
      h+='<span>'+(multi?esc(cTr('عدة إجابات','Choix multiple','Multiple choice')):esc(cTr('إجابة واحدة','Choix unique','Single choice')))+'</span>';
      h+='</div>';
      h+='<p class="c-qb-q" dir="auto">'+esc(q.q)+'</p>';
      h+='<div class="c-qb-opts">';
      q.opts.forEach(function(opt,k){
        var cls='c-qb-opt';
        var mark='';
        if(isDone){
          if(right.indexOf(k)>=0){cls+=' ok';mark='✓';}
          else if(picked.indexOf(k)>=0){cls+=' no';mark='✗';}
        }else if(picked.indexOf(k)>=0){
          cls+=' sel';
        }
        h+='<button type="button" class="'+cls+'" data-ok="'+k+'"'+(isDone?' disabled':'')+'><b>'+'ABCDEFGH'[k]+'</b><span dir="auto">'+esc(opt)+'</span>'+(mark?'<strong>'+mark+'</strong>':'')+'</button>';
      });
      h+='</div>';
      if(isDone&&q.ex){
        h+='<div class="c-qb-ex" dir="auto"><b>💡 '+esc(cTr('التفسير والشرح','Explication','Explanation'))+'</b>'+esc(q.ex)+'</div>';
      }
      h+='</div>';
      h+='<div class="c-qb-f">'+
        '<button type="button" id="cQbPrev"'+(i===0?' disabled':'')+'>'+esc(cTr('السابق','Précédent','Previous'))+'</button>'+
        '<div style="display:flex;gap:8px">'+
          (multi&&!isDone?'<button type="button" class="solid" id="cQbCheck">'+esc(cTr('تحقق','Valider','Check'))+'</button>':'')+
          '<button type="button" class="'+(isDone?'solid':'')+'" id="cQbNext">'+(i===n-1?esc(cTr('إنهاء الجلسة','Terminer','Finish')):esc(cTr('السؤال التالي ←','Suivant →','Next →')))+'</button>'+
        '</div></div>';

      card.innerHTML=h;
      card.querySelectorAll('[data-ok]').forEach(function(b){
        b.onclick=function(){
          if(isDone)return;
          var k=Number(b.dataset.ok);
          if(multi){
            var arr=st.ans[i]?st.ans[i].slice():[];
            var p=arr.indexOf(k);
            if(p>=0)arr.splice(p,1);else arr.push(k);
            st.ans[i]=arr;
            draw();
          }else{
            st.ans[i]=[k];
            st.checked[i]=true;
            draw();
          }
        };
      });
      var chk=card.querySelector('#cQbCheck');
      if(chk)chk.onclick=function(){if(!(st.ans[i]&&st.ans[i].length))return;st.checked[i]=true;draw();};
      card.querySelector('#cQbPrev').onclick=function(){if(st.i>0){st.i--;draw();}};
      card.querySelector('#cQbNext').onclick=function(){
        if(st.i<n-1){st.i++;draw();}
        else{st.end=true;draw();}
      };
    }
    draw();
    tstate();tscroll(card,'start');
  }

  function cAddedKey(){return 'c_added_u_'+cUid();}
  function cGetAdded(){return cGetJSON(cAddedKey(),[]);}
  function cIsAdded(id){return cGetAdded().indexOf(id)>=0;}
  function cToggleAdd(id){
    var list=cGetAdded();
    var idx=list.indexOf(id);
    if(idx>=0)list.splice(idx,1);else list.push(id);
`;
