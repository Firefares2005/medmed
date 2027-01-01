/* claude-ui.js : واجهة موحّدة بأسلوب Claude — المحادثة هي الشاشة الوحيدة، كل شيء Skill،
   جلب المهارات من قاعدة البيانات، حفظ الجلسات لكل مستخدم، وفتح المهارات التفاعلية داخل الدردشة مباشرة */

export const CLAUDE_CSS = String.raw`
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

export const CLAUDE_JS = String.raw`
/* ========== طبقة الواجهة الموحدة: كل شيء داخل الدردشة + Artifacts + جلسات محفوظة لكل مستخدم ========== */
(function(){
  var C_SVG={
    star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.2l1.45 6.4 5.7-3.25-3.25 5.7 6.4 1.45-6.4 1.45 3.25 5.7-5.7-3.25L12 22.8l-1.45-6.4-5.7 3.25 3.25-5.7L1.7 12.5l6.4-1.45-3.25-5.7 5.7 3.25z"/></svg>',
    plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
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
    trash:'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
    full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'
  };
  var C_CUSTOM_CONN_KEY='c_custom_connectors_v1';
  var C_DB_SKILLS=[];
  var C_USER_SKILLS=[];
  var C_D1_PLUGINS=[];
  var C_HUB_TAB='all';
  var C_HUB_Q='';
  var C_CUR_SESSION=null;
  var C_DETAIL_ITEM=null;
  var C_DETAIL_RETURN='plug';
  var C_ACTIVE_CONNECTOR=null;
  var C_MODEL=get('c_model')||'nephron';
  var C_EFFORT=get('c_effort')||'medium';
  var C_MODEL_LIST=[
    {id:'cortex',name:'Cortex',badge:'Ultra 550B',desc:cTr('الأقوى للتفكير العميق والمهام المعقدة (OpenRouter)','Ultra 550B (OpenRouter)','For your toughest challenges (Nemotron Ultra 550B)')},
    {id:'nephron',name:'Nephron',badge:'GPT-OSS 120B',desc:cTr('متوازن وعالي الكفاءة للمهام اليومية والطبية','Équilibré (GPT-OSS 120B)','Most efficient for everyday & medical tasks')},
    {id:'shiro',name:'Shiro',badge:'Fast',desc:cTr('الأسرع للإجابات السريعة','Le plus rapide','Fastest for quick answers')}
  ];
  var C_MOUNTED={};
  var C_PLUS_EL=null,C_SUB_EL=null,C_TIP_EL=null,C_SLASH_EL=null,C_SLASH_IDX=0,C_SLASH_LIST=[];

  function cToggleQBankConnector(on){
    C_ACTIVE_CONNECTOR=on?'qbank':null;
    var bar=$('cConnBar');
    if(!bar){
      var comp=document.querySelector('#p-tools .comp');
      if(comp){
        bar=document.createElement('div');
        bar.id='cConnBar';bar.className='c-conn-bar';
        comp.insertBefore(bar,comp.firstChild);
      }
    }
    if(bar){
      bar.innerHTML='';
      bar.hidden=!C_ACTIVE_CONNECTOR;
      if(C_ACTIVE_CONNECTOR){
        var pill=el(bar,'span','c-conn-pill','<img src="/sinusale-icon" alt=""><span>'+esc(cTr('بنوك الأسئلة (sinusale)','Banques de questions','Question Bank'))+'</span>');
        btn(pill,'','✕',function(){cToggleQBankConnector(false);});
      }
    }
    var say=$('say');
    if(say){
      say.placeholder=C_ACTIVE_CONNECTOR
        ?cTr('اكتب المادة أو الدرس أو اطلب سيشن كاملة (مثال: 10 أسئلة في الكارديو)...','Sujet, module ou session complète…','Ask for a topic or full exam session…')
        :cTr('كيف أساعدك اليوم؟ (اكتب / للمهارات)','Comment puis-je vous aider ? (/ pour les skills)','How can I help you today? (type / for skills)');
    }
  }

  /* تشغيل إضافات D1 داخل iframe معزول */
  function cRunPluginHtml(box,code){
    var ifr=document.createElement('iframe');
    ifr.setAttribute('sandbox','allow-scripts allow-forms');
    ifr.style.cssText='width:100%;height:100%;border:0;background:#fff';
    var raw=String(code||'');
    var doc=/^\s*<!doctype|^\s*<html/i.test(raw)?raw:
      '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{--bg:#fff;--card:#fff;--soft:#f3f1ec;--ink:#141413;--mut:#6e6b64;--line:#e6e2da}*{box-sizing:border-box}body{margin:0;padding:14px;font-family:Inter,sans-serif;background:var(--bg);color:var(--ink)}</style></head><body>'+raw+'</body></html>';
    ifr.srcdoc=doc;
    box.innerHTML='';
    box.appendChild(ifr);
  }

  /* ===== بطاقة جلسة بنوك الأسئلة التفاعلية داخل الدردشة ===== */
  function cRenderQBankCard(data){
    var feed=$('feed');if(!feed)return;
    var qs=(data&&data.questions)||[];
    if(!qs.length)return;
    var card=el(feed,'div','msg c-qb-card');
    var st={i:0,ans:{},checked:{},qs:qs,title:data.title||'QCM',source:data.source||'sinusale QBank',end:false};

    function draw(){
      var n=st.qs.length,i=st.i,q=st.qs[i];
      var okN=0,noN=0;
      st.qs.forEach(function(item,idx){
        if(!st.checked[idx])return;
        var picked=st.ans[idx]||[];
        var right=item.ans||[0];
        var same=picked.length===right.length&&picked.every(function(v,k){return v===right[k];});
        if(same)okN++;else noN++;
      });

      var h='<div class="c-qb-h">'+
        '<img src="/sinusale-icon" alt="">'+
        '<div class="c-qb-ht"><b dir="auto">'+esc(st.title)+'</b><small>'+esc(st.source)+'</small></div>'+
        '<div class="c-qb-stats"><span dir="ltr">'+(st.end?n:i+1)+' / '+n+'</span><span style="color:var(--ok)" dir="ltr">✓ '+okN+'</span><span style="color:var(--no)" dir="ltr">✗ '+noN+'</span></div>'+
      '</div>'+
      '<div class="c-qb-prog"><i style="width:'+Math.round((Object.keys(st.checked).length/n)*100)+'%"></i></div>';

      if(st.end){
        var pct=n?Math.round((okN/n)*100):0;
        h+='<div class="c-qb-res">'+
          '<div class="c-qb-ring" style="--p:'+pct+'"><span dir="ltr">'+pct+'%</span></div>'+
          '<h3 style="margin:0 0 6px">'+esc(cTr('نتيجة الجلسة','Score de la session','Session Score'))+'</h3>'+
          '<div class="mut">✓ '+okN+' &nbsp;·&nbsp; ✗ '+noN+'</div>'+
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px">'+
            '<button type="button" id="cQbReview">'+esc(cTr('مراجعة الأسئلة','Revoir','Review'))+'</button>'+
            '<button type="button" class="solid" id="cQbRedo">'+esc(cTr('إعادة الجلسة','Recommencer','Restart'))+'</button>'+
          '</div></div>';
        card.innerHTML=h;
        card.querySelector('#cQbReview').onclick=function(){st.end=false;st.i=0;draw();};
        card.querySelector('#cQbRedo').onclick=function(){st.end=false;st.i=0;st.ans={};st.checked={};draw();};
        return;
      }

      var multi=(q.ans&&q.ans.length>1);
      var picked=st.ans[i]||[];
      var isDone=!!st.checked[i];
      var right=q.ans||[0];

      h+='<div class="c-qb-b">';
      h+='<div class="c-qb-tags">';
      if(q.subject)h+='<span>'+esc(q.subject)+'</span>';
      if(q.year)h+='<span>'+esc(q.year)+'</span>';
      h+='<span>'+(multi?esc(cTr('عدة إجابات','Choix multiple','Multiple choice')):esc(cTr('إجابة واحدة','Choix unique','Single choice')))+'</span>';
      h+='</div>';
      h+='<p class="c-qb-q" dir="auto">'+esc(q.q)+'</p>';
      h+='<div class="c-qb-opts">';
      q.opts.forEach(function(opt,k){
        var cls='c-qb-opt';
        var mark='';
        if(isDone){
          if(right.indexOf(k)>=0){cls+=' ok';mark='✓';}
          else if(picked.indexOf(k)>=0){cls+=' no';mark='✗';}
        }else if(picked.indexOf(k)>=0){
          cls+=' sel';
        }
        h+='<button type="button" class="'+cls+'" data-ok="'+k+'"'+(isDone?' disabled':'')+'><b>'+'ABCDEFGH'[k]+'</b><span dir="auto">'+esc(opt)+'</span>'+(mark?'<strong>'+mark+'</strong>':'')+'</button>';
      });
      h+='</div>';
      if(isDone&&q.ex){
        h+='<div class="c-qb-ex" dir="auto"><b>💡 '+esc(cTr('التفسير والشرح','Explication','Explanation'))+'</b>'+esc(q.ex)+'</div>';
      }
      h+='</div>';
      h+='<div class="c-qb-f">'+
        '<button type="button" id="cQbPrev"'+(i===0?' disabled':'')+'>'+esc(cTr('السابق','Précédent','Previous'))+'</button>'+
        '<div style="display:flex;gap:8px">'+
          (multi&&!isDone?'<button type="button" class="solid" id="cQbCheck">'+esc(cTr('تحقق','Valider','Check'))+'</button>':'')+
          '<button type="button" class="'+(isDone?'solid':'')+'" id="cQbNext">'+(i===n-1?esc(cTr('إنهاء الجلسة','Terminer','Finish')):esc(cTr('السؤال التالي ←','Suivant →','Next →')))+'</button>'+
        '</div></div>';

      card.innerHTML=h;
      card.querySelectorAll('[data-ok]').forEach(function(b){
        b.onclick=function(){
          if(isDone)return;
          var k=Number(b.dataset.ok);
          if(multi){
            var arr=st.ans[i]?st.ans[i].slice():[];
            var p=arr.indexOf(k);
            if(p>=0)arr.splice(p,1);else arr.push(k);
            st.ans[i]=arr;
            draw();
          }else{
            st.ans[i]=[k];
            st.checked[i]=true;
            draw();
          }
        };
      });
      var chk=card.querySelector('#cQbCheck');
      if(chk)chk.onclick=function(){if(!(st.ans[i]&&st.ans[i].length))return;st.checked[i]=true;draw();};
      card.querySelector('#cQbPrev').onclick=function(){if(st.i>0){st.i--;draw();}};
      card.querySelector('#cQbNext').onclick=function(){
        if(st.i<n-1){st.i++;draw();}
        else{st.end=true;draw();}
      };
    }
    draw();
    tstate();tscroll(card,'start');
  }

  function cAddedKey(){return 'c_added_u_'+cUid();}
  function cGetAdded(){return cGetJSON(cAddedKey(),[]);}
  function cIsAdded(id){return cGetAdded().indexOf(id)>=0;}
  function cToggleAdd(id){
    var list=cGetAdded();
    var idx=list.indexOf(id);
    if(idx>=0)list.splice(idx,1);else list.push(id);
    cSetJSON(cAddedKey(),list);
    return idx<0;
  }

  /* استخراج سكربت برمجي اختياري من body المهارة */
  function cExtractScript(body){
    var m=/\x60\x60\x60js-script\s*\n([\s\S]*?)\x60\x60\x60/i.exec(String(body||''));
    return m?m[1].trim():'';
  }
  function cStripScript(body){
    return String(body||'').replace(/\x60\x60\x60js-script\s*\n[\s\S]*?\x60\x60\x60/ig,'').trim();
  }
  var C_ART_TABS=[];
  var C_ART_ACTIVE=null;
  var C_ART_MODE='preview';

  function cEnsureArtPanel(){
    var tlEl=document.querySelector('#p-tools .tl');
    if(!tlEl)return null;
    var p=$('cArtPanel');
    if(p)return p;
    p=document.createElement('div');
    p.className='c-art-panel';
    p.id='cArtPanel';
    p.innerHTML=
      '<div class="c-ap-tabs" id="cApTabs"></div>'+
      '<div class="c-ap-bar">'+
        '<div class="c-ap-seg">'+
          '<button type="button" id="cApPrev" class="on" title="Preview">👁 '+esc(cTr('معاينة','Aperçu','Preview'))+'</button>'+
          '<button type="button" id="cApCode" title="Code">&lt;/&gt; '+esc(cTr('كود','Code','Code'))+'</button>'+
        '</div>'+
        '<button type="button" class="c-ap-copy" id="cApCopy">'+esc(cTr('نسخ','Copier','Copy'))+'</button>'+
      '</div>'+
      '<div class="c-ap-body" id="cApBody"></div>';
    tlEl.appendChild(p);
    p.querySelector('#cApPrev').onclick=function(){C_ART_MODE='preview';cRenderArtPanel();};
    p.querySelector('#cApCode').onclick=function(){C_ART_MODE='code';cRenderArtPanel();};
    p.querySelector('#cApCopy').onclick=function(){
      var cur=C_ART_TABS.filter(function(t){return t.key===C_ART_ACTIVE;})[0];
      if(!cur)return;
      var txt=cur.code||cur.title||'';
      if(typeof tcopy==='function')tcopy(txt);
      else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){toast('✓ Copied');});
    };
    return p;
  }

  function cCloseArtTab(key){
    var idx=-1;
    for(var i=0;i<C_ART_TABS.length;i++)if(C_ART_TABS[i].key===key)idx=i;
    if(idx<0)return;
    var t=C_ART_TABS[idx];
    if(t.domId){
      var node=$(t.domId),holder=t.domId==='p-qb'?$('panes'):$('plgView');
      if(node&&holder){if(t.domId!=='p-qb')node.hidden=true;holder.appendChild(node);}
    }
    C_ART_TABS.splice(idx,1);
    if(C_ART_ACTIVE===key)C_ART_ACTIVE=C_ART_TABS.length?C_ART_TABS[C_ART_TABS.length-1].key:null;
    cRenderArtPanel();
  }

  function cRenderArtPanel(){
    var panel=cEnsureArtPanel();
    var ptools=$('p-tools');
    if(!panel||!ptools)return;
    if(!C_ART_TABS.length){
      ptools.classList.remove('has-art');
      panel.classList.remove('full');
      cStashInteractive();
      all('.c-art-chip',function(c){c.classList.remove('on');});
      return;
    }
    ptools.classList.add('has-art');
    var tabsEl=panel.querySelector('#cApTabs');
    tabsEl.innerHTML='';
    C_ART_TABS.forEach(function(t){
      var btnT=document.createElement('div');
      btnT.className='c-ap-tab'+(t.key===C_ART_ACTIVE?' on':'');
      btnT.innerHTML='<span>'+esc(t.letter||'A')+'</span><span dir="auto">'+esc(t.title)+'</span><button type="button" class="c-tx" title="Close">✕</button>';
      btnT.onclick=function(e){if(e.target.closest('.c-tx'))return;C_ART_ACTIVE=t.key;C_ART_MODE='preview';cRenderArtPanel();};
      btnT.querySelector('.c-tx').onclick=function(e){e.stopPropagation();cCloseArtTab(t.key);};
      tabsEl.appendChild(btnT);
    });
    var sp=document.createElement('div');sp.className='c-ap-sp';tabsEl.appendChild(sp);
    var fBtn=btn(tabsEl,'c-ap-ib',ic(C_SVG.full),function(){panel.classList.toggle('full');});fBtn.title='Fullscreen';
    var xBtn=btn(tabsEl,'c-ap-ib','✕',function(){
      C_ART_TABS.slice().forEach(function(t){cCloseArtTab(t.key);});
    });xBtn.title='Close panel';

    var cur=C_ART_TABS.filter(function(t){return t.key===C_ART_ACTIVE;})[0]||C_ART_TABS[0];
    C_ART_ACTIVE=cur.key;
    panel.querySelector('#cApPrev').classList.toggle('on',C_ART_MODE==='preview');
    panel.querySelector('#cApCode').classList.toggle('on',C_ART_MODE==='code');

    all('.c-art-chip',function(c){c.classList.toggle('on',c.dataset.iaKey===cur.key);});

    var body=panel.querySelector('#cApBody');
    /* إرجاع أي DOM تفاعلي لمكانه مؤقتاً قبل التبديل */
    ['p-ecg','p-drugs','p-etio'].forEach(function(id){
      var n=$(id),pv=$('plgView');
      if(n&&pv&&n.parentNode===body){n.hidden=true;pv.appendChild(n);}
    });
    var qbNode=$('p-qb'),panesEl=$('panes');
    if(qbNode&&panesEl&&qbNode.parentNode===body){panesEl.appendChild(qbNode);}
    body.innerHTML='';

    if(C_ART_MODE==='code'){
      cRenderCodeViewer(body,cur.code||('// '+cur.title+'\n// '+(cur.sub||'Interactive Artifact')));
      return;
    }

    if(cur.domId){
      var node=$(cur.domId);
      if(node){
        node.hidden=false;
        body.appendChild(node);
        if(typeof cur.onMount==='function'){try{cur.onMount();}catch(e){}}
      }
    }else if(cur.iframe){
      body.innerHTML='<iframe src="'+esc(cur.iframe)+'"></iframe>';
    }else if(cur.plgCode){
      cRunPluginHtml(body,cur.plgCode);
    }else if(cur.srcdoc){
      var ifr=document.createElement('iframe');
      ifr.setAttribute('sandbox','allow-scripts');
      ifr.srcdoc=cur.srcdoc;
      body.appendChild(ifr);
    }else if(cur.loading){
      body.innerHTML='<div class="mut" style="padding:36px;text-align:center">'+esc(cTr('جارٍ تحميل الـ Artifact…','Chargement…','Loading artifact…'))+'</div>';
    }else{
      body.innerHTML='<div class="mut" style="padding:36px;text-align:center">'+esc(cur.sub||'Artifact')+'</div>';
    }
  }

  /* ===== تلوين الكود البرمجي مع أرقام الأسطر ===== */
  function cHighlightLine(line){
    var s=esc(line);
    /* تعليقات */
    if(/^\s*(\/\/|#|&lt;!--)/.test(s))return '<span class="c-hl-com">'+s+'</span>';
    /* نصوص بين علامات اقتباس */
    s=s.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g,'<span class="c-hl-str">$1</span>');
    /* وسوم HTML */
    s=s.replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9:-]*)/g,'<span class="c-hl-tag">$1</span>');
    s=s.replace(/(\/?&gt;)/g,'<span class="c-hl-tag">$1</span>');
    /* خصائص CSS و HEX */
    s=s.replace(/(#[0-9a-fA-F]{3,8}\b)/g,'<span class="c-hl-val">$1</span>');
    s=s.replace(/\b([a-z-]+)\s*:(?!\/)/g,'<span class="c-hl-prop">$1</span>:');
    /* كلمات مفتاحية JS / Python */
    s=s.replace(/\b(const|let|var|function|return|if|else|for|while|import|export|from|def|class|try|catch|async|await|new|true|false|null)\b/g,'<span class="c-hl-kw">$1</span>');
    /* أرقام */
    s=s.replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?)\b/g,'<span class="c-hl-num">$1</span>');
    return s;
  }

  function cRenderCodeViewer(container,code){
    var lines=String(code||'').replace(/\r/g,'').split('\n');
    var wrap=document.createElement('div');
    wrap.className='c-code-wrap';
    var html='';
    for(var i=0;i<lines.length;i++){
      html+='<div class="c-code-row"><span class="c-code-ln">'+(i+1)+'</span><span class="c-code-txt">'+cHighlightLine(lines[i]||' ')+'</span></div>';
    }
    wrap.innerHTML=html;
    container.appendChild(wrap);
  }

  function cOpenArtChipAndPanel(opts){
    pane('tools');
    tl().classList.remove('empty');
    var feed=$('feed');
    cEnsureSession(opts.title);

    if(!document.querySelector('.c-art-chip[data-ia-key="'+opts.key+'"]')){
      var userMsg=el(feed,'div','msg me');
      userMsg.textContent=opts.cmd||('/'+opts.key);
      var chip=btn(feed,'c-art-chip',
        '<span class="c-art-chip-ico">'+esc(opts.letter||'A')+'</span>'+
        '<span class="c-art-chip-t"><b dir="auto">'+esc(opts.title)+'</b><small dir="auto">'+esc(opts.sub||'Interactive Artifact')+'</small></span>',
        function(){C_ART_ACTIVE=opts.key;C_ART_MODE='preview';cRenderArtPanel();}
      );
      chip.dataset.iaKey=opts.key;
      tstate();tscroll(chip,'end');
    }

    var existing=C_ART_TABS.filter(function(t){return t.key===opts.key;})[0];
    if(!existing){C_ART_TABS.push(opts);}
    else{Object.assign(existing,opts);}
    C_ART_ACTIVE=opts.key;
    C_ART_MODE=opts.defaultMode||'preview';
    cRenderArtPanel();
  }

  /* ===== تشغيل سكربت Skill في اللوحة الجانبية ===== */
  function cRunSkillScriptInline(title,script,inputText){
    var safeInput=JSON.stringify(String(inputText||''));
    var html='<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Inter,sans-serif;padding:24px;margin:0;color:#141413;background:#f8fafb;font-size:14px;line-height:1.6}pre{background:#fff;border:1px solid #e6e2da;padding:14px;border-radius:10px;overflow:auto}</style></head><body><div id="out"></div><script>'+
      'var INPUT='+safeInput+';var _out=document.getElementById("out");function print(x){var p=document.createElement("pre");p.textContent=typeof x==="object"?JSON.stringify(x,null,2):String(x);_out.appendChild(p);}'+
      'try{'+script.replace(/<\/script/gi,'<\\/script')+'}catch(e){print("Error: "+e.message);}'+
      '<\/script></body></html>';
    cOpenArtChipAndPanel({key:'sc-'+title,cmd:'/'+title,letter:'</>',title:title,sub:'Code · JavaScript',srcdoc:html,code:script});
  }

  function cTr(ar,fr,en){return tr({ar:ar,fr:fr,en:en});}
  function cGetJSON(k,def){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v!=null?v:def;}catch(e){return def;}}
  function cSetJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

  /* ===== معرّف المستخدم الحالي لعزل الجلسات ===== */
  function cUid(){
    try{
      if(TOK&&TOK.indexOf('.')>0){
        var p=TOK.split('.')[0];
        if(p)return p;
      }
      var tu=tgUser&&tgUser();
      if(tu&&tu.id)return 'tg_'+tu.id;
    }catch(e){}
    return 'guest';
  }
  function cSessKey(){return 'c_sessions_u_'+cUid();}
  function cLoadSessions(){return cGetJSON(cSessKey(),[]);}
  function cSaveSessions(list){cSetJSON(cSessKey(),(list||[]).slice(0,30));}

  function cEnsureSession(firstText){
    if(C_CUR_SESSION)return C_CUR_SESSION;
    var title=String(firstText||cTr('محادثة جديدة','Nouvelle discussion','New chat')).trim().replace(/\s+/g,' ').slice(0,60);
    C_CUR_SESSION='s_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
    var list=cLoadSessions();
    list.unshift({id:C_CUR_SESSION,title:title,ts:Date.now(),msgs:[]});
    cSaveSessions(list);
    cRenderRecents();
    return C_CUR_SESSION;
  }
  function cPushMsg(role,text){
    var sid=cEnsureSession(role==='user'?text:'');
    var list=cLoadSessions();
    var s=list.filter(function(x){return x.id===sid;})[0];
    if(!s){s={id:sid,title:String(text||'').slice(0,60),ts:Date.now(),msgs:[]};list.unshift(s);}
    s.msgs=s.msgs||[];
    s.msgs.push({role:role,text:String(text||'').slice(0,12000),ts:Date.now()});
    s.ts=Date.now();
    cSaveSessions(list);
    cRenderRecents();
  }
  function cRestoreSession(sid){
    var list=cLoadSessions();
    var s=list.filter(function(x){return x.id===sid;})[0];
    if(!s)return;
    cStashInteractive();
    C_CUR_SESSION=s.id;
    pane('tools');
    var feed=$('feed');
    if(feed)feed.innerHTML='';
    ITEMS={};PEND=null;SIM=false;
    (s.msgs||[]).forEach(function(m){
      if(m.role==='user'){
        el(feed,'div','msg me').textContent=m.text;
      }else{
        var d=el(feed,'div','msg bot plain');
        var md=el(d,'div','md');md.setAttribute('dir','auto');
        md.innerHTML=(typeof tmd==='function')?tmd(m.text):esc(m.text);
      }
    });
    tl().classList.toggle('empty',!(s.msgs&&s.msgs.length));
    tstate();cRenderRecents();
  }
  function cDeleteSession(sid){
    var list=cLoadSessions().filter(function(x){return x.id!==sid;});
    cSaveSessions(list);
    if(C_CUR_SESSION===sid){cNewChat();}
    else cRenderRecents();
  }
  /* ===== إغلاق اللوحة الجانبية ومسح عناصر الـ DOM التفاعلية بأمان ===== */
  function cNewChat(){
    C_ART_TABS=[];C_ART_ACTIVE=null;
    cStashInteractive();
    var ptools=$('p-tools');if(ptools)ptools.classList.remove('has-art');
    C_CUR_SESSION=null;
    var feed=$('feed');if(feed)feed.innerHTML='';
    ITEMS={};PEND=null;SIM=false;
    tl().classList.add('empty');
    drawAtts();tstate();
    pane('tools');cRenderRecents();
    var say=$('say');if(say){say.value='';grow();setTimeout(function(){say.focus();},50);}
  }

  /* ===== إرجاع العناصر التفاعلية (ECG / Drugs / ICU / QB) لمكانها الآمن قبل مسح المحادثة ===== */
  function cStashInteractive(){
    var pv=$('plgView');
    ['p-ecg','p-drugs','p-etio'].forEach(function(id){
      var node=$(id);
      if(node&&pv&&node.parentNode!==pv){
        node.hidden=true;
        pv.appendChild(node);
      }
    });
    var qbNode=$('p-qb'),panesEl=$('panes');
    if(qbNode&&panesEl&&qbNode.parentNode!==panesEl){panesEl.appendChild(qbNode);}
    C_MOUNTED={};
  }

  /* ===== تشغيل أي مهارة تفاعلية في اللوحة الجانبية (Split-Pane) ===== */
  function cMountInlineArtifact(opts){
    cOpenArtChipAndPanel(opts);
  }

  /* ===== قائمة المهارات الحقيقية (كل الإنتاج والخوارزميات ينشئها الذكاء الاصطناعي مباشرة) ===== */
  var C_ARTIFACT_ONLY_IDS={};
  function cBuiltinSkills(){
    return [
      {id:'ecg-generator',kind:'skill',icon:'ecg',letter:'E',cmd:'/ecg-generator',title:'ecg-generator',
        label:cTr('مولّد ECG بالذكاء الاصطناعي','Générateur ECG IA','AI ECG generator'),
        desc:cTr('ينشئ الذكاء الاصطناعي ورقة تخطيط قلب 12 اشتقاقاً تفاعلية مباشرة في اللوحة الجانبية','L’IA génère un ECG 12 dérivations interactif','AI generates an interactive 12-lead ECG artifact directly'),
        run:function(){cInsertOrRun('/ecg-generator ');}},
      {id:'ecos-ecg',kind:'skill',icon:'ecg',letter:'O',cmd:'/ecos-ecg',title:'ecos-ecg',
        label:cTr('محاكاة ECOS ECG بالذكاء الاصطناعي','Simulation ECOS ECG IA','AI ECOS ECG Simulator'),
        desc:cTr('ينشئ الذكاء الاصطناعي محطة ECOS بمؤقت ورسم ECG وتصحيح من 10 نقاط','L’IA crée une station ECOS ECG complète','AI creates a full timed ECOS ECG station with rubric'),
        run:function(){cInsertOrRun('/ecos-ecg ');}},
      {id:'drugs-guide',kind:'skill',icon:'drug',letter:'D',cmd:'/drugs-guide',title:'drugs-guide',
        label:cTr('دليل الأدوية','Guide des médicaments','Drugs guide'),
        desc:cTr('بحث في الأدوية والبدائل والتداخلات الدوائية عبر الذكاء الاصطناعي','Médicaments, génériques et interactions','AI medicines, generics & interactions guide'),
        run:function(){cInsertOrRun('/drugs-guide ');}},
      {id:'icu-room',kind:'skill',icon:'icu',letter:'I',cmd:'/icu-room',title:'icu-room',
        label:cTr('غرفة الإنعاش','Salle de réanimation','ICU room'),
        desc:cTr('مونيتور حي وحالات إنعاش تفاعلية عبر الذكاء الاصطناعي','Cas et moniteur de réanimation IA','AI interactive ICU case & monitor'),
        run:function(){cInsertOrRun('/icu-room ');}},
      {id:'mind-map',kind:'skill',icon:'skill',letter:'M',cmd:'/mind-map',title:'mind-map',
        label:cTr('خريطة ذهنية تفاعلية','Carte mentale IA','AI Mind map'),
        desc:cTr('ينشئ الذكاء الاصطناعي خريطة ذهنية تفاعلية في اللوحة الجانبية','Carte mentale interactive générée par l’IA','AI generates an interactive mind-map artifact'),
        run:function(){cInsertOrRun('/mind-map ');}},
      {id:'summary-pdf',kind:'skill',icon:'skill',letter:'S',cmd:'/summary-pdf',title:'summary-pdf',
        label:cTr('ملخص PDF','Résumé PDF','Summary PDF'),
        desc:cTr('تلخيص الدروس والملفات بصيغة مركّزة ومنظمة','Résumer un cours ou PDF','Create concise structured summaries'),
        run:function(){cInsertOrRun('/summary-pdf ');}},
      {id:'detailed-explain',kind:'skill',icon:'skill',letter:'X',cmd:'/detailed-explain',title:'detailed-explain',
        label:cTr('شرح مفصل','Explication détaillée','Detailed explanation'),
        desc:cTr('شرح معمّق خطوة بخطوة لأي موضوع','Explication approfondie','Step-by-step deep explanation'),
        run:function(){cInsertOrRun('/detailed-explain ');}},
      {id:'mcq-quiz',kind:'skill',icon:'skill',letter:'Q',cmd:'/mcq-quiz',title:'mcq-quiz',
        label:cTr('توليد أسئلة QCM','Générer QCM','MCQ generator'),
        desc:cTr('توليد أسئلة اختيار من متعدد مع تصحيح وشرح','Générer des QCM interactifs','Generate MCQs with explanations'),
        run:function(){cInsertOrRun('/mcq-quiz ');}},
      {id:'notes-maker',kind:'skill',icon:'skill',letter:'N',cmd:'/notes-maker',title:'notes-maker',
        label:cTr('نقاط الدرس','Notes de cours','Lesson notes'),
        desc:cTr('استخراج أهم النقاط في قائمة مرتّبة','Extraire les points essentiels','Extract key bullet notes'),
        run:function(){cInsertOrRun('/notes-maker ');}},
      {id:'summary-table',kind:'skill',icon:'skill',letter:'T',cmd:'/summary-table',title:'summary-table',
        label:cTr('جدول مقارنة','Tableau résumé','Summary table'),
        desc:cTr('بناء جدول منظم للمفاهيم والمقارنات','Créer un tableau comparatif','Generate structured comparison tables'),
        run:function(){cInsertOrRun('/summary-table ');}},
      {id:'differential-dx',kind:'skill',icon:'skill',letter:'V',cmd:'/differential-dx',title:'differential-dx',
        label:cTr('جدول فروق','Différentiel','Differential table'),
        desc:cTr('مقارنة سريعة بين موضوعين أو تشخيصين','Comparaison rapide','Side-by-side comparison table'),
        run:function(){cInsertOrRun('/differential-dx ');}},
      {id:'patient-sim',kind:'skill',icon:'skill',letter:'P',cmd:'/patient-sim',title:'patient-sim',
        label:cTr('مريض افتراضي','Patient simulé','Simulated patient'),
        desc:cTr('محاورة حالة افتراضية خطوة بخطوة','Entretien clinique simulé','Interactive virtual case conversation'),
        run:function(){cInsertOrRun('/patient-sim ');}},
      {id:'thorax-xray',kind:'skill',icon:'skill',letter:'R',cmd:'/thorax-xray',title:'thorax-xray',
        label:cTr('حالة أشعة صدر','Télé-thorax','Chest X-ray case'),
        desc:cTr('تدريب تفاعلي على قراءة صور الصدر','Lecture thoracique','Practice chest X-ray interpretation'),
        run:function(){cInsertOrRun('/thorax-xray ');}},
      {id:'tlt-reader',kind:'skill',icon:'skill',letter:'L',cmd:'/tlt-reader',title:'tlt-reader',
        label:cTr('تفسير TLT','Lecture TLT','TLT reader'),
        desc:cTr('تحليل صورة أشعة صدر مرفقة','Analyser une image radiologique','Analyze radiology images'),
        run:function(){cInsertOrRun('/tlt-reader ');}},
      {id:'observation',kind:'skill',icon:'skill',letter:'C',cmd:'/observation',title:'observation',
        label:cTr('كتابة Observation','Observation','Observation note'),
        desc:cTr('توليد نموذج حالة مكتوبة منظمة','Observation structurée','Structured written observation'),
        run:function(){cInsertOrRun('/observation ');}},
      {id:'big-case',kind:'skill',icon:'skill',letter:'B',cmd:'/big-case',title:'big-case',
        label:cTr('حالة ضخمة','Grand cas','Big case'),
        desc:cTr('تحليل حالة مركبة متعددة الخطوات','Cas complexe','Multi-step complex case'),
        run:function(){cInsertOrRun('/big-case ');}},
      {id:'transcribe',kind:'skill',icon:'skill',letter:'A',cmd:'/transcribe',title:'transcribe',
        label:cTr('تفريغ صوت','Transcrire','Audio transcribe'),
        desc:cTr('تحويل التسجيلات الصوتية إلى نص','Transcrire un audio','Convert audio into text'),
        run:function(){cInsertOrRun('/transcribe ');}},
      {id:'audio-sum',kind:'skill',icon:'skill',letter:'U',cmd:'/audio-sum',title:'audio-sum',
        label:cTr('تلخيص صوت','Résumé audio','Audio summary'),
        desc:cTr('تلخيص المحاضرات الصوتية','Résumer un audio','Summarize audio lectures'),
        run:function(){cInsertOrRun('/audio-sum ');}},
      {id:'text-to-pdf',kind:'skill',icon:'skill',letter:'F',cmd:'/text-to-pdf',title:'text-to-pdf',
        label:cTr('تصدير PDF','Texte → PDF','Text to PDF'),
        desc:cTr('تجهيز وتنسيق النص للتصدير PDF','Exporter en PDF','Prepare structured PDF text'),
        run:function(){cInsertOrRun('/text-to-pdf ');}},
      {id:'skill-creator',kind:'skill',icon:'skill',letter:'+',cmd:'/skill-creator',title:'skill-creator',
        label:'skill-creator',
        desc:cTr('إنشاء مهارات جديدة وتعديلها وحفظها في قاعدة البيانات','Créer et modifier des skills','Create and save custom skills in database'),
        run:function(){cOpenSkillModal();}}
    ];
  }

  /* ===== الموصلات الموحدة (تشتغل مباشرة داخل الدردشة بدون فتح صفحة جديدة) ===== */
  function cBuiltinConnectors(){
    return [
      {id:'qbank-connector',kind:'connector',active:true,icon:'sinusale',letter:'S',img:'/sinusale-icon',
        title:cTr('بنوك الأسئلة (sinusale)','Banques de questions','Question Bank'),
        desc:cTr('موصل موحّد لبنك الأسئلة QCM — يرتبط مباشرة بشاشة الدردشة ويعرض الأسئلة والشرح تفاعلياً','Connecteur QCM directement dans le chat','Unified QBank connector — runs interactive QCM sessions directly inside chat'),
        sub:'Connector · sinusale',verified:true,
        run:function(){
          pane('tools');
          cToggleQBankConnector(true);
          var s=$('say');if(s)s.focus();
        }}
    ];
  }

  /* ===== جلب الـ Artifacts (كل إضافات D1 من جدول plugins: ECG، أصوات القلب، إلخ) ===== */
  function cLoadD1Plugins(){
    return fetch('/api/plg',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'list'})
    }).then(function(r){return r.json();}).then(function(r){
      var list=(r&&r.list)||[];
      var mine=(r&&r.mine)||[];
      var seen={};
      C_D1_PLUGINS=[];
      list.concat(mine).forEach(function(p){
        if(!p||!p.id||seen[p.id])return;
        seen[p.id]=1;
        C_D1_PLUGINS.push(p);
      });
      cRenderHub();
      return C_D1_PLUGINS;
    }).catch(function(){return C_D1_PLUGINS;});
  }

  function cOpenD1ArtifactInline(p){
    var key='plg-'+p.id;
    cOpenArtChipAndPanel({
      key:key,
      cmd:'/'+(p.name||'artifact').toLowerCase().replace(/\s+/g,'-'),
      letter:(p.icon&&p.icon.length<=3?p.icon:'A'),
      title:p.name||'Artifact',
      sub:(p.tag||'Code · HTML')+(p.author?' · '+p.author:''),
      loading:true
    });
    fetch('/api/plg',{
      method:'POST',
      headers:{'content-type':'application/json',authorization:'Bearer '+(TOK||'')},
      body:JSON.stringify({act:'get',id:p.id,rev:!!p.rev})
    }).then(function(r){return r.json();}).then(function(r){
      var tab=C_ART_TABS.filter(function(t){return t.key===key;})[0];
      if(!tab)return;
      tab.loading=false;
      if(r&&r.code){tab.plgCode=r.code;tab.code=r.code;}
      else{tab.sub=cTr('تعذر تحميل هذا الـ Artifact','Erreur de chargement','Could not load artifact');}
      if(C_ART_ACTIVE===key)cRenderArtPanel();
    }).catch(function(){
      var tab=C_ART_TABS.filter(function(t){return t.key===key;})[0];
      if(tab){tab.loading=false;tab.sub=cTr('تعذر تحميل هذا الـ Artifact','Erreur de chargement','Could not load artifact');if(C_ART_ACTIVE===key)cRenderArtPanel();}
    });
  }

  function cArtifactsList(){
    return (C_D1_PLUGINS||[]).map(function(p){
      return {
        id:'d1-'+p.id,kind:'artifact',icon:'skill',
        letter:(p.icon&&p.icon.length<=3?p.icon:(p.name||'A').charAt(0).toUpperCase()),
        title:p.name||'Artifact',
        desc:p.descr||'',
        sub:(p.tag||'Artifact')+(p.author?' · '+p.author:''),
        verified:p.status==='approved',
        run:function(){cOpenD1ArtifactInline(p);}
      };
    });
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
    var dbSkills=(C_DB_SKILLS||[]).filter(function(s){return !C_ARTIFACT_ONLY_IDS[s.name];}).map(function(s){
      var match=byName[s.name];
      if(match&&s.builtin){
        return {
          id:'skill-'+s.id,kind:'skill',active:true,builtin:true,icon:match.icon,letter:match.letter,
          cmd:match.cmd||('/'+s.name),title:s.name,label:match.label,desc:s.descr||match.desc,run:match.run
        };
      }
      return {
        id:'uskill-'+s.id,kind:'skill',active:!s.builtin,builtin:!!s.builtin,icon:'skill',letter:'/',
        cmd:'/'+s.name,title:s.name,label:'/'+s.name,desc:s.descr||cStripScript(s.body||'').slice(0,80),
        body:s.body||'',userSkill:s,script:cExtractScript(s.body||''),
        run:function(){
          var sc=cExtractScript(s.body||'');
          if(sc){cRunSkillScriptInline(s.name,sc,'');}
          else cInsertOrRun('/'+s.name+' ');
        }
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
    }).catch(function(){cRenderHub();return C_DB_SKILLS;});
  }

  function cInsertOrRun(cmd){
    pane('tools');
    var s=$('say');
    if(!s)return;
    s.value=cmd.slice(-1)===' '?cmd:(cmd+' ');
    s.dispatchEvent(new Event('input'));
    s.focus();
  }

  /* ===== عرض الجلسات المحفوظة في الشريط الجانبي (لكل مستخدم وحده) ===== */
  function cRenderRecents(){
    var box=$('cRecList');if(!box)return;
    var list=cLoadSessions();
    box.innerHTML='';
    if(!list.length){
      el(box,'div','c-rec-empty',esc(cTr('لا توجد جلسات بعد','Aucune session','No sessions yet')));
      return;
    }
    list.forEach(function(item){
      var row=el(box,'div','c-rec-row'+(item.id===C_CUR_SESSION?' on':''));
      var b=btn(row,'c-rec-item','<span class="c-rec-t" dir="auto">'+esc(item.title)+'</span>',function(){
        cRestoreSession(item.id);
      });
      b.title=item.title;
      var del=btn(row,'c-rec-del',ic(C_SVG.trash),function(ev){
        ev.stopPropagation();
        cDeleteSession(item.id);
      });
      del.title=cTr('حذف','Supprimer','Delete');
    });
  }

  /* ===== بناء الهيكل ===== */
  function cSetupShell(){
    var aside=document.querySelector('aside');
    if(!aside||aside.dataset.claudeReady)return;
    aside.dataset.claudeReady='1';

    if(!window.matchMedia||!window.matchMedia('(max-width:700px)').matches){
      document.body.classList.add('wide');
    }

    /* صف العلامة التجارية */
    var brand=document.createElement('div');
    brand.className='c-brand-row';
    var wideBtn=$('wide');
    var bname=document.createElement('span');
    bname.className='c-brand-name';
    bname.textContent='sinusale';
    brand.appendChild(wideBtn);
    brand.appendChild(bname);
    aside.insertBefore(brand,aside.firstChild);

    /* قسم سجل الجلسات */
    var rec=document.createElement('div');
    rec.className='c-recents';
    rec.innerHTML='<div class="c-rec-hd"><span id="cRecTitle"></span></div><div class="c-rec-list" id="cRecList"></div>';
    aside.insertBefore(rec,$('me'));

    /* شريط الخطة */
    var hdr=document.querySelector('main > header');
    if(hdr){
      var pill=document.createElement('div');
      pill.className='c-plan-pill';
      pill.id='cPlanPill';
      hdr.appendChild(pill);
    }

    /* التحية في شاشة المحادثة */
    var hero=document.querySelector('#p-tools .hero');
    if(hero){
      var gr=document.createElement('h1');
      gr.className='c-greet';
      gr.id='cGreet';
      hero.insertBefore(gr,hero.firstChild);
    }

    /* زر اختيار الموديل والجهد في شريط الإدخال (مثل Claude) */
    var crow=document.querySelector('#p-tools .crow');
    if(crow){
      var mb=document.createElement('button');
      mb.type='button';
      mb.id='cModelBtn';
      mb.className='c-model-btn';
      crow.insertBefore(mb,$('mic'));
      mb.onclick=function(e){
        e.stopPropagation();
        if(C_PLUS_EL)cCloseMenus();
        else cOpenModelMenu(mb);
      };
      cUpdateModelBtn();
    }

    /* تهيئة #p-lib و #p-plug لعرض نفس صفحة Artifacts فوراً */
    var plib=$('p-lib');
    if(plib){plib.innerHTML='<div class="c-hub" id="cHub"></div>';}
    var pplug=$('p-plug');
    if(pplug&&!$('cHubExplore')){
      var wrap=document.createElement('div');
      wrap.className='c-hub-wrap';
      wrap.innerHTML='<div class="c-hub" id="cHubExplore"></div>';
      pplug.insertBefore(wrap,pplug.firstChild);
      var plgList=$('plgList');if(plgList)plgList.style.display='none';
      var plgProf=$('plgProf');if(plgProf)plgProf.style.display='none';
    }

    /* زر + New يبدأ جلسة جديدة */
    $('new').onclick=cNewChat;
    $('clr').onclick=cNewChat;

    /* زر + يفتح قائمة Skills & Artifacts */
    $('plus').onclick=function(e){
      e.stopPropagation();
      if(C_PLUS_EL)cCloseMenus();
      else cOpenPlusMenu(e.currentTarget);
    };

    /* دردشة عادية مثل Claude + حفظ الجلسة لكل مستخدم */
    sendNow=function(){
      var v=$('say').value.trim();
      if(needLogin())return;
      if(PEND){if(!v)return toast(tr(TX.askph));return fire(PEND,v);}
      if(!v)return;

      /* إذا كان الأمر مطابقاً لمهارة تفاعلية (ECG / Drugs / ICU / Mind Map) نفتحها مباشرة داخل الدردشة */
      if(C_ACTIVE_CONNECTOR==='qbank'&&v.charAt(0)!=='/'){
        cPushMsg('user',v);
        $('say').value='';grow();
        return run({text:v,connector:'qbank',model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,{n:'sinusale QBank',i:'chat',c:1});
      }

      if(v.charAt(0)==='/'){
        var cmd0=v.split(/\s+/)[0].slice(1).toLowerCase();
        var rest=v.slice(cmd0.length+1).trim();
        var dbSk=(C_DB_SKILLS||[]).filter(function(s){return s.name.toLowerCase()===cmd0;})[0];
        if(dbSk){
          var sc=cExtractScript(dbSk.body||'');
          if(sc){$('say').value='';grow();cCloseSlash();cRunSkillScriptInline(dbSk.name,sc,rest);return;}
        }
        if(cmd0==='skill-creator'){$('say').value='';grow();cCloseSlash();cOpenSkillModal();return;}
      }

      cPushMsg('user',v);
      $('say').value='';grow();
      if(v.charAt(0)==='/'){
        var a=actOf(v);
        SIM=!!(a&&a[4]==='sim'&&!(a[3]&1));drawAtts();
        return run({text:v,model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,a?{n:tr(a[2]),i:a[0],c:1}:{n:v.split(/\s+/)[0],i:'chat',c:1});
      }
      if(SRC)return run({text:'/ask '+v,model:C_MODEL,effort:C_EFFORT,src:srcBody()},v,{n:tr(ACTS[7][2]),i:'chat',c:1});
      if(SIM)return run({text:v,model:C_MODEL,effort:C_EFFORT,replyText:lastBot()},v,{n:'',i:'user',c:1});
      return run({text:v,model:C_MODEL,effort:C_EFFORT,src:null},v,{n:'',i:'chat',c:1});
    };
    $('send').onclick=sendNow;

    /* حفظ رد المساعد + عرض التفكير المنظم + فتح أي Artifact تلقائياً في اللوحة الجانبية + عرض جلسة QBank */
    function cRenderThinking(thinking,model,effort){
      if(!thinking)return;
      var feed=$('feed');if(!feed)return;
      var det=document.createElement('details');
      det.className='c-think';
      det.innerHTML='<summary><span>💭 '+esc(cTr('التفكير المنظم','Réflexion','Thinking'))+' · '+esc(model||'Nephron')+' ('+esc(effort||'medium')+')</span></summary><div class="c-think-body" dir="auto">'+esc(thinking)+'</div>';
      feed.appendChild(det);
    }

    var _origApplyOut=applyOut;
    applyOut=function(out){
      var restOut=[];
      var qbItems=[];
      (out||[]).forEach(function(o){
        if(o&&o.thinking)cRenderThinking(o.thinking,o.model,o.effort);
        if(o&&o.t==='qbank')qbItems.push(o);
        else restOut.push(o);
      });
      if(restOut.length)_origApplyOut(restOut);
      qbItems.forEach(function(qb){cRenderQBankCard(qb);});
      try{
        restOut.forEach(function(o){
          if(!o||o.t!=='msg'||!o.text)return;
          cPushMsg('assistant',o.text);
          var hm=/\x60\x60\x60(html|svg|javascript|js|css|python|py|json)\s*\n([\s\S]*?)\x60\x60\x60/i.exec(o.text);
          if(hm){
            var langTag=hm[1].toLowerCase();
            var code=hm[2].trim();
            var isVisual=(langTag==='html'||langTag==='svg');
            var tm=/<title>([^<]+)<\/title>/i.exec(code);
            var title=(tm&&tm[1].trim())||(isVisual?'artifact.html':'code.'+langTag);
            var key='ai-art-'+Date.now();
            cOpenArtChipAndPanel({
              key:key,cmd:'',letter:'</>',title:title,
              sub:'Code · '+langTag.toUpperCase(),
              plgCode:isVisual?code:null,
              code:code,
              defaultMode:isVisual?'preview':'code'
            });
          }
        });
      }catch(e){}
    };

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
    },true);
    $('say').addEventListener('input',cOnSlashInput);

    document.addEventListener('click',function(e){
      if(C_PLUS_EL&&!e.target.closest('.c-pop')&&!e.target.closest('#plus')&&!e.target.closest('#cModelBtn'))cCloseMenus();
      if(C_SLASH_EL&&!e.target.closest('.c-slash')&&!e.target.closest('#say'))cCloseSlash();
    });

    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  }

  function cUpdateTexts(){
    var nm=get('uname')||(tgUser&&tgUser().first_name)||'';
    var gr=$('cGreet');
    if(gr){
      var hi=nm?cTr('مرحباً، ','Bonjour, ','Welcome, ')+esc(nm):cTr('كيف أساعدك اليوم؟','Comment puis-je vous aider ?','How can I help you today?');
      gr.innerHTML='<span dir="auto">'+hi+'</span>';
    }
    var say=$('say');
    if(say&&!SRC&&!PEND)say.placeholder=cTr('كيف أساعدك اليوم؟ (اكتب / للمهارات)','Comment puis-je vous aider ? (/ pour les skills)','How can I help you today? (type / for skills)');
    var pp=$('cPlanPill');
    if(pp)pp.innerHTML='';
    var rt=$('cRecTitle');if(rt)rt.textContent=cTr('جلساتك','Vos sessions','Your chats');

    /* الشريط الجانبي: New + Your library + Explore */
    var newB=$('new');if(newB)newB.innerHTML=ic(I.plus)+'<span>'+esc(cTr('جلسة جديدة','Nouveau','New'))+'</span>';
    var navs=[
      ['lib',C_SVG.lib,cTr('مكتبتك','Bibliothèque','Your library')],
      ['plug',C_SVG.compass,'Explore']
    ];
    navs.forEach(function(a){
      var b=document.querySelector('aside [data-p='+a[0]+']');
      if(b){
        b.innerHTML=ic(a[1])+'<span>'+esc(a[2])+'</span>';
        b.title=a[2];b.setAttribute('aria-label',a[2]);
      }
    });
  }

  /* ===== قائمة (+) المنبثقة ===== */
  /* ===== اختيار الموديل (Shiro / Nephron / Cortex) والجهد (Low / Medium / High) ===== */
  function cUpdateModelBtn(){
    var b=$('cModelBtn');if(!b)return;
    var m=C_MODEL_LIST.filter(function(x){return x.id===C_MODEL;})[0]||C_MODEL_LIST[1];
    var effLbl={low:cTr('منخفض','Faible','Low'),medium:cTr('متوسط','Moyen','Medium'),high:cTr('عالي','Élevé','High')}[C_EFFORT]||'Medium';
    b.innerHTML='<b>'+esc(m.name)+'</b> <span class="c-eff-lbl">'+esc(effLbl)+'</span> <span style="font-size:10px;opacity:.7">▾</span>';
  }

  function cOpenEffortSub(anchor){
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    var r=anchor.getBoundingClientRect();
    var sub=document.createElement('div');
    sub.className='c-pop c-pop-sub';
    sub.style.minWidth='170px';
    [['low',cTr('منخفض (سريع)','Faible','Low')],
     ['medium',cTr('متوسط (متوازن)','Moyen','Medium')],
     ['high',cTr('عالي (تفكير عميق)','Élevé','High')]].forEach(function(e){
      btn(sub,'c-pop-it',
        '<span>'+esc(e[1])+'</span>'+(C_EFFORT===e[0]?'<span class="c-meta c-mp-chk">✓</span>':''),
        function(){C_EFFORT=e[0];set('c_effort',C_EFFORT);cUpdateModelBtn();cCloseMenus();}
      );
    });
    document.body.appendChild(sub);
    var left=rtl()?(r.left-sub.offsetWidth-6):(r.right+6);
    if(left<8||left+sub.offsetWidth>innerWidth-8)left=Math.max(8,Math.min(innerWidth-sub.offsetWidth-8,r.left));
    sub.style.left=left+'px';
    sub.style.top=Math.max(12,Math.min(innerHeight-sub.offsetHeight-12,r.top-10))+'px';
    C_SUB_EL=sub;
  }

  function cOpenModelMenu(anchor){
    cCloseMenus();
    anchor.classList.add('open');
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop c-model-pop';
    C_MODEL_LIST.forEach(function(m){
      var b=btn(pop,'c-mp-it',
        '<div class="c-mp-txt"><div class="c-mp-top"><span>'+esc(m.name)+'</span><span class="c-mp-badge">'+esc(m.badge)+'</span></div><div class="c-mp-desc">'+esc(m.desc)+'</div></div>'+
        (C_MODEL===m.id?'<span class="c-mp-chk">✓</span>':''),
        function(){C_MODEL=m.id;set('c_model',C_MODEL);cUpdateModelBtn();cCloseMenus();}
      );
    });
    el(pop,'hr','');
    var effLbl={low:'Low',medium:'Medium',high:'High'}[C_EFFORT]||'Medium';
    var effBtn=btn(pop,'c-pop-it','<span>'+esc(cTr('الجهد (Effort)','Effort','Effort'))+'</span><span class="c-meta">'+esc(effLbl)+' '+ic(C_SVG.arrow)+'</span>',function(ev){
      ev.stopPropagation();cOpenEffortSub(effBtn);
    });
    effBtn.onmouseenter=function(){cOpenEffortSub(effBtn);};

    document.body.appendChild(pop);
    pop.style.top=Math.max(12,r.top-pop.offsetHeight-8)+'px';
    pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rtl()?r.left:r.right-pop.offsetWidth))+'px';
    C_PLUS_EL=pop;
  }

  function cCloseMenus(){
    if(C_PLUS_EL){C_PLUS_EL.remove();C_PLUS_EL=null;}
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var p=$('plus');if(p)p.classList.remove('open');
    var mb=$('cModelBtn');if(mb)mb.classList.remove('open');
  }
  function cShowTip(anchor,title,desc){
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var tip=document.createElement('div');
    tip.className='c-tip';
    tip.innerHTML='<b>'+esc(title)+'</b>'+esc(desc);
    document.body.appendChild(tip);
    var left=rtl()?(r.left-252):(r.right+8);
    if(left<8)left=r.right+8;
    if(left+252>innerWidth)left=Math.max(8,r.left-252);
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
        cCloseMenus();onClick(ev);
      });
      if(onHover)b.onmouseenter=function(){onHover(b);};
      return b;
    };
    addItem(C_SVG.up,cTr('رفع ملف','Importer','Upload'),'<span class="c-kbd">Ctrl+U</span>',function(){if(!needLogin())$('fi').click();});
    addItem(C_SVG.file,cTr('لصق نص كمصدر','Coller un texte','Paste text'),'',function(){$('p-tools').classList.add('show-src');if(typeof openPaste==='function')openPaste();});
    addItem(C_SVG.grid,'Explore','',function(){pane('plug');});
    el(pop,'hr','');
    var skBtn=addItem(C_SVG.file,cTr('المهارات (Skills)','Skills','Skills'),ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(skBtn,'skill');
    },function(b){cOpenPluginsSub(b,'skill');});
    var artBtn=addItem(C_SVG.grid,'Artifacts',ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(artBtn,'artifact');
    },function(b){cOpenPluginsSub(b,'artifact');});
    var cnBtn=addItem(C_SVG.conn,cTr('الموصلات (Connectors)','Connectors','Connectors'),ic(C_SVG.arrow),function(ev){
      ev.stopPropagation();cOpenPluginsSub(cnBtn,'connector');
    },function(b){cOpenPluginsSub(b,'connector');});

    document.body.appendChild(pop);
    var top=Math.max(12,r.top-pop.offsetHeight-8);
    var left=rtl()?Math.max(8,r.right-pop.offsetWidth):Math.min(innerWidth-pop.offsetWidth-8,r.left);
    pop.style.top=top+'px';pop.style.left=left+'px';
    C_PLUS_EL=pop;
  }

  function cOpenPluginsSub(anchor,mode){
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
    var r=anchor.getBoundingClientRect();
    var sub=document.createElement('div');
    sub.className='c-pop c-pop-sub';
    var ph=mode==='connector'?cTr('بحث في الموصلات…','Rechercher…','Search connectors'):mode==='artifact'?cTr('بحث في Artifacts…','Rechercher…','Search artifacts'):cTr('بحث في المهارات…','Rechercher…','Search skills');
    sub.innerHTML='<div class="c-pop-search"><input type="search" id="cSubQ" placeholder="'+esc(ph)+'"></div><div class="c-pop-scroll" id="cSubList"></div><hr>';
    var mng=btn(sub,'c-pop-it',ic(C_SVG.plug)+'<span>Explore</span><span class="c-meta">'+ic(C_SVG.ext)+'</span>',function(){
      cCloseMenus();C_HUB_TAB=mode==='connector'?'connectors':mode==='artifact'?'artifacts':'skills';pane('plug');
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
      var addedIds=cGetAdded();
      var items=[];
      if(mode==='skill')items=all.userSkills.concat(all.builtin.filter(function(s){return addedIds.indexOf(s.id)>=0;}));
      else if(mode==='artifact')items=cArtifactsList().filter(function(a){return addedIds.indexOf(a.id)>=0;});
      else items=all.connectors.filter(function(c){return c.id==='qbank-connector'||addedIds.indexOf(c.id)>=0||c.custom;});
      if(!items.length){
        el(box,'div','c-rec-empty',esc(cTr('لم تضف عناصر هنا بعد — افتح Explore للإضافة','Aucun élément ajouté — ouvrez Explore','Nothing added yet — open Explore to add')));
        return;
      }
      var ico=mode==='connector'?C_SVG.conn:mode==='artifact'?C_SVG.grid:C_SVG.file;
      items.forEach(function(it){
        var hay=(it.title+' '+(it.label||'')+' '+(it.desc||'')+' '+(it.cmd||'')).toLowerCase();
        if(ql&&hay.indexOf(ql)<0)return;
        var b=btn(box,'c-pop-it',ic(ico)+'<span>'+esc(it.title)+'</span>',function(){cCloseMenus();it.run();});
        b.onmouseenter=function(){cShowTip(b,it.title,it.desc||'');};
      });
    }
    fill('');
    var qi=sub.querySelector('#cSubQ');
    if(qi){qi.oninput=function(){fill(qi.value);};}
  }

  /* ===== الإكمال التلقائي / ===== */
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
    }).slice(0,12);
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
      b.onmouseenter=function(){C_SLASH_IDX=i;all('.c-slash-it',function(x,k){x.classList.toggle('on',k===i);});};
    });
  }

  /* ===== بطاقة مع شارة التوثيق الزرقاء وأيقونة sinusale ===== */
  var C_VERIFIED_SVG='<span class="c-pver-blue" title="Verified"><svg viewBox="0 0 24 24"><path d="M12 2l2.35 1.85 2.95-.2.9 2.8 2.6 1.45-.5 2.9 1.7 2.4-1.7 2.4.5 2.9-2.6 1.45-.9 2.8-2.95-.2L12 22l-2.35-1.85-2.95.2-.9-2.8-2.6-1.45.5-2.9-1.7-2.4 1.7-2.4-.5-2.9 2.6-1.45.9-2.8 2.95.2z"/><path d="M8.5 12.2l2.3 2.3 4.7-5"/></svg></span>';

  function cCardHtml(item){
    var icCls=item.icon==='conn'?'conn':item.icon==='mcp'?'mcp':item.icon==='ecg'?'ecg':item.icon==='drug'?'drug':item.icon==='icu'?'icu':'skill';
    var icoHtml=item.img?'<img src="'+esc(item.img)+'" alt="">':esc(item.letter);
    var ver=item.verified?C_VERIFIED_SVG:'';
    var sub=item.sub||(item.kind==='connector'?'Connector':item.kind==='mcp'?'MCP':item.kind==='artifact'?'Artifact':'Skill');
    return '<div class="c-pico '+icCls+'">'+icoHtml+'</div>'+
      '<div class="c-pbody"><div class="c-pname"><span dir="auto">'+esc(item.title)+'</span>'+ver+'</div>'+
      '<div class="c-pdesc" dir="auto">'+esc(item.desc||'')+'</div>'+
      '<div class="c-pcard-sub">'+esc(sub)+'</div></div>';
  }

  /* ===== صفحة تفاصيل المهارة / الـ Artifact / الموصل (مطابقة للصورة) ===== */
  function cOpenDetail(item,returnPane){
    C_DETAIL_ITEM=item;
    C_DETAIL_RETURN=returnPane||'plug';
    cRenderHub();
  }

  function cRenderDetailInto(root,item){
    if(!root||!item)return;
    var added=cIsAdded(item.id)||!!item.userSkill;
    var dtTab=root._dtTab||'overview';
    var selFile=root._selFile||'SKILL.md';
    var bodyTxt=cStripScript(item.body||item.desc||'');
    var scriptTxt=item.script||cExtractScript(item.body||'');
    var files=[
      {name:'plugin.json',content:JSON.stringify({name:item.title,kind:item.kind||'skill',version:'1.0.0',description:item.desc||'',command:item.cmd||('/'+item.title),hasScript:!!scriptTxt},null,2)},
      {name:'SKILL.md',content:'# '+item.title+'\n\n'+(item.desc||'')+'\n\n## Instructions\n'+(bodyTxt||item.desc||'')+'\n\n## Usage\n'+(item.cmd||('/'+item.title))}
    ];
    if(scriptTxt)files.push({name:'script.js',content:scriptTxt});
    var activeFile=files.filter(function(f){return f.name===selFile;})[0]||files[0];

    var icoHtml=item.img?'<img src="'+esc(item.img)+'" alt="">':esc(item.letter||'S');
    var ver=item.verified?C_VERIFIED_SVG:'';
    var sub=item.sub||(item.userSkill?cTr('مهارة خاصة بك','Private skill','Private skill'):'sinusale/skills');

    var h='<div class="c-dt">';
    h+='<button type="button" class="c-dt-back" id="cDtBack">← '+esc(cTr('رجوع','Retour','Back'))+'</button>';
    h+='<div class="c-dt-head">'+
      '<div class="c-dt-ico">'+icoHtml+'</div>'+
      '<div class="c-dt-meta"><div class="c-dt-title"><span>'+esc(item.title)+'</span>'+ver+'</div><div class="c-dt-sub">'+esc(sub)+'</div></div>'+
      '<div class="c-dt-acts">'+
        '<button type="button" class="c-dt-btn" id="cDtTry">'+esc(cTr('تشغيل في الدردشة','Ouvrir','Open in chat'))+'</button>'+
        (item.userSkill?'':'<button type="button" class="c-dt-add'+(added?' added':'')+'" id="cDtAdd">'+(added?esc(cTr('تمت الإضافة ✓','Ajouté ✓','Added ✓')):esc(cTr('إضافة','Ajouter','Add')))+'</button>')+
      '</div></div>';

    h+='<div class="c-dt-tabs">'+
      '<button type="button" data-dtt="overview" class="'+(dtTab==='overview'?'on':'')+'">Overview</button>'+
      '<button type="button" data-dtt="files" class="'+(dtTab==='files'?'on':'')+'">Files · '+files.length+'</button>'+
    '</div>';

    if(dtTab==='overview'){
      h+='<div class="c-dt-body">';
      h+='<p>'+esc(item.desc||'')+'</p>';
      h+='<div class="c-dt-card"><b>'+esc(cTr('طريقة الاستعمال','Utilisation','Installation & Usage'))+'</b><pre>'+esc(item.cmd||('/'+item.title))+'</pre></div>';
      if(scriptTxt){
        h+='<div class="c-dt-card"><b>script.js</b><pre>'+esc(scriptTxt)+'</pre></div>';
      }
      h+='</div>';
    }else{
      h+='<div class="c-files-box">'+
        '<div class="c-files-tree"><div class="c-ft-dir">skills / '+esc(item.title)+'</div>'+
        files.map(function(f){return '<button type="button" class="c-ft-it'+(f.name===activeFile.name?' on':'')+'" data-fn="'+esc(f.name)+'">'+esc(f.name)+'</button>';}).join('')+
        '</div>'+
        '<div class="c-files-view"><div class="c-fv-h"><span>/'+esc(activeFile.name)+'</span></div><div class="c-fv-b"><pre>'+esc(activeFile.content)+'</pre></div></div>'+
      '</div>';
    }
    h+='</div>';
    root.innerHTML=h;

    root.querySelector('#cDtBack').onclick=function(){C_DETAIL_ITEM=null;cRenderHub();};
    root.querySelector('#cDtTry').onclick=function(){C_DETAIL_ITEM=null;item.run();};
    var addBtn=root.querySelector('#cDtAdd');
    if(addBtn){
      addBtn.onclick=function(){
        var now=cToggleAdd(item.id);
        toast(now?('✓ '+cTr('تمت الإضافة إلى مكتبتك و +','Ajouté à votre bibliothèque','Added to your library & +')):cTr('تمت الإزالة','Retiré','Removed'));
        cRenderDetailInto(root,item);
      };
    }
    root.querySelectorAll('[data-dtt]').forEach(function(b){b.onclick=function(){root._dtTab=b.dataset.dtt;cRenderDetailInto(root,item);};});
    root.querySelectorAll('[data-fn]').forEach(function(b){b.onclick=function(){root._selFile=b.dataset.fn;cRenderDetailInto(root,item);};});
  }

  function cRenderHubInto(root,heading,onlyMine){
    if(!root)return;
    if(C_DETAIL_ITEM&&((onlyMine&&C_DETAIL_RETURN==='lib')||(!onlyMine&&C_DETAIL_RETURN==='plug'))){
      cRenderDetailInto(root,C_DETAIL_ITEM);
      return;
    }
    var all=cAllPlugins();
    var arts=cArtifactsList();
    var addedIds=cGetAdded();
    var q=C_HUB_Q.toLowerCase().trim();
    var match=function(x){
      if(!q)return true;
      return (x.title+' '+(x.label||'')+' '+(x.desc||'')+' '+(x.sub||'')).toLowerCase().indexOf(q)>=0;
    };

    var conns=all.connectors.filter(function(c){return !onlyMine||addedIds.indexOf(c.id)>=0;}).filter(match);
    var skills=(onlyMine?all.userSkills.concat(all.builtin.filter(function(s){return addedIds.indexOf(s.id)>=0;})):all.userSkills.concat(all.builtin)).filter(match);
    var artifacts=arts.filter(function(a){return !onlyMine||addedIds.indexOf(a.id)>=0;}).filter(match);

    var h='';
    h+='<div class="c-hub-bar">';
    h+='<div class="c-hub-search" style="flex:1;max-width:440px">'+ic(C_SVG.search)+'<input class="cHubQ" type="search" value="'+esc(C_HUB_Q)+'" placeholder="'+esc(cTr('بحث…','Rechercher…','Search'))+'"></div>';
    h+='<div class="c-hub-ctrls">';
    h+='<div class="c-seg-tabs">';
    [['all',cTr('الكل','Tout','All')],
     ['connectors','Connectors'],
     ['skills','Skills'],
     ['artifacts','Artifacts']].forEach(function(t){
      h+='<button type="button" data-ht="'+t[0]+'" class="'+(C_HUB_TAB===t[0]?'on':'')+'">'+esc(t[1])+'</button>';
    });
    h+='</div>';
    h+='<button type="button" class="c-new-btn cHubNew">'+esc(cTr('إضافة ▾','Ajouter ▾','Add ▾'))+'</button>';
    h+='</div></div>';

    if(onlyMine&&!conns.length&&!skills.length&&!artifacts.length&&!q){
      h+='<div class="c-empty-lib"><b>'+esc(cTr('مكتبتك فارغة حالياً','Votre bibliothèque est vide','Your library is empty'))+'</b>'+
        '<span>'+esc(cTr('افتح Explore لإضافة المهارات أو الموصلات أو Artifacts، وستظهر هنا وفي زر +','Ouvrez Explore pour ajouter des skills','Open Explore to add skills, connectors, or artifacts — they will appear here and in the + menu.'))+'</span><br>'+
        '<button type="button" id="cGoExpBtn">Explore</button></div>';
    }else{
      if(C_HUB_TAB==='all'||C_HUB_TAB==='connectors'){
        if(!onlyMine||conns.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Connectors</b><span>'+conns.length+'</span></div><div class="c-pgrid cGridConn"></div></div>';
      }
      if(C_HUB_TAB==='all'||C_HUB_TAB==='artifacts'){
        if(!onlyMine||artifacts.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Artifacts</b><span>'+artifacts.length+'</span></div><div class="c-pgrid cGridArt"></div></div>';
      }
      if(C_HUB_TAB==='all'||C_HUB_TAB==='skills'){
        if(!onlyMine||skills.length)h+='<div class="c-hub-sec"><div class="c-hub-sec-h"><b>Skills</b><span>'+skills.length+'</span></div><div class="c-pgrid cGridSkill"></div></div>';
      }
    }

    root.innerHTML=h;

    var goExp=root.querySelector('#cGoExpBtn');if(goExp)goExp.onclick=function(){pane('plug');};
    var qi=root.querySelector('.cHubQ');
    if(qi)qi.oninput=function(){C_HUB_Q=qi.value;cRenderHub();var n=root.querySelector('.cHubQ');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);}};
    root.querySelectorAll('[data-ht]').forEach(function(b){b.onclick=function(){C_HUB_TAB=b.dataset.ht;cRenderHub();};});
    var nb=root.querySelector('.cHubNew');
    if(nb)nb.onclick=function(e){e.stopPropagation();cOpenNewDropdown(nb);};

    var fillGrid=function(cls,list){
      var g=root.querySelector('.'+cls);if(!g)return;
      if(!list.length){el(g,'div','mut',esc(cTr('لا توجد عناصر','Aucun élément','No items')));return;}
      list.forEach(function(item){
        var b=btn(g,'c-pcard',cCardHtml(item),function(){cOpenDetail(item,onlyMine?'lib':'plug');});
        b.title=item.desc||item.title;
      });
    };
    fillGrid('cGridConn',conns);
    fillGrid('cGridArt',artifacts);
    fillGrid('cGridSkill',skills);
  }

  function cRenderHub(){
    cRenderHubInto($('cHub'),cTr('مكتبتك','Votre bibliothèque','Your library'),true);
    cRenderHubInto($('cHubExplore'),'Explore',false);
  }

  /* ===== قائمة New v ===== */
  function cOpenNewDropdown(anchor){
    cCloseMenus();
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop';
    var add=function(ico,txt,fn){btn(pop,'c-pop-it',ic(ico)+'<span>'+esc(txt)+'</span>',function(){cCloseMenus();fn();});};
    add(C_SVG.conn,cTr('إضافة موصل / MCP مخصص','Ajouter un connecteur MCP','Add custom connector / MCP'),cOpenConnectorModal);
    add(C_SVG.file,cTr('إنشاء مهارة (Skill)','Créer un skill','Create a skill'),cOpenSkillModal);
    add('M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z',cTr('الإنشاء بالذكاء الاصطناعي','Créer avec l’IA','Create with AI'),function(){cInsertOrRun('/skill-creator ');});
    document.body.appendChild(pop);
    pop.style.top=(r.bottom+6)+'px';
    pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rtl()?r.left:r.right-pop.offsetWidth))+'px';
    C_PLUS_EL=pop;
  }

  /* ===== مودال إنشاء Skill (يحفظ في جدول skills بقاعدة البيانات) ===== */
  function cOpenSkillModal(){
    var ov=document.createElement('div');
    ov.className='c-modal-ov';
    ov.innerHTML='<div class="c-modal"><div class="c-modal-h"><b>'+esc(cTr('إنشاء مهارة جديدة','Nouveau skill','Create a skill'))+'</b><button type="button" id="cmX">✕</button></div>'+
      '<div class="c-modal-b">'+
      '<div><label>'+esc(cTr('اسم الأمر (a-z, 0-9, -)','Nom (a-z, 0-9, -)','Name (a-z, 0-9, -)'))+'</label><input id="cmSkName" dir="ltr" placeholder="my-skill"></div>'+
      '<div><label>'+esc(cTr('الوصف','Description','Description'))+'</label><input id="cmSkDesc" placeholder="'+esc(cTr('ماذا تفعل هذه المهارة؟','Que fait ce skill ?','What does this skill do?'))+'"></div>'+
      '<div><label>'+esc(cTr('التعليمات','Instructions','Instructions'))+'</label><textarea id="cmSkBody" rows="4" dir="auto" placeholder="'+esc(cTr('اكتب التعليمات التي سيتبعها المساعد...','Écrivez les instructions...','Write instructions for the assistant...'))+'"></textarea></div>'+
      '<div><label>'+esc(cTr('سكربت برمجي اختياري (JavaScript)','Script JS (optionnel)','Executable Script (JS, optional)'))+'</label><textarea id="cmSkScript" rows="4" dir="ltr" style="font-family:ui-monospace,Consolas,monospace;font-size:12.5px" placeholder="print(&quot;Hello from skill!&quot;);"></textarea></div>'+
      '</div><div class="c-modal-f"><button type="button" id="cmCancel">'+esc(cTr('إلغاء','Annuler','Cancel'))+'</button><button type="button" class="solid" id="cmSave">'+esc(cTr('حفظ','Enregistrer','Save'))+'</button></div></div>';
    document.body.appendChild(ov);
    var close=function(){ov.remove();};
    ov.querySelector('#cmX').onclick=close;
    ov.querySelector('#cmCancel').onclick=close;
    ov.onclick=function(e){if(e.target===ov)close();};
    ov.querySelector('#cmSave').onclick=function(){
      if(needLogin()){close();return;}
      var rawBody=ov.querySelector('#cmSkBody').value.trim();
      var rawScript=ov.querySelector('#cmSkScript').value.trim();
      var finalBody=rawBody+(rawScript?('\n\n\x60\x60\x60js-script\n'+rawScript+'\n\x60\x60\x60'):'');
      post('/api/skills',{act:'save',name:ov.querySelector('#cmSkName').value,descr:ov.querySelector('#cmSkDesc').value,body:finalBody})
        .then(function(){toast('✓ '+cTr('تم حفظ المهارة الخاصة بك','Skill privé enregistré','Private skill saved'));close();cLoadUserSkills();})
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
    if(p==='lib'||p==='plug'){
      C_DETAIL_ITEM=null;
      cRenderHub();
      ready.then(function(){cLoadUserSkills();cLoadD1Plugins();});
    }
    if(p==='tools'){$('p-tools').classList.remove('show-src');cUpdateTexts();cRenderRecents();}
  };
  var _origSetLang=setLang;
  setLang=function(l){
    _origSetLang(l);
    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  };

  /* تهيئة فورية */
  cSetupShell();
  pane('tools');
  ready.then(function(){
    cLoadUserSkills();
    cLoadD1Plugins();
    cUpdateTexts();
    cRenderRecents();
    cRenderHub();
  });
})();
`;
