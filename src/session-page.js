/* session-page.js : تبويبة الجلسات (بنك الأسئلة + ECOS + الاختبار). site-page.js يستورده ويدمجه. */

export const SESSION_CSS = String.raw`
/* اختيار نوع الجلسة: بنك الأسئلة | الامتحان التطبيقي (ECOS) */
.grid.modes{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card.mode{min-height:112px;align-items:center;padding:18px}
.card.mode svg{width:28px;height:28px}
.card.mode b{font-size:18px;margin-bottom:4px}
/* الحالة السريرية داخل الحل */
.box.case{margin-bottom:10px}
.case summary{cursor:pointer;font-weight:700;font-size:15px}
.case p{font-size:15px;font-weight:400;line-height:1.7}
.case img{display:block;margin:10px auto 0;max-width:100%;width:auto;height:auto;max-height:28vh;object-fit:contain;cursor:zoom-in;border-radius:12px}
.case img.big{max-height:none;cursor:zoom-out}
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;animation:qin .35s var(--ease) backwards}
#quiz.out{animation:qout .22s ease-in forwards}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bump{animation:bump .4s var(--spring)}
#pr{height:3px;flex:none;background:var(--line)}
#pr i{display:block;height:100%;width:0;background:var(--ink);transition:width .5s var(--ease)}
#qb{flex:1;overflow-y:auto;overflow-x:hidden;padding:14px 16px}
.col{max-width:860px;margin:0 auto}
.box{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px}
.box .chips{font-size:12px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:10px}
.box p{font-size:16px;font-weight:600;white-space:pre-wrap;margin:12px 0 0}
.box img{max-width:100%;border-radius:12px;margin-top:10px;animation:fade .5s backwards}
.opt{display:flex;align-items:center;gap:12px;width:100%;text-align:start;border-radius:14px;padding:11px 14px;margin-top:10px;border-width:2px;font-size:15px}
.opt b{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--soft);font-size:13px;transition:background-color .2s,color .2s,transform .3s var(--spring)}
.opt.sel{border-color:var(--ink)}
.opt.sel b{background:var(--ink);color:var(--bg);transform:scale(1.1)}
.opt.lock{opacity:.45}
.opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card))}
.opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card))}
.opt.ok b{background:var(--ok);color:var(--bg)}
.opt.no b{background:var(--no);color:var(--bg)}
.opt.solid{justify-content:center;font-weight:700}
.opt.jg{justify-content:center;font-weight:700}
.done .opt:not(.ok):not(.no){opacity:.55}
.in .box{animation:slide .4s var(--ease) backwards}
.in .opt{animation:slide .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 50ms + 60ms)}
.fx .opt.ok{animation:pop .45s var(--spring)}
.fx .opt.no{animation:shake .45s}
.fx .why{animation:up .5s .15s var(--ease) backwards}
.why{margin-top:10px;white-space:pre-wrap;font-size:14px}
.end{text-align:center;animation:rise .5s var(--ease) backwards}
.ring{position:relative;width:150px;height:150px;margin:12px auto}
.ring svg{width:150px;height:150px;transform:rotate(-90deg);stroke-width:9}
.ring circle:first-child{stroke:var(--line)}
.ring circle:last-child{stroke-dasharray:326.73;stroke-dashoffset:326.73;transition:stroke-dashoffset 1.1s var(--ease)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:34px}
.end .chips{justify-content:center;border:0;margin-top:10px;font-size:14px}
footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-bottom:calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#grid{font-size:13px}
#pal{display:flex;gap:6px;flex-wrap:wrap;max-height:30vh;overflow:auto;padding:10px 14px;border-top:1px solid var(--line);animation:up .3s var(--ease) backwards}
#pal button{font-size:12px;padding:4px 10px}
#pal button.ok{border-color:var(--ok);color:var(--ok)}
#pal button.no{border-color:var(--no);color:var(--no)}
#pal button.on{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.fall{position:fixed;z-index:30;top:-14px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall 2s ease-in forwards}
@media(hover:hover){
  .opt:not(.solid):hover{border-color:var(--mut);transform:translateY(-2px)}
  .opt.ok:hover{border-color:var(--ok)!important}.opt.no:hover{border-color:var(--no)!important}
}
@media(max-width:700px){
  .grid.modes{grid-template-columns:1fr}
  #qb{padding:10px 12px}
  .box{padding:14px}
  .box p{font-size:15px}
  .case img{max-height:24vh}
  .case img.big{max-height:none}
  .opt{padding:10px 12px;font-size:14px}
}
`;

export const SESSION_HTML = String.raw`
<div id="quiz" hidden>
  <header><button id="back" aria-label="back"></button><div id="qt"></div><button id="cok"></button><button id="cno"></button></header>
  <div id="pr"><i></i></div>
  <div id="qb"></div>
  <div id="pal" hidden></div>
  <footer><button id="prev" data-k="prev"></button><button id="grid"></button><button id="next" class="solid"></button></footer>
</div>
`;

export const SESSION_JS = String.raw`
/* ===== تبويبة الجلسات ===== */
/* القوائم: mode ← بنك الأسئلة (faculty/year/subject/lesson) أو ECOS (eco ← ecosubj ← ecocase) */
var S={step:'mode',items:null,yr:'',q:'',sj:'',wil:'',gr:'',eco:null,ey:'',es:''},ORDER=['faculty','year','subject','lesson'],ECOS=['eco','ecosubj','ecocase'],KEY={faculty:'fac',year:'dept',subject:'subj'},seq=0;
function go(step){
  var id=++seq;
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';S.wil='';S.sj='';S.q='';
  if(step==='mode'){S.eco=null;S.ey='';S.es='';S.gr='';draw();return;}
  if(step==='eco'){
    S.ey='';S.es='';
    if(S.eco&&S.eco.length){draw();return;}
    S.eco=null;draw();ecoLoad(id);return;
  }
  if(step==='ecosubj'){S.es='';draw();return;}
  if(step==='ecocase'){draw();return;}
  draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(id!==seq)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function wilOf(r){return String(r.state||'').replace(/^ولاية\s+/,'').trim();}
function drawMode(){
  var h=$('home');h.innerHTML='';
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(xt('mode'))+'</h1></div><div class="mut sub">'+esc(xt('modeSub'))+'</div>');
  var g=el(h,'div','grid modes');
  [['qbank','qbankD','doc','faculty'],['ecos','ecosD','steth','eco']].forEach(function(m,k){
    var b=btn(g,'card mode','<div><b dir="auto">'+esc(xt(m[0]))+'</b><span class="mut">'+esc(xt(m[1]))+'</span></div>'+ic(I[m[2]]),function(){hap('tap');go(m[3]);});
    b.style.setProperty('--i',k);
  });
}
function ecoLoad(id){
  sb('ecos?select=id,state,grade,year,subject,chapter,title,eco_text,eco_order,image_urls,eco_questions(count)&order=year.desc,subject.asc,eco_order.asc')
  .then(function(r){if(id!==seq)return;S.eco=r;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;S.eco=[];draw();});
}
function eyOf(e){return String(e.year||'—');}
function esOf(e){return String(e.subject||'—');}
function grOf(e){return String(e.grade||'').trim();}
function gradeName(g){
  var n=parseInt(g,10);if(!n)return g;
  var ar=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة'];
  if(lang==='ar')return ar[n-1]||String(n);
  if(lang==='fr')return n+(n===1?'ère':'ème')+' année';
  return 'Year '+n;
}
function gradesOf(){
  var m={};S.eco.forEach(function(e){var g=grOf(e);if(g)m[g]=1;});
  return Object.keys(m).sort(function(a,b){return a-b;});
}
function ecoList(){return S.eco.filter(function(e){return !S.gr||grOf(e)===S.gr;});}
function gradeBar(par,full){fchips(par,xt('grade'),gradesOf(),'gr',full,gradeName,true);}
/* ECOS خطوة بخطوة: سنة الامتحان ← المادة ← الحالة */
function drawEco(){
  var h=$('home'),n=ECOS.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('ecos'))+' ✎',function(){go('mode');});
  if(n>0)btn(c,'',esc(S.ey)+' ✎',function(){go('eco');});
  if(n>1)btn(c,'',esc(S.es)+' ✎',function(){go('ecosubj');});
  var ttl=[xt('ecoYear'),T.subject,xt('ecoCase')][n];
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(ttl)+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 3</b></div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){S.eco=null;go('eco');});return;}
  var g=document.createElement('div');g.className='grid';
  if(!S.eco){for(var k=0;k<8;k++)el(g,'div','sk');h.appendChild(g);return;}
  if(!S.eco.length){h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(xt('noEco'))+'</p>');return;}
  var u=xt('cases'),m={},filter,list=ecoList();
  if(n===0){
    gradeBar(el(h,'div','tools'),true);
    h.appendChild(g);
    list.forEach(function(e){var y=eyOf(e);m[y]=(m[y]||0)+1;});
    Object.keys(m).sort().reverse().forEach(function(y){card(g,y,m[y],'',function(){S.ey=y;go('ecosubj');},u);});
    if(!list.length)el(g,'p','mut none',esc(T.none));
    return;
  }
  if(n===1){
    filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
    list.forEach(function(e){if(eyOf(e)===S.ey){var s=esOf(e);m[s]=(m[s]||0)+1;}});
    Object.keys(m).sort(function(a,b){return a.localeCompare(b);}).forEach(function(s){card(g,s,m[s],'',function(){S.es=s;go('ecocase');},u);});
    filter();
    return;
  }
  filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
  var base=list.filter(function(e){return eyOf(e)===S.ey&&esOf(e)===S.es;}),wls={};
  base.forEach(function(e){var w=wilOf(e);if(w)wls[w]=1;});
  fchips(filter.bar,xt('state'),Object.keys(wls).sort(function(a,b){return a.localeCompare(b,'ar');}),'wil',true);
  var rows=base.filter(function(e){return !S.wil||wilOf(e)===S.wil;});
  rows.forEach(function(e,k){
    var q=(e.eco_questions&&e.eco_questions[0]&&e.eco_questions[0].count)||0;
    var name=e.title||('ECOS '+(e.eco_order||k+1));
    var meta=[e.chapter,wilOf(e)].filter(Boolean).join(' · ');
    var b=btn(g,'card'+(q?'':' zero'),'<div><b dir="auto">'+esc(name)+'</b>'+(meta?'<span class="mut" dir="auto">'+esc(meta)+'</span>':'')+'</div><span class="badge" title="'+esc(xt('qn'))+'">'+q+'</span>',function(){hap('tap');ecoStart(e);});
    b.dataset.s=norm([name,e.chapter,wilOf(e)].join(' '));
    b.style.setProperty('--i',Math.min(k,14));
  });
  if(!rows.length)h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(T.none)+'</p>');
  filter();
}
function ecoStart(e){
  sb('eco_questions?select=*&eco_id=eq.'+e.id+'&order=question_order.asc')
  .then(function(qs){
    if(!qs.length)return toast(T.empty);
    var rows=qs.map(function(q){
      var opts=Array.isArray(q.options)?q.options:[];
      cache[q.id]={text:q.question_text,img:q.image_url,opts:opts,ans:q.answer_indices||[],multi:(q.max_selections||1)>1,ex:q.explanation||'',open:!opts.length,sol:q.answer_text||''};
      return {id:q.id,year:e.year,state:e.state};
    });
    start(rows,e.title||e.subject||'ECOS',e.subject||'',e);
  })
  .catch(function(){toast(T.fail);});
}
function draw(){
  if(S.step==='mode')return drawMode();
  if(ECOS.indexOf(S.step)>-1)return drawEco();
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('qbank'))+' ✎',function(){go('mode');});
  ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+T[S.step]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut sub">'+T.sub+'</div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){ready=boot();ready.then(function(){go('mode');},function(){toast(T.fail);});});return;}
  var g=document.createElement('div'),filter;g.className='grid';
  if(!(S.step==='lesson'?S.data:S.items)){
    for(var k=0;k<8;k++)el(g,'div','sk');
    h.appendChild(g);return;
  }
  if(S.step!=='lesson'){
    if(S.step==='subject')filter=search(h,g);
    h.appendChild(g);
    S.items.forEach(function(it){card(g,S.step==='year'?yearName(it.val):it.label,null,'',function(){S[KEY[S.step]]=it.val;go(ORDER[n+1]);});});
    if(filter)filter();
    return;
  }
  var years={},wils={};
  filter=search(h,g);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;var w=wilOf(r);if(w)wils[w]=1;});
  var f=el(filter.bar,'div','yrs');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var wk=Object.keys(wils).sort(function(a,b){return a.localeCompare(b,'ar');});
  if(wk.length>1){
    var fw=el(filter.bar,'div','yrs');
    fw.style.cssText='margin-inline-start:0;flex-basis:100%';
    fw.insertAdjacentHTML('beforeend','<span class="mut">'+tr({ar:'الولاية',fr:'Wilaya',en:'State'})+':</span>');
    [''].concat(wk).forEach(function(w){btn(fw,S.wil===w?'on':'',w?esc(w):'∗',function(){S.wil=w;draw();});});
  }
  var rows=S.data.rows.filter(function(r){return (!S.yr||String(r.year)===S.yr)&&(!S.wil||wilOf(r)===S.wil);});
  card(g,T.all,rows.length,'all',function(){start(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){start(x,l.name);});});
  filter();
}

/* ===== الاختبار ===== */
var Z,cache={},closeT;
function backBtn(on){try{if(TW&&TW.initData)TW.BackButton[on?'show':'hide']();}catch(e){}}
function start(rows,name,sub,eco){
  if(!rows.length)return toast(T.empty);
  clearTimeout(closeT);
  Z={rows:rows,name:name,sub:sub===undefined?((S.subj&&S.subj.name)||''):sub,eco:eco||null,i:0,a:{},streak:0};
  $('quiz').classList.remove('out');$('quiz').hidden=false;$('pal').hidden=true;backBtn(true);show(0);
}
function closeQuiz(){
  $('quiz').classList.add('out');backBtn(false);
  closeT=setTimeout(function(){$('quiz').hidden=true;$('quiz').classList.remove('out');},220);
}
function show(i){
  if(i<0||i>=Z.rows.length)return;
  var z=Z,d=(z.end||i<z.i)?-1:1,r=z.rows[i];z.end=false;z.i=i;nav();$('qb').scrollTop=0;
  if(cache[r.id])return paint(cache[r.id],d);
  $('qb').innerHTML='<div class="col" aria-label="'+T.load+'"><div class="sk"></div><div class="sk line"></div><div class="sk line"></div><div class="sk line"></div></div>';
  function current(){return z===Z&&!z.end&&z.i===i;}
  post('/api/qb',{act:'q',id:r.id}).then(function(x){cache[r.id]=x.q;if(current())paint(x.q,d);})
  .catch(function(e){if(!current())return;$('qb').innerHTML='<p class="col">'+(e.err==='quota'?T.quota:T.fail)+'</p>';if(e.err!=='quota')btn($('qb').firstChild,'',T.redo,function(){show(i);});});
}
function forward(){if(Z.end)return;if(Z.i===Z.rows.length-1)result();else show(Z.i+1);}
function backward(){show(Z.end?Z.i:Z.i-1);}
function score(){var s={ok:0,no:0};Z.rows.forEach(function(r){var a=Z.a[r.id];if(a&&a.done){if(a.ok)s.ok++;else s.no++;}});return s;}
function bump(e,t){if(e.textContent===t)return;e.textContent=t;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}
function nav(){
  var n=Z.rows.length,s=score(),dots='';
  bump($('cok'),'✓ '+s.ok);bump($('cno'),'✗ '+s.no);
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(Z.sub)+'</span>';
  $('pr').firstChild.style.width=(Z.end?100:(Z.i+1)/n*100)+'%';
  $('prev').disabled=!Z.i&&!Z.end;
  $('next').disabled=!!Z.end;
  $('next').textContent=Z.i===n-1?T.finish:T.next;
  if(n<=12)for(var k=0;k<n;k++)dots+=k===Z.i?' ●':' ·';
  $('grid').textContent='▦ '+(Z.i+1)+' / '+n+dots;
  var p=$('pal');p.innerHTML='';
  Z.rows.forEach(function(r,k){var a=Z.a[r.id],done=a&&a.done;btn(p,(done?(a.ok?'ok':'no'):'')+(k===Z.i?' on':''),(k+1)+(done?(a.ok?' ✓':' ✗'):''),function(){p.hidden=true;show(k);});});
}
function paint(q,d,fx){
  var r=Z.rows[Z.i],a=Z.a[r.id]||(Z.a[r.id]={sel:[]}),box=$('qb');
  var lim=q.multi?q.ans.length:0;
  var kind=q.multi?T.multi+(lim?' — '+tr({ar:'اختر ',fr:'choisir ',en:'choose '})+lim:''):T.single;
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.open?'':kind].filter(Boolean);
  var cs='';
  if(Z.eco){
    var op=Z.caseOpen!==undefined?Z.caseOpen:Z.i===0;
    cs='<details class="box case"'+(op?' open':'')+'><summary>🩺 '+esc(xt('case'))+(Z.eco.title?' — '+esc(Z.eco.title):'')+'</summary><p dir="auto">'+esc(Z.eco.eco_text)+'</p>'+(Z.eco.image_urls||[]).map(function(u){return '<img src="'+esc(u)+'" alt="">';}).join('')+'</details>';
  }
  box.innerHTML='<div class="col'+(d?' in':'')+(fx?' fx':'')+(a.done?' done':'')+'">'+cs+'<div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  var dt=col.querySelector('details.case');
  if(dt){
    dt.querySelector('summary').onclick=function(){Z.caseOpen=!dt.open;};
    Array.prototype.forEach.call(dt.querySelectorAll('img'),function(im){im.onclick=function(){im.classList.toggle('big');};});
  }
  if(d)col.style.setProperty('--x',(d*(rtl()?-40:40))+'px');
  function grade(ok){
    a.done=true;a.ok=ok;
    Z.streak=ok?Z.streak+1:0;hap(ok?'success':'error');
    if(Z.streak>=3)toast('🔥 '+Z.streak);
    nav();paint(q,0,true);
    var why=box.querySelector('.why');if(why)why.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function check(){grade(q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;}));}
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';
    else if(on)cls+=' sel';
    else if(lim>1&&a.sel.length>=lim)cls+=' lock';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);
      else if(lim===1)a.sel=[k];
      else if(lim&&a.sel.length>=lim){
        hap('warning');
        return toast(tr({ar:'الحد الأقصى: '+lim+'. ألغِ اختياراً أولاً',fr:'Maximum : '+lim+'. Décochez d’abord un choix',en:'Maximum: '+lim+'. Unselect one first'}));
      }
      else a.sel.push(k);
      hap('tap');paint(q);
    }).style.setProperty('--i',k);
  });
  if(q.multi&&!a.done&&lim){
    var vb=btn(col,'solid opt',T.check+' <span dir="ltr">'+a.sel.length+' / '+lim+'</span>',function(){if(a.sel.length===lim)check();});
    vb.disabled=a.sel.length!==lim;
    vb.style.setProperty('--i',q.opts.length);
  }
  /* سؤال مفتوح (بدون خيارات): اكشف الإجابة ثم قيّم نفسك */
  if(q.open){
    if(!a.rev&&!a.done){
      btn(col,'solid opt',xt('reveal'),function(){a.rev=true;hap('tap');paint(q);}).style.setProperty('--i',0);
    }else{
      col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">✅ <b>'+esc(xt('solution'))+'</b>\n'+esc(q.sol||'—')+'</div>');
      if(!a.done){
        btn(col,'opt jg','✓ '+esc(xt('iRight')),function(){grade(true);}).style.setProperty('--i',0);
        btn(col,'opt jg','✗ '+esc(xt('iWrong')),function(){grade(false);}).style.setProperty('--i',1);
      }
    }
  }
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">💡 '+esc(q.ex)+'</div>');
}
function result(quiet){
  var z=Z,s=score(),n=z.rows.length,pct=Math.round(s.ok/n*100),box=$('qb');
  z.end=true;nav();$('pal').hidden=true;box.scrollTop=0;
  box.innerHTML='<div class="col"><div class="box end"><h1>'+T.score+'</h1><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52"/></svg><b dir="ltr">0%</b></div><div class="mut">✓ '+s.ok+' &nbsp; ✗ '+s.no+' &nbsp; — '+(n-s.ok-s.no)+'</div><div class="chips"></div></div></div>';
  var arc=box.querySelectorAll('circle')[1],num=box.querySelector('.ring b'),acts=box.querySelector('.end .chips'),t0=null;
  var wrong=z.rows.filter(function(r){var a=z.a[r.id];return a&&a.done&&!a.ok;});
  if(wrong.length)btn(acts,'solid',T.retry,function(){start(wrong,z.name,z.sub,z.eco);});
  btn(acts,'',T.redo,function(){start(z.rows,z.name,z.sub,z.eco);});
  btn(acts,'',T.close,closeQuiz);
  void box.offsetWidth;
  arc.style.strokeDashoffset=326.73*(1-pct/100);
  function count(t){if(t0===null)t0=t;var p=Math.min((t-t0)/1100,1);num.textContent=Math.round(pct*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(count);}
  requestAnimationFrame(count);
  if(pct>=80&&!quiet){hap('success');confetti();}
}
function confetti(){
  if(still()||get('pf_conf')==='0')return;
  for(var k=0;k<60;k++){
    var c=el(document.body,'span','fall');
    c.style.left=Math.random()*100+'vw';c.style.background=['var(--ink)','var(--ok)','var(--mut)'][k%3];c.style.animationDelay=Math.random()*.6+'s';
    setTimeout(function(x){x.remove();},2800,c);
  }
}

/* ===== أزرار الاختبار + السحب + لوحة المفاتيح ===== */
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
var sx=0,sy=0;
$('qb').addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
$('qb').addEventListener('touchend',function(e){
  var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
  if((dx>0)===rtl())forward();else backward();
},{passive:true});
document.addEventListener('keydown',function(e){
  if($('quiz').hidden||$('quiz').classList.contains('out')||!$('set').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target&&(e.target.tagName==='TEXTAREA'||e.target.tagName==='INPUT'||e.target.isContentEditable))return;
  var key=e.key.toLowerCase(),opts=$('qb').querySelectorAll('.opt:not(.solid):not(.jg)'),k=-1;
  if(key==='escape')return closeQuiz();
  if(key==='arrowright')return rtl()?backward():forward();
  if(key==='arrowleft')return rtl()?forward():backward();
  if(key==='enter'){
    if(e.target.tagName==='BUTTON')return;
    var v=$('qb').querySelector('.opt.solid');e.preventDefault();return v?v.click():forward();
  }
  if(/^[1-9]$/.test(key))k=key-1;else if(/^[a-j]$/.test(key))k=key.charCodeAt(0)-97;
  if(opts[k])opts[k].click();
});
`;