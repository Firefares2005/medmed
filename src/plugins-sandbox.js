/* plugins-sandbox.js : ساندبوكس أوسع لكود الإضافات. يُدمج بعد PLG_JS فيستبدل plgDoc و plgFrame
 * مهم: لا تضف allow-same-origin للكود المكتوب، وإلا استطاع سرقة توكن المستخدمين. */

export const SANDBOX_JS = String.raw`
/* ===== يعمل داخل الإطار قبل كود المستخدم ===== */
function sbxRuntime(){
  /* بدائل للتخزين: الإطار المعزول يرمي خطأ عند لمس localStorage فيتوقف الكود كله */
  function mem(){
    var d={};
    var s={getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null;},
      setItem:function(k,v){d[k]=String(v);},removeItem:function(k){delete d[k];},clear:function(){d={};},
      key:function(i){return Object.keys(d)[i]||null;}};
    Object.defineProperty(s,'length',{get:function(){return Object.keys(d).length;}});
    return s;
  }
  ['localStorage','sessionStorage'].forEach(function(n){
    try{window[n].length;}catch(e){Object.defineProperty(window,n,{value:mem(),configurable:true});}
  });
  try{document.cookie;}catch(e){
    var jar={};
    Object.defineProperty(document,'cookie',{configurable:true,
      get:function(){return Object.keys(jar).map(function(k){return k+'='+jar[k];}).join('; ');},
      set:function(v){var p=String(v).split(';')[0],i=p.indexOf('=');if(i>0)jar[p.slice(0,i).trim()]=p.slice(i+1);}});
  }
  ['pushState','replaceState'].forEach(function(n){
    var f=history[n].bind(history);history[n]=function(a,b,c){try{f(a,b,c);}catch(e){}};
  });
  /* نموذج بلا action لا يعيد تحميل الصفحة */
  window.addEventListener('submit',function(e){if(!e.defaultPrevented&&!e.target.getAttribute('action'))e.preventDefault();});
  /* الروابط */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented)return;
    var h=a.getAttribute('href')||'';
    if(h.charAt(0)==='#'){e.preventDefault();var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView({behavior:'smooth'});location.hash=h.slice(1);}
    else if(/^(https?:|mailto:|tel:)/i.test(h)){e.preventDefault();window.open(h,'_blank','noopener,noreferrer');}
  });
  /* إظهار الأخطاء لصاحب الإضافة بدل صفحة صامتة */
  var box;
  function show(m){
    if(!document.body)return setTimeout(function(){show(m);},50);
    if(!box){
      box=document.createElement('div');box.dir='ltr';
      box.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;max-height:35vh;overflow:auto;z-index:2147483647;background:#7f1d1d;color:#fff;font:12px/1.6 monospace;padding:8px 12px;border-radius:8px;cursor:pointer;white-space:pre-wrap';
      box.title='Click to close';box.onclick=function(){box.remove();box=null;};
      document.body.appendChild(box);
    }
    if(box.childNodes.length<6){var p=document.createElement('div');p.textContent=m;box.appendChild(p);}
  }
  window.addEventListener('error',function(e){
    var t=e.target;
    if(t&&t!==window){if(t.tagName==='SCRIPT'||t.tagName==='LINK')show('Failed to load: '+(t.src||t.href));return;}
    show('Error: '+e.message+(e.lineno?' (line '+e.lineno+')':''));
  },true);
  window.addEventListener('unhandledrejection',function(e){show('Promise: '+((e.reason&&e.reason.message)||e.reason));});
}

function plgDoc(code){
  var im={};
  code=String(code)
    .replace(/\n?<template data-img="([\w-]+)">(data:image\/[^<"]+)<\/template>/g,function(m,n,u){im[n]=u;return '';})
    .replace(/img:([\w-]+)/g,function(m,n){return im[n]||m;});
  /* صفحة كاملة تحتفظ بتصميمها، والمقطع الصغير يأخذ تنسيق الموقع */
  var full=/<!doctype|<html[\s>]|<body[\s>]/i.test(code),base='';
  if(!full){
    var c=getComputedStyle(document.documentElement),v=['bg','card','ink','line'].map(function(k){return '--'+k+':'+c.getPropertyValue('--'+k);}).join(';');
    base='<style>:root{'+v+'}:where(body){margin:0;padding:14px;background:var(--bg);color:var(--ink);font-family:system-ui,sans-serif;line-height:1.6}:where(input,select,button,textarea){font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:8px 12px}</style>';
  }
  var csp="default-src 'none';script-src https: blob: data: 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval';style-src https: 'unsafe-inline';img-src https: data: blob:;font-src https: data:;media-src https: data: blob:;connect-src https: wss: data: blob:;worker-src blob: data:;frame-src https: data: blob:";
  return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+csp+'"><meta name="viewport" content="width=device-width,initial-scale=1">'+base+'<script>('+sbxRuntime.toString()+')()<\/script>'+code.replace(/^\s*<!doctype[^>]*>/i,'');
}

function plgFrame(par,code){
  var f=document.createElement('iframe'),u=plgLink(code);
  if(u){
    var wrap=el(par,'div','plglk'),bar=el(wrap,'div','plglkbar'),info=el(bar,'span','mut','');
    try{info.textContent=new URL(u).hostname;}catch(e){info.textContent=u;}
    btn(bar,'',ic(I.globe)+'<span>'+esc(pl('فتح في تبويب جديد','Ouvrir dans un nouvel onglet','Open in new tab'))+'</span>',function(){plgExtOpen(u);});
    f.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
    f.setAttribute('referrerpolicy','no-referrer');
    f.allow='fullscreen';f.src=u;
    wrap.appendChild(f);return f;
  }
  f.setAttribute('sandbox','allow-scripts allow-forms allow-modals allow-downloads allow-pointer-lock allow-popups allow-popups-to-escape-sandbox');
  f.allow='fullscreen; clipboard-write; autoplay';
  f.srcdoc=plgDoc(code);
  par.appendChild(f);return f;
}
`;