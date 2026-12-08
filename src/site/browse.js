export const BROWSE = String.raw`
/* القوائم */
var S={step:'faculty',items:null,yr:'',q:''},ORDER=['faculty','year','subject','lesson'],KEY={faculty:'fac',year:'dept',subject:'subj'},seq=0;
function go(step){
  var id=++seq;
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';S.q='';draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(id!==seq)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function card(g,name,count,cls,fn){
  var b=btn(g,'card '+cls+(count===0?' zero':''),'<div><b dir="auto">'+esc(name)+'</b>'+(count===null?'':'<span class="mut">'+count+' QCM</span>')+'</div>'+(count===null?'':'<span class="badge">'+count+'</span>'),function(){hap('tap');fn();});
  b.style.setProperty('--i',Math.min(g.children.length-1,14));
}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g,'');}
function search(h,g){
  var bar=el(h,'div','tools'),box=el(bar,'div','sbox',ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" enterkeyhint="search" autocomplete="off"><button class="x" type="button"></button>');
  var i=box.querySelector('input'),x=box.querySelector('.x'),none=el(g,'p','mut none');
  i.placeholder=T.search;i.setAttribute('aria-label',T.search);i.value=S.q;none.textContent=T.none;none.hidden=true;
  x.innerHTML=ic('M6 6l12 12M18 6L6 18');x.setAttribute('aria-label',T.clear);
  function filter(){
    var q=norm(S.q),v=0;x.hidden=!S.q;
    Array.prototype.forEach.call(g.children,function(c){
      if(c===none)return;
      c.hidden=!c.classList.contains('all')&&norm(c.querySelector('b').textContent).indexOf(q)<0;
      if(!c.hidden)v++;
    });
    none.hidden=!!v||!S.q;
  }
  i.oninput=function(){S.q=i.value;filter();};
  x.onclick=function(){S.q='';i.value='';filter();i.focus();};
  filter.bar=bar;
  return filter;
}
/* شريط الهدف اليومي + اختصارات */
function quick(h){
  var d=ST.days[today()]||{n:0},p=Math.min(100,Math.round(d.n/CFG.goal*100)),last=jget('last',null);
  var b=el(h,'div','box goalc','<div class="chips"><b>'+esc(T.today)+'</b><span class="mut" dir="ltr">'+d.n+' / '+CFG.goal+'</span></div><div class="bar"><i style="width:'+p+'%"></i></div>');
  var a=el(b,'div','chips');
  if(last&&last.subj&&last.fac&&last.dept)btn(a,'solid','↻ '+esc(last.subj.name),function(){S.fac=last.fac;S.dept=last.dept;S.subj=last.subj;go('lesson');});
  if(MIS.length)btn(a,'','✗ '+esc(T.mistakes)+' ('+MIS.length+')',function(){start(MIS.slice(),T.mistakes);});
  if(BM.length)btn(a,'','★ '+esc(T.bookmarks)+' ('+BM.length+')',function(){start(BM.slice(),T.bookmarks);});
}
function draw(){
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  if(n){var c=el(h,'div','chips crumbs');
    ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});}
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+T[S.step]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut sub">'+T.sub+'</div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){ready=boot();ready.then(function(){go('faculty');},function(){toast(T.fail);});});return;}
  if(S.step==='faculty')quick(h);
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
  var years={};
  filter=search(h,g);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;});
  var f=el(filter.bar,'div','yrs');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var rows=S.data.rows.filter(function(r){return !S.yr||String(r.year)===S.yr;});
  card(g,T.all,rows.length,'all',function(){launch(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){launch(x,l.name);});});
  filter();
}
`;