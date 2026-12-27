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
    <input id="quYear" type="number" placeholder="سنة الامتحان" min="2000" max="2099">
  </div>
  <input id="quFiles" type="file" accept="image/*,application/pdf" multiple>
  <div class="qu-load" id="quLoad" role="status" hidden>
    <div class="qu-doc"></div><div class="qu-n" id="quPct">0%</div>
    <div class="qu-bar"><i id="quFill"></i></div>
    <b id="quStep"></b><span class="mut" id="quCount"></span>
  </div>
  <p class="mut" id="quProg"></p>
  <div class="chips"><button id="quRetry" hidden>🔁 إعادة قراءة الصفحات الفاشلة</button></div>
  <div id="quList" dir="auto"></div>
  <div class="chips"><button id="quSend" class="solid" hidden>إرسال للمراجعة</button></div>
</div>
<div class="chips" style="margin-top:14px"><button id="quMineBtn">ملفاتي</button><button id="quAdminBtn" hidden>مراجعة المسؤول</button></div>
<div id="quOut"></div>
</div>`;

export const QU_JS = String.raw`
var QU={init:0,busy:0,pages:[],keys:{},failed:[]};
var QU_W='أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة';
function quLang(){
  var b=document.querySelector('[data-p=up]');if(!b)return;
  var n=tr({ar:'رفع أسئلة',fr:'Importer',en:'Upload'});
  b.innerHTML=ic(I.up)+'<span>'+n+'</span>';b.title=n;b.setAttribute('aria-label',n);
}
function quOpts(sel,arr,first){sel.innerHTML='<option value="">'+first+'</option>'+arr.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>';}).join('');}
function quErr(e){toast((e&&e.msg)||T.fail);}
function quShow(){
  var g=guest();
  $('quForm').hidden=g;$('quMineBtn').hidden=g;$('quOut').innerHTML='';
  $('quHint').textContent=g?'سجّل الدخول بتلجرام حتى ترفع الأسئلة':'صوّر الامتحان أو ارفع PDF، راجع النص، ثم أرسله.';
  if(g){$('quAdminBtn').hidden=true;return;}
  post('/api/qup',{act:'who'}).then(function(j){$('quAdminBtn').hidden=!j.admin;}).catch(quErr);
  if(QU.init)return;QU.init=1;
  $('quStates').innerHTML=QU_W.split(',').map(function(w){return '<option value="'+w+'">';}).join('');
  quOpts($('quGrade'),[1,2,3,4,5,6].map(function(n){return {id:n,name:'السنة '+n};}),'السنة الدراسية');
  quOpts($('quSubj'),[],'المادة');
  sb('faculties?select=id,name_ar&order=sort_order.asc').then(function(r){quOpts($('quFac'),r.map(function(f){return {id:f.id,name:f.name_ar};}),'الكلية');}).catch(function(){QU.init=0;quErr();});
  $('quFac').onchange=$('quGrade').onchange=function(){
    var f=$('quFac').value,g=$('quGrade').value;quOpts($('quSubj'),[],'المادة');
    if(!f||!g)return;
    var d=['first','second','third','fourth','fifth','sixth'][g-1];
    sb('subjects?select=id,name&faculty_id=eq.'+f+'&department=eq.'+d+'&order=name.asc').then(function(r){quOpts($('quSubj'),r,'المادة');}).catch(quErr);
  };
  $('quFiles').onchange=quRead;
  $('quRetry').onclick=quRetry;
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
  QU.busy=on?1:0;$('quLoad').hidden=!on;$('quFiles').disabled=!!on;
  $('quList').hidden=!!on;$('quSend').hidden=!!on||!$('quList').children.length;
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
/* صفحة واحدة مع 3 محاولات */
async function quOne(image,label){
  var last;
  for(var t=0;t<3;t++){
    try{return await post('/api/qup',{act:'read',image:image});}
    catch(e){
      last=e;if(e.status===429||e.status===401||e.status===400)break;
      if(t<2){$('quStep').textContent='⏳ '+label+': ننتظر ونعيد المحاولة';await quSleep(t?30000:15000);}
    }
  }
  throw last;
}
async function quReadPages(list){
  var why='';QU.failed=[];
  for(var i=0;i<list.length;i++){
    var p=list[i],label='الصفحة '+p.n;
    quStep(5+90*i/list.length,'🔍 قراءة '+label+' ('+(i+1)+' من '+list.length+')');
    try{
      var j=await quOne(p.image,label);
      Object.assign(QU.keys,j.key);
      j.questions.forEach(function(x){quCard($('quList'),x);});
      $('quCount').textContent='استخرجنا '+$('quList').children.length+' سؤال حتى الآن';
    }catch(e){QU.failed.push(p);why=(e&&e.msg)||'';if(e&&e.status===429){QU.failed=QU.failed.concat(list.slice(i+1));break;}}
    if(i<list.length-1)await quSleep(6000);
  }
  quStep(100,'✅ اكتملت القراءة');await quSleep(900);
  var found=0,cards=$('quList').querySelectorAll('.qu-q');
  cards.forEach(function(d){
    var a=d.querySelector('.a'),k=QU.keys[d.dataset.n];
    if(k&&!a.value)a.value=k.split('').join(',');
    if(a.value)found++;
  });
  $('quProg').textContent='الأسئلة: '+cards.length+' — لها إجابة: '+found+
    (QU.failed.length?' — صفحات لم تُقرأ: '+QU.failed.map(function(p){return p.n;}).join('، ')+(why?' ('+why+')':''):'');
  $('quRetry').hidden=!QU.failed.length;
}
async function quRead(){
  if(QU.busy||!$('quFiles').files.length)return;
  var files=Array.from($('quFiles').files).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true});});
  quWait(true);$('quRetry').hidden=true;$('quProg').textContent='';$('quCount').textContent='لا تغلق الصفحة';
  quStep(0,'📄 جارٍ تجهيز الصفحات…');
  if(!$('quList').children.length){QU.pages=[];QU.keys={};}
  try{
    var list=(await quPages(files)).map(function(image){QU.pages.push(image);return {image:image,n:QU.pages.length};});
    await quReadPages(list);
  }catch(e){$('quProg').textContent='تعذر فتح الملف';}
  quWait(false);$('quFiles').value='';
}
async function quRetry(){
  if(QU.busy||!QU.failed.length)return;
  quWait(true);$('quRetry').hidden=true;
  await quReadPages(QU.failed.slice());
  quWait(false);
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
  quUpload(meta,quCollect($('quList')));
}
async function quUpload(meta,questions){
  quWait(true);quStep(5,'📤 جارٍ الإرسال…');$('quCount').textContent='لا تغلق الصفحة';
  try{
    var j=await post('/api/qup',{act:'submit',meta:meta,questions:questions});
    var pages=QU.pages.slice(0,30);
    for(var i=0;i<pages.length;i++){
      quStep(10+85*i/pages.length,'📤 رفع الصفحة '+(i+1)+' من '+pages.length);
      await post('/api/qup',{act:'page',id:j.id,n:i,image:await quSmall(pages[i])});
    }
    await post('/api/qup',{act:'finish',id:j.id});
    quStep(100,'✅ تم الإرسال');await new Promise(function(r){setTimeout(r,800);});
    $('quList').innerHTML='';QU.pages=[];QU.keys={};QU.failed=[];$('quRetry').hidden=true;
    $('quProg').textContent='🎉 شكراً! أُرسل '+j.count+' سؤال للمراجعة';
  }catch(e){quErr(e);}
  quWait(false);
}
function quInfo(s){var m=s.meta;return esc(m.subject)+' — السنة '+esc(m.grade)+' — امتحان '+esc(m.year)+' — '+esc(m.state)+' — '+s.questions.length+' سؤال';}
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
    var pg=el(w,'div','qu-pg','<span class="mut">جارٍ تحميل الملف المرفوع…</span>');
    post('/api/qup',{act:'pages',id:s.id}).then(async function(r){
      pg.innerHTML=r.pages.length?'':'<span class="mut">لا يوجد ملف محفوظ لهذا الإرسال</span>';
      for(var n of r.pages){
        var v=await post('/api/qup',{act:'view',id:s.id,n:n});
        var im=document.createElement('img');im.src=v.image;im.alt='صفحة '+(n+1);
        im.onclick=function(){this.classList.toggle('big');};pg.appendChild(im);
      }
    }).catch(quErr);
    var list=el(w,'div','');s.questions.forEach(function(x){quCard(list,x,lessons);});
    var bar=el(w,'div','chips');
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