export const GS_HTML = String.raw`<!doctype html>
<html lang="ar" dir="rtl" data-theme="cream"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>جلسة جماعية — sinusale</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--card:#f7f7f5;--ink:#111;--mut:#6f6f6f;--line:#e4e4e0;--ac:#111;--on:#fff;--ok:#2e7d4f;--no:#b3392f;--soft:#efefe9}
[data-theme=cream]{--bg:#f4eedf;--card:#fbf7ec;--ink:#2a2418;--mut:#7a6f5a;--line:#ddd2b8;--ac:#2a2418;--on:#f4eedf;--ok:#3f7a4a;--no:#a8433a;--soft:#ebe2cd}
[data-theme=black]{--bg:#0b0b0b;--card:#151515;--ink:#f1ede4;--mut:#9b988f;--line:#2b2b2b;--ac:#f1ede4;--on:#0b0b0b;--ok:#6fbf8a;--no:#e07a70;--soft:#1f1f1f}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--ink);font-family:'Cairo','Segoe UI',Tahoma,sans-serif;transition:background .25s,color .25s}
body{padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.wrap{max-width:600px;margin:0 auto;padding:16px 16px 48px}
.scr{display:none}.scr.on{display:block}
h1{font-size:23px;line-height:1.4;margin:6px 0 10px;font-weight:800;letter-spacing:-.2px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin:12px 0}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;color:var(--mut);background:var(--card)}
.chip.live{border-color:var(--ok);color:var(--ok);font-weight:700}
.big{font-size:42px;font-weight:800;line-height:1.1}
.mut{color:var(--mut);font-size:13px}
.btn{display:block;width:100%;border:0;border-radius:14px;padding:13px 16px;font:700 15.5px 'Cairo',sans-serif;background:var(--ac);color:var(--on);cursor:pointer;text-align:center;text-decoration:none}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn.sm{padding:8px 12px;font-size:13px;border-radius:10px;width:auto;display:inline-block}
.btn:disabled{opacity:.35;cursor:not-allowed}
.row{display:flex;gap:10px;align-items:center}.row>*{flex:1}
.themes{display:flex;gap:8px;margin-top:8px}
.th{flex:1;border:2px solid var(--line);border-radius:12px;padding:9px 4px;text-align:center;font-weight:700;font-size:12.5px;cursor:pointer}
.th.on{border-color:var(--ink)}
.th i{display:block;width:22px;height:22px;border-radius:50%;margin:0 auto 5px;border:1px solid #8886}
.dur-grid{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.dur{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:7px 13px;font:700 13.5px 'Cairo',sans-serif;cursor:pointer}
.dur.on{background:var(--ac);color:var(--on);border-color:var(--ac)}
.plist{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;justify-content:center}
.pchip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--soft);border:1px solid var(--line);font-size:12.5px;font-weight:600}
.pchip i{width:7px;height:7px;border-radius:50%;background:var(--ok);display:inline-block}
.linkbox{display:flex;gap:8px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-top:8px}
.linkbox input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font:600 12.5px monospace;outline:0;direction:ltr}
.top{position:sticky;top:0;background:var(--bg);padding:10px 0 8px;z-index:5;border-bottom:1px solid var(--line)}
.bar{height:5px;background:var(--line);border-radius:9px;overflow:hidden;margin-top:8px}
.bar b{display:block;height:100%;background:var(--ac);width:0;transition:width .3s}
.tm{font-variant-numeric:tabular-nums;font-weight:800;font-size:20px}
.tm.low{color:var(--no)}
.q{font-size:17.5px;line-height:1.7;font-weight:600;margin:14px 0;white-space:pre-wrap}
.q img{max-width:100%;border-radius:12px;margin-top:10px;border:1px solid var(--line);display:block}
.opt{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:start;background:var(--card);color:var(--ink);border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;margin:8px 0;font:500 15px/1.6 'Cairo',sans-serif;cursor:pointer}
.opt .l{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--mut);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}
.opt.sel{border-color:var(--ink);background:var(--line)}
.opt.sel .l{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.opt.ok{border-color:var(--ok)}.opt.no{border-color:var(--no)}
.pal{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:12px 0}
.pal button{aspect-ratio:1;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:8px;font:700 12px 'Cairo';cursor:pointer}
.pal button.a{background:var(--ac);color:var(--on)}.pal button.c{outline:2px solid var(--ink)}
.lb{display:flex;align-items:center;gap:10px;padding:11px 13px;border-radius:12px;border:1px solid var(--line);margin:6px 0;background:var(--card)}
.lb.me{border-color:var(--ink);border-width:2px}
.lb .r{width:32px;text-align:center;font-weight:800;font-size:16px}.lb .n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}
.lb .s{font-weight:800}.lb .t{font-size:12px;color:var(--mut);width:52px;text-align:left;font-variant-numeric:tabular-nums}
details{border:1px solid var(--line);border-radius:12px;margin:8px 0;background:var(--card)}
summary{padding:12px 14px;cursor:pointer;font-weight:600;line-height:1.6}
details .in{padding:0 14px 12px}
.ex{font-size:13.5px;color:var(--mut);margin-top:6px;line-height:1.7;white-space:pre-wrap}
.spin{width:30px;height:30px;border:3px solid var(--line);border-top-color:var(--ink);border-radius:50%;animation:s 1s linear infinite;margin:40px auto}
@keyframes s{to{transform:rotate(360deg)}}
.center{text-align:center}
.tg-box{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;margin-top:16px;min-height:54px}
</style></head><body><div class="wrap">

<div id="s-load" class="scr on"><div class="spin"></div></div>

<div id="s-msg" class="scr">
  <div class="card center"><div id="msgt" style="font-size:16px;line-height:1.8"></div></div>
  <a class="btn ghost" href="/" style="margin-top:12px">العودة إلى الرئيسية</a>
</div>

<div id="s-auth" class="scr">
  <div class="mut">👥 جلسة امتحان جماعية</div>
  <h1 id="a-title">تسجيل الدخول مطلوب</h1>
  <div class="chips" id="a-meta"></div>
  <div class="card center" style="margin-top:16px">
    <div style="font-size:38px;margin-bottom:6px">✈️</div>
    <b style="font-size:17px">الدخول بحساب تلجرام</b>
    <p class="mut" style="line-height:1.8;margin:8px 0 0">يلزمك تسجيل الدخول بحساب تلجرام للدخول إلى الجلسة وحفظ ترتيبك في لوحة النتائج.</p>
    <div id="tg-w" class="tg-box"></div>
  </div>
</div>

<div id="s-lobby" class="scr">
  <div class="row" style="justify-content:space-between">
    <div class="mut">👥 جلسة امتحان جماعية</div>
    <a href="/" class="mut" style="text-decoration:none;font-weight:700">الرئيسية ↩</a>
  </div>
  <h1 id="l-title"></h1>
  <div class="chips">
    <span class="chip" id="l-owner"></span>
    <span class="chip" id="l-min"></span>
    <span class="chip" id="l-n"></span>
  </div>

  <div class="card center">
    <div class="mut">المتصلون بالجلسة الآن</div>
    <div class="big" id="l-tot">0</div>
    <div class="plist" id="l-plist"></div>
  </div>

  <div class="card" id="l-share">
    <b>🔗 رابط دعوة الأصدقاء</b>
    <div class="linkbox">
      <input id="l-url" readonly>
      <button class="btn sm" id="l-copy" type="button">نسخ</button>
    </div>
  </div>

  <div class="card" id="l-host-box" style="display:none">
    <b>⏱ اختر مدة الجلسة (بالدقائق)</b>
    <div class="dur-grid" id="l-durs"></div>
    <button class="btn" id="l-start" style="margin-top:14px">🚀 ابدأ الجلسة للجميع</button>
  </div>

  <div class="card center" id="l-wait-box" style="display:none">
    <div style="font-size:26px">⏳</div>
    <b id="l-wait-msg">في انتظار صاحب الجلسة ليضغط «ابدأ»...</b>
    <div class="mut" style="margin-top:6px">سيبدأ الامتحان تلقائياً للجميع فور البدء</div>
  </div>

  <div class="card"><b>المظهر</b>
    <div class="themes">
      <div class="th" data-t="white"><i style="background:#fff"></i>أبيض</div>
      <div class="th on" data-t="cream"><i style="background:#f4eedf"></i>كريمي</div>
      <div class="th" data-t="black"><i style="background:#0b0b0b"></i>أسود</div>
    </div>
  </div>
</div>

<div id="s-quiz" class="scr">
  <div class="top">
    <div class="row" style="align-items:center">
      <div class="mut" id="q-pos"></div>
      <div class="tm" id="q-tm" style="text-align:left"></div>
    </div>
    <div class="bar"><b id="q-bar"></b></div>
  </div>
  <div id="q-body"></div>
  <div class="row" style="margin-top:14px">
    <button class="btn ghost" id="q-prev">السابق</button>
    <button class="btn" id="q-next">التالي</button>
  </div>
  <div class="pal" id="q-pal"></div>
  <button class="btn ghost" id="q-fin">إنهاء وتسليم إجاباتي</button>
  <button class="btn ghost" id="q-host-end" style="display:none;margin-top:8px;border-color:var(--no);color:var(--no)">🏁 إنهاء الجلسة للجميع وإعلان الترتيب</button>
</div>

<div id="s-wait" class="scr">
  <div class="card center" style="margin-top:32px">
    <div style="font-size:42px">✅</div>
    <h1 style="margin:8px 0">تم تسليم إجاباتك</h1>
    <div class="mut" id="w-txt" style="line-height:1.9"></div>
    <div class="big" style="margin-top:14px"><span id="w-done">0</span><span class="mut" style="font-size:22px"> / <span id="w-tot">0</span></span></div>
    <div class="mut">أنهوا الحل</div>
    <div class="mut" id="w-left" style="margin-top:10px;font-weight:700"></div>
  </div>
  <button class="btn" id="w-host-end" style="display:none;margin-top:12px">🏁 إنهاء الجلسة الآن وعرض الترتيب للجميع</button>
  <div class="mut center" style="margin-top:10px">تظهر لوحة الترتيب تلقائياً في داشبورد الجميع عند انتهاء الوقت أو انتهاء كل المشاركين</div>
</div>

<div id="s-res" class="scr">
  <div class="row" style="justify-content:space-between;margin-bottom:6px">
    <div class="mut" id="r-title">🏆 النتائج النهائية</div>
    <a href="/" class="mut" style="text-decoration:none;font-weight:700">الرئيسية ↩</a>
  </div>
  <div class="card center">
    <div class="mut">ترتيبك</div>
    <div class="big" id="r-rank"></div>
    <div style="margin-top:10px;font-weight:700;font-size:17px" id="r-sc"></div>
    <div class="mut" id="r-tm"></div>
  </div>
  <h1 style="font-size:19px;margin-top:18px">🏆 ترتيب المشاركين</h1>
  <div id="r-lb"></div>
  <h1 style="font-size:19px;margin-top:22px">📖 مراجعة إجاباتك</h1>
  <div id="r-rv"></div>
</div>

</div>
<script>
var BOT = "__BOT__";
var tg = window.Telegram && window.Telegram.WebApp;
if (tg && !tg.initData) tg = null;
var TOK = "";
try { TOK = localStorage.getItem("tok") || ""; } catch (e) {}
if (tg) { try { tg.ready(); tg.expand(); tg.disableVerticalSwipes && tg.disableVerticalSwipes(); } catch (e) {} }
var ID = location.pathname.split("/").filter(Boolean).pop();
var INIT = tg ? tg.initData : "";
var off = 0, S = {}, QS = [], ANS = [], cur = 0, endsAt = 0, saveT = null, tick = null, poll = null, submitted = false;
var BG = { white: "#ffffff", cream: "#f4eedf", black: "#0b0b0b" };
var L = "ABCDEFGHIJ";
var DURS = [10, 15, 20, 30, 45, 60, 90, 120];
function $(i) { return document.getElementById(i); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function mmss(ms) { var s = Math.max(0, Math.round(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
function show(n) {
  ["load", "msg", "auth", "lobby", "quiz", "wait", "res"].forEach(function (x) { $("s-" + x).classList.toggle("on", x === n); });
  window.scrollTo(0, 0);
}
function msg(t) { $("msgt").textContent = t; show("msg"); }
function api(act, extra) {
  var body = Object.assign({ id: ID, act: act, initData: INIT }, extra || {});
  return fetch("/api/gs", {
    method: "POST",
    headers: { "content-type": "application/json", "authorization": "Bearer " + TOK },
    body: JSON.stringify(body)
  }).then(function (r) { return r.json(); });
}
var ERR = {
  notfound: "هذه الجلسة غير موجودة.",
  expired: "انتهت صلاحية هذه الجلسة.",
  bad: "طلب غير صحيح."
};

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("ch_theme", t); } catch (e) {}
  try { tg && tg.setHeaderColor(BG[t]); tg && tg.setBackgroundColor(BG[t]); } catch (e) {}
  document.querySelectorAll(".th").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-t") === t); });
}
document.querySelectorAll(".th").forEach(function (x) { x.onclick = function () { setTheme(x.getAttribute("data-t")); }; });
try { setTheme(localStorage.getItem("ch_theme") || "cream"); } catch (e) { setTheme("cream"); }

window.onGsTg = function (u) {
  fetch("/api/auth/tg", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(u)
  }).then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.token) { alert("تعذر تسجيل الدخول بتلجرام"); return; }
    TOK = j.token;
    try {
      localStorage.setItem("tok", TOK);
      localStorage.setItem("uname", j.user.name || "");
      if (u.photo_url) localStorage.setItem("uphoto", u.photo_url);
      localStorage.setItem("loggedout", "");
    } catch (e) {}
    init();
  }).catch(function () { alert("تعذر الاتصال بالسيرفر"); });
};

function showAuthGate(pv) {
  if (pv) {
    $("a-title").textContent = pv.title || "جلسة امتحان جماعية";
    $("a-meta").innerHTML =
      '<span class="chip">👤 ' + esc(pv.owner_name || "") + '</span>' +
      '<span class="chip">❓ ' + esc(pv.nq || 0) + ' سؤال</span>' +
      '<span class="chip">⏱ ' + esc(pv.minutes || 30) + ' دقيقة</span>';
  }
  var box = $("tg-w");
  box.innerHTML = "";
  if (INIT) {
    var b = document.createElement("button");
    b.className = "btn";
    b.textContent = "الدخول بحساب تلجرام";
    b.onclick = function () {
      b.disabled = true;
      fetch("/api/auth/tg", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ initData: INIT })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.token) {
          TOK = j.token;
          try { localStorage.setItem("tok", TOK); localStorage.setItem("uname", j.user.name || ""); } catch (e) {}
          init();
        } else { b.disabled = false; }
      }).catch(function () { b.disabled = false; });
    };
    box.appendChild(b);
  } else {
    var s = document.createElement("script");
    s.src = "https://telegram.org/js/telegram-widget.js?22";
    s.setAttribute("data-telegram-login", BOT);
    s.setAttribute("data-size", "large");
    s.setAttribute("data-onauth", "onGsTg(user)");
    s.setAttribute("data-request-access", "write");
    box.appendChild(s);
  }
  show("auth");
}

function isGuestTok() { return !TOK || TOK.charAt(0) === "-"; }

function init() {
  if (!INIT && isGuestTok()) {
    api("preview").then(function (r) {
      if (r.err) { msg(ERR[r.err] || "خطأ"); return; }
      showAuthGate(r);
    }).catch(function () { msg("تعذر الاتصال بالسيرفر، أعد فتح الصفحة."); });
    return;
  }
  api("info").then(function (r) {
    if (r.err === "tg_auth") { showAuthGate(r.preview); return; }
    if (r.err) { msg(ERR[r.err] || "خطأ"); return; }
    off = r.now - Date.now();
    S.info = r;
    if (r.status === "ended") { toResults(); return; }
    if (r.status === "running") {
      if (r.me && r.me.finished) { toWait(); return; }
      beginQuiz();
      return;
    }
    renderLobby(r);
    if (poll) clearInterval(poll);
    poll = setInterval(refreshLobby, 2500);
  }).catch(function () { msg("تعذر الاتصال بالسيرفر، أعد فتح الصفحة."); });
}

function renderLobby(r) {
  $("l-title").textContent = r.title;
  $("l-owner").textContent = "👑 المضيف: " + r.ownerName;
  $("l-min").textContent = "⏱ " + r.minutes + " دقيقة";
  $("l-n").textContent = "❓ " + r.nq + " سؤال";
  $("l-tot").textContent = r.connectedCount;
  $("l-plist").innerHTML = (r.players || []).map(function (p) {
    return '<span class="pchip"><i></i>' + esc(p.name) + (p.isOwner ? ' 👑' : '') + '</span>';
  }).join("");
  $("l-url").value = location.origin + "/gs/" + ID;
  if (r.isOwner) {
    $("l-host-box").style.display = "block";
    $("l-wait-box").style.display = "none";
    var dbox = $("l-durs");
    dbox.innerHTML = "";
    DURS.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dur" + (r.minutes === m ? " on" : "");
      b.textContent = m + " د";
      b.onclick = function () {
        api("set_time", { minutes: m }).then(function (res) {
          if (res.ok) { r.minutes = m; renderLobby(r); }
        });
      };
      dbox.appendChild(b);
    });
  } else {
    $("l-host-box").style.display = "none";
    $("l-wait-box").style.display = "block";
    $("l-wait-msg").textContent = "في انتظار " + r.ownerName + " ليضغط «ابدأ»...";
  }
  show("lobby");
}

$("l-copy").onclick = function () {
  var inp = $("l-url");
  inp.select();
  try { navigator.clipboard.writeText(inp.value); } catch (e) { document.execCommand("copy"); }
  $("l-copy").textContent = "تم النسخ ✓";
  setTimeout(function () { $("l-copy").textContent = "نسخ"; }, 1800);
};

$("l-start").onclick = function () {
  var b = $("l-start");
  b.disabled = true;
  b.textContent = "جاري البدء...";
  api("start").then(function (r) {
    if (r.err) { b.disabled = false; b.textContent = "🚀 ابدأ الجلسة للجميع"; alert(r.err); return; }
    clearInterval(poll);
    beginQuiz();
  }).catch(function () { b.disabled = false; b.textContent = "🚀 ابدأ الجلسة للجميع"; });
};

function refreshLobby() {
  if (!$("s-lobby").classList.contains("on")) return;
  api("info").then(function (r) {
    if (!r || r.err) return;
    off = r.now - Date.now();
    S.info = r;
    if (r.status === "ended") { clearInterval(poll); toResults(); return; }
    if (r.status === "running") { clearInterval(poll); beginQuiz(); return; }
    renderLobby(r);
  });
}

function beginQuiz() {
  show("load");
  api("begin").then(function (r) {
    if (r.err) { msg(ERR[r.err] || "خطأ"); return; }
    if (r.state === "ended") { toResults(); return; }
    if (r.state === "done") { toWait(); return; }
    off = r.now - Date.now();
    endsAt = r.endsAt;
    QS = r.questions || [];
    ANS = QS.map(function (_, i) { return Array.isArray(r.answers && r.answers[i]) ? r.answers[i] : []; });
    cur = 0;
    submitted = false;
    $("q-host-end").style.display = r.isOwner ? "block" : "none";
    renderQ();
    renderPal();
    show("quiz");
    if (tick) clearInterval(tick);
    tick = setInterval(updateTimer, 500);
    updateTimer();
    if (poll) clearInterval(poll);
    poll = setInterval(checkRunningState, 4000);
  }).catch(function () { msg("تعذر تحميل الأسئلة."); });
}

function checkRunningState() {
  if (!$("s-quiz").classList.contains("on")) return;
  api("info").then(function (r) {
    if (!r || r.err) return;
    if (r.status === "ended") {
      clearInterval(tick);
      clearInterval(poll);
      toResults();
    }
  });
}

function updateTimer() {
  var rem = endsAt - (Date.now() + off);
  var el = $("q-tm");
  el.textContent = mmss(rem);
  el.classList.toggle("low", rem < 60000);
  if (rem <= 0) {
    clearInterval(tick);
    finish(true);
  }
}

function renderQ() {
  var q = QS[cur];
  $("q-pos").textContent = "سؤال " + (cur + 1) + " / " + QS.length + (q.sub ? " • " + q.sub : "");
  $("q-bar").style.width = (((cur + 1) / QS.length) * 100) + "%";
  var h = '<div class="q">' + esc(q.q) + (q.img ? '<img src="' + esc(q.img) + '" alt="">' : '') + '</div>';
  if (q.m) h += '<div class="mut" style="margin-bottom:6px">متعدد الاختيارات</div>';
  var sel = ANS[cur] || [];
  (q.o || []).forEach(function (op, i) {
    var on = sel.indexOf(i) > -1;
    h += '<button type="button" class="opt' + (on ? ' sel' : '') + '" data-i="' + i + '"><span class="l">' + L[i] + '</span><span>' + esc(op) + '</span></button>';
  });
  $("q-body").innerHTML = h;
  $("q-body").querySelectorAll(".opt").forEach(function (b) {
    b.onclick = function () { pick(Number(b.getAttribute("data-i"))); };
  });
  $("q-prev").disabled = cur === 0;
  $("q-next").textContent = cur === QS.length - 1 ? "مراجعة" : "التالي";
  renderPal();
}

function pick(i) {
  var q = QS[cur], a = ANS[cur] || [];
  if (q.m) {
    var idx = a.indexOf(i);
    if (idx > -1) a.splice(idx, 1); else a.push(i);
  } else {
    a = [i];
  }
  ANS[cur] = a;
  renderQ();
  clearTimeout(saveT);
  saveT = setTimeout(function () { api("save", { answers: ANS }); }, 700);
}

function renderPal() {
  $("q-pal").innerHTML = QS.map(function (_, i) {
    var a = ANS[i] && ANS[i].length;
    return '<button type="button" class="' + (a ? 'a ' : '') + (i === cur ? 'c' : '') + '" data-i="' + i + '">' + (i + 1) + '</button>';
  }).join("");
  $("q-pal").querySelectorAll("button").forEach(function (b) {
    b.onclick = function () { cur = Number(b.getAttribute("data-i")); renderQ(); };
  });
}

$("q-prev").onclick = function () { if (cur > 0) { cur--; renderQ(); } };
$("q-next").onclick = function () { if (cur < QS.length - 1) { cur++; renderQ(); } else { $("q-fin").scrollIntoView({ behavior: "smooth" }); } };
$("q-fin").onclick = function () {
  var un = ANS.filter(function (a) { return !a || !a.length; }).length;
  if (un && !confirm("لديك " + un + " سؤال لم تُجب عنه. هل تريد التسليم؟")) return;
  finish(false);
};
$("q-host-end").onclick = function () {
  if (!confirm("هل تريد إنهاء الجلسة للجميع الآن وإظهار الترتيب؟")) return;
  api("end").then(function (r) {
    if (r.ok) { clearInterval(tick); clearInterval(poll); toResults(); }
  });
};

function finish(auto) {
  if (submitted) return;
  submitted = true;
  clearInterval(tick);
  clearInterval(poll);
  clearTimeout(saveT);
  api("finish", { answers: ANS }).then(function (r) {
    if (r && r.final) toResults();
    else toWait();
  }).catch(function () { submitted = false; if (!auto) alert("تعذر التسليم، حاول مجدداً"); });
}

function toWait() {
  show("wait");
  refreshWait();
  if (poll) clearInterval(poll);
  poll = setInterval(refreshWait, 3000);
}

function refreshWait() {
  api("result").then(function (r) {
    if (!r || r.err) return;
    if (r.final) { clearInterval(poll); renderResults(r); return; }
    $("w-done").textContent = r.done || 0;
    $("w-tot").textContent = r.total || 0;
    $("w-host-end").style.display = r.isOwner ? "block" : "none";
    if (r.endsAt) {
      var rem = r.endsAt - (Date.now() + off);
      $("w-left").textContent = rem > 0 ? "الوقت المتبقي للجلسة: " + mmss(rem) : "انتهى الوقت...";
    }
  });
}

$("w-host-end").onclick = function () {
  if (!confirm("إنهاء الجلسة الآن وإعلان الترتيب للجميع؟")) return;
  api("end").then(function (r) { if (r.ok) { clearInterval(poll); toResults(); } });
};

function toResults() {
  show("load");
  api("result").then(function (r) {
    if (!r || r.err) { msg(ERR[r && r.err] || "خطأ"); return; }
    if (!r.final) { toWait(); return; }
    renderResults(r);
  });
}

function renderResults(r) {
  var medals = ["🥇", "🥈", "🥉"];
  $("r-title").textContent = "🏆 " + (r.title || "النتائج النهائية");
  $("r-rank").textContent = r.myRank ? (medals[r.myRank - 1] || ("#" + r.myRank)) : "—";
  if (r.my) {
    $("r-sc").textContent = r.my.score + " / " + r.nq + " إجابة صحيحة";
    $("r-tm").textContent = "المدة المستغرقة: " + mmss(r.my.ms);
  }
  $("r-lb").innerHTML = (r.board || []).map(function (x, i) {
    return '<div class="lb' + (x.me ? ' me' : '') + '">' +
      '<div class="r">' + (medals[i] || (i + 1)) + '</div>' +
      '<div class="n">' + esc(x.name) + '</div>' +
      '<div class="s">' + x.score + '/' + r.nq + '</div>' +
      '<div class="t">' + mmss(x.ms) + '</div>' +
      '</div>';
  }).join("") || '<div class="mut">لا يوجد مشاركون</div>';

  $("r-rv").innerHTML = (r.review || []).map(function (q, i) {
    var ok = q.mine.length === q.a.length && q.mine.every(function (v, k) { return v === q.a[k]; });
    var h = '<details><summary>' + (ok ? '✅' : '❌') + ' ' + (i + 1) + '. ' + esc(q.q) + '</summary><div class="in">';
    if (q.img) h += '<img src="' + esc(q.img) + '" style="max-width:100%;border-radius:10px;margin-bottom:8px">';
    (q.o || []).forEach(function (op, oi) {
      var isA = q.a.indexOf(oi) > -1, isM = q.mine.indexOf(oi) > -1;
      var cls = isA ? "ok" : (isM ? "no" : "");
      h += '<div class="opt ' + cls + '" style="cursor:default"><span class="l">' + L[oi] + '</span><span>' + esc(op) + (isM && !isA ? ' (إجابتك)' : '') + '</span></div>';
    });
    if (q.ex) h += '<div class="ex">' + esc(q.ex) + '</div>';
    return h + '</div></details>';
  }).join("");
  show("res");
}

init();
</script></body></html>
`;
