/* Lab: مختبر السؤال + زر "Send to Lab" */
export const LAB_CSS = String.raw`
.lab{max-width:1080px;margin:0 auto;padding:18px 18px 40px}
.lab-hist{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:14px}
.lab-hist::-webkit-scrollbar{display:none}
.lab-hist button{flex:none;max-width:190px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;padding:7px 14px}
.lab-grid{display:grid;grid-template-columns:230px minmax(0,1fr);gap:22px;align-items:start}
.lab-tools{position:sticky;top:12px;display:flex;flex-direction:column;gap:4px}
.lab-tools button{display:flex;align-items:center;gap:12px;text-align:start;border-radius:14px;border-color:transparent;background:transparent;padding:10px 12px}
.lab-tools b{display:block;font-size:14px}
.lab-tools small{display:block;font-size:12px;color:var(--mut)}
.lab-tools button.on{background:var(--ink);color:var(--bg)}
.lab-tools button.on small{color:inherit;opacity:.7}
.lab-tools .dot{margin-inline-start:auto;width:7px;height:7px;border-radius:50%;background:var(--ok);flex:none}
.lab-tools .dot.run{background:var(--mut);animation:labPulse .9s infinite alternate}
@keyframes labPulse{to{opacity:.2}}
.lab-main{min-width:0;display:flex;flex-direction:column;gap:18px}
.lab-q{background:var(--soft);border-radius:20px;padding:18px 20px}
.lab-q h2{margin:0;font-size:17px;line-height:1.75;font-weight:600;white-space:pre-wrap}
.lab-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px}
.lab-meta .l{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--card);border:2px solid var(--line);font-size:12px;font-weight:700}
.lab-meta .l.ok{border-color:var(--ok);color:var(--ok)}
.lab-meta .l.no{border-color:var(--no);color:var(--no)}
.lab-meta button{font-size:12px}
.lab-meta .sp{flex:1}
.lab-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s var(--ease)}
.lab-fold>div{overflow:hidden;min-height:0}
.lab-q.open .lab-fold{grid-template-rows:1fr}
.lab-row{display:flex;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);line-height:1.7}
.lab-row b{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--line);font-size:12px}
.lab-row.ok b{background:var(--ok);border-color:var(--ok);color:var(--bg)}
.lab-row.no b{background:var(--no);border-color:var(--no);color:var(--bg)}
.lab-row>span{min-width:0;overflow-wrap:anywhere}
.lab-pane{animation:fade .22s}
.lab-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.lab-head h3{margin:0;font-size:19px;margin-inline-end:auto}
.lab-seg{display:flex;gap:2px;background:var(--soft);border-radius:999px;padding:3px;flex-wrap:wrap}
.lab-seg button{border:0;background:transparent;font-size:12px;padding:5px 11px}
.lab-seg button.on{background:var(--card);color:var(--ink)}
.lab-big{display:block;margin:26px auto;padding:11px 30px;font-weight:700;font-size:15px}
.lab-note{text-align:center;color:var(--mut);margin:26px auto 0;max-width:380px}
.lab-text{font-size:15px;line-height:1.85;overflow-wrap:anywhere}
.lab-text h4{margin:18px 0 6px;font-size:16px}
.lab-text p{margin:8px 0}
.lab-text ul{margin:8px 0;padding-inline-start:22px}
.lab-tw{overflow-x:auto;margin:12px 0;border:1px solid var(--line);border-radius:14px}
.lab-text table{width:100%;border-collapse:collapse;font-size:13.5px}
.lab-text th,.lab-text td{padding:10px 12px;text-align:start;vertical-align:top;min-width:110px;border-bottom:1px solid var(--line)}
.lab-text th{background:var(--soft)}
.lab-text tr:last-child td{border-bottom:0}
.lab-call{margin-top:14px;padding:12px 16px;border-radius:14px;background:var(--soft);white-space:pre-wrap;line-height:1.75}
.lab-qz{padding:4px 0 20px}
.lab-qz>p{margin:0;font-weight:600;line-height:1.75}
.lab-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.lab-flip{min-height:140px;border-radius:18px;padding:18px;line-height:1.7;white-space:pre-wrap}
.lab-flip.back{background:var(--ink);color:var(--bg)}
.lab-msg{width:fit-content;max-width:90%;padding:10px 15px;border-radius:18px;margin:8px 0;background:var(--soft)}
.lab-msg.u{margin-inline-start:auto;background:var(--ink);color:var(--bg)}
.lab-in{display:flex;gap:8px;position:sticky;bottom:0;background:var(--bg);padding:10px 0}
.lab-in input{flex:1;max-width:none;margin:0;border-radius:999px;font-size:16px}
.lab-ta{width:100%;min-height:260px;resize:vertical;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:16px;font:inherit;font-size:16px;line-height:1.8;color:inherit}
.lab-send{display:inline-flex;align-items:center;gap:8px;margin-inline-start:auto;font-weight:700;padding:6px 14px}
.lab-send svg{width:16px;height:16px}
@media(max-width:800px){
  .lab{padding:10px 12px 28px}
  .lab-grid{grid-template-columns:minmax(0,1fr);gap:14px}
  .lab-tools{position:static;display:grid;grid-template-columns:repeat(4,1fr)}
  .lab-tools button{flex-direction:column;gap:4px;padding:9px 2px;text-align:center;background:var(--soft)}
  .lab-tools b{font-size:11.5px}
  .lab-tools small{display:none}
  .lab-tools .dot{position:absolute;top:7px;inset-inline-end:9px}
}
`;

export const LAB_HTML = String.raw`<div class="lab" id="labRoot"></div>`;

export const LAB_JS = String.raw`
/* ===== Lab ===== */
var LB={items:[],cur:'',tab:'dissect',busy:{},err:{},panes:{},sig:'',opt:{twin:'same',course:'normal'}};
function Q3(a,f,e){return {ar:a,fr:f,en:e};}
var FLASK='M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8';
I.flask=FLASK;
var LT=[
 ['dissect','M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3',Q3('تشريح','Analyse','Dissect'),Q3('لماذا كل خيار صح أو خطأ','Chaque option expliquée','Why each option is right or wrong')],
 ['twin','M8 7h12v12H8zM4 17V3h12',Q3('توأم','Jumeaux','Twins'),Q3('أسئلة مشابهة','QCM similaires','Similar questions')],
 ['cards','M3 7h14v12H3zM7 3h14v12',Q3('بطاقات','Cartes','Cards'),Q3('اقلب واحفظ','Retourner et retenir','Flip and memorize')],
 ['mnemo','M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10',Q3('حفظ','Mnémo','Mnemonic'),Q3('حيلة للتذكر','Astuce mémoire','Memory trick')],
 ['course','M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',Q3('الدرس','Cours','Lesson'),Q3('ملخص وراء السؤال','Le cours derrière','The lesson behind it')],
 ['case','M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4',Q3('حالة','Cas','Case'),Q3('طبّق على مريض','Sur un patient','Apply it to a patient')],
 ['chat','M4 5h16v11H9l-5 4z',Q3('محادثة','Discussion','Chat'),Q3('اسأل ما تريد','Posez vos questions','Ask anything')],
 ['notes','M5 4h14v16H5zM8 9h8M8 13h8M8 17h4',Q3('ملاحظاتي','Mes notes','My notes'),Q3('تُحفظ تلقائياً','Sauvegarde auto','Saved automatically')]
];
var LBL={
 emptyT:Q3('لا يوجد سؤال بعد','Aucune question pour l’instant','No question yet'),
 emptyD:Q3('أثناء الحل اضغط «إرسال إلى Lab» وستجد السؤال هنا.','Pendant un QCM, appuyez sur « Envoyer au Lab ».','While solving, tap “Send to Lab”.'),
 send:Q3('إرسال إلى Lab','Envoyer au Lab','Send to Lab'),
 open:Q3('فتح في Lab','Ouvrir dans le Lab','Open in Lab'),
 sent:Q3('تم الإرسال','Envoyé','Sent'),
 show:Q3('الخيارات','Options','Options'),
 del:Q3('حذف','Supprimer','Delete'),
 sure:Q3('اضغط مرة أخرى للحذف','Appuyez encore','Tap again to delete'),
 gen:Q3('ابدأ','Générer','Generate'),
 regen:Q3('نسخة جديدة','Régénérer','Regenerate'),
 copy:Q3('نسخ','Copier','Copy'),
 copied:Q3('تم النسخ','Copié','Copied'),
 retry:Q3('إعادة المحاولة','Réessayer','Try again'),
 ask:Q3('اكتب سؤالك…','Votre question…','Your question…'),
 note:Q3('اكتب ملاحظاتك هنا…','Écrivez vos notes…','Write your notes…'),
 same:Q3('مماثل','Similaire','Similar'),easier:Q3('أسهل','Facile','Easier'),harder:Q3('أصعب','Difficile','Harder'),neg:Q3('نفي','Négation','Negated'),
 simple:Q3('مبسّط','Simple','Simple'),normal:Q3('عادي','Standard','Standard'),deep:Q3('معمّق','Approfondi','In-depth'),
 q1:Q3('اشرح لي ببساطة','Explique simplement','Explain simply'),
 q2:Q3('ما الفخ هنا؟','Quel est le piège ?','What is the trap?'),
 q3:Q3('قارن الخيارات في جدول','Compare en tableau','Compare in a table')
};
var LOPT={twin:['same','easier','harder','neg'],course:['simple','normal','deep']};
var LJSON={dissect:1,twin:1,cards:1,case:1};
function lb(k){return tr(LBL[k]);}
(function(){try{var o=JSON.parse(get('lab_v1')||'{}');LB.items=o.items||[];LB.cur=o.cur||'';if(o.v!==2)LB.items.forEach(function(x){x.res={};});}catch(e){}})();
function labSave(){set('lab_v1',JSON.stringify({v:2,items:LB.items,cur:LB.cur}));}
function labCur(){return LB.items.filter(function(x){return x.uid===LB.cur;})[0]||LB.items[0]||null;}
function labKey(it,k){return it.uid+'|'+k;}

/* Markdown مع الجداول */
function labInline(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/&lt;br\s*\/?&gt;/g,'<br>');}
function labCells(l){return l.trim().replace(/^\||\|$/g,'').split('|').map(function(c){return c.trim();});}
function labMd(t){
  var L=String(t).split(String.fromCharCode(96)).join('').split('\n'),h='',list=false;
  function end(){if(list){h+='</ul>';list=false;}}
  for(var i=0;i<L.length;i++){
    var l=L[i].trim(),m;
    if(l.charAt(0)==='|'){
      end();var rows=[];
      while(i<L.length&&L[i].trim().charAt(0)==='|'){var c=labCells(L[i]);if(!c.every(function(x){return /^[:\- ]*$/.test(x);}))rows.push(c);i++;}
      i--;
      h+='<div class="lab-tw"><table>'+rows.map(function(r,n){var tag=n?'td':'th';return '<tr>'+r.map(function(x){return '<'+tag+' dir="auto">'+labInline(x)+'</'+tag+'>';}).join('')+'</tr>';}).join('')+'</table></div>';
    }else if((m=l.match(/^#{1,6}\s*(.+)/))){end();h+='<h4 dir="auto">'+labInline(m[1])+'</h4>';}
    else if((m=l.match(/^(?:[-•]|\*(?!\*))\s*(.+)/))){if(!list){h+='<ul>';list=true;}h+='<li dir="auto">'+labInline(m[1])+'</li>';}
    else{end();if(l&&!/^-{3,}$/.test(l))h+='<p dir="auto">'+labInline(l)+'</p>';}
  }
  end();return h;
}
function labCopy(t){navigator.clipboard.writeText(t).then(function(){toast(lb('copied'));},function(){toast(T.fail);});}
function labAI(tool,it,extra,msgs){
  return post('/api/lab',{tool:tool,lang:lang,extra:extra||'',msgs:msgs||null,item:{text:it.text,opts:it.opts,ans:it.ans,sel:it.sel,done:it.done,topic:it.topic,sub:it.sub,caze:it.caze,ex:it.ex,sol:it.sol}});
}
function labErr(e){return e&&e.err==='quota'?T.quota:e&&e.status===401?T.login:T.fail;}

/* الهيكل: يُبنى فقط عند تغيّر السؤال أو اللغة، وتبقى نتائج كل أداة في مكانها */
function labDraw(){
  var root=$('labRoot'),it=labCur();
  var sig=lang+'|'+(it?[it.uid,it.done,it.sel].join():'')+'|'+LB.items.length;
  if(sig===LB.sig)return;
  LB.sig=sig;root.innerHTML='';
  if(!it){
    var e=el(root,'div','lab-note',ic(FLASK)+'<h3>'+esc(lb('emptyT'))+'</h3><p>'+esc(lb('emptyD'))+'</p>');
    btn(e,'solid lab-big',esc(xt('qbank')),function(){$('new').click();});
    return;
  }
  LB.cur=it.uid;
  if(LB.items.length>1){
    var h=el(root,'div','lab-hist');
    LB.items.forEach(function(x){btn(h,x===it?'on':'',esc(String(x.text).slice(0,40)),function(){LB.cur=x.uid;labSave();labDraw();}).dir='auto';});
  }
  var g=el(root,'div','lab-grid'),nav=el(g,'div','lab-tools'),main=el(g,'div','lab-main');
  LT.forEach(function(t){
    var b=btn(nav,'',ic(t[1])+'<span><b>'+esc(tr(t[2]))+'</b><small>'+esc(tr(t[3]))+'</small></span>',function(){hap('tap');LB.tab=t[0];labShow();});
    b.dataset.t=t[0];
  });
  labQuestion(main,it);
  el(main,'div','').id='labSlot';
  labShow();
}
function labQuestion(par,it){
  var q=el(par,'div','lab-q'),L='ABCDEFGHIJ';
  el(q,'h2','',esc(it.text)).dir='auto';
  var m=el(q,'div','lab-meta'),rows='';
  (it.opts||[]).forEach(function(v,k){
    var c=!it.done?'':it.ans.indexOf(k)>-1?'ok':it.sel.indexOf(k)>-1?'no':'';
    el(m,'span','l '+c,L[k]);
    rows+='<div class="lab-row '+c+'"><b>'+L[k]+'</b><span dir="auto">'+esc(v)+'</span></div>';
  });
  el(m,'span','sp');
  btn(m,'',esc(lb('show'))+' ▾',function(){q.classList.toggle('open');});
  var armed=false,d=btn(m,'',esc(lb('del')),function(){
    if(!armed){armed=true;d.textContent=lb('sure');setTimeout(function(){armed=false;d.textContent=lb('del');},2500);return;}
    LB.items=LB.items.filter(function(x){return x!==it;});
    LB.cur=LB.items[0]?LB.items[0].uid:'';labSave();labDraw();
  });
  if(it.caze)rows+='<div class="lab-call" dir="auto">'+esc(it.caze)+'</div>';
  el(el(q,'div','lab-fold'),'div','',rows);
}
function labDots(){
  var it=labCur();if(!it)return;
  all('.lab-tools button',function(b){
    var k=b.dataset.t,old=b.querySelector('.dot');
    b.classList.toggle('on',k===LB.tab);
    if(old)old.remove();
    if(LB.busy[labKey(it,k)])el(b,'i','dot run');else if(it.res[k])el(b,'i','dot');
  });
}
function labShow(){
  var it=labCur(),slot=$('labSlot');if(!it||!slot)return;
  var key=labKey(it,LB.tab)+'|'+lang,p=LB.panes[key];
  if(!p){p=LB.panes[key]=document.createElement('div');p.className='lab-pane';labFill(p,it,LB.tab);}
  slot.innerHTML='';slot.appendChild(p);labDots();
}
function labRefresh(it,k){
  var p=LB.panes[labKey(it,k)+'|'+lang];
  if(p)labFill(p,it,k);
  labDots();
}
function labFill(p,it,k){
  p.innerHTML='';
  var meta=LT.filter(function(t){return t[0]===k;})[0],key=labKey(it,k),res=it.res[k],busy=LB.busy[key];
  var head=el(p,'div','lab-head','<h3>'+esc(tr(meta[2]))+'</h3>');
  if(k==='chat')return labChat(p,it);
  if(k==='notes'){
    var ta=el(p,'textarea','lab-ta');ta.dir='auto';ta.placeholder=lb('note');ta.value=it.note||'';
    ta.oninput=function(){it.note=ta.value;labSave();};
    return;
  }
  if(LOPT[k]){
    var s=el(head,'div','lab-seg');
    LOPT[k].forEach(function(v){btn(s,LB.opt[k]===v?'on':'',esc(lb(v)),function(){
      LB.opt[k]=v;
      Array.prototype.forEach.call(s.children,function(c,n){c.classList.toggle('on',LOPT[k][n]===v);});
    });});
  }
  if(res&&!busy)btn(head,'',esc(lb('regen')),function(){labRun(it,k);});
  if(busy){for(var n=0;n<4;n++)el(p,'div','sk line');return;}
  if(LB.err[key]){el(p,'p','lab-note',esc(LB.err[key]));btn(p,'solid lab-big',esc(lb('retry')),function(){labRun(it,k);});return;}
  if(!res){el(p,'p','lab-note',esc(tr(meta[3])));btn(p,'solid lab-big',esc(lb('gen')),function(){labRun(it,k);});return;}
  labRender(el(p,'div',''),k,res);
}
function labRun(it,k){
  var key=labKey(it,k);if(LB.busy[key])return;
  LB.busy[key]=1;delete LB.err[key];labRefresh(it,k);
  labAI(k,it,LB.opt[k]).then(function(j){
    var r=LJSON[k]?j.data:j.text;
    if(!r)throw j;
    it.res[k]=r;labSave();
  }).catch(function(e){LB.err[key]=labErr(e);}).then(function(){delete LB.busy[key];labRefresh(it,k);});
}
function labRender(out,k,res){
  if(k==='dissect'){
    var h='';
    if(res.trap)h+='<div class="lab-call" dir="auto">⚠️ '+esc(res.trap)+'</div>';
    res.opts.forEach(function(o){h+='<div class="lab-row '+(o.ok?'ok':'no')+'"><b>'+esc(o.l)+'</b><span dir="auto">'+esc(o.why)+'</span></div>';});
    if(res.tip)h+='<div class="lab-call" dir="auto">💡 '+esc(res.tip)+'</div>';
    out.innerHTML=h;return;
  }
  if(k==='twin')return labQuiz(out,res.qs);
  if(k==='case'){el(out,'div','lab-call',esc(res.case)).dir='auto';return labQuiz(out,res.qs);}
  if(k==='cards'){
    var g=el(out,'div','lab-cards');
    res.cards.forEach(function(c){
      var b=btn(g,'lab-flip',esc(c.f),function(){b.textContent=b.classList.toggle('back')?c.b:c.f;});
      b.dir='auto';
    });
    return;
  }
  el(out,'div','lab-text',labMd(res));
  btn(out,'',esc(lb('copy')),function(){labCopy(res);});
}
function labQuiz(par,qs){
  qs.forEach(function(q,n){
    var c=el(par,'div','lab-qz'),done=false;
    el(c,'p','',(n+1)+'. '+esc(q.q)).dir='auto';
    q.opts.forEach(function(o,k){
      btn(c,'opt','<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
        if(done)return;
        done=true;c.classList.add('done','fx');
        Array.prototype.forEach.call(c.querySelectorAll('.opt'),function(b,j){
          if(j===q.ans)b.classList.add('ok');else if(j===k)b.classList.add('no');
        });
        hap(k===q.ans?'success':'error');
        if(q.why)el(c,'div','why',esc(q.why)).dir='auto';
      });
    });
  });
}
function labChat(p,it){
  var key=labKey(it,'chat'),box=el(p,'div','');
  if(!it.chat.length){
    var s=el(box,'div','chips');
    ['q1','q2','q3'].forEach(function(k){btn(s,'',esc(lb(k)),function(){labSay(it,lb(k));});});
  }
  it.chat.forEach(function(m){el(box,'div','lab-msg lab-text '+(m.r==='u'?'u':''),labMd(m.t));});
  if(LB.busy[key])el(box,'div','sk line');
  if(LB.err[key])el(box,'p','lab-note',esc(LB.err[key]));
  var f=el(p,'div','lab-in'),i=el(f,'input','');
  i.dir='auto';i.placeholder=lb('ask');
  function go(){var v=i.value.trim();if(v&&!LB.busy[key])labSay(it,v);}
  btn(f,'solid',ic(I.send),go).setAttribute('aria-label',T.send);
  i.onkeydown=function(e){if(e.key==='Enter')go();};
}
function labSay(it,t){
  var key=labKey(it,'chat');if(LB.busy[key])return;
  it.chat.push({r:'u',t:t});LB.busy[key]=1;delete LB.err[key];labRefresh(it,'chat');
  labAI('chat',it,'',it.chat.slice(-12)).then(function(j){
    if(!j.text)throw j;
    it.chat.push({r:'a',t:j.text});labSave();
  }).catch(function(e){it.chat.pop();LB.err[key]=labErr(e);}).then(function(){delete LB.busy[key];labRefresh(it,'chat');});
}
function labLang(){
  var b=document.querySelector('[data-p=lab]');
  if(b){b.innerHTML=ic(FLASK)+'<span>Lab</span>';b.title='Lab';b.setAttribute('aria-label','Lab');}
  labDraw();
}

/* زر الإرسال بجانب السؤال */
function labSnap(){
  var r=Z.rows[Z.i],q=cache[r.id],a=Z.a[r.id]||{sel:[]},uid=String(r.id);
  var it=LB.items.filter(function(x){return x.uid===uid;})[0],fresh=!it;
  if(fresh){it={uid:uid,res:{},chat:[],note:''};LB.items.unshift(it);}
  it.text=q.text;it.opts=q.opts||[];it.ans=q.ans||[];it.sel=(a.sel||[]).slice();
  it.done=!!a.done;it.sol=q.sol||'';it.ex=q.ex||'';
  it.topic=Z.name;it.sub=Z.sub;it.caze=Z.eco?(Z.eco.eco_text||''):'';
  if(LB.items.length>30)LB.items.length=30;
  LB.cur=uid;LB.sig='';labSave();
  return fresh;
}
var labPaint=paint;
paint=function(q,d,fx){
  labPaint(q,d,fx);
  var ch=$('qb').querySelector('.box:not(.case):not(.why) .chips');
  if(!ch||!Z)return;
  var uid=String(Z.rows[Z.i].id),has=LB.items.some(function(x){return x.uid===uid;});
  var b=btn(ch,'solid lab-send',ic(FLASK)+'<span>'+esc(lb(has?'open':'send'))+'</span>',function(){
    if(labSnap()){hap('success');toast(lb('sent'));b.innerHTML=ic(FLASK)+'<span>'+esc(lb('open'))+'</span>';}
    else{closeQuiz();all('[data-p]',function(x){x.classList.remove('on');});pane('lab');}
  });
};
`;