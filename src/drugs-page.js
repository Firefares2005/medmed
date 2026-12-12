/* drugs-page.js : إضافة «دليل الأدوية» الخاصة بالمنصة
 * يصدّر ثلاث سلاسل نصية بنفس نمط ecg-page.js:
 *   DRUGS_CSS  ← أنماط الإضافة
 *   DRUGS_HTML ← محتوى الـ pane
 *   DRUGS_JS   ← المنطق (البحث، الفلاتر، التداخلات، المفضلة، الدرج والملاحظات)
 * ملاحظة: لا تستعمل علامة الاقتباس المائلة ولا ${ داخل السلاسل أدناه
 * لأنها مدمجة داخل String.raw في ملف الموقع.
 */

export const DRUGS_CSS = String.raw`
#p-drugs{--d-s1:#16a34a;--d-s2:#d97706;--d-s3:#ea580c;--d-s4:#dc2626;--d-acc:#0e9f8e;--d-soft:color-mix(in srgb,#0e9f8e 13%,transparent)}
#p-drugs .drg-wrap{max-width:960px;margin:0 auto;padding:16px 16px 48px}
#p-drugs .ltr{direction:ltr;unicode-bidi:plaintext;text-align:left}

/* رأس الدليل */
#p-drugs .drg-hero{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:6px 0 16px;border-bottom:1px solid var(--line)}
#p-drugs .drg-hero h1{font-size:clamp(1.35rem,3.6vw,1.9rem);margin:0;letter-spacing:-.02em}
#p-drugs .drg-count{color:var(--mut);font-size:13px;margin-top:4px}
#p-drugs .drg-count b{color:var(--ink);font-variant-numeric:tabular-nums}

/* تبويبات داخلية */
#p-drugs .drg-nav{display:flex;gap:6px;padding:12px 0;position:sticky;top:0;background:var(--bg);z-index:8;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
#p-drugs .drg-nav::-webkit-scrollbar{display:none}
#p-drugs .drg-tab{display:inline-flex;align-items:center;gap:7px;padding:7px 16px;border-radius:999px;font-weight:600;font-size:13px;border:1px solid var(--line);background:var(--card);color:var(--mut);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
#p-drugs .drg-tab[aria-selected=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#p-drugs .drg-tab sup{font-size:11px;padding:0 6px;border-radius:999px;background:var(--soft);color:var(--ink);font-weight:700}
#p-drugs .drg-tab[aria-selected=true] sup{background:var(--bg);color:var(--ink)}
#p-drugs .drg-panel{padding-top:16px;animation:up .35s var(--ease) backwards}

/* البحث والفلاتر */
#p-drugs .drg-sbox{position:relative;display:flex;align-items:center}
#p-drugs .drg-sbox>svg{position:absolute;inset-inline-start:14px;width:18px;height:18px;color:var(--mut);pointer-events:none}
#p-drugs .drg-sbox input{width:100%;max-width:none;height:44px;margin:0;padding:0 42px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:14.5px}
#p-drugs .drg-sbox input:focus{border-color:var(--ink);box-shadow:0 0 0 3px var(--soft)}
#p-drugs .drg-clr{position:absolute;inset-inline-end:8px;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:var(--soft);display:grid;place-items:center}
#p-drugs .drg-clr svg{width:13px;height:13px}
#p-drugs .drg-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0 4px}
#p-drugs select{padding:7px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-size:13px;max-width:100%}
#p-drugs .drg-az{display:flex;gap:4px;overflow-x:auto;padding:8px 0;scrollbar-width:none;direction:ltr}
#p-drugs .drg-az::-webkit-scrollbar{display:none}
#p-drugs .drg-az button{min-width:32px;height:32px;padding:0 8px;border-radius:8px;font-weight:600;font-size:12px;border:1px solid var(--line);background:var(--card);color:var(--mut);flex:none}
#p-drugs .drg-az button:hover{border-color:var(--ink);color:var(--ink)}
#p-drugs .drg-az button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#p-drugs .drg-meta{color:var(--mut);font-size:12.5px;margin:8px 2px 10px;min-height:1.3em}

/* قائمة الأدوية */
#p-drugs .drg-list{display:flex;flex-direction:column;gap:8px}
#p-drugs .drg-row{display:flex;align-items:center;gap:12px;width:100%;text-align:start;padding:13px 16px;border-radius:12px;border:1px solid var(--line);background:var(--card);transition:transform .2s var(--spring),border-color .2s,box-shadow .2s;animation:rise .35s var(--ease) backwards;animation-delay:calc(var(--i,0)*25ms)}
#p-drugs .drg-row:hover{border-color:var(--mut);transform:translateY(-2px);box-shadow:0 10px 22px -16px rgba(0,0,0,.35)}
#p-drugs .drg-row .g{flex:1;min-width:0}
#p-drugs .drg-row b{display:block;font-size:15px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#p-drugs .drg-row small{display:block;color:var(--mut);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#p-drugs .drg-tag{font-size:11.5px;padding:3px 10px;border:1px solid var(--line);border-radius:999px;background:var(--soft);color:var(--ink);white-space:nowrap;flex:none}
#p-drugs .drg-chev{width:16px;height:16px;color:var(--mut);flex:none}
html[dir=rtl] #p-drugs .drg-chev{transform:scaleX(-1)}
#p-drugs .drg-more{display:block;margin:18px auto 0;padding:8px 22px;font-weight:600}
#p-drugs .drg-empty{text-align:center;color:var(--mut);padding:40px 16px;font-size:13.5px}
#p-drugs .drg-err{color:var(--no);font-size:13px}

/* التداخلات */
#p-drugs .drg-sug{position:absolute;inset-inline:0;top:calc(100% + 6px);background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 32px -12px rgba(0,0,0,.35);z-index:12;max-height:280px;overflow:auto;animation:up .2s var(--ease) backwards}
#p-drugs .drg-sug button{display:block;width:100%;text-align:start;padding:10px 14px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:transparent}
#p-drugs .drg-sug button:last-child{border-bottom:0}
#p-drugs .drg-sug button:hover{background:var(--soft)}
#p-drugs .drg-sug small{display:block;color:var(--mut);font-size:12px}
#p-drugs .drg-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
#p-drugs .drg-chip{display:inline-flex;align-items:center;gap:8px;padding:5px 10px 5px 12px;background:var(--d-soft);color:var(--d-acc);border:1px solid color-mix(in srgb,var(--d-acc) 35%,transparent);border-radius:999px;font-weight:600;font-size:13px}
#p-drugs .drg-chip button{width:20px;height:20px;padding:0;border:0;border-radius:50%;background:color-mix(in srgb,var(--d-acc) 18%,transparent);color:inherit;display:grid;place-items:center;font-size:14px;line-height:1}
#p-drugs .drg-ix{background:var(--card);border:1px solid var(--line);border-inline-start:5px solid var(--c);border-radius:12px;padding:14px 16px;margin-top:10px;animation:rise .35s var(--ease) backwards;animation-delay:calc(var(--i,0)*50ms)}
#p-drugs .drg-ix h4{margin:0;display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:14.5px}
#p-drugs .drg-sev{font-size:11.5px;padding:2px 9px;border-radius:999px;color:#fff;background:var(--c);font-weight:600}
#p-drugs .drg-ix p{margin:6px 0 0;color:var(--mut);font-size:13.5px}
#p-drugs .drg-ok{background:var(--d-soft);color:var(--d-acc);border:1px solid color-mix(in srgb,var(--d-acc) 30%,transparent);padding:14px 16px;border-radius:12px;margin-top:12px;font-weight:600}
#p-drugs .drg-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin-top:18px}
#p-drugs .drg-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-inline-end:6px;background:var(--c)}

/* الدرج الجانبي للتفاصيل */
#drgOv{position:fixed;inset:0;background:rgba(0,0,0,.48);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:45;opacity:0;pointer-events:none;transition:opacity .25s}
#drgOv.on{opacity:1;pointer-events:auto}
#drgDr{position:fixed;z-index:46;background:var(--bg);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;transition:transform .35s var(--ease);inset-block:0;inset-inline-start:0;width:min(540px,100%);transform:translateX(-100%);padding:22px 22px 44px;border-inline-end:1px solid var(--line);box-shadow:0 24px 60px -20px rgba(0,0,0,.5)}
html[dir=rtl] #drgDr{transform:translateX(100%)}
#drgDr.on{transform:none!important}
#drgDr .drg-x{position:sticky;top:0;float:inline-end;width:34px;height:34px;padding:0;border-radius:50%;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center;z-index:2}
#drgDr h2{margin:8px 0 2px;font-size:1.45rem;line-height:1.25}
#drgDr .drg-acts{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
#drgDr .drg-acts button{padding:7px 14px;font-size:12.5px;font-weight:600;border-radius:999px}
#drgDr .drg-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}
#drgDr .drg-grid div{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 12px}
#drgDr .drg-grid span{display:block;color:var(--mut);font-size:11.5px}
#drgDr .drg-grid b{font-size:13px}
#drgDr .drg-block{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px;white-space:pre-wrap;font-size:13.5px}
#drgDr .drg-block span{display:block;font-weight:700;margin-bottom:4px;font-size:13px}
#drgDr h3{font-size:14.5px;margin:22px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line)}
#drgDr .drg-note{border-bottom:1px solid var(--line);padding:10px 2px}
#drgDr .drg-note small{color:var(--mut);font-size:11.5px}
#drgDr input,#drgDr textarea{width:100%;max-width:none;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);margin:0 0 8px;resize:vertical;font-size:13.5px}
#p-drugs .drg-foot{margin-top:30px;font-size:12px;color:var(--mut);text-align:center}

@media(max-width:700px){
  #p-drugs .drg-wrap{padding:12px 12px 36px}
  #drgDr{inset:auto 0 0 0;width:100%;max-height:90vh;transform:translateY(100%)!important;border-inline-end:0;border-top:1px solid var(--line);border-radius:22px 22px 0 0;padding:18px 16px 36px}
  #drgDr .drg-grid{grid-template-columns:1fr}
}
`;

export const DRUGS_HTML = String.raw`
<div class="drg-wrap">
  <div class="drg-hero">
    <div>
      <h1 id="drgH"></h1>
      <div class="drg-count" id="drgSub"></div>
    </div>
  </div>

  <nav class="drg-nav" id="drgNav" role="tablist">
    <button class="drg-tab" role="tab" aria-selected="true" data-dt="m" id="drgTabM"></button>
    <button class="drg-tab" role="tab" aria-selected="false" data-dt="i" id="drgTabI"></button>
    <button class="drg-tab" role="tab" aria-selected="false" data-dt="f" id="drgTabF"></button>
  </nav>

  <section class="drg-panel" id="drgPm">
    <div class="drg-sbox">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="drgQ" class="ltr" type="search" autocomplete="off" dir="auto">
      <button class="drg-clr" id="drgQClr" type="button" hidden></button>
    </div>
    <div class="drg-filters"><select id="drgCat"></select></div>
    <div class="drg-az" id="drgAz"></div>
    <div class="drg-meta" id="drgMeta"></div>
    <div class="drg-list" id="drgList"></div>
    <button class="drg-more" id="drgMore" hidden></button>
  </section>

  <section class="drg-panel" id="drgPi" hidden>
    <div class="drg-sbox">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="drgBq" class="ltr" type="search" autocomplete="off" dir="auto">
      <div class="drg-sug" id="drgSug" hidden></div>
    </div>
    <div class="drg-chips" id="drgChips"></div>
    <button class="solid" id="drgCheck" disabled></button>
    <div id="drgIxres"></div>
    <div class="drg-leg" id="drgLeg"></div>
  </section>

  <section class="drg-panel" id="drgPf" hidden>
    <div class="drg-list" id="drgFavs"></div>
  </section>

  <p class="drg-foot" id="drgFoot"></p>
</div>
<div id="drgOv"></div>
<aside id="drgDr" aria-hidden="true"></aside>
`;

export const DRUGS_JS = String.raw`
/* ========== دليل الأدوية (إضافة خاصة بالمنصة) ========== */
var DRG_URL='https://ovgwhbetrrkmizfcjstg.supabase.co';
var DRG_KEY='sb_publishable_zNeKu8jZBPnISxaBoi06dA_pkAMzmcg';
var drgInited=false,drgSeq=0,drgTotal=0,drgS={q:'',letter:'',cat:'',off:0},DRG_PAGE=30;
var drgBasket=[],drgFavs=[];
try{drgFavs=JSON.parse(localStorage.getItem('mx-favs')||'[]')||[];}catch(e){drgFavs=[];}

function drgT(a,f,e){return tr({ar:a,fr:f,en:e});}
function drgClean(s){return String(s).replace(/[,()%*\\"'.:]/g,' ').trim();}
function drgDb(path,opt,withCount){
  opt=opt||{};
  var h={apikey:DRG_KEY,Authorization:'Bearer '+DRG_KEY};
  if(opt.headers)for(var k in opt.headers)h[k]=opt.headers[k];
  return fetch(DRG_URL+'/rest/v1/'+path,{method:opt.method||'GET',headers:h,body:opt.body}).then(function(r){
    if(!r.ok)return r.text().then(function(t){throw new Error(t||String(r.status));});
    return r.status===204?null:r.json();
  }).then(function(data){
    if(!withCount)return data;
    return {data:data,total:+(opt._rangeTotal||0)};
  });
}
function drgDbCount(path){
  var h={apikey:DRG_KEY,Authorization:'Bearer '+DRG_KEY,Prefer:'count=exact'};
  return fetch(DRG_URL+'/rest/v1/'+path,{headers:h}).then(function(r){
    if(!r.ok)return r.text().then(function(t){throw new Error(t||String(r.status));});
    var cr=r.headers.get('content-range')||'';
    var tot=+(cr.split('/')[1]||0);
    return r.json().then(function(data){return {data:data,total:tot};});
  });
}

function drgSevMap(){
  return {
    'légère':[drgT('خفيف','Légère','Mild'),'var(--d-s1)'],
    'modérée':[drgT('متوسط','Modérée','Moderate'),'var(--d-s2)'],
    'sévère':[drgT('شديد','Sévère','Severe'),'var(--d-s3)'],
    'contre-indiquée':[drgT('ممنوع الجمع','Contre-indiquée','Contraindicated'),'var(--d-s4)']
  };
}

function drgLang(){
  var h=$('drgH');if(!h)return;
  h.textContent=drgT('دليل الأدوية','Guide des médicaments','Drugs guide');
  drgUpdateSub();
  $('drgTabM').textContent=drgT('الأدوية','Médicaments','Medicines');
  $('drgTabI').innerHTML=esc(drgT('التداخلات','Interactions','Interactions'))+'<sup id="drgBc" hidden>0</sup>';
  $('drgTabF').innerHTML=esc(drgT('المفضلة','Favoris','Favorites'))+'<sup id="drgFc" hidden>0</sup>';
  $('drgQ').placeholder=drgT('ابحث باسم الدواء أو المادة الفعالة…','Nom du médicament ou DCI…','Search brand or active ingredient…');
  $('drgQClr').innerHTML=ic(I.x);
  $('drgBq').placeholder=drgT('أضف دواءً لفحص التداخلات (حتى 6)…','Ajouter un médicament (max 6)…','Add a drug to check (up to 6)…');
  $('drgCheck').textContent=drgT('افحص التداخلات','Vérifier les interactions','Check interactions');
  $('drgMore').textContent=drgT('عرض المزيد','Afficher plus','Load more');
  $('drgFoot').textContent=drgT('المعلومات للاستئناس فقط ولا تغني عن استشارة الطبيب أو الصيدلي.','Informations à titre indicatif uniquement.','For informational purposes only; consult a doctor or pharmacist.');
  var c0=$('drgCat').querySelector('option[value=""]');
  if(c0)c0.textContent=drgT('كل التصنيفات','Toutes les catégories','All categories');
  var az0=$('drgAz').querySelector('button[data-l=""]');
  if(az0)az0.textContent=drgT('الكل','Tous','All');
  $('drgLeg').innerHTML=
    '<span style="--c:var(--d-s1)"><i></i>'+esc(drgT('خفيف','Légère','Mild'))+'</span>'+
    '<span style="--c:var(--d-s2)"><i></i>'+esc(drgT('متوسط','Modérée','Moderate'))+'</span>'+
    '<span style="--c:var(--d-s3)"><i></i>'+esc(drgT('شديد','Sévère','Severe'))+'</span>'+
    '<span style="--c:var(--d-s4)"><i></i>'+esc(drgT('ممنوع الجمع','Contre-indiquée','Contraindicated'))+'</span>';
  drgBadge();
}

function drgUpdateSub(){
  var el=$('drgSub');if(!el)return;
  var n=drgTotal?drgTotal.toLocaleString('en'):'…';
  el.innerHTML='<b>'+esc(n)+'</b> '+esc(drgT('دواء مسجّل · تفاصيل، بدائل، وتداخلات دوائية','médicaments · détails, génériques et interactions','registered drugs · details, generics & interactions'));
}

function drgBadge(){
  var f=$('drgFc'),b=$('drgBc');
  if(f){f.hidden=!drgFavs.length;f.textContent=drgFavs.length;}
  if(b){b.hidden=!drgBasket.length;b.textContent=drgBasket.length;}
}

function drgGo(k){
  all('#drgNav .drg-tab',function(x){x.setAttribute('aria-selected',String(x.dataset.dt===k));});
  ['m','i','f'].forEach(function(p){$('drgP'+p).hidden=(p!==k);});
  if(k==='f')drgRenderFavs();
}

function drgRowHTML(m,i){
  return '<button class="drg-row" style="--i:'+Math.min(i||0,12)+'" data-did="'+m.id+'">'+
    '<div class="g ltr"><b>'+esc(m.marque||m.dci)+'</b>'+
    '<small>'+esc(m.dci||'')+(m.dosage?' · '+esc(m.dosage):'')+(m.laboratoire?' · '+esc(m.laboratoire):'')+'</small></div>'+
    (m.forme?'<span class="drg-tag ltr">'+esc(m.forme)+'</span>':'')+
    '<svg class="drg-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>';
}

function drgUrl(limit,off){
  var sel='id,dci,marque,forme,dosage,laboratoire',p=[];
  if(drgS.cat){sel+=',medicament_categories!inner(category_id)';p.push('medicament_categories.category_id=eq.'+drgS.cat);}
  if(drgS.q.length>=2){var s=encodeURIComponent('%'+drgClean(drgS.q)+'%');p.push('or=(marque.ilike.'+s+',dci.ilike.'+s+')');}
  if(drgS.letter)p.push('marque=ilike.'+drgS.letter+'*');
  return 'medicaments?select='+sel+(p.length?'&'+p.join('&'):'')+'&order=marque.asc&limit='+limit+'&offset='+off;
}

function drgLoad(reset){
  var id=++drgSeq,list=$('drgList'),more=$('drgMore');
  if(reset){drgS.off=0;list.innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div>';more.hidden=true;}
  drgDbCount(drgUrl(DRG_PAGE,drgS.off)).then(function(res){
    if(id!==drgSeq)return;
    var data=res.data||[],total=res.total||0;
    if(reset)list.innerHTML='';
    if(!data.length&&reset)list.innerHTML='<div class="drg-empty">'+esc(drgT('لا توجد نتائج. جرّب اسمًا آخر أو أزل الفلاتر.','Aucun résultat trouvé.','No results found.'))+'</div>';
    list.insertAdjacentHTML('beforeend',data.map(function(m,i){return drgRowHTML(m,i);}).join(''));
    drgS.off+=data.length;
    $('drgMeta').textContent=total?(total.toLocaleString('en')+' '+drgT('نتيجة','résultats','results')):'';
    more.hidden=drgS.off>=total;
  }).catch(function(e){
    if(id===drgSeq)list.innerHTML='<div class="drg-empty drg-err">'+esc(drgT('تعذّر التحميل:','Erreur de chargement :','Load failed:'))+'<br><span class="ltr" style="display:block;margin-top:6px">'+esc(e.message||e)+'</span></div>';
  });
}

function drgRenderFavs(){
  $('drgFavs').innerHTML=drgFavs.length
    ?drgFavs.map(function(m,i){return drgRowHTML(m,i);}).join('')
    :'<div class="drg-empty">'+esc(drgT('لا توجد أدوية مفضلة بعد. افتح أي دواء واضغط «أضف للمفضلة».','Aucun favori pour le moment.','No favorite medicines yet.'))+'</div>';
}

function drgCloseDrawer(){
  var dr=$('drgDr'),ov=$('drgOv');
  if(!dr||!ov)return;
  dr.classList.remove('on');ov.classList.remove('on');
  dr.setAttribute('aria-hidden','true');
}

function drgLoadNotes(id){
  drgDb('medicament_notes?select=*&medicament_id=eq.'+id+'&order=created_at.desc&limit=30').then(function(d){
    var box=$('drgNotes');if(!box)return;
    box.innerHTML=(d&&d.length)?d.map(function(n){
      return '<div class="drg-note"><small>'+esc(n.author_name||'?')+' · '+esc(n.author_role||'')+' · '+new Date(n.created_at).toLocaleDateString(lang==='ar'?'ar-DZ':lang)+'</small><div>'+esc(n.content)+'</div></div>';
    }).join(''):'<div class="drg-empty" style="padding:18px">'+esc(drgT('لا توجد ملاحظات بعد.','Aucune note pour le moment.','No notes yet.'))+'</div>';
  }).catch(function(){
    var box=$('drgNotes');if(box)box.innerHTML='<div class="drg-empty" style="padding:18px">'+esc(drgT('تعذّر تحميل الملاحظات.','Impossible de charger les notes.','Could not load notes.'))+'</div>';
  });
}

function drgPostNote(id){
  var c=$('drgNc').value.trim(),n=$('drgNn').value.trim(),ne=$('drgNe');
  ne.textContent='';
  if(c.length<3){ne.textContent=drgT('الملاحظة قصيرة جدًا.','Note trop courte.','Note is too short.');return;}
  $('drgNs').disabled=true;
  var row={medicament_id:id,content:c};if(n)row.author_name=n;
  drgDb('medicament_notes',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)}).then(function(){
    $('drgNc').value='';drgLoadNotes(id);
  }).catch(function(){
    ne.textContent=drgT('تعذّر النشر، حاول لاحقًا.','Erreur lors de la publication.','Failed to post note.');
  }).finally(function(){if($('drgNs'))$('drgNs').disabled=false;});
}

function drgOpenDrawer(id){
  var dr=$('drgDr'),ov=$('drgOv');
  var xBtn='<button class="drg-x" type="button" aria-label="close">'+ic(I.x)+'</button>';
  dr.innerHTML=xBtn+'<div class="sk" style="margin-top:46px"></div><div class="sk" style="margin-top:10px"></div>';
  dr.querySelector('.drg-x').onclick=drgCloseDrawer;
  dr.classList.add('on');ov.classList.add('on');dr.setAttribute('aria-hidden','false');
  drgDb('medicaments?select=*,medicament_categories(categories(name))&id=eq.'+id+'&limit=1').then(function(rows){
    var m=rows&&rows[0];
    if(!m){dr.innerHTML=xBtn+'<p class="drg-err">'+esc(drgT('تعذّر تحميل التفاصيل.','Erreur de chargement.','Could not load details.'))+'</p>';dr.querySelector('.drg-x').onclick=drgCloseDrawer;return;}
    var cats=(m.medicament_categories||[]).map(function(c){return c.categories&&c.categories.name;}).filter(Boolean);
    if(m.classe_therapeutique)cats.unshift(m.classe_therapeutique);
    var FIELDS=[['dci',drgT('المادة الفعالة','DCI','Active ingredient')],['forme',drgT('الشكل','Forme','Form')],['dosage',drgT('الجرعة','Dosage','Dosage')],['conditionnement',drgT('التعبئة','Conditionnement','Packaging')],['laboratoire',drgT('المخبر','Laboratoire','Lab')],['pays',drgT('البلد','Pays','Country')],['liste',drgT('القائمة','Liste','List')],['type',drgT('النوع','Type','Type')],['origine',drgT('الأصل','Origine','Origin')],['numero_enregistrement',drgT('رقم التسجيل','N° enregistrement','Reg. No.')],['date_enregistrement_initial',drgT('تاريخ التسجيل','Date d’enregistrement','Reg. date')],['duree_validite',drgT('مدة الصلاحية','Durée de validité','Validity')]];
    var BLOCKS=[['contre_indications',drgT('موانع الاستعمال','Contre-indications','Contraindications')],['grossesse_allaitement',drgT('الحمل والرضاعة','Grossesse et allaitement','Pregnancy & lactation')],['observation',drgT('ملاحظات','Observations','Observations')],['user_notes',drgT('ملاحظات إضافية','Notes supplémentaires','Additional notes')]];
    function isFav(){return drgFavs.some(function(f){return f.id===m.id;});}
    dr.innerHTML=xBtn+
      '<h2 class="ltr">'+esc(m.marque||m.dci)+'</h2>'+
      '<div class="ltr mut">'+esc(m.dci||'')+'</div>'+
      (cats.length?'<div class="drg-chips">'+cats.map(function(c){return '<span class="drg-tag">'+esc(c)+'</span>';}).join('')+'</div>':'')+
      '<div class="drg-acts"><button class="solid" id="drgFv"></button><button id="drgAb">'+esc(drgT('فحص التداخل','Interactions','Check interactions'))+'</button><button id="drgPr">'+esc(drgT('طباعة','Imprimer','Print'))+'</button></div>'+
      '<div class="drg-grid">'+FIELDS.filter(function(f){return m[f[0]];}).map(function(f){return '<div><span>'+esc(f[1])+'</span><b class="ltr">'+esc(m[f[0]])+'</b></div>';}).join('')+'</div>'+
      BLOCKS.filter(function(b){return m[b[0]];}).map(function(b){return '<div class="drg-block"><span>'+esc(b[1])+'</span>'+esc(m[b[0]])+'</div>';}).join('')+
      '<h3>'+esc(drgT('نفس المادة الفعالة','Même principe actif','Same active ingredient'))+'</h3><div class="drg-list" id="drgSim"><div class="sk"></div></div>'+
      '<h3>'+esc(drgT('ملاحظات الصيادلة','Notes des pharmaciens','Pharmacist notes'))+'</h3><div id="drgNotes"></div>'+
      '<input id="drgNn" maxlength="40" placeholder="'+esc(drgT('الاسم (اختياري)','Nom (optionnel)','Name (optional)'))+'">'+
      '<textarea id="drgNc" rows="3" maxlength="1000" placeholder="'+esc(drgT('أضف ملاحظة مفيدة…','Ajouter une note utile…','Add a helpful note…'))+'"></textarea>'+
      '<button class="solid" id="drgNs">'+esc(drgT('نشر الملاحظة','Publier','Post note'))+'</button> <span class="drg-err" id="drgNe"></span>';
    dr.querySelector('.drg-x').onclick=drgCloseDrawer;
    var fv=$('drgFv');
    function setFv(){fv.textContent=isFav()?drgT('★ في المفضلة','★ Favori','★ Favorited'):drgT('☆ أضف للمفضلة','☆ Ajouter aux favoris','☆ Add to favorites');}
    setFv();
    fv.onclick=function(){
      drgFavs=isFav()?drgFavs.filter(function(f){return f.id!==m.id;}):drgFavs.concat([{id:m.id,marque:m.marque,dci:m.dci,forme:m.forme,dosage:m.dosage,laboratoire:m.laboratoire}]);
      try{localStorage.setItem('mx-favs',JSON.stringify(drgFavs));}catch(e){}
      setFv();drgBadge();
    };
    $('drgAb').onclick=function(){drgAddBasket(m);drgCloseDrawer();drgGo('i');};
    $('drgPr').onclick=function(){
      var w=window.open('','_blank');if(!w)return;
      w.document.write('<!doctype html><html dir="'+esc(document.documentElement.dir||'rtl')+'"><head><meta charset="utf-8"><title>'+esc(m.marque||m.dci)+' — sinusale</title><style>body{font-family:Inter,"IBM Plex Sans Arabic",sans-serif;max-width:760px;margin:24px auto;padding:0 18px;line-height:1.65;color:#111}h1{margin-bottom:4px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}.grid div{border:1px solid #ddd;border-radius:8px;padding:8px 10px}.grid span{display:block;font-size:12px;color:#666}.blk{border:1px solid #ddd;border-radius:8px;padding:10px 12px;margin-bottom:8px;white-space:pre-wrap}</style></head><body><h1>'+esc(m.marque||m.dci)+'</h1><div>'+esc(m.dci||'')+'</div><div class="grid">'+FIELDS.filter(function(f){return m[f[0]];}).map(function(f){return '<div><span>'+esc(f[1])+'</span><b>'+esc(m[f[0]])+'</b></div>';}).join('')+'</div>'+BLOCKS.filter(function(b){return m[b[0]];}).map(function(b){return '<div class="blk"><b>'+esc(b[1])+'</b><br>'+esc(m[b[0]])+'</div>';}).join('')+'</body></html>');
      w.document.close();w.print();
    };
    $('drgNs').onclick=function(){drgPostNote(m.id);};
    drgLoadNotes(m.id);
    if(m.dci){
      drgDb('medicaments?select=id,dci,marque,forme,dosage,laboratoire&dci=eq.'+encodeURIComponent(m.dci)+'&id=neq.'+id+'&order=marque.asc&limit=12').then(function(s){
        var box=$('drgSim');if(!box)return;
        box.innerHTML=(s&&s.length)?s.map(function(x,i){return drgRowHTML(x,i);}).join(''):'<div class="drg-empty" style="padding:16px">'+esc(drgT('لا توجد أدوية أخرى بنفس المادة.','Aucun autre médicament.','No other drugs with same DCI.'))+'</div>';
      }).catch(function(){if($('drgSim'))$('drgSim').innerHTML='';});
    }else if($('drgSim'))$('drgSim').innerHTML='';
  }).catch(function(){
    dr.innerHTML=xBtn+'<p class="drg-err">'+esc(drgT('تعذّر تحميل التفاصيل.','Erreur de chargement.','Could not load details.'))+'</p>';
    dr.querySelector('.drg-x').onclick=drgCloseDrawer;
  });
}

function drgRenderBasket(){
  $('drgChips').innerHTML=drgBasket.map(function(m,i){
    return '<span class="drg-chip ltr">'+esc(m.marque||m.dci)+'<button type="button" data-bi="'+i+'" aria-label="remove">×</button></span>';
  }).join('');
  $('drgCheck').disabled=drgBasket.length<2;
  drgBadge();
}
function drgAddBasket(m){
  if(drgBasket.length>=6||drgBasket.some(function(b){return b.id===m.id;}))return;
  drgBasket.push({id:m.id,marque:m.marque,dci:m.dci});
  drgRenderBasket();$('drgIxres').innerHTML='';
}
function drgTokens(d){
  return String(d||'').split(/\s*(?:\+|\/|,|;| et )\s*/i).map(drgClean).filter(function(t){return t.length>2;});
}

function drgInit(){
  drgLang();
  if(drgInited)return;
  drgInited=true;
  var az=$('drgAz');
  az.innerHTML='<button class="on" data-l="">'+esc(drgT('الكل','Tous','All'))+'</button>'+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function(l){return '<button data-l="'+l+'">'+l+'</button>';}).join('');
  $('drgCat').innerHTML='<option value="">'+esc(drgT('كل التصنيفات','Toutes les catégories','All categories'))+'</option>';

  all('#drgNav .drg-tab',function(t){t.onclick=function(){hap('tap');drgGo(t.dataset.dt);};});
  var qt=0;
  $('drgQ').oninput=function(){
    var v=this.value.trim();$('drgQClr').hidden=!this.value;
    clearTimeout(qt);qt=setTimeout(function(){drgS.q=v;drgLoad(true);},300);
  };
  $('drgQClr').onclick=function(){$('drgQ').value='';this.hidden=true;drgS.q='';drgLoad(true);$('drgQ').focus();};
  $('drgCat').onchange=function(){drgS.cat=this.value;drgLoad(true);};
  az.onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    all('#drgAz button',function(x){x.classList.toggle('on',x===b);});
    drgS.letter=b.dataset.l;drgLoad(true);
  };
  $('drgMore').onclick=function(){drgLoad(false);};
  $('p-drugs').addEventListener('click',function(e){
    var r=e.target.closest('.drg-row');if(r)drgOpenDrawer(+r.dataset.did);
  });
  $('drgOv').onclick=drgCloseDrawer;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('drgDr')&&$('drgDr').classList.contains('on'))drgCloseDrawer();});

  $('drgChips').onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    drgBasket.splice(+b.dataset.bi,1);drgRenderBasket();$('drgIxres').innerHTML='';
  };
  var bqt=0,sug=$('drgSug');
  $('drgBq').oninput=function(){
    var q=this.value.trim();clearTimeout(bqt);
    if(q.length<2){sug.hidden=true;return;}
    bqt=setTimeout(function(){
      var s=encodeURIComponent('%'+drgClean(q)+'%');
      drgDb('medicaments?select=id,dci,marque&or=(marque.ilike.'+s+',dci.ilike.'+s+')&order=marque.asc&limit=8').then(function(rows){
        sug._rows=rows||[];
        sug.innerHTML=sug._rows.length?sug._rows.map(function(m){return '<button class="ltr" data-sid="'+m.id+'"><b>'+esc(m.marque||m.dci)+'</b><small>'+esc(m.dci||'')+'</small></button>';}).join(''):'<div class="drg-empty" style="padding:12px">'+esc(drgT('لا نتائج','Aucun résultat','No results'))+'</div>';
        sug.hidden=false;
      }).catch(function(){sug.hidden=true;});
    },250);
  };
  sug.onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    var m=(sug._rows||[]).filter(function(r){return r.id===+b.dataset.sid;})[0];
    if(m)drgAddBasket(m);
    sug.hidden=true;$('drgBq').value='';
  };
  document.addEventListener('click',function(e){if(!e.target.closest('#drgPi .drg-sbox'))sug.hidden=true;});

  $('drgCheck').onclick=function(){
    var res=$('drgIxres');res.innerHTML='<div class="sk" style="margin-top:12px"></div>';
    var conds=[];
    for(var i=0;i<drgBasket.length;i++)for(var j=i+1;j<drgBasket.length;j++){
      var ta=drgTokens(drgBasket[i].dci),tb=drgTokens(drgBasket[j].dci);
      ta.forEach(function(a){tb.forEach(function(b){
        conds.push('and(dci_1.ilike.%'+a+'%,dci_2.ilike.%'+b+'%)','and(dci_1.ilike.%'+b+'%,dci_2.ilike.%'+a+'%)');
      });});
    }
    if(!conds.length){res.innerHTML='<div class="drg-ok">'+esc(drgT('لا توجد بيانات كافية عن المواد الفعالة.','Données DCI insuffisantes.','Insufficient active ingredient data.'))+'</div>';return;}
    drgDb('interactions?select=*&or=('+encodeURIComponent(conds.join(','))+')&limit=50').then(function(d){
      if(!d||!d.length){res.innerHTML='<div class="drg-ok">'+esc(drgT('لم نجد تداخلات مسجّلة بين هذه الأدوية في قاعدة البيانات.','Aucune interaction enregistrée.','No recorded interactions found.'))+'</div>';return;}
      var o=['contre-indiquée','sévère','modérée','légère'],SEV=drgSevMap();
      d.sort(function(a,b){return o.indexOf(a.severity)-o.indexOf(b.severity);});
      res.innerHTML=d.map(function(x,idx){
        var sv=SEV[x.severity]||[drgT('غير محدد','Non spécifié','Unspecified'),'var(--mut)'];
        return '<div class="drg-ix" style="--c:'+sv[1]+';--i:'+idx+'"><h4 class="ltr">'+esc(x.dci_1)+' + '+esc(x.dci_2)+' <span class="drg-sev">'+esc(sv[0])+'</span></h4><p class="ltr">'+esc(x.description||'')+'</p>'+(x.source?'<small class="mut">'+esc(drgT('المصدر:','Source :','Source:'))+' '+esc(x.source)+'</small>':'')+'</div>';
      }).join('');
    }).catch(function(){
      res.innerHTML='<p class="drg-err">'+esc(drgT('تعذّر الفحص، حاول مجددًا.','Erreur lors de la vérification.','Check failed, try again.'))+'</p>';
    });
  };

  drgDbCount('medicaments?select=id&limit=1').then(function(r){drgTotal=r.total||0;drgUpdateSub();}).catch(function(){});
  drgDb('categories?select=id,name&order=name.asc&limit=200').then(function(c){
    if(c&&c.length)$('drgCat').insertAdjacentHTML('beforeend',c.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+'</option>';}).join(''));
  }).catch(function(){});
  drgLoad(true);
}
`;
