/* أدوات الحل: حذف الخيارات (العين) + هايلايت + تعليم السؤال + ترجمة + تعليقات */
export const QX_CSS = String.raw`
.orow{display:flex;align-items:center;gap:6px;margin-top:10px}
.orow .opt{flex:1;min-width:0;margin:0}
.opt span{overflow-wrap:anywhere}
.eye{flex:none;width:38px;height:38px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;color:var(--mut)}
.eye svg{width:17px;height:17px}
.eye:disabled{visibility:hidden}
.orow.cut .eye{background:var(--soft);color:var(--ink)}
.orow.cut .eye:disabled{visibility:visible;opacity:.5}
.orow.cut .opt span{text-decoration:line-through;text-decoration-thickness:2px}
.orow.cut .opt:not(.ok):not(.no){opacity:.45;border-style:dashed}
#qx{position:fixed;z-index:2;inset-inline-end:8px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:5px;padding:6px;background:var(--card);border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 28px -12px rgba(0,0,0,.22)}
#qx button{position:relative;overflow:visible;width:36px;height:36px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;color:var(--mut);border-radius:50%;transition:background-color .2s,color .2s,transform .2s var(--spring)}
#qx button:hover{background:var(--soft);color:var(--ink)}
#qx button.on{background:var(--ink);color:var(--bg)}
#qx button.spin svg{animation:qxspin .9s linear infinite}
#qx .qx-sep{width:20px;height:1px;background:var(--line);margin:2px 0}
#qx .qcnt{position:absolute;top:-2px;inset-inline-end:-2px;min-width:16px;height:16px;padding:0 4px;border-radius:999px;background:var(--ink);color:var(--bg);font-size:10px;font-weight:700;line-height:16px;text-align:center;border:1.5px solid var(--card)}
#qx button.on .qcnt{background:var(--ok);color:#fff}
#qx .qtrl{position:absolute;top:-2px;inset-inline-end:-2px;padding:0 4px;height:15px;border-radius:999px;background:var(--ok);color:#fff;font-size:9px;font-weight:700;line-height:15px;text-transform:uppercase;border:1.5px solid var(--card)}
.qx-pop{position:fixed;z-index:5;inset-inline-end:56px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px;padding:6px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 30px -12px rgba(0,0,0,.28);animation:up .18s var(--ease) backwards}
.qx-pop button{border:0;background:transparent;border-radius:8px;padding:6px 12px;font-size:13px;font-weight:600;text-align:start;white-space:nowrap}
.qx-pop button:hover{background:var(--soft)}
.qx-pop button.on{background:var(--ink);color:var(--bg)}
#qx .dot i{width:16px;height:16px;border-radius:50%;border:2px solid var(--card)}
#qx .dot.sel i{box-shadow:0 0 0 2px var(--ink)}
@keyframes qxspin{to{transform:rotate(360deg)}}
#quiz #qb{padding-inline:60px}
@media(max-width:700px){#quiz #qb{padding-inline:8px 56px}#qx{inset-inline-end:6px;padding:5px}#qx button{width:34px;height:34px}}
mark{color:inherit;border-radius:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
mark.y,.dot.y i{background:rgba(250,204,21,.45)}
mark.g,.dot.g i{background:rgba(34,197,94,.35)}
mark.p,.dot.p i{background:rgba(236,72,153,.32)}
.marking .box p,.marking .box.why{cursor:text;-webkit-user-select:text;user-select:text}
#pal button.fl{border-style:dashed;border-width:2px;border-color:var(--ink)}

/* قسم التعليقات */
.qcom{margin-top:16px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;animation:up .25s var(--ease) backwards}
.qcom-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--line);font-weight:700;font-size:14px}
.qcom-hd button{border:0;background:transparent;padding:4px;color:var(--mut);display:grid;place-items:center}
.qcom-hd button:hover{color:var(--ink)}
.qcom-form{display:flex;align-items:flex-start;gap:10px;margin-top:12px}
.qcom-form .qav{margin-top:2px}
.qcom-in{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.qcom-in textarea{width:100%;min-height:42px;max-height:140px;padding:8px 11px;border:1px solid var(--line);border-radius:12px;background:var(--bg);resize:vertical;font-size:13.5px}
.qcom-in .qcom-sub{display:flex;justify-content:flex-end;gap:6px}
.qcom-in button{font-size:12.5px;padding:5px 14px}
.qav{position:relative;width:30px;height:30px;min-width:30px;border-radius:50%;overflow:hidden;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-weight:700;font-size:12px;flex:none;cursor:pointer}
.qav img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#fff}
.qcom-list{display:flex;flex-direction:column;gap:12px;margin-top:14px}
.qc-item{display:flex;gap:10px;align-items:flex-start}
.qc-body{flex:1;min-width:0}
.qc-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px}
.qc-meta b{cursor:pointer}
.qc-meta b:hover{text-decoration:underline}
.qc-time{color:var(--mut);font-size:11.5px}
.qc-txt{margin:4px 0 0;font-size:13.5px;white-space:pre-wrap;word-break:break-word}
.qc-btns{display:flex;gap:10px;margin-top:4px}
.qc-btns button{border:0;background:transparent;padding:2px 4px;font-size:12px;color:var(--mut);border-radius:6px}
.qc-btns button:hover{color:var(--ink);background:var(--soft)}
.qc-replies{margin-top:10px;padding-inline-start:12px;border-inline-start:2px solid var(--line);display:flex;flex-direction:column;gap:10px}
.qc-replies .qav{width:24px;height:24px;min-width:24px;font-size:10.5px}
.qcom-empty{margin:12px 0 2px;font-size:13px;color:var(--mut);text-align:center}
`;

export const QX_JS = String.raw`
var QX={on:false,c:'y',down:false,t:0,trBusy:false,trMenu:false};
var QI={
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  mark:'M4 20h6M14 4l6 6-9 9H7l-2-2v-4z',
  erase:'M7 20h13M4 16l10-10 6 6-8 8H8z',
  flag:'M5 21V4h12l-2 4 2 4H5',
  tr:'M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6',
  com:'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'
};
var qxBar=el($('quiz'),'div','');qxBar.id='qx';qxBar.hidden=true;

function qxState(){var r=Z.rows[Z.i];return Z.a[r.id]||(Z.a[r.id]={sel:[]});}
function qxRepaint(){var c=cache[Z.rows[Z.i].id];if(c&&!Z.end)paint(c);}
function qxQid(){var r=Z.rows[Z.i];return (Z.eco?'eco:':'qb:')+r.id;}

/* الشريط الجانبي (هايلايت + تعليم + ترجمة + تعليقات) */
function qxRail(q){
  var a=qxState(),qid=qxQid(),list=(Z.coms&&Z.coms[qid])||null;
  qxBar.innerHTML='';
  function tool(cls,html,label,fn){var b=btn(qxBar,cls,html,fn);b.title=label;b.setAttribute('aria-label',label);return b;}

  tool(QX.on?'on':'',ic(QI.mark),tr({ar:'هايلايت',fr:'Surligner',en:'Highlight'}),function(){QX.on=!QX.on;hap('tap');qxRepaint();});
  if(QX.on){
    ['y','g','p'].forEach(function(c){
      tool('dot '+c+(QX.c===c?' sel':''),'<i></i>',tr({ar:'لون',fr:'Couleur',en:'Color'})+' '+c,function(){QX.c=c;qxRail(q);});
    });
    tool('',ic(QI.erase),tr({ar:'مسح الهايلايت',fr:'Effacer',en:'Clear highlights'}),function(){if(a.trOn)a['hl_'+a.trOn]=[];else a.hl=[];if(Z.eco)Z.chl=[];qxRepaint();});
  }
  tool(a.flag?'on':'',ic(QI.flag),tr({ar:'علّم للمراجعة',fr:'Marquer',en:'Flag for review'}),function(){a.flag=!a.flag;hap('tap');nav();qxRail(q);});

  el(qxBar,'span','qx-sep');

  var trBtn=tool((a.trOn?'on':'')+(QX.trBusy?' spin':''),ic(QI.tr)+(a.trOn?'<span class="qtrl">'+esc(a.trOn)+'</span>':''),tr({ar:'ترجمة السؤال',fr:'Traduire',en:'Translate'}),function(e){
    e.stopPropagation();
    if(a.trOn){a.trOn=false;QX.trMenu=false;hap('tap');qxRepaint();return;}
    QX.trMenu=!QX.trMenu;hap('tap');qxDrawPop(q);
  });
  trBtn.disabled=QX.trBusy;
  qxDrawPop(q);

  var comBtn=tool(a.comOpen?'on':'',ic(QI.com)+'<span class="qcnt" hidden></span>',tr({ar:'التعليقات',fr:'Commentaires',en:'Comments'}),function(){
    a.comOpen=!a.comOpen;
    hap('tap');
    qxRail(q);
    var col=$('qb').firstChild;
    if(col){
      qxRenderComments(col,qid);
      if(a.comOpen){var cm=col.querySelector('.qcom');if(cm)cm.scrollIntoView({behavior:'smooth',block:'nearest'});}
    }
  });
  var cntEl=comBtn.querySelector('.qcnt');
  if(list&&list.length){cntEl.textContent=String(list.length);cntEl.hidden=false;}
}

/* الأماكن القابلة للتظليل: نص السؤال ونص الحالة */
function qxTargets(){
  var out=[],q=$('qb').querySelector('.box:not(.case):not(.why)>p'),c=$('qb').querySelector('.case p'),a=qxState();
  var hk=a.trOn?'hl_'+a.trOn:'hl';
  if(q)out.push({p:q,list:a[hk]||(a[hk]=[])});
  if(c)out.push({p:c,list:Z.chl||(Z.chl=[])});
  return out;
}
function qxRender(t){
  var s=t.p.textContent,html='',last=0;
  t.list.sort(function(x,y){return x.s-y.s;});
  t.list.forEach(function(m,i){
    html+=esc(s.slice(last,m.s))+'<mark class="'+m.c+'" data-i="'+i+'">'+esc(s.slice(m.s,m.e))+'</mark>';last=m.e;
  });
  t.p.innerHTML=html+esc(s.slice(last));
  t.p.onclick=function(e){
    var m=e.target.closest('mark');
    if(!QX.on||!m||!getSelection().isCollapsed)return;
    t.list.splice(+m.dataset.i,1);qxRender(t);
  };
}
/* إضافة تظليل مع قص أي تظليل متداخل */
function qxAdd(list,s,e,c){
  var keep=[];
  list.forEach(function(m){
    if(m.e<=s||m.s>=e)return keep.push(m);
    if(m.s<s)keep.push({s:m.s,e:s,c:m.c});
    if(m.e>e)keep.push({s:e,e:m.e,c:m.c});
  });
  keep.push({s:s,e:e,c:c});
  list.length=0;Array.prototype.push.apply(list,keep);
}
function qxApply(){
  var sel=getSelection();
  if(!QX.on||!Z||Z.end||$('quiz').hidden||!sel.rangeCount||sel.isCollapsed)return;
  var rg=sel.getRangeAt(0),done=false;
  qxTargets().forEach(function(t){
    if(!rg.intersectsNode(t.p))return;
    function off(node,pos,fallback){
      if(!t.p.contains(node))return fallback;
      var r=document.createRange();r.selectNodeContents(t.p);r.setEnd(node,pos);return r.toString().length;
    }
    var s=off(rg.startContainer,rg.startOffset,0),e=off(rg.endContainer,rg.endOffset,t.p.textContent.length);
    if(e>s){qxAdd(t.list,s,e,QX.c);qxRender(t);done=true;}
  });
  if(done){sel.removeAllRanges();hap('tap');}
}
function qxLater(ms){clearTimeout(QX.t);QX.t=setTimeout(qxApply,ms);}
document.addEventListener('pointerdown',function(){QX.down=true;clearTimeout(QX.t);});
document.addEventListener('pointercancel',function(){QX.down=false;if(QX.on)qxLater(450);});
document.addEventListener('pointerup',function(e){QX.down=false;if(QX.on)qxLater(e.pointerType==='mouse'?10:450);});
document.addEventListener('touchend',function(){QX.down=false;if(QX.on)qxLater(450);},{passive:true});
document.addEventListener('touchcancel',function(){QX.down=false;},{passive:true});
window.addEventListener('blur',function(){QX.down=false;});
document.addEventListener('selectionchange',function(){if(QX.on&&!QX.down)qxLater(650);});
/* أثناء التظليل لا ينتقل السؤال بالسحب */
$('quiz').addEventListener('touchend',function(e){if(QX.on&&$('qb').contains(e.target))e.stopPropagation();},true);

/* عين الحذف بجانب كل خيار */
function qxDecorate(){
  var a=qxState(),off=a.off||(a.off={});
  Array.prototype.forEach.call($('qb').querySelectorAll('.opt:not(.solid):not(.jg)'),function(o,k){
    var row=document.createElement('div');row.className='orow'+(off[k]?' cut':'');
    o.parentNode.insertBefore(row,o);row.appendChild(o);
    var eye=btn(row,'eye',ic(QI.eye+(off[k]?'M3 3l18 18':'')),function(){
      off[k]=!off[k];
      if(off[k])a.sel=a.sel.filter(function(x){return x!==k;});
      hap('tap');qxRepaint();
    });
    eye.disabled=!!a.done;
    var label=tr({ar:'استبعاد الخيار',fr:'Éliminer',en:'Eliminate option'});
    eye.title=label;eye.setAttribute('aria-label',label);eye.setAttribute('aria-pressed',!!off[k]);
    var pick=o.onclick;
    o.onclick=function(){if(!a.done)off[k]=false;pick();};
  });
}

/* ---------- ترجمة السؤال ---------- */
var qxPop=el($('quiz'),'div','qx-pop');qxPop.hidden=true;
document.addEventListener('click',function(e){
  if(QX.trMenu&&!qxPop.contains(e.target)&&!qxBar.contains(e.target)){QX.trMenu=false;qxPop.hidden=true;}
});
function qxDrawPop(q){
  qxPop.innerHTML='';
  qxPop.hidden=!QX.trMenu||!q||QX.trBusy;
  if(qxPop.hidden)return;
  var a=qxState();
  [['ar','العربية'],['fr','Français'],['en','English']].forEach(function(it){
    btn(qxPop,a.trOn===it[0]?'on':'',esc(it[1]),function(e){
      e.stopPropagation();
      QX.trMenu=false;qxPop.hidden=true;
      qxTranslate(q,it[0]);
    });
  });
}

function qxApplyTr(q){
  var a=qxState(),tl=a.trOn,t=tl&&q._tr&&q._tr[tl];
  if(!t)return;
  var qp=$('qb').querySelector('.box:not(.case):not(.why)>p');
  if(qp&&t.text)qp.textContent=t.text;
  var opts=$('qb').querySelectorAll('.opt:not(.solid):not(.jg)>span');
  Array.prototype.forEach.call(opts,function(sp,i){if(t.opts&&t.opts[i])sp.textContent=t.opts[i];});
  var whys=$('qb').querySelectorAll('.box.why');
  Array.prototype.forEach.call(whys,function(w){
    var s=w.textContent||'';
    if(s.indexOf('💡')===0&&t.ex)w.textContent='💡 '+t.ex;
    else if(s.indexOf('✅')===0&&t.sol)w.innerHTML='✅ <b>'+esc(xt('solution'))+'</b>\n'+esc(t.sol);
  });
}

function qxTranslate(q,tl){
  var a=qxState();
  if(!tl)return;
  if(q._tr&&q._tr[tl]){a.trOn=tl;hap('tap');qxRepaint();return;}
  if(QX.trBusy)return;
  QX.trBusy=true;qxRail(q);
  var qid=qxQid();
  post('/api/qb',{act:'translate',qid:qid,lang:tl,text:q.text,opts:q.opts||[],ex:q.ex||'',sol:q.sol||''})
  .then(function(r){
    QX.trBusy=false;
    if(!r.tr){qxRail(q);return toast(T.fail);}
    q._tr=q._tr||{};q._tr[tl]=r.tr;
    if(qxQid()===qid){a.trOn=tl;qxRepaint();}
    else qxRail(q);
  }).catch(function(){QX.trBusy=false;qxRail(q);toast(T.fail);});
}

/* ---------- تعليقات السؤال والردود ---------- */
function qxAv(name,photo,uid){
  var ch=String(name||'?').trim().charAt(0).toUpperCase()||'?';
  var d=document.createElement('span');d.className='qav';
  d.innerHTML=esc(ch)+(photo?'<img src="'+esc(photo)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'');
  if(uid>0)d.onclick=function(){location.href='/profile?uid='+encodeURIComponent(uid)+'&lang='+encodeURIComponent(lang)+'&theme='+encodeURIComponent(document.documentElement.dataset.theme||'light');};
  return d;
}
function qxTime(ts){
  var s=Math.max(1,Math.floor((Date.now()-ts)/1000));
  if(s<60)return tr({ar:'الآن',fr:'à l’instant',en:'now'});
  var m=Math.floor(s/60);if(m<60)return m+tr({ar:'د',fr:'m',en:'m'});
  var h=Math.floor(m/60);if(h<24)return h+tr({ar:'س',fr:'h',en:'h'});
  var d=Math.floor(h/24);if(d<30)return d+tr({ar:'ي',fr:'j',en:'d'});
  return new Date(ts).toLocaleDateString(lang==='ar'?'ar-DZ':lang);
}
function qxLoadComments(qid,cb){
  Z.coms=Z.coms||{};
  if(Z.coms[qid])return cb(Z.coms[qid]);
  post('/api/qb',{act:'comments',qid:qid}).then(function(r){
    Z.coms[qid]=r.comments||[];
    if(qxQid()===qid)cb(Z.coms[qid]);
  }).catch(function(){});
}
function qxPostComment(qid,parentId,ta,sendBtn,onDone){
  var body=String(ta.value||'').trim();
  if(!body)return;
  if(guest())return toast(tr({ar:'سجّل الدخول بتلجرام أولاً للتعليق',fr:'Connectez-vous avec Telegram pour commenter',en:'Sign in with Telegram to comment'}));
  sendBtn.disabled=true;
  post('/api/qb',{act:'comment',qid:qid,parent_id:parentId||0,body:body,photo:get('uphoto')})
  .then(function(r){
    sendBtn.disabled=false;
    ta.value='';
    Z.coms=Z.coms||{};
    Z.coms[qid]=(Z.coms[qid]||[]).concat([r.comment]);
    hap('tap');
    onDone();
  }).catch(function(e){
    sendBtn.disabled=false;
    toast(e&&e.err==='auth'?tr({ar:'سجّل الدخول بتلجرام أولاً للتعليق',fr:'Connectez-vous avec Telegram pour commenter',en:'Sign in with Telegram to comment'}):T.fail);
  });
}
function qxDelComment(qid,id,onDone){
  post('/api/qb',{act:'delcomment',id:id}).then(function(){
    Z.coms[qid]=(Z.coms[qid]||[]).filter(function(c){return c.id!==id&&c.parent_id!==id;});
    hap('tap');
    onDone();
  }).catch(function(){toast(T.fail);});
}
function qxRenderComments(col,qid){
  var old=col.querySelector('.qcom');if(old)old.remove();
  var a=qxState(),list=(Z.coms&&Z.coms[qid])||null,curQ=cache[Z.rows[Z.i].id];
  qxRail(curQ);
  if(!a.comOpen)return;

  var box=el(col,'div','qcom');
  var hd=el(box,'div','qcom-hd','<span>'+esc(tr({ar:'التعليقات',fr:'Commentaires',en:'Comments'}))+(list?' ('+list.length+')':'')+'</span>');
  btn(hd,'',ic(I.x),function(){a.comOpen=false;qxRenderComments(col,qid);});

  // نموذج إضافة تعليق جديد
  var form=el(box,'div','qcom-form');
  var u=tgUser(),meName=get('uname')||u.first_name||'?',mePh=guest()?'':(u.photo_url||get('uphoto'));
  form.appendChild(qxAv(meName,mePh,0));
  var fin=el(form,'div','qcom-in');
  var ta=document.createElement('textarea');ta.maxLength=1000;ta.dir='auto';
  ta.placeholder=tr({ar:'اكتب تعليقاً حول هذا السؤال…',fr:'Écrire un commentaire…',en:'Write a comment…'});
  fin.appendChild(ta);
  var sub=el(fin,'div','qcom-sub');
  var sb=btn(sub,'solid',esc(T.send),function(){
    qxPostComment(qid,0,ta,sb,function(){qxRenderComments(col,qid);});
  });

  if(!list){
    el(box,'p','qcom-empty',esc(T.load));
    qxLoadComments(qid,function(){qxRenderComments(col,qid);});
    return;
  }
  if(!list.length){
    el(box,'p','qcom-empty',esc(tr({ar:'لا توجد تعليقات بعد. كن أول من يعلّق!',fr:'Aucun commentaire pour le moment.',en:'No comments yet. Be the first!'})));
    return;
  }

  var roots=list.filter(function(c){return !c.parent_id;});
  var reps={};
  list.forEach(function(c){if(c.parent_id)(reps[c.parent_id]=reps[c.parent_id]||[]).push(c);});

  var clist=el(box,'div','qcom-list');
  function drawItem(par,c,isReply){
    var it=el(par,'div','qc-item');
    it.appendChild(qxAv(c.author,c.photo,c.uid));
    var bd=el(it,'div','qc-body');
    var mt=el(bd,'div','qc-meta');
    var nm=document.createElement('b');nm.dir='auto';nm.textContent=c.author;
    if(c.uid>0)nm.onclick=function(){location.href='/profile?uid='+encodeURIComponent(c.uid)+'&lang='+encodeURIComponent(lang)+'&theme='+encodeURIComponent(document.documentElement.dataset.theme||'light');};
    mt.appendChild(nm);
    el(mt,'span','qc-time',esc(qxTime(c.created)));
    var p=el(bd,'p','qc-txt');p.dir='auto';p.textContent=c.body;

    var btns=el(bd,'div','qc-btns');
    if(!isReply){
      btn(btns,'',esc(tr({ar:'رد',fr:'Répondre',en:'Reply'})),function(){
        var ex=bd.querySelector('.qcom-form');if(ex){ex.remove();return;}
        var rf=el(bd,'div','qcom-form');
        var rfin=el(rf,'div','qcom-in');
        var rta=document.createElement('textarea');rta.maxLength=1000;rta.dir='auto';
        rta.placeholder=tr({ar:'اكتب رداً…',fr:'Écrire une réponse…',en:'Write a reply…'});
        rfin.appendChild(rta);
        var rsub=el(rfin,'div','qcom-sub');
        btn(rsub,'',esc(T.close),function(){rf.remove();});
        var rsb=btn(rsub,'solid',esc(T.send),function(){
          qxPostComment(qid,c.id,rta,rsb,function(){qxRenderComments(col,qid);});
        });
        rta.focus();
      });
    }
    if(c.canDel){
      btn(btns,'',esc(tr({ar:'حذف',fr:'Supprimer',en:'Delete'})),function(){
        qxDelComment(qid,c.id,function(){qxRenderComments(col,qid);});
      });
    }
    var children=reps[c.id];
    if(children&&children.length){
      var rbox=el(bd,'div','qc-replies');
      children.forEach(function(ch){drawItem(rbox,ch,true);});
    }
  }
  roots.forEach(function(c){drawItem(clist,c,false);});
}

/* الربط بدوال الاختبار الأصلية */
var qxPaint=paint,qxResult=result,qxNav=nav;
paint=function(q,d,fx){
  QX.trMenu=false;
  qxPaint(q,d,fx);
  qxBar.hidden=false;
  $('qb').classList.toggle('marking',QX.on);
  qxApplyTr(q);
  qxDecorate();
  qxTargets().forEach(qxRender);
  var col=$('qb').firstChild,qid=qxQid();
  qxRail(q);
  if(col)qxRenderComments(col,qid);
  if(!(Z.coms&&Z.coms[qid])){
    qxLoadComments(qid,function(){
      if(qxQid()===qid){
        qxRail(q);
        if(col)qxRenderComments(col,qid);
      }
    });
  }
};
result=function(quiet){qxResult(quiet);qxBar.hidden=true;QX.trMenu=false;qxPop.hidden=true;};
nav=function(){
  qxNav();
  Array.prototype.forEach.call($('pal').children,function(b,k){
    var a=Z.a[Z.rows[k].id];if(a&&a.flag)b.classList.add('fl');
  });
};
`;
