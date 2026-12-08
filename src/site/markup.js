export const BODY = String.raw`
<aside>
  <button id="wide" aria-label="menu"></button>
  <button id="new" class="solid"></button>
  <button data-p="mind"></button>
  <button data-p="ch"></button>
  <button data-p="stats"></button>
  <button data-p="set"></button>
</aside>
<main>
  <header><b id="title"></b><div class="chips">
    <div class="group" id="langs" dir="ltr"><button data-l="ar">AR</button><button data-l="fr">FR</button><button data-l="en">EN</button></div>
    <div class="group" dir="ltr"><button data-t="light"></button><button data-t="cream"></button><button data-t="dark"></button></div>
  </div></header>
  <div id="panes">
    <section class="pane on" id="p-qb"><div class="wrap" id="home"></div></section>
    <section class="pane" id="p-mind"></section>
    <section class="pane" id="p-ch"><div class="wrap">
      <h1 data-k="ch"></h1><input id="name" maxlength="30"><input id="code" dir="auto">
      <button class="solid" id="join" data-k="join"></button>
    </div></section>
    <section class="pane" id="p-stats"><div class="wrap">
      <h1 data-k="stats"></h1><div id="statsb"></div>
    </div></section>
    <section class="pane" id="p-set"><div class="wrap">
      <h1 data-k="set"></h1>
      <div id="setbody"></div>
      <h2 data-k="acc"></h2>
      <p id="who"></p><p class="mut" id="note"></p><div id="lw"></div>
      <button id="out" data-k="out"></button>
    </div></section>
  </div>
</main>
<div id="quiz" hidden>
  <header><button id="back" aria-label="back"></button><div id="qt"></div><span id="tm" class="mut"></span><button id="star" aria-label="star"></button><button id="cok"></button><button id="cno"></button></header>
  <div id="pr"><i></i></div>
  <div id="qb"></div>
  <div id="pal" hidden></div>
  <footer><button id="prev" data-k="prev"></button><button id="grid"></button><button id="next" class="solid"></button></footer>
</div>
<div id="toast" role="status"></div>
`;