// qupload-page.js — تبويبة رفع الأسئلة ومراجعتها
export const QU_CSS = String.raw`
.qu-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}
.qu-f select,.qu-f input,.qu-q select,.qu-q input,.qu-q textarea{width:100%;max-width:none;margin:0;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:8px 10px;font:inherit;font-size:16px}
.qu-q{border:1px solid var(--line);border-radius:16px;padding:10px;margin:10px 0;display:flex;flex-direction:column;gap:6px}
.qu-q textarea{resize:vertical}
.qu-s{border:1px solid var(--line);border-radius:16px;padding:12px;margin:10px 0}
.qu-load{display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 16px;margin:12px 0;border:1px solid var(--line);border-radius:20px;background:var(--soft);animation:rise .4s var(--ease) backwards}
.qu-doc{width:84px;height:108px;border-radius:12px;background:var(--card);border:2px solid var(--ink);position:relative;overflow:hidden}
.qu-doc:before{content:'';position:absolute;inset:16px 12px;background:repeating-linear-gradient(var(--line) 0 4px,transparent 4px 13px)}
.qu-doc:after{content:'';position:absolute;left:0;right:0;height:3px;background:var(--ok);box-shadow:0 0 16px 5px var(--ok);animation:quscan 1.5s ease-in-out infinite alternate}
@keyframes quscan{from{top:4px}to{top:100px}}
.qu-bar{width:100%;max-width:320px;height:10px;border-radius:99px;background:var(--card);overflow:hidden}
.qu-bar i{display:block;height:100%;width:4%;border-radius:99px;background:var(--ok);transition:width .8s var(--ease)}
.qu-n{font-size:28px;font-weight:700}
#quList .qu-q{animation:rise .5s var(--ease) backwards}
.qu-pg{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.qu-pg img{width:110px;border:1px solid var(--line);border-radius:10px;cursor:zoom-in}
.qu-pg img.big{width:100%;cursor:zoom-out}
`;

export const QU_HTML = String.raw`<div class="wrap">
<h1>رفع الأسئلة</h1>
<p class="mut" id="quHint"></p>
<div id="quForm">
  <div class="qu-f">
    <select id="quFac"></select>
    <select id="quGrade"></select>
    <select id="quSubj"></select>
    <input id="quState" list="quStates" placeholder="الولاية">
    <datalist id="quStates"></datalist>
    <select id="quYear"></select>
  </div>
  <input id="quFiles" type="file" accept="image/*,application/pdf" multiple>
  <div class="qu-load" id="quLoad" role="status" hidden>
    <div class="qu-doc"></div><div class="qu-n" id="quPct">0%</div>
    <div class="qu-bar"><i id="quFill"></i></div>
    <b id="quStep"></b><span class="mut" id="quCount"></span>
  </div>
  <p class="mut" id="quProg"></p>
  <div id="quList" dir="auto"></div>
  <div class="chips"><button id="quSend" class="solid" hidden>إرسال للمراجعة</button></div>
</div>
<div class="chips" style="margin-top:14px"><button id="quMineBtn">ملفاتي</button><button id="quAdminBtn" hidden>مراجعة المسؤول</button></div>
<div id="quOut"></div>
</div>`;

export const QU_JS = String.raw`
var QU={init:0,busy:0,pages:[]};
var QU_W='أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة';
function quLang(){
  var b=document.querySelector('[data-p=up]');if(!b)return;
  var n=tr({ar:'رفع أسئلة',fr:'Importer',en:'Upload'});
  b.innerHTML=ic(I.up)+'<span>'+n+'</span>';b.title=n;b.setAttribute('aria-label',n);
  if(!QU.opened&&/[?&]tab=up(&|$)/.test(location.search)){QU.opened=1;setTimeout(function(){b.click();},800);}
}
function quOpts(sel,arr,first){sel.innerHTML='<option value="">'+first+'</option>'+arr.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>';}).join('');}
function quErr(e){toast((e&&e.msg)||T.fail);}
/* قائمة السنوات: الموجودة من قبل لا يمكن اختيارها */
var quSeq=0;
function quYears(taken,admin){
  var s=$('quYear'),old=s.value,h='<option value="">سنة الامتحان</option>';
  for(var y=new Date().getFullYear();y>=2000;y--){
    var has=taken.indexOf(String(y))>=0;
    h+='<option value="'+y+'"'+(has?' disabled':'')+'>'+y+(has?' ✔ موجود':'')+'</option>';
  }
  s.innerHTML=h;s.value=old;
  if(s.selectedOptions[0]&&s.selectedOptions[0].disabled)s.value='';
  quLock();
}
function quLock(){$('quFiles').disabled=!!QU.busy||!$('quYear').value;}
function quTaken(){
  var s=$('quSubj'),n=++quSeq;
  var m={faculty_id:$('quFac').value,grade:$('quGrade').value,subject:s.value?s.options[s.selectedIndex].text:'',state:$('quState').value};
  quYears([]);
  if(!m.faculty_id||!m.grade||!m.subject||!m.state.trim())return;
  $('quYear').disabled=true;
  post('/api/qup',{act:'taken',meta:m}).then(function(j){if(n===quSeq)quYears(j.years,j.admin);}).catch(quErr).then(function(){if(n===quSeq)$('quYear').disabled=false;});
}
/* ربط كل سؤال بدرسه */
async function quLink(list,lessons){
  if(!lessons.length){toast('لا توجد دروس لهذه المادة في القاعدة');return;}
  var cards=Array.from(list.querySelectorAll('.qu-q')).filter(function(d){return !d.querySelector('.l').value&&d.querySelector('.q').value.trim();});
  try{
    for(var i=0;i<cards.length;i+=20){
      var part=cards.slice(i,i+20);
      var j=await post('/api/qup',{act:'classify',lessons:lessons.map(function(l){return l.name;}),questions:part.map(function(d){return d.querySelector('.q').value;})});
      j.items.forEach(function(n,k){if(lessons[n])part[k].querySelector('.l').value=lessons[n].id;});
      if(i+20<cards.length)await quSleep(4000);
    }
  }catch(e){quErr(e);}
  var left=Array.from(list.querySelectorAll('.qu-q')).filter(function(d){return !d.querySelector('.l').value;}).length;
  toast(left?left+' سؤال بلا درس':'رُبطت كل الأسئلة بدروسها');
}
function quShow(){
  var g=guest();
  $('quForm').hidden=g;$('quMineBtn').hidden=g;$('quOut').innerHTML='';
  $('quHint').textContent=g?'سجّل الدخول بتلجرام حتى ترفع الأسئلة':'اختر المعلومات، ثم صوّر الامتحان أو ارفع PDF وأرسله.';
  if(g){$('quAdminBtn').hidden=true;return;}
  post('/api/qup',{act:'who'}).then(function(j){$('quAdminBtn').hidden=!j.admin;}).catch(quErr);
  if(QU.init)return;QU.init=1;
  $('quStates').innerHTML=QU_W.split(',').map(function(w){return '<option value="'+w+'">';}).join('');
  quOpts($('quGrade'),[1,2,3,4,5,6].map(function(n){return {id:n,name:'السنة '+n};}),'السنة الدراسية');
  quOpts($('quSubj'),[],'المادة');
  sb('faculties?select=id,name_ar&order=sort_order.asc').then(function(r){quOpts($('quFac'),r.map(function(f){return {id:f.id,name:f.name_ar};}),'الكلية');}).catch(function(){QU.init=0;quErr();});
  quYears([]);
  $('quSubj').onchange=$('quState').onchange=quTaken;
  $('quYear').onchange=quLock;
  $('quFac').onchange=$('quGrade').onchange=function(){
    var f=$('quFac').value,g=$('quGrade').value;quOpts($('quSubj'),[],'المادة');quTaken();
    if(!f||!g)return;
    var d=['first','second','third','fourth','fifth','sixth'][g-1];
    sb('subjects?select=id,name&faculty_id=eq.'+f+'&department=eq.'+d+'&order=name.asc').then(function(r){quOpts($('quSubj'),r,'المادة');}).catch(quErr);
  };
  $('quFiles').onchange=quPick;
  $('quSend').onclick=quSend;
  $('quMineBtn').onclick=quMine;
  $('quAdminBtn').onclick=quAdmin;
}
/* بطاقة سؤال قابلة للتعديل؛ lessons يظهر للمسؤول فقط */
function quCard(box,x,lessons){
  var d=el(box,'div','qu-q');d.setAttribute('dir','auto');
  d.dataset.n=x.n||'';d.dataset.a=(x.answers||[]).join(',');
  d.innerHTML='<textarea class="q" rows="3" dir="auto" placeholder="السؤال"></textarea><textarea class="o" rows="5" dir="auto" placeholder="كل اختيار في سطر"></textarea>';
  d.querySelector('.q').value=x.q||'';d.querySelector('.o').value=(x.options||[]).join('\n');
  d.insertAdjacentHTML('beforeend','<input class="a" dir="ltr" placeholder="الإجابة مثل: A,C">');
  d.querySelector('.a').value=(x.answers||[]).map(function(i){return 'ABCDEFGHIJ'[i];}).join(',');
  if(lessons){
    d.insertAdjacentHTML('beforeend','<textarea class="e" rows="5" dir="auto" placeholder="الشرح والحل"></textarea><select class="l"></select>');
    d.querySelector('.e').value=x.explanation||'';
    quOpts(d.querySelector('.l'),lessons,'بدون درس');d.querySelector('.l').value=x.lesson_id||'';
  }
  btn(d,'','حذف السؤال',function(){d.remove();});
}
function quCollect(box){
  return Array.prototype.map.call(box.querySelectorAll('.qu-q'),function(d){
    var o={q:d.querySelector('.q').value,options:d.querySelector('.o').value.split('\n').map(function(s){return s.trim();}).filter(Boolean)};
    o.n=d.dataset.n;
    o.answers=(d.querySelector('.a').value.toUpperCase().match(/[A-J]/g)||[]).map(function(c){return c.charCodeAt(0)-65;});
    if(d.querySelector('.e')){
      var l=d.querySelector('.l');
      o.explanation=d.querySelector('.e').value;o.lesson_id=l.value;
      o.chapter=l.value?l.options[l.selectedIndex].text:'';
    }
    return o;
  });
}
function quStep(pct,text){
  $('quPct').textContent=Math.round(pct)+'%';$('quFill').style.width=Math.max(4,pct)+'%';$('quStep').textContent=text;
}
function quWait(on){
  QU.busy=on?1:0;$('quLoad').hidden=!on;quLock();
  $('quList').hidden=!!on;$('quSend').hidden=!!on||!QU.pages.length;
  if(on)$('quLoad').scrollIntoView({behavior:'smooth',block:'center'});
}
function quCanvas(w,h){
  var k=Math.min(1,1600/Math.max(w,h)),c=document.createElement('canvas');
  c.width=Math.round(w*k);c.height=Math.round(h*k);return c;
}
function quImage(file){
  return new Promise(function(res,rej){
    var i=new Image(),u=URL.createObjectURL(file);
    i.onload=function(){var c=quCanvas(i.width,i.height);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',0.8));};
    i.onerror=rej;i.src=u;
  });
}
async function quPages(files){
  var out=[];
  for(var f of files){
    if(f.type!=='application/pdf'){out.push(await quImage(f));continue;}
    var lib='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
    var p=await import(lib+'pdf.min.mjs');p.GlobalWorkerOptions.workerSrc=lib+'pdf.worker.min.mjs';
    var doc=await p.getDocument({data:await f.arrayBuffer()}).promise;
    for(var n=1;n<=doc.numPages&&out.length<15;n++){
      var page=await doc.getPage(n),v=page.getViewport({scale:2}),c=quCanvas(v.width,v.height);
      v=page.getViewport({scale:2*c.width/v.width});
      await page.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
      out.push(c.toDataURL('image/jpeg',0.8));
    }
  }
  return out.slice(0,15);
}
function quSleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
/* صفحة واحدة مع 3 محاولات (للمسؤول) */
async function quOne(image,label){
  var last;
  for(var t=0;t<3;t++){
    try{return await post('/api/qup',{act:'read',image:image});}
    catch(e){
      last=e;if(e.status===429||e.status===401||e.status===403||e.status===400)break;
      if(t<2){$('quStep').textContent='⏳ '+label+': ننتظر ونعيد المحاولة';await quSleep(t?30000:15000);}
    }
  }
  throw last;
}
/* المستخدم: تجهيز الصور فقط، دون أي استعمال للذكاء الاصطناعي */
function quThumbs(){
  $('quList').innerHTML='';
  var g=el($('quList'),'div','qu-pg');
  QU.pages.forEach(function(src,i){
    var im=document.createElement('img');im.src=src;im.alt='صفحة '+(i+1);
    im.onclick=function(){this.classList.toggle('big');};g.appendChild(im);
  });
  $('quProg').textContent=QU.pages.length?'الصفحات: '+QU.pages.length+' — تأكد أنها واضحة ثم أرسل':'';
  if(QU.pages.length)btn($('quList'),'','حذف الكل',function(){QU.pages=[];quThumbs();$('quSend').hidden=true;});
}
async function quPick(){
  if(QU.busy||!$('quFiles').files.length)return;
  var files=Array.from($('quFiles').files).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true});});
  quWait(true);$('quCount').textContent='';quStep(30,'📄 جارٍ تجهيز الصفحات…');
  try{
    QU.pages=QU.pages.concat(await quPages(files)).slice(0,30);
    quStep(100,'✅ جاهز');quThumbs();
  }catch(e){$('quProg').textContent='تعذر فتح الملف';}
  quWait(false);$('quFiles').value='';
}
/* تصغير الصفحة إن كانت كبيرة على قاعدة D1 */
function quSmall(src){
  if(src.length<1500000)return Promise.resolve(src);
  return new Promise(function(res){
    var i=new Image();
    i.onload=function(){var c=document.createElement('canvas');c.width=i.width*0.7;c.height=i.height*0.7;c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.6));};
    i.src=src;
  });
}
function quSend(){
  if(QU.busy)return;
  var s=$('quSubj');
  var meta={faculty_id:$('quFac').value,grade:$('quGrade').value,subject_id:s.value,subject:s.value?s.options[s.selectedIndex].text:'',state:$('quState').value,year:$('quYear').value};
  if(!meta.faculty_id||!meta.grade||!meta.subject_id||!meta.state.trim()||!meta.year){toast('أكمل الكلية والسنة والمادة والولاية وسنة الامتحان');return;}
  if(!QU.pages.length){toast('اختر الملف أولاً');return;}
  quUpload(meta);
}
async function quUpload(meta){
  quWait(true);quStep(5,'📤 جارٍ الإرسال…');$('quCount').textContent='لا تغلق الصفحة';
  try{
    var j=await post('/api/qup',{act:'submit',meta:meta});
    var pages=QU.pages.slice(0,30);
    for(var i=0;i<pages.length;i++){
      quStep(10+85*i/pages.length,'📤 رفع الصفحة '+(i+1)+' من '+pages.length);
      await post('/api/qup',{act:'page',id:j.id,n:i,image:await quSmall(pages[i])});
    }
    await post('/api/qup',{act:'finish',id:j.id});
    quStep(100,'✅ تم الإرسال');await new Promise(function(r){setTimeout(r,800);});
    $('quList').innerHTML='';QU.pages=[];
    $('quProg').textContent='🎉 شكراً! أُرسل ملفك للمراجعة';
  }catch(e){quErr(e);}
  quWait(false);
}
function quInfo(s){var m=s.meta;return esc(m.subject)+' — السنة '+esc(m.grade)+' — امتحان '+esc(m.year)+' — '+esc(m.state)+(s.questions.length?' — '+s.questions.length+' سؤال':'');}
function quMine(){
  post('/api/qup',{act:'mine'}).then(function(j){
    var st={pending:'⏳ قيد المراجعة',approved:'✅ مقبول',rejected:'❌ مرفوض'};
    $('quOut').innerHTML=j.items.map(function(s){return '<div class="qu-s">'+quInfo(s)+'<br><b>'+st[s.status]+'</b></div>';}).join('')||'<p class="mut">لا توجد ملفات</p>';
  }).catch(quErr);
}
function quAdmin(){
  post('/api/qup',{act:'pending'}).then(function(j){
    var o=$('quOut');o.innerHTML=j.items.length?'':'<p class="mut">لا يوجد شيء للمراجعة</p>';
    j.items.forEach(function(s){
      var w=el(o,'div','qu-s',quInfo(s)+'<br><span class="mut">رفعه: '+esc(s.name)+' ('+s.uid+') — '+new Date(s.created).toLocaleString('ar-DZ')+'</span><br>');
      btn(w,'','فتح',function(){quOpen(w,s);this.remove();});
    });
  }).catch(quErr);
}
function quOpen(w,s){
  sb('lessons?select=id,name&subject_id=eq.'+s.meta.subject_id+'&order=sort_order.asc').then(function(lessons){
    var images=[];
    var pg=el(w,'div','qu-pg','<span class="mut">جارٍ تحميل الملف المرفوع…</span>');
    post('/api/qup',{act:'pages',id:s.id}).then(async function(r){
      pg.innerHTML=r.pages.length?'':'<span class="mut">لا يوجد ملف محفوظ لهذا الإرسال</span>';
      for(var n of r.pages){
        var v=await post('/api/qup',{act:'view',id:s.id,n:n});
        images[n]=v.image;
        var im=document.createElement('img');im.src=v.image;im.alt='صفحة '+(n+1);
        im.onclick=function(){this.classList.toggle('big');};pg.appendChild(im);
      }
      if(r.pages.length){readBtn.disabled=false;readBtn.textContent=s.questions.length?'🔁 إعادة القراءة':'📖 اقرأ';}
    }).catch(quErr);
    var list=el(w,'div','');s.questions.forEach(function(x){quCard(list,x,lessons);});
    var bar=el(w,'div','chips');
    var failed=[],keys={};
    function save(){return post('/api/qup',{act:'save',id:s.id,questions:quCollect(list)}).catch(quErr);}
    async function read(todo){
      if(QU.busy)return;
      readBtn.disabled=retry.disabled=true;quWait(true);$('quCount').textContent='لا تغلق الصفحة';
      var why='';failed=[];
      for(var i=0;i<todo.length;i++){
        var n=todo[i],label='الصفحة '+(n+1);
        quStep(5+90*i/todo.length,'🔍 قراءة '+label+' ('+(i+1)+' من '+todo.length+')');
        try{
          var j=await quOne(images[n],label);
          Object.assign(keys,j.key);
          j.questions.forEach(function(x){quCard(list,x,lessons);});
          $('quCount').textContent='استخرجنا '+list.children.length+' سؤال';
        }catch(e){failed.push(n);why=(e&&e.msg)||'';if(e&&e.status===429){failed=todo.slice(i);break;}}
        if(i<todo.length-1)await quSleep(6000);
      }
      list.querySelectorAll('.qu-q').forEach(function(d){
        var a=d.querySelector('.a'),k=keys[d.dataset.n];
        if(k&&!a.value)a.value=k.split('').join(',');
      });
      quStep(95,'🔗 ربط الأسئلة بالدروس');
      await quLink(list,lessons);
      await save();
      quWait(false);readBtn.disabled=false;readBtn.textContent='🔁 إعادة القراءة';
      retry.hidden=!failed.length;retry.disabled=false;
      if(failed.length)toast('لم تُقرأ الصفحات: '+failed.map(function(n){return n+1;}).join('، ')+(why?' ('+why+')':''));
    }
    var readBtn=btn(bar,'solid','⏳ تحميل الصفحات…',function(){
      if(list.children.length&&!confirm('ستُحذف الأسئلة الحالية وتُقرأ من جديد. متابعة؟'))return;
      list.innerHTML='';keys={};
      read(Object.keys(images).map(Number));
    });
    readBtn.disabled=true;
    var retry=btn(bar,'','🔁 الصفحات الفاشلة',function(){read(failed.slice());});
    retry.hidden=true;
    btn(bar,'','💾 حفظ',function(){save().then(function(){toast('حُفظ');});});
    btn(bar,'','🔗 ربط بالدروس',function(){var b=this;b.disabled=true;quLink(list,lessons).then(function(){b.disabled=false;});});
    btn(bar,'','🤖 اقتراح الحل والشرح',async function(){
      var b=this;b.disabled=true;
      var cards=Array.from(list.querySelectorAll('.qu-q')).filter(function(d){return !d.querySelector('.a').value||!d.querySelector('.e').value;});
      var data=quCollect(list),all=Array.from(list.querySelectorAll('.qu-q'));
      try{
        for(var i=0;i<cards.length;i+=5){
          var part=cards.slice(i,i+5).filter(function(d){var q=data[all.indexOf(d)];return q.q.trim()&&q.options.length>=2;});
          if(!part.length)continue;
          var j=await post('/api/qup',{act:'solve',lessons:lessons.map(function(l){return l.name;}),questions:part.map(function(d){return data[all.indexOf(d)];})});
          j.items.forEach(function(r,k){
            var d=part[k];if(!d)return;
            if(!d.querySelector('.a').value)d.querySelector('.a').value=(r.answers||[]).map(function(n){return 'ABCDEFGHIJ'[n];}).join(',');
            d.querySelector('.e').value=r.explanation||'';
            if(lessons[r.lesson])d.querySelector('.l').value=lessons[r.lesson].id;
          });
          await new Promise(function(r){setTimeout(r,4000);});
        }
        await save();
        toast('راجع الإجابات قبل القبول');
      }catch(e){quErr(e);}
      b.disabled=false;
    });
    btn(bar,'solid','✅ قبول ونشر',function(){
      var b=this;b.disabled=true;
      post('/api/qup',{act:'approve',id:s.id,meta:s.meta,questions:quCollect(list)}).then(function(j){toast('نُشر '+j.count+' سؤال');w.remove();}).catch(function(e){b.disabled=false;quErr(e);});
    });
    btn(bar,'','❌ رفض',function(){
      if(!confirm('رفض هذا الملف؟'))return;
      post('/api/qup',{act:'reject',id:s.id}).then(function(){w.remove();}).catch(quErr);
    });
  }).catch(quErr);
}
`;