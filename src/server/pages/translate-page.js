/* translate-page.js : أزرار ترجمة (AR / FR / EN) في قارئ Feed. تترجم العنوان والمحتوى كاملاً في الصفحة مباشرة. */

export const TR_CSS = String.raw`
.fd-tr{display:inline-flex;gap:2px;border:1px solid var(--line);border-radius:8px;padding:2px;margin-inline-end:8px}
.fd-tr button{border:0;border-radius:6px;padding:4px 10px;font-size:12px;font-weight:700;background:transparent}
.fd-tr button.on{background:var(--ink);color:var(--bg)}
.fd-tr.busy button{opacity:.55;pointer-events:none}
.fd-tr button.on.ld{opacity:1}
`;

export const TR_JS = String.raw`
/* ===== ترجمة القارئ ===== */
var TRL=[['ar','AR'],['fr','FR'],['en','EN']];

function trChunk(t,tl){
  return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl='+tl+'&q='+encodeURIComponent(t))
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
  .then(function(j){return (j[0]||[]).map(function(s){return s[0]||'';}).join('');});
}
function trText(t,tl){
  var lead=t.match(/^\s*/)[0],tail=t.match(/\s*$/)[0],core=t.trim();
  if(!/\p{L}/u.test(core))return Promise.resolve(t);
  var parts=core.match(/[\s\S]{1,1200}(?:\s|$)|[\s\S]+/g)||[core];
  return Promise.all(parts.map(function(p){return trChunk(p.trim(),tl);})).then(function(r){return lead+r.join(' ')+tail;});
}
function trPool(items,fn,lim){
  return new Promise(function(res,rej){
    var i=0,done=0,fail=false;
    if(!items.length)return res();
    function next(){
      if(fail)return;
      if(i>=items.length){if(done>=items.length)res();return;}
      var k=i++;
      fn(items[k],k).then(function(){done++;next();},function(e){fail=true;rej(e);});
    }
    for(var j=0;j<Math.min(lim,items.length);j++)next();
  });
}
function trNodes(roots){
  var a=[];
  roots.forEach(function(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){
      if(!n.nodeValue.trim())continue;
      if(n.parentNode.closest('pre,code,script,style'))continue;
      a.push(n);
    }
  });
  return a;
}

function trMount(v){
  var rt=v.querySelector('.fd-rtop');
  if(!rt||rt.querySelector('.fd-tr'))return;
  var title=v.querySelector('.fd-rtitle'),page=v.querySelector('.ws-page'),pr=rt.querySelector('#fdPrint');
  if(!title||!page||!pr)return;
  var S={nodes:null,orig:[],cache:{},cur:''},g=document.createElement('div'),bs={};
  g.className='fd-tr';g.dir='ltr';
  rt.insertBefore(g,pr);

  function setDir(l){
    var d=l==='ar'?'rtl':l?'ltr':'auto';
    title.dir=d;page.dir=d;
  }
  function paint(l){
    S.cur=l;
    TRL.forEach(function(x){bs[x[0]].classList.toggle('on',x[0]===l);});
    setDir(l);
  }
  function apply(l){
    S.nodes.forEach(function(n,i){n.nodeValue=l?S.cache[l][i]:S.orig[i];});
    paint(l);
  }
  function run(l){
    if(S.cur===l)return apply('');
    if(!S.nodes||S.ver!==page.dataset.ver){
  S.nodes=trNodes([title,page]);
  S.orig=S.nodes.map(function(n){return n.nodeValue;});
  S.cache={};S.ver=page.dataset.ver;
}
    if(S.cache[l])return apply(l);
    g.classList.add('busy');bs[l].classList.add('on','ld');
    var out=new Array(S.nodes.length);
    trPool(S.orig,function(t,i){return trText(t,l).then(function(r){out[i]=r;});},6)
    .then(function(){S.cache[l]=out;g.classList.remove('busy');bs[l].classList.remove('ld');apply(l);})
    .catch(function(){g.classList.remove('busy');bs[l].classList.remove('on','ld');toast(T.fail);});
  }

  TRL.forEach(function(x){
    bs[x[0]]=btn(g,'',x[1],function(){hap('tap');run(x[0]);});
    bs[x[0]].title=wt('ترجمة','Traduire','Translate')+' '+x[1];
  });
}

new MutationObserver(function(){trMount($('fdView'));}).observe($('fdView'),{childList:true});
`;