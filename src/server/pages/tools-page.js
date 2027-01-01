/* صفحة أدوات الـ AI (استوديو) — ملف مستقل. site-page.js يستورده ويدمجه في الصفحة. */

export const TOOLS_CSS = String.raw`
/* ===== أدوات AI — استوديو ===== */
textarea{font:inherit;color:inherit}
#p-tools.on{display:block;overflow:hidden}
.tl [hidden]{display:none!important}
.tl,.tl *,.tl *::before,.tl *::after{box-sizing:border-box}

/* ---- الشبكة الرئيسية: 3 أعمدة (حاسوب) ---- */
.tl{height:100%;min-height:0;width:100%;max-width:1920px;margin:0 auto;display:grid;gap:14px;padding:14px;position:relative;
  grid-template-columns:var(--wsrc,230px) minmax(0,1fr) var(--wstd,260px);
  grid-template-rows:minmax(0,1fr);
  grid-template-areas:"src out std"}
.rz{display:none}
/* تصفير أي تنسيق عام من الموقع كان يضغط اللوحات */
.tl>.pn{width:auto;max-width:none;min-width:0;height:auto;max-height:none;margin:0;position:relative;inset:auto;transform:none;float:none;flex:none}
.pn{min-height:0;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden;animation:up .45s var(--ease) backwards}
.tl>.pn-src{grid-area:src}
.tl>.pn-out{grid-area:out;animation-delay:.05s}
.tl>.pn-std{grid-area:std;animation-delay:.1s}
.pn-h{display:flex;align-items:center;gap:10px;padding:0 16px;height:56px;flex:none;border-bottom:1px solid var(--line);background:linear-gradient(180deg,var(--soft),var(--card));font-size:14.5px}
.pn-h>svg,.pn-h>span>svg{width:18px;height:18px;flex:none}
.pn-h>span{display:grid;flex:none}
.pn-h b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
.pn-b{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:14px;scrollbar-width:thin}
.tabs{display:none}

/* ---- لوحة المصادر ---- */
.srcbtns{display:grid;grid-template-columns:1fr;gap:8px}
.srcbtns button{display:flex;align-items:center;justify-content:center;gap:9px;height:44px;padding:0 14px;margin:0;width:100%;font-weight:600;font-size:13.5px;border-radius:14px;white-space:nowrap}
.srcbtns svg{width:17px;height:17px;flex:none}
.dz{margin-top:12px;border:2px dashed var(--line);border-radius:16px;padding:18px 12px;text-align:center;font-size:12.5px;line-height:1.7;color:var(--mut)}
.si{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--ink);border-radius:14px;background:var(--soft);margin-top:14px;animation:rise .35s var(--ease) backwards}
.si .ci{width:38px;height:38px;border-radius:11px;background:var(--ink);color:var(--bg);display:grid;place-items:center;flex:none}
.si .ci svg{width:17px;height:17px}
.si .sn{flex:1;min-width:0}
.si .sn b{display:block;font-size:13.5px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.si .sn small{display:block;color:var(--mut);font-size:11.5px;margin-top:2px}
.si .cx{width:28px;height:28px;min-width:28px;padding:0;margin:0;border:0;background:var(--line);display:grid;place-items:center;border-radius:50%}
.si .cx svg{width:12px;height:12px}
.si-empty{margin-top:14px;padding:18px 12px;text-align:center;font-size:12.5px;line-height:1.75;color:var(--mut);background:var(--soft);border-radius:14px}
#txt{display:block;width:100%;min-height:150px;max-height:280px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:14px;padding:10px 12px;font:inherit;font-size:14px;line-height:1.6;margin-top:10px;resize:vertical}
#txt:focus{outline:0;border-color:var(--ink)}

/* ---- لوحة الاستوديو ---- */
.sec{margin-bottom:20px}
.sec:last-child{margin-bottom:4px}
.sec-h{display:flex;align-items:center;gap:8px;margin:0 2px 9px;font-size:12px;font-weight:700;color:var(--mut);letter-spacing:.2px}
.sec-h svg{width:14px;height:14px;flex:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:7px;width:100%;margin:0;text-align:start;min-height:90px;padding:11px;border-radius:16px;border:1px solid var(--line);background:var(--soft);color:var(--ink);box-shadow:none;font:inherit;animation:fade .3s backwards;animation-delay:calc(var(--i,0) * 18ms);transition:transform .25s var(--spring),border-color .2s,background-color .2s}
.tile b{display:block;width:100%;font-size:13px;line-height:1.35;font-weight:700;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.tile small{font-size:10.5px;line-height:1.2;color:var(--mut);direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Menlo,Consolas,monospace;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .rq{position:absolute;top:10px;inset-inline-end:10px}
.tile.lock{opacity:.6}
.ri{width:32px;height:32px;flex:none;border-radius:10px;background:var(--card);border:1px solid var(--line);display:grid;place-items:center;transition:transform .3s var(--spring)}
.ri svg{width:16px;height:16px}
.rq{color:var(--mut);display:grid}
.rq svg{width:13px;height:13px}

/* ---- المنتصف ---- */
.osrc{display:inline-flex;align-items:center;gap:6px;max-width:220px;height:30px;padding:0 11px;margin:0;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:12px;font-weight:600}
.osrc svg{width:13px;height:13px;flex:none}
.osrc span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pn-out .pn-h #clr{flex:none;width:34px;height:34px;min-width:34px;padding:0;margin:0;display:grid;place-items:center;border-radius:50%}
.pn-out .pn-h #clr svg{width:16px;height:16px}
.tbody{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:20px 18px 10px}
.tl.empty .tbody{display:flex;align-items:center;justify-content:center}
.hero{width:100%;text-align:center;max-width:560px;margin:0 auto;padding:10px;animation:up .5s var(--ease) backwards}
.tl:not(.empty) .hero{display:none}
.hero .lg{width:60px;height:60px;margin:0 auto 16px;border-radius:50%;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center}
.hero .lg svg{width:26px;height:26px}
.hero h1{font-size:30px;letter-spacing:-.5px;line-height:1.25;margin:0}
.hero p{margin:10px auto 0;font-size:14.5px;line-height:1.7;max-width:460px}
.starts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:20px}
.starts button{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 20px;margin:0;font-weight:600;font-size:13.5px;border-radius:999px}
.starts svg{width:16px;height:16px}
.tl-dock{flex:none;width:100%;padding:10px 14px 14px;border-top:1px solid var(--line);background:var(--card)}
.comp{position:relative;max-width:960px;margin:0 auto;background:var(--soft);border:1px solid var(--line);border-radius:22px;padding:8px 10px;transition:border-color .25s,box-shadow .3s}
.comp:focus-within{border-color:var(--mut);box-shadow:0 12px 30px -22px rgba(0,0,0,.45)}
#pend{display:flex;gap:6px;flex-wrap:wrap;padding:0 2px 6px}
.att{display:inline-flex;align-items:center;gap:6px;max-width:100%;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:3px;padding-inline-start:10px;font-size:12.5px;font-weight:600;animation:rise .35s var(--ease) backwards}
.att .ci{display:grid}
.att .ci svg{width:14px;height:14px}
.att .cn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}
.att .cx{width:20px;height:20px;min-width:20px;padding:0;margin:0;border:0;background:var(--line);display:grid;place-items:center;border-radius:50%}
.att .cx svg{width:11px;height:11px}
#say{display:block;width:100%;border:0;background:transparent;color:var(--ink);font:inherit;font-size:15px;line-height:1.5;resize:none;padding:6px 8px;min-height:34px;max-height:160px;overflow-y:auto}
#say:focus{outline:0}
#say::placeholder{color:var(--mut)}
.crow{display:flex;align-items:center;gap:6px;margin-top:4px}
.crow .sp{flex:1}
.crow button{width:38px;height:38px;min-width:38px;padding:0;margin:0;display:grid;place-items:center;border-radius:50%}
.crow button svg{width:18px;height:18px}
#mic.on{background:var(--no);border-color:var(--no);color:#fff;animation:pulse 1.2s infinite}
[dir=rtl] #send svg{transform:scaleX(-1)}

/* ---- المحادثة ---- */
#feed{max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:18px;padding-bottom:10px}
#feed:empty{display:none}
.msg{line-height:1.7;font-size:15px;animation:up .35s var(--ease) backwards;min-width:0}
.msg.me{align-self:flex-end;max-width:85%;background:var(--ink);color:var(--bg);border-radius:18px;border-end-end-radius:6px;padding:9px 15px;font-weight:600;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.msg.plain{align-self:stretch;padding:2px 4px}
.msg.plain .pa{display:flex;gap:4px;margin-top:6px}
.msg.plain .pa button{width:30px;height:30px;padding:0;margin:0;border:0;background:transparent;display:grid;place-items:center;border-radius:50%;color:var(--mut)}
.msg.plain .pa button:hover{background:var(--soft);color:var(--ink)}
.msg.plain .pa button svg{width:15px;height:15px}
.dots{display:inline-flex;gap:4px;margin-inline-end:8px;vertical-align:middle}
.dots i{width:6px;height:6px;border-radius:50%;background:var(--mut);animation:dot 1s infinite ease-in-out}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}

/* ---- بطاقة المخرجات ---- */
.art{align-self:stretch;background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 14px 34px -28px rgba(0,0,0,.5);animation:rise .45s var(--ease) backwards;white-space:normal;word-wrap:break-word}
.art-h{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,var(--soft),var(--card))}
.art-i{width:38px;height:38px;border-radius:12px;background:var(--ink);color:var(--bg);display:grid;place-items:center;flex:none}
.art-i svg{width:18px;height:18px}
.art-t{flex:1;min-width:0}
.art-t b{display:block;font-size:14.5px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.art-t small{display:block;color:var(--mut);font-size:12px;line-height:1.4;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.art-a{display:flex;align-items:center;gap:2px;flex:none}
.art-a button{width:34px;height:34px;padding:0;margin:0;border:0;background:transparent;color:var(--ink);display:grid;place-items:center;border-radius:50%}
.art-a button:hover{background:var(--line)}
.art-a button svg{width:16px;height:16px}
.art-b{padding:16px 18px;position:relative;font-size:15px;line-height:1.8}
.art-b.clamp{max-height:380px;overflow:hidden}
.art-b.clamp::after{content:'';position:absolute;inset:auto 0 0 0;height:110px;background:linear-gradient(transparent,var(--card));pointer-events:none}
.art-more{display:flex;justify-content:center;padding:0 14px 14px;margin-top:-4px;position:relative;z-index:1}
.art-more button{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 16px;margin:0;border-radius:999px;font-size:12.5px;font-weight:700;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:0 8px 20px -14px rgba(0,0,0,.5)}
.art-more svg{width:15px;height:15px}
.art-f{display:flex;align-items:center;gap:12px;padding:10px 14px;border-top:1px solid var(--line);background:var(--soft)}
.art-fl{flex:none;font-size:12px;font-weight:700;color:var(--mut);white-space:nowrap}
.art-fr{flex:1;min-width:0;display:flex;gap:6px;flex-wrap:wrap}
.fu{flex:none;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;margin:0;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:12.5px;font-weight:600;white-space:nowrap;box-shadow:none;transition:border-color .2s,transform .2s var(--spring)}
.fu svg{width:15px;height:15px;flex:none}
.art-m{padding:14px 14px 0}
.art-m img{display:block;max-width:100%;border-radius:14px;border:1px solid var(--line);cursor:zoom-in}
.art-file{display:flex;align-items:center;gap:12px;margin:14px;padding:13px 14px;border:1px dashed var(--mut);border-radius:14px;color:inherit;text-decoration:none;font-weight:600;transition:background-color .2s,border-color .2s}
.art-file svg{width:18px;height:18px;flex:none}
.art-file:hover{background:var(--soft);border-color:var(--ink)}
.art-file span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.art.ghost .art-b{padding-top:10px}
.art .gl{min-height:14px;height:14px;margin:10px 0;border-radius:8px}
.art .gl.s{width:55%}.art .gl.m{width:80%}
.art.note .art-i{background:var(--soft);color:var(--ink);border:1px solid var(--line)}
.art.note .art-f{background:var(--card)}
.art.note .art-f button{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 16px;margin:0;border-radius:999px;font-size:13px;font-weight:600}
.art.note .art-f svg{width:15px;height:15px}

/* أزرار البوت (callbacks) */
.tl .kbd{display:flex;flex-wrap:wrap;gap:6px;margin:0}
.art>.kbd{padding:12px 14px;border-top:1px solid var(--line)}
.plain>.kbd{padding:8px 0 0}
.tl .kbd button{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 14px;margin:0;border-radius:999px;font-size:13px;font-weight:600;line-height:1.3;text-align:center;border:1px solid var(--line);background:var(--soft);color:var(--ink);max-width:100%;white-space:normal}

/* ---- تنسيق النص ---- */
.md>*:first-child{margin-top:0}
.md>*:last-child{margin-bottom:0}
.md h2{font-size:19px;margin:22px 0 8px;line-height:1.4}
.md h3{font-size:16.5px;margin:18px 0 6px;line-height:1.4}
.md h4,.md h5{font-size:15px;margin:14px 0 6px;color:var(--mut)}
.md p{margin:0 0 10px}
.md ul,.md ol{margin:0 0 12px;padding-inline-start:24px}
.md li{margin:4px 0}
.md hr{border:0;border-top:1px solid var(--line);margin:18px 0}
.md blockquote{margin:0 0 12px;padding:9px 14px;border-inline-start:4px solid var(--ink);background:var(--soft);border-radius:8px}
.md code{background:var(--soft);border:1px solid var(--line);border-radius:6px;padding:1px 6px;font-size:.88em;font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr;unicode-bidi:isolate}
.md pre{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px;overflow-x:auto;direction:ltr;text-align:left;margin:0 0 12px}
.md pre code{border:0;padding:0;background:transparent}
.tbl{overflow-x:auto;margin:0 0 14px;border:1px solid var(--line);border-radius:12px}
.md table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.6}
.md th,.md td{padding:9px 12px;text-align:start;border-bottom:1px solid var(--line);vertical-align:top}
.md th{background:var(--soft);font-weight:700;white-space:nowrap}
.md tr:last-child td{border-bottom:0}
.md tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--soft) 55%,transparent)}

/* ---- الأسئلة ---- */
.qz .art-a{gap:4px}
.qz-pr{height:4px;background:var(--line)}
.qz-pr i{display:block;height:100%;background:var(--ink);transition:width .5s var(--ease)}
.qz-b{padding:16px 16px 6px}
.qz-tag{margin-bottom:10px}
.qz-q{font-size:16.5px;font-weight:700;line-height:1.7;margin:0 0 12px;white-space:pre-wrap}
.qz-o{display:flex;align-items:center;gap:12px;width:100%;text-align:start;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:11px 14px;margin:8px 0 0;font-size:14.5px;line-height:1.55;box-shadow:none}
.qz-o b{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--soft);font-size:13px;transition:background-color .2s,color .2s,transform .3s var(--spring)}
.qz-o span{flex:1;min-width:0}
.qz-o em{font-style:normal;font-weight:700;flex:none}
.qz-o.sel{border-color:var(--ink)}
.qz-o.sel b{background:var(--ink);color:var(--bg);transform:scale(1.1)}
.qz-o.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card));animation:pop .45s var(--spring)}
.qz-o.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card));animation:shake .45s}
.qz-o.ok b{background:var(--ok);color:var(--bg)}
.qz-o.no b{background:var(--no);color:var(--bg)}
.qz-done .qz-o:not(.ok):not(.no):not(.sel){opacity:.5}
.qz-why{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--soft);border:1px solid var(--line);font-size:14px;line-height:1.75;white-space:pre-wrap;animation:up .4s var(--ease) backwards}
.qz-why b{display:block;margin-bottom:4px;font-size:13px}
.qz-nav{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px 14px}
.qz-nav button{height:38px;padding:0 18px;margin:0;border-radius:999px;font-weight:600}
.qz-nav .mut{font-size:12.5px}
.qz-res{text-align:center;padding:22px 16px 8px}
.qz-ring{width:132px;height:132px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center;background:conic-gradient(var(--ink) calc(var(--p) * 1%),var(--soft) 0)}
.qz-ring span{width:106px;height:106px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-size:28px;font-weight:700}
.qz-acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:6px 16px 18px}
.qz-acts button{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 16px;margin:0;border-radius:999px;font-weight:600;font-size:13px}
.qz-acts svg{width:15px;height:15px}

/* احتفال */
.cfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}
@keyframes qzbuzz{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
.art.buzz{animation:qzbuzz .35s}

/* ملء الشاشة */
.tmodal{position:fixed;inset:0;z-index:25;background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:stretch;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px 16px;animation:fade .25s backwards}
.tm-in{width:100%;max-width:880px;background:var(--card);border:1px solid var(--line);border-radius:22px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 60px -30px rgba(0,0,0,.5);animation:rise .35s var(--ease) backwards}
.tm-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line);background:var(--soft)}
.tm-h b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px}
.tm-h button{width:36px;height:36px;min-width:36px;padding:0;margin:0;display:grid;place-items:center;border-radius:50%}
.tm-h button svg{width:16px;height:16px}
.tm-b{flex:1;overflow:auto;padding:20px 24px;font-size:15.5px;line-height:1.85;-webkit-overflow-scrolling:touch}
.tm-b img{display:block;max-width:100%;margin:0 auto;border-radius:14px}

/* الإفلات */
.tdrop{position:absolute;inset:8px;z-index:8;border:2px dashed var(--ink);border-radius:24px;background:color-mix(in srgb,var(--bg) 85%,transparent);display:none;place-items:center;font-size:18px;font-weight:700;pointer-events:none}
.tl.drag .tdrop{display:grid}

@keyframes dot{0%,80%,100%{transform:scale(.6);opacity:.4}40%{transform:scale(1);opacity:1}}
@keyframes pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--no) 45%,transparent)}100%{box-shadow:0 0 0 12px transparent}}
@media(hover:hover){
  .tile:hover{border-color:var(--ink);transform:translateY(-2px)}
  .tile:hover .ri{transform:scale(1.08) rotate(-4deg)}
  .fu:hover,.tl .kbd button:hover,.art-more button:hover{border-color:var(--ink)}
  .fu:hover{transform:translateY(-1px)}
  .qz-o:not(.ok):not(.no):not(.sel):hover{border-color:var(--mut);transform:translateY(-1px)}
}

/* ---- حاسوب: مقابض تغيير عرض النوافذ ---- */
@media(min-width:1100px){
  .tl{column-gap:0;grid-template-columns:var(--wsrc,230px) 14px minmax(0,1fr) 14px var(--wstd,260px);grid-template-areas:"src r1 out r2 std"}
  .rz{display:flex;align-items:center;justify-content:center;min-width:0;cursor:col-resize;touch-action:none;user-select:none;-webkit-user-select:none;outline:0}
  .rz-src{grid-area:r1}
  .rz-std{grid-area:r2}
  .rz::after{content:'';width:4px;height:46px;border-radius:4px;background:var(--line);transition:height .2s,background-color .2s}
  .rz:hover::after,.rz:focus-visible::after,.rz.on::after{height:90px;background:var(--mut)}
  .tl.sizing{cursor:col-resize;user-select:none;-webkit-user-select:none}
  .pn-src .pn-b,.pn-std .pn-b{padding:12px}
  .pn-src .srcbtns button{padding:0 8px}
}

/* ---- لوحي: عمودان ---- */
@media(max-width:1099px){
  .tl{grid-template-columns:minmax(270px,310px) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);grid-template-areas:"src out" "std out"}
  .tl>.pn-src{max-height:42vh}
  .pn-src .pn-b{padding:12px}
  .srcbtns{grid-template-columns:1fr 1fr}
  .dz{display:none}
}

/* ---- هاتف: لوحة واحدة + شريط تبويب ---- */
@media(max-width:700px){
  .tl{padding:8px;gap:8px;padding-bottom:max(8px,env(safe-area-inset-bottom));
    grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;grid-template-areas:"main" "tabs"}
  .pn{display:none;border-radius:20px}
  .tl>.pn{grid-area:main;max-height:none}
  .tl[data-tab=src]>.pn-src,.tl[data-tab=out]>.pn-out,.tl[data-tab=std]>.pn-std{display:flex}
  .pn-h{height:52px;padding:0 14px}
  .pn-b{padding:12px}
  .srcbtns{grid-template-columns:1fr 1fr}
  .srcbtns button{height:46px}
  .dz{display:block}
  .tiles{gap:7px}
  .tile{min-height:86px;padding:10px}
  .osrc{max-width:140px}
  .tabs{grid-area:tabs;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:5px}
  .tabs button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;height:52px;margin:0;border:0;background:transparent;color:var(--mut);border-radius:15px;padding:0 4px;font-size:11.5px;font-weight:700;box-shadow:none;transition:background-color .2s,color .2s}
  .tabs button svg{width:20px;height:20px}
  .tabs button.on{background:var(--ink);color:var(--bg)}
  .tabs button.has::after{content:'';position:absolute;top:7px;inset-inline-end:calc(50% - 18px);width:8px;height:8px;border-radius:50%;background:var(--ok);border:2px solid var(--card)}
  .tbody{padding:14px 12px 8px}
  .hero h1{font-size:24px}
  .hero p{font-size:13.5px}
  .starts{flex-direction:column;align-items:stretch;max-width:280px;margin-inline:auto}
  .starts button{justify-content:center}
  .tl-dock{padding:8px}
  .comp{border-radius:20px;padding:6px 8px}
  #say{font-size:16px}
  #feed{gap:14px}
  .msg.me{max-width:90%}
  .art{border-radius:18px}
  .art-h{padding:11px 12px;gap:10px}
  .art-i{width:34px;height:34px;border-radius:11px}
  .art-a button{width:32px;height:32px}
  .art-b{padding:14px;font-size:14.5px}
  .art-f{flex-direction:column;align-items:stretch;gap:8px;padding:10px 12px}
  .art-fr{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:0 12px;
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent);mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent)}
  .art-fr::-webkit-scrollbar{display:none}
  .art>.kbd{padding:10px 12px}
  .tl .kbd button{flex:1 1 auto}
  .qz-b{padding:14px 12px 4px}
  .qz-q{font-size:15.5px}
  .qz-o{padding:10px 12px;font-size:14px}
  .qz-nav{padding:10px 12px 12px}
  .tm-b{padding:14px}
  .tmodal{padding:max(8px,env(safe-area-inset-top)) 8px 8px}
}
`;

export const TOOLS_HTML = String.raw`
<div class="tl empty nosrc" id="tl" data-tab="out">

  <!-- 1) المصادر -->
  <div class="pn pn-src" id="pSrc" role="complementary">
    <div class="pn-h" id="srcH"></div>
    <div class="pn-b">
      <div class="srcbtns">
        <button id="sUp" class="solid"></button>
        <button id="sPst"></button>
      </div>
      <textarea id="txt" dir="auto" hidden></textarea>
      <div id="atts"></div>
      <div class="dz" id="dz"></div>
    </div>
  </div>

  <div class="rz rz-src" id="rzSrc" role="separator" aria-orientation="vertical" tabindex="0"></div>

  <!-- 2) المحتوى -->
  <div class="pn pn-out" id="pOut" role="main">
    <div class="pn-h"><span id="outI"></span><b id="outT"></b><button id="outS" class="osrc" hidden></button><button id="clr" hidden></button></div>
    <div class="tbody" id="tbody">
      <div class="hero">
        <div class="lg" id="hlogo"></div><h1 id="thero"></h1><p class="mut" id="tsub"></p>
        <div class="starts"><button id="hUp" class="solid"></button><button id="hPst"></button></div>
      </div>
      <div id="feed"></div>
    </div>
    <div class="tl-dock">
      <div class="comp">
        <div id="pend" hidden></div>
        <textarea id="say" rows="1" dir="auto" enterkeyhint="send"></textarea>
        <div class="crow">
          <button id="plus"></button>
          <span class="sp"></span>
          <button id="mic" aria-label="mic"></button>
          <button id="send" class="solid"></button>
        </div>
      </div>
    </div>
  </div>

  <div class="rz rz-std" id="rzStd" role="separator" aria-orientation="vertical" tabindex="0"></div>

  <!-- 3) الاستوديو -->
  <div class="pn pn-std" id="pStd" role="complementary">
    <div class="pn-h" id="stdH"></div>
    <div class="pn-b" id="stdb"></div>
  </div>

  <!-- تبويب الهاتف -->
  <div class="tabs" id="tabs" role="tablist">
    <button id="tSrc" role="tab"></button>
    <button id="tOut" role="tab" class="on"></button>
    <button id="tStd" role="tab"></button>
  </div>

  <input type="file" id="fi" hidden accept=".pdf,.docx,.pptx,.xlsx,.txt,.md,.csv,image/*,audio/*,video/*">
  <div class="tdrop" id="tdrop"></div>
  <div class="tmodal" id="tmodal" hidden>
    <div class="tm-in">
      <div class="tm-h"><b id="tmt" dir="auto"></b><button id="tmc"></button><button id="tmx"></button></div>
      <div class="tm-b md" id="tmb" dir="auto"></div>
    </div>
  </div>
</div>
`;

export const TOOLS_JS = String.raw`
/* ===== أدوات AI: كل أوامر البوت داخل الموقع (تصميم الاستوديو) ===== */
var TI={
 sum:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6',
 book:'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
 lang:'M5 8h8M9 5v3M7 8c0 3 3 6 6 7M11 8c0 3-3 6-6 7M14 20l4-9 4 9M15.5 17h5',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 table:'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',
 map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
 sos:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2',
 chat:'M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12',
 help:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
 target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 11.5v1',
 check:'M9 4h6v3H9zM7 6H5v14h14V6h-2M9 14l2 2 4-4',
 layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
 hosp:'M4 21V6l8-3 8 3v15M9 21v-5h6v5M12 8v4M10 10h4',
 scale:'M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
 user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0M19 3v4M17 5h4',
 clip:'M9 4h6v3H9zM7 6H5v15h14V6h-2M9 12h6M9 16h4',
 ecg:'M3 12h4l3-8 4 16 3-8h4',
 scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 7v10M9 9c-1 1-1 5 0 6M15 9c1 1 1 5 0 6',
 pen:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 head:'M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z',
 wave:'M3 10v4M7 7v10M11 4v16M15 8v8M19 11v2',
 img:'M3 5h18v14H3zM8 10h.01M21 16l-5-5-8 8',
 pdf:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6M9.5 14.5L12 17l2.5-2.5',
 gauge:'M4 17a8 8 0 1 1 16 0M12 17l4-5',
 attach:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',
 copy:'M9 9h11v11H9zM5 15H4V4h11v1',
 down:'M12 4v12M7 11l5 5 5-5M5 20h14',
 full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
 trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
 up:'M12 16V4M7 9l5-5 5 5M4 20h16',
 doc:'M9 4h6v3H9zM7 6H5v14h14V6h-2M8 12h8M8 16h5',
 more:'M6 9l6 6 6-6',
 less:'M6 15l6-6 6 6',
 redo:'M4 4v6h6M5.5 14a8 8 0 1 0 2-8L4 10',
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 chev:'M9 6l6 6-6 6'
};
var TX={
 hero:{ar:'ماذا نفعل بدرسك اليوم؟',fr:'Que faire de votre cours ?',en:'What shall we do with your lesson?'},
 sub:{ar:'ضع مصدرك في لوحة المصادر، ثم أنشئ ما تريد من قائمة الاستوديو، أو اكتب سؤالك بالأسفل',fr:'Ajoutez votre source, puis créez depuis le studio ou posez une question en bas',en:'Add your source, then create from the studio list or ask a question below'},
 srcT:{ar:'المصادر',fr:'Sources',en:'Sources'},
 stdT:{ar:'الاستوديو',fr:'Studio',en:'Studio'},
 outT:{ar:'المحتوى',fr:'Contenu',en:'Content'},
 srcEmpty:{ar:'لا يوجد مصدر بعد.\nارفع ملفاً أو الصق نصاً ليعمل عليه الاستوديو.',fr:'Aucune source.\nImportez un fichier ou collez un texte.',en:'No source yet.\nUpload a file or paste text for the studio to work on.'},
 srcHint:{ar:'اسحب الملف وأفلته هنا\nPDF · Word · PowerPoint · صورة · صوت',fr:'Glissez le fichier ici\nPDF · Word · PowerPoint · image · audio',en:'Drag & drop a file here\nPDF · Word · PowerPoint · image · audio'},
 chars:{ar:'حرف',fr:'caractères',en:'characters'},
 fileLbl:{ar:'ملف',fr:'Fichier',en:'File'},
 textLbl:{ar:'نص',fr:'Texte',en:'Text'},
 ph:{ar:'اختر أداة من الاستوديو، أو اكتب أمراً يبدأ بـ /',fr:'Choisissez un outil du studio, ou tapez une commande /',en:'Pick a studio tool, or type a / command'},
 phSrc:{ar:'اسأل عن المصدر…',fr:'Posez une question sur le document…',en:'Ask about the source…'},
 phSim:{ar:'اكتب ردك…',fr:'Écrivez votre réponse…',en:'Type your reply…'},
 askph:{ar:'اكتب سؤالك أولاً…',fr:'Écrivez d’abord votre question…',en:'Type your question first…'},
 mustT:{ar:'ارفع ملفاً أو الصق نصاً أولاً',fr:'Importez d’abord un fichier ou un texte',en:'Upload a file or paste text first'},
 mustB:{
  ar:'لا أستطيع تنفيذ طلبك قبل أن يكون لدي مصدر أعمل عليه.\n\nارفع ملف الدرس (PDF أو Word أو PowerPoint أو صورة أو صوت) أو الصق النص، ثم اكتب سؤالك وسأجيب عنه من المصدر عبر الأمر /ask.',
  fr:'Je ne peux pas traiter votre demande sans source.\n\nImportez votre cours (PDF, Word, PowerPoint, image ou audio) ou collez le texte, puis posez votre question : elle sera envoyée à la commande /ask.',
  en:'I can’t handle this without a source to work on.\n\nUpload your lesson (PDF, Word, PowerPoint, image or audio) or paste the text, then ask your question and it will be sent through the /ask command.'
 },
 copy:{ar:'نسخ',fr:'Copier',en:'Copy'},
 copied:{ar:'تم النسخ',fr:'Copié',en:'Copied'},
 dl:{ar:'تنزيل',fr:'Télécharger',en:'Download'},
 full:{ar:'ملء الشاشة',fr:'Plein écran',en:'Full screen'},
 more:{ar:'عرض المزيد',fr:'Afficher plus',en:'Show more'},
 less:{ar:'عرض أقل',fr:'Afficher moins',en:'Show less'},
 clr:{ar:'محادثة جديدة',fr:'Nouvelle conversation',en:'New chat'},
 quiz:{ar:'اختبار',fr:'Quiz',en:'Quiz'},
 why:{ar:'التفسير',fr:'Explication',en:'Explanation'},
 review:{ar:'راجع الإجابات',fr:'Revoir les réponses',en:'Review answers'},
 unans:{ar:'بلا إجابة',fr:'sans réponse',en:'unanswered'},
 drop:{ar:'أفلت الملف هنا',fr:'Déposez le fichier ici',en:'Drop the file here'},
 srcOk:{ar:'تم اعتماده كمصدر',fr:'Défini comme source',en:'Set as source'},
 pasted:{ar:'تحوّل النص الملصوق إلى مصدر',fr:'Le texte collé est devenu la source',en:'Pasted text is now the source'},
 next:{ar:'تابع بـ',fr:'Continuer avec',en:'Continue with'},
 fQuiz:{ar:'أسئلة QCM',fr:'QCM',en:'MCQ'},
 fMap:{ar:'خريطة ذهنية',fr:'Schéma',en:'Mind map'},
 fPdf:{ar:'PDF',fr:'PDF',en:'PDF'},
 fSrc:{ar:'استعمله كمصدر',fr:'Utiliser comme source',en:'Use as source'}
};
var GR=[
 {k:'study',i:'book',n:{ar:'دراسة وتلخيص',fr:'Étude et résumés',en:'Study & summaries'}},
 {k:'practice',i:'help',n:{ar:'أسئلة وتدريب',fr:'Questions et entraînement',en:'Questions & practice'}},
 {k:'sim',i:'user',n:{ar:'محاكاة سريرية',fr:'Simulation clinique',en:'Clinical simulation'}},
 {k:'media',i:'wave',n:{ar:'صوت وملفات',fr:'Audio et fichiers',en:'Audio & files'}}
];
/* [أيقونة, الأمر, الأسماء, 1=يحتاج مصدراً 2=يحتاج نصاً 3=الاثنان, المجموعة, 1=رده محادثة عادية لا artifact] */
var ACTS=[
 ['sum','/explain short',{ar:'ملخص PDF',fr:'Résumé PDF',en:'Summary PDF'},1,'study'],
 ['book','/explain long',{ar:'شرح مفصل',fr:'Explication détaillée',en:'Detailed explanation'},1,'study'],
 ['lang','/cours',{ar:'شرح فر/عر',fr:'Cours FR/AR',en:'Course FR/AR'},1,'study'],
 ['list','/notes',{ar:'نقاط الدرس',fr:'Notes',en:'Notes'},1,'study'],
 ['table','/table',{ar:'جدول ملخص',fr:'Tableau',en:'Summary table'},1,'study'],
 ['map','/schema',{ar:'خريطة ذهنية',fr:'Schéma',en:'Mind map'},1,'study'],
 ['sos','/sos',{ar:'مراجعة طوارئ',fr:'Révision SOS',en:'SOS review'},1,'study'],
 ['chat','/ask',{ar:'اسأل الدرس',fr:'Question au cours',en:'Ask the lesson'},3,'study',1],
 ['help','/quiz',{ar:'سؤال QCM',fr:'QCM',en:'MCQ'},1,'practice'],
 ['target','/qf',{ar:'أسئلة بتوجيهك',fr:'QCM ciblés',en:'Focused MCQ'},1,'practice'],
 ['check','/quiz_cc',{ar:'حالة + QCM',fr:'Cas + QCM',en:'Case + MCQ'},1,'practice'],
 ['layers','/session',{ar:'جلسة أسئلة',fr:'Session',en:'Session'},1,'practice'],
 ['hosp','/bigcase',{ar:'حالة ضخمة',fr:'Grand cas',en:'Big case'},1,'practice'],
 ['scale','/vs',{ar:'جدول فروق',fr:'Diagnostic différentiel',en:'Differential'},2,'practice'],
 ['user','/patient',{ar:'مريض افتراضي',fr:'Patient simulé',en:'Simulated patient'},0,'sim',1],
 ['clip','/ecos',{ar:'ECOS',fr:'ECOS',en:'OSCE'},0,'sim',1],
 ['ecg','/ecg',{ar:'ECG',fr:'ECG',en:'ECG'},0,'sim',1],
 ['scan','/thorax',{ar:'Télé-thorax',fr:'Télé-thorax',en:'Chest X-ray case'},0,'sim',1],
 ['pen','/observation',{ar:'Observation',fr:'Observation',en:'Observation'},0,'sim',1],
 ['head','/transcribe',{ar:'تفريغ صوت',fr:'Transcrire',en:'Transcribe'},1,'media'],
 ['wave','/audiosum',{ar:'تلخيص صوت',fr:'Résumé audio',en:'Audio summary'},1,'media'],
 ['img','/tlt',{ar:'تفسير TLT',fr:'Lecture TLT',en:'Chest X-ray reading'},1,'media'],
 ['pdf','/pdf',{ar:'نص إلى PDF',fr:'Texte → PDF',en:'Text → PDF'},1,'media'],
 ['gauge','/quota',{ar:'حصتي',fr:'Mon quota',en:'My quota'},0,'media',1]
];
var SRC=null,ITEMS={},busy=0,rec=null,PEND=null,KEEP=0,SIM=false,CUR={n:'',i:'chat'};
function icn(k){return ic(TI[k]);}
function tl(){return $('tl');}
function mob(){return !!(window.matchMedia&&window.matchMedia('(max-width:700px)').matches);}
function needLogin(){if(!guest())return false;toast(T.login);pane('acc');return true;}
function srcBody(){return SRC?(SRC.key?{key:SRC.key}:{text:SRC.text}):null;}
function grow(){var s=$('say');s.style.height='auto';s.style.height=Math.min(s.scrollHeight,160)+'px';}
function tstate(){$('clr').hidden=!$('feed').firstChild;}
function tscroll(e,b){try{e.scrollIntoView({behavior:'smooth',block:b||'nearest'});}catch(x){}}
function closeMenus(){}
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p);}catch(x){}}

/* ---------- التبويب (للهاتف فقط) ---------- */
function tgo(tab){
  tl().setAttribute('data-tab',tab);
  $('tSrc').classList.toggle('on',tab==='src');
  $('tOut').classList.toggle('on',tab==='out');
  $('tStd').classList.toggle('on',tab==='std');
}

/* ---------- حالة المصدر في الواجهة ---------- */
function srcName(){
  if(!SRC)return '';
  return SRC.key?SRC.name:SRC.text.replace(/\s+/g,' ').slice(0,60)+(SRC.text.length>60?'…':'');
}
function srcUI(){
  var has=!!SRC,s=$('outS');
  tl().classList.toggle('nosrc',!has);
  $('tSrc').classList.toggle('has',has);
  s.hidden=!has;
  if(has){
    var nm=srcName();
    s.innerHTML=icn(SRC.key?'attach':'pen')+'<span dir="auto">'+esc(nm)+'</span>';
    s.title=nm;s.setAttribute('aria-label',nm);
  }
}

/* ---------- احتفال الأوراق الملونة ---------- */
var CF={c:null,x:null,p:[],raf:0};
var CFC=['#ff4d6d','#ffb703','#4cc9f0','#7ae582','#b388ff','#ff8fab','#f9c74f','#ff7b00'];
function cfSize(){
  var c=CF.c,d=window.devicePixelRatio||1;
  c.width=Math.round(innerWidth*d);c.height=Math.round(innerHeight*d);
  CF.x.setTransform(d,0,0,d,0,0);
}
function cfInit(){
  if(CF.c)return;
  var c=document.createElement('canvas');c.className='cfx';document.body.appendChild(c);
  CF.c=c;CF.x=c.getContext('2d');cfSize();window.addEventListener('resize',cfSize);
}
function cfAdd(ox,oy,n,spread,power,ang){
  for(var k=0;k<n;k++){
    var a=ang+(Math.random()-.5)*spread,v=power*(.45+Math.random()*.75);
    CF.p.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,
      w:7+Math.random()*7,h:4+Math.random()*6,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,
      f:Math.random()*6.28,vf:.15+Math.random()*.2,c:CFC[Math.random()*CFC.length|0],l:0,m:110+Math.random()*70});
  }
}
function cfLoop(){
  var x=CF.x,H=innerHeight,W=innerWidth;
  x.clearRect(0,0,W,H);
  CF.p=CF.p.filter(function(p){
    p.vy+=.28;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.f+=p.vf;p.l++;
    if(p.l>p.m||p.y>H+30)return false;
    var al=p.l>p.m-30?(p.m-p.l)/30:1;
    x.save();x.globalAlpha=al;x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.f));
    x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();
    return true;
  });
  if(CF.p.length)CF.raf=requestAnimationFrame(cfLoop);
  else{CF.raf=0;x.clearRect(0,0,W,H);}
}
function celebrate(ox,oy,big){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  cfInit();
  if(big){
    var W=innerWidth,H=innerHeight;
    cfAdd(W*.1,H,90,1.1,22,-1.2);
    cfAdd(W*.9,H,90,1.1,22,-Math.PI+1.2);
    cfAdd(W*.5,H*.92,60,1.6,20,-Math.PI/2);
  }else cfAdd(ox,oy,70,2.2,13,-Math.PI/2);
  if(!CF.raf)CF.raf=requestAnimationFrame(cfLoop);
}

/* ---------- تنسيق Markdown خفيف ---------- */
function tmd(src){
  var ls=String(src==null?'':src).replace(/\r/g,'').split('\n'),out=[],i=0,n=ls.length;
  function inl(s){
    s=esc(s);
    s=s.replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
    s=s.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
    s=s.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>');
    return s;
  }
  function cells(l){return l.trim().replace(/^\|/,'').replace(/\|$/,'').split('|');}
  function isHr(l){return /^\s*([-*_])\1\1+\s*$/.test(l);}
  function blk(l){return /^\s*(\x60\x60\x60|#{1,4}\s|>|[-*•]\s|\d+[.)]\s|\|)/.test(l)||isHr(l);}
  var LI=/^\s*([-*•]|\d+[.)])\s+/;
  while(i<n){
    var l=ls[i],m;
    if(!l.trim()){i++;continue;}
    if(/^\s*\x60\x60\x60/.test(l)){
      var cd=[];i++;
      while(i<n&&!/^\s*\x60\x60\x60/.test(ls[i]))cd.push(ls[i++]);
      i++;out.push('<pre><code>'+esc(cd.join('\n'))+'</code></pre>');continue;
    }
    if((m=l.match(/^\s{0,3}(#{1,4})\s+(.*)$/))){
      var h=Math.min(m[1].length+1,5);
      out.push('<h'+h+' dir="auto">'+inl(m[2].replace(/\s*#+\s*$/,''))+'</h'+h+'>');i++;continue;
    }
    if(isHr(l)){out.push('<hr>');i++;continue;}
    if(/^\s*\|/.test(l)&&i+1<n&&/^\s*\|?\s*:?-{2,}[\s|:-]*$/.test(ls[i+1])){
      var hd=cells(l),rows=[];i+=2;
      while(i<n&&/^\s*\|/.test(ls[i]))rows.push(cells(ls[i++]));
      out.push('<div class="tbl"><table><thead><tr>'+hd.map(function(c){return '<th dir="auto">'+inl(c.trim())+'</th>';}).join('')+'</tr></thead><tbody>'+
        rows.map(function(r){return '<tr>'+r.map(function(c){return '<td dir="auto">'+inl(c.trim())+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>');
      continue;
    }
    if(/^\s*>/.test(l)){
      var q=[];
      while(i<n&&/^\s*>/.test(ls[i]))q.push(ls[i++].replace(/^\s*>\s?/,''));
      out.push('<blockquote dir="auto">'+q.map(inl).join('<br>')+'</blockquote>');continue;
    }
    if(LI.test(l)){
      var ord=/^\s*\d/.test(l),it=[];
      while(i<n&&LI.test(ls[i]))it.push(ls[i++].replace(LI,''));
      out.push('<'+(ord?'ol':'ul')+' dir="auto">'+it.map(function(x){return '<li>'+inl(x)+'</li>';}).join('')+'</'+(ord?'ol':'ul')+'>');continue;
    }
    var p=[l];i++;
    while(i<n&&ls[i].trim()&&!blk(ls[i]))p.push(ls[i++]);
    out.push('<p dir="auto">'+p.map(inl).join('<br>')+'</p>');
  }
  return out.join('');
}

/* ---------- أدوات مساعدة ---------- */
function tcopy(s){
  function ok(){toast('✓ '+tr(TX.copied));}
  function old(){
    try{var a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();ok();}catch(x){toast(T.fail);}
  }
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(ok,old);else old();
}
function tdown(name,txt){
  try{
    var b=new Blob([txt],{type:'text/markdown;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');
    a.href=u;a.download=(String(name).replace(/[\\/:*?"<>|]+/g,'').trim().slice(0,50)||'sinusale')+'.md';
    document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1500);
  }catch(x){tcopy(txt);}
}
function tview(title,html,txt){
  var m=$('tmodal');$('tmt').textContent=title;$('tmb').innerHTML=html;m._txt=txt||'';$('tmc').hidden=!txt;m.hidden=false;$('tmb').scrollTop=0;
}
function thead(ico,title,sub){
  return '<div class="art-h"><span class="art-i">'+icn(ico)+'</span><div class="art-t"><b dir="auto">'+esc(title)+'</b>'+(sub?'<small dir="auto">'+esc(sub)+'</small>':'')+'</div><div class="art-a"></div></div>';
}
function tbtn(p,icon,label,fn){var b=btn(p,'',icn(icon),fn);b.title=label;b.setAttribute('aria-label',label);return b;}

function toolsLang(){
  $('thero').textContent=tr(TX.hero);$('tsub').textContent=tr(TX.sub);
  $('hlogo').innerHTML=ic(I.bolt);
  $('srcH').innerHTML=icn('attach')+'<b dir="auto">'+esc(tr(TX.srcT))+'</b>';
  $('stdH').innerHTML=icn('grid')+'<b dir="auto">'+esc(tr(TX.stdT))+'</b>';
  $('outI').innerHTML=icn('chat');$('outT').textContent=tr(TX.outT);
  $('plus').innerHTML=ic(I.plus);$('plus').setAttribute('aria-label',T.upload);
  $('send').innerHTML=ic(I.send);$('send').setAttribute('aria-label',T.send);
  $('mic').innerHTML=ic(I.mic);
  $('clr').innerHTML=icn('trash');$('clr').title=tr(TX.clr);$('clr').setAttribute('aria-label',tr(TX.clr));
  $('sUp').innerHTML=ic(I.up)+'<span>'+esc(T.upload)+'</span>';
  $('sPst').innerHTML=ic(I.doc)+'<span>'+esc(T.paste)+'</span>';
  $('hUp').innerHTML=ic(I.up)+'<span>'+esc(T.upload)+'</span>';
  $('hPst').innerHTML=ic(I.doc)+'<span>'+esc(T.paste)+'</span>';
  $('dz').innerHTML=esc(tr(TX.srcHint)).replace(/\n/g,'<br>');
  $('txt').placeholder=T.paste;
  $('tSrc').innerHTML=icn('attach')+'<span>'+esc(tr(TX.srcT))+'</span>';
  $('tOut').innerHTML=icn('chat')+'<span>'+esc(tr(TX.outT))+'</span>';
  $('tStd').innerHTML=icn('grid')+'<span>'+esc(tr(TX.stdT))+'</span>';
  $('tmc').innerHTML=icn('copy');$('tmx').innerHTML=ic(I.x);$('tdrop').textContent=tr(TX.drop);
  drawAtts();
}

/* ---------- لوحة الاستوديو ---------- */
function drawTools(){
  var m=$('stdb'),n=0,keep=m.scrollTop;m.innerHTML='';
  GR.forEach(function(g){
    var s=el(m,'div','sec');
    el(s,'div','sec-h',icn(g.i)+'<span dir="auto">'+esc(tr(g.n))+'</span>');
    var gd=el(s,'div','tiles');
    ACTS.forEach(function(a){
      if(a[4]!==g.k)return;
      var q='',lock=((a[3]&1)&&!SRC);
      if(a[3]&2)q='<span class="rq">'+icn('pen')+'</span>';
      else if(lock)q='<span class="rq">'+icn('attach')+'</span>';
      var b=btn(gd,'tile'+(lock?' lock':''),'<span class="ri">'+icn(a[0])+'</span><b dir="auto">'+esc(tr(a[2]))+'</b><small dir="ltr">'+esc(a[1])+'</small>'+q,function(){pick(a);});
      b.style.setProperty('--i',n++);
      b.title=tr(a[2])+' — '+a[1];
    });
  });
  m.scrollTop=keep;
}

function chip(p,icon,label,fn){
  var c=el(p,'span','att','<span class="ci">'+icn(icon)+'</span><span class="cn" dir="auto">'+esc(label)+'</span>');
  btn(c,'cx',ic(I.x),fn).setAttribute('aria-label',T.clear);
}
function drawSrcCard(){
  var a=$('atts');a.innerHTML='';
  if(SRC){
    var isF=!!SRC.key;
    var sb=isF?tr(TX.fileLbl):tr(TX.textLbl)+' · '+SRC.text.length+' '+tr(TX.chars);
    var it=el(a,'div','si','<span class="ci">'+icn(isF?'attach':'pen')+'</span><div class="sn"><b dir="auto">'+esc(srcName())+'</b><small dir="auto">'+esc(sb)+'</small></div>');
    btn(it,'cx',ic(I.x),clearSrc).setAttribute('aria-label',T.clear);
  }else{
    el(a,'div','si-empty').innerHTML=esc(tr(TX.srcEmpty)).replace(/\n/g,'<br>');
  }
  srcUI();
}
function drawAtts(){
  drawSrcCard();
  var pd=$('pend');pd.innerHTML='';
  if(PEND)chip(pd,PEND[0],tr(PEND[2]),function(){PEND=null;drawAtts();});
  pd.hidden=!PEND;
  $('say').placeholder=(PEND&&(PEND[3]&2))?tr(TX.askph):(SRC?tr(TX.phSrc):(SIM?tr(TX.phSim):tr(TX.ph)));
  drawTools();
}
function clearSrc(){SRC=null;$('txt').value='';$('txt').hidden=true;drawAtts();}

/* ---------- رسالة: يلزم الرفع أولاً ---------- */
function tmust(label,t){
  tl().classList.remove('empty');
  el($('feed'),'div','msg me').textContent=label+(t&&t!==label?' — '+t:'');
  var e=el($('feed'),'div','msg art note',thead('attach',tr(TX.mustT),''));
  var b=el(e,'div','art-b md');b.innerHTML=tmd(tr(TX.mustB));
  var f=el(e,'div','art-f');
  btn(f,'solid',icn('up')+'<span>'+esc(T.upload)+'</span>',function(){if(!needLogin())$('fi').click();});
  btn(f,'',icn('doc')+'<span>'+esc(T.paste)+'</span>',function(){openPaste();});
  tstate();tscroll(e,'end');
}

/* ---------- تشغيل الأوامر ---------- */
function actOf(v){
  var p=v.split(/\s+/),k2=p[0]+(p[1]?' '+p[1]:''),k;
  for(k=0;k<ACTS.length;k++)if(ACTS[k][1]===k2)return ACTS[k];
  for(k=0;k<ACTS.length;k++)if(ACTS[k][1].split(' ')[0]===p[0])return ACTS[k];
  return null;
}
function pick(a){
  if(needLogin())return;
  tgo('out');
  var t=$('say').value.trim();
  if((a[3]&1)&&!SRC)return tmust(tr(a[2]),t);
  if((a[3]&2)&&!t){PEND=a;drawAtts();$('say').focus();return;}
  fire(a,t);
}
function fire(a,t){
  PEND=null;$('say').value='';grow();
  SIM=(a[4]==='sim'&&!(a[3]&1));
  drawAtts();
  run({text:(a[1]+' '+t).trim(),src:srcBody()},tr(a[2])+(t?' — '+t:''),{n:tr(a[2]),i:a[0],c:a[5]});
}
function sendNow(){
  var v=$('say').value.trim();
  if(needLogin())return;
  if(PEND){if(!v)return toast(tr(TX.askph));return fire(PEND,v);}
  if(!v)return;
  if(v.charAt(0)==='/'){
    var a=actOf(v);
    if(a&&(a[3]&1)&&!SRC){$('say').value='';grow();return tmust(v);}
    $('say').value='';grow();
    SIM=!!(a&&a[4]==='sim'&&!(a[3]&1));drawAtts();
    return run({text:v,src:srcBody()},v,a?{n:tr(a[2]),i:a[0],c:a[5]}:null);
  }
  $('say').value='';grow();
  if(SRC)return run({text:'/ask '+v,src:srcBody()},v,{n:tr(ACTS[7][2]),i:'chat',c:1});
  if(SIM)return run({text:v,replyText:lastBot()},v,{n:'',i:'user',c:1});
  tmust(v);
}
function lastBot(){
  var m=document.querySelectorAll('#feed .bot'),k;
  for(k=m.length-1;k>=0;k--)if(m[k]._txt)return m[k]._txt;
  return '';
}
function run(body,label,meta){
  if(busy)return toast(T.running);
  busy=1;CUR=meta||{n:'',i:'chat'};
  tgo('out');
  tl().classList.remove('empty');
  if(label)el($('feed'),'div','msg me').textContent=label;
  var w=el($('feed'),'div','msg art ghost',thead(CUR.i,CUR.n||T.running,'')+'<div class="art-b"><div class="sk gl"></div><div class="sk gl m"></div><div class="sk gl s"></div></div>');
  w.querySelector('small')||w.querySelector('.art-t').insertAdjacentHTML('beforeend','<small><span class="dots"><i></i><i></i><i></i></span>'+esc(T.running)+'</small>');
  tstate();tscroll(w,'end');
  post('/api/run',body).then(function(r){w.remove();applyOut(r.out||[]);})
  .catch(function(e){w.remove();if(e&&e.status===401){toast(T.login);pane('acc');}else toast(e&&e.err==='quota'?T.quota:T.fail);})
  .then(function(){busy=0;tstate();});
}
function applyOut(out){
  var first=null,qz=null;
  out.forEach(function(o){
    var e=ITEMS[o.id];
    if(o.t==='toast')return toast(o.text);
    if(o.t==='del'){
      if(e){if(!(e._st&&e._st.list.length>1))e.remove();delete ITEMS[o.id];}
      return;
    }
    if(o.t==='kb'){
      if(!e)return;
      if(e._st){e._st.list.forEach(function(p){if(p.id===o.id)p.kb=o.kb;});qzDraw(e);}
      else keys(e,o.kb,o.id);
      return;
    }
    if(o.t==='poll'){
      if(e&&e._st){e._st.list.forEach(function(p,k){if(p.id===o.id)e._st.list[k]=o;});qzDraw(e);return;}
      if(!qz){qz=el($('feed'),'div','msg art qz');qz._st={i:0,a:{},list:[]};qz.dataset.lab=CUR.n;first=first||qz;}
      qz._st.list.push(o);ITEMS[o.id]=qz;return;
    }
    if(!e){e=ITEMS[o.id]=el($('feed'),'div','msg art');e.dataset.id=o.id;e.dataset.lab=CUR.n;e.dataset.ico=CUR.i;e.dataset.chat=CUR.c?'1':'';first=first||e;}
    fill(e,o);
  });
  if(qz)qzDraw(qz);
  tstate();
  if(first)tscroll(first,'start');
}

/* ---------- المخرجات: رد عادي أو بطاقة ---------- */
var FU=[['help','/quiz','fQuiz'],['map','/schema','fMap'],['pdf','/pdf','fPdf']];
function fill(e,o){
  var txt=o.text||'',lab=e.dataset.lab||'',ico=e.dataset.ico||'chat',title=lab,sub='',hm=txt.match(/^\s*#{1,4}\s+(.+)$/m);
  var chat=e.dataset.chat==='1';
  var plain=txt&&o.t!=='file'&&o.t!=='img'&&(txt.length<200||(chat&&txt.length<2500));
  if(plain){
    e.className='msg bot plain';e._txt=txt;e.innerHTML='';
    var pb=el(e,'div','md');pb.setAttribute('dir','auto');pb.innerHTML=tmd(txt);
    var pa=el(e,'div','pa');
    tbtn(pa,'copy',tr(TX.copy),function(){tcopy(txt);});
    keys(e,o.kb,o.id);
    return;
  }
  if(o.t==='file'){title=o.name||'file';sub=lab;ico='pdf';}
  else if(o.t==='img'){title=lab||'image';ico='img';}
  else if(hm){title=hm[1].replace(/[*_\x60#]/g,'').trim();sub=lab&&lab!==title?lab:'';}
  else if(!title){title=txt.replace(/\s+/g,' ').slice(0,60);}
  if(sub===title)sub='';
  e.className='msg art bot';e._txt=txt;e.innerHTML=thead(ico,title,sub);
  var act=e.querySelector('.art-a');
  if(txt){
    tbtn(act,'copy',tr(TX.copy),function(){tcopy(txt);});
    tbtn(act,'down',tr(TX.dl),function(){tdown(title,txt);});
    tbtn(act,'full',tr(TX.full),function(){tview(title,tmd(txt),txt);});
  }
  if(o.t==='img'){
    var m=el(e,'div','art-m'),im=el(m,'img','');im.src=o.url;im.alt='';
    im.onclick=function(){tview(title,'<img src="'+esc(o.url)+'" alt="">','');};
  }
  if(o.t==='file'){
    var a=el(e,'a','art-file',icn('down')+'<span dir="auto">'+esc(o.name||'file')+'</span>');
    a.href=o.url;a.target='_blank';a.rel='noopener';
    a.onclick=function(){try{if(TW&&TW.initData){TW.openLink(location.origin+o.url);return false;}}catch(x){}};
  }
  var body=null,long=txt.length>1800;
  if(txt){
    body=el(e,'div','art-b md'+(long?' clamp':''));body.setAttribute('dir','auto');body.innerHTML=tmd(txt);
  }
  if(txt&&long){
    var mv=el(e,'div','art-more');
    var tg=btn(mv,'',icn('more')+'<span>'+esc(tr(TX.more))+'</span>',function(){
      var c=body.classList.toggle('clamp');
      tg.innerHTML=icn(c?'more':'less')+'<span>'+esc(tr(c?TX.more:TX.less))+'</span>';
      if(c)tscroll(e,'start');
    });
  }
  if(txt&&o.t!=='file'&&o.t!=='img'&&txt.length>=200){
    var foot=el(e,'div','art-f');
    el(foot,'span','art-fl',esc(tr(TX.next)));
    var row=el(foot,'div','art-fr');
    FU.forEach(function(f2){
      var nm=tr(TX[f2[2]]);
      btn(row,'fu',icn(f2[0])+'<span>'+esc(nm)+'</span>',function(){
        if(needLogin())return;
        run({text:f2[1],src:{text:txt}},nm,{n:nm,i:f2[0]});
      });
    });
    btn(row,'fu',icn('attach')+'<span>'+esc(tr(TX.fSrc))+'</span>',function(){
      SRC={text:txt};$('txt').hidden=true;drawAtts();toast('✓ '+tr(TX.srcOk));
    });
  }
  keys(e,o.kb,o.id);
}
function keys(e,kb,mid){
  var old=e.querySelector(':scope > .kbd');if(old)old.remove();
  if(!kb||!kb.length)return;
  var c=el(e,'div','chips kbd');
  kb.forEach(function(row){row.forEach(function(b){
    btn(c,'',esc(b.text),function(){
      var u=b.url||(b.web_app&&b.web_app.url);
      if(u){try{if(TW&&TW.initData){/^https:\/\/t\.me\//.test(u)?TW.openTelegramLink(u):TW.openLink(u);return;}}catch(x){}return window.open(u,'_blank');}
      if(b.callback_data)run({cb:b.callback_data,mid:+mid});
    });
  });});
}

/* ---------- بطاقة الأسئلة (QCM) ---------- */
function qzScore(st){
  var s={ok:0,no:0,skip:0};
  st.list.forEach(function(p,k){
    var a=st.a[k];
    if(a===undefined){s.skip++;return;}
    if(p.ok<0)return;
    if(a===p.ok)s.ok++;else s.no++;
  });
  return s;
}
function qzNew(list,lab){
  var e=el($('feed'),'div','msg art qz');
  e._st={i:0,a:{},list:JSON.parse(JSON.stringify(list))};e.dataset.lab=lab||'';
  qzDraw(e);tstate();tscroll(e,'start');
}
function qzDraw(e){
  var st=e._st,n=st.list.length,multi=n>1,sc=qzScore(st),answered=Object.keys(st.a).length;
  e.innerHTML=thead('help',tr(TX.quiz),e.dataset.lab||'');
  var act=e.querySelector('.art-a');
  if(multi){
    el(act,'span','badge','<span dir="ltr">'+(st.end?n:Math.min(st.i+1,n))+' / '+n+'</span>');
    el(act,'span','badge','<span dir="ltr">✓ '+sc.ok+'</span>');
    el(act,'span','badge','<span dir="ltr">✗ '+sc.no+'</span>');
  }
  if(multi)e.insertAdjacentHTML('beforeend','<div class="qz-pr"><i style="width:'+Math.round(answered/n*100)+'%"></i></div>');
  if(st.end){qzResult(e,st,sc,n);return;}
  var i=st.i,p=st.list[i],a=st.a[i],done=a!==undefined,known=p.ok>=0;
  var b=el(e,'div','qz-b'+(done?' qz-done':''));
  b.innerHTML='<div class="qz-tag"><span class="badge">'+esc(T.question)+' '+(i+1)+(multi?' / '+n:'')+'</span></div><p class="qz-q" dir="auto">'+esc(p.q)+'</p>';
  p.opts.forEach(function(t,k){
    var cls='qz-o',mk='';
    if(done){
      if(known){if(k===p.ok){cls+=' ok';mk='✓';}else if(k===a){cls+=' no';mk='✗';}}
      else if(k===a)cls+=' sel';
    }
    var o=btn(b,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(t)+'</span>'+(mk?'<em>'+mk+'</em>':''),function(){
      if(st.a[i]!==undefined)return;
      st.a[i]=k;
      if(known){
        if(k===p.ok){
          var r=o.getBoundingClientRect();
          celebrate(r.left+r.width/2,r.top+r.height/2,false);
          buzz([30,40,30,40,80]);hap('success');
        }else{
          buzz(150);hap('error');
        }
      }else hap('tap');
      qzDraw(e);
    });
    o.style.setProperty('--i',k);
  });
  if(done&&p.ex)b.insertAdjacentHTML('beforeend','<div class="qz-why" dir="auto"><b>💡 '+esc(tr(TX.why))+'</b>'+esc(p.ex)+'</div>');
  if(multi){
    var nv=el(e,'div','qz-nav');
    var pv=btn(nv,'',T.prev,function(){st.i--;qzDraw(e);tscroll(e,'nearest');});pv.disabled=i===0;
    el(nv,'span','mut','<span dir="ltr">'+(i+1)+' / '+n+'</span>');
    btn(nv,'solid',i===n-1?T.finish:T.next,function(){
      if(i===n-1){st.end=true;qzDraw(e);}else{st.i++;qzDraw(e);}
      tscroll(e,'nearest');
    });
  }
  keys(e,p.kb,p.id);
}
function qzResult(e,st,sc,n){
  var scored=sc.ok+sc.no,pct=scored?Math.round(sc.ok/scored*100):0;
  el(e,'div','qz-res','<div class="qz-ring" style="--p:'+pct+'"><span dir="ltr">'+pct+'%</span></div><h3 style="margin:0 0 4px">'+esc(T.score)+'</h3><div class="mut">✓ '+sc.ok+' &nbsp; ✗ '+sc.no+(sc.skip?' &nbsp; — '+sc.skip+' '+esc(tr(TX.unans)):'')+'</div>');
  var acts=el(e,'div','qz-acts');
  var wrong=st.list.filter(function(p,k){return st.a[k]!==undefined&&p.ok>=0&&st.a[k]!==p.ok;});
  if(wrong.length)btn(acts,'solid',icn('redo')+'<span>'+esc(T.retry)+'</span>',function(){qzNew(wrong,e.dataset.lab);});
  btn(acts,'',esc(tr(TX.review)),function(){st.end=false;st.i=0;qzDraw(e);tscroll(e,'start');});
  btn(acts,'',esc(T.redo),function(){st.a={};st.i=0;st.end=false;qzDraw(e);tscroll(e,'start');});
  if(pct>=80&&!st.cf){st.cf=1;hap('success');buzz([40,60,40,60,40,60,180]);celebrate(0,0,true);}
  keys(e,st.list[st.list.length-1].kb,st.list[st.list.length-1].id);
}

/* ---------- الرفع ---------- */
function upload(f,name){
  var fd=new FormData();fd.append('file',f,name||f.name||'file');
  toast(T.running);
  return fetch('/api/upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
function handleFile(f){
  if(!f||needLogin())return;
  upload(f).then(function(j){
    SRC={key:j.key,name:j.name};$('txt').hidden=true;$('txt').value='';drawAtts();toast('✓ '+j.name);
    if(mob())tgo('std');
  })
  .catch(function(e){toast((e&&e.msg)||T.fail);});
}

/* ---------- الأزرار ---------- */
function pickFile(){if(!needLogin())$('fi').click();}
function openPaste(){tgo('src');$('txt').hidden=false;$('txt').focus();}
$('plus').onclick=pickFile;
$('sUp').onclick=pickFile;
$('hUp').onclick=function(){if(mob())tgo('src');pickFile();};
$('sPst').onclick=function(){$('txt').hidden=!$('txt').hidden;if(!$('txt').hidden)$('txt').focus();};
$('hPst').onclick=openPaste;
$('outS').onclick=function(){if(mob())tgo('src');};
$('tSrc').onclick=function(){tgo('src');};
$('tOut').onclick=function(){tgo('out');};
$('tStd').onclick=function(){tgo('std');};
$('fi').onchange=function(){var f=$('fi').files[0];$('fi').value='';handleFile(f);};
$('txt').oninput=function(){
  var v=$('txt').value.trim();SRC=v?{text:v}:null;
  /* لا نعيد رسم الاستوديو أثناء الكتابة كي لا يفقد الحقل التركيز */
  drawSrcCard();
  $('say').placeholder=SRC?tr(TX.phSrc):tr(TX.ph);
};
$('txt').onblur=function(){drawTools();};
$('say').oninput=grow;
$('say').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendNow();}};
$('say').addEventListener('paste',function(e){
  var cd=e.clipboardData,fs=cd&&cd.files;
  if(fs&&fs.length){e.preventDefault();return handleFile(fs[0]);}
  var t=cd&&cd.getData('text');
  if(t&&t.length>800&&!SRC&&!needLogin()){e.preventDefault();SRC={text:t.trim()};drawAtts();toast('✓ '+tr(TX.pasted));}
});
$('send').onclick=sendNow;
$('clr').onclick=function(){
  $('feed').innerHTML='';ITEMS={};PEND=null;SIM=false;
  tl().classList.add('empty');drawAtts();tstate();
};

/* سحب وإفلات */
(function(){
  var t=tl(),n=0;
  function has(e){var d=e.dataTransfer;return d&&d.types&&Array.prototype.indexOf.call(d.types,'Files')>-1;}
  t.addEventListener('dragenter',function(e){if(!has(e))return;e.preventDefault();n++;t.classList.add('drag');});
  t.addEventListener('dragover',function(e){if(has(e))e.preventDefault();});
  t.addEventListener('dragleave',function(e){if(!has(e))return;n=Math.max(0,n-1);if(!n)t.classList.remove('drag');});
  t.addEventListener('drop',function(e){
    if(!has(e))return;e.preventDefault();n=0;t.classList.remove('drag');
    var f=e.dataTransfer.files[0];handleFile(f);
  });
})();

/* تغيير عرض النوافذ بالسحب (حاسوب) — النقر مرتين يعيد المقاس الأصلي */
(function(){
  var t=tl(),DEF={src:230,std:260},MIN={src:200,std:220},MID=360,KEY='tl_widths';
  var W={src:DEF.src,std:DEF.std},SH={src:DEF.src,std:DEF.std};
  try{
    var s=JSON.parse(localStorage.getItem(KEY));
    if(s&&s.src>0&&s.std>0)W={src:s.src,std:s.std};
  }catch(x){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(W));}catch(x){}}
  /* المساحة المتاحة للّوحتين الجانبيتين معاً (الحشو 28 + المقبضان 28) */
  function room(){return t.clientWidth-56-MID;}
  function apply(){
    var a=Math.max(W.src,MIN.src),b=Math.max(W.std,MIN.std),r=room();
    if(t.clientWidth&&a+b>r){
      var extra=a-MIN.src+b-MIN.std,over=Math.min(a+b-r,extra);
      if(extra>0){
        var cut=over*(a-MIN.src)/extra;
        a=Math.round(a-cut);b=Math.round(b-(over-cut));
      }
    }
    SH={src:a,std:b};
    t.style.setProperty('--wsrc',a+'px');
    t.style.setProperty('--wstd',b+'px');
  }
  function set(k,v){
    var other=k==='src'?'std':'src';
    W[other]=SH[other];
    W[k]=Math.round(Math.max(MIN[k],Math.min(v,room()-SH[other])));
    apply();
  }
  function bind(id,k,panel){
    var h=$(id),off=null;
    h.addEventListener('pointerdown',function(e){
      if(e.button)return;
      e.preventDefault();
      var r=$(panel).getBoundingClientRect(),rtl=getComputedStyle(t).direction==='rtl';
      /* الحافة الخارجية للوحة تبقى ثابتة أثناء السحب */
      var left=(k==='src')!==rtl;
      off={edge:left?r.left:r.right,sign:left?1:-1,grab:0};
      off.grab=(e.clientX-off.edge)*off.sign-r.width;
      h.setPointerCapture(e.pointerId);
      h.classList.add('on');t.classList.add('sizing');
    });
    h.addEventListener('pointermove',function(e){
      if(off)set(k,(e.clientX-off.edge)*off.sign-off.grab);
    });
    function end(){
      if(!off)return;
      off=null;h.classList.remove('on');t.classList.remove('sizing');save();
    }
    h.addEventListener('pointerup',end);
    h.addEventListener('pointercancel',end);
    h.addEventListener('lostpointercapture',end);
    h.addEventListener('dblclick',function(){W[k]=DEF[k];apply();save();});
    h.addEventListener('keydown',function(e){
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();
      var rtl=getComputedStyle(t).direction==='rtl';
      var d=(e.key==='ArrowRight'?20:-20)*(((k==='src')!==rtl)?1:-1);
      set(k,SH[k]+d);save();
    });
  }
  bind('rzSrc','src','pSrc');
  bind('rzStd','std','pStd');
  if(window.ResizeObserver)new ResizeObserver(apply).observe(t);
  else window.addEventListener('resize',apply);
  apply();
})();

/* نافذة ملء الشاشة */
$('tmx').onclick=function(){$('tmodal').hidden=true;};
$('tmc').onclick=function(){tcopy($('tmodal')._txt||'');};
$('tmodal').addEventListener('click',function(e){if(e.target===$('tmodal'))$('tmodal').hidden=true;});
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(!$('tmodal').hidden)$('tmodal').hidden=true;
});

/* التسجيل الصوتي */
$('mic').onclick=function(){
  if(needLogin())return;
  if(rec){rec.stop();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast('🎤 ✗');
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var parts=[];rec=new MediaRecorder(st);
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
    rec.onstop=function(){
      st.getTracks().forEach(function(t){t.stop();});rec=null;$('mic').classList.remove('on');
      var type=(parts[0]&&parts[0].type)||'audio/webm',ext=/mp4|aac/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm';
      upload(new Blob(parts,{type:type}),'voice.'+ext).then(function(j){tgo('out');run({audio:j.key,replyText:lastBot()},'🎤',{n:'',i:'wave',c:1});}).catch(function(){toast(T.fail);});
    };
    rec.start();$('mic').classList.add('on');
  }).catch(function(){toast('🎤 ✗');});
};
`;