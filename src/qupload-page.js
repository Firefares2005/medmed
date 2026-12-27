// qupload-page.js — تبويبة رفع الأسئلة ومراجعتها
export const QU_CSS = String.raw`
.qu-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}
.qu-f select,.qu-f input,.qu-q select,.qu-q input,.qu-q textarea{width:100%;max-width:none;margin:0;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:8px 10px;font:inherit;font-size:16px}
.qu-q{border:1px solid var(--line);border-radius:16px;padding:10px;margin:10px 0;display:flex;flex-direction:column;gap:6px}
.qu-q textarea{resize:vertical}
.qu-s{border:1px solid var(--line);border-radius:16px;padding:12px;margin:10px 0}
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
  <p class="mut" id="quProg"></p>
  <div id="quList" dir="auto"></div>
  <div class="chips"><button id="quSend" class="solid" hidden>إرسال للمراجعة</button></div>
</div>
<div class="chips" style="margin-top:14px"><button id="quMineBtn">ملفاتي</button><button id="quAdminBtn" hidden>مراجعة المسؤول</button></div>
<div id="quOut"></div>
</div>`;

export const QU_JS = String.raw`
var QU={init:0,busy:0};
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
  $('quSend').onclick=quSend;
  $('quMineBtn').onclick=quMine;
  $('quAdminBtn').onclick=quAdmin;
}
/* بطاقة سؤال قابلة للتعديل؛ lessons يظهر للمسؤول فقط */
function quCard(box,x,lessons){
  var d=el(box,'div','qu-q');d.setAttribute('dir','auto');
  d.innerHTML='<textarea class="q" rows="3" dir="auto" placeholder="السؤال"></textarea><textarea class="o" rows="5" dir="auto" placeholder="كل اختيار في سطر"></textarea>';
  d.querySelector('.q').value=x.q||'';d.querySelector('.o').value=(x.options||[]).join('\n');
  if(lessons){
    d.insertAdjacentHTML('beforeend','<input class="a" dir="ltr" placeholder="الإجابة مثل: A,C"><textarea class="e" rows="5" dir="auto" placeholder="الشرح والحل"></textarea><select class="l"></select>');
    d.querySelector('.a').value=(x.answers||[]).map(function(i){return 'ABCDEFGHIJ'[i];}).join(',');
    d.querySelector('.e').value=x.explanation||'';
    quOpts(d.querySelector('.l'),lessons,'بدون درس');d.querySelector('.l').value=x.lesson_id||'';
  }
  btn(d,'','حذف السؤال',function(){d.remove();});
}
function quCollect(box){
  return Array.prototype.map.call(box.querySelectorAll('.qu-q'),function(d){
    var o={q:d.querySelector('.q').value,options:d.querySelector('.o').value.split('\n').map(function(s){return s.trim();}).filter(Boolean)};
    if(d.querySelector('.a')){
      var l=d.querySelector('.l');
      o.answers=(d.querySelector('.a').value.toUpperCase().match(/[A-J]/g)||[]).map(function(c){return c.charCodeAt(0)-65;});
      o.explanation=d.querySelector('.e').value;o.lesson_id=l.value;
      o.chapter=l.value?l.options[l.selectedIndex].text:'';
    }
    return o;
  });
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
async function quRead(){
  if(QU.busy)return;QU.busy=1;
  var files=Array.from($('quFiles').files).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true});});
  var bad=[];
  try{
    $('quProg').textContent='جارٍ تجهيز الصفحات…';
    var pages=await quPages(files);
    for(var i=0;i<pages.length;i++){
      $('quProg').textContent='قراءة الصفحة '+(i+1)+' من '+pages.length;
      try{(await post('/api/qup',{act:'read',image:pages[i]})).questions.forEach(function(x){quCard($('quList'),x);});}
      catch(e){bad.push(i+1);if(e.status===429){quErr(e);break;}}
      if(i<pages.length-1)await new Promise(function(r){setTimeout(r,4000);});
    }
    $('quProg').textContent=bad.length?'تعذرت قراءة الصفحات: '+bad.join('، '):'انتهت القراءة، راجع الأسئلة';
  }catch(e){$('quProg').textContent='تعذر فتح الملف';}
  QU.busy=0;$('quFiles').value='';
  $('quSend').hidden=!$('quList').children.length;
}
function quSend(){
  var s=$('quSubj');
  var meta={faculty_id:$('quFac').value,grade:$('quGrade').value,subject_id:s.value,subject:s.value?s.options[s.selectedIndex].text:'',state:$('quState').value,year:$('quYear').value};
  if(!meta.faculty_id||!meta.grade||!meta.subject_id||!meta.state.trim()||!meta.year){toast('أكمل الكلية والسنة والمادة والولاية وسنة الامتحان');return;}
  $('quSend').disabled=true;
  post('/api/qup',{act:'submit',meta:meta,questions:quCollect($('quList'))}).then(function(j){
    toast('شكراً! أُرسل '+j.count+' سؤال للمراجعة');$('quList').innerHTML='';$('quSend').hidden=true;$('quProg').textContent='';
  }).catch(quErr).then(function(){$('quSend').disabled=false;});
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
    var list=el(w,'div','');s.questions.forEach(function(x){quCard(list,x,lessons);});
    var bar=el(w,'div','chips');
    btn(bar,'','🤖 اقتراح الحل والشرح',async function(){
      var b=this;b.disabled=true;
      var cards=Array.from(list.querySelectorAll('.qu-q')).filter(function(d){return !d.querySelector('.a').value;});
      var data=quCollect(list),all=Array.from(list.querySelectorAll('.qu-q'));
      try{
        for(var i=0;i<cards.length;i+=5){
          var part=cards.slice(i,i+5).filter(function(d){var q=data[all.indexOf(d)];return q.q.trim()&&q.options.length>=2;});
          if(!part.length)continue;
          var j=await post('/api/qup',{act:'solve',lessons:lessons.map(function(l){return l.name;}),questions:part.map(function(d){return data[all.indexOf(d)];})});
          j.items.forEach(function(r,k){
            var d=part[k];if(!d)return;
            d.querySelector('.a').value=(r.answers||[]).map(function(n){return 'ABCDEFGHIJ'[n];}).join(',');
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