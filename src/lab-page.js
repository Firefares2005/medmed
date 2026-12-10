/* Lab: مختبر السؤال — تبويبة مستقلة + زر "Send to Lab" بجانب السؤال */
export const LAB_CSS = String.raw`
.lab{max-width:1200px;margin:0 auto;padding:14px 16px 28px;display:grid;grid-template-columns:250px minmax(0,1fr);gap:16px;align-items:start}
.lab-side{position:sticky;top:0;display:flex;flex-direction:column;gap:8px;max-height:calc(100dvh - 80px)}
.lab-h{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;padding:2px}
.lab-h button{font-size:12px;padding:3px 10px}
#labTray{display:flex;flex-direction:column;gap:6px;overflow:auto;min-height:0}
.lab-row{display:flex;gap:4px;align-items:stretch;animation:rise .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 40ms)}
.lab-it{flex:1;min-width:0;display:block;text-align:start;border-radius:14px;padding:9px 12px;font-size:12px}
.lab-it b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lab-it .mut{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lab-it.on .mut{color:inherit;opacity:.7}
.lab-del{flex:none;width:34px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;color:var(--mut)}
.lab-main{min-width:0;display:flex;flex-direction:column;gap:12px}
.lab-empty{text-align:center;padding:34px 16px}
.lab-empty svg{width:34px;height:34px;margin-bottom:8px}
.lab-empty b{display:block;font-size:17px}
.lab-empty p{font-size:14px;font-weight:400;margin:6px 0 14px}
.lab-q{cursor:pointer}
.lab-q .chips{align-items:center}
.lab-q p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:15px}
.lab-q.open p{display:block}
.lab-q:not(.open) .lab-opts{display:none}
.lab-tg{margin-inline-start:auto;transition:transform .3s var(--spring)}
.lab-q.open .lab-tg{transform:rotate(180deg)}
.lab-o{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin-top:8px;font-size:14px}
.lab-o b{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-size:12px}
.lab-o span{min-width:0;overflow-wrap:anywhere}
.lab-o.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 8%,var(--card))}
.lab-o.ok b{background:var(--ok);color:var(--bg)}
.lab-o.no b{background:var(--no);color:var(--bg)}
.lab-o.mine{border-style:dashed;border-color:var(--no)}
.lab-case{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--soft);font-size:13.5px;white-space:pre-wrap}
.lab-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0}
.lab-tabs::-webkit-scrollbar{display:none}
.lab-tabs button{flex:none;display:flex;align-items:center;gap:6px;font-size:13px;padding:7px 13px}
.lab-panel{min-height:160px}
.lab-panel .chips{border:0;padding:0;font-size:13px}
.lab-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.lab-go{display:inline-flex;align-items:center;gap:8px;font-weight:700;padding:7px 16px;margin-inline-start:auto}
.lab-out>.mut{margin:6px 0}
.lab-trap{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--soft);border-inline-start:4px solid var(--no);font-size:14px}
.lab-text{font-size:14.5px;line-height:1.75}
.lab-text h4{margin:12px 0 4px;font-size:15px}
.lab-cp{display:inline-flex;align-items:center;gap:8px;margin-top:12px;font-size:13px}
.lab-qz{margin-top:10px}
.lab-qz>p{margin:0 0 4px;font-size:15px}
.lab-cards{margin-top:0}
.lab-flip{display:block;width:100%;min-height:110px;border-radius:16px;padding:14px;text-align:start;white-space:pre-wrap;font-size:14px;line-height:1.55}
.lab-flip small{display:block;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--mut)}
.lab-flip.back{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.lab-flip.back small{color:inherit;opacity:.7}
.lab-msg{max-width:88%;width:fit-content;padding:9px 13px;border-radius:16px;margin:8px 0;font-size:14px;line-height:1.65;overflow-wrap:anywhere}
.lab-msg.u{margin-inline-start:auto;background:var(--ink);color:var(--bg)}
.lab-msg.a{background:var(--soft)}
.lab-msg h4{margin:8px 0 2px}
.lab-in{display:flex;gap:8px;align-items:center;margin-top:12px}
.lab-in input{flex:1;max-width:none;margin:0}
.lab-ta{display:block;width:100%;min-height:240px;resize:vertical;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:12px;font-size:14px;line-height:1.7}
.lab-ta:focus{outline:0;border-color:var(--ink);box-shadow:0 0 0 4px var(--soft)}
.lab-send{display:inline-flex;align-items:center;gap:8px;margin-inline-start:auto;font-weight:700;padding:6px 14px}
.lab-send svg{width:16px;height:16px}
@media(max-width:800px){
  .lab{grid-template-columns:1fr;padding:10px 12px 20px;gap:10px}
  .lab-side{position:static;max-height:none}
  #labTray{flex-direction:row;overflow-x:auto;overflow-y:hidden;padding-bottom:2px}
  .lab-row{flex:none;width:210px}
  .lab-go{margin-inline-start:0}
}
`;

export const LAB_HTML = String.raw`<div class="lab"><div class="lab-side"><div class="lab-h"><b id="labTrayT"></b><button id="labClr" type="button"></button></div><div id="labTray"></div></div><div class="lab-main" id="labMain"></div></div>`;

export const LAB_JS = String.raw`
/* ===== Lab ===== */
var LB={items:[],cur:'',tab:'dissect',busy:'',opt:{twin:'same',course:'normal'}};
var LI={
  flask:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
  dissect:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3',
  twin:'M8 7h12v12H8zM4 17V3h12',
  cards:'M3 7h14v12H3zM7 3h14v12',
  bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10',
  book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
  chat:'M4 5h16v11H9l-5 4z',
  notes:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h4',
  trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
  copy:'M9 9h11v11H9zM5 15V4h11',
  refresh:'M20 12a8 8 0 1 1-3-6M20 4v5h-5'
};
I.flask=LI.flask;
function Q3(a,f,e){return {ar:a,fr:f,en:e};}
var LBL={
  tray:Q3('صندوق الإرسال','Boîte d’envoi','Inbox'),
  clr:Q3('مسح الكل','Tout effacer','Clear all'),
  send:Q3('إرسال إلى Lab','Envoyer au Lab','Send to Lab'),
  open:Q3('فتح في Lab','Ouvrir dans le Lab','Open in Lab'),
  sentT:Q3('تم الإرسال إلى Lab','Envoyé au Lab','Sent to Lab'),
  emptyT:Q3('Lab فارغ','Le Lab est vide','Lab is empty'),
  emptyD:Q3('أثناء حل سؤال اضغط «إرسال إلى Lab» ليُفتح له مختبر خاص.','Pendant un QCM, appuyez sur « Envoyer au Lab » pour l’analyser ici.','While solving a question, tap “Send to Lab” to work on it here.'),
  gen:Q3('توليد','Générer','Generate'),
  regen:Q3('إعادة التوليد','Régénérer','Regenerate'),
  hint:Q3('اضغط «توليد» لتشغيل هذه الأداة على السؤال.','Appuyez sur « Générer » pour lancer l’outil.','Tap “Generate” to run this tool on the question.'),
  copy:Q3('نسخ','Copier','Copy'),
  copied:Q3('تم النسخ','Copié','Copied'),
  level:Q3('المستوى','Niveau','Level'),
  depth:Q3('العمق','Profondeur','Depth'),
  v_same:Q3('مماثل','Similaire','Similar'),
  v_easier:Q3('أسهل','Plus facile','Easier'),
  v_harder:Q3('أصعب','Plus difficile','Harder'),
  v_neg:Q3('بصيغة النفي','Formulation négative','Negated'),
  v_simple:Q3('مبسّط','Simple','Simple'),
  v_normal:Q3('عادي','Normal','Standard'),
  v_deep:Q3('معمّق','Approfondi','In-depth'),
  trap:Q3('الفخ','Piège','Trap'),
  front:Q3('السؤال','Recto','Front'),
  back:Q3('الجواب','Verso','Back'),
  ask:Q3('اسأل عن هذا السؤال…','Posez une question sur ce QCM…','Ask about this question…'),
  notePh:Q3('ملاحظاتك على هذا السؤال…','Vos notes sur ce QCM…','Your notes on this question…'),
  q1:Q3('اشرح لي كأنني مبتدئ','Explique-moi comme à un débutant','Explain it like I’m a beginner'),
  q2:Q3('لماذا أخطأت؟','Pourquoi me suis-je trompé ?','Why was I wrong?'),
  q3:Q3('أعطني حيلة للحفظ','Donne-moi une astuce mnémotechnique','Give me a memory trick')
};
function lb(k){return tr(LBL[k]);}
var LT=[
  {k:'dissect',i:LI.dissect,n:Q3('تشريح','Disséquer','Dissect'),j:1},
  {k:'twin',i:LI.twin,n:Q3('توأم','Jumeaux','Twins'),j:1,o:{lab:'level',v:['same','easier','harder','neg']}},
  {k:'cards',i:LI.cards,n:Q3('بطاقات','Cartes','Cards'),j:1},
  {k:'mnemo',i:LI.bulb,n:Q3('حفظ','Mnémo','Mnemo')},
  {k:'course',i:LI.book,n:Q3('الدرس','Cours','Course'),o:{lab:'depth',v:['simple','normal','deep']}},
  {k:'case',i:I.steth,n:Q3('حالة سريرية','Cas clinique','Clinical case'),j:1},
  {k:'chat',i:LI.chat,n:Q3('محادثة','Discussion','Chat')},
  {k:'notes',i:LI.notes,n:Q3('ملاحظات','Notes','Notes')}
];
function labTab(){var f=LT[0];LT.forEach(function(t){if(t.k===LB.tab)f=t;});return f;}

/* التخزين المحلي */
function labLoad(){try{var o=JSON.parse(get('lab_v1')||'{}');LB.items=o.items||[];LB.cur=o.cur||'';}catch(e){}}
function labSave(){try{set('lab_v1',JSON.stringify({items:LB.items.slice(0,30),cur:LB.cur}));}catch(e){}}
labLoad();
function labCur(){
  var f=null;
  LB.items.forEach(function(x){if(x.uid===LB.cur)f=x;});
  if(!f&&LB.items.length){f=LB.items[0];LB.cur=f.uid;}
  return f;
}

/* الاتصال بالسيرفر */
function labPack(it){return {text:it.text,opts:it.opts,ans:it.ans,sel:it.sel,done:it.done,topic:it.topic,sub:it.sub,caze:it.caze,ex:it.ex,open:it.open,sol:it.sol};}
function labAI(tool,it,extra,msgs){
  return post('/api/lab',{tool:tool,lang:lang,extra:extra||'',msgs:msgs||null,item:labPack(it)}).then(function(j){return j.text||'';});
}
function labJSON(t){
  var s=String(t).split(String.fromCharCode(96)).join('').replace(/^\s*json/i,'').trim();
  var i=s.search(/[\[{]/),j=Math.max(s.lastIndexOf(']'),s.lastIndexOf('}'));
  return JSON.parse(s.slice(i,j+1));
}
function labMd(t){
  return esc(t).replace(/^#{1,4}\s*(.+)$/gm,'<h4>$1</h4>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^[ \t]*[-*][ \t]+/gm,'• ').replace(/\n/g,'<br>').replace(/<\/h4><br>/g,'</h4>');
}
function labCopy(txt){try{navigator.clipboard.writeText(txt).then(function(){toast(lb('copied'));});}catch(e){toast(T.fail);}}
function labIdx(a){return typeof a==='number'?a:'ABCDEFGHIJ'.indexOf(String(a).toUpperCase());}

/* الصندوق الجانبي */
function labTray(){
  var t=$('labTray');t.innerHTML='';
  $('labTrayT').textContent=lb('tray')+' · '+LB.items.length;
  $('labClr').textContent=lb('clr');$('labClr').hidden=!LB.items.length;
  LB.items.forEach(function(it,k){
    var row=el(t,'div','lab-row'),meta=[it.topic,it.year].filter(Boolean).join(' · ');
    row.style.setProperty('--i',Math.min(k,10));
    btn(row,'lab-it'+(it.uid===LB.cur?' on':''),'<b dir="auto">'+(it.done?(it.ok?'✓ ':'✗ '):'')+esc(String(it.text||'').slice(0,60))+'</b><span class="mut" dir="auto">'+esc(meta)+'</span>',function(){LB.cur=it.uid;labSave();labDraw();});
    btn(row,'lab-del',ic(LI.trash),function(){
      LB.items=LB.items.filter(function(x){return x!==it;});
      if(LB.cur===it.uid)LB.cur=LB.items[0]?LB.items[0].uid:'';
      labSave();labDraw();
    }).setAttribute('aria-label',lb('clr'));
  });
}

/* ملخص السؤال */
function labHead(m,it){
  var L='ABCDEFGHIJ',tags=[it.topic,it.sub,it.year,it.state].filter(Boolean);
  var h=el(m,'div','box lab-q');
  var st=it.done?(it.ok?'✓':'✗'):'—';
  h.innerHTML='<div class="chips">'+tags.map(function(x){return '<span class="badge">'+esc(x)+'</span>';}).join('')+'<span class="badge">'+st+'</span><span class="mut lab-tg">▾</span></div><p dir="auto">'+esc(it.text)+'</p><div class="lab-opts"></div>';
  var o=h.querySelector('.lab-opts'),x='';
  (it.opts||[]).forEach(function(v,k){
    var good=it.ans.indexOf(k)>-1,mine=it.sel.indexOf(k)>-1,c='';
    if(it.done&&good)c=' ok';else if(it.done&&mine)c=' no mine';
    x+='<div class="lab-o'+c+'" dir="auto"><b>'+L[k]+'</b><span>'+esc(v)+'</span></div>';
  });
  if(it.caze)x+='<div class="lab-case" dir="auto">🩺 '+esc(it.caze)+'</div>';
  o.innerHTML=x;
  h.onclick=function(){h.classList.toggle('open');};
}

/* التبويبات */
function labTabs(m){
  var bar=el(m,'div','lab-tabs');
  LT.forEach(function(t){
    btn(bar,LB.tab===t.k?'on':'',ic(t.i)+'<span>'+esc(tr(t.n))+'</span>',function(){hap('tap');LB.tab=t.k;labDraw();});
  });
}
function labPanel(){
  var it=labCur(),p=$('labPanel');
  if(!it||!p)return;
  p.innerHTML='';
  var t=labTab();
  if(t.k==='chat')return labChat(p,it);
  if(t.k==='notes')return labNotes(p,it);
  var res=it.res[t.k],busy=LB.busy===t.k+'|'+it.uid,bar=el(p,'div','lab-bar');
  if(t.o){
    var g=el(bar,'div','chips');
    g.insertAdjacentHTML('beforeend','<span class="mut">'+esc(lb(t.o.lab))+':</span>');
    t.o.v.forEach(function(v){btn(g,LB.opt[t.k]===v?'on':'',esc(lb('v_'+v)),function(){LB.opt[t.k]=v;labPanel();});});
  }
  var go=btn(bar,'solid lab-go',ic(res?LI.refresh:I.bolt)+'<span>'+esc(lb(res?'regen':'gen'))+'</span>',function(){labRun(t,it);});
  go.disabled=!!LB.busy;
  var out=el(p,'div','lab-out');
  if(busy){for(var k=0;k<3;k++)el(out,'div','sk line');return;}
  if(!res){out.innerHTML='<p class="mut">'+esc(lb('hint'))+'</p>';return;}
  try{labRender(t,out,res);}catch(e){out.innerHTML='<p class="mut">'+esc(T.fail)+'</p>';}
}
function labRun(t,it){
  if(LB.busy)return;
  LB.busy=t.k+'|'+it.uid;labPanel();
  labAI(t.k,it,LB.opt[t.k]).then(function(txt){
    it.res[t.k]=t.j?labJSON(txt):txt;labSave();
  }).catch(function(e){
    toast(e&&e.err==='quota'?T.quota:T.fail);
  }).then(function(){
    LB.busy='';
    if(labCur()===it&&LB.tab===t.k)labPanel();
  });
}

/* عرض النتائج */
function labRender(t,out,res){
  if(t.k==='dissect')return labDissect(out,res);
  if(t.k==='twin')return labQuiz(out,res);
  if(t.k==='cards')return labCards(out,res);
  if(t.k==='case'){
    el(out,'div','lab-case','🩺 '+esc(res.case)).dir='auto';
    return labQuiz(out,res.qs||[]);
  }
  el(out,'div','lab-text',labMd(res)).dir='auto';
  btn(out,'lab-cp',ic(LI.copy)+'<span>'+esc(lb('copy'))+'</span>',function(){labCopy(res);});
}
function labDissect(out,d){
  var h='<div class="chips">';
  if(d.type)h+='<span class="badge">'+esc(d.type)+'</span>';
  (d.kw||[]).forEach(function(w){h+='<span class="badge">'+esc(w)+'</span>';});
  h+='</div>';
  if(d.trap)h+='<div class="lab-trap" dir="auto">⚠️ <b>'+esc(lb('trap'))+':</b> '+esc(d.trap)+'</div>';
  (d.opts||[]).forEach(function(o){h+='<div class="lab-o '+(o.ok?'ok':'no')+'" dir="auto"><b>'+esc(o.l)+'</b><span>'+esc(o.why)+'</span></div>';});
  if(d.tip)h+='<div class="why" dir="auto">💡 '+esc(d.tip)+'</div>';
  out.innerHTML=h;
}
function labQuiz(par,qs){
  qs.forEach(function(q,n){
    var c=el(par,'div','lab-qz box'),done=false,ans=labIdx(q.ans);
    el(c,'p','','<b>'+(n+1)+'.</b> '+esc(q.q)).dir='auto';
    (q.opts||[]).forEach(function(o,k){
      btn(c,'opt','<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
        if(done)return;
        done=true;c.classList.add('done','fx');
        Array.prototype.forEach.call(c.querySelectorAll('.opt'),function(b,j){
          if(j===ans)b.classList.add('ok');else if(j===k)b.classList.add('no');
        });
        hap(k===ans?'success':'error');
        if(q.why)el(c,'div','why','💡 '+esc(q.why)).dir='auto';
      });
    });
  });
}
function labCards(out,list){
  var g=el(out,'div','grid lab-cards');
  list.forEach(function(c,k){
    var b=btn(g,'lab-flip','<small>'+esc(lb('front'))+'</small><span dir="auto">'+esc(c.f)+'</span>',function(){
      var back=b.classList.toggle('back');
      b.innerHTML='<small>'+esc(lb(back?'back':'front'))+'</small><span dir="auto">'+esc(back?c.b:c.f)+'</span>';
    });
    b.style.setProperty('--i',Math.min(k,14));
  });
  btn(out,'lab-cp',ic(LI.copy)+'<span>'+esc(lb('copy'))+'</span>',function(){
    labCopy(list.map(function(c){return c.f+'\t'+c.b;}).join('\n'));
  });
}

/* المحادثة */
function labChat(p,it){
  var box=el(p,'div','lab-chat');
  if(!it.chat.length){
    var q=el(box,'div','chips');
    ['q1','q2','q3'].forEach(function(k){btn(q,'',esc(lb(k)),function(){labSay(it,lb(k));});});
  }
  it.chat.forEach(function(m){el(box,'div','lab-msg '+m.r,labMd(m.t)).dir='auto';});
  if(LB.busy==='chat|'+it.uid)el(box,'div','sk line');
  var f=el(p,'div','lab-in'),i=document.createElement('input');
  i.type='text';i.dir='auto';i.placeholder=lb('ask');i.disabled=!!LB.busy;f.appendChild(i);
  var s=btn(f,'solid',ic(I.send),function(){var v=i.value.trim();if(v){i.value='';labSay(it,v);}});
  s.disabled=!!LB.busy;s.setAttribute('aria-label',T.send);
  i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();s.click();}};
  if(it.chat.length){
    var d=btn(f,'',ic(LI.trash),function(){it.chat=[];labSave();labPanel();});
    d.disabled=!!LB.busy;d.setAttribute('aria-label',lb('clr'));
  }
}
function labSay(it,t){
  if(LB.busy)return;
  it.chat.push({r:'u',t:t});LB.busy='chat|'+it.uid;labPanel();
  labAI('chat',it,'',it.chat.slice(-12)).then(function(a){
    it.chat.push({r:'a',t:a||'…'});labSave();
  }).catch(function(e){
    it.chat.pop();toast(e&&e.err==='quota'?T.quota:T.fail);
  }).then(function(){
    LB.busy='';
    if(labCur()===it&&LB.tab==='chat')labPanel();
  });
}

/* الملاحظات */
function labNotes(p,it){
  var ta=document.createElement('textarea'),tm;
  ta.className='lab-ta';ta.dir='auto';ta.placeholder=lb('notePh');ta.value=it.note||'';
  ta.oninput=function(){it.note=ta.value;clearTimeout(tm);tm=setTimeout(labSave,400);};
  ta.onblur=labSave;
  p.appendChild(ta);
}

/* الرسم الكامل للصفحة */
function labDraw(){
  labTray();
  var m=$('labMain'),it=labCur();
  m.innerHTML='';
  if(!it){
    var e=el(m,'div','box lab-empty',ic(LI.flask)+'<b>'+esc(lb('emptyT'))+'</b><p class="mut">'+esc(lb('emptyD'))+'</p>');
    btn(e,'solid',esc(xt('qbank')),function(){$('new').click();});
    return;
  }
  labHead(m,it);
  labTabs(m);
  var p=el(m,'div','box lab-panel');p.id='labPanel';
  labPanel();
}
function labLang(){
  var b=document.querySelector('[data-p=lab]');
  if(b){b.innerHTML=ic(I.flask)+'<span>Lab</span>';b.title='Lab';b.setAttribute('aria-label','Lab');}
  labDraw();
}
$('labClr').onclick=function(){LB.items=[];LB.cur='';labSave();labDraw();};

/* زر الإرسال بجانب السؤال */
function labSnap(){
  var r=Z.rows[Z.i],q=cache[r.id],a=Z.a[r.id]||{sel:[]},uid=String(r.id),it=null;
  LB.items.forEach(function(x){if(x.uid===uid)it=x;});
  var fresh=!it;
  if(fresh){it={uid:uid,res:{},chat:[],note:''};LB.items.unshift(it);}
  it.text=q.text;it.opts=q.opts||[];it.ans=q.ans||[];it.sel=(a.sel||[]).slice();
  it.done=!!a.done;it.ok=!!a.ok;it.open=!!q.open;it.sol=q.sol||'';it.ex=q.ex||'';
  it.topic=Z.name;it.sub=Z.sub;it.year=r.year||'';it.state=r.state||'';
  it.caze=Z.eco?(Z.eco.eco_text||''):'';
  if(LB.items.length>30)LB.items.length=30;
  LB.cur=uid;labSave();
  return fresh;
}
function labOpen(){
  closeQuiz();
  all('[data-p]',function(b){b.classList.remove('on');});
  pane('lab');
}
function labSendClick(b){
  if(!Z)return;
  if(labSnap()){
    hap('success');toast(lb('sentT'));
    b.innerHTML=ic(I.flask)+'<span>'+esc(lb('open'))+'</span>';
  }else labOpen();
}
var labPaint=paint;
paint=function(q,d,fx){
  labPaint(q,d,fx);
  var ch=$('qb').querySelector('.box:not(.case):not(.why) .chips');
  if(!ch||!Z)return;
  var uid=String(Z.rows[Z.i].id),has=LB.items.some(function(x){return x.uid===uid;});
  var b=btn(ch,'solid lab-send',ic(I.flask)+'<span>'+esc(lb(has?'open':'send'))+'</span>',function(){labSendClick(b);});
};
`;