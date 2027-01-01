/* src/frontend/styles/theme.css.js : تنسيقات الواجهة الكاملة (الألوان، الشريط الجانبي، الدردشة، اللوحة الجانبية، والهاتف) */
export const THEME_CSS = String.raw`
/* ===== هوية بصرية هادئة ومتناسقة ===== */
:root{
  --c-bg:#ffffff;--c-side:#f7f6f3;--c-card:#ffffff;--c-soft:#f2f0eb;--c-hover:#eae7e0;
  --c-ink:#141413;--c-mut:#6e6b64;--c-line:#e6e2da;--c-accent:#c96442;--c-blue:#2563eb;
  --c-shadow:0 16px 40px -14px rgba(20,20,19,.18),0 2px 8px -2px rgba(20,20,19,.06);
}
[data-theme=cream]{
  --c-bg:#f6efdf;--c-side:#efe6d1;--c-card:#fcf7ea;--c-soft:#e8dec6;--c-hover:#e2d7bc;
  --c-ink:#2b2417;--c-mut:#7a6e55;--c-line:#dfd2b4;
}
[data-theme=dark]{
  --c-bg:#141413;--c-side:#1b1a19;--c-card:#201f1d;--c-soft:#292825;--c-hover:#32302d;
  --c-ink:#f5f4f0;--c-mut:#9b9890;--c-line:#33312d;--c-accent:#d97757;--c-blue:#60a5fa;
  --c-shadow:0 18px 44px -12px rgba(0,0,0,.55),0 2px 8px -2px rgba(0,0,0,.3);
}
body{background:var(--c-bg);color:var(--c-ink)}

/* ===== الشريط الجانبي النظيف: New + Your library + Explore artifacts + Sessions ===== */
aside{
  width:64px;background:var(--c-side);border-inline-end:1px solid var(--c-line);
  padding:12px 8px 10px;gap:2px;align-items:center;
}
body.wide aside{width:254px;align-items:stretch;padding:12px 10px 10px}
aside .c-brand-row{display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:0 4px;min-height:36px}
aside .c-brand-name{display:none;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:700;letter-spacing:-.4px;color:var(--c-ink);white-space:nowrap}
body.wide aside .c-brand-name{display:inline}
aside #wide{
  border:0;background:transparent;min-width:34px;width:34px;height:34px;padding:0;border-radius:8px;color:var(--c-mut);flex:none;
}
aside #wide:hover{background:var(--c-hover);color:var(--c-ink)}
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
  background:var(--c-card);color:var(--c-ink);border:1px solid var(--c-line);margin-bottom:6px;font-weight:600;
  box-shadow:0 1px 2px rgba(0,0,0,.04);
}
aside button#new:hover{background:var(--c-hover)}
aside button#new svg{color:var(--c-ink)}

/* إزالة Search و Projects وجميع التبويبات القديمة نهائياً */
aside button[data-p=feed],aside button[data-p=proj],aside button[data-p=mind],
aside button[data-p=lab],aside button[data-p=ws],aside button[data-p=up],
aside button[data-p=con],aside button[data-p=skill],aside button[data-p=flow],
aside button[data-p=tools],aside button[data-p=qb]{display:none!important}
aside button[data-p=lib],aside button[data-p=plug]{display:flex!important}

/* سجل الجلسات لكل مستخدم (Chats and tasks) */
.c-recents{display:none;flex:1;min-height:0;overflow-y:auto;margin-top:14px;padding-top:10px;border-top:1px solid var(--c-line);scrollbar-width:thin}
body.wide .c-recents{display:flex;flex-direction:column}
.c-rec-hd{display:flex;align-items:center;justify-content:space-between;padding:2px 8px 6px;font-size:11.5px;font-weight:600;color:var(--c-mut);letter-spacing:.02em}
.c-rec-list{display:flex;flex-direction:column;gap:2px}
.c-rec-row{display:flex;align-items:center;gap:2px;border-radius:8px;padding-inline-end:2px}
.c-rec-row:hover,.c-rec-row.on{background:var(--c-hover)}
.c-rec-item{
  flex:1;min-width:0;display:flex!important;align-items:center!important;justify-content:flex-start!important;
  height:32px!important;padding:0 8px!important;border-radius:8px!important;font-size:13px!important;
  color:var(--c-mut)!important;font-weight:400!important;text-align:start;overflow:hidden;background:transparent!important;
}
.c-rec-row:hover .c-rec-item,.c-rec-row.on .c-rec-item{color:var(--c-ink)!important;font-weight:500!important}
.c-rec-item .c-rec-t{display:inline!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}
.c-rec-del{
  width:24px!important;min-width:24px!important;height:24px!important;padding:0!important;border-radius:6px!important;
  opacity:0;color:var(--c-mut)!important;background:transparent!important;display:grid!important;place-items:center!important;
}
.c-rec-row:hover .c-rec-del{opacity:.8}
.c-rec-del:hover{opacity:1!important;color:var(--no)!important;background:var(--c-soft)!important}
.c-rec-empty{font-size:12px;color:var(--c-mut);padding:6px 10px;opacity:.75}

/* زر الملف الشخصي */
aside .me{margin-top:auto;height:44px;padding:0 6px;border-radius:10px}
aside .me:hover{background:var(--c-hover)}
aside .me .pav{width:28px;height:28px;min-width:28px;max-width:28px;font-size:12px;background:#1f6f54;color:#fff}
aside .me span{font-size:13px;font-weight:500}

/* الهيدر العلوي */
main>header{
  height:48px;padding:0 16px;border-bottom:0;background:transparent;position:relative;z-index:4;
}
#title{font-size:14px;font-weight:600;color:var(--c-mut);opacity:0;pointer-events:none}
body.c-subpane #title{opacity:1;pointer-events:auto;color:var(--c-ink)}
.c-plan-pill{display:none!important}
header .group{border-color:var(--c-line);background:var(--c-card)}

/* ===== شاشة المحادثة الرئيسية (#p-tools) ===== */
#p-tools.on{display:block;overflow:hidden;background:var(--c-bg)}
#p-tools .tl{
  display:block!important;grid-template-columns:none!important;grid-template-areas:none!important;
  height:100%;max-width:none;padding:0;margin:0;position:relative;
}
#p-tools .rz,#p-tools .tabs,#p-tools .pn-std{display:none!important}
#p-tools .pn-src{
  position:fixed!important;top:48px;bottom:0;width:300px;max-width:88vw;z-index:30;
  background:var(--c-side)!important;border:0!important;box-shadow:var(--c-shadow)!important;
  transition:transform .25s var(--ease),opacity .2s;display:flex!important;opacity:0;pointer-events:none;
  inset-inline-start:254px;transform:translateX(-16px);
}
[dir=rtl] #p-tools .pn-src{transform:translateX(16px)}
body:not(.wide) #p-tools .pn-src{inset-inline-start:64px}
#p-tools.show-src .pn-src{opacity:1;pointer-events:auto;transform:none}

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

/* حالة البداية (Empty Chat) */
#p-tools .tl.empty .pn-out{
  justify-content:center;align-items:center;padding:0 20px 10vh;
}
#p-tools .tl.empty .tbody{
  flex:0 0 auto;width:100%;max-width:720px;padding:0 0 22px;overflow:visible;
}
#p-tools .tl.empty .hero{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  max-width:none;padding:0;margin:0;text-align:center;
}
#p-tools .tl.empty .hero .lg,#p-tools .tl.empty .hero h1:not(.c-greet),#p-tools .tl.empty .hero p,#p-tools .tl.empty .starts{display:none!important}
#p-tools .c-greet{
  display:flex;align-items:center;justify-content:center;gap:12px;margin:0;
  font-family:Georgia,'IBM Plex Sans Arabic',serif;font-size:clamp(28px,4vw,40px);font-weight:400;
  letter-spacing:-.5px;color:var(--c-ink);line-height:1.25;
}
#p-tools .c-greet svg{display:none!important}
#p-tools .tl.empty .tl-dock{
  flex:0 0 auto;width:100%;max-width:700px;padding:0;background:transparent;
}

/* مربع المحادثة (Composer) */
#p-tools .comp{
  max-width:720px;width:100%;margin:0 auto;background:var(--c-card);
  border:1px solid var(--c-line);border-radius:20px;padding:12px 14px 10px;
  box-shadow:0 4px 22px -10px rgba(0,0,0,.09);transition:border-color .2s,box-shadow .2s;position:relative;
}
#p-tools .comp:focus-within{
  border-color:color-mix(in srgb,var(--c-ink) 26%,var(--c-line));
  box-shadow:0 12px 32px -14px rgba(0,0,0,.14);
}
#p-tools #say{
  font-size:15px;min-height:42px;max-height:200px;padding:4px 4px 8px;line-height:1.55;background:transparent;color:var(--c-ink);
}
#p-tools .crow{gap:6px;margin-top:4px;align-items:center}
#p-tools .crow #plus{
  width:32px;height:32px;min-width:32px;border-radius:9px;border:0;background:transparent;color:var(--c-mut);
}
#p-tools .crow #plus:hover,#p-tools .crow #plus.open{background:var(--c-soft);color:var(--c-ink)}
.c-model-btn{
  display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:9px;
  border:1px solid transparent;background:transparent;color:var(--c-mut);font-size:12.5px;font-weight:500;
  white-space:nowrap;cursor:pointer;
}
.c-model-btn:hover,.c-model-btn.open{background:var(--c-soft);color:var(--c-ink)}
.c-model-btn b{color:var(--c-ink);font-weight:600}
.c-model-pop{min-width:296px;padding:6px}
.c-mp-it{
  display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;
  border-radius:10px;padding:9px 11px;text-align:start;justify-content:flex-start;cursor:pointer;
}
.c-mp-it:hover{background:var(--c-soft)}
.c-mp-txt{flex:1;min-width:0}
.c-mp-top{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;color:var(--c-ink)}
.c-mp-badge{font-size:10.5px;font-weight:500;border:1px solid var(--c-line);border-radius:6px;padding:0 6px;color:var(--c-mut)}
.c-mp-desc{font-size:12px;color:var(--c-mut);margin-top:2px}
.c-mp-chk{color:var(--c-blue);font-weight:700;font-size:14px;flex:none}
/* كتلة التفكير المنظم القابلة للطي */
.c-think{
  border:1px solid var(--c-line);border-radius:12px;background:var(--c-side);
  padding:8px 12px;margin-bottom:6px;font-size:13px;
}
.c-think summary{
  cursor:pointer;font-weight:500;color:var(--c-mut);list-style:none;display:flex;align-items:center;gap:7px;
  user-select:none;
}
.c-think summary::-webkit-details-marker{display:none}
.c-think[open] summary{color:var(--c-ink);margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--c-line)}
.c-think-body{color:var(--c-mut);line-height:1.65;white-space:pre-wrap;font-size:12.5px}
#p-tools #mic{width:32px;height:32px;min-width:32px;border-radius:9px;color:var(--c-mut)}
#p-tools #mic:hover{background:var(--c-soft);color:var(--c-ink)}
#p-tools #send{
  width:32px;height:32px;min-width:32px;border-radius:9px;background:var(--c-ink);border-color:var(--c-ink);color:var(--c-bg);
}
#p-tools #send:hover{opacity:.88}

/* ===== لوحة Artifact الجانبية (مطابقة لصورة Claude Split-Pane) ===== */
#p-tools.has-art .tl{
  display:flex!important;flex-direction:row!important;width:100%!important;height:100%!important;
}
#p-tools.has-art .pn-out{
  flex:1 1 50%!important;min-width:0!important;width:50%!important;border-inline-end:1px solid var(--c-line)!important;
}
.c-art-panel{
  display:none;flex:1 1 50%;min-width:340px;max-width:65%;height:100%;flex-direction:column;
  background:var(--c-card);position:relative;z-index:10;overflow:hidden;
}
#p-tools.has-art .c-art-panel{display:flex}
.c-art-panel.full{position:fixed;inset:0;max-width:none;width:100%;z-index:68}
.c-ap-tabs{
  display:flex;align-items:center;gap:6px;height:48px;padding:0 12px;border-bottom:1px solid var(--c-line);
  background:var(--c-card);flex:none;overflow-x:auto;scrollbar-width:none;
}
.c-ap-tabs::-webkit-scrollbar{display:none}
.c-ap-tab{
  display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 10px;border-radius:8px;
  border:1px solid transparent;background:transparent;color:var(--c-mut);font-size:13px;font-weight:500;
  white-space:nowrap;flex:none;cursor:pointer;
}
.c-ap-tab:hover{background:var(--c-soft);color:var(--c-ink)}
.c-ap-tab.on{background:var(--c-soft);border-color:var(--c-line);color:var(--c-ink);font-weight:600}
.c-ap-tab .c-tx{
  border:0;background:transparent;padding:0 2px;font-size:12px;color:var(--c-mut);border-radius:4px;line-height:1;cursor:pointer;
}
.c-ap-tab .c-tx:hover{color:var(--c-ink);background:var(--c-hover)}
.c-ap-sp{flex:1}
.c-ap-ib{
  width:30px;height:30px;min-width:30px;padding:0;border:0;background:transparent;border-radius:8px;
  color:var(--c-mut);display:grid;place-items:center;flex:none;
}
.c-ap-ib:hover{background:var(--c-soft);color:var(--c-ink)}
.c-ap-bar{
  display:flex;align-items:center;justify-content:space-between;gap:10px;height:46px;padding:0 14px;
  border-bottom:1px solid var(--c-line);background:var(--c-card);flex:none;
}
.c-ap-seg{
  display:inline-flex;align-items:center;background:var(--c-soft);border:1px solid var(--c-line);
  border-radius:8px;padding:2px;gap:2px;
}
.c-ap-seg button{
  height:26px;padding:0 9px;border:0;background:transparent;border-radius:6px;
  color:var(--c-mut);display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:500;
}
.c-ap-seg button.on{background:var(--c-card);color:var(--c-ink);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.07)}
.c-ap-copy{
  height:28px;padding:0 11px;border:1px solid var(--c-line);background:var(--c-card);color:var(--c-ink);
  border-radius:8px;font-size:12.5px;font-weight:500;display:inline-flex;align-items:center;gap:5px;
}
.c-ap-copy:hover{background:var(--c-soft)}
.c-ap-body{flex:1;min-height:0;overflow:auto;position:relative;background:var(--c-bg)}
.c-ap-body iframe{width:100%;height:100%;border:0;display:block}
.c-ap-body pre{
  margin:0;padding:18px;font:12.5px/1.65 ui-monospace,Consolas,monospace;direction:ltr;text-align:left;
  white-space:pre-wrap;color:var(--c-ink);background:var(--c-bg);min-height:100%;
}
/* عارض الكود المرقّم والملوّن (مطابق لصورة Claude) */
.c-code-wrap{
  direction:ltr;text-align:left;font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  font-size:12.5px;line-height:1.68;padding:14px 0 28px;background:var(--c-bg);min-height:100%;overflow:auto;
  tab-size:2;
}
.c-code-row{display:flex;align-items:flex-start;padding:0 18px 0 0;min-width:max-content}
.c-code-row:hover{background:color-mix(in srgb,var(--c-soft) 65%,transparent)}
.c-code-ln{
  width:48px;min-width:48px;padding:0 14px 0 10px;text-align:right;user-select:none;-webkit-user-select:none;
  color:var(--c-mut);opacity:.62;font-size:12px;flex:none;
}
.c-code-txt{flex:1;min-width:0;white-space:pre;color:var(--c-ink)}
/* ألوان التمييز البرمجي (Light & Cream) */
.c-hl-tag{color:#0550ae}
.c-hl-attr{color:#6639ba}
.c-hl-str{color:#0a7e48}
.c-hl-kw{color:#cf222e;font-weight:500}
.c-hl-num{color:#0550ae}
.c-hl-com{color:#6e7781;font-style:italic}
.c-hl-prop{color:#8250df}
.c-hl-val{color:#b31d28}
.c-hl-fn{color:#0969da}
/* ألوان التمييز البرمجي (Dark) */
[data-theme=dark] .c-hl-tag{color:#7ee787}
[data-theme=dark] .c-hl-attr{color:#d2a8ff}
[data-theme=dark] .c-hl-str{color:#a5d6ff}
[data-theme=dark] .c-hl-kw{color:#ff7b72}
[data-theme=dark] .c-hl-num{color:#79c0ff}
[data-theme=dark] .c-hl-com{color:#8b949e}
[data-theme=dark] .c-hl-prop{color:#d2a8ff}
[data-theme=dark] .c-hl-val{color:#ffa657}
[data-theme=dark] .c-hl-fn{color:#79c0ff}
.c-ap-body>#p-ecg,.c-ap-body>#p-drugs,.c-ap-body>#p-etio,.c-ap-body>#p-qb{display:block!important;position:relative!important;inset:auto!important;height:auto!important;min-height:100%;padding:12px}

/* بطاقة الاختصار الصغيرة داخل الدردشة (مثل "Focus timer / Code · HTML") */
.c-art-chip{
  display:flex;align-items:center;gap:12px;width:100%;max-width:420px;padding:12px 14px;margin:4px 0;
  border-radius:12px;border:1px solid var(--c-line);background:var(--c-soft);text-align:start;justify-content:flex-start;
  cursor:pointer;transition:border-color .15s,background-color .15s,box-shadow .15s;
}
.c-art-chip:hover,.c-art-chip.on{
  background:var(--c-card);border-color:color-mix(in srgb,var(--c-ink) 28%,var(--c-line));
  box-shadow:0 4px 14px -8px rgba(0,0,0,.18);
}
.c-art-chip-ico{
  width:34px;height:34px;min-width:34px;border-radius:9px;background:var(--c-card);border:1px solid var(--c-line);
  display:grid;place-items:center;font-size:13px;font-weight:700;color:var(--c-ink);
}
.c-art-chip-t{flex:1;min-width:0}
.c-art-chip-t b{display:block;font-size:13.5px;font-weight:600;color:var(--c-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c-art-chip-t small{display:block;font-size:11.5px;color:var(--c-mut);margin-top:1px}

/* ===== بطاقة Artifact التفاعلية الاحتياطية ===== */
.c-inline-art{
  width:100%;background:var(--c-card);border:1px solid var(--c-line);border-radius:18px;
  overflow:hidden;box-shadow:0 10px 30px -20px rgba(0,0,0,.22);margin:4px 0;
}
.c-inline-art.full{
  position:fixed;inset:12px;z-index:65;margin:0;border-radius:18px;display:flex;flex-direction:column;
  box-shadow:0 28px 80px -20px rgba(0,0,0,.45);
}
.c-ia-h{
  display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--c-line);
  background:var(--c-side);flex:none;
}
.c-ia-ico{
  width:30px;height:30px;border-radius:8px;background:var(--c-soft);border:1px solid var(--c-line);
  display:grid;place-items:center;font-weight:700;font-size:13px;color:var(--c-ink);flex:none;
}
.c-ia-t{flex:1;min-width:0}
.c-ia-t b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c-ia-t small{display:block;font-size:11.5px;color:var(--c-mut)}
.c-ia-a{display:flex;gap:4px;flex:none}
.c-ia-a button{
  height:28px;min-width:28px;padding:0 9px;border-radius:8px;border:1px solid var(--c-line);
  background:var(--c-card);font-size:12px;font-weight:500;display:inline-flex;align-items:center;gap:4px;
}
.c-ia-b{
  position:relative;overflow:auto;min-height:460px;max-height:72vh;background:var(--c-bg);padding:0;
}
.c-inline-art.full .c-ia-b{flex:1;max-height:none}
.c-ia-b iframe{width:100%;height:560px;border:0;display:block}
.c-inline-art.full .c-ia-b iframe{height:100%}
.c-ia-b>#p-ecg,.c-ia-b>#p-drugs,.c-ia-b>#p-etio{display:block!important;height:auto!important;min-height:460px}
.c-ia-b .wrap{max-width:none;padding:16px}

/* ===== قائمة (+) المنبثقة + قائمة Skills الفرعية ===== */
.c-pop{
  position:fixed;z-index:55;min-width:242px;background:var(--c-card);border:1px solid var(--c-line);
  border-radius:14px;padding:6px;box-shadow:var(--c-shadow);display:flex;flex-direction:column;gap:1px;
  animation:fade .15s ease-out backwards;
}
.c-pop hr{border:0;border-top:1px solid var(--c-line);margin:5px 4px}
.c-pop-it{
  display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;
  border-radius:9px;padding:8px 10px;font-size:13.5px;font-weight:500;color:var(--c-ink);
  text-align:start;justify-content:flex-start;
}
.c-pop-it:hover{background:var(--c-soft)}
.c-pop-it svg{width:16px;height:16px;color:var(--c-mut);flex:none}
.c-pop-it .c-meta{margin-inline-start:auto;font-size:11.5px;color:var(--c-mut);display:inline-flex;align-items:center;gap:4px}
.c-pop-it .c-kbd{font-size:10px;border:1px solid var(--c-line);border-radius:4px;padding:0 4px;color:var(--c-mut);font-family:ui-monospace,Consolas,monospace}
.c-pop-search{padding:4px 6px 6px;border-bottom:1px solid var(--c-line);margin-bottom:4px}
.c-pop-search input{margin:0;height:30px;max-width:none;border:0;background:transparent;padding:0 6px;font-size:13px;box-shadow:none!important}
.c-pop-scroll{max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:1px;scrollbar-width:thin}
.c-pop-sub{z-index:56;min-width:256px}
.c-tip{
  position:fixed;z-index:58;width:244px;background:#141413;color:#f5f4f0;border-radius:10px;
  padding:10px 12px;font-size:12px;line-height:1.5;box-shadow:0 12px 30px rgba(0,0,0,.35);pointer-events:none;
}
.c-tip b{display:block;font-size:12.5px;margin-bottom:3px;color:#fff}

/* ===== الإكمال التلقائي للأوامر / ===== */
.c-slash{
  position:absolute;bottom:calc(100% + 8px);inset-inline-start:0;width:min(410px,100%);
  max-height:280px;overflow-y:auto;background:var(--c-card);border:1px solid var(--c-line);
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

/* ===== صفحة Artifacts & Skills & Connectors (Your library + Explore artifacts) ===== */
.c-hub{max-width:1060px;margin:0 auto;padding:28px 28px 64px;min-height:100%}
.c-hub-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:16px}
.c-hub-top h1{
  font-family:Georgia,'IBM Plex Sans Arabic',serif;font-size:30px;font-weight:500;letter-spacing:-.4px;margin:0;color:var(--c-ink);
}
.c-hub-search{position:relative;width:250px;max-width:100%}
.c-hub-search svg{position:absolute;inset-inline-start:11px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--c-mut);pointer-events:none}
.c-hub-search input{
  margin:0;height:36px;border-radius:10px;padding:0 12px;padding-inline-start:34px;font-size:13px;
  background:var(--c-soft);border:1px solid transparent;
}
.c-hub-search input:focus{background:var(--c-card);border-color:var(--c-line);box-shadow:none}
.c-hub-bar{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  margin-bottom:22px;
}
.c-seg-tabs{
  display:inline-flex;align-items:center;background:var(--c-soft);border:1px solid var(--c-line);
  border-radius:10px;padding:3px;gap:2px;
}
.c-seg-tabs button{
  border:0;background:transparent;border-radius:8px;padding:6px 12px;font-size:13px;font-weight:500;
  color:var(--c-mut);display:inline-flex;align-items:center;gap:6px;white-space:nowrap;
}
.c-seg-tabs button:hover{color:var(--c-ink)}
.c-seg-tabs button.on{background:var(--c-card);color:var(--c-ink);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.c-pgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.c-pico img{width:100%;height:100%;object-fit:cover;border-radius:9px;display:block}
.c-pver-blue{width:15px;height:15px;display:inline-grid;place-items:center;flex:none}
.c-pver-blue svg{width:15px;height:15px;fill:#1d9bf0;stroke:none}
.c-pver-blue svg path+path{fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.c-hub-cnt{font-size:11px;background:var(--c-soft);border-radius:6px;padding:0 6px;color:var(--c-mut)}
.c-hub-ctrls{display:flex;align-items:center;gap:8px}
.c-new-btn{
  height:34px;border:1px solid var(--c-ink);border-radius:9px;background:var(--c-ink);color:var(--c-bg);
  font-size:13px;font-weight:600;padding:0 14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;
}
.c-new-btn:hover{opacity:.88}
.c-hub-sec{margin-bottom:28px}
.c-hub-sec-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.c-hub-sec-h b{font-size:13.5px;font-weight:600;color:var(--c-ink)}
.c-hub-sec-h span{font-size:12px;color:var(--c-mut)}
.c-hub-sec-h button{border:0;background:transparent;padding:2px 8px;font-size:12px;color:var(--c-mut);font-weight:500}
.c-hub-sec-h button:hover{color:var(--c-ink)}
.c-pcard-sub{font-size:11.5px;color:var(--c-mut);margin-top:4px;display:flex;align-items:center;gap:5px;opacity:.85}
.c-pcard-sub .c-dot{opacity:.5}
.c-pcard{
  display:flex;align-items:flex-start;gap:12px;width:100%;text-align:start;justify-content:flex-start;
  padding:14px;border-radius:14px;border:1px solid var(--c-line);background:var(--c-card);
  transition:background-color .15s,border-color .15s,transform .15s,box-shadow .15s;min-height:74px;
}
.c-pcard:hover{background:var(--c-soft);border-color:color-mix(in srgb,var(--c-ink) 22%,var(--c-line));transform:translateY(-1px);box-shadow:0 8px 20px -14px rgba(0,0,0,.22)}
.c-pico{
  width:40px;height:40px;min-width:40px;border-radius:10px;border:1px solid var(--c-line);
  background:var(--c-soft);display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--c-ink);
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
.c-pdesc{font-size:12.5px;color:var(--c-mut);margin-top:3px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.c-pbadge{font-size:10px;border:1px solid var(--c-line);border-radius:5px;padding:0 5px;color:var(--c-mut);font-weight:500;flex:none}

/* ===== صفحة تفاصيل المهارة / الإضافة (مطابقة للصورة) ===== */
.c-dt{max-width:980px;margin:0 auto;padding:22px 28px 64px}
.c-dt-back{
  display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;padding:4px 8px;
  border-radius:8px;font-size:13px;font-weight:500;color:var(--c-mut);margin-bottom:16px;
}
.c-dt-back:hover{background:var(--c-soft);color:var(--c-ink)}
.c-dt-head{display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:18px}
.c-dt-ico{
  width:52px;height:52px;min-width:52px;border-radius:14px;border:1px solid var(--c-line);
  background:var(--c-soft);display:grid;place-items:center;font-size:20px;font-weight:700;color:var(--c-ink);overflow:hidden;
}
.c-dt-ico img{width:100%;height:100%;object-fit:cover;display:block}
.c-dt-meta{flex:1;min-width:180px}
.c-dt-title{display:flex;align-items:center;gap:8px;font-size:24px;font-weight:600;color:var(--c-ink);line-height:1.25}
.c-dt-sub{font-size:13px;color:var(--c-mut);margin-top:3px;direction:ltr;unicode-bidi:isolate}
.c-dt-acts{display:flex;align-items:center;gap:8px;flex:none}
.c-dt-acts .c-dt-add{
  height:36px;padding:0 18px;border-radius:9px;border:1px solid var(--c-ink);
  background:var(--c-ink);color:var(--c-bg);font-size:13.5px;font-weight:600;
}
.c-dt-acts .c-dt-add.added{background:var(--c-card);color:var(--c-ink);border-color:var(--c-line)}
.c-dt-acts .c-dt-btn{
  height:36px;padding:0 12px;border-radius:9px;border:1px solid var(--c-line);background:var(--c-card);
  color:var(--c-ink);font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:6px;
}
.c-dt-tabs{display:flex;gap:20px;border-bottom:1px solid var(--c-line);margin-bottom:20px}
.c-dt-tabs button{
  border:0;background:transparent;border-radius:0;padding:10px 2px;font-size:13.5px;font-weight:500;
  color:var(--c-mut);position:relative;display:inline-flex;align-items:center;gap:6px;
}
.c-dt-tabs button.on{color:var(--c-ink);font-weight:600}
.c-dt-tabs button.on::after{content:'';position:absolute;inset:auto 0 -1px 0;height:2px;background:var(--c-ink);border-radius:2px}
.c-dt-body{font-size:14.5px;line-height:1.75;color:var(--c-ink)}
.c-dt-card{
  background:var(--c-card);border:1px solid var(--c-line);border-radius:14px;padding:16px 18px;margin-top:16px;
}
.c-dt-card pre{
  margin:8px 0 0;padding:12px;border-radius:10px;background:var(--c-soft);border:1px solid var(--c-line);
  font:12.5px/1.6 ui-monospace,Consolas,monospace;overflow-x:auto;direction:ltr;text-align:left;
}
.c-files-box{
  display:grid;grid-template-columns:240px minmax(0,1fr);border:1px solid var(--c-line);
  border-radius:14px;overflow:hidden;background:var(--c-card);min-height:380px;
}
.c-files-tree{
  background:var(--c-side);border-inline-end:1px solid var(--c-line);padding:12px 8px;
  display:flex;flex-direction:column;gap:2px;font-size:13px;
}
.c-ft-dir{padding:6px 10px;font-weight:600;color:var(--c-mut);font-size:12px}
.c-ft-it{
  display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;
  border-radius:8px;padding:7px 10px;font-size:13px;color:var(--c-ink);text-align:start;justify-content:flex-start;
  font-family:ui-monospace,Consolas,monospace;
}
.c-ft-it:hover{background:var(--c-hover)}
.c-ft-it.on{background:var(--c-soft);font-weight:600}
.c-files-view{display:flex;flex-direction:column;min-width:0}
.c-fv-h{
  display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--c-line);
  font-family:ui-monospace,Consolas,monospace;font-size:12.5px;color:var(--c-mut);background:var(--c-card);
}
.c-fv-b{flex:1;padding:18px 20px;overflow:auto;font-size:13.5px;line-height:1.7}
.c-fv-b pre{margin:0;font:12.5px/1.6 ui-monospace,Consolas,monospace;direction:ltr;text-align:left;white-space:pre-wrap}
.c-empty-lib{
  text-align:center;padding:42px 20px;border:1px dashed var(--c-line);border-radius:16px;background:var(--c-side);color:var(--c-mut);
}
.c-empty-lib b{display:block;color:var(--c-ink);font-size:15px;margin-bottom:6px}
.c-empty-lib button{margin-top:12px;background:var(--c-ink);color:var(--c-bg);border-color:var(--c-ink);border-radius:9px;padding:8px 16px;font-weight:600}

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

/* شريط عودة للـ Artifacts في #p-plug */
#p-lib,#p-plug{overflow:auto!important;background:var(--c-bg)}
#p-plug .c-hub-wrap{min-height:100%}

/* شارة الموصل النشط فوق مربع الدردشة */
.c-conn-bar{display:flex;flex-wrap:wrap;gap:6px;padding:0 2px 6px}
.c-conn-pill{
  display:inline-flex;align-items:center;gap:7px;background:var(--c-soft);border:1px solid var(--c-line);
  border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600;color:var(--c-ink);
}
.c-conn-pill img{width:16px;height:16px;border-radius:50%;object-fit:cover}
.c-conn-pill button{
  border:0;background:transparent;padding:0 2px;font-size:12px;color:var(--c-mut);cursor:pointer;line-height:1;
}
.c-conn-pill button:hover{color:var(--c-ink)}

/* بطاقة جلسة بنوك الأسئلة داخل الدردشة */
.c-qb-card{
  width:100%;background:var(--c-card);border:1px solid var(--c-line);border-radius:18px;
  overflow:hidden;box-shadow:0 10px 28px -18px rgba(0,0,0,.16);
}
.c-qb-h{
  display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--c-line);
  background:var(--c-side);
}
.c-qb-h img{width:26px;height:26px;border-radius:7px;object-fit:cover}
.c-qb-ht{flex:1;min-width:0}
.c-qb-ht b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c-qb-ht small{display:block;font-size:11.5px;color:var(--c-mut)}
.c-qb-stats{display:flex;gap:6px;align-items:center;font-size:12px;font-weight:600}
.c-qb-stats span{background:var(--c-card);border:1px solid var(--c-line);border-radius:999px;padding:2px 9px}
.c-qb-prog{height:4px;background:var(--c-soft)}
.c-qb-prog i{display:block;height:100%;background:var(--c-ink);transition:width .35s var(--ease)}
.c-qb-b{padding:16px 18px}
.c-qb-tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.c-qb-tags span{font-size:11.5px;background:var(--c-soft);border:1px solid var(--c-line);border-radius:999px;padding:2px 10px;color:var(--c-mut)}
.c-qb-q{font-size:15.5px;font-weight:600;line-height:1.65;margin:0 0 14px;white-space:pre-wrap}
.c-qb-opts{display:flex;flex-direction:column;gap:8px}
.c-qb-opt{
  display:flex;align-items:center;gap:12px;width:100%;text-align:start;justify-content:flex-start;
  padding:11px 14px;border-radius:12px;border:1.5px solid var(--c-line);background:var(--c-card);
  color:var(--c-ink);font-size:14px;line-height:1.5;transition:border-color .15s,background-color .15s;
}
.c-qb-opt:hover:not(:disabled){border-color:var(--c-ink);background:var(--c-side)}
.c-qb-opt b{
  width:26px;height:26px;min-width:26px;border-radius:50%;background:var(--c-soft);
  display:grid;place-items:center;font-size:12.5px;flex:none;
}
.c-qb-opt span{flex:1;min-width:0}
.c-qb-opt.sel{border-color:var(--c-ink);background:var(--c-soft)}
.c-qb-opt.sel b{background:var(--c-ink);color:var(--c-bg)}
.c-qb-opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--c-card))}
.c-qb-opt.ok b{background:var(--ok);color:#fff}
.c-qb-opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--c-card))}
.c-qb-opt.no b{background:var(--no);color:#fff}
.c-qb-ex{
  margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--c-soft);border:1px solid var(--c-line);
  font-size:13.5px;line-height:1.7;white-space:pre-wrap;
}
.c-qb-ex b{display:block;font-size:12.5px;margin-bottom:4px;color:var(--c-ink)}
.c-qb-f{
  display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 18px;
  border-top:1px solid var(--c-line);background:var(--c-side);
}
.c-qb-f button{height:34px;padding:0 16px;border-radius:9px;font-size:13px;font-weight:600}
.c-qb-res{text-align:center;padding:24px 18px}
.c-qb-ring{
  width:116px;height:116px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center;
  background:conic-gradient(var(--c-ink) calc(var(--p) * 1%),var(--c-soft) 0);
}
.c-qb-ring span{
  width:92px;height:92px;border-radius:50%;background:var(--c-card);display:grid;place-items:center;
  font-size:24px;font-weight:700;
}

/* استجابة الهاتف */
@media(max-width:960px){.c-pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){
  .c-pgrid,.c-files-box{grid-template-columns:1fr}
  .c-files-tree{border-inline-end:0;border-bottom:1px solid var(--c-line)}
  #p-tools.has-art .c-art-panel{position:fixed;inset:0;width:100%;max-width:none;min-width:0;z-index:68}
  #p-tools.has-art .pn-out{width:100%!important;border-inline-end:0!important}
  .c-hub{padding:16px 14px 36px}
  .c-hub-top h1{font-size:24px}
  .c-plan-pill,.c-model-btn span.c-eff-lbl{display:none}
  aside .c-brand-row,aside .c-recents{display:none!important}
  aside{flex-direction:row!important;padding:5px 8px calc(5px + env(safe-area-inset-bottom))!important}
  #p-tools .pn-src{top:0;inset-inline-start:0!important;width:100%!important;max-width:100%!important}
  .c-ia-b{min-height:380px}
}
`;
