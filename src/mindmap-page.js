export const MINDMAP_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>sinusale</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
:root{--bg:#f1f1f1;--bar:#f8f8f8;--card:#fff;--chip:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--dot:#d6d6d6;--pri:#0b6fa8;--red:#c0362c;--sh:rgba(0,0,0,.14);--spring:cubic-bezier(.34,1.56,.64,1);color-scheme:light}
[data-theme=cream]{--bg:#efe5cc;--bar:#f0e7d2;--card:#fcf7ea;--chip:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5;--dot:#d6c9a8;--sh:rgba(60,40,0,.16)}
[data-theme=dark]{--bg:#070707;--bar:#0d0d0d;--card:#171717;--chip:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--dot:#2a2a2a;--pri:#4aa8e0;--red:#f87171;--sh:rgba(0,0,0,.6);color-scheme:dark}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;font-size:14px}
button,input,select,textarea{font:inherit;color:inherit}
#app{position:fixed;inset:0;display:flex;flex-direction:column}
#top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--bar);border-bottom:1px solid var(--line);flex:none}
.fld{flex:1 1 150px;min-width:0;display:flex;align-items:center;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:0 14px;height:40px}
.fld input{flex:1;min-width:0;background:transparent;border:0;outline:0;font-weight:600;color:var(--ink)}
#ms{flex:1 1 130px;min-width:0;height:40px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:var(--ink);font-weight:600;padding:0 12px;outline:0}
.tg{display:flex;gap:4px;border:1px solid var(--line);border-radius:999px;padding:3px;background:var(--card);flex:none;margin-inline-start:auto}
.tg .db{height:34px;min-width:34px;border:0;background:transparent;padding:0 9px}
#vp{position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none;background:var(--bg)}
#world{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
#board{position:absolute;left:-2400px;top:-1600px;width:4800px;height:3200px;border:3px dashed var(--line);border-radius:32px;background-color:var(--card);background-image:radial-gradient(circle,var(--dot) 1.4px,transparent 1.6px);background-size:30px 30px;pointer-events:none}
#edges{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none}
#wm{position:absolute;right:14px;bottom:12px;z-index:14;font-weight:700;font-size:15px;letter-spacing:.3px;color:var(--ink);opacity:.4;pointer-events:none;direction:ltr}
#dock{flex:none;display:flex;align-items:center;gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:var(--bar);border-top:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
#dock::-webkit-scrollbar{display:none}
#dock>*{flex:none}
#dock .sp{margin:0 auto}
.db{position:relative;height:42px;min-width:42px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);display:flex;align-items:center;justify-content:center;gap:6px;padding:0 12px;font-weight:600;cursor:pointer;white-space:nowrap;transition:transform .25s var(--spring),background-color .2s,border-color .2s,opacity .2s}
.db:active{transform:scale(.94)}
.db:disabled{opacity:.35;cursor:default}
.db.pri{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.db.ai{background:linear-gradient(135deg,#7c4dff,#0b8fd0);color:#fff;border-color:transparent}
.db.red{color:var(--red)}
.db .lb{display:none}
#bbg .lb,#bms .lb,#badd .lb{display:inline}
@media(min-width:760px){.db .lb{display:inline}#dock{justify-content:center}}
@media(max-width:520px){#bbg .lb,#bms .lb{display:none}}
#zl{font-size:12px;min-width:46px;text-align:center;font-weight:700;color:var(--mut)}
svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.nd{position:absolute;left:0;top:0;width:max-content;min-width:90px;max-width:240px;padding:10px 18px;border:2px solid #888;text-align:center;font-weight:600;font-size:15px;line-height:1.55;cursor:grab;-webkit-user-select:none;user-select:none;box-shadow:0 2px 8px var(--sh);overflow-wrap:break-word;word-break:normal;white-space:normal}
.nd.pl{white-space:pre-wrap}
.nd.a1{text-align:start}
.nd.a2{text-align:end}
.nd.sh1{padding:10px 24px}
.nd.sh2{padding:14px 30px}
.nd.sel{z-index:5;box-shadow:0 0 0 4px rgba(11,150,230,.38),0 6px 16px var(--sh)}
.nd.ms{z-index:5;box-shadow:0 0 0 4px rgba(217,72,59,.55),0 6px 16px var(--sh)}
#mq{position:absolute;display:none;z-index:20;border:1.5px dashed var(--pri);background:rgba(11,111,168,.12);pointer-events:none}
.nd[data-editing="1"]{cursor:text}
.nd .et{display:block;outline:none;white-space:pre-wrap;min-width:60px;text-align:start;cursor:text;-webkit-user-select:text;user-select:text;overflow-wrap:anywhere}
.nd .ln{display:flex;gap:7px;align-items:baseline;text-align:start;margin:0;justify-content:center}
.nd.a1 .ln{justify-content:flex-start}
.nd.a2 .ln{justify-content:flex-end}
.nd .mk{flex:none;font-weight:800}
.nd .tx{min-width:0;overflow-wrap:anywhere}
.nd img.im{display:block;margin:0 auto 6px;border-radius:10px;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
#tb{position:fixed;z-index:30;display:none;gap:2px;background:var(--bar);border:1px solid var(--line);border-radius:999px;padding:4px 8px;box-shadow:0 8px 22px var(--sh)}
.tbn{display:flex;align-items:center;gap:4px;border:0;background:transparent;font-size:12.5px;font-weight:600;padding:6px 8px;border-radius:999px;color:var(--ink);cursor:pointer;white-space:nowrap}
.tbn svg.i{width:16px;height:16px}
.tbn.on{background:var(--chip);color:var(--pri)}
.tbn.del{color:var(--red)}
@media(max-width:520px){.tbn span{display:none}#tb.ed .tbn span{display:inline}}
#pp{position:fixed;z-index:31;display:none;width:262px;max-width:94vw;max-height:64vh;overflow-y:auto;background:var(--bar);border:1px solid var(--line);border-radius:18px;padding:12px;box-shadow:0 8px 24px var(--sh)}
#pp input[type=range]{width:100%;direction:ltr;accent-color:var(--pri);margin:2px 0}
.shb svg{display:block}
.rs{border:1px solid var(--line);background:var(--chip);color:var(--ink);border-radius:999px;padding:1px 9px;font-size:11px;font-weight:700;cursor:pointer;margin-inline-start:6px}
#pp .t{font-size:12px;color:var(--mut);font-weight:700;margin:8px 0 6px}
#pp .t:first-child{margin-top:0}
.rw{display:flex;flex-wrap:wrap;gap:8px}
.cd{width:28px;height:28px;border-radius:50%;border:2px solid var(--bar);box-shadow:0 0 0 1.5px var(--line);cursor:pointer;padding:0}
.cd.on{box-shadow:0 0 0 3px var(--pri)}
.shb{width:44px;height:32px;border-radius:10px;border:1px solid var(--line);background:var(--chip);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.shb i{display:block;width:26px;height:16px;border:2px solid currentColor}
.shb.on,.fb.on{border-color:var(--pri);color:var(--pri);box-shadow:0 0 0 2px var(--pri)}
.fb{border:1px solid var(--line);background:var(--chip);color:var(--ink);border-radius:999px;padding:5px 14px;font-weight:700;cursor:pointer}
.sb{display:flex;gap:6px;align-items:center;margin-top:10px;font-weight:600;font-size:12.5px}
#st{position:absolute;bottom:10px;left:12px;z-index:15;font-size:11.5px;color:var(--mut);background:var(--bar);border:1px solid var(--line);border-radius:999px;padding:2px 10px;pointer-events:none}
#ts{position:fixed;bottom:110px;left:50%;transform:translateX(-50%);z-index:60;background:var(--ink);color:var(--bg);border-radius:999px;padding:9px 18px;font-weight:600;display:none;max-width:90%;text-align:center}
#md{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45);display:none;align-items:flex-end;justify-content:center}
#md .sh{background:var(--card);color:var(--ink);width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:18px;max-height:92%;overflow:auto}
#md h3{margin:0 0 6px;font-size:17px}
#md label{display:block;margin:12px 0 4px;font-weight:700;font-size:13px}
#md textarea,#md select{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--bar);color:var(--ink);padding:9px 12px;resize:none}
.row{display:flex;gap:8px;margin-top:16px}
.row .db{flex:1}
.col1{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.mut{color:var(--mut);font-size:12.5px;margin:4px 0}
</style></head><body>
<div id="app">
<div id="top"><label class="fld" id="fl"><input id="nm" maxlength="60" placeholder="اسم الخريطة"></label><select id="ms"></select><div class="tg" id="tact"></div></div>
<div id="vp"><div id="world"><div id="board"></div><svg id="edges"></svg><div id="nodes"></div></div><div id="mq"></div><div id="st"></div><div id="wm">sinusale</div></div>
<div id="dock"></div>
</div>
<div id="tb"></div><div id="pp"></div><div id="ts"></div>
<div id="md"><div class="sh" id="mdc"></div></div>
<script>
(function(){
var TG=window.Telegram&&window.Telegram.WebApp;
if(TG&&!TG.initData)TG=null;
var TOK='';
try{TOK=localStorage.getItem('tok')||'';}catch(e){}
if(TG){try{TG.ready();TG.expand();if(TG.disableVerticalSwipes)TG.disableVerticalSwipes();}catch(e){}}
var INIT=TG?TG.initData:'';
var GUEST=!TG&&TOK.charAt(0)==='-';
var $=function(i){return document.getElementById(i);};
if(!INIT&&!TOK){document.body.innerHTML='<div style="padding:60px 20px;text-align:center;font-weight:700;font-size:16px">🧠 سجّل الدخول من الموقع أو افتح المحرر من داخل البوت</div>';return;}

/* ---------- حدود اللوحة وحد الخرائط ---------- */
var LX=2400,LY=1600;           /* نصف عرض وارتفاع اللوحة */
var MAXM=10;                   /* 10 للمجانيين، 30 للمشتركين (يحددها الخادم) */
var SUBMAX=30;
function cl(n){n.x=Math.max(-LX,Math.min(LX,n.x));n.y=Math.max(-LY,Math.min(LY,n.y));}

var PAL={
 light:['#3b3326','#0f9d6e','#2b6f8a','#6a58a6','#c0662f','#b64a5c','#a8851f','#2a8a8a','#4f67b5','#7a8a2f'],
 dark:['#cbd2dc','#3fd19a','#5bb4d8','#a592e6','#f0985a','#ef7f94','#e2bd4a','#4fd0d0','#8aa2f0','#b6cc57']
};
var UI={
 light:{panel:'#ffffff',bg:'#ffffff',ink:'#111111',on:'#ffffff',tint:.14,head:'#f8f8f8'},
 cream:{panel:'#fcf7ea',bg:'#fcf7ea',ink:'#2b2417',on:'#ffffff',tint:.17,head:'#f0e7d2'},
 dark:{panel:'#171717',bg:'#171717',ink:'#f5f5f5',on:'#10151f',tint:.26,head:'#0d0d0d'}
};
var SHAPES=['16px','999px','50%','3px','30px 4px 30px 4px','26px 26px 26px 4px'];
var RAD=[[16,16,16,16],[999,999,999,999],null,[3,3,3,3],[30,4,30,4],[26,26,26,4]];
var FILLS=['فاتح','ممتلئ','إطار'];
var EW=[1.5,2.5,4,6];
var PAD=[[10,18],[10,24],[14,30]];
var DASHN=['متصل','شرطات','نقاط','شرطة ونقطة'];
var LST=['بدون','• نقاط','1. أرقام','– شرطات'];
var LMK=['','•','','–'];
var ALN=['وسط','بداية','نهاية'];
var MWS=[240,340,480];
var MWN=['ضيق','متوسط','عريض'];
var MARK_RE=/^\s*(?:[•◦▪●■➢➤✓·*\-–—]|\d{1,2}[.)])\s+/;
var FONT="Inter,'IBM Plex Sans Arabic',sans-serif";
function isAr(s){return /[\u0600-\u06ff]/.test(s);}
function cleanText(t,strip){
  var ls=String(t).replace(/\r\n?/g,'\n').replace(/[\u2028\u2029\u000b\u000c\u0085]/g,'\n').replace(/\u00a0/g,' ').split('\n').map(function(l){
    l=l.replace(/[ \t]+/g,' ').trim();return strip?l.replace(MARK_RE,''):l;
  });
  var out=[];
  ls.forEach(function(l){if(l||(out.length&&out[out.length-1]))out.push(l);});
  while(out.length&&!out[out.length-1])out.pop();
  return out.join('\n');
}
function dashOf(st,sw){
  if(st===1)return [sw*4,sw*2.6];
  if(st===2)return [0.1,sw*2.4];
  if(st===3)return [sw*5,sw*2.2,0.1,sw*2.2];
  return [];
}
function nodeZ(n){var z=Number(n.z);return z>0?Math.max(.5,Math.min(3,z)):1;}
function imgZ(n){var z=Number(n.iz);return z>0?Math.max(.3,Math.min(3,z)):1;}
function lineSvg(st,sw){
  var d=dashOf(st,sw).join(' ');
  return '<svg width="34" height="14" viewBox="0 0 34 14"><path d="M2 7L32 7" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round"'+(d?' stroke-dasharray="'+d+'"':'')+'/></svg>';
}
function shapeSvg(sh){
  var p=['M2 11C14 11 20 3 32 3','M2 11L32 3','M2 11L17 11L17 3L32 3'][sh];
  return '<svg width="34" height="14" viewBox="0 0 34 14"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
var IC={
plus:'<path d="M5 12h14M12 5v14"/>',
undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
redo:'<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>',
zin:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
zout:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/>',
fit:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
lay:'<circle cx="12" cy="12" r="2.5"/><circle cx="4.5" cy="5" r="1.8"/><circle cx="4.5" cy="19" r="1.8"/><circle cx="19.5" cy="5" r="1.8"/><circle cx="19.5" cy="19" r="1.8"/><path d="M10 10.5 6 6M10 13.5 6 18M14 10.5 18 6M14 13.5 18 18"/>',
trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
pen:'<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
ai:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
dl:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/>',
img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
coffee:'<path d="M5 9h11v6a5 5 0 0 1-11 0zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
pal:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4a4 4 0 0 0 4-4C21.4 6.1 17.2 2 12 2z"/>',
ok:'<path d="M5 12l5 5L20 7"/>',
list:'<circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/><path d="M9 6h12M9 12h12M9 18h12"/>',
alg:'<path d="M4 6h16M7 12h10M4 18h16"/>',
sel:'<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><path d="M8 12l3 3 5-6"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24">'+IC[n]+'</svg>';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

var S={maps:[],cur:0,sel:null,edge:null,link:false,pp:false,sub:false,eall:false,hist:[],fut:[],v:{x:0,y:0,k:1},src:null,theme:'light',multi:{},msel:false,bg:{light:'',dark:''}};
var els={},editing=null,edSnap='',tbHold=0,ptrs={},drag=null,pinch=null,lastTap={id:'',t:0},saveT=null;
function uid(){return Math.random().toString(36).slice(2,9);}
function M(){return S.maps[S.cur];}
function dk(){return S.theme==='dark';}
function bk(){return dk()?'dark':'light';}
function node(id){var a=M().nodes;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
function edgeById(id){var a=M().edges;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
function size(n){var e=els[n.id];return e?{w:e.offsetWidth,h:e.offsetHeight}:{w:150,h:46};}
function starter(){return {id:uid(),name:'خريطتي الأولى',nodes:[{id:uid(),x:0,y:0,t:'الموضوع الرئيسي',c:0,s:2,f:1}],edges:[]};}
function P(){return PAL[dk()?'dark':'light'];}
function hx(h){return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)];}
function mix(a,b,t){var x=hx(a),y=hx(b);return 'rgb('+[0,1,2].map(function(i){return Math.round(y[i]+(x[i]-y[i])*t);}).join(',')+')';}
function nstyle(n){
  var u=UI[S.theme],col=P()[n.c||0]||P()[0],f=n.f||0;
  if(f===1)return {bg:col,fg:u.on,bd:col};
  if(f===2)return {bg:u.panel,fg:u.ink,bd:col};
  return {bg:mix(col,u.panel,u.tint),fg:u.ink,bd:col};
}
function lvl(d,i,pc){
  if(d<=0)return {c:0,s:2,f:1};
  if(d===1)return {c:1+(i%9),s:1,f:1};
  if(d===2)return {c:pc,s:0,f:0};
  return {c:pc,s:4,f:2};
}

/* ---------- الثيم (متزامن مع الموقع: light / cream / dark) ---------- */
function applyTheme(){
  document.documentElement.setAttribute('data-theme',S.theme);
  if(TG){try{TG.setHeaderColor(UI[S.theme].head);TG.setBackgroundColor(UI[S.theme].head);}catch(e){}}
  var b=$('bth');if(b)b.innerHTML=ic(S.theme==='dark'?'moon':S.theme==='cream'?'coffee':'sun');
  applyBg();
}
(function(){
  var t=null;try{t=localStorage.getItem('site_theme')||localStorage.getItem('mmtheme');}catch(e){}
  if(t!=='light'&&t!=='cream'&&t!=='dark'){t=(TG&&TG.colorScheme)||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');}
  S.theme=(t==='dark'||t==='cream')?t:'light';
})();

/* ---------- الواجهة ---------- */
$('fl').insertAdjacentHTML('afterbegin',ic('pen'));
$('tact').innerHTML=
'<button class="db" id="bun" title="تراجع">'+ic('undo')+'</button><button class="db" id="bre" title="إعادة">'+ic('redo')+'</button>'+
'<button class="db" id="bth" title="الثيم"></button>'+
'<button class="db" id="bex" title="تنزيل">'+ic('dl')+'<span class="lb">تنزيل</span></button>'+
'<button class="db pri" id="bpub" title="نشر في Feed">'+ic('globe')+'<span class="lb">نشر</span></button>'+
'<button class="db" id="bnew" title="خريطة جديدة">'+ic('plus')+'</button>'+
'<button class="db red" id="bdm" title="حذف الخريطة">'+ic('trash')+'</button>';
$('dock').innerHTML=
'<button class="db pri" id="badd">'+ic('plus')+'<span class="lb">عقدة</span></button>'+
'<span class="sp"></span>'+
'<button class="db" id="bzo">'+ic('zout')+'</button><span id="zl">100%</span><button class="db" id="bzi">'+ic('zin')+'</button>'+
'<button class="db" id="bfit">'+ic('fit')+'</button>'+
'<button class="db" id="blay">'+ic('lay')+'<span class="lb">ترتيب</span></button>'+
'<button class="db" id="bms">'+ic('sel')+'<span class="lb">تحديد</span></button>'+
'<button class="db" id="bbg">'+ic('pal')+'<span class="lb">خلفية</span></button>'+
'<button class="db ai" id="bai">'+ic('ai')+'<span class="lb">ذكاء</span></button>';

var tsT=null;
function toast(m){var t=$('ts');t.textContent=m;t.style.display='block';clearTimeout(tsT);tsT=setTimeout(function(){t.style.display='none';},3200);}
function stat(m){$('st').textContent=m;}
function errMsg(e){var c=e&&e.err;return {auth:'افتح المحرر من داخل البوت',quota:'انتهت حصتك اليوم من الذكاء الاصطناعي (/subscribe لإزالة الحدود)',nosrc:'لا يوجد مصدر: أرسل ملفاً للبوت ثم اكتب /mind رداً عليه، أو ألصق نصاً',empty:'لا يوجد في المصدر ما يخص هذا الطلب',ai:'فشل التوليد، أعد المحاولة',bad:'طلب غير صالح',send:'تعذر الإرسال إلى المحادثة'}[c]||'حدث خطأ، أعد المحاولة';}
function ask(msg,cb){if(TG&&TG.showConfirm){TG.showConfirm(msg,function(ok){if(ok)cb();});}else if(confirm(msg))cb();}
function modal(h){$('mdc').innerHTML=h;$('md').style.display='flex';}
function closeModal(){$('md').style.display='none';}
$('md').addEventListener('pointerdown',function(e){if(e.target===$('md'))closeModal();});
function limitMsg(){return MAXM>=SUBMAX?'الحد الأقصى '+SUBMAX+' خريطة':'الحد الأقصى '+MAXM+' خرائط للحساب المجاني، اشترك (/subscribe) لرفع الحد إلى '+SUBMAX;}

function api(act,data){
  if(GUEST){
    try{
      if(act==='load')return Promise.resolve({maps:JSON.parse(localStorage.getItem('mm_guest')||'[]')});
      if(act==='save'){localStorage.setItem('mm_guest',JSON.stringify(data.maps));return Promise.resolve({});}
    }catch(e){return Promise.reject({msg:'تعذر الحفظ في المتصفح'});}
    return Promise.reject({msg:'التوليد بالذكاء يتطلب الدخول بتلجرام'});
  }
  var body=Object.assign({initData:INIT,act:act},data||{});
  return fetch('/api/mm',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+TOK},body:JSON.stringify(body)})
    .then(function(r){return r.text().then(function(t){var j=null;try{j=JSON.parse(t);}catch(e){}if(!r.ok||!j)throw (j&&j.err?j:{err:'x',msg:'HTTP '+r.status+' '+t.slice(0,120)});return j;});});
}
var lastSaved='';
function save(){stat('…');clearTimeout(saveT);saveT=setTimeout(doSave,10000);}
function doSave(){
  clearTimeout(saveT);saveT=null;
  var now=JSON.stringify(S.maps);
  if(now===lastSaved){stat('تم الحفظ ✓');return;}
  api('save',{maps:S.maps}).then(function(){lastSaved=now;stat('تم الحفظ ✓');}).catch(function(){stat('تعذّر الحفظ ⚠️');});
}
document.addEventListener('visibilitychange',function(){if(document.hidden&&saveT)doSave();});
window.addEventListener('pagehide',function(){if(saveT)doSave();});

/* ---------- السجل ---------- */
function snap(){var m=M();return JSON.stringify({nodes:m.nodes,edges:m.edges});}
function pushH(){S.hist.push(snap());if(S.hist.length>80)S.hist.shift();S.fut=[];updBtns();}
function restore(s){var o=JSON.parse(s),m=M();m.nodes=o.nodes;m.edges=o.edges;S.sel=null;S.edge=null;S.multi={};renderAll();save();}
function undo(){commitEdit();if(!S.hist.length)return;S.fut.push(snap());restore(S.hist.pop());}
function redo(){commitEdit();if(!S.fut.length)return;S.hist.push(snap());restore(S.fut.pop());}
function updBtns(){$('bun').disabled=!S.hist.length;$('bre').disabled=!S.fut.length;}

/* ---------- الرسم ---------- */
function place(el,n){el.style.transform='translate('+n.x+'px,'+n.y+'px) translate(-50%,-50%)';}
function imgDim(n){
  var w0=Math.min(n.iw||190,190),h0=Math.round((n.ih||w0)*w0/(n.iw||w0)),z=nodeZ(n)*imgZ(n);
  return {w:Math.round(w0*z),h:Math.round(h0*z)};
}
function addImg(el,n){
  if(!n.im)return;
  var im=document.createElement('img'),d=imgDim(n);
  im.className='im';im.src=n.im;im.draggable=false;im.setAttribute('contenteditable','false');
  im.style.width=d.w+'px';im.style.height=d.h+'px';el.appendChild(im);
}
function setContent(el,n){
  var ls=n.ls||0;
  var k=n.t+'\u0001'+ls+'\u0001'+(n.im?n.im.length+n.im.slice(-12)+'|'+imgDim(n).w:'');
  if(el._k===k)return;el._k=k;el.textContent='';
  addImg(el,n);
  if(!ls){el.appendChild(document.createTextNode(n.t));return;}
  var i=0;
  String(n.t).split('\n').forEach(function(l){
    if(!l.trim())return;i++;
    var d=document.createElement('div');d.className='ln';d.setAttribute('dir',isAr(l)?'rtl':'ltr');
    var m=document.createElement('span');m.className='mk';m.textContent=ls===2?i+'.':LMK[ls];
    var x=document.createElement('span');x.className='tx';x.textContent=l;
    d.appendChild(m);d.appendChild(x);el.appendChild(d);
  });
}
function renderNodes(){
  var m=M(),host=$('nodes'),keep={};
  m.nodes.forEach(function(n){
    keep[n.id]=1;var el=els[n.id];
    if(!el){el=document.createElement('div');el.dataset.id=n.id;el.setAttribute('dir','auto');host.appendChild(el);els[n.id]=el;}
    if(el.dataset.editing!=='1')setContent(el,n);
    var st=nstyle(n),sh=n.s||0,z=nodeZ(n),p=PAD[sh]||PAD[0],px=Math.round(p[1]*z);
    var ls=n.ls||0,al=n.al||0,mw=MWS[n.mw||0]||MWS[0];
    el.className='nd sh'+sh+' a'+al+(ls?'':' pl')+(S.sel===n.id?' sel':'')+(S.multi[n.id]?' ms':'');
    el.style.background=st.bg;el.style.color=st.fg;el.style.borderColor=st.bd;el.style.borderRadius=SHAPES[sh]||SHAPES[0];
    el.style.fontSize=(15*z)+'px';
    el.style.padding=Math.round(p[0]*z)+'px '+px+'px';
    el.style.minWidth=Math.round(90*z)+'px';
    el.style.maxWidth=Math.max(Math.round(mw*z),n.im?imgDim(n).w+2*px+4:0)+'px';
    place(el,n);
  });
  Object.keys(els).forEach(function(id){if(!keep[id]){els[id].remove();delete els[id];}});
}
function geom(a,b){
  var sa=size(a),sb=size(b),dx=b.x-a.x,dy=b.y-a.y,x1,y1,x2,y2,k;
  if(Math.abs(dx)>(sa.w+sb.w)/2+16){
    var s=dx<0?-1:1;x1=a.x+s*sa.w/2;y1=a.y;x2=b.x-s*sb.w/2;y2=b.y;k=Math.max(40,Math.abs(x2-x1)/2);
    return {h:true,x1:x1,y1:y1,x2:x2,y2:y2,c1x:x1+s*k,c1y:y1,c2x:x2-s*k,c2y:y2};
  }
  var t=dy<0?-1:1;x1=a.x;y1=a.y+t*sa.h/2;x2=b.x;y2=b.y-t*sb.h/2;k=Math.max(30,Math.abs(y2-y1)/2);
  return {h:false,x1:x1,y1:y1,x2:x2,y2:y2,c1x:x1,c1y:y1+t*k,c2x:x2,c2y:y2-t*k};
}
function edgePath(a,b,e){
  var g=geom(a,b),sh=(e&&e.sh)||0;
  if(sh===1)return 'M'+g.x1+' '+g.y1+' L'+g.x2+' '+g.y2;
  if(sh===2){
    if(g.h){var mx=(g.x1+g.x2)/2;return 'M'+g.x1+' '+g.y1+' L'+mx+' '+g.y1+' L'+mx+' '+g.y2+' L'+g.x2+' '+g.y2;}
    var my=(g.y1+g.y2)/2;return 'M'+g.x1+' '+g.y1+' L'+g.x1+' '+my+' L'+g.x2+' '+my+' L'+g.x2+' '+g.y2;
  }
  return 'M'+g.x1+' '+g.y1+' C'+g.c1x+' '+g.c1y+' '+g.c2x+' '+g.c2y+' '+g.x2+' '+g.y2;
}
function edgeAngle(q,sh){
  if(sh===1)return Math.atan2(q.y2-q.y1,q.x2-q.x1);
  if(sh===2)return q.h?(q.x2>=q.x1?0:Math.PI):(q.y2>=q.y1?Math.PI/2:-Math.PI/2);
  return Math.atan2(q.y2-q.c2y,q.x2-q.c2x);
}
function renderEdges(){
  var m=M(),by={},pal=P();m.nodes.forEach(function(n){by[n.id]=n;});
  var h='<defs>'+pal.map(function(c,i){return '<marker id="ar'+i+'" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L10,5L0,10z" fill="'+c+'"/></marker>';}).join('')+'<marker id="arsel" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L10,5L0,10z" fill="#0b8fd0"/></marker></defs>';
  m.edges.forEach(function(e){
    var a=by[e.a],b=by[e.b];if(!a||!b)return;
    var p=edgePath(a,b,e),c=b.c||0,on=S.edge===e.id;
    var sw=EW[e.w==null?1:e.w]||2.5,da=dashOf(e.st||0,sw).join(' ');
    h+='<path d="'+p+'" fill="none" stroke="'+(on?'#0b8fd0':pal[c])+'" stroke-width="'+(on?sw+1.5:sw)+'" stroke-linecap="round" stroke-linejoin="round"'+(da?' stroke-dasharray="'+da+'"':'')+(e.ar===0?'':' marker-end="url(#'+(on?'arsel':'ar'+c)+')"')+'/>';
    h+='<path data-e="'+e.id+'" class="hit" d="'+p+'" fill="none" stroke="transparent" stroke-width="22" style="pointer-events:stroke;cursor:pointer"/>';
  });
  $('edges').innerHTML=h;
}
function buildSel(){$('ms').innerHTML=S.maps.map(function(m,i){return '<option value="'+i+'">'+esc(m.name)+' ('+m.nodes.length+')</option>';}).join('');$('ms').value=S.cur;}
function updSel(){var o=$('ms').options[S.cur];if(o)o.text=M().name+' ('+M().nodes.length+')';}
function renderAll(){renderNodes();renderEdges();updSel();updBtns();updTb();}
/* التحريك مقيّد بحدود اللوحة: مركز الشاشة يبقى داخلها */
function clampView(){
  var v=S.v,W=$('vp').clientWidth,H=$('vp').clientHeight;
  var cx=Math.max(-LX,Math.min(LX,(W/2-v.x)/v.k)),cy=Math.max(-LY,Math.min(LY,(H/2-v.y)/v.k));
  v.x=W/2-cx*v.k;v.y=H/2-cy*v.k;
}
function applyView(){
  clampView();
  var v=S.v;$('world').style.transform='translate('+v.x+'px,'+v.y+'px) scale('+v.k+')';
  $('zl').textContent=Math.round(v.k*100)+'%';floatTb();
}
function zoomAt(sx,sy,nk){nk=Math.max(.2,Math.min(2.5,nk));var v=S.v;v.x=sx-(sx-v.x)*nk/v.k;v.y=sy-(sy-v.y)*nk/v.k;v.k=nk;applyView();}
function bounds(m){var x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;m.nodes.forEach(function(n){var s=size(n);x1=Math.min(x1,n.x-s.w/2);y1=Math.min(y1,n.y-s.h/2);x2=Math.max(x2,n.x+s.w/2);y2=Math.max(y2,n.y+s.h/2);});return {x1:x1,y1:y1,x2:x2,y2:y2};}
function fit(){
  var m=M(),vp=$('vp'),W=vp.clientWidth,H=vp.clientHeight;
  if(!m.nodes.length){S.v={x:W/2,y:H/2,k:1};applyView();return;}
  var b=bounds(m),bw=Math.max(b.x2-b.x1,1),bh=Math.max(b.y2-b.y1,1);
  var k=Math.max(.2,Math.min((W-50)/bw,(H-60)/bh,1.1));
  S.v.k=k;S.v.x=W/2-(b.x1+bw/2)*k;S.v.y=H/2-(b.y1+bh/2)*k;applyView();
}

/* ---------- الشريط العائم + لوحة التنسيق ---------- */
function tbHtml(){
  if(S.msel){
    var cn=Object.keys(S.multi).length;
    return '<button class="tbn del" data-a="mdel">'+ic('trash')+'<span>حذف ('+cn+')</span></button>'+
      '<button class="tbn" data-a="msub">'+ic('lay')+'<span>+الفروع</span></button>'+
      '<button class="tbn" data-a="mall">'+ic('sel')+'<span>الكل</span></button>'+
      '<button class="tbn" data-a="mnone">'+ic('undo')+'<span>مسح</span></button>'+
      '<button class="tbn on" data-a="mx">'+ic('ok')+'<span>إنهاء</span></button>';
  }
  if(editing){
    var ne=node(editing);if(!ne)return '';
    return '<button class="tbn on" data-a="edone">'+ic('ok')+'<span>تم</span></button>'+
      '<button class="tbn" data-a="elist">'+ic('list')+'<span>'+LST[ne.ls||0]+'</span></button>'+
      '<button class="tbn" data-a="eal">'+ic('alg')+'<span>'+ALN[ne.al||0]+'</span></button>';
  }
  if(S.edge)return '<button class="tbn'+(S.pp?' on':'')+'" data-a="estyle">'+ic('pal')+'<span>تنسيق</span></button>'+
    '<button class="tbn del" data-a="edel">'+ic('trash')+'<span>حذف الرابط</span></button>';
  var n=S.sel&&node(S.sel);if(!n)return '';
  return '<button class="tbn" data-a="branch">'+ic('plus')+'<span>تفرع</span></button>'+
  '<button class="tbn'+(S.link?' on':'')+'" data-a="link">'+ic('link')+'<span>وصل</span></button>'+
  '<button class="tbn'+(S.pp?' on':'')+'" data-a="style">'+ic('pal')+'<span>تنسيق</span></button>'+
  '<button class="tbn" data-a="img">'+ic('img')+'<span>'+(n.im?'تغيير الصورة':'صورة')+'</span></button>'+
  (n.im?'<button class="tbn del" data-a="imgdel">'+ic('trash')+'<span>حذف الصورة</span></button>':'')+
  '<button class="tbn" data-a="copy">'+ic('copy')+'<span>نسخ</span></button>'+
  '<button class="tbn" data-a="edit">'+ic('pen')+'<span>تعديل</span></button>'+
  '<button class="tbn del" data-a="del">'+ic('trash')+'<span>حذف</span></button>';
}
function ppHtml(n){
  var pal=P(),h='<div class="t">اللون</div><div class="rw">';
  pal.forEach(function(c,i){h+='<button class="cd'+((n.c||0)===i?' on':'')+'" data-col="'+i+'" style="background:'+c+'"></button>';});
  h+='</div><div class="t">الشكل</div><div class="rw">';
  SHAPES.forEach(function(r,i){h+='<button class="shb'+((n.s||0)===i?' on':'')+'" data-sh="'+i+'"><i style="border-radius:'+r+'"></i></button>';});
  h+='</div><div class="t">التعبئة</div><div class="rw">';
  FILLS.forEach(function(x,i){h+='<button class="fb'+((n.f||0)===i?' on':'')+'" data-f="'+i+'">'+x+'</button>';});
  h+='</div><div class="t">القائمة (للنص متعدد الأسطر)</div><div class="rw">';
  LST.forEach(function(x,i){h+='<button class="fb'+((n.ls||0)===i?' on':'')+'" data-ls="'+i+'">'+x+'</button>';});
  h+='</div><div class="t">محاذاة النص</div><div class="rw">';
  ALN.forEach(function(x,i){h+='<button class="fb'+((n.al||0)===i?' on':'')+'" data-al="'+i+'">'+x+'</button>';});
  h+='</div><div class="t">عرض العقدة</div><div class="rw">';
  MWN.forEach(function(x,i){h+='<button class="fb'+((n.mw||0)===i?' on':'')+'" data-mw="'+i+'">'+x+'</button>';});
  h+='</div>';
  h+='<div class="t">حجم العقدة <span id="zv">'+Math.round(nodeZ(n)*100)+'%</span><button class="rs" data-zr="1">إعادة</button></div>'+
     '<input type="range" id="zs" min="0.6" max="2.5" step="0.05" value="'+nodeZ(n)+'">';
  if(n.im)h+='<div class="t">حجم الصورة <span id="iv">'+Math.round(imgZ(n)*100)+'%</span><button class="rs" data-ir="1">إعادة</button></div>'+
     '<input type="range" id="is" min="0.3" max="2.5" step="0.05" value="'+imgZ(n)+'">';
  h+='<label class="sb"><input type="checkbox" id="psub"'+(S.sub?' checked':'')+'> تطبيق على كل الفروع</label>';
  return h;
}
function epHtml(e){
  var h='<div class="t">نمط الخط</div><div class="rw">';
  for(var i=0;i<4;i++)h+='<button class="shb'+((e.st||0)===i?' on':'')+'" data-es="'+i+'" title="'+DASHN[i]+'">'+lineSvg(i,2.5)+'</button>';
  h+='</div><div class="t">شكل الرابط</div><div class="rw">';
  ['منحني','مستقيم','زاوية'].forEach(function(nm,i){h+='<button class="shb'+((e.sh||0)===i?' on':'')+'" data-esh="'+i+'" title="'+nm+'">'+shapeSvg(i)+'</button>';});
  h+='</div><div class="t">السماكة</div><div class="rw">';
  for(var j=0;j<4;j++)h+='<button class="shb'+((e.w==null?1:e.w)===j?' on':'')+'" data-ew="'+j+'">'+lineSvg(0,EW[j])+'</button>';
  h+='</div><div class="t">السهم</div><div class="rw">'+
     '<button class="fb'+(e.ar!==0?' on':'')+'" data-ear="1">بسهم</button>'+
     '<button class="fb'+(e.ar===0?' on':'')+'" data-ear="0">بدون سهم</button></div>'+
     '<label class="sb"><input type="checkbox" id="peall"'+(S.eall?' checked':'')+'> تطبيق على كل الروابط</label>';
  return h;
}
function updTb(){
  var tb=$('tb'),pp=$('pp'),h=tbHtml(),n=S.sel&&node(S.sel),ed=S.edge&&edgeById(S.edge);
  tb.className=(editing||S.msel)?'ed':'';
  tb.innerHTML=h;tb.style.display=h?'flex':'none';
  if(S.pp&&!editing&&!S.msel&&ed){pp.innerHTML=epHtml(ed);pp.style.display='block';}
  else if(S.pp&&n&&!editing&&!S.msel){pp.innerHTML=ppHtml(n);pp.style.display='block';}
  else pp.style.display='none';
  floatTb();
}
function floatTb(){
  var tb=$('tb'),pp=$('pp');if(tb.style.display==='none'){pp.style.display='none';return;}
  var vr=$('vp').getBoundingClientRect(),x,top;
  if(S.msel){
    tb.style.left=Math.max(6,(innerWidth-tb.offsetWidth)/2)+'px';
    tb.style.top=(vr.top+8)+'px';pp.style.display='none';return;
  }
  if(S.edge&&!editing){
    var e=edgeById(S.edge),a=e&&node(e.a),b=e&&node(e.b);
    if(!a||!b){tb.style.display='none';return;}
    x=vr.left+S.v.x+(a.x+b.x)/2*S.v.k;top=vr.top+S.v.y+(a.y+b.y)/2*S.v.k-tb.offsetHeight-12;
  }else{
    var el=els[S.sel];if(!el){tb.style.display='none';pp.style.display='none';return;}
    var r=el.getBoundingClientRect();x=r.left+r.width/2;top=r.top-tb.offsetHeight-10;
    if(top<vr.top+6)top=r.bottom+10;
  }
  var w=tb.offsetWidth;
  top=Math.max(vr.top+4,Math.min(vr.bottom-tb.offsetHeight-6,top));
  tb.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+'px';
  tb.style.top=top+'px';
  if(pp.style.display==='block'){
    var pw=pp.offsetWidth,ph=pp.offsetHeight,pt=top+tb.offsetHeight+6;
    if(pt+ph>vr.bottom-4)pt=top-ph-6;
    pp.style.left=Math.max(6,Math.min(innerWidth-pw-6,x-pw/2))+'px';
    pp.style.top=Math.max(vr.top+4,pt)+'px';
  }
}

/* ---------- العمليات ---------- */
function select(id){S.sel=id;S.edge=null;renderNodes();updTb();}
function selectEdge(id){S.edge=id;S.sel=null;S.link=false;S.pp=false;renderNodes();renderEdges();updTb();}
function clearSel(){S.sel=null;S.edge=null;S.link=false;S.pp=false;renderNodes();renderEdges();updTb();}
function dirOf(pid){
  var m=M(),p=node(pid),i,r=0,l=0;
  for(i=0;i<m.edges.length;i++)if(m.edges[i].b===pid){var q=node(m.edges[i].a);if(q)return p.x>=q.x?1:-1;}
  m.edges.forEach(function(e){if(e.a===pid){var c=node(e.b);if(c){if(c.x>=p.x)r++;else l++;}}});
  return r<=l?1:-1;
}
function free(x,y,m){var g=0;while(g++<40&&m.nodes.some(function(o){return Math.abs(o.x-x)<200&&Math.abs(o.y-y)<56;}))y+=62;return y;}
function pathOf(id){var m=M(),out=[],cur=id,g=0;while(g++<6){var e=null;for(var i=0;i<m.edges.length;i++)if(m.edges[i].b===cur){e=m.edges[i];break;}if(!e)break;var q=node(e.a);if(!q)break;out.unshift(q.t);cur=q.id;}return out;}
function addChild(pid){
  var m=M(),p=node(pid),dir=dirOf(pid),sibs=m.edges.filter(function(e){return e.a===pid;}).length;
  var x=p.x+dir*(size(p).w/2+170),y=free(x,p.y+(sibs%2?1:-1)*Math.ceil(sibs/2)*66,m);
  var st=lvl(pathOf(pid).length+1,sibs,p.c||0);
  pushH();var n={id:uid(),x:Math.round(x),y:Math.round(y),t:'عقدة جديدة',c:st.c,s:st.s,f:st.f};cl(n);
  m.nodes.push(n);m.edges.push({id:uid(),a:pid,b:n.id});
  S.sel=n.id;S.edge=null;S.link=false;renderAll();save();startEdit(n.id);
}
function addFree(){
  commitEdit();var vr=$('vp').getBoundingClientRect(),m=M();
  var cx=(vr.width/2-S.v.x)/S.v.k+(Math.random()-.5)*80,cy=(vr.height/2-S.v.y)/S.v.k+(Math.random()-.5)*80;
  pushH();var n={id:uid(),x:Math.round(cx),y:Math.round(cy),t:'عقدة جديدة',c:0,s:0,f:0};cl(n);m.nodes.push(n);
  S.sel=n.id;S.edge=null;renderAll();save();startEdit(n.id);
}
function addEdge(a,b){var m=M();if(a===b||m.edges.some(function(e){return e.a===a&&e.b===b;})){toast('الرابط موجود');return;}pushH();m.edges.push({id:uid(),a:a,b:b});renderEdges();save();}
function delNode(id){pushH();var m=M();m.nodes=m.nodes.filter(function(n){return n.id!==id;});m.edges=m.edges.filter(function(e){return e.a!==id&&e.b!==id;});S.sel=null;S.link=false;S.pp=false;renderAll();save();}
function delEdge(id){pushH();var m=M();m.edges=m.edges.filter(function(e){return e.id!==id;});S.edge=null;S.pp=false;renderAll();save();}
function copyNode(id){var n=node(id);pushH();var c={id:uid(),x:n.x+30,y:n.y+30,t:n.t,c:n.c||0,s:n.s||0,f:n.f||0};cl(c);if(n.z)c.z=n.z;if(n.ls)c.ls=n.ls;if(n.al)c.al=n.al;if(n.mw)c.mw=n.mw;if(n.im){c.im=n.im;c.iw=n.iw;c.ih=n.ih;if(n.iz)c.iz=n.iz;}M().nodes.push(c);S.sel=c.id;renderAll();save();}
function descendants(id){
  var m=M(),seen={},q=[id],out=[];seen[id]=1;
  while(q.length){var c=q.shift();m.edges.forEach(function(e){if(e.a===c&&!seen[e.b]){seen[e.b]=1;out.push(e.b);q.push(e.b);}});}
  return out;
}
function applyStyle(key,val){
  var n=S.sel&&node(S.sel);if(!n)return;
  var ids=[n.id].concat(S.sub?descendants(n.id):[]);
  pushH();ids.forEach(function(i){var x=node(i);if(x&&(key!=='iz'||x.im)){if((key==='ls'||key==='al'||key==='mw')&&!val)delete x[key];else x[key]=val;}});
  renderAll();save();
}
function applyEdge(key,val){
  var e=S.edge&&edgeById(S.edge);if(!e)return;
  pushH();
  (S.eall?M().edges:[e]).forEach(function(x){x[key]=val;});
  renderEdges();updTb();save();
}

function tbDown(e){if(editing){tbHold=Date.now();if(e.type==='mousedown')e.preventDefault();}}
$('tb').addEventListener('pointerdown',tbDown,true);
$('tb').addEventListener('mousedown',tbDown,true);
function refocusEdit(){var el=editing&&els[editing],sp=el&&el.querySelector('.et');if(sp)sp.focus();}

$('tb').addEventListener('click',function(e){
  var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,id=S.sel;
  if(a==='edone'){commitEdit();return;}
  if(a==='mdel'){delMulti();return;}
  if(a==='msub'){selSubs();return;}
  if(a==='mall'){selAll();return;}
  if(a==='mnone'){selNone();return;}
  if(a==='mx'){exitMulti();return;}
  if(a==='elist'||a==='eal'){
    var nn=editing&&node(editing);if(!nn)return;
    if(a==='elist'){nn.ls=((nn.ls||0)+1)%4;if(!nn.ls)delete nn.ls;toast('القائمة: '+LST[nn.ls||0]);}
    else{nn.al=((nn.al||0)+1)%3;if(!nn.al)delete nn.al;toast('المحاذاة: '+ALN[nn.al||0]);}
    updTb();refocusEdit();return;
  }
  if(a==='estyle'){S.pp=!S.pp;updTb();return;}
  if(a==='edel')return delEdge(S.edge);
  if(!id)return;
  if(a==='branch')addChild(id);
  else if(a==='link'){S.link=!S.link;updTb();if(S.link)toast('اضغط على العقدة المراد وصلها');}
  else if(a==='style'){S.pp=!S.pp;updTb();}
  else if(a==='copy')copyNode(id);
  else if(a==='img')fi.click();
  else if(a==='imgdel'){var nn2=node(id);pushH();delete nn2.im;delete nn2.iw;delete nn2.ih;delete nn2.iz;renderAll();save();}
  else if(a==='edit')startEdit(id);
  else if(a==='del')delNode(id);
});
$('pp').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.dataset.col!==undefined)applyStyle('c',+b.dataset.col);
  else if(b.dataset.sh!==undefined)applyStyle('s',+b.dataset.sh);
  else if(b.dataset.f!==undefined)applyStyle('f',+b.dataset.f);
  else if(b.dataset.ls!==undefined)applyStyle('ls',+b.dataset.ls);
  else if(b.dataset.al!==undefined)applyStyle('al',+b.dataset.al);
  else if(b.dataset.mw!==undefined)applyStyle('mw',+b.dataset.mw);
  else if(b.dataset.es!==undefined)applyEdge('st',+b.dataset.es);
  else if(b.dataset.esh!==undefined)applyEdge('sh',+b.dataset.esh);
  else if(b.dataset.ew!==undefined)applyEdge('w',+b.dataset.ew);
  else if(b.dataset.ear!==undefined)applyEdge('ar',+b.dataset.ear);
  else if(b.dataset.zr!==undefined)applyStyle('z',1);
  else if(b.dataset.ir!==undefined)applyStyle('iz',1);
});
var sliding=false;
$('pp').addEventListener('input',function(e){
  var t=e.target;if(t.id!=='zs'&&t.id!=='is')return;
  var n=S.sel&&node(S.sel);if(!n)return;
  if(!sliding){pushH();sliding=true;}
  var v=+t.value,key=t.id==='zs'?'z':'iz';
  [n.id].concat(S.sub?descendants(n.id):[]).forEach(function(i){var x=node(i);if(x&&(key==='z'||x.im))x[key]=v;});
  var lb=$(key==='z'?'zv':'iv');if(lb)lb.textContent=Math.round(v*100)+'%';
  renderNodes();renderEdges();floatTb();
});
$('pp').addEventListener('change',function(e){
  var t=e.target;
  if(t.id==='psub')S.sub=t.checked;
  else if(t.id==='peall')S.eall=t.checked;
  else if(t.id==='zs'||t.id==='is'){sliding=false;save();}
});

var fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.style.display='none';document.body.appendChild(fi);
function totalImgs(){var c=0;S.maps.forEach(function(m){m.nodes.forEach(function(x){if(x.im)c++;});});return c;}
fi.onchange=function(){
  var f=fi.files&&fi.files[0];fi.value='';var id=S.sel,n0=id&&node(id);
  if(!f||!n0)return;
  if(!n0.im&&totalImgs()>=60)return toast('الحد الأقصى 60 صورة في كل خرائطك');
  var url=URL.createObjectURL(f),img=new Image();
  img.onload=function(){
    URL.revokeObjectURL(url);
    var k=Math.min(1,480/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*k)),h=Math.max(1,Math.round(img.height*k));
    var cv=document.createElement('canvas');cv.width=w;cv.height=h;
    var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(img,0,0,w,h);
    var d=cv.toDataURL('image/jpeg',.78);
    if(d.length>105000)d=cv.toDataURL('image/jpeg',.5);
    if(d.length>105000)d=cv.toDataURL('image/jpeg',.35);
    if(d.length>105000)return toast('الصورة كبيرة جداً، اختر صورة أبسط');
    var n=node(id);if(!n)return;
    pushH();n.im=d;n.iw=w;n.ih=h;renderAll();save();
  };
  img.onerror=function(){toast('تعذر قراءة الصورة');};
  img.src=url;
};

/* ---------- التحرير النصي ---------- */
function startEdit(id){
  var el=els[id],n=node(id);if(!el||!n)return;
  if(editing&&editing!==id)commitEdit();
  editing=id;S.sel=id;S.edge=null;S.pp=false;
  edSnap=snap();
  el.dataset.editing='1';el._k='';el.textContent='';
  addImg(el,n);
  var sp=document.createElement('span');sp.className='et';sp.setAttribute('dir','auto');
  try{sp.contentEditable='plaintext-only';}catch(e){}
  if(sp.contentEditable!=='plaintext-only')sp.contentEditable='true';
  sp.textContent=n.t;
  sp.addEventListener('paste',onPaste);
  el.appendChild(sp);
  sp.focus();
  var r=document.createRange();r.selectNodeContents(sp);var s=getSelection();s.removeAllRanges();s.addRange(r);
  renderNodes();updTb();
  if(n.t==='عقدة جديدة'||n.t==='عقدة')toast('Enter = سطر جديد • الصق قائمة وستتحول لنقاط • اضغط ✓ تم للانتهاء');
}
function onPaste(e){
  var cd=e.clipboardData||window.clipboardData;
  var t=cd?cd.getData('text'):'';if(!t)return;
  e.preventDefault();
  var sp=e.currentTarget;
  t=t.replace(/\r\n?/g,'\n').replace(/[\u2028\u2029\u000b\u000c\u0085]/g,'\n');
  var lines=t.split('\n').filter(function(l){return l.trim();});
  var n=editing&&node(editing);
  if(lines.length>1){
    var mk=lines.filter(function(l){return MARK_RE.test(l);}).length;
    lines=lines.map(function(l){l=l.replace(/[ \t]+/g,' ').trim();return mk?l.replace(MARK_RE,''):l;});
    t=lines.join('\n');
    if(n&&!n.ls){n.ls=1;toast('تم تحويل النص إلى قائمة نقاط');updTb();}
  }
  var sl=getSelection(),rg=sl.rangeCount?sl.getRangeAt(0):null;
  if(!rg||!sp.contains(rg.commonAncestorContainer)){rg=document.createRange();rg.selectNodeContents(sp);rg.collapse(false);}
  rg.deleteContents();
  var tn=document.createTextNode(t);
  rg.insertNode(tn);
  rg.setStartAfter(tn);rg.collapse(true);
  sl.removeAllRanges();sl.addRange(rg);
  floatTb();renderEdges();
}
function commitEdit(){
  if(!editing)return;
  var id=editing,el=els[id],sp=el&&el.querySelector('.et');editing=null;
  var n=node(id);
  if(el)delete el.dataset.editing;
  if(n&&sp){
    var t=cleanText(sp.innerText||sp.textContent||'',!!n.ls);
    n.t=t||'عقدة';
  }
  if(n&&snap()!==edSnap){S.hist.push(edSnap);if(S.hist.length>80)S.hist.shift();S.fut=[];save();}
  if(el){el._k='';if(n)setContent(el,n);else el.textContent='';}
  renderAll();
}
$('vp').addEventListener('focusout',function(e){
  if(!editing||!els[editing]||!els[editing].contains(e.target))return;
  if(Date.now()-tbHold<700)return;
  commitEdit();
});
$('vp').addEventListener('input',function(){if(editing){renderEdges();floatTb();}});
document.addEventListener('keydown',function(e){
  if(editing){
    if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){e.preventDefault();commitEdit();}
    return;
  }
  if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  var ctrl=e.ctrlKey||e.metaKey;
  if(ctrl&&e.key==='z'){e.preventDefault();if(e.shiftKey)redo();else undo();}
  else if(ctrl&&e.key==='y'){e.preventDefault();redo();}
  else if(e.key==='Delete'||e.key==='Backspace'){if(S.msel)delMulti();else if(S.sel)delNode(S.sel);else if(S.edge)delEdge(S.edge);}
  else if(e.key==='Tab'&&S.sel){e.preventDefault();addChild(S.sel);}
  else if(e.key==='Enter'&&S.sel)startEdit(S.sel);
});

/* ---------- اللمس والتحريك ---------- */
var vp=$('vp');
function tapNode(id){
  var now=Date.now();
  if(S.link&&S.sel&&S.sel!==id){addEdge(S.sel,id);S.link=false;updTb();return;}
  if(lastTap.id===id&&now-lastTap.t<350){lastTap.t=0;select(id);startEdit(id);return;}
  lastTap={id:id,t:now};select(id);
}
function startPinch(){var k=Object.keys(ptrs),a=ptrs[k[0]],b=ptrs[k[1]],r=vp.getBoundingClientRect();pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:S.v.k,vx:S.v.x,vy:S.v.y,cx:(a.x+b.x)/2-r.left,cy:(a.y+b.y)/2-r.top};}
vp.addEventListener('pointerdown',function(e){
  var nd=e.target.closest('.nd');
  if(nd&&nd.dataset.editing==='1')return;
  if(editing)commitEdit();
  vp.setPointerCapture(e.pointerId);
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(ptrs).length===2){drag=null;$('mq').style.display='none';startPinch();return;}
  var hit=e.target.closest('.hit');
  if(S.msel){
    if(nd)drag={t:'mtap',id:nd.dataset.id,sx:e.clientX,sy:e.clientY,moved:false};
    else drag={t:'marq',sx:e.clientX,sy:e.clientY,moved:false,base:Object.assign({},S.multi)};
    return;
  }
  if(nd){var n=node(nd.dataset.id);drag={t:'node',id:n.id,sx:e.clientX,sy:e.clientY,nx:n.x,ny:n.y,moved:false};}
  else if(hit)drag={t:'edge',id:hit.dataset.e,sx:e.clientX,sy:e.clientY,moved:false};
  else drag={t:'pan',sx:e.clientX,sy:e.clientY,vx:S.v.x,vy:S.v.y,moved:false};
});
vp.addEventListener('pointermove',function(e){
  if(ptrs[e.pointerId]){ptrs[e.pointerId].x=e.clientX;ptrs[e.pointerId].y=e.clientY;}
  if(pinch&&Object.keys(ptrs).length>=2){
    var k=Object.keys(ptrs),a=ptrs[k[0]],b=ptrs[k[1]],r=vp.getBoundingClientRect();
    var nk=Math.max(.2,Math.min(2.5,pinch.k*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d)),cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;
    S.v.k=nk;S.v.x=cx-(pinch.cx-pinch.vx)*nk/pinch.k;S.v.y=cy-(pinch.cy-pinch.vy)*nk/pinch.k;applyView();return;
  }
  if(!drag)return;
  var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<6)return;
  if(!drag.moved){drag.moved=true;if(drag.t==='node')pushH();}
  if(drag.t==='marq'){drawMarq(drag,e);return;}
  if(drag.t==='mtap')return;
  if(drag.t==='pan'){S.v.x=drag.vx+dx;S.v.y=drag.vy+dy;applyView();}
  else if(drag.t==='node'){var n=node(drag.id);n.x=Math.round(drag.nx+dx/S.v.k);n.y=Math.round(drag.ny+dy/S.v.k);cl(n);place(els[n.id],n);renderEdges();floatTb();}
});
function up(e){
  delete ptrs[e.pointerId];if(pinch&&Object.keys(ptrs).length<2)pinch=null;
  if(!drag)return;var d=drag;drag=null;
  if(d.t==='mtap'){if(!d.moved){if(S.multi[d.id])delete S.multi[d.id];else S.multi[d.id]=1;renderNodes();updTb();}return;}
  if(d.t==='marq'){$('mq').style.display='none';return;}
  if(d.t==='node'){if(d.moved)save();else tapNode(d.id);}
  else if(d.t==='edge'){if(!d.moved)selectEdge(d.id);}
  else if(!d.moved)clearSel();
}
vp.addEventListener('pointerup',up);
vp.addEventListener('pointercancel',up);
vp.addEventListener('contextmenu',function(e){e.preventDefault();});
vp.addEventListener('wheel',function(e){e.preventDefault();var r=vp.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,S.v.k*(e.deltaY<0?1.1:.9));},{passive:false});
window.addEventListener('resize',function(){applyView();});

/* ---------- ترتيب تلقائي من الجهتين ---------- */
function shiftTree(t,dy){t.n.y+=dy;t.ch.forEach(function(c){shiftTree(c,dy);});}
function layout(){
  var m=M();renderNodes();
  var by={},kids={},hasIn={},seen={},trees=[];
  m.nodes.forEach(function(n){by[n.id]=n;kids[n.id]=[];});
  m.edges.forEach(function(e){if(by[e.a]&&by[e.b]&&e.a!==e.b&&!hasIn[e.b]){kids[e.a].push(e.b);hasIn[e.b]=1;}});
  function build(id){
    seen[id]=1;var t={n:by[id],ch:[],w:0};
    kids[id].forEach(function(c){if(!seen[c])t.ch.push(build(c));});
    t.w=t.ch.length?t.ch.reduce(function(a,c){return a+c.w;},0):1;return t;
  }
  m.nodes.forEach(function(n){if(!hasIn[n.id]&&!seen[n.id])trees.push(build(n.id));});
  m.nodes.forEach(function(n){if(!seen[n.id])trees.push(build(n.id));});
  var cursor=0,GAP=70,VG=18;
  trees.forEach(function(T){
    var rs=size(T.n),acc=0,right=[],left=[],sides,hs=[0,0];
    T.ch.forEach(function(c){if(acc+c.w/2<=T.w/2)right.push(c);else left.push(c);acc+=c.w;});
    sides=[[right,1],[left,-1]];
    sides.forEach(function(p,pi){
      var list=p[0],s=p[1];if(!list.length)return;
      var cw=[];
      (function walk(ts,d){ts.forEach(function(t){cw[d]=Math.max(cw[d]||0,size(t.n).w);walk(t.ch,d+1);});})(list,1);
      var xs=[],edge=rs.w/2,d;
      for(d=1;d<cw.length;d++){xs[d]=edge+GAP+cw[d]/2;edge=xs[d]+cw[d]/2;}
      var lay=function(t,dd,top){
        var h=size(t.n).h;t.n.x=Math.round(s*xs[dd]);
        if(!t.ch.length){t.n.y=top+h/2;return h;}
        var cur=top;t.ch.forEach(function(c){cur+=lay(c,dd+1,cur)+VG;});cur-=VG;
        var span=cur-top;
        if(h>span){var dy=(h-span)/2;t.ch.forEach(function(c){shiftTree(c,dy);});span=h;}
        t.n.y=(t.ch[0].n.y+t.ch[t.ch.length-1].n.y)/2;
        return span;
      };
      var top=0;list.forEach(function(t){top+=lay(t,1,top)+VG;});
      hs[pi]=top-VG;
    });
    var Hm=Math.max(hs[0],hs[1],rs.h),center=cursor+Hm/2;
    T.n.x=0;T.n.y=center;
    sides.forEach(function(p,pi){p[0].forEach(function(t){shiftTree(t,center-hs[pi]/2);});});
    cursor+=Hm+90;
  });
  /* توسيط الناتج على اللوحة ثم قصّه على حدودها */
  var b=bounds(m),oy=(b.y1+b.y2)/2;
  m.nodes.forEach(function(n){n.x=Math.round(n.x);n.y=Math.round(n.y-oy);cl(n);});
}

/* ---------- الخرائط ---------- */
function switchMap(i){
  commitEdit();S.msel=false;S.multi={};$('bms').classList.remove('pri');
  S.cur=i;S.sel=null;S.edge=null;S.link=false;S.pp=false;S.hist=[];S.fut=[];els={};$('nodes').innerHTML='';
  $('ms').value=i;$('nm').value=M().name;renderAll();fit();
}
$('ms').onchange=function(){switchMap(+this.value);};
$('nm').oninput=function(){M().name=this.value||'خريطة';updSel();save();};
$('bnew').onclick=function(){if(S.maps.length>=MAXM)return toast(limitMsg());var m=starter();m.name='خريطة جديدة';S.maps.push(m);buildSel();switchMap(S.maps.length-1);save();};
$('bdm').onclick=function(){ask('حذف الخريطة «'+M().name+'» نهائياً؟',function(){S.maps.splice(S.cur,1);if(!S.maps.length)S.maps.push(starter());buildSel();switchMap(Math.min(S.cur,S.maps.length-1));save();});};
$('bun').onclick=undo;$('bre').onclick=redo;
$('bzi').onclick=function(){zoomAt(vp.clientWidth/2,vp.clientHeight/2,S.v.k*1.2);};
$('bzo').onclick=function(){zoomAt(vp.clientWidth/2,vp.clientHeight/2,S.v.k/1.2);};
$('bfit').onclick=fit;
$('blay').onclick=function(){commitEdit();pushH();layout();renderAll();fit();save();};
$('badd').onclick=function(){exitMulti();addFree();};
$('bai').onclick=openAI;
$('bex').onclick=openExport;
$('bpub').onclick=openPublish;
$('bms').onclick=toggleMulti;
$('bbg').onclick=openBg;
$('bth').onclick=function(){
  S.theme=S.theme==='light'?'cream':S.theme==='cream'?'dark':'light';
  try{localStorage.setItem('site_theme',S.theme);localStorage.setItem('mmtheme',dk()?'dark':'light');}catch(e){}
  applyTheme();renderAll();
};

/* ---------- الذكاء الاصطناعي ---------- */
function fromTree(t){
  if(S.maps.length>=MAXM)return toast(limitMsg());
  var m={id:uid(),name:t.t,nodes:[],edges:[]},rs=lvl(0,0,0),root={id:uid(),x:0,y:0,t:t.t,c:rs.c,s:rs.s,f:rs.f};
  m.nodes.push(root);
  function walk(x,pid,d,i,pc){
    var st=lvl(d,i,pc),n={id:uid(),x:0,y:0,t:x.t,c:st.c,s:st.s,f:st.f};
    m.nodes.push(n);m.edges.push({id:uid(),a:pid,b:n.id});
    (x.children||[]).forEach(function(k,j){walk(k,n.id,d+1,j,n.c);});
  }
  (t.children||[]).forEach(function(c,i){walk(c,root.id,1,i,0);});
  S.maps.push(m);buildSel();switchMap(S.maps.length-1);layout();renderAll();fit();save();
}
function openAI(){
  commitEdit();
  var src=S.src?('📎 المصدر: '+esc(S.src.name)+' ('+S.src.len+' حرف)'):'⚠️ لا يوجد ملف. أرسل ملفاً للبوت ثم اكتب /mind رداً عليه، أو ألصق نصاً أدناه';
  modal('<h3>✨ الذكاء الاصطناعي</h3><p class="mut">'+src+'</p>'+
    '<label>على ماذا يركز؟ (اكتب توجيهك هنا)</label>'+
    '<textarea id="af" rows="3" placeholder="مثال: ركز على العلاج والمضاعفات فقط"></textarea>'+
    '<label>أو ألصق نصاً بدل الملف (اختياري)</label><textarea id="at" rows="3"></textarea>'+
    '<label>اللغة</label><select id="al"><option value="auto">لغة الدرس</option><option value="ar">العربية</option><option value="fr">Français</option></select>'+
    '<div class="row"><button class="db ai" id="ago">توليد الخريطة</button><button class="db" id="acx">إلغاء</button></div>');
  $('acx').onclick=closeModal;
  $('ago').onclick=function(){
    var b=this,label=b.textContent;b.disabled=true;b.textContent='⏳ جاري العمل…';
    var d={focus:$('af').value.trim(),text:$('at').value.trim(),lang:$('al').value};
    api('gen',d).then(function(r){closeModal();fromTree(r.tree);toast('✅ تم إنشاء الخريطة');})
      .catch(function(e){b.disabled=false;b.textContent=label;toast(e.msg||errMsg(e));});
  };
}

/* ---------- التصدير (تنزيل مباشر في المتصفح) ---------- */
function shapePath(g,x,y,w,h,sh){
  g.beginPath();
  if(sh===2){g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,Math.PI*2);return;}
  var lim=Math.min(w,h)/2,r=(RAD[sh]||RAD[0]).map(function(v){return Math.min(v,lim);});
  g.moveTo(x+r[0],y);g.lineTo(x+w-r[1],y);g.arcTo(x+w,y,x+w,y+r[1],r[1]);
  g.lineTo(x+w,y+h-r[2]);g.arcTo(x+w,y+h,x+w-r[2],y+h,r[2]);
  g.lineTo(x+r[3],y+h);g.arcTo(x,y+h,x,y+h-r[3],r[3]);
  g.lineTo(x,y+r[0]);g.arcTo(x,y,x+r[0],y,r[0]);g.closePath();
}
function wrap(g,t,w){var ws=t.split(' '),ls=[],cur='';ws.forEach(function(x){var tt=cur?cur+' '+x:x;if(g.measureText(tt).width>w&&cur){ls.push(cur);cur=x;}else cur=tt;});if(cur)ls.push(cur);return ls;}
function nodeLines(g,n,w,mkw){
  var ls=n.ls||0,out=[],i=0;
  String(n.t).split('\n').forEach(function(l){
    if(ls&&!l.trim())return;
    if(ls)i++;
    var rtl=isAr(l),mk=ls?(ls===2?i+'.':LMK[ls]):'';
    var ws=wrap(g,l,w-(ls?mkw:0));
    if(!ws.length)ws=[''];
    ws.forEach(function(x,j){out.push({t:x,mk:j===0?mk:'',rtl:rtl});});
  });
  return out;
}
function boardBg(){return S.bg[bk()]||UI[S.theme].bg;}
function drawPng(m,imgs,max){
  if(!m.nodes.length)return null;
  var u=UI[S.theme],pal=P(),b=bounds(m),P0=60,W=b.x2-b.x1+2*P0,H=b.y2-b.y1+2*P0,sc=Math.min(2,(max||4096)/Math.max(W,H));
  var cv=document.createElement('canvas');cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);
  var g=cv.getContext('2d');g.scale(sc,sc);g.fillStyle=boardBg();g.fillRect(0,0,W,H);g.translate(P0-b.x1,P0-b.y1);
  var by={};m.nodes.forEach(function(n){by[n.id]=n;});
  m.edges.forEach(function(e){
    var a=by[e.a],c=by[e.b];if(!a||!c)return;
    var q=geom(a,c),col=pal[c.c||0],sh=e.sh||0,sw=EW[e.w==null?1:e.w]||2.5;
    g.beginPath();g.moveTo(q.x1,q.y1);
    if(sh===1)g.lineTo(q.x2,q.y2);
    else if(sh===2){
      if(q.h){var mx=(q.x1+q.x2)/2;g.lineTo(mx,q.y1);g.lineTo(mx,q.y2);g.lineTo(q.x2,q.y2);}
      else{var my=(q.y1+q.y2)/2;g.lineTo(q.x1,my);g.lineTo(q.x2,my);g.lineTo(q.x2,q.y2);}
    }else g.bezierCurveTo(q.c1x,q.c1y,q.c2x,q.c2y,q.x2,q.y2);
    g.strokeStyle=col;g.lineWidth=sw;g.lineCap='round';g.lineJoin='round';g.setLineDash(dashOf(e.st||0,sw));g.stroke();g.setLineDash([]);
    if(e.ar!==0){
      var an=edgeAngle(q,sh);g.beginPath();g.moveTo(q.x2,q.y2);
      g.lineTo(q.x2-12*Math.cos(an-.4),q.y2-12*Math.sin(an-.4));g.lineTo(q.x2-12*Math.cos(an+.4),q.y2-12*Math.sin(an+.4));g.closePath();g.fillStyle=col;g.fill();
    }
  });
  m.nodes.forEach(function(n){
    var s=size(n),x=n.x-s.w/2,y=n.y-s.h/2,st=nstyle(n),sh=n.s||0,z=nodeZ(n),pd=PAD[sh]||PAD[0];
    shapePath(g,x,y,s.w,s.h,sh);g.fillStyle=st.bg;g.fill();g.lineWidth=2;g.strokeStyle=st.bd;g.stroke();
    g.font='600 '+(15*z)+'px '+FONT;g.fillStyle=st.fg;g.textBaseline='middle';
    var ls=n.ls||0,al=n.al||0;
    var padH=Math.round(pd[1]*z)+2,lh=23.25*z;
    var mkw=ls?g.measureText(ls===2?'00.':'•').width+7:0;
    var lines=nodeLines(g,n,s.w-2*padH,mkw),y0=n.y-(lines.length-1)*lh/2;
    var im=imgs&&imgs[n.id];
    if(im){
      var dm=imgDim(n),top=y+Math.round(pd[0]*z)+2;
      g.save();g.beginPath();g.rect(n.x-dm.w/2,top,dm.w,dm.h);g.clip();g.drawImage(im,n.x-dm.w/2,top,dm.w,dm.h);g.restore();
      y0=top+dm.h+6+lh/2;
    }
    var Lx=n.x-s.w/2+padH,Rx=n.x+s.w/2-padH;
    lines.forEach(function(q,i){
      var yy=y0+i*lh,tw=g.measureText(q.t).width,bw=tw+(ls?mkw:0),bl;
      if(al===0)bl=n.x-bw/2;
      else bl=((al===1&&q.rtl)||(al===2&&!q.rtl))?Rx-bw:Lx;
      g.direction=q.rtl?'rtl':'ltr';
      if(q.rtl){
        var right=bl+bw;g.textAlign='right';
        if(q.mk)g.fillText(q.mk,right,yy);
        g.fillText(q.t,right-(ls?mkw:0),yy);
      }else{
        g.textAlign='left';
        if(q.mk)g.fillText(q.mk,bl,yy);
        g.fillText(q.t,bl+(ls?mkw:0),yy);
      }
    });
  });
  /* العلامة المائية */
  g.setTransform(sc,0,0,sc,0,0);g.direction='ltr';g.textAlign='right';g.textBaseline='alphabetic';
  g.font='700 22px '+FONT;g.globalAlpha=.45;g.fillStyle=u.ink;g.fillText('sinusale',W-24,H-22);g.globalAlpha=1;
  return cv;
}
function makePdf(jpg,w,h){
  var parts=[],off=[],len=0;
  function add(x){var s=typeof x==='string';parts.push(x);len+=s?x.length:x.size;}
  function obj(n,body){off[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n');}
  add('%PDF-1.4\n');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');
  obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
  obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+w+' '+h+']/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>');
  off[4]=len;
  add('4 0 obj\n<</Type/XObject/Subtype/Image/Width '+w+'/Height '+h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.size+'>>\nstream\n');
  add(jpg);add('\nendstream\nendobj\n');
  var c='q '+w+' 0 0 '+h+' 0 0 cm /I Do Q';
  obj(5,'<</Length '+c.length+'>>\nstream\n'+c+'\nendstream');
  var x=len,t='xref\n0 6\n0000000000 65535 f \n';
  for(var i=1;i<6;i++)t+=('000000000'+off[i]).slice(-10)+' 00000 n \n';
  add(t+'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'});
}
function fileName(n){return (String(n||'').replace(/[\\\/:*?"<>|]+/g,'-').trim()||'mindmap')+'-sinusale';}
/* داخل تلجرام: إرسال إلى المحادثة (الـ WebView لا يسمح بالتنزيل). في المتصفح: تنزيل مباشر */
function upload(fmt,name,blob){
  if(!TG){
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fileName(name)+'.'+fmt;
    document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);
    return Promise.resolve();
  }
  return fetch('/api/mm-file?fmt='+fmt+'&name='+encodeURIComponent(name),{method:'POST',headers:{'x-init-data':encodeURIComponent(INIT),'authorization':'Bearer '+TOK},body:blob})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
var exporting=false;
function exportMap(fmt){
  if(exporting){toast('⏳ انتظر قليلاً');return;}
  commitEdit();var m=M();
  closeModal();
  if(!m.nodes.length){toast('الخريطة فارغة');return;}
  exporting=true;toast(TG?'⏳ جاري الإرسال إلى المحادثة…':'⏳ جاري تجهيز الملف…');
  function ok(){exporting=false;toast(TG?'✅ وصلك الملف في محادثة البوت':'✅ تم التنزيل');}
  function fail(e){exporting=false;if(e&&e.msg)toast('تعذر التنفيذ: '+e.msg);else toast(errMsg(e));}
  if(fmt==='json'){
    var o=JSON.parse(JSON.stringify(m));o.watermark='sinusale';
    return upload('json',m.name,new Blob([JSON.stringify(o,null,1)],{type:'application/json'})).then(ok,fail);
  }
  var imgs={},pend=m.nodes.filter(function(n){return n.im;}),left=pend.length;
  var sizes=[4096,2800,1800];
  function send(i){
    function next(e){if(i<sizes.length-1&&!(e&&e.err))send(i+1);else fail(e);}
    var cv;
    try{
      cv=drawPng(m,imgs,sizes[i]);
      cv.toBlob(function(b){
        if(!b)return next();
        var file=fmt==='pdf'?makePdf(b,cv.width,cv.height):b;
        upload(fmt,m.name,file).then(ok,next);
      },fmt==='pdf'?'image/jpeg':'image/png',0.92);
    }catch(e){next();}
  }
  if(!left)return send(0);
  pend.forEach(function(n){
    var im=new Image();
    im.onload=function(){imgs[n.id]=im;if(--left===0)send(0);};
    im.onerror=function(){if(--left===0)send(0);};
    im.src=n.im;
  });
}
function openExport(){
  modal('<h3>⬇️ تنزيل «'+esc(M().name)+'»</h3><p class="mut">'+(TG?'يُرسل الملف إلى محادثتك مع البوت':'يُنزَّل الملف مباشرة على جهازك')+' • عليه علامة sinusale</p>'+
   '<div class="col1"><button class="db pri" id="ep">🖼 صورة PNG</button><button class="db" id="ef">📄 ملف PDF</button><button class="db" id="ej">💾 نسخة JSON</button><button class="db" id="ec">إلغاء</button></div>');
  $('ep').onclick=function(){exportMap('png');};$('ef').onclick=function(){exportMap('pdf');};$('ej').onclick=function(){exportMap('json');};$('ec').onclick=closeModal;
}

/* ---------- نشر الخريطة في Feed ---------- */
var MM_SB='https://rnuwvxwvmzcvwprpjuxo.supabase.co/rest/v1/',MM_SK='sb_publishable_EsQuILnSF3J_MgTCyQZDQw_p2dzzKrq';
function mmSb(p){return fetch(MM_SB+p,{headers:{apikey:MM_SK}}).then(function(r){if(!r.ok)throw 0;return r.json();});}
var pubCache={facs:null,subjs:{},less:{}};
function openPublish(){
  commitEdit();var m=M();
  if(!m.nodes.length){toast('الخريطة فارغة');return;}
  modal('<h3>🌍 نشر الخريطة في Feed</h3>'+
    '<div class="col1" style="gap:8px;text-align:start">'+
    '<input id="ptit" type="text" maxlength="200" placeholder="عنوان الخريطة…" value="'+esc(m.name||'')+'" style="width:100%;padding:8px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit">'+
    '<div style="display:flex;gap:6px"><button class="db pri" id="pmFree" style="flex:1">حر (بعنوان)</button><button class="db" id="pmLink" style="flex:1">ربط بدرس</button></div>'+
    '<div id="pFbox" style="display:none;flex-direction:column;gap:6px">'+
      '<select id="pFac" style="width:100%;padding:7px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit"></select>'+
      '<select id="pDept" disabled style="width:100%;padding:7px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit"></select>'+
      '<select id="pSubj" disabled style="width:100%;padding:7px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit"></select>'+
      '<select id="pLes" disabled style="width:100%;padding:7px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit"></select>'+
    '</div>'+
    '<div style="display:flex;gap:8px;margin-top:4px"><button class="db pri" id="pGo" style="flex:1">نشر الآن</button><button class="db" id="pNo">إلغاء</button></div>'+
    '</div>');
  var linked=false;
  $('pNo').onclick=closeModal;
  $('pmFree').onclick=function(){linked=false;$('pmFree').classList.add('pri');$('pmLink').classList.remove('pri');$('pFbox').style.display='none';};
  $('pmLink').onclick=function(){
    linked=true;$('pmLink').classList.add('pri');$('pmFree').classList.remove('pri');$('pFbox').style.display='flex';
    var fSel=$('pFac');
    function fillF(list){
      fSel.innerHTML='<option value="">اختر الكلية…</option>';
      list.forEach(function(f){var o=document.createElement('option');o.value=f.id;o.textContent=f.name_ar||f.name_fr||f.name_en;o.dataset.years=f.years_count||6;fSel.appendChild(o);});
    }
    if(pubCache.facs)fillF(pubCache.facs);
    else mmSb('faculties?select=id,name_ar,name_fr,name_en,years_count&order=sort_order.asc').then(function(r){pubCache.facs=r||[];fillF(pubCache.facs);}).catch(function(){});
  };
  $('pFac').onchange=function(){
    var o=$('pFac').options[$('pFac').selectedIndex],yrs=Number(o&&o.dataset.years)||6,dSel=$('pDept');
    dSel.innerHTML='<option value="">اختر السنة…</option>';
    ['first','second','third','fourth','fifth','sixth'].slice(0,yrs).forEach(function(d,i){
      var op=document.createElement('option');op.value=d;op.textContent=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i];dSel.appendChild(op);
    });
    dSel.disabled=!$('pFac').value;$('pSubj').disabled=true;$('pLes').disabled=true;
  };
  $('pDept').onchange=function(){
    var fid=$('pFac').value,dept=$('pDept').value,sSel=$('pSubj');
    if(!fid||!dept){sSel.disabled=true;return;}
    var key=fid+':'+dept;
    function fillS(list){sSel.innerHTML='<option value="">اختر المادة…</option>';list.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;sSel.appendChild(o);});sSel.disabled=false;$('pLes').disabled=true;}
    if(pubCache.subjs[key])fillS(pubCache.subjs[key]);
    else mmSb('subjects?select=id,name&faculty_id=eq.'+encodeURIComponent(fid)+'&department=eq.'+encodeURIComponent(dept)+'&order=name.asc').then(function(r){pubCache.subjs[key]=r||[];fillS(pubCache.subjs[key]);}).catch(function(){});
  };
  $('pSubj').onchange=function(){
    var sid=$('pSubj').value,lSel=$('pLes');
    if(!sid){lSel.disabled=true;return;}
    function fillL(list){lSel.innerHTML='<option value="">اختر الدرس…</option>';list.forEach(function(l){var o=document.createElement('option');o.value=l.id;o.textContent=l.name;lSel.appendChild(o);});lSel.disabled=false;}
    if(pubCache.less[sid])fillL(pubCache.less[sid]);
    else mmSb('lessons?select=id,name&subject_id=eq.'+encodeURIComponent(sid)+'&order=sort_order.asc,name.asc').then(function(r){pubCache.less[sid]=r||[];fillL(pubCache.less[sid]);}).catch(function(){});
  };
  $('pGo').onclick=function(){
    var title=String($('ptit').value||'').trim();
    if(!title){toast('اكتب عنواناً للخريطة');$('ptit').focus();return;}
    var tok=TOK||(function(){try{return localStorage.getItem('tok')||'';}catch(e){return '';}})();
    var photo=(function(){try{return localStorage.getItem('uphoto')||'';}catch(e){return '';}})();
    var fid=linked?$('pFac').value:'',fname=fid?$('pFac').options[$('pFac').selectedIndex].textContent:'';
    var dept=linked?$('pDept').value:'';
    var sid=linked?$('pSubj').value:'',sname=sid?$('pSubj').options[$('pSubj').selectedIndex].textContent:'';
    var lid=linked?$('pLes').value:'',lname=lid?$('pLes').options[$('pLes').selectedIndex].textContent:'';
    $('pGo').disabled=true;$('pGo').textContent='⏳ جارٍ النشر…';
    var imgs={},pend=m.nodes.filter(function(n){return n.im;}),left=pend.length;
    function renderAndSend(){
      var cv=drawPng(m,imgs,2200);
      cv.toBlob(function(blob){
        if(!blob){$('pGo').disabled=false;$('pGo').textContent='نشر الآن';return toast('تعذر تجهيز الصورة');}
        var fd=new FormData();fd.append('file',blob,(m.name||'mindmap')+'.png');
        fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+tok},body:fd})
        .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});})
        .then(function(file){
          var ch={},indeg={};
          m.nodes.forEach(function(n){ch[n.id]=[];indeg[n.id]=0;});
          (m.edges||[]).forEach(function(e){if(ch[e.a]&&indeg[e.b]!==undefined){ch[e.a].push(e.b);indeg[e.b]++;}});
          var byId={};m.nodes.forEach(function(n){byId[n.id]=n;});
          var roots=m.nodes.filter(function(n){return !indeg[n.id];});
          if(!roots.length&&m.nodes.length)roots=[m.nodes[0]];
          var seen={};
          function buildTree(ids,pref){
            var out='';
            ids.forEach(function(id,idx){
              if(seen[id]||!byId[id])return;
              seen[id]=1;
              var num=pref?(pref+'.'+(idx+1)):String(idx+1);
              var kids=(ch[id]||[]).filter(function(k){return !seen[k];});
              out+='<li class="mm-li"><div class="mm-node"><span class="mm-num">'+num+'</span><span class="mm-txt" dir="auto">'+esc(byId[id].t||'')+'</span></div>'+(kids.length?'<ol class="mm-sub">'+buildTree(kids,num)+'</ol>':'')+'</li>';
            });
            return out;
          }
          var html='<ol class="mm-tree">'+buildTree(roots.map(function(r){return r.id;}),'');
          var rest=m.nodes.filter(function(n){return !seen[n.id];}).map(function(n){return n.id;});
          if(rest.length)html+=buildTree(rest,'+');
          html+='</ol>';
          return fetch('/api/ws',{
            method:'POST',
            headers:{'content-type':'application/json',authorization:'Bearer '+tok},
            body:JSON.stringify({
              act:'save',title:title,content:html,kind:'mindmap',cover:file.url,files:[file],
              is_public:1,faculty_id:fid,faculty_name:fname,dept:dept,subject_id:sid,subject_name:sname,lesson_id:lid,lesson_name:lname,photo:photo
            })
          }).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
        })
        .then(function(){closeModal();toast('✅ تم نشر الخريطة في Feed');})
        .catch(function(){$('pGo').disabled=false;$('pGo').textContent='نشر الآن';toast('تعذر النشر ⚠️');});
      },'image/png',0.9);
    }
    if(!left)return renderAndSend();
    pend.forEach(function(n){
      var im=new Image();
      im.onload=function(){imgs[n.id]=im;if(--left===0)renderAndSend();};
      im.onerror=function(){if(--left===0)renderAndSend();};
      im.src=n.im;
    });
  };
}

/* ---------- التحديد المتعدد ---------- */
function toggleMulti(){
  commitEdit();
  S.msel=!S.msel;S.multi={};S.sel=null;S.edge=null;S.link=false;S.pp=false;
  $('bms').classList.toggle('pri',S.msel);
  $('mq').style.display='none';
  renderNodes();renderEdges();updTb();
  if(S.msel)toast('اضغط على العقد أو اسحب مستطيلاً فوقها لتحديدها');
}
function exitMulti(){if(S.msel)toggleMulti();}
function selAll(){M().nodes.forEach(function(n){S.multi[n.id]=1;});renderNodes();updTb();}
function selNone(){S.multi={};renderNodes();updTb();}
function selSubs(){
  Object.keys(S.multi).forEach(function(id){descendants(id).forEach(function(d){S.multi[d]=1;});});
  renderNodes();updTb();
}
function delMulti(){
  var ids=Object.keys(S.multi);
  if(!ids.length){toast('لم تحدد أي عقدة');return;}
  ask('حذف '+ids.length+' عقدة؟',function(){
    var m=M(),ok=S.multi;pushH();
    m.nodes=m.nodes.filter(function(n){return !ok[n.id];});
    m.edges=m.edges.filter(function(e){return !ok[e.a]&&!ok[e.b];});
    S.multi={};renderAll();save();toast('🗑 تم الحذف');
  });
}
function drawMarq(d,e){
  var r=vp.getBoundingClientRect(),mq=$('mq');
  var x1=Math.min(d.sx,e.clientX)-r.left,y1=Math.min(d.sy,e.clientY)-r.top;
  var x2=Math.max(d.sx,e.clientX)-r.left,y2=Math.max(d.sy,e.clientY)-r.top;
  mq.style.display='block';mq.style.left=x1+'px';mq.style.top=y1+'px';
  mq.style.width=(x2-x1)+'px';mq.style.height=(y2-y1)+'px';
  var wx1=(x1-S.v.x)/S.v.k,wy1=(y1-S.v.y)/S.v.k,wx2=(x2-S.v.x)/S.v.k,wy2=(y2-S.v.y)/S.v.k;
  var sel=Object.assign({},d.base);
  M().nodes.forEach(function(n){
    var s=size(n);
    if(n.x+s.w/2>=wx1&&n.x-s.w/2<=wx2&&n.y+s.h/2>=wy1&&n.y-s.h/2<=wy2)sel[n.id]=1;
  });
  S.multi=sel;renderNodes();updTb();
}

/* ---------- لون خلفية اللوحة ---------- */
var BGL=['','#ffffff','#f8f9fa','#fff7e6','#fdecea','#e8f5e9','#e3f2fd','#f3e5f5','#fffde7','#e0f2f1','#fce4ec','#efebe9'];
var BGD=['','#000000','#0d1117','#1a1a2e','#1b2a1f','#2a1b1b','#1b2433','#2b1f33','#262626','#12262b','#2e2a1a','#1f1f2b'];
function applyBg(){
  var c=S.bg[bk()]||'',b=$('board');
  if(!/^#[0-9a-f]{6}$/i.test(c))c='';
  b.style.backgroundColor=c;
}
function setBg(c){
  S.bg[bk()]=c;
  try{localStorage.setItem('mmbg',JSON.stringify(S.bg));}catch(e){}
  applyBg();
}
function openBg(){
  commitEdit();
  var list=dk()?BGD:BGL,cur=S.bg[bk()]||'';
  var h='<h3>🎨 لون خلفية اللوحة</h3><p class="mut">يُحفظ لكل وضع (فاتح / داكن) على جهازك</p><div class="rw" style="margin-top:10px">';
  list.forEach(function(c){h+='<button class="cd'+(cur===c?' on':'')+'" data-bg="'+c+'" style="width:38px;height:38px;background:'+(c||'var(--card)')+'"></button>';});
  h+='</div><label>لون مخصص</label><input type="color" id="bgc" value="'+(cur||(dk()?'#171717':'#ffffff'))+'" style="width:100%;height:42px;border:0;background:none">'+
     '<div class="row"><button class="db" id="bgx">إغلاق</button></div>';
  modal(h);
  $('mdc').querySelectorAll('[data-bg]').forEach(function(b){
    b.onclick=function(){
      setBg(b.dataset.bg);
      $('mdc').querySelectorAll('[data-bg]').forEach(function(x){x.classList.toggle('on',x===b);});
    };
  });
  $('bgc').oninput=function(){
    setBg(this.value);
    $('mdc').querySelectorAll('[data-bg]').forEach(function(x){x.classList.remove('on');});
  };
  $('bgx').onclick=closeModal;
}

window.addEventListener('storage',function(e){
  if((e.key==='site_theme'||e.key==='mmtheme')&&e.newValue){
    var t=e.newValue;if(e.key==='mmtheme'&&localStorage.getItem('site_theme'))return;
    if(t==='light'||t==='cream'||t==='dark'){S.theme=t;applyTheme();if(M())renderAll();}
  }
  if(e.key==='mmbg'&&e.newValue){try{S.bg=JSON.parse(e.newValue);applyBg();}catch(x){}}
});
/* ---------- البداية ---------- */
try{var sb0=JSON.parse(localStorage.getItem('mmbg')||'null');if(sb0){S.bg.light=sb0.light||'';S.bg.dark=sb0.dark||'';}}catch(e){}
applyTheme();
api('load').then(function(r){
  MAXM=r.sub?SUBMAX:10;
  S.maps=(r.maps&&r.maps.length)?r.maps:[starter()];S.src=r.src||null;
  S.maps.forEach(function(m){m.nodes.forEach(cl);});
  lastSaved=JSON.stringify(S.maps);
  buildSel();switchMap(0);
  if(!r.maps||!r.maps.length){save();toast('اضغط مرتين على أي عقدة لتعديلها');}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){renderAll();});
}).catch(function(e){toast(e&&e.msg?e.msg:errMsg(e));});
})();
</script></body></html>`;