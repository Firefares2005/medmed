/* claude-ui.js : إعادة تصميم واجهة الموقع بأسلوب هادئ ومنظم (بدون أي تغيير على قاعدة البيانات أو الـ APIs) */

export const CLAUDE_CSS = String.raw`
/* ===== خطوط وهوية عامة ===== */
:root{
  --c-bg:#ffffff;--c-side:#f9f8f6;--c-card:#ffffff;--c-soft:#f3f1ec;--c-hover:#efece6;
  --c-ink:#141413;--c-mut:#6c6a63;--c-line:#e7e4dc;--c-accent:#c96442;--c-blue:#2563eb;
  --c-shadow:0 12px 36px -12px rgba(20,20,19,.18),0 2px 8px -2px rgba(20,20,19,.06);
}
[data-theme=cream]{
  --c-bg:#f6efdf;--c-side:#efe6d1;--c-card:#fcf7ea;--c-soft:#e8dec6;--c-hover:#e2d7bc;
  --c-ink:#2b2417;--c-mut:#7a6e55;--c-line:#dfd2b4;
}
[data-theme=dark]{
  --c-bg:#141413;--c-side:#1c1b1a;--c-card:#1f1e1d;--c-soft:#2a2927;--c-hover:#31302d;
  --c-ink:#f5f4f0;--c-mut:#9b9890;--c-line:#33312e;--c-accent:#d97757;--c-blue:#60a5fa;
  --c-shadow:0 18px 44px -12px rgba(0,0,0,.55),0 2px 8px -2px rgba(0,0,0,.3);
}
body{background:var(--c-bg);color:var(--c-ink)}

/* ===== الشريط الجانبي (مطابق للصورة 1 و 4) ===== */
aside{
  width:64px;background:var(--c-side);border-inline-end:1px solid var(--c-line);
  padding:12px 8px 10px;gap:2px;align-items:center;
}
body.wide aside{width:248px;align-items:stretch;padding:12px 10px 10px}
aside .c-brand-row{display:flex;align-items:center;gap:8px;margin-bottom:10px;padding:0 4px;min-height:36px}
aside .c-brand-name{display:none;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:700;letter-spacing:-.4px;color:var(--c-ink);white-space:nowrap}
body.wide aside .c-brand-name{display:inline}
aside #wide{
  border:0;background:transparent;min-width:34px;width:34px;height:34px;padding:0;border-radius:8px;color:var(--c-mut);flex:none;
}
aside #wide:hover{background:var(--c-hover);color:var(--c-ink)}
body.wide aside #wide{width:32px;height:32px}
aside button{
  border:0;background:transparent;border-radius:9px;height:36px;min-width:36px;padding:0 10px;gap:10px;
  font-size:13.5px;font-weight:500;color:var(--c-ink);box-shadow:none;animation:none;
}
aside button svg{width:17px;height:17px;stroke-width:1.8;color:var(--c-mut)}
aside button:hover{background:var(--c-hover)}
aside button:hover svg{transform:none;color:var(--c-ink)}
aside button.on:not(.solid){background:var(--c-soft);color:var(--c-ink);font-weight:600}
aside button.on:not(.solid) svg{color:var(--c-ink)}
aside button#new{
  background:var(--c-hover);color:var(--c-ink);border:1px solid transparent;margin-bottom:4px;font-weight:600;
}
aside button#new:hover{background:var(--c-soft);border-color:var(--c-line)}
aside button#new svg{color:var(--c-ink)}
aside .c-beta{
  display:none;font-size:10px;font-weight:600;color:var(--c-mut);border:1px solid var(--c-line);
  border-radius:6px;padding:1px 6px;margin-inline-start:auto;line-height:1.3;
}
body.wide aside .c-beta{display:inline-block}
aside button[data-p=mind],aside button[data-p=lab],aside button[data-p=ws],
aside button[data-p=up],aside button[data-p=con],aside button[data-p=skill],
aside button[data-p=flow],aside button[data-p=tools],aside button[data-p=qb]{display:none!important}
aside button[data-p=feed],aside button[data-p=proj],aside button[data-p=lib],aside button[data-p=plug]{display:flex!important}

/* سجل المحادثات في الشريط الجانبي (Chats and tasks) */
.c-recents{display:none;flex:1;min-height:0;overflow-y:auto;margin-top:14px;padding-top:10px;border-top:1px solid transparent;scrollbar-width:thin}
body.wide .c-recents{display:flex;flex-direction:column}
.c-rec-hd{display:flex;align-items:center;justify-content:space-between;padding:4px 8px 6px;font-size:12px;font-weight:600;color:var(--c-mut)}
.c-rec-hd button{height:24px!important;min-width:24px!important;width:24px!important;padding:0!important;border-radius:6px!important}
.c-rec-list{display:flex;flex-direction:column;gap:1px}
.c-rec-item{
  display:flex!important;align-items:center!important;justify-content:flex-start!important;
  height:32px!important;padding:0 10px!important;border-radius:8px!important;font-size:13px!important;
  color:var(--c-mut)!important;font-weight:400!important;text-align:start;overflow:hidden;
}
.c-rec-item:hover{background:var(--c-hover)!important;color:var(--c-ink)!important}
.c-rec-item .c-rec-t{display:inline!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}
.c-rec-empty{font-size:12px;color:var(--c-mut);padding:6px 10px;opacity:.75}

/* زر الملف الشخصي */
aside .me{margin-top:auto;height:44px;padding:0 6px;border-radius:10px}
aside .me:hover{background:var(--c-hover)}
aside .me .pav{width:28px;height:28px;min-width:28px;max-width:28px;font-size:12px;background:#1f6f54;color:#fff}
aside .me span{font-size:13px;font-weight:500}
body.wide aside .me .c-plan{display:inline;font-size:11.5px;color:var(--c-mut);font-weight:400}
aside .me .c-plan{display:none}

/* الهيدر العلوي: نظيف جداً بدون ازدحام */
main>header{
  height:48px;padding:0 16px;border-bottom:0;background:transparent;position:relative;z-index:4;
}
#title{font-size:14px;font-weight:600;color:var(--c-mut);opacity:0;pointer-events:none}
body.c-subpane #title{opacity:1;pointer-events:auto;color:var(--c-ink)}
.c-plan-pill{
  display:inline-flex;align-items:center;gap:6px;background:var(--c-soft);border:1px solid var(--c-line);
  border-radius:999px;padding:4px 12px;font-size:12px;color:var(--c-mut);position:absolute;left:50%;transform:translateX(-50%);
}
.c-plan-pill a,.c-plan-pill button{
  border:0;background:transparent;padding:0;color:var(--c-blue);font-size:12px;font-weight:600;text-decoration:underline;cursor:pointer;
}
body.c-subpane .c-plan-pill{display:none}
header .group{border-color:var(--c-line);background:var(--c-card)}

/* ===== شاشة المحادثة الرئيسية (#p-tools) بأسلوب الصورة 1 ===== */
#p-tools.on{display:block;overflow:hidden;background:var(--c-bg)}
#p-tools .tl{
  display:block!important;grid-template-columns:none!important;grid-template-areas:none!important;
  height:100%;max-width:none;padding:0;margin:0;position:relative;
}
#p-tools .rz,#p-tools .tabs{display:none!important}
/* إخفاء اللوحتين الجانبيتين افتراضياً لجعل الشاشة نظيفة مثل الصورة 1 */
#p-tools .pn-src,#p-tools .pn-std{
  position:fixed!important;top:48px;bottom:0;width:300px;max-width:88vw;z-index:30;
  background:var(--c-side)!important;border:0!important;box-shadow:var(--c-shadow)!important;
  transition:transform .25s var(--ease),opacity .2s;display:flex!important;opacity:0;pointer-events:none;
}
#p-tools .pn-src{inset-inline-start:248px;transform:translateX(-16px)}
#p-tools .pn-std{inset-inline-end:0;transform:translateX(16px)}
[dir=rtl] #p-tools .pn-src{transform:translateX(16px)}
[dir=rtl] #p-tools .pn-std{transform:translateX(-16px)}
body:not(.wide) #p-tools .pn-src{inset-inline-start:64px}
#p-tools.show-src .pn-src,#p-tools.show-std .pn-std{opacity:1;pointer-events:auto;transform:none}

#p-tools .pn-out{
  position:relative!important;height:100%!important;width:100%!important;background:var(--c-bg)!important;
  display:flex!important;flex-direction:column!important;border:0!important;border-radius:0!important;
}
#p-tools .pn-out>.pn-h{
  height:0!important;padding:0!important;overflow:visible!important;border:0!important;
  position:absolute;top:4px;inset-inline-end:16px;z-index:5;display:flex;gap:6px;width:auto;
}
#p-tools .pn-out>.pn-h #outI,#p-tools .pn-out>.pn-h #outT{display:none!important}
#p-tools .pn-out>.pn-h #clr{background:var(--c-card);border:1px solid var(--c-line);width:32px;height:32px;min-width:32px;border-radius:8px}
#p-tools .pn-out>.pn-h #outS{height:30px;border-radius:999px;background:var(--c-soft)}

/* حالة البداية (Empty Chat): توسيط التحية ومربع المحادثة */
#p-tools .tl.empty .pn-out{
  justify-content:center;align-items:center;padding:0 20px 10vh;
}
#p-tools .tl.empty .tbody{
  flex:0 0 auto;width:100%;max-width:700px;padding:0 0 22px;overflow:visible;
}
#p-tools .tl.empty .hero{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  max-width:none;padding:0;margin:0;text-align:center;
}
#p-tools .tl.empty .hero .lg{
  display:none!important;
}
#p-tools .c-greet{
  display:flex;align-items:center;justify-content:center;gap:12px;margin:0;
  font-family:Georgia,'IBM Plex Sans Arabic',serif;font-size:clamp(28px,4vw,40px);font-weight:400;
  letter-spacing:-.5px;color:var(--c-ink);line-height:1.25;
}
#p-tools .c-greet svg{width:34px;height:34px;color:var(--c-accent);flex:none}
#p-tools .tl.empty .hero h1,#p-tools .tl.empty .hero p,#p-tools .tl.empty .starts{display:none!important}
#p-tools .tl.empty .tl-dock{
  flex:0 0 auto;width:100%;max-width:680px;padding:0;background:transparent;
}

/* مربع المحادثة (Composer) */
#p-tools .comp{
  max-width:700px;width:100%;margin:0 auto;background:var(--c-card);
  border:1px solid var(--c-line);border-radius:20px;padding:12px 14px 10px;
  box-shadow:0 4px 20px -10px rgba(0,0,0,.09);transition:border-color .2s,box-shadow .2s;position:relative;
}
#p-tools .comp:focus-within{
  border-color:color-mix(in srgb,var(--c-ink) 28%,var(--c-line));
  box-shadow:0 10px 30px -12px rgba(0,0,0,.14);
}
#p-tools #say{
  font-size:15px;min-height:40px;max-height:200px;padding:4px 4px 8px;line-height:1.55;background:transparent;color:var(--c-ink);
}
#p-tools .crow{gap:6px;margin-top:4px;align-items:center}
#p-tools .crow #plus{
  width:32px;height:32px;min-width:32px;border-radius:9px;border:0;background:transparent;color:var(--c-mut);
}
#p-tools .crow #plus:hover,#p-tools .crow #plus.open{background:var(--c-soft);color:var(--c-ink)}
.c-mode-seg{
  display:inline-flex;align-items:center;background:var(--c-soft);border-radius:10px;padding:2px;gap:2px;margin-inline-start:2px;
}
.c-mode-seg button{
  height:28px!important;min-width:0!important;width:auto!important;padding:0 11px!important;
  border:0!important;border-radius:8px!important;background:transparent!important;
  font-size:12.5px!important;font-weight:500!important;color:var(--c-mut)!important;
}
.c-mode-seg button.on{
  background:var(--c-card)!important;color:var(--c-ink)!important;font-weight:600!important;
  box-shadow:0 1px 3px rgba(0,0,0,.08);
}
.c-model-lbl{
  font-size:12.5px;color:var(--c-mut);font-weight:500;padding:0 6px;white-space:nowrap;
}
.c-model-lbl b{color:var(--c-ink);font-weight:600}
#p-tools #mic{width:32px;height:32px;min-width:32px;border-radius:9px;color:var(--c-mut)}
#p-tools #mic:hover{background:var(--c-soft);color:var(--c-ink)}
#p-tools #send{
  width:32px;height:32px;min-width:32px;border-radius:9px;background:var(--c-accent);border-color:var(--c-accent);color:#fff;
}
#p-tools #send:hover{filter:brightness(1.06)}

/* ===== قائمة (+) المنبثقة + قائمة Plugins الفرعية (مطابقة للصورة 2) ===== */
.c-pop{
  position:fixed;z-index:55;min-width:236px;background:var(--c-card);border:1px solid var(--c-line);
  border-radius:14px;padding:6px;box-shadow:var(--c-shadow);display:flex;flex-direction:column;gap:1px;
  animation:fade .16s ease-out backwards;
}
.c-pop hr{border:0;border-top:1px solid var(--c-line);margin:5px 4px}
.c-pop-it{
  display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;
  border-radius:9px;padding:8px 10px;font-size:13.5px;font-weight:500;color:var(--c-ink);
  text-align:start;justify-content:flex-start;
}
.c-pop-it:hover,.c-pop-it.active{background:var(--c-soft)}
.c-pop-it svg{width:16px;height:16px;color:var(--c-mut);flex:none}
.c-pop-it .c-meta{margin-inline-start:auto;font-size:11.5px;color:var(--c-mut);display:inline-flex;align-items:center;gap:4px}
.c-pop-it .c-warn{color:#b45309;font-size:11.5px;background:#fef3c7;border-radius:999px;padding:1px 6px;font-weight:600}
.c-pop-it .c-kbd{font-size:10px;border:1px solid var(--c-line);border-radius:4px;padding:0 4px;color:var(--c-mut);font-family:ui-monospace,Consolas,monospace}
.c-pop-search{
  padding:4px 6px 6px;border-bottom:1px solid var(--c-line);margin-bottom:4px;
}
.c-pop-search input{
  margin:0;height:30px;max-width:none;border:0;background:transparent;padding:0 6px;font-size:13px;box-shadow:none!important;
}
.c-pop-scroll{max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:1px;scrollbar-width:thin}
.c-pop-sub{z-index:56;min-width:250px}
.c-tip{
  position:fixed;z-index:58;width:240px;background:#141413;color:#f5f4f0;border-radius:10px;
  padding:10px 12px;font-size:12px;line-height:1.5;box-shadow:0 12px 30px rgba(0,0,0,.35);pointer-events:none;
}
.c-tip b{display:block;font-size:12.5px;margin-bottom:3px;color:#fff}

/* ===== الإكمال التلقائي للأوامر / (مطابق للصورة 3) ===== */
.c-slash{
  position:absolute;bottom:calc(100% + 8px);inset-inline-start:0;width:min(380px,100%);
  max-height:260px;overflow-y:auto;background:var(--c-card);border:1px solid var(--c-line);
  border-radius:14px;padding:6px;box-shadow:var(--c-shadow);z-index:50;display:flex;flex-direction:column;gap:2px;
}
.c-slash-it{
  display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;
  border-radius:9px;padding:7px 10px;text-align:start;justify-content:flex-start;
}
.c-slash-it:hover,.c-slash-it.on{background:var(--c-soft)}
.c-slash-cmd{
  color:var(--c-blue);font-weight:600;font-size:13px;font-family:ui-monospace,Consolas,monospace;direction:ltr;white-space:nowrap;
}
.c-slash-desc{font-size:12px;color:var(--c-mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
.c-slash-tag{font-size:10px;border:1px solid var(--c-line);border-radius:5px;padding:1px 5px;color:var(--c-mut);flex:none}
.c-active-skill{
  display:inline-flex;align-items:center;gap:5px;color:var(--c-blue);background:color-mix(in srgb,var(--c-blue) 10%,transparent);
  border-radius:7px;padding:2px 8px;font-size:12.5px;font-weight:600;margin-inline-end:6px;font-family:ui-monospace,Consolas,monospace;
}

/* ===== صفحة Your library & Plugins / Skills / Connectors / MCP (مطابقة للصورة 4) ===== */
.c-hub{max-width:1040px;margin:0 auto;padding:26px 28px 60px}
.c-hub-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px}
.c-hub-top h1{
  font-family:Georgia,'IBM Plex Sans Arabic',serif;font-size:30px;font-weight:500;letter-spacing:-.4px;margin:0;color:var(--c-ink);
}
.c-hub-search{
  position:relative;width:240px;max-width:100%;
}
.c-hub-search svg{position:absolute;inset-inline-start:11px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--c-mut);pointer-events:none}
.c-hub-search input{
  margin:0;height:34px;border-radius:9px;padding:0 12px;padding-inline-start:34px;font-size:13px;
  background:var(--c-soft);border:1px solid transparent;
}
.c-hub-search input:focus{background:var(--c-card);border-color:var(--c-line);box-shadow:none}
.c-hub-bar{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  border-bottom:1px solid var(--c-line);margin-bottom:20px;
}
.c-hub-tabs{display:flex;gap:18px;align-items:center}
.c-hub-tabs button{
  border:0;background:transparent;border-radius:0;padding:10px 2px;font-size:13.5px;font-weight:500;
  color:var(--c-mut);position:relative;display:inline-flex;align-items:center;gap:6px;
}
.c-hub-tabs button:hover{color:var(--c-ink)}
.c-hub-tabs button.on{color:var(--c-ink);font-weight:600}
.c-hub-tabs button.on::after{content:'';position:absolute;inset:auto 0 -1px 0;height:2px;background:var(--c-ink);border-radius:2px}
.c-hub-cnt{font-size:11px;background:var(--c-soft);border-radius:6px;padding:0 6px;color:var(--c-mut)}
.c-hub-ctrls{display:flex;align-items:center;gap:8px;padding-bottom:8px}
.c-hub-ctrls select,.c-new-btn{
  height:32px;border:1px solid var(--c-line);border-radius:8px;background:var(--c-card);color:var(--c-ink);
  font-size:12.5px;font-weight:500;padding:0 11px;cursor:pointer;
}
.c-new-btn{
  background:var(--c-ink);color:var(--c-bg);border-color:var(--c-ink);font-weight:600;
  display:inline-flex;align-items:center;gap:6px;
}
.c-hub-sec{margin-bottom:26px}
.c-hub-sec-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.c-hub-sec-h b{font-size:13px;font-weight:600;color:var(--c-ink)}
.c-hub-sec-h span{font-size:12px;color:var(--c-mut)}
.c-hub-sec-h button{border:0;background:transparent;padding:2px 6px;font-size:12px;color:var(--c-mut);font-weight:500}
.c-hub-sec-h button:hover{color:var(--c-ink)}
.c-pgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.c-pcard{
  display:flex;align-items:flex-start;gap:12px;width:100%;text-align:start;justify-content:flex-start;
  padding:13px 14px;border-radius:12px;border:1px solid transparent;background:transparent;
  transition:background-color .15s,border-color .15s;min-height:66px;
}
.c-pcard:hover{background:var(--c-soft);border-color:var(--c-line)}
.c-pico{
  width:38px;height:38px;min-width:38px;border-radius:10px;border:1px solid var(--c-line);
  background:var(--c-card);display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--c-ink);
}
.c-pico.conn{background:#eef4ff;border-color:#d8e6ff;color:#1d4ed8}
.c-pico.mcp{background:#ecfdf5;border-color:#d1fae5;color:#047857}
.c-pico.ecg{background:#fef2f2;border-color:#fecaca;color:#b91c1c}
.c-pico.drug{background:#f5f3ff;border-color:#ddd6fe;color:#6d28d9}
.c-pico.icu{background:#fff7ed;border-color:#fed7aa;color:#c2410c}
.c-pico.skill{background:var(--c-soft);color:var(--c-mut);font-family:ui-monospace,Consolas,monospace;font-size:13px}
.c-pbody{flex:1;min-width:0}
.c-pname{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;color:var(--c-ink);line-height:1.3}
.c-pname span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c-pver{width:13px;height:13px;color:var(--c-mut);flex:none}
.c-pdesc{font-size:12.5px;color:var(--c-mut);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c-pbadge{font-size:10px;border:1px solid var(--c-line);border-radius:5px;padding:0 5px;color:var(--c-mut);font-weight:500;flex:none}
.c-pbanner{
  display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:12px;
  background:var(--c-soft);border:1px solid var(--c-line);font-size:13px;color:var(--c-ink);margin-bottom:20px;
}
.c-pbanner button{margin-inline-start:auto;height:28px;border-radius:8px;font-size:12px;padding:0 10px}
.c-browse-link{
  display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;padding:6px 0;
  font-size:13.5px;color:var(--c-mut);font-weight:500;margin-top:8px;
}
.c-browse-link:hover{color:var(--c-ink)}

/* مودال إنشاء Skill / Connector / MCP */
.c-modal-ov{
  position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.42);backdrop-filter:blur(4px);
  display:flex;align-items:center;justify-content:center;padding:16px;
}
.c-modal{
  width:min(520px,100%);background:var(--c-card);border:1px solid var(--c-line);border-radius:18px;
  box-shadow:var(--c-shadow);overflow:hidden;display:flex;flex-direction:column;
}
.c-modal-h{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--c-line)}
.c-modal-h b{font-size:15.5px}
.c-modal-h button{width:30px;height:30px;min-width:30px;padding:0;border:0;background:transparent;border-radius:8px}
.c-modal-b{padding:16px 18px;display:flex;flex-direction:column;gap:10px}
.c-modal-b label{font-size:12.5px;font-weight:600;color:var(--c-mut);display:block;margin-bottom:3px}
.c-modal-b input,.c-modal-b textarea,.c-modal-b select{
  width:100%;max-width:none;margin:0;border:1px solid var(--c-line);border-radius:10px;padding:9px 12px;
  background:var(--c-bg);color:var(--c-ink);font-size:13.5px;
}
.c-modal-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--c-line);background:var(--c-side)}

/* شريط عودة خفيف عند فتح موصل أو مهارة تفاعلية (Question Bank / ECG / Drugs / ICU / Mindmap) */
.c-backbar{
  display:flex;align-items:center;gap:10px;padding:8px 16px;border-bottom:1px solid var(--c-line);
  background:var(--c-side);font-size:13px;font-weight:600;
}
.c-backbar button{height:28px;padding:0 10px;border-radius:8px;font-size:12.5px;display:inline-flex;align-items:center;gap:5px}

/* استجابة الهاتف */
@media(max-width:960px){.c-pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){
  .c-pgrid{grid-template-columns:1fr}
  .c-hub{padding:16px 14px 36px}
  .c-hub-top h1{font-size:24px}
  .c-plan-pill,.c-model-lbl{display:none}
  aside .c-brand-row,aside .c-recents{display:none!important}
  aside{flex-direction:row!important;padding:5px 8px calc(5px + env(safe-area-inset-bottom))!important}
  #p-tools .pn-src,#p-tools .pn-std{top:0;inset-inline-start:0!important;inset-inline-end:0!important;width:100%!important;max-width:100%!important}
}
`;

export const CLAUDE_JS = String.raw`
/* ========== طبقة الواجهة المنظمة (Skills + Connectors + MCP + Chat Home) ========== */
(function(){
  var C_SVG={
    star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.2l1.45 6.4 5.7-3.25-3.25 5.7 6.4 1.45-6.4 1.45 3.25 5.7-5.7-3.25L12 22.8l-1.45-6.4-5.7 3.25 3.25-5.7L1.7 12.5l6.4-1.45-3.25-5.7 5.7 3.25z"/></svg>',
    plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    folder:'M3 6h6l2 3h10v11H3z',
    lib:'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4 1-3 14-4-1',
    compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',
    search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',
    file:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
    up:'M12 16V4M7 9l5-5 5 5M4 20h16',
    arrow:'M9 6l6 6-6 6',
    ext:'M7 17L17 7M9 7h8v8',
    check:'M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
    conn:'M8 12h8M12 8v8M5 12a7 7 0 1 0 14 0a7 7 0 0 0-14 0',
    mcp:'M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4',
    back:'M15 18l-6-6 6-6'
  };
  var C_CHATS_KEY='c_recent_chats_v1';
  var C_CUSTOM_CONN_KEY='c_custom_connectors_v1';
  var C_USER_SKILLS=[];
  var C_DB_SKILLS=[];
  var C_HUB_TAB='artifacts';
  var C_HUB_Q='';
  var C_HUB_TYPE='all';
  var C_SHOW_ALL_BUILTIN=false;
  var C_PLUS_EL=null,C_SUB_EL=null,C_TIP_EL=null,C_SLASH_EL=null,C_SLASH_IDX=0,C_SLASH_LIST=[];

  function cTr(ar,fr,en){return tr({ar:ar,fr:fr,en:en});}
  function cGetJSON(k,def){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v!=null?v:def;}catch(e){return def;}}
  function cSetJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

  /* ===== قائمة المهارات المدمجة (كل أدوات الموقع تتحول إلى Skills) ===== */
  function cBuiltinSkills(){
    return [
      {id:'ecg-generator',kind:'skill',icon:'ecg',letter:'E',cmd:'/ecg',title:'ecg-generator',
        label:cTr('مولّد ECG','Générateur ECG','ECG generator'),
        desc:cTr('ورقة تخطيط قلب 12 اشتقاقاً مع أكثر من 50 حالة تفاعلية','ECG 12 dérivations interactif (+50 cas)','Interactive 12-lead ECG generator with 50+ cases'),
        run:function(){cOpenInteractivePlugin(0);}},
      {id:'drugs-guide',kind:'skill',icon:'drug',letter:'D',cmd:'/drugs',title:'drugs-guide',
        label:cTr('دليل الأدوية','Guide des médicaments','Drugs guide'),
        desc:cTr('بحث في الأدوية والبدائل والتداخلات الدوائية','Médicaments, génériques et interactions','Search medicines, generics & interactions'),
        run:function(){cOpenInteractivePlugin(1);}},
      {id:'icu-room',kind:'skill',icon:'icu',letter:'I',cmd:'/icu',title:'icu-room',
        label:cTr('غرفة الإنعاش','Salle de réanimation','ICU room'),
        desc:cTr('مونيتور حي و56 حالة إنعاش مع الأسباب والتكفل','Moniteur live, 56 situations de réanimation','Live monitor with 56 ICU scenarios & quizzes'),
        run:function(){cOpenInteractivePlugin(2);}},
      {id:'ecos-sim',kind:'skill',icon:'skill',letter:'O',cmd:'/ecos',title:'ecos-sim',
        label:cTr('محاكاة ECOS','Simulation ECOS','OSCE simulator'),
        desc:cTr('محاكاة امتحان تطبيقي مع تقييم فوري','Simulation d’examen pratique ECOS','Interactive practical exam simulation'),
        run:function(){cInsertOrRun('/ecos');}},
      {id:'mind-map',kind:'skill',icon:'skill',letter:'M',cmd:'/schema',title:'mind-map',
        label:cTr('الخرائط الذهنية','Cartes mentales','Mind maps'),
        desc:cTr('محرر خرائط ذهنية وتوليد بالذكاء الاصطناعي','Éditeur visuel de cartes mentales','Visual mind-map editor with AI branching'),
        run:function(){pane('mind');}},
      {id:'summary-pdf',kind:'skill',icon:'skill',letter:'S',cmd:'/explain short',title:'summary-pdf',
        label:cTr('ملخص PDF','Résumé PDF','Summary PDF'),
        desc:cTr('تلخيص الدروس والملفات بصيغة مركّزة ومنظمة','Résumer un cours ou PDF de façon structurée','Create concise structured summaries from files'),
        run:function(){cInsertOrRun('/explain short');}},
      {id:'detailed-explain',kind:'skill',icon:'skill',letter:'X',cmd:'/explain long',title:'detailed-explain',
        label:cTr('شرح مفصل','Explication détaillée','Detailed explanation'),
        desc:cTr('شرح معمّق خطوة بخطوة للمصدر المرفق','Explication approfondie du document','Step-by-step deep explanation of any document'),
        run:function(){cInsertOrRun('/explain long');}},
      {id:'mcq-quiz',kind:'skill',icon:'skill',letter:'Q',cmd:'/quiz',title:'mcq-quiz',
        label:cTr('توليد أسئلة QCM','Générer QCM','MCQ generator'),
        desc:cTr('تحويل أي ملف أو نص إلى اختبار تفاعلي مع تصحيح','Convertir un cours en QCM interactifs','Turn any text or file into interactive MCQs'),
        run:function(){cInsertOrRun('/quiz');}},
      {id:'notes-maker',kind:'skill',icon:'skill',letter:'N',cmd:'/notes',title:'notes-maker',
        label:cTr('نقاط الدرس','Notes de cours','Lesson notes'),
        desc:cTr('استخراج أهم النقاط في قائمة مرتّبة','Extraire les points essentiels','Extract key points as clean bullet notes'),
        run:function(){cInsertOrRun('/notes');}},
      {id:'summary-table',kind:'skill',icon:'skill',letter:'T',cmd:'/table',title:'summary-table',
        label:cTr('جدول مقارنة','Tableau résumé','Summary table'),
        desc:cTr('بناء جدول منظم للمفاهيم والمقارنات','Créer un tableau comparatif structuré','Generate clean structured comparison tables'),
        run:function(){cInsertOrRun('/table');}},
      {id:'differential-dx',kind:'skill',icon:'skill',letter:'V',cmd:'/vs',title:'differential-dx',
        label:cTr('جدول فروق','Différentiel','Differential table'),
        desc:cTr('مقارنة سريعة بين موضوعين أو تشخيصين','Comparaison rapide entre deux concepts','Fast side-by-side comparison table'),
        run:function(){cInsertOrRun('/vs ');}},
      {id:'patient-sim',kind:'skill',icon:'skill',letter:'P',cmd:'/patient',title:'patient-sim',
        label:cTr('مريض افتراضي','Patient simulé','Simulated patient'),
        desc:cTr('محاورة حالة افتراضية خطوة بخطوة','Entretien clinique simulé','Interactive virtual case conversation'),
        run:function(){cInsertOrRun('/patient');}},
      {id:'thorax-xray',kind:'skill',icon:'skill',letter:'R',cmd:'/thorax',title:'thorax-xray',
        label:cTr('حالة أشعة صدر','Télé-thorax','Chest X-ray case'),
        desc:cTr('تدريب تفاعلي على قراءة صور الصدر','Entraînement à la lecture thoracique','Practice chest X-ray interpretation'),
        run:function(){cInsertOrRun('/thorax');}},
      {id:'tlt-reader',kind:'skill',icon:'skill',letter:'L',cmd:'/tlt',title:'tlt-reader',
        label:cTr('تفسير TLT','Lecture TLT','TLT reader'),
        desc:cTr('تحليل صورة أشعة مرفقة','Analyser une image radiologique','Analyze an uploaded radiology image'),
        run:function(){cInsertOrRun('/tlt');}},
      {id:'observation',kind:'skill',icon:'skill',letter:'C',cmd:'/observation',title:'observation',
        label:cTr('كتابة Observation','Observation','Observation note'),
        desc:cTr('توليد نموذج حالة مكتوبة منظمة','Générer une observation structurée','Generate a structured written observation'),
        run:function(){cInsertOrRun('/observation');}},
      {id:'big-case',kind:'skill',icon:'skill',letter:'B',cmd:'/bigcase',title:'big-case',
        label:cTr('حالة ضخمة','Grand cas','Big case'),
        desc:cTr('تحليل حالة مركبة من المصدر المرفق','Cas complexe à partir du document','Complex multi-step case from your source'),
        run:function(){cInsertOrRun('/bigcase');}},
      {id:'transcribe',kind:'skill',icon:'skill',letter:'A',cmd:'/transcribe',title:'transcribe',
        label:cTr('تفريغ صوت','Transcrire','Audio transcribe'),
        desc:cTr('تحويل التسجيلات الصوتية إلى نص مكتوب','Transcrire un enregistrement audio','Convert audio recordings into clean text'),
        run:function(){cInsertOrRun('/transcribe');}},
      {id:'audio-sum',kind:'skill',icon:'skill',letter:'U',cmd:'/audiosum',title:'audio-sum',
        label:cTr('تلخيص صوت','Résumé audio','Audio summary'),
        desc:cTr('تلخيص المحاضرات الصوتية مباشرة','Résumer directement un audio','Summarize audio lectures automatically'),
        run:function(){cInsertOrRun('/audiosum');}},
      {id:'text-to-pdf',kind:'skill',icon:'skill',letter:'F',cmd:'/pdf',title:'text-to-pdf',
        label:cTr('تصدير PDF','Texte → PDF','Text to PDF'),
        desc:cTr('تحويل النص أو الملخص إلى ملف PDF جاهز','Exporter un texte en PDF','Export notes or text into a clean PDF'),
        run:function(){cInsertOrRun('/pdf');}},
      {id:'skill-creator',kind:'skill',icon:'skill',letter:'+',cmd:'/skill-creator',title:'skill-creator',
        label:'skill-creator',
        desc:cTr('إنشاء مهارات جديدة وتعديل المهارات الموجودة وحفظها في حسابك','Créer et modifier des skills personnalisés','Create new skills, modify existing ones, and save them to your account'),
        run:function(){cOpenSkillModal();}}
    ];
  }

  /* ===== الموصلات الموحدة (بنوك الأسئلة = Connector واحد فقط!) ===== */
  function cBuiltinConnectors(){
    return [
      {id:'qbank-connector',kind:'connector',active:true,icon:'conn',letter:'QB',title:cTr('بنوك الأسئلة','Banques de questions','Question Bank'),
        desc:cTr('موصل موحّد لبنك الأسئلة QCM وحالات الامتحان التطبيقي ECOS','Connecteur unique QCM et cas ECOS','Unified connector for QCM & practical exam banks'),
        verified:true,
        run:function(){pane('qb');ready.then(function(){go('mode');});}},
      {id:'community-feed',kind:'connector',active:true,icon:'conn',letter:'F',title:cTr('المحتوى العام','Flux communautaire','Community Feed'),
        desc:cTr('تصفح الدروس والمنشورات المشتركة','Parcourir les cours partagés','Browse shared lessons and public notes'),
        verified:true,
        run:function(){pane('feed');}},
      {id:'workspace-mcp',kind:'mcp',active:true,icon:'mcp',letter:'W',title:'Workspace MCP',
        desc:cTr('ملاحظاتك ومشاريعك ومجلداتك السحابية','Vos notes, projets et dossiers','Your cloud notes, projects & folders'),
        verified:true,
        run:function(){pane('ws');}},
      {id:'lab-mcp',kind:'mcp',active:false,icon:'mcp',letter:'L',title:'Lab MCP',
        desc:cTr('أدوات التجارب والتوليد المتقدم','Outils de laboratoire avancés','Advanced lab & generation workspace'),
        verified:true,
        run:function(){pane('lab');}}
    ];
  }

  function cCustomConnectors(){
    return cGetJSON(C_CUSTOM_CONN_KEY,[]).map(function(x){
      return {
        id:'custom-'+x.id,kind:x.kind||'mcp',active:x.active!==false,icon:x.kind==='connector'?'conn':'mcp',
        letter:(x.name||'C').charAt(0).toUpperCase(),title:x.name,
        desc:x.url||cTr('موصل مخصص','Connecteur personnalisé','Custom connector'),
        custom:true,raw:x,
        run:function(){
          if(x.url&&/^https?:\/\//i.test(x.url))window.open(x.url,'_blank','noopener');
          else toast(x.name);
        }
      };
    });
  }

  function cAllPlugins(){
    var builtins=cBuiltinSkills();
    var byName={};
    builtins.forEach(function(b){byName[b.title]=b;});
    var dbSkills=(C_DB_SKILLS||[]).map(function(s){
      var match=byName[s.name];
      if(match&&s.builtin){
        return {
          id:'skill-'+s.id,kind:'skill',active:true,builtin:true,icon:match.icon,letter:match.letter,
          cmd:match.cmd||('/'+s.name),title:s.name,label:match.label,desc:s.descr||match.desc,run:match.run
        };
      }
      return {
        id:'uskill-'+s.id,kind:'skill',active:!s.builtin,builtin:!!s.builtin,icon:'skill',letter:'/',
        cmd:'/'+s.name,title:s.name,label:'/'+s.name,desc:s.descr||(s.body||'').slice(0,80),userSkill:s,
        run:function(){cInsertOrRun('/'+s.name+' ');}
      };
    });
    var userSkills=dbSkills.filter(function(s){return !s.builtin;});
    var builtinList=dbSkills.filter(function(s){return s.builtin;});
    if(!builtinList.length)builtinList=builtins;
    return {
      connectors:cBuiltinConnectors().concat(cCustomConnectors()),
      builtin:builtinList,
      userSkills:userSkills
    };
  }

  function cLoadUserSkills(){
    return fetch('/api/skills',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'list'})
    }).then(function(r){return r.json();}).then(function(r){
      C_DB_SKILLS=r.items||[];
      C_USER_SKILLS=C_DB_SKILLS.filter(function(s){return !s.builtin;});
      cRenderHub();
      return C_DB_SKILLS;
    }).catch(function(){return C_DB_SKILLS;});
  }

  function cOpenInteractivePlugin(idx){
    pane('plug');
    ready.then(function(){
      if(typeof PLUGINS!=='undefined'&&PLUGINS[idx]&&typeof plgOpen==='function')plgOpen(PLUGINS[idx]);
    });
  }

  function cInsertOrRun(cmd){
    pane('tools');
    var s=$('say');
    if(!s)return;
    s.value=cmd.slice(-1)===' '?cmd:(cmd+' ');
    s.dispatchEvent(new Event('input'));
    s.focus();
  }

  /* ===== سجل المحادثات الأخير (Chats and tasks) ===== */
  function cSaveChat(text){
    var t=String(text||'').trim().replace(/\s+/g,' ').slice(0,64);
    if(!t)return;
    var list=cGetJSON(C_CHATS_KEY,[]).filter(function(x){return x.t!==t;});
    list.unshift({t:t,ts:Date.now()});
    cSetJSON(C_CHATS_KEY,list.slice(0,18));
    cRenderRecents();
  }
  function cRenderRecents(){
    var box=$('cRecList');if(!box)return;
    var list=cGetJSON(C_CHATS_KEY,[]);
    box.innerHTML='';
    if(!list.length){
      el(box,'div','c-rec-empty',esc(cTr('لا توجد محادثات بعد','Aucune discussion','No chats yet')));
      return;
    }
    list.slice(0,12).forEach(function(item){
      var b=btn(box,'c-rec-item','<span class="c-rec-t" dir="auto">'+esc(item.t)+'</span>',function(){
        pane('tools');var s=$('say');if(s){s.value=item.t;s.dispatchEvent(new Event('input'));s.focus();}
      });
      b.title=item.t;
    });
  }

  /* ===== بناء الشريط الجانبي والهيكل العلوي ===== */
  function cSetupShell(){
    var aside=document.querySelector('aside');
    if(!aside||aside.dataset.claudeReady)return;
    aside.dataset.claudeReady='1';

    /* توسيع الشريط الجانبي افتراضياً على سطح المكتب */
    if(!window.matchMedia||!window.matchMedia('(max-width:700px)').matches){
      document.body.classList.add('wide');
    }

    /* صف العلامة التجارية (مثل Claude) */
    var brand=document.createElement('div');
    brand.className='c-brand-row';
    var wideBtn=$('wide');
    var bname=document.createElement('span');
    bname.className='c-brand-name';
    bname.textContent='sinusale';
    brand.appendChild(wideBtn);
    brand.appendChild(bname);
    aside.insertBefore(brand,aside.firstChild);

    /* زر Projects (يفتح Workspace) */
    var projBtn=document.createElement('button');
    projBtn.setAttribute('data-p','proj');
    projBtn.onclick=function(){pane('ws');};
    var libBtn=aside.querySelector('[data-p=lib]');
    aside.insertBefore(projBtn,libBtn);

    /* نقل زر Explore (plug) بعد Your library */
    var plugBtn=aside.querySelector('[data-p=plug]');
    if(plugBtn&&libBtn)aside.insertBefore(plugBtn,libBtn.nextSibling);

    /* قسم سجل المحادثات */
    var rec=document.createElement('div');
    rec.className='c-recents';
    rec.innerHTML='<div class="c-rec-hd"><span id="cRecTitle"></span><button type="button" id="cRecClr" title="Clear"></button></div><div class="c-rec-list" id="cRecList"></div>';
    aside.insertBefore(rec,$('me'));
    var clrBtn=rec.querySelector('#cRecClr');
    if(clrBtn){
      clrBtn.innerHTML=ic('M3 6h18M8 6v12M16 6v12');
      clrBtn.onclick=function(){cSetJSON(C_CHATS_KEY,[]);cRenderRecents();};
    }

    /* شريط الخطة في المنتصف أعلى المحادثة */
    var hdr=document.querySelector('main > header');
    if(hdr){
      var pill=document.createElement('div');
      pill.className='c-plan-pill';
      pill.id='cPlanPill';
      hdr.appendChild(pill);
    }

    /* استبدال الـ Hero داخل #p-tools بالتحية الهادئة */
    var hero=document.querySelector('#p-tools .hero');
    if(hero){
      var gr=document.createElement('h1');
      gr.className='c-greet';
      gr.id='cGreet';
      hero.insertBefore(gr,hero.firstChild);
    }

    /* إضافة وسم النموذج فقط في شريط الإدخال (بدون زر الأدوات) */
    var crow=document.querySelector('#p-tools .crow');
    if(crow){
      var ml=document.createElement('span');
      ml.className='c-model-lbl';
      ml.innerHTML='<b>sinusale</b>';
      crow.insertBefore(ml,$('mic'));
    }

    /* إضافة عنصر شريط العودة لصفحة بنك الأسئلة */
    var qb=document.getElementById('p-qb');
    if(qb&&!qb.querySelector('.c-backbar')){
      var bb=document.createElement('div');
      bb.className='c-backbar';
      bb.innerHTML='<button type="button" id="cQbBack">'+ic(C_SVG.back)+'<span></span></button><span id="cQbTitle"></span>';
      qb.insertBefore(bb,qb.firstChild);
      bb.querySelector('#cQbBack').onclick=function(){pane('lib');};
    }

    /* استبدال #p-lib بمركز المكتبة والمهارات والموصلات (مطابق للصورة 4) */
    var plib=$('p-lib');
    if(plib&&!plib.dataset.claudeHub){
      plib.dataset.claudeHub='1';
      plib.innerHTML='<div class="c-hub" id="cHub"></div>';
    }

    /* زر #new يعود دائماً إلى المحادثة الرئيسية (#p-tools) ويبدأ جلسة جديدة */
    $('new').onclick=function(){
      var clr=$('clr');if(clr)clr.click();
      pane('tools');
      var s=$('say');if(s)setTimeout(function(){s.focus();},60);
    };

    /* ربط زر + بقائمة Plugins المنبثقة (الصورة 2) */
    $('plus').onclick=function(e){
      e.stopPropagation();
      if(C_PLUS_EL)cCloseMenus();
      else cOpenPlusMenu(e.currentTarget);
    };

    /* دردشة عادية مثل Claude بدون اشتراط رفع ملف */
    sendNow=function(){
      var v=$('say').value.trim();
      if(needLogin())return;
      if(PEND){if(!v)return toast(tr(TX.askph));return fire(PEND,v);}
      if(!v)return;
      cSaveChat(v);
      $('say').value='';grow();
      if(v.charAt(0)==='/'){
        var a=actOf(v);
        SIM=!!(a&&a[4]==='sim'&&!(a[3]&1));drawAtts();
        return run({text:v,src:srcBody()},v,a?{n:tr(a[2]),i:a[0],c:1}:{n:v.split(/\s+/)[0],i:'chat',c:1});
      }
      if(SRC)return run({text:'/ask '+v,src:srcBody()},v,{n:tr(ACTS[7][2]),i:'chat',c:1});
      if(SIM)return run({text:v,replyText:lastBot()},v,{n:'',i:'user',c:1});
      return run({text:v,src:null},v,{n:'',i:'chat',c:1});
    };

    /* تسجيل المحادثات عند الإرسال */
    $('send').onclick=sendNow;
    $('say').addEventListener('keydown',function(e){
      if(C_SLASH_EL&&C_SLASH_LIST.length){
        if(e.key==='ArrowDown'){e.preventDefault();C_SLASH_IDX=(C_SLASH_IDX+1)%C_SLASH_LIST.length;cRenderSlash();return;}
        if(e.key==='ArrowUp'){e.preventDefault();C_SLASH_IDX=(C_SLASH_IDX-1+C_SLASH_LIST.length)%C_SLASH_LIST.length;cRenderSlash();return;}
        if(e.key==='Escape'){e.preventDefault();cCloseSlash();return;}
        if((e.key==='Enter'||e.key==='Tab')&&!e.shiftKey){
          e.preventDefault();e.stopImmediatePropagation();
          var picked=C_SLASH_LIST[C_SLASH_IDX];
          if(picked){cCloseSlash();picked.run();}
          return;
        }
      }
      if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
        var v=$('say').value.trim();if(v)cSaveChat(v);
      }
    },true);

    /* إكمال تلقائي عند كتابة / */
    $('say').addEventListener('input',cOnSlashInput);

    /* إغلاق القوائم عند النقر بالخارج */
    document.addEventListener('click',function(e){
      if(C_PLUS_EL&&!e.target.closest('.c-pop')&&!e.target.closest('#plus'))cCloseMenus();
      if(C_SLASH_EL&&!e.target.closest('.c-slash')&&!e.target.closest('#say'))cCloseSlash();
    });

    /* فتح التبويب الرئيسي (tools) مباشرة */
    cUpdateTexts();
    cRenderRecents();
  }

  function cUpdateTexts(){
    var nm=get('uname')||(tgUser&&tgUser().first_name)||'';
    var gr=$('cGreet');
    if(gr){
      var hi=nm?cTr('مرحباً، ','Bonjour, ','Welcome, ')+esc(nm):cTr('كيف أساعدك اليوم؟','Comment puis-je vous aider ?','How can I help you today?');
      gr.innerHTML=C_SVG.star+'<span dir="auto">'+hi+'</span>';
    }
    var say=$('say');
    if(say&&!SRC&&!PEND)say.placeholder=cTr('كيف أساعدك اليوم؟ (اكتب / للمهارات)','Comment puis-je vous aider ? (/ pour les skills)','How can I help you today? (type / for skills)');
    var pp=$('cPlanPill');
    if(pp){
      pp.innerHTML='<span>'+esc(cTr('الخطة المجانية','Offre gratuite','Free plan'))+'</span> · <button type="button" id="cUpgBtn">'+esc(cTr('ترقية','Mettre à niveau','Upgrade'))+'</button>';
      var ub=$('cUpgBtn');if(ub)ub.onclick=function(){if(typeof openSub==='function')openSub();else openSettings('acc');};
    }
    var rt=$('cRecTitle');if(rt)rt.textContent=cTr('المحادثات والمهام','Discussions et tâches','Chats and tasks');
    var qbB=document.querySelector('#cQbBack span'),qbT=$('cQbTitle');
    if(qbB)qbB.textContent=cTr('رجوع','Retour','Back');
    if(qbT)qbT.textContent=cTr('موصل بنوك الأسئلة','Connecteur Banques de questions','Question Bank Connector');

    /* تسميات الشريط الجانبي المنظم */
    var newB=$('new');if(newB)newB.innerHTML=ic(I.plus)+'<span>'+esc(cTr('جديد','Nouveau','New'))+'</span>';
    var navs=[
      ['feed',C_SVG.search,cTr('بحث','Rechercher','Search')],
      ['proj',C_SVG.folder,cTr('المشاريع','Projets','Projects')],
      ['lib',C_SVG.lib,cTr('مكتبتك','Bibliothèque','Your library')],
      ['plug',C_SVG.compass,cTr('استكشف','Explorer','Explore'),'<em class="c-beta">Beta</em>']
    ];
    navs.forEach(function(a){
      var b=document.querySelector('aside [data-p='+a[0]+']');
      if(b){
        b.innerHTML=ic(a[1])+'<span>'+esc(a[2])+'</span>'+(a[3]||'');
        b.title=a[2];b.setAttribute('aria-label',a[2]);
      }
    });
  }

  /* ===== قائمة (+) المنبثقة (الصورة 2) ===== */
  function cCloseMenus(){
    if(C_PLUS_EL){C_PLUS_EL.remove();C_PLUS_EL=null;}
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var p=$('plus');if(p)p.classList.remove('open');
  }
  function cShowTip(anchor,title,desc){
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var tip=document.createElement('div');
    tip.className='c-tip';
    tip.innerHTML='<b>'+esc(title)+'</b>'+esc(desc);
    document.body.appendChild(tip);
    var left=rtl()?(r.left-248):(r.right+8);
    if(left<8)left=r.right+8;
    if(left+248>innerWidth)left=Math.max(8,r.left-248);
    tip.style.left=left+'px';
    tip.style.top=Math.max(8,Math.min(innerHeight-110,r.top))+'px';
    C_TIP_EL=tip;
  }
  function cOpenPlusMenu(anchor){
    cCloseMenus();
    anchor.classList.add('open');
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop';
    var addItem=function(icon,label,extra,onClick,onHover){
      var b=btn(pop,'c-pop-it',ic(icon)+'<span>'+esc(label)+'</span>'+(extra?'<span class="c-meta">'+extra+'</span>':''),function(ev){
        if(onHover&&!onClick)return;
        cCloseMenus();onClick(ev);
      });
      if(onHover)b.onmouseenter=function(){onHover(b);};
      return b;
    };
    addItem(C_SVG.up,cTr('رفع ملف','Importer','Upload'),'<span class="c-kbd">Ctrl+U</span>',function(){if(!needLogin())$('fi').click();});
    addItem(C_SVG.file,cTr('لصق نص كمصدر','Coller un texte','Paste text'),'',function(){$('p-tools').classList.add('show-src');if(typeof openPaste==='function')openPaste();});
    addItem(C_SVG.grid,cTr('مخرجاتك ومهاراتك','Vos artefacts','Your artifacts'),'',function(){C_HUB_TAB='artifacts';pane('lib');});
    addItem(C_SVG.folder,cTr('إضافة إلى مشروع','Ajouter à un projet','Add to project'),ic(C_SVG.arrow),function(){pane('ws');});
    el(pop,'hr','');
    var plgBtn=addItem(C_SVG.plug,cTr('المهارات والإضافات','Plugins & Skills','Plugins'),ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(plgBtn);
    },function(b){cOpenPluginsSub(b);});
    el(pop,'hr','');
    addItem(C_SVG.conn,cTr('بنوك الأسئلة (Connector)','Banques de questions','Question Bank'),'<span class="c-kbd">QB</span>',function(){
      pane('qb');ready.then(function(){go('mode');});
    });

    document.body.appendChild(pop);
    var top=Math.max(12,r.top-pop.offsetHeight-8);
    var left=rtl()?Math.max(8,r.right-pop.offsetWidth):Math.min(innerWidth-pop.offsetWidth-8,r.left);
    pop.style.top=top+'px';pop.style.left=left+'px';
    C_PLUS_EL=pop;
  }

  function cOpenPluginsSub(anchor){
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var sub=document.createElement('div');
    sub.className='c-pop c-pop-sub';
    sub.innerHTML='<div class="c-pop-search"><input type="search" id="cSubQ" placeholder="'+esc(cTr('بحث في المهارات…','Rechercher…','Search plugins'))+'"></div><div class="c-pop-scroll" id="cSubList"></div><hr>';
    var mng=btn(sub,'c-pop-it',ic(C_SVG.plug)+'<span>'+esc(cTr('إدارة المهارات والـ Artifacts','Gérer les Artifacts','Add or manage Artifacts'))+'</span><span class="c-meta">'+ic(C_SVG.ext)+'</span>',function(){
      cCloseMenus();C_HUB_TAB='artifacts';pane('lib');
    });
    mng.style.fontWeight='600';

    document.body.appendChild(sub);
    var left=rtl()?(r.left-sub.offsetWidth-6):(r.right+6);
    if(left<8||left+sub.offsetWidth>innerWidth-8)left=Math.max(8,Math.min(innerWidth-sub.offsetWidth-8,r.left));
    sub.style.left=left+'px';
    sub.style.top=Math.max(12,Math.min(innerHeight-sub.offsetHeight-12,r.top-14))+'px';
    C_SUB_EL=sub;

    function fill(q){
      var box=sub.querySelector('#cSubList');box.innerHTML='';
      var ql=String(q||'').toLowerCase().trim();
      var all=cAllPlugins();
      var items=[
        {title:cTr('الموصلات (Connectors)','Connecteurs','Connectors'),desc:cTr('بنوك الأسئلة وMCP وخدمات خارجية','Banques de questions & MCP','Question Bank, MCP & external services'),ico:C_SVG.conn,run:function(){C_HUB_TAB='artifacts';C_HUB_TYPE='connector';pane('lib');}},
        {title:cTr('الملفات والمصادر','Fichiers et sources','Files'),desc:cTr('رفع وإدارة ملفات المحادثة','Importer et gérer les fichiers','Upload and manage chat source files'),ico:C_SVG.file,run:function(){$('p-tools').classList.add('show-src');}}
      ];
      items.forEach(function(it){
        if(ql&&it.title.toLowerCase().indexOf(ql)<0)return;
        var b=btn(box,'c-pop-it',ic(it.ico)+'<span>'+esc(it.title)+'</span><span class="c-meta">'+ic(C_SVG.arrow)+'</span>',function(){cCloseMenus();it.run();});
        b.onmouseenter=function(){cShowTip(b,it.title,it.desc);};
      });
      el(box,'hr','');
      all.userSkills.concat(all.builtin).forEach(function(sk){
        var hay=(sk.title+' '+sk.label+' '+sk.desc+' '+(sk.cmd||'')).toLowerCase();
        if(ql&&hay.indexOf(ql)<0)return;
        var b=btn(box,'c-pop-it',ic(C_SVG.file)+'<span>'+esc(sk.title)+'</span>',function(){cCloseMenus();sk.run();});
        b.onmouseenter=function(){cShowTip(b,sk.title,sk.desc);};
      });
    }
    fill('');
    var qi=sub.querySelector('#cSubQ');
    if(qi){qi.oninput=function(){fill(qi.value);};}
  }

  /* ===== الإكمال التلقائي للأمر / (الصورة 3) ===== */
  function cCloseSlash(){
    if(C_SLASH_EL){C_SLASH_EL.remove();C_SLASH_EL=null;}
    C_SLASH_LIST=[];C_SLASH_IDX=0;
  }
  function cOnSlashInput(){
    var s=$('say');if(!s)return;
    var v=s.value;
    if(!v||v.charAt(0)!=='/'||v.indexOf('\n')>=0){cCloseSlash();return;}
    var q=v.slice(1).toLowerCase().trim();
    var all=cAllPlugins();
    C_SLASH_LIST=all.userSkills.concat(all.builtin).filter(function(sk){
      if(!q)return true;
      return (sk.title+' '+(sk.cmd||'')+' '+sk.label+' '+sk.desc).toLowerCase().indexOf(q)>=0;
    }).slice(0,10);
    if(!C_SLASH_LIST.length){cCloseSlash();return;}
    C_SLASH_IDX=0;
    cRenderSlash();
  }
  function cRenderSlash(){
    var comp=document.querySelector('#p-tools .comp');if(!comp)return;
    if(!C_SLASH_EL){
      C_SLASH_EL=document.createElement('div');
      C_SLASH_EL.className='c-slash';
      comp.appendChild(C_SLASH_EL);
    }
    C_SLASH_EL.innerHTML='';
    C_SLASH_LIST.forEach(function(sk,i){
      var b=btn(C_SLASH_EL,'c-slash-it'+(i===C_SLASH_IDX?' on':''),
        '<span class="c-slash-cmd">'+esc(sk.cmd||('/'+sk.title))+'</span>'+
        '<span class="c-slash-desc">'+esc(sk.label)+'</span>'+
        '<span class="c-slash-tag">skill</span>',
        function(){cCloseSlash();sk.run();}
      );
      b.onmouseenter=function(){C_SLASH_IDX=i;all('.c-slash-it',function(el,k){el.classList.toggle('on',k===i);});};
    });
  }

  /* ===== مركز المكتبة والمهارات والموصلات (الصورة 4) ===== */
  function cCardHtml(item){
    var icCls=item.icon==='conn'?'conn':item.icon==='mcp'?'mcp':item.icon==='ecg'?'ecg':item.icon==='drug'?'drug':item.icon==='icu'?'icu':'skill';
    var badge=item.kind==='connector'?'<span class="c-pbadge">Connector</span>':item.kind==='mcp'?'<span class="c-pbadge">MCP</span>':'';
    var ver=item.verified?'<span class="c-pver">'+ic(C_SVG.check)+'</span>':'';
    return '<div class="c-pico '+icCls+'">'+esc(item.letter)+'</div>'+
      '<div class="c-pbody"><div class="c-pname"><span dir="auto">'+esc(item.title)+'</span>'+ver+badge+'</div>'+
      '<div class="c-pdesc" dir="auto">'+esc(item.desc||'')+'</div></div>';
  }

  function cRenderHub(){
    var root=$('cHub');if(!root)return;
    var all=cAllPlugins();
    var q=C_HUB_Q.toLowerCase().trim();
    var match=function(x){
      if(C_HUB_TYPE!=='all'){
        if(C_HUB_TYPE==='skill'&&x.kind!=='skill')return false;
        if(C_HUB_TYPE==='connector'&&x.kind!=='connector')return false;
        if(C_HUB_TYPE==='mcp'&&x.kind!=='mcp')return false;
      }
      if(!q)return true;
      return (x.title+' '+(x.label||'')+' '+(x.desc||'')).toLowerCase().indexOf(q)>=0;
    };

    var active=all.connectors.filter(function(c){return c.active;}).concat(all.userSkills).filter(match);
    var notActive=all.connectors.filter(function(c){return !c.active;}).filter(match);
    var builtin=all.builtin.filter(match);
    var shownBuiltin=C_SHOW_ALL_BUILTIN?builtin:builtin.slice(0,6);

    var h='';
    h+='<div class="c-hub-top"><h1>'+esc(cTr('مكتبتك','Votre bibliothèque','Your library'))+'</h1>';
    h+='<div class="c-hub-search">'+ic(C_SVG.search)+'<input id="cHubQ" type="search" value="'+esc(C_HUB_Q)+'" placeholder="'+esc(cTr('بحث في الإضافات…','Rechercher…','Search plugins'))+'"></div></div>';

    h+='<div class="c-hub-bar"><div class="c-hub-tabs">';
    [['recents',cTr('الأخيرة','Récents','Recents')],
     ['artifacts','Artifacts',all.userSkills.length+all.builtin.length+all.connectors.filter(function(c){return c.active;}).length],
     ['chats',cTr('المحادثات','Chats','Chats')]].forEach(function(t){
      h+='<button type="button" data-ht="'+t[0]+'" class="'+(C_HUB_TAB===t[0]?'on':'')+'">'+esc(t[1])+(t[2]?'<span class="c-hub-cnt">'+t[2]+'</span>':'')+'</button>';
    });
    h+='</div><div class="c-hub-ctrls">';
    if(C_HUB_TAB==='artifacts'){
      h+='<select id="cHubType"><option value="all">'+esc(cTr('الكل','Tout','All types'))+'</option><option value="skill">'+esc(cTr('المهارات (Skills)','Skills','Skills'))+'</option><option value="connector">'+esc(cTr('الموصلات (Connectors)','Connecteurs','Connectors'))+'</option><option value="mcp">MCP</option></select>';
      h+='<button type="button" class="c-new-btn" id="cHubNew">'+esc(cTr('جديد ▾','Nouveau ▾','New ▾'))+'</button>';
    }
    h+='</div></div>';

    if(C_HUB_TAB==='artifacts'){
      if(active.length){
        h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>'+esc(cTr('نشطة (Active)','Actifs','Active'))+'</b><span>'+active.length+'</span></div><div class="c-pgrid" id="cGridActive"></div></div>';
      }
      if(builtin.length){
        h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>'+esc(cTr('مهارات مدمجة مع sinusale','Inclus avec sinusale','Included with sinusale'))+'</b>'+(builtin.length>6?'<button type="button" id="cShowAllBtn">'+(C_SHOW_ALL_BUILTIN?esc(cTr('عرض أقل','Voir moins','Show less')):esc(cTr('عرض الكل','Voir tout','Show all'))+' '+builtin.length)+'</button>':'')+'</div><div class="c-pgrid" id="cGridBuiltin"></div></div>';
      }
      if(notActive.length){
        h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>'+esc(cTr('موصلات غير نشطة','Non actifs','Not active'))+'</b></div><div class="c-pgrid" id="cGridOff"></div></div>';
      }
      h+='<button type="button" class="c-browse-link" id="cGoExplore">'+esc(cTr('تصفح في استكشف ←','Parcourir dans Explorer →','Browse in Explore →'))+'</button>';
    }else if(C_HUB_TAB==='chats'){
      var chats=cGetJSON(C_CHATS_KEY,[]).filter(function(x){return !q||x.t.toLowerCase().indexOf(q)>=0;});
      h+='<div class="c-hub-sec"><div class="c-pgrid" id="cGridChats"></div></div>';
    }else{
      h+='<div class="c-hub-sec"><div class="c-pbanner"><span>'+esc(cTr('افتح المشاريع أو أدوات التوليد أو الخرائط الذهنية للوصول لكل ملفاتك.','Accédez à vos projets, cartes et fichiers.','Access your projects, mind maps, and saved items.'))+'</span><button type="button" id="cOpenWs">'+esc(cTr('المشاريع','Projets','Projects'))+'</button></div><div class="c-pgrid" id="cGridQuick"></div></div>';
    }

    root.innerHTML=h;

    var qi=$('cHubQ');if(qi)qi.oninput=function(){C_HUB_Q=qi.value;cRenderHub();var n=$('cHubQ');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);}};
    var ts=$('cHubType');if(ts){ts.value=C_HUB_TYPE;ts.onchange=function(){C_HUB_TYPE=ts.value;cRenderHub();};}
    all('[data-ht]',function(b){b.onclick=function(){C_HUB_TAB=b.dataset.ht;cRenderHub();};});
    var sa=$('cShowAllBtn');if(sa)sa.onclick=function(){C_SHOW_ALL_BUILTIN=!C_SHOW_ALL_BUILTIN;cRenderHub();};
    var ge=$('cGoExplore');if(ge)ge.onclick=function(){pane('plug');};
    var ow=$('cOpenWs');if(ow)ow.onclick=function(){pane('ws');};
    var nb=$('cHubNew');if(nb)nb.onclick=function(e){e.stopPropagation();cOpenNewDropdown(nb);};

    var fillGrid=function(id,list){
      var g=$(id);if(!g)return;
      list.forEach(function(item){
        var b=btn(g,'c-pcard',cCardHtml(item),function(){item.run();});
        b.title=item.desc||item.title;
      });
    };
    fillGrid('cGridActive',active);
    fillGrid('cGridBuiltin',shownBuiltin);
    fillGrid('cGridOff',notActive);

    var gc=$('cGridChats');
    if(gc){
      var list=cGetJSON(C_CHATS_KEY,[]).filter(function(x){return !q||x.t.toLowerCase().indexOf(q)>=0;});
      if(!list.length)el(gc,'div','mut',esc(cTr('لا توجد محادثات محفوظة بعد','Aucune discussion','No saved chats yet')));
      list.forEach(function(x){
        btn(gc,'c-pcard','<div class="c-pico skill">#</div><div class="c-pbody"><div class="c-pname"><span dir="auto">'+esc(x.t)+'</span></div><div class="c-pdesc">'+esc(new Date(x.ts).toLocaleDateString())+'</div></div>',function(){
          pane('tools');var s=$('say');if(s){s.value=x.t;s.dispatchEvent(new Event('input'));s.focus();}
        });
      });
    }
    var gq=$('cGridQuick');
    if(gq){
      fillGrid('cGridQuick',all.connectors.slice(0,2).concat(all.builtin.slice(0,4)));
    }
  }

  /* ===== قائمة New v (الصورة 4) ===== */
  function cOpenNewDropdown(anchor){
    cCloseMenus();
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop';
    var add=function(ico,txt,fn){btn(pop,'c-pop-it',ic(ico)+'<span>'+esc(txt)+'</span>',function(){cCloseMenus();fn();});};
    add(C_SVG.up,cTr('رفع إضافة (Plugin)','Importer un plugin','Upload plugin'),function(){pane('plug');});
    add(C_SVG.conn,cTr('إضافة موصل / MCP مخصص','Ajouter un connecteur MCP','Add custom connector / MCP'),cOpenConnectorModal);
    add(C_SVG.file,cTr('إنشاء مهارة (Skill)','Créer un skill','Create a skill'),cOpenSkillModal);
    add('M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z',cTr('الإنشاء بالذكاء الاصطناعي','Créer avec l’IA','Create with AI'),function(){cInsertOrRun('/skill-creator ');});
    document.body.appendChild(pop);
    pop.style.top=(r.bottom+6)+'px';
    pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rtl()?r.left:r.right-pop.offsetWidth))+'px';
    C_PLUS_EL=pop;
  }

  /* ===== مودال إنشاء Skill (مربوط مباشرة بـ /api/skills وقاعدة البيانات) ===== */
  function cOpenSkillModal(){
    var ov=document.createElement('div');
    ov.className='c-modal-ov';
    ov.innerHTML='<div class="c-modal"><div class="c-modal-h"><b>'+esc(cTr('إنشاء مهارة جديدة','Nouveau skill','Create a skill'))+'</b><button type="button" id="cmX">✕</button></div>'+
      '<div class="c-modal-b">'+
      '<div><label>'+esc(cTr('اسم الأمر (a-z, 0-9, -)','Nom (a-z, 0-9, -)','Name (a-z, 0-9, -)'))+'</label><input id="cmSkName" dir="ltr" placeholder="my-skill"></div>'+
      '<div><label>'+esc(cTr('الوصف','Description','Description'))+'</label><input id="cmSkDesc" placeholder="'+esc(cTr('ماذا تفعل هذه المهارة؟','Que fait ce skill ?','What does this skill do?'))+'"></div>'+
      '<div><label>'+esc(cTr('التعليمات','Instructions','Instructions'))+'</label><textarea id="cmSkBody" rows="6" dir="auto" placeholder="'+esc(cTr('اكتب التعليمات التي سيتبعها المساعد...','Écrivez les instructions...','Write instructions for the assistant...'))+'"></textarea></div>'+
      '</div><div class="c-modal-f"><button type="button" id="cmCancel">'+esc(cTr('إلغاء','Annuler','Cancel'))+'</button><button type="button" class="solid" id="cmSave">'+esc(cTr('حفظ','Enregistrer','Save'))+'</button></div></div>';
    document.body.appendChild(ov);
    var close=function(){ov.remove();};
    ov.querySelector('#cmX').onclick=close;
    ov.querySelector('#cmCancel').onclick=close;
    ov.onclick=function(e){if(e.target===ov)close();};
    ov.querySelector('#cmSave').onclick=function(){
      if(needLogin()){close();return;}
      post('/api/skills',{act:'save',name:ov.querySelector('#cmSkName').value,descr:ov.querySelector('#cmSkDesc').value,body:ov.querySelector('#cmSkBody').value})
        .then(function(){toast('✓ '+cTr('تم حفظ المهارة','Skill enregistré','Skill saved'));close();cLoadUserSkills();})
        .catch(function(){toast(cTr('تحقق من الاسم (a-z, 0-9, -) والتعليمات','Vérifiez le nom et les instructions','Check name (a-z, 0-9, -) and instructions'));});
    };
  }

  /* ===== مودال إضافة Connector / MCP مخصص ===== */
  function cOpenConnectorModal(){
    var ov=document.createElement('div');
    ov.className='c-modal-ov';
    ov.innerHTML='<div class="c-modal"><div class="c-modal-h"><b>'+esc(cTr('إضافة موصل أو خادم MCP','Ajouter un connecteur / MCP','Add custom connector / MCP'))+'</b><button type="button" id="cmX">✕</button></div>'+
      '<div class="c-modal-b">'+
      '<div><label>'+esc(cTr('النوع','Type','Type'))+'</label><select id="cmCnKind"><option value="mcp">MCP Server</option><option value="connector">Connector</option></select></div>'+
      '<div><label>'+esc(cTr('الاسم','Nom','Name'))+'</label><input id="cmCnName" placeholder="e.g. GitHub, Supabase, Notion"></div>'+
      '<div><label>'+esc(cTr('الرابط / Endpoint','URL / Endpoint','URL / Endpoint'))+'</label><input id="cmCnUrl" dir="ltr" placeholder="https://..."></div>'+
      '</div><div class="c-modal-f"><button type="button" id="cmCancel">'+esc(cTr('إلغاء','Annuler','Cancel'))+'</button><button type="button" class="solid" id="cmSave">'+esc(cTr('إضافة','Ajouter','Add'))+'</button></div></div>';
    document.body.appendChild(ov);
    var close=function(){ov.remove();};
    ov.querySelector('#cmX').onclick=close;
    ov.querySelector('#cmCancel').onclick=close;
    ov.onclick=function(e){if(e.target===ov)close();};
    ov.querySelector('#cmSave').onclick=function(){
      var nm=ov.querySelector('#cmCnName').value.trim();
      var url=ov.querySelector('#cmCnUrl').value.trim();
      var kind=ov.querySelector('#cmCnKind').value;
      if(!nm){toast(cTr('أدخل الاسم','Entrez un nom','Enter a name'));return;}
      var list=cGetJSON(C_CUSTOM_CONN_KEY,[]);
      list.push({id:Date.now(),name:nm,url:url,kind:kind,active:true});
      cSetJSON(C_CUSTOM_CONN_KEY,list);
      toast('✓ '+nm);close();cRenderHub();
    };
  }

  /* ===== ربط مع pane() و setLang() ===== */
  var _origPane=pane;
  pane=function(p){
    cCloseMenus();cCloseSlash();
    document.body.classList.toggle('c-subpane',p!=='tools');
    _origPane(p);
    if(p==='lib'){ready.then(function(){cLoadUserSkills();cRenderHub();});}
    if(p==='tools'){$('p-tools').classList.remove('show-src','show-std');cUpdateTexts();}
  };
  var _origSetLang=setLang;
  setLang=function(l){
    _origSetLang(l);
    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  };

  /* تشغيل التهيئة */
  cSetupShell();
  pane('tools');
  ready.then(function(){cLoadUserSkills();cUpdateTexts();});
})();
`;
