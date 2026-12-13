/* snow-page.js : ثلج وزينة الكريسماس لصفحة الجلسات وصفحة حل السؤال. site-page.js يستورده ويدمجه. */

export const SNOW_CSS = String.raw`
/* فوق الاختبار (20) وتحت القوائم والإعدادات (35+). لا يمنع اللمس أبداً */
#snow{position:fixed;left:0;top:0;z-index:22;pointer-events:none;display:none;opacity:0;transition:opacity .8s}
#snow.on{opacity:1}
`;

export const SNOW_JS = String.raw`
/* ===== ثلج الكريسماس ===== */
var snowSync=(function(){
  var cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  var cx=cv.getContext('2d'),W=0,H=0,X=0,Y=0,DPR=1,raf=0,last=0,time=0;
  var flakes=[],bulbs=[],ground=null,wire=null,spr={},pal;
  var PAL={
    light:{snow:'126,166,210',hill:['#e3eefb','#f3f8ff'],edge:'#c3d8ef',tree:'#2f6b57'},
    cream:{snow:'128,158,186',hill:['#e2e6e4','#fffdf6'],edge:'#c9d0cc',tree:'#3f6a4c'},
    dark:{snow:'255,255,255',hill:['#1d2a3d','#2b3b54'],edge:'#8fa9cc',tree:'#173f33'}
  };
  var LIGHTS=['230,57,70','255,183,3','46,160,103','58,134,255'];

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
    spr.soft=dot(pal.snow,.35);spr.blur=dot(pal.snow,.05);spr.star=crystal(pal.snow);
    spr.glow=LIGHTS.map(function(c){return dot(c,.08);});
    if(W){drawGround();drawWire();}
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

  function layer(){
    var c=document.createElement('canvas');c.width=W*DPR;c.height=H*DPR;
    var g=c.getContext('2d');g.scale(DPR,DPR);return {c:c,g:g};
  }
  function pine(g,x,base,h){
    for(var i=0;i<3;i++){
      var top=base-h+i*h*.23,bot=base-h*.42+i*h*.19,w=h*(.2+i*.07);
      g.fillStyle=pal.tree;g.beginPath();g.moveTo(x,top);g.lineTo(x+w,bot);g.quadraticCurveTo(x,bot-h*.07,x-w,bot);g.fill();
      g.fillStyle=pal.hill[1];g.beginPath();g.moveTo(x,top);g.lineTo(x+w*.42,top+(bot-top)*.42);g.quadraticCurveTo(x,top+(bot-top)*.3,x-w*.42,top+(bot-top)*.42);g.fill();
    }
  }
  /* تلال الثلج وأشجار الصنوبر أسفل الصفحة */
  function drawGround(){
    var L=layer(),g=L.g,s=W<600?.7:1;
    function hill(base,amp,freq,ph,color){
      g.beginPath();g.moveTo(0,H);
      for(var x=0;x<=W+8;x+=8)g.lineTo(x,H-base-amp*Math.sin(x*freq+ph)-amp*.4*Math.sin(x*freq*2.7+ph));
      g.lineTo(W,H);g.closePath();g.fillStyle=color;g.fill();
    }
    g.globalAlpha=.75;hill(17*s,6*s,.011,1,pal.hill[0]);
    g.globalAlpha=.9;
    pine(g,22*s,H-9*s,62*s);pine(g,46*s,H-7*s,42*s);
    pine(g,W-24*s,H-9*s,56*s);pine(g,W-50*s,H-6*s,36*s);
    hill(7*s,4*s,.017,4,pal.hill[1]);
    g.strokeStyle=pal.edge;g.lineWidth=1;g.stroke();
    ground=L.c;
  }
  /* حبل الأضواء أعلى الصفحة */
  function drawWire(){
    var L=layer(),g=L.g,n=Math.max(2,Math.round(W/150)),span=W/n,per=W<600?3:4;
    bulbs=[];
    g.strokeStyle='#4b6356';g.lineWidth=1.4;
    for(var i=0;i<n;i++){
      var x0=i*span;
      g.beginPath();g.moveTo(x0,1);g.quadraticCurveTo(x0+span/2,23,x0+span,1);g.stroke();
      for(var j=0;j<per;j++){
        var t=(j+.5)/per;
        bulbs.push({x:x0+span*t,y:1+44*t*(1-t),c:bulbs.length%LIGHTS.length,tilt:(t-.5)*-.5});
      }
    }
    wire=L.c;
  }

  function lights(){
    cx.drawImage(wire,0,0,W,H);
    for(var i=0;i<bulbs.length;i++){
      var b=bulbs[i],on=.5+.5*Math.sin(time*2.1-i*.85);
      cx.globalAlpha=.12+.38*on;
      cx.drawImage(spr.glow[b.c],b.x-14,b.y-8,28,28);
      cx.save();cx.translate(b.x,b.y);cx.rotate(b.tilt);
      cx.globalAlpha=1;cx.fillStyle='#4b6356';cx.fillRect(-2,0,4,3);
      cx.globalAlpha=.6+.4*on;cx.fillStyle='rgb('+LIGHTS[b.c]+')';
      cx.beginPath();cx.ellipse(0,7.5,3.2,5,0,0,6.29);cx.fill();
      cx.globalAlpha=.7*on;cx.fillStyle='#fff';
      cx.beginPath();cx.arc(-1,6,1.1,0,6.29);cx.fill();
      cx.restore();
    }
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

  /* أين نعرض الثلج؟ داخل منطقة السؤال، أو صفحة الجلسات */
  function area(){
    var sub=$('subx');
    if(sub&&!sub.hidden)return null;
    if(!$('quiz').hidden)return $('quiz').classList.contains('out')?null:$('qb');
    return $('p-qb').classList.contains('on')?$('p-qb'):null;
  }
  function fit(r){
    var w=Math.round(r.width),h=Math.round(r.height);
    if(r.left!==X||r.top!==Y){X=r.left;Y=r.top;cv.style.transform='translate('+X+'px,'+Y+'px)';}
    if(w===W&&h===H)return;
    var oldW=W,oldH=H;W=w;H=h;DPR=Math.min(window.devicePixelRatio||1,2);
    cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';
    cx.setTransform(DPR,0,0,DPR,0,0);
    var n=Math.max(45,Math.min(170,Math.round(W*H/5200)));
    if(oldW)flakes.forEach(function(p){p.x*=W/oldW;p.y*=H/oldH;});
    while(flakes.length<n)flakes.push(flake(true));
    flakes.length=n;
    drawGround();drawWire();
  }
  function frame(now){
    var el_=area();
    if(!el_)return stop();
    var r=el_.getBoundingClientRect();
    var dt=Math.min((now-(last||now))/1000,.05);last=now;time+=dt;
    if(r.width>1&&r.height>1){
      fit(r);
      cx.clearRect(0,0,W,H);
      cx.globalAlpha=1;cx.drawImage(ground,0,0,W,H);
      snow(dt);
      cx.globalAlpha=1;lights();
      cx.globalAlpha=1;
    }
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
  ['quiz','p-qb','subx'].forEach(function(id){if($(id))watch.observe($(id),{attributes:true,attributeFilter:['hidden','class']});});
  watch.observe(document.documentElement,{attributes:true,attributeFilter:['data-calm']});
  new MutationObserver(build).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  if($('tSnow'))$('tSnow').addEventListener('click',function(){setTimeout(sync,0);});
  build();sync();
  return sync;
})();
`;