export const QUIZ = String.raw`
/* الاختبار */
var Z,cache={},closeT,tick;
function backBtn(on){try{if(TW&&TW.initData)TW.BackButton[on?'show':'hide']();}catch(e){}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function slim(r){return {id:r.id,year:r.year,state:r.state,lesson_id:r.lesson_id,subj:r.subj||''};}
function starred(r){return idx(BM,r.id)>-1;}
function toggleStar(){
  var r=Z.rows[Z.i],i=idx(BM,r.id);
  if(i>-1){BM.splice(i,1);toast(T.unsaved);}else{BM.unshift(slim(r));if(BM.length>300)BM.length=300;toast(T.saved);}
  jset('bm',BM);hap('tap');nav();
}
function record(r,ok){
  var d=today(),x=ST.days[d]||(ST.days[d]={n:0,ok:0}),ks=Object.keys(ST.days).sort();
  x.n++;if(ok)x.ok++;ST.total++;if(ok)ST.ok++;
  while(ks.length>90)delete ST.days[ks.shift()];
  jset('st',ST);
  var i=idx(MIS,r.id);
  if(!ok){if(i<0){MIS.unshift(slim(r));if(MIS.length>300)MIS.length=300;}}else if(i>-1)MIS.splice(i,1);
  jset('mis',MIS);
}
function clock(){if(Z&&!Z.end)$('tm').textContent=fmt(Math.floor((Date.now()-Z.t0)/1000));}
function launch(rows,name){jset('last',{fac:S.fac,dept:S.dept,subj:S.subj});start(rows,name);}
function start(rows,name){
  if(!rows.length)return toast(T.empty);
  var sn=(S.subj&&S.subj.name)||'';
  rows=rows.slice();
  rows.forEach(function(r){if(!r.subj)r.subj=sn;});
  if(CFG.shuffle)shuffle(rows);
  clearTimeout(closeT);clearInterval(tick);
  Z={rows:rows,name:name,i:0,a:{},streak:0,t0:Date.now()};
  $('quiz').classList.remove('out');$('quiz').hidden=false;$('pal').hidden=true;backBtn(true);
  $('tm').hidden=!CFG.timer;
  if(CFG.timer){clock();tick=setInterval(clock,1000);}
  show(0);
}
function refresh(){
  if($('p-stats').classList.contains('on'))stats();
  if($('p-qb').classList.contains('on')&&S.step==='faculty'&&S.items)draw();
}
function closeQuiz(){
  clearInterval(tick);
  $('quiz').classList.add('out');backBtn(false);
  closeT=setTimeout(function(){$('quiz').hidden=true;$('quiz').classList.remove('out');refresh();},220);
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
  var n=Z.rows.length,s=score(),dots='',r=Z.rows[Z.i];
  bump($('cok'),'✓ '+s.ok);bump($('cno'),'✗ '+s.no);
  $('star').textContent=starred(r)?'★':'☆';
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(r.subj||'')+'</span>';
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
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.multi?T.multi:T.single].filter(Boolean);
  box.innerHTML='<div class="col'+(d?' in':'')+(fx?' fx':'')+(a.done?' done':'')+'"><div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  if(d)col.style.setProperty('--x',(d*(rtl()?-40:40))+'px');
  function check(){
    a.done=true;a.ok=q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;});
    Z.streak=a.ok?Z.streak+1:0;if(Z.streak>ST.best)ST.best=Z.streak;
    record(r,a.ok);hap(a.ok?'success':'error');
    if(Z.streak>=3)toast('🔥 '+Z.streak);
    nav();paint(q,0,true);
    var why=box.querySelector('.why');if(why)why.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';else if(on)cls+=' sel';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(CFG.auto&&q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);else a.sel.push(k);
      hap('tap');paint(q);
    }).style.setProperty('--i',k);
  });
  if(!a.done&&q.ans.length&&(q.multi||!CFG.auto))btn(col,'solid opt',T.check,function(){if(a.sel.length)check();}).style.setProperty('--i',q.opts.length);
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">💡 '+esc(q.ex)+'</div>');
}
function result(quiet){
  var z=Z,s=score(),n=z.rows.length,pct=Math.round(s.ok/n*100),box=$('qb');
  if(!z.saved){
    z.saved=1;z.secs=Math.round((Date.now()-z.t0)/1000);clearInterval(tick);
    if(s.ok+s.no){ST.hist.unshift({d:today(),n:z.name,s:z.rows[0].subj||'',ok:s.ok,t:n,sec:z.secs});if(ST.hist.length>30)ST.hist.length=30;jset('st',ST);}
  }
  z.end=true;nav();$('pal').hidden=true;box.scrollTop=0;
  box.innerHTML='<div class="col"><div class="box end"><h1>'+T.score+'</h1><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52"/></svg><b dir="ltr">0%</b></div><div class="mut">✓ '+s.ok+' &nbsp; ✗ '+s.no+' &nbsp; — '+(n-s.ok-s.no)+'</div><div class="mut" dir="ltr">⏱ '+fmt(z.secs||0)+'</div><div class="chips"></div></div></div>';
  var arc=box.querySelectorAll('circle')[1],num=box.querySelector('.ring b'),acts=box.querySelector('.end .chips'),t0=null;
  var wrong=z.rows.filter(function(r){var a=z.a[r.id];return a&&a.done&&!a.ok;});
  if(wrong.length)btn(acts,'solid',T.retry,function(){start(wrong,z.name);});
  btn(acts,'',T.redo,function(){start(z.rows,z.name);});
  btn(acts,'',T.close,closeQuiz);
  void box.offsetWidth;
  arc.style.strokeDashoffset=326.73*(1-pct/100);
  function count(t){if(t0===null)t0=t;var p=Math.min((t-t0)/1100,1);num.textContent=Math.round(pct*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(count);}
  requestAnimationFrame(count);
  if(pct>=80&&!quiet&&CFG.confetti){hap('success');confetti();}
}
function confetti(){
  if(still())return;
  for(var k=0;k<60;k++){
    var c=el(document.body,'span','fall');
    c.style.left=Math.random()*100+'vw';c.style.background=['var(--ink)','var(--ok)','var(--mut)'][k%3];c.style.animationDelay=Math.random()*.6+'s';
    setTimeout(function(x){x.remove();},2800,c);
  }
}
`;