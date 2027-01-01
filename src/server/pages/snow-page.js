/* snow-page.js : ثلج الكريسماس لصفحة الجلسات وصفحة حل السؤال وصفحة Feed والمحاكاة. site-page.js يستورده ويدمجه. */

export const SNOW_CSS = String.raw`
/* فوق الاختبار (20) وتحت القوائم والإعدادات (35+). لا يمنع اللمس أبداً */
#snow{position:fixed;left:0;top:0;z-index:22;pointer-events:none;display:none;opacity:0;transition:opacity .8s}
#snow.on{opacity:1}
/* المحاكاة: الثلج خلف المحتوى، فيظهر في الفراغات فقط */
#snow.under{z-index:0}
#p-qb>.wrap,#simx>.simh,#simx>.simbar,#simx>.simb,#simx>.simd{position:relative;z-index:1}
#simx>.simh{background:var(--bg)}
`;

export const SNOW_JS = String.raw`
/* ===== ثلج الكريسماس ===== */
var snowSync=(function(){
  var cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  var cx=cv.getContext('2d'),W=0,H=0,X=0,Y=0,DPR=1,raf=0,last=0,time=0;
  var flakes=[],spr={},pal;
  var PAL={light:'126,166,210',cream:'128,158,186',dark:'255,255,255'};

  function rnd(a,b){return a+Math.random()*(b-a);}
  function sprite(size,draw){
    var c=document.createElement('canvas');c.width=c.height=size;
    draw(c.getContext('2d'),size/2);return c;
  }
  /* نقطة ناعمة: soft = نسبة التلاشي من المركز */
  function dot(rgb,soft){
    return sprite(64,function(g,m){
      var r=g.createRadialGradient(m,m,0,m,m,m);
      r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(soft,'rgba('+rgb+',.85)');r.addColorStop(1,'rgba('+rgb+',0)');
      g.fillStyle=r;g.fillRect(0,0,64,64);
    });
  }
  /* بلورة ثلج حقيقية بستة أذرع متفرعة */
  function crystal(rgb){
    return sprite(96,function(g,m){
      g.translate(m,m);g.strokeStyle='rgb('+rgb+')';g.lineCap='round';
      g.shadowColor='rgba('+rgb+',.8)';g.shadowBlur=5;
      function line(a,b,c,d){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();}
      for(var i=0;i<6;i++){
        g.lineWidth=4;line(0,0,0,-40);
        g.lineWidth=3;line(0,-17,-11,-27);line(0,-17,11,-27);line(0,-29,-7,-36);line(0,-29,7,-36);
        g.rotate(Math.PI/3);
      }
    });
  }
  function build(){
    var t=document.documentElement.getAttribute('data-theme')||'light';
    pal=PAL[t]||PAL.light;
    spr.soft=dot(pal,.35);spr.blur=dot(pal,.05);spr.star=crystal(pal);
  }

  /* kind: 0 بعيد، 1 متوسط، 2 بلورة قريبة، 3 ندفة كبيرة خارج التركيز */
  function flake(anyY){
    var p=Math.random(),k=p<.55?0:p<.86?1:p<.975?2:3;
    var r=[rnd(1,2.2),rnd(2.2,3.8),rnd(6,10),rnd(10,17)][k];
    return {k:k,r:r,x:rnd(-30,W+30),y:anyY?rnd(0,H):-r*2-rnd(0,40),
      vy:[rnd(14,24),rnd(26,40),rnd(38,55),rnd(62,85)][k],
      a:[rnd(.45,.75),rnd(.6,.9),rnd(.55,.85),rnd(.12,.24)][k],
      sway:rnd(6,22),f:rnd(.5,1.4),ph:rnd(0,6.28),rot:rnd(0,6.28),spin:rnd(-.7,.7)};
  }

  function snow(dt){
    /* رياح متغيرة بنعومة مع هبّات خفيفة */
    var wind=10*Math.sin(time*.13)+7*Math.sin(time*.37+2);
    for(var i=0;i<flakes.length;i++){
      var p=flakes[i],depth=.4+p.k*.3;
      p.y+=p.vy*dt;
      p.x+=(wind*depth+Math.sin(time*p.f+p.ph)*p.sway)*dt;
      p.rot+=p.spin*dt;
      if(p.y>H+p.r*2){flakes[i]=flake(false);continue;}
      if(p.x>W+40)p.x=-30;else if(p.x<-40)p.x=W+30;
      cx.globalAlpha=p.a;
      if(p.k===2){
        cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);
        cx.scale(.55+.45*Math.abs(Math.cos(time*p.f+p.ph)),1); /* تقلّب البلورة في الهواء */
        cx.drawImage(spr.star,-p.r,-p.r,p.r*2,p.r*2);
        cx.restore();
      }else cx.drawImage(p.k===3?spr.blur:spr.soft,p.x-p.r,p.y-p.r,p.r*2,p.r*2);
    }
  }

  /* أين نعرض الثلج؟ شاشة المحاكاة، أو منطقة السؤال، أو صفحة الجلسات، أو Feed */
  function area(){
    var sub=$('subx');
    if(sub&&!sub.hidden)return null;
    if($('simx'))return $('simx');
    if(!$('quiz').hidden)return $('quiz').classList.contains('out')?null:$('qb');
    if($('p-qb').classList.contains('on'))return $('p-qb');
    if($('p-lab').classList.contains('on'))return $('p-lab');
    if($('p-feed')&&$('p-feed').classList.contains('on'))return $('p-feed');
    return $('p-tools').classList.contains('on')?$('p-tools'):null;
  }
  /* في المحاكاة ننقل اللوحة إلى داخل الشاشة نفسها وخلف محتواها */
  function place(root){
    var sim=root.id==='simx'||(root.id==='p-qb'&&!!root.querySelector('.smw'));
    var host=sim?root:document.body;
    if(cv.parentNode!==host)host.appendChild(cv);
    cv.classList.toggle('under',sim);
  }
  function fit(r){
    var w=Math.round(r.width),h=Math.round(r.height);
    if(r.left!==X||r.top!==Y){X=r.left;Y=r.top;cv.style.transform='translate('+X+'px,'+Y+'px)';}
    if(w===W&&h===H)return;
    var oldW=W,oldH=H;W=w;H=h;DPR=Math.min(window.devicePixelRatio||1,2);
    cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';
    cx.setTransform(DPR,0,0,DPR,0,0);
    var n=Math.max(24,Math.min(170,Math.round(W*H/5200)));
    if(oldW)flakes.forEach(function(p){p.x*=W/oldW;p.y*=H/oldH;});
    while(flakes.length<n)flakes.push(flake(true));
    flakes.length=n;
  }
  /* نمسح الثلج من فوق البطاقات والمحتوى فيظهر في الفراغات فقط */
  var SOLID='.box,.opt,.card,.sk,.res-card,.res-top,.res-bar,.tools,.crumbs,.hd>*,.sub,.none,.col>p,#home>p,#home>button,.smp,.smtop>*';
  var AROUND='.comp,.msg,.hero h1,.hero p,.hero .lg,.starts button';
  /* Feed: البطاقات + الرأس + البحث + الأزرار + الفلاتر + ورقة الدرس */
  var FEEDS='.ux-card,.ux-head>*,.ux-bar .sbox,.ux-bar select,.ux-bar .ux-btn,.fd-modes button,.none,.fd-rtop button,.fd-sheet';
  /* شاشة امتحان المحاكاة: اللوحات + أزرار الرأس + شريط الإجابة */
  var SIMS='.smp,.simh>*,.simd';
  /* صفحة الأدوات: الثلج في إطار حول مربع الإدخال فقط */
  function box(target){
    if(target.id!=='p-tools')return target.getBoundingClientRect();
    var c=target.querySelector('.comp').getBoundingClientRect(),p=target.getBoundingClientRect();
    if(!c.width)return c;
    var l=Math.max(p.left,c.left-80),t=Math.max(p.top,c.top-100);
    return {left:l,top:t,width:Math.min(p.right,c.right+80)-l,height:Math.min(p.bottom,c.bottom+30)-t};
  }
  var LABS='.lab-hist button,.lab-tools button,.lab-q,.lab-head,.lab-pane>div:not(.lab-head),.lab-pane>p,.lab-pane>button,.lab-pane>textarea,.lab-note';
  function cutContent(root){
    var tools=root.id==='p-tools';
    var sel=tools?AROUND:root.id==='simx'?SIMS:root.id==='p-lab'?LABS:root.id==='p-feed'?FEEDS:SOLID;
    var list=root.querySelectorAll(sel);
    var limit=tools?$('tbody').getBoundingClientRect().bottom:1e9;
    cx.globalCompositeOperation='destination-out';cx.fillStyle='#000';
    for(var i=0;i<list.length;i++){
      var b=list[i].getBoundingClientRect();
      var bh=b.height;
      if(tools&&list[i].classList.contains('msg'))bh=Math.min(b.bottom,limit)-b.top;
      if(!b.width||bh<=0||b.bottom<Y||b.top>Y+H)continue;
      cx.beginPath();
      if(cx.roundRect)cx.roundRect(b.left-X-2,b.top-Y-2,b.width+4,bh+4,14);
      else cx.rect(b.left-X-2,b.top-Y-2,b.width+4,bh+4);
      cx.fill();
    }
    cx.globalCompositeOperation='source-over';
  }
  function frame(now){
    var el_=area();
    if(!el_)return stop();
    place(el_);
    var r=box(el_);
    var mask=el_.id==='p-tools'?'radial-gradient(ellipse 58% 70% at 50% 55%,#000 62%,transparent 100%)':'';
    if(cv._m!==mask){cv._m=mask;cv.style.webkitMaskImage=cv.style.maskImage=mask;}
    var dt=Math.min((now-(last||now))/1000,.05);last=now;time+=dt;
    if(r.width>1&&r.height>1){
      fit(r);
      cx.clearRect(0,0,W,H);
      snow(dt);
      cx.globalAlpha=1;cutContent(el_);
    }else cx.clearRect(0,0,W,H);
    raf=requestAnimationFrame(frame);
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;last=0;
    cv.classList.remove('on');cv.style.display='none';
  }
  function sync(){
    if(get('pf_snow')==='0'||still()||!area())return stop();
    if(raf)return;
    cv.style.display='block';void cv.offsetWidth;cv.classList.add('on');
    raf=requestAnimationFrame(frame);
  }

  var watch=new MutationObserver(sync);
  ['quiz','p-qb','p-tools','p-lab','p-feed','fdList','fdView','subx'].forEach(function(id){if($(id))watch.observe($(id),{attributes:true,attributeFilter:['hidden','class']});});
  watch.observe(document.documentElement,{attributes:true,attributeFilter:['data-calm']});
  /* شاشة المحاكاة تُضاف وتُحذف من body */
  new MutationObserver(sync).observe(document.body,{childList:true});
  new MutationObserver(build).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  if($('tSnow'))$('tSnow').addEventListener('click',function(){setTimeout(sync,0);});
  build();sync();
  return sync;
})();
`;