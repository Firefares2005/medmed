export const CSS = String.raw`
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c;--fs:14px;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.34,1.56,.64,1)}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%}
body{margin:0;height:100vh;height:100dvh;display:flex;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;font-size:var(--fs);line-height:1.45}
button,input{font:inherit;color:inherit}
button{position:relative;overflow:hidden;cursor:pointer;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 12px;transition:transform .25s var(--spring),border-color .2s,background-color .2s,color .2s,box-shadow .25s,opacity .2s}
button:active:not(:disabled){transform:scale(.96)}
button:focus-visible,input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
button:disabled{opacity:.35;cursor:default}
button.on,button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.rp{position:absolute;border-radius:50%;background:currentColor;opacity:.14;pointer-events:none;transform:scale(0);animation:ripple .55s ease-out forwards}
[hidden]{display:none!important}
[data-still] *,[data-still] *::before,[data-still] *::after{animation:none!important;transition:none!important}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex:none}
aside{width:64px;flex:none;background:var(--side);border-inline-end:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px 8px;transition:width .35s var(--ease)}
aside button{display:flex;align-items:center;justify-content:center;gap:10px;min-width:44px;height:44px;padding:0 12px;white-space:nowrap;animation:up .5s var(--ease) backwards}
aside button:nth-child(2){animation-delay:.05s}aside button:nth-child(3){animation-delay:.1s}aside button:nth-child(4){animation-delay:.15s}aside button:nth-child(5){animation-delay:.2s}aside button:nth-child(6){animation-delay:.25s}
aside svg{transition:transform .35s var(--spring)}
aside span{display:none}
body.wide aside{width:190px;align-items:stretch}
body.wide aside span{display:inline;font-size:14px;animation:fade .4s .1s backwards}
body.wide aside button{justify-content:flex-start}
main{flex:1;min-width:0;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line)}
#title{font-size:17px;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
header .chips{gap:6px;flex-wrap:nowrap;flex:none}
.group{display:flex;gap:2px;border:1px solid var(--line);border-radius:999px;padding:3px}
.group button{border:0;padding:4px 9px;font-size:12px;font-weight:600;display:grid;place-items:center}
.group.big button{padding:6px 14px;font-size:13px}
#panes{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;overflow:auto;display:none;-webkit-overflow-scrolling:touch}
.pane.on{display:block;animation:up .4s var(--ease) backwards}
iframe{width:100%;height:100%;border:0;display:block;animation:fade .5s backwards}
.wrap{max-width:1100px;margin:0 auto;padding:14px 16px 24px}
h1{font-size:22px;line-height:1.2;margin:0;letter-spacing:-.3px;animation:up .45s var(--ease) backwards}
h2{font-size:15px;margin:20px 0 4px}
.hd{display:flex;align-items:baseline;gap:10px;margin:2px 0 2px}
.hd b{font-size:13px}
.sub{font-size:13px;margin-bottom:2px}
.mut{color:var(--mut)}
.chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.chips button{font-size:13px;padding:5px 12px}
.crumbs{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--line);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:12px}
.card{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;text-align:start;border-radius:16px;padding:14px 16px;min-height:84px;font-size:13px;animation:rise .5s var(--ease) backwards;animation-delay:calc(var(--i,0) * 40ms)}
.card.all{border-inline-start:5px solid var(--ink)}
.card.zero{opacity:.5}
.card b{display:block;font-size:16px;line-height:1.3;margin-bottom:2px}
.badge{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;transition:transform .3s var(--spring),background-color .2s,color .2s}
.sk{min-height:84px;border-radius:16px;border:1px solid var(--line);background:linear-gradient(100deg,var(--card) 30%,var(--soft) 50%,var(--card) 70%);background-size:300% 100%;animation:shine 1.3s linear infinite}
.sk.line{min-height:56px;margin-top:12px}
input{width:100%;max-width:360px;display:block;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:9px 12px;margin:8px 0;font-size:14px;transition:border-color .2s,box-shadow .25s}
input:focus{outline:0;border-color:var(--ink);box-shadow:0 0 0 4px var(--soft)}
.tools{display:flex;gap:10px 14px;align-items:center;flex-wrap:wrap;margin:10px 0 2px}
.sbox{position:relative;flex:1 1 260px;max-width:420px}
.sbox>svg{position:absolute;inset-inline-start:13px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--mut);pointer-events:none}
.sbox input{margin:0;max-width:none;height:38px;padding:0 38px;border-radius:999px;-webkit-appearance:none;appearance:none}
.sbox input::-webkit-search-cancel-button{display:none}
.sbox .x{position:absolute;inset-inline-end:5px;top:50%;transform:translateY(-50%);width:28px;height:28px;padding:0;border:0;background:var(--soft);display:grid;place-items:center}
.sbox .x svg{width:13px;height:13px}
.sbox .x:active:not(:disabled){transform:translateY(-50%) scale(.9)}
.yrs{display:flex;align-items:center;gap:6px;margin-inline-start:auto;max-width:100%;overflow-x:auto;scrollbar-width:none}
.yrs::-webkit-scrollbar{display:none}
.yrs>*{flex:none}
.yrs button{font-size:13px;padding:5px 12px}
.none{grid-column:1/-1;padding:18px 0;text-align:center}

/* الهدف والتقدم */
.bar{height:8px;border-radius:999px;background:var(--line);overflow:hidden}
.bar i{display:block;height:100%;background:var(--ink);transition:width .6s var(--ease)}
.goalc{margin-top:12px;border-radius:16px;padding:12px 14px;animation:rise .5s var(--ease) backwards}
.goalc .chips:first-child{justify-content:space-between;border:0;padding:0;font-size:13px}
.goalc .bar{margin:10px 0}
.goalc .chips:last-child{border:0;padding:0;font-size:13px;font-weight:400}
.goalc .chips:empty{display:none}
#statsb>*{margin-top:12px}
.stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.stat{padding:14px}
.stat b{display:block;font-size:26px;line-height:1.2}
.week{display:flex;gap:8px;align-items:flex-end;height:120px;margin-top:12px}
.wd{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;font-size:11px}
.wd i{display:block;width:100%;max-width:30px;border-radius:6px 6px 2px 2px;background:var(--ink);transition:height .6s var(--ease)}
.row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px 12px;padding:12px 0;border-bottom:1px solid var(--line)}
.row .sub{margin:0}

/* الإعدادات */
.sw{width:46px;height:26px;padding:0;flex:none;background:var(--soft)}
.sw::after{content:'';position:absolute;top:3px;inset-inline-start:3px;width:18px;height:18px;border-radius:50%;background:var(--mut);transition:transform .3s var(--spring),background-color .2s}
.sw.on::after{background:var(--bg);transform:translateX(20px)}
[dir=rtl] .sw.on::after{transform:translateX(-20px)}

/* الاختبار */
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;animation:qin .35s var(--ease) backwards}
#quiz.out{animation:qout .22s ease-in forwards}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#tm{flex:none;font-size:12px;font-variant-numeric:tabular-nums}
#star{padding:4px 10px;font-size:15px}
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
.opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card))}
.opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card))}
.opt.ok b{background:var(--ok);color:var(--bg)}
.opt.no b{background:var(--no);color:var(--bg)}
.opt.solid{justify-content:center;font-weight:700}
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
#toast{position:fixed;z-index:40;left:50%;bottom:90px;background:var(--ink);color:var(--bg);border-radius:999px;padding:8px 18px;font-weight:600;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,20px) scale(.9);transition:opacity .25s,transform .35s var(--spring)}
#toast.on{opacity:1;transform:translate(-50%,0) scale(1)}
.fall{position:fixed;z-index:30;top:-14px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall 2s ease-in forwards}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media(hover:hover){
  .card:hover{border-color:var(--mut);transform:translateY(-3px);box-shadow:0 12px 26px -18px rgba(0,0,0,.35)}
  .card:hover .badge{background:var(--ink);color:var(--bg);transform:scale(1.1)}
  .opt:not(.solid):hover{border-color:var(--mut);transform:translateY(-2px)}
  .opt.ok:hover{border-color:var(--ok)!important}.opt.no:hover{border-color:var(--no)!important}
  aside button:hover svg{transform:scale(1.2) rotate(-6deg)}
}
@keyframes ripple{to{transform:scale(1);opacity:0}}
@keyframes fade{from{opacity:0}}
@keyframes up{from{opacity:0;transform:translateY(14px)}}
@keyframes rise{from{opacity:0;transform:translateY(22px) scale(.96)}}
@keyframes slide{from{opacity:0;transform:translateX(var(--x,0))}}
@keyframes shine{from{background-position:100% 0}to{background-position:0 0}}
@keyframes qin{from{opacity:0;transform:translateY(30px)}}
@keyframes qout{to{opacity:0;transform:translateY(30px)}}
@keyframes bump{50%{transform:scale(1.2)}}
@keyframes pop{50%{transform:scale(1.025)}}
@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg);opacity:.2}}

/* الهاتف و Mini App: الشريط الجانبي يصبح شريطاً سفلياً ثابتاً */
@media(max-width:700px){
  body{flex-direction:column}
  main{order:1}
  aside,body.wide aside{order:2;width:100%;flex-direction:row;align-items:center;justify-content:space-around;gap:4px;padding:5px 10px calc(5px + env(safe-area-inset-bottom));border-inline-end:0;border-top:1px solid var(--line)}
  #wide{display:none}
  aside button,body.wide aside button{flex:1;max-width:84px;min-width:0;height:40px;padding:0;justify-content:center;border-color:transparent;background:transparent}
  aside button.on:not(.solid){background:var(--soft);color:var(--ink);border-color:transparent}
  aside button.solid{background:var(--ink);color:var(--bg)}
  aside span,body.wide aside span{display:none}
  header{padding:6px 10px}
  #title{font-size:16px}
  .wrap{padding:10px 12px 16px}
  h1{font-size:20px}
  .grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
  .card{padding:12px;min-height:72px}
  .card b{font-size:15px}
  input{font-size:16px;max-width:none}
  #qb{padding:10px 12px}
  .box{padding:14px}
  .box p{font-size:15px}
  .opt{padding:10px 12px;font-size:14px}
  #toast{bottom:80px}
  .sbox{flex:1 1 100%;max-width:none}
  .yrs{margin-inline-start:0;width:100%}
}
@media(max-width:380px){.grid{grid-template-columns:1fr 1fr}.group button{padding:4px 7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;