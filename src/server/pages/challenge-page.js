export const CHALLENGE_HTML = String.raw`<!doctype html>
<html lang="ar" dir="rtl" data-theme="cream"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Challenge</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--card:#f7f7f5;--ink:#111;--mut:#6f6f6f;--line:#e4e4e0;--ac:#111;--on:#fff;--ok:#2e7d4f;--no:#b3392f}
[data-theme=cream]{--bg:#f4eedf;--card:#fbf7ec;--ink:#2a2418;--mut:#7a6f5a;--line:#ddd2b8;--ac:#2a2418;--on:#f4eedf;--ok:#3f7a4a;--no:#a8433a}
[data-theme=black]{--bg:#0b0b0b;--card:#151515;--ink:#f1ede4;--mut:#9b988f;--line:#2b2b2b;--ac:#f1ede4;--on:#0b0b0b;--ok:#6fbf8a;--no:#e07a70}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--ink);font-family:'Cairo','Segoe UI',Tahoma,sans-serif;transition:background .25s,color .25s}
body{padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.wrap{max-width:560px;margin:0 auto;padding:16px 16px 40px}
.scr{display:none}.scr.on{display:block}
h1{font-size:24px;line-height:1.4;margin:6px 0 12px;font-weight:800;letter-spacing:-.2px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin:12px 0}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;color:var(--mut);background:var(--card)}
.big{font-size:44px;font-weight:800;line-height:1}
.mut{color:var(--mut);font-size:13px}
.btn{display:block;width:100%;border:0;border-radius:14px;padding:14px;font:700 16px 'Cairo',sans-serif;background:var(--ac);color:var(--on);cursor:pointer}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn:disabled{opacity:.35}
.row{display:flex;gap:10px}.row>*{flex:1}
.themes{display:flex;gap:10px;margin-top:8px}
.th{flex:1;border:2px solid var(--line);border-radius:12px;padding:10px 4px;text-align:center;font-weight:700;font-size:13px;cursor:pointer}
.th.on{border-color:var(--ink)}
.th i{display:block;width:26px;height:26px;border-radius:50%;margin:0 auto 6px;border:1px solid #8886}
.top{position:sticky;top:0;background:var(--bg);padding:10px 0 8px;z-index:5;border-bottom:1px solid var(--line)}
.bar{height:5px;background:var(--line);border-radius:9px;overflow:hidden;margin-top:8px}
.bar b{display:block;height:100%;background:var(--ac);width:0;transition:width .3s}
.tm{font-variant-numeric:tabular-nums;font-weight:800;font-size:20px}
.tm.low{color:var(--no)}
.q{font-size:18px;line-height:1.7;font-weight:600;margin:14px 0}
.q img{max-width:100%;border-radius:12px;margin-top:10px;border:1px solid var(--line)}
.opt{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:start;background:var(--card);color:var(--ink);border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;margin:8px 0;font:500 15.5px/1.6 'Cairo',sans-serif;cursor:pointer}
.opt .l{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--mut);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}
.opt.sel{border-color:var(--ink);background:var(--line)}
.opt.sel .l{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.opt.ok{border-color:var(--ok)}.opt.no{border-color:var(--no)}
.pal{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:12px 0}
.pal button{aspect-ratio:1;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:8px;font:700 12px 'Cairo';cursor:pointer}
.pal button.a{background:var(--ac);color:var(--on)}.pal button.c{outline:2px solid var(--ink)}
.lb{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);margin:6px 0;background:var(--card)}
.lb.me{border-color:var(--ink);border-width:2px}
.lb .r{width:30px;text-align:center;font-weight:800}.lb .n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.lb .s{font-weight:800}.lb .t{font-size:12px;color:var(--mut);width:46px;text-align:left}
details{border:1px solid var(--line);border-radius:12px;margin:8px 0;background:var(--card)}
summary{padding:12px 14px;cursor:pointer;font-weight:600;line-height:1.6}
details .in{padding:0 14px 12px}
.ex{font-size:13.5px;color:var(--mut);margin-top:6px;line-height:1.7}
.spin{width:30px;height:30px;border:3px solid var(--line);border-top-color:var(--ink);border-radius:50%;animation:s 1s linear infinite;margin:40px auto}
@keyframes s{to{transform:rotate(360deg)}}
.center{text-align:center}
</style></head><body><div class="wrap">

<div id="s-load" class="scr on"><div class="spin"></div></div>

<div id="s-msg" class="scr"><div class="card center"><div id="msgt" style="font-size:16px;line-height:1.8"></div></div></div>

<div id="s-lobby" class="scr">
  <div class="mut">🏆 تحدي</div>
  <h1 id="l-title"></h1>
  <div class="chips"><span class="chip" id="l-min"></span><span class="chip" id="l-n"></span></div>
  <div class="card center"><div class="mut">المشاركون الآن</div><div class="big" id="l-tot">0</div></div>
  <div class="card"><b>اختر الوضع</b>
    <div class="themes">
      <div class="th" data-t="white"><i style="background:#fff"></i>أبيض</div>
      <div class="th on" data-t="cream"><i style="background:#f4eedf"></i>كريمي</div>
      <div class="th" data-t="black"><i style="background:#0b0b0b"></i>أسود</div>
    </div>
  </div>
  <div class="mut" id="l-note" style="margin:8px 2px"></div>
  <button class="btn" id="l-go">ابدأ الحل</button>
</div>

<div id="s-quiz" class="scr">
  <div class="top"><div class="row" style="align-items:center"><div class="mut" id="q-pos"></div><div class="tm" id="q-tm" style="text-align:left"></div></div><div class="bar"><b id="q-bar"></b></div></div>
  <div id="q-body"></div>
  <div class="row" style="margin-top:14px"><button class="btn ghost" id="q-prev">السابق</button><button class="btn" id="q-next">التالي</button></div>
  <div class="pal" id="q-pal"></div>
  <button class="btn ghost" id="q-fin">إنهاء وتسليم</button>
</div>

<div id="s-wait" class="scr">
  <div class="card center" style="margin-top:40px"><div style="font-size:42px">✅</div>
  <h1 style="margin:8px 0">تم تسليم إجاباتك</h1>
  <div class="mut" id="w-txt" style="line-height:1.9"></div>
  <div class="big" style="margin-top:14px"><span id="w-done">0</span><span class="mut" style="font-size:22px"> / <span id="w-tot">0</span></span></div>
  <div class="mut">أنهوا الحل</div></div>
  <div class="mut center">تظهر النتائج تلقائياً عندما ينتهي الجميع</div>
</div>

<div id="s-res" class="scr">
  <div class="card center"><div class="mut">ترتيبك</div><div class="big" id="r-rank"></div>
  <div style="margin-top:10px;font-weight:700" id="r-sc"></div><div class="mut" id="r-tm"></div>
  <div class="mut" id="r-note" style="margin-top:8px;line-height:1.8"></div></div>
  <h1 style="font-size:19px">🏆 لوحة المتصدرين</h1><div id="r-lb"></div>
  <h1 style="font-size:19px;margin-top:22px">📖 مراجعة إجاباتك</h1><div id="r-rv"></div>
</div>

</div>
<script>
var tg = window.Telegram && window.Telegram.WebApp; if (tg && !tg.initData) tg = null;
var TOK = ""; try { TOK = localStorage.getItem("tok") || ""; } catch (e) {}
if (tg) { try { tg.ready(); tg.expand(); tg.disableVerticalSwipes && tg.disableVerticalSwipes(); } catch (e) {} }
var ID = location.pathname.split("/").pop();
var INIT = tg ? tg.initData : "";
var off = 0, S = {}, QS = [], ANS = [], cur = 0, endsAt = 0, saveT = null, tick = null, poll = null, submitted = false;
var BG = { white: "#ffffff", cream: "#f4eedf", black: "#0b0b0b" };
var L = "ABCDEFGHIJ";
function $(i) { return document.getElementById(i); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function mmss(ms) { var s = Math.max(0, Math.round(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
function show(n) { ["load", "msg", "lobby", "quiz", "wait", "res"].forEach(function (x) { $("s-" + x).classList.toggle("on", x === n); }); window.scrollTo(0, 0); }
function msg(t) { $("msgt").textContent = t; show("msg"); }
function api(act, extra) {
  var body = Object.assign({ id: ID, act: act, initData: INIT }, extra || {});
  return fetch("/api/ch", { method: "POST", headers: { "content-type": "application/json", "authorization": "Bearer " + TOK }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); });
}
var ERR = { auth: "تعذر التحقق من هويتك. افتح الرابط من داخل تلجرام عبر البوت.", notfound: "هذا التحدي غير موجود.", expired: "انتهت صلاحية هذا التحدي.", closed: "توقف استقبال المشاركين في هذا التحدي 🔒", bad: "طلب غير صحيح." };

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("ch_theme", t); } catch (e) {}
  try { tg.setHeaderColor(BG[t]); tg.setBackgroundColor(BG[t]); } catch (e) {}
  document.querySelectorAll(".th").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-t") === t); });
}
document.querySelectorAll(".th").forEach(function (x) { x.onclick = function () { setTheme(x.getAttribute("data-t")); }; });
try { setTheme(localStorage.getItem("ch_theme") || "cream"); } catch (e) { setTheme("cream"); }

window.addEventListener("storage", function (e) { if (e.key === "ch_theme" && e.newValue) setTheme(e.newValue); });
function init() {
  if (!INIT && !TOK) { msg("سجّل الدخول من الموقع أو افتح الرابط عبر البوت."); return; }
  api("info").then(function (r) {
    if (r.err) { msg(ERR[r.err] || "خطأ"); return; }
    off = r.now - Date.now(); S.info = r;
    if (r.me && r.me.done) { toWait(); return; }
    lobby(r);
    poll = setInterval(refreshLobby, 5000);
  }).catch(function () { msg("تعذر الاتصال بالسيرفر، أعد فتح الصفحة."); });
}
function lobby(r) {
  $("l-title").textContent = r.title;
  $("l-min").textContent = "⏱ " + r.minutes + " دقيقة";
  $("l-n").textContent = "❓ " + r.n + " سؤال";
  $("l-tot").textContent = r.total;
  var go = $("l-go");
  if (r.me) { go.textContent = "متابعة الحل"; $("l-note").textContent = "بدأت هذا التحدي من قبل، وسيستمر عدّك التنازلي."; }
  else if (!r.joinOpen) { go.disabled = true; go.textContent = "🔒 توقف استقبال المشاركين"; $("l-note").textContent = ""; }
  else { go.textContent = "ابدأ الحل"; $("l-note").textContent = "عند الضغط يبدأ عدّادك الشخصي (" + r.minutes + " دقيقة) ولا يمكن إيقافه."; }
  show("lobby");
}
function refreshLobby() {
  if (!$("s-lobby").classList.contains("on")) return;
  api("info").then(function (r) { if (!r.err) { $("l-tot").textContent = r.total; if (r.me && r.me.done) { clearInterval(poll); toWait(); } } });
}
$("l-go").onclick = function () {
  $("l-go").disabled = true;
  api("begin").then(function (r) {
    if (r.err) { msg(ERR[r.err] || "خطأ"); return; }
    if (r.state === "done") { toWait(); return; }
    clearInterval(poll);
    off = r.now - Date.now(); QS = r.questions; endsAt = r.endsAt;
    ANS = QS.map(function (_, i) { return (r.answers && r.answers[i]) || []; });
    cur = 0; submitted = false; show("quiz"); render(); clearInterval(tick); tick = setInterval(clock, 500); clock();
  }).catch(function () { $("l-go").disabled = false; msg("تعذر الاتصال."); });
};

function clock() {
  var left = endsAt - (Date.now() + off);
  var el = $("q-tm"); el.textContent = mmss(left); el.classList.toggle("low", left < 60000);
  if (left <= 0 && !submitted) finish(true);
}
function render() {
  var q = QS[cur], a = ANS[cur];
  $("q-pos").textContent = "سؤال " + (cur + 1) + " / " + QS.length;
  $("q-bar").style.width = (ANS.filter(function (x) { return x.length; }).length / QS.length * 100) + "%";
  var h = '<div class="q">' + esc(q.q) + (q.img ? '<img src="' + esc(q.img) + '" alt="">' : "") + "</div>";
  if (q.m) h += '<div class="mut">يمكن اختيار أكثر من إجابة</div>';
  q.o.forEach(function (o, i) {
    h += '<button class="opt' + (a.indexOf(i) > -1 ? " sel" : "") + '" data-i="' + i + '"><span class="l">' + L[i] + "</span><span>" + esc(o) + "</span></button>";
  });
  $("q-body").innerHTML = h;
  $("q-body").querySelectorAll(".opt").forEach(function (b) { b.onclick = function () { pick(+b.getAttribute("data-i")); }; });
  $("q-prev").disabled = cur === 0;
  $("q-next").textContent = cur === QS.length - 1 ? "إلى القائمة" : "التالي";
  var p = "";
  QS.forEach(function (_, i) { p += '<button class="' + (ANS[i].length ? "a " : "") + (i === cur ? "c" : "") + '" data-i="' + i + '">' + (i + 1) + "</button>"; });
  $("q-pal").innerHTML = p;
  $("q-pal").querySelectorAll("button").forEach(function (b) { b.onclick = function () { cur = +b.getAttribute("data-i"); render(); }; });
}
function pick(i) {
  var q = QS[cur], a = ANS[cur], k = a.indexOf(i);
  if (q.m) { if (k > -1) a.splice(k, 1); else a.push(i); a.sort(function (x, y) { return x - y; }); }
  else ANS[cur] = [i];
  render(); clearTimeout(saveT); saveT = setTimeout(function () { api("save", { answers: ANS }); }, 500);
}
$("q-prev").onclick = function () { if (cur > 0) { cur--; render(); } };
$("q-next").onclick = function () { if (cur < QS.length - 1) { cur++; render(); } else $("q-pal").scrollIntoView({ behavior: "smooth" }); };
$("q-fin").onclick = function () {
  var left = ANS.filter(function (x) { return !x.length; }).length;
  var t = left ? "بقيت " + left + " أسئلة بلا إجابة. هل تريد التسليم؟" : "هل تريد تسليم إجاباتك؟";
  if (tg && tg.showConfirm) tg.showConfirm(t, function (ok) { if (ok) finish(false); }); else if (confirm(t)) finish(false);
};
function finish() {
  if (submitted) return; submitted = true; clearInterval(tick); clearTimeout(saveT);
  api("finish", { answers: ANS }).then(toWait).catch(toWait);
}
function toWait() {
  show("wait"); clearInterval(poll); checkRes(); poll = setInterval(checkRes, 4000);
}
function checkRes() {
  api("result").then(function (r) {
    if (r.err) return;
    if (!r.my && !r.final) { $("w-done").textContent = r.done; $("w-tot").textContent = r.total; $("w-txt").textContent = "بانتظار بقية المشاركين وانتهاء الوقت…"; return; }
    results(r);
    if (r.final) clearInterval(poll);
  });
}
var RV = 0;
function results(r) {
  var m = ["🥇", "🥈", "🥉"];
  $("r-note").textContent = r.final ? "" : "⏳ بانتظار بقية المشاركين (" + r.done + " / " + r.total + " أنهوا). يظهر ترتيبك ولوحة المتصدرين عند انتهاء الجميع.";
  if (r.my) {
    $("r-rank").textContent = r.final ? (r.myRank + " / " + r.total) : "⏳";
    $("r-sc").textContent = r.my.score + " من " + r.nq + " إجابة صحيحة";
    $("r-tm").textContent = "⏱ " + mmss(r.my.ms);
  } else { $("r-rank").textContent = "—"; $("r-sc").textContent = "لم تشارك في هذا التحدي"; $("r-tm").textContent = ""; }
  var h = "";
  (r.board || []).forEach(function (x, i) {
    h += '<div class="lb' + (x.me ? " me" : "") + '"><div class="r">' + (m[i] || (i + 1)) + '</div><div class="n">' + esc(x.name) + '</div><div class="s">' + x.score + '</div><div class="t">' + mmss(x.ms) + "</div></div>";
  });
  $("r-lb").innerHTML = h;
  if (RV) { if (!$("s-res").classList.contains("on")) show("res"); return; }
  RV = 1;
  var v = "";
  (r.review || []).forEach(function (q, i) {
    var ok = q.a.length === q.mine.length && q.a.every(function (x, k) { return x === q.mine[k]; });
    v += "<details><summary>" + (ok ? "✅ " : "❌ ") + (i + 1) + ". " + esc(q.q) + '</summary><div class="in">' + (q.img ? '<img src="' + esc(q.img) + '" style="max-width:100%;border-radius:10px">' : "");
    q.o.forEach(function (o, k) {
      var c = q.a.indexOf(k) > -1 ? "ok" : (q.mine.indexOf(k) > -1 ? "no" : "");
      v += '<div class="opt ' + c + (q.mine.indexOf(k) > -1 ? " sel" : "") + '" style="cursor:default"><span class="l">' + L[k] + "</span><span>" + esc(o) + "</span></div>";
    });
    if (q.ex) v += '<div class="ex">💡 ' + esc(q.ex) + "</div>";
    v += "</div></details>";
  });
  $("r-rv").innerHTML = v;
  show("res");
}
init();
</script></body></html>`;