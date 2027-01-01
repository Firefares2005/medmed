/* tools-clean.js : تصميم مسطّح ونظيف لصفحة أدوات AI (CSS فقط، المنطق في tools-page.js كما هو) */

export const TOOLS_CLEAN_CSS = String.raw`
/* ===== إزالة البلوكات: سطح واحد تفصله خطوط رفيعة ===== */
#p-tools .tl{max-width:none;padding:0;gap:0}
#p-tools .tl>.pn{border:0;border-radius:0;box-shadow:none;background:var(--bg)}
#p-tools .tl>.pn-src,#p-tools .tl>.pn-std{background:var(--side)}
#p-tools .pn-h{height:50px;padding:0 16px;background:transparent;border:0;font-size:13px}
#p-tools .pn-out .pn-h{border-bottom:1px solid var(--line)}
#p-tools .pn-h>svg,#p-tools .pn-h>span>svg{width:16px;height:16px;color:var(--mut)}
#p-tools .pn-b{padding:4px 12px 16px}

/* المصادر */
#p-tools .srcbtns{grid-template-columns:1fr;gap:6px}
#p-tools .srcbtns button{height:38px;border-radius:8px;font-size:13px}
#p-tools .dz{display:block;margin-top:10px;padding:16px 10px;border:1px dashed var(--line);border-radius:8px;font-size:12px}
#p-tools .si-empty{display:none}
#p-tools .si{border:1px solid var(--line);border-radius:8px;background:var(--card);padding:8px 10px}
#p-tools .si .ci{width:30px;height:30px;border-radius:6px}
#p-tools #txt{border-radius:8px;background:var(--card);font-size:13px}

/* الاستوديو: قائمة أسطر منظمة بدل المربعات */
#p-tools .sec{margin-bottom:14px}
#p-tools .sec-h{margin:0;padding:6px 8px;font-size:11.5px;font-weight:600;letter-spacing:0}
#p-tools .sec-h svg{display:none}
#p-tools .tiles{grid-template-columns:1fr;gap:1px}
#p-tools .tile{flex-direction:row;align-items:center;gap:10px;min-height:36px;padding:6px 8px;border:0;border-radius:8px;background:transparent;transform:none}
#p-tools .tile b{flex:1;width:auto;min-width:0;font-size:13px;font-weight:500}
#p-tools .tile small{display:none}
#p-tools .tile .ri{width:18px;height:18px;border:0;background:transparent;color:var(--mut);transform:none}
#p-tools .tile .rq{position:static}
#p-tools .tile.lock{opacity:.5}

/* المحتوى */
#p-tools .tbody{padding:24px clamp(14px,4vw,40px) 12px}
#p-tools .hero .lg{width:44px;height:44px;border:0;margin-bottom:12px}
#p-tools .hero .lg svg{width:20px;height:20px}
#p-tools .hero h1{font-size:22px}
#p-tools .hero p{font-size:13.5px}
#p-tools .starts button{height:38px;border-radius:8px}
#p-tools .osrc{border-radius:6px}
#p-tools .tl-dock{border:0;background:transparent;padding:8px clamp(10px,3vw,32px) 14px}
#p-tools .comp{max-width:780px;background:var(--card);border-radius:14px;box-shadow:0 8px 24px -20px rgba(0,0,0,.45)}
#p-tools .crow button{width:34px;height:34px;min-width:34px;border-radius:8px}
#p-tools #plus,#p-tools #mic:not(.on){border-color:transparent;background:transparent}

/* المحادثة: مخرجات كأنها صفحة وليست بطاقة */
#p-tools #feed{max-width:780px;gap:26px}
#p-tools .msg.me{background:var(--soft);color:var(--ink);border-radius:12px;font-weight:500}
#p-tools .art{border:0;border-radius:0;box-shadow:none;background:transparent;overflow:visible}
#p-tools .art-h{padding:0 0 10px;background:transparent;border-bottom:1px solid var(--line)}
#p-tools .art-i{width:28px;height:28px;border-radius:6px;background:var(--soft);color:var(--ink)}
#p-tools .art-i svg{width:15px;height:15px}
#p-tools .art-b{padding:14px 0}
#p-tools .art-b.clamp::after{background:linear-gradient(transparent,var(--bg))}
#p-tools .art-m{padding:14px 0 0}
#p-tools .art-file{margin:14px 0;border:1px solid var(--line);border-radius:8px}
#p-tools .art-more{padding:0 0 10px}
#p-tools .art-f{padding:10px 0 0;background:transparent}
#p-tools .art>.kbd{padding:10px 0 0}
#p-tools .fu,#p-tools .art-more button,#p-tools .tl .kbd button{border-radius:8px;box-shadow:none}
#p-tools .qz-b{padding:16px 0 4px}
#p-tools .qz-o{border-width:1px;border-radius:10px}
#p-tools .qz-nav{padding:12px 0}
#p-tools .qz-why{border-radius:8px}

/* حاسوب: الفاصل خط واحد قابل للسحب */
@media(min-width:1100px){
  #p-tools .tl{column-gap:0;grid-template-columns:var(--wsrc,230px) 9px minmax(0,1fr) 9px var(--wstd,260px)}
  #p-tools .rz::after{width:1px;height:100%;border-radius:0;background:var(--line)}
  #p-tools .rz:hover::after,#p-tools .rz:focus-visible::after,#p-tools .rz.on::after{width:3px;height:100%;background:var(--mut)}
}
/* لوحي */
@media(min-width:701px) and (max-width:1099px){
  #p-tools .tl{grid-template-columns:260px minmax(0,1fr)}
  #p-tools .tl>.pn-src,#p-tools .tl>.pn-std{border-inline-end:1px solid var(--line)}
  #p-tools .tl>.pn-src{border-bottom:1px solid var(--line)}
}
/* هاتف */
@media(max-width:700px){
  #p-tools .tl{padding:0;gap:0}
  #p-tools .tl>.pn-src,#p-tools .tl>.pn-std{background:var(--bg)}
  #p-tools .srcbtns{grid-template-columns:1fr 1fr}
  #p-tools .srcbtns button{height:44px}
  #p-tools .tiles{grid-template-columns:1fr 1fr;gap:6px}
  #p-tools .tile{min-height:44px;border:1px solid var(--line)}
  #p-tools .tabs{border:0;border-top:1px solid var(--line);border-radius:0;padding:4px 8px;background:var(--bg)}
  #p-tools .tabs button{height:46px;border-radius:8px}
  #p-tools .tabs button.on{background:var(--soft);color:var(--ink)}
  #p-tools .tbody{padding:14px 12px 8px}
}
`;