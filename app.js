(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // toast
  var toastT; function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2200)}

  // nav: scrolled state, progress, back-to-top, parallax
  var nav=$('#nav'), prog=$('.progress'), top=$('#toTop'), arch=$('#arch'), pk=$('.prog-koi'), pkY=0;
  function onScroll(){
    var y=window.scrollY, h=document.documentElement.scrollHeight-innerHeight;
    nav.classList.toggle('scrolled',y>20);
    prog.style.transform='scaleX('+(h>0?y/h:0)+')';
    if(pk){var pr=h>0?y/h:0;if(y!==pkY)pk.style.setProperty('--dir',y<pkY?-1:1);pkY=y;pk.style.setProperty('--px',(pr*(innerWidth-38))+'px')}
    top.classList.toggle('show',y>innerHeight);
    if(!reduce&&arch&&y<innerHeight) arch.style.transform='translateY('+(y*0.12)+'px)';
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  top.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  // mobile menu
  var burger=$('.burger');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')});
  $$('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  // active section highlight
  var navLinks=$$('.links a'), secs=['about','alti','aigraveyard','experience','recognition','dance','contact'].map(function(id){return document.getElementById(id)});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){navLinks.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id&&!a.classList.contains('cta'))})}})},{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){so.observe(s)});
    var hero=$('#top'); new IntersectionObserver(function(es){if(es[0].isIntersecting)navLinks.forEach(function(a){a.classList.remove('active')})},{rootMargin:'-45% 0px -50% 0px'}).observe(hero);
  }

  // cursor glow
  var glow=$('.glow');
  if(!reduce&&matchMedia('(hover:hover)').matches){addEventListener('pointermove',function(e){glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true})}

  // rotating word
  var words=['healthcare','technology','finance','strategy'], wi=0, rot=$('#rot');
  if(!reduce) setInterval(function(){rot.classList.add('out');setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.classList.remove('out')},350)},2400);

  // reveal + counters
  function count(el){var to=+el.dataset.count,s=null,d=1200;function f(t){if(!s)s=t;var p=Math.min((t-s)/d,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}if(reduce){el.textContent=to}else requestAnimationFrame(f)}
  if('IntersectionObserver' in window){
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('[data-count]',e.target).forEach(count);ro.unobserve(e.target)}})},{threshold:.12});
    $$('.rv').forEach(function(el){ro.observe(el)});
  } else { $$('.rv').forEach(function(el){el.classList.add('in')}); $$('[data-count]').forEach(count) }

  // pipeline tap
  $$('.step').forEach(function(s){s.addEventListener('click',function(){var on=s.classList.contains('on');$$('.step').forEach(function(x){x.classList.remove('on')});if(!on)s.classList.add('on')})});

  // timeline
  var ms=[
    ['The idea','January 2024: I founded ALTI and began researching how deep learning could detect neurological diseases like Alzheimer\'s and brain tumors from medical imaging.'],
    ['Best AI Venture','May 2024: ALTI won the Best Artificial Intelligence Venture Award from ECC at Dallas Startup Week.'],
    ['Recognized by Texas','October 2024: honored by the Office of Governor Greg Abbott for AI innovation and entrepreneurship, and by a Texas State Senate resolution from Sen. Drew Springer, Jr.'],
    ['Patent filed','April 2025: filed U.S. Provisional Patent Application No. 63/781,992 as first-named inventor for ALTI\'s multimodal diagnostic system.'],
    ['On the TEDx stage','Shared "AI and Alzheimer\'s from a Young Person\'s Eyes" at TEDx, translating the research for a general audience.']
  ];
  var dots=$$('.tl-dot'), card=$('#tlCard'), fill=$('#tlFill'), cur=0, auto;
  function setM(i,user){cur=i;dots.forEach(function(d,j){d.classList.toggle('on',j===i);d.classList.toggle('done',j<=i);d.setAttribute('aria-selected',j===i)});
    fill.style.width='calc('+i+' * (100% + 8px) / '+dots.length+' + 16px)';
    card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');$('h3',card).textContent=ms[i][0];$('p',card).textContent=ms[i][1];
    if(user){clearInterval(auto)}}
  dots.forEach(function(d,i){d.addEventListener('click',function(){setM(i,true)})});
  setM(0);
  if(!reduce) auto=setInterval(function(){setM((cur+1)%ms.length)},4500);

  // tabs (generic)
  function tabs(list){var ts=$$('[role=tab]',list);ts.forEach(function(t){t.addEventListener('click',function(){ts.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('show');void p.offsetWidth;p.classList.add('show')}})})})}
  tabs($('.tablist')); tabs($('.dtabs'));

  // video lazy-load
  $('#playBtn').addEventListener('click',function(){$('#video').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/x8gfLDQUKvo?autoplay=1&rel=0" title="TEDx talk: AI and Alzheimer\'s from a Young Person\'s Eyes" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'});

  // accordions
  $$('.job').forEach(function(j){var b=$('.job-btn',j);b.addEventListener('click',function(){var o=j.classList.toggle('open');b.setAttribute('aria-expanded',o)})});

  // skill filter
  var fs=$$('.chip-f'), chips=$$('.chip');
  fs.forEach(function(f){f.addEventListener('click',function(){fs.forEach(function(x){x.setAttribute('aria-pressed',x===f)});var g=f.dataset.f;chips.forEach(function(c){c.classList.toggle('dim',g!=='all'&&c.dataset.g!==g)})})});

  // lightbox
  var lb=$('#lb'), lbImg=$('img',lb), set=[], li=0, lastFocus;
  function show(i){li=(i+set.length)%set.length;lbImg.src=set[li].dataset.full||set[li].src.replace('w_700,h_930','w_1400,h_1860');lbImg.alt=set[li].alt}
  $$('.gallery,.awards-g').forEach(function(g){$$('.ph,.aw',g).forEach(function(p,i){p.addEventListener('click',function(){set=$$('img',g);lastFocus=p;show(i);lb.classList.add('open');$('.x',lb).focus()})})});
  function close(){lb.classList.remove('open');if(lastFocus)lastFocus.focus()}
  $('.x',lb).addEventListener('click',close);
  $('.prev',lb).addEventListener('click',function(){show(li-1)});
  $('.next',lb).addEventListener('click',function(){show(li+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  lb.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});

  // mudra flip (tap)
  $$('.mudra').forEach(function(m){m.addEventListener('click',function(){m.setAttribute('aria-pressed',m.getAttribute('aria-pressed')!=='true')})});
  // spotlight on exploring cards
  $$('.ex').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});

  // hero neural network
  (function(){
    var c=$('#net'); if(!c) return; var x=c.getContext('2d'), W, H, dpr=Math.min(devicePixelRatio||1,2), nodes=[], mouse={x:-999,y:-999};
    function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      if(!nodes.length){for(var i=0;i<46;i++)nodes.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+1.2})}}
    var ro=new ResizeObserver(size); ro.observe(c); size();
    c.parentNode.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
    c.parentNode.addEventListener('pointerleave',function(){mouse.x=mouse.y=-999});
    function frame(){x.clearRect(0,0,W,H);
      for(var i=0;i<nodes.length;i++){var n=nodes[i];
        if(!reduce){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
          var dx=mouse.x-n.x,dy=mouse.y-n.y,d=Math.hypot(dx,dy);if(d<120){n.x-=dx/d*.6;n.y-=dy/d*.6}}
        for(var j=i+1;j<nodes.length;j++){var m=nodes[j],dd=Math.hypot(n.x-m.x,n.y-m.y);if(dd<95){x.strokeStyle='rgba(233,174,74,'+(0.38*(1-dd/95))+')';x.lineWidth=1;x.beginPath();x.moveTo(n.x,n.y);x.lineTo(m.x,m.y);x.stroke()}}
        var md=Math.hypot(mouse.x-n.x,mouse.y-n.y);
        x.fillStyle=md<120?'#F6CF85':'rgba(244,235,221,.75)';x.beginPath();x.arc(n.x,n.y,n.r,0,7);x.fill()}
      if(!reduce)requestAnimationFrame(frame)}
    frame();
  })();

  // cursor: ring + dot + neural trail
  (function(){
    if(!matchMedia('(hover:hover)').matches||reduce) return;
    var ring=$('.cur-ring'), dot=$('.cur-dot'), tc=$('#trail'), tx=tc.getContext('2d'), dpr=Math.min(devicePixelRatio||1,2);
    function sz(){tc.width=innerWidth*dpr;tc.height=innerHeight*dpr;tx.setTransform(dpr,0,0,dpr,0,0)} sz(); addEventListener('resize',sz);
    var mx=-100,my=-100,rx=-100,ry=-100,pts=[];
    addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)'},{passive:true});
    document.addEventListener('pointerleave',function(){mx=my=-100});
    document.addEventListener('pointerover',function(e){var t=e.target.closest('a,button,.ph');ring.classList.toggle('big',!!t);
      var light=e.target.closest('.exp');ring.classList.toggle('light',!!light);dot.classList.toggle('light',!!light);var red=e.target.closest('.dance');ring.classList.toggle('onred',!!red);dot.classList.toggle('onred',!!red);var dk=e.target.closest('.contact,.about');ring.classList.toggle('ondark',!!dk);dot.classList.toggle('ondark',!!dk)});
    function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';
      pts.unshift({x:rx,y:ry});if(pts.length>14)pts.pop();
      tx.clearRect(0,0,innerWidth,innerHeight);
      var light=ring.classList.contains('light'), col=light?'90,36,50':(ring.classList.contains('onred')||ring.classList.contains('ondark'))?'255,246,236':'168,69,86';
      for(var i=2;i<pts.length;i+=3){var p=pts[i],q=pts[i-2],a=(1-i/pts.length)*.5;
        tx.strokeStyle='rgba('+col+','+a*.6+')';tx.lineWidth=1;tx.beginPath();tx.moveTo(q.x,q.y);tx.lineTo(p.x,p.y);tx.stroke();
        tx.fillStyle='rgba('+col+','+a+')';tx.beginPath();tx.arc(p.x,p.y,2.2*(1-i/pts.length)+.6,0,7);tx.fill()}
      requestAnimationFrame(loop)}
    loop();
  })();

  // mandala: geometric line rosette, draws in, turns with scroll
  (function(){
    var m=$('#mandala'), sec=$('#dance'); if(!m) return; var out='';
    [80,150,230,300,380,430].forEach(function(r){out+='<circle class="ln" r="'+r+'" style="--len:'+Math.ceil(2*Math.PI*r)+'"/>'});
    for(var i=0;i<12;i++){var a=i*30;out+='<ellipse class="ln" rx="38" ry="110" cy="-190" transform="rotate('+a+')" style="--len:520"/>'}
    for(var i=0;i<24;i++){var a=i*15;out+='<path class="ln" d="M0,-300 Q22,-340 0,-380 Q-22,-340 0,-300" transform="rotate('+a+')" style="--len:180"/>'}
    for(var i=0;i<36;i++){var a=i*10;out+='<circle class="ln" r="5" cy="-405" transform="rotate('+a+')" style="--len:32"/>'}
    for(var i=0;i<8;i++){var a=i*45;out+='<line class="ln" y1="-80" y2="-230" transform="rotate('+a+')" style="--len:150"/>'}
    m.innerHTML=out;
    if('IntersectionObserver' in window){var mo=new IntersectionObserver(function(es){if(es[0].isIntersecting){sec.classList.add('drawn');mo.disconnect()}},{threshold:.15});mo.observe(sec)} else sec.classList.add('drawn');
    if(!reduce) addEventListener('scroll',function(){var r=sec.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){m.style.transform='rotate('+((innerHeight-r.top)*0.04)+'deg)'}},{passive:true});
  })();

  // koi pond in the contact section
  (function(){
    var sec=$('#contact'), c=$('#koi'); if(!sec||!c) return;
    var x=c.getContext('2d'), W=0, H=0, dpr=Math.min(devicePixelRatio||1,2), fish=[], ripples=[], mouse=null, running=false;
    var pal=[
      {b:'#F8F2EE',s:['#A84556','#A84556','#5A2432'],e:'#2A1218'},
      {b:'#EDB6C0',s:['#A84556','#F8F2EE'],e:'#2A1218'},
      {b:'#A84556',s:['#F8F2EE','#EDB6C0'],e:'#2A1218'}
    ];
    function ang(a,b){var d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d}
    function Koi(i){
      var p=pal[i%pal.length]; this.p=p; this.n=14; this.len=W<600?58+Math.random()*24:72+Math.random()*38; this.seg=this.len/this.n;
      this.x=60+Math.random()*(W-120); this.y=60+Math.random()*(H-120); this.a=Math.random()*6.28;
      this.v=0.55+Math.random()*0.45; this.turn=0; this.t=Math.random()*100; this.flee=0; this.pts=[];
      for(var k=0;k<this.n;k++)this.pts.push({x:this.x-Math.cos(this.a)*k*this.seg,y:this.y-Math.sin(this.a)*k*this.seg});
      this.spots=[]; for(var s=0;s<3;s++)this.spots.push({t:0.1+s*0.2+Math.random()*0.12,o:(Math.random()-.5)*0.9,r:0.45+Math.random()*0.45,c:p.s[s%p.s.length]});
    }
    Koi.prototype.step=function(){
      this.t+=0.06; this.turn+=(Math.random()-.5)*0.03; this.turn*=0.95; var da=this.turn, m=70;
      if(this.x<m||this.x>W-m||this.y<m||this.y>H-m) da+=ang(Math.atan2(H/2-this.y,W/2-this.x),this.a)*0.06;
      if(mouse&&this.flee<=0){var d=Math.hypot(mouse.x-this.x,mouse.y-this.y); if(d>40) da+=ang(Math.atan2(mouse.y-this.y,mouse.x-this.x),this.a)*(d<420?0.05:0.03)}
      for(var r=0;r<ripples.length;r++){var R=ripples[r],dd=Math.hypot(R.x-this.x,R.y-this.y); if(R.life>0.55&&dd<R.r+90){da+=ang(Math.atan2(this.y-R.y,this.x-R.x),this.a)*0.16;this.flee=45}}
      if(this.flee>0)this.flee--;
      this.a+=Math.max(-0.07,Math.min(0.07,da));
      var sp=this.v*(this.flee>0?2.8:1); this.x+=Math.cos(this.a)*sp; this.y+=Math.sin(this.a)*sp;
      var wig=Math.sin(this.t*(this.flee>0?2.2:1.2))*1.6, h=this.pts[0];
      h.x=this.x-Math.sin(this.a)*wig; h.y=this.y+Math.cos(this.a)*wig;
      for(var k=1;k<this.n;k++){var a=this.pts[k-1],b=this.pts[k],dx=a.x-b.x,dy=a.y-b.y,L=Math.hypot(dx,dy)||1;b.x=a.x-dx/L*this.seg;b.y=a.y-dy/L*this.seg}
    };
    function width(t,len){var w=len*0.15;return t<0.22?w*(0.55+0.45*t/0.22):w*Math.max(0.08,Math.pow(1-(t-0.22)/0.78,1.1))}
    Koi.prototype.outline=function(){
      var P=this.pts,n=this.n,L=[],Rr=[];
      for(var i=0;i<n;i++){var a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=width(i/(n-1),this.len);
        L.push({x:P[i].x+nx*w,y:P[i].y+ny*w});Rr.push({x:P[i].x-nx*w,y:P[i].y-ny*w})}
      var hx=P[0].x-P[1].x,hy=P[0].y-P[1].y,hd=Math.hypot(hx,hy)||1;
      x.beginPath(); x.moveTo(L[0].x,L[0].y);
      for(var i=1;i<n;i++)x.lineTo(L[i].x,L[i].y);
      for(var i=n-1;i>=0;i--)x.lineTo(Rr[i].x,Rr[i].y);
      x.quadraticCurveTo(P[0].x+hx/hd*this.seg*1.6,P[0].y+hy/hd*this.seg*1.6,L[0].x,L[0].y); x.closePath();
    };
    Koi.prototype.draw=function(){
      var P=this.pts,n=this.n,p=this.p,sw=Math.sin(this.t*1.4);
      x.save(); x.translate(7,11); x.fillStyle='rgba(0,0,0,.28)'; this.outline(); x.fill(); x.restore();
      var dx=P[2].x-P[4].x,dy=P[2].y-P[4].y,dir=Math.atan2(dy,dx),w=width(0.2,this.len);
      x.fillStyle=p.b; x.globalAlpha=0.55;
      for(var s=-1;s<=1;s+=2){x.save();x.translate(P[3].x+Math.cos(dir+s*1.57)*w*0.9,P[3].y+Math.sin(dir+s*1.57)*w*0.9);x.rotate(dir+s*(2.3+sw*0.25));x.beginPath();x.ellipse(w*0.7,0,w*1.05,w*0.42,0,0,6.283);x.fill();x.restore()}
      var tl=P[n-1],tb=P[n-3],td=Math.atan2(tl.y-tb.y,tl.x-tb.x),tw=this.len*0.26,tsw=Math.sin(this.t*1.6)*0.35;
      x.beginPath();x.moveTo(tb.x,tb.y);
      x.quadraticCurveTo(tl.x+Math.cos(td+0.9+tsw)*tw*0.6,tl.y+Math.sin(td+0.9+tsw)*tw*0.6,tl.x+Math.cos(td+0.45+tsw)*tw,tl.y+Math.sin(td+0.45+tsw)*tw);
      x.quadraticCurveTo(tl.x+Math.cos(td+tsw)*tw*0.55,tl.y+Math.sin(td+tsw)*tw*0.55,tl.x+Math.cos(td-0.45+tsw)*tw,tl.y+Math.sin(td-0.45+tsw)*tw);
      x.quadraticCurveTo(tl.x+Math.cos(td-0.9+tsw)*tw*0.6,tl.y+Math.sin(td-0.9+tsw)*tw*0.6,tb.x,tb.y); x.fill();
      x.globalAlpha=0.95; this.outline(); x.fillStyle=p.b; x.fill(); x.strokeStyle='rgba(248,242,238,.38)'; x.lineWidth=0.7; x.stroke();
      x.save(); this.outline(); x.clip();
      for(var k=0;k<this.spots.length;k++){var S=this.spots[k],i=Math.round(S.t*(n-1)),a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],ddx=a.x-b.x,ddy=a.y-b.y,dd=Math.hypot(ddx,ddy)||1,ww=width(S.t,this.len);
        x.fillStyle=S.c;x.beginPath();x.ellipse(P[i].x+(-ddy/dd)*ww*S.o,P[i].y+(ddx/dd)*ww*S.o,ww*S.r*1.5,ww*S.r,Math.atan2(ddy,ddx),0,6.283);x.fill()}
      x.restore();
      x.globalAlpha=1; x.fillStyle=p.e; var ew=width(0.06,this.len)*0.62;
      for(var s=-1;s<=1;s+=2){x.beginPath();x.arc(P[1].x+Math.cos(dir+s*1.57)*ew,P[1].y+Math.sin(dir+s*1.57)*ew,1.6,0,6.283);x.fill()}
    };
    function size(){W=sec.clientWidth;H=sec.clientHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
      if(!fish.length){var count=3;for(var i=0;i<count;i++)fish.push(new Koi(i))}}
    function frame(){
      x.clearRect(0,0,W,H);
      for(var r=ripples.length-1;r>=0;r--){var R=ripples[r];R.r+=1.7;R.life-=0.011;if(R.life<=0){ripples.splice(r,1);continue}
        x.strokeStyle='rgba(237,182,192,'+(R.life*0.55)+')';x.lineWidth=1.4;x.beginPath();x.arc(R.x,R.y,R.r,0,6.283);x.stroke();
        if(R.r>18){x.strokeStyle='rgba(237,182,192,'+(R.life*0.28)+')';x.beginPath();x.arc(R.x,R.y,R.r*0.6,0,6.283);x.stroke()}}
      for(var i=0;i<fish.length;i++){fish[i].step();fish[i].draw()}
      if(running)requestAnimationFrame(frame);
    }
    new ResizeObserver(size).observe(sec); size();
    sec.addEventListener('pointermove',function(e){var b=sec.getBoundingClientRect();mouse={x:e.clientX-b.left,y:e.clientY-b.top}});
    sec.addEventListener('pointerleave',function(){mouse=null});
    sec.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,input,textarea,label'))return;var b=sec.getBoundingClientRect();ripples.push({x:e.clientX-b.left,y:e.clientY-b.top,r:2,life:1})});
    if(reduce){for(var s=0;s<40;s++)fish.forEach(function(f){f.step()});frame();return}
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!running){running=true;requestAnimationFrame(frame)}else if(!v)running=false},{threshold:0}).observe(sec)}
    else{running=true;requestAnimationFrame(frame)}
  })();

  // about pond: koi carry quick facts, tap water to feed
  (function(){
    var box=$('#about'), c=$('#pondc'), card=$('#pondCard'); if(!box||!c) return;
    var x=c.getContext('2d'), W=0, H=0, dpr=Math.min(devicePixelRatio||1,2), fish=[], food=[], rings=[], blobs=[], pads=[], floats=[], mouse=null, running=false, chosen=-1, lastRing=0, T=0;
    window.__pond={add:function(px,py){if(floats.length>18)floats.shift();var k=[['#E39AA8','#F6D3D9'],['#EDB6C0','#FBEFF1'],['#D98597','#F2C2CC']][Math.floor(Math.random()*3)];floats.push({x:px,y:py,s:6+Math.random()*5,a:Math.random()*6.28,va:(Math.random()-.5)*0.004,vx:(Math.random()-.5)*0.12,vy:0.04+Math.random()*0.08,ph:0,born:T,c:k[0],c2:k[1]});rings.push({x:px,y:py,r:2,life:0.7})}};
    var chips=$$('.pond-facts button');
    var facts=[
      {k:'Studying',v:'MIS at McCombs, UT Austin · Class of 2030',b:'#F8F2EE',s:['#A84556','#A84556','#5A2432'],e:'#2A1218'},
      {k:'Looking for',v:'Internships in consulting, healthcare tech & finance',b:'#EDB6C0',s:['#A84556','#F8F2EE'],e:'#2A1218'},
      {k:'Based in',v:'Austin & Frisco, Texas',b:'#E9AE4A',s:['#F8F2EE','#A84556'],e:'#2A1218'},
      {k:'Off the clock',v:'Classical dancer: Sattriya & Bharatnatyam',b:'#A84556',s:['#F8F2EE','#EDB6C0'],e:'#2A1218'},
      {k:null,b:'#F8F2EE',s:['#2A1218','#A84556','#2A1218'],e:'#2A1218'}
    ];
    function ang(a,b){var d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d}
    function width(t,len){var w=len*0.15;return t<0.22?w*(0.55+0.45*t/0.22):w*Math.max(0.08,Math.pow(1-(t-0.22)/0.78,1.1))}
    function Koi(i){
      var f=facts[i]; this.f=f; this.i=i; this.n=13; this.len=W<600?48+Math.random()*12:66+Math.random()*18; this.seg=this.len/this.n;
      this.x=40+Math.random()*(W-80); this.y=40+Math.random()*(H-80); this.a=Math.random()*6.28; this.v=0.5+Math.random()*0.3;
      this.turn=0; this.t=Math.random()*100; this.z=0.4+Math.random()*0.5; this.zt=this.z; this.goal=null; this.pts=[];
      for(var k=0;k<this.n;k++)this.pts.push({x:this.x-Math.cos(this.a)*k*this.seg,y:this.y-Math.sin(this.a)*k*this.seg});
      this.spots=[]; for(var s=0;s<3;s++)this.spots.push({t:0.1+s*0.2+Math.random()*0.12,o:(Math.random()-.5)*0.9,r:0.45+Math.random()*0.45,c:f.s[s%f.s.length]});
    }
    Koi.prototype.step=function(){
      this.t+=0.06; this.turn+=(Math.random()-.5)*0.03; this.turn*=0.94; var da=this.turn, m=36, tx=null, ty=null, sp=this.v;
      if(this.i===chosen){var o=this.t*0.25,cx=W>900?W*0.76:W*0.5,cy=W>900?H*0.36:H*0.62;tx=cx+Math.cos(o)*Math.min(140,W*0.12);ty=cy+Math.sin(o)*70;this.zt=0;sp=0.8}
      else if(this.goal&&food.indexOf(this.goal)>=0){tx=this.goal.x;ty=this.goal.y;this.zt=0.08;sp=1.5;
        if(Math.hypot(tx-this.x,ty-this.y)<10){food.splice(food.indexOf(this.goal),1);rings.push({x:tx,y:ty,r:2,life:0.8});this.goal=null}}
      else{this.goal=null; if(Math.random()<0.004)this.zt=0.3+Math.random()*0.65;
        if(mouse){var dm=Math.hypot(mouse.x-this.x,mouse.y-this.y); if(dm<220&&dm>30){tx=mouse.x;ty=mouse.y;this.zt=Math.min(this.zt,0.3)}}}
      if(tx!==null) da+=ang(Math.atan2(ty-this.y,tx-this.x),this.a)*0.06;
      if(this.x<m||this.x>W-m||this.y<m||this.y>H-m) da+=ang(Math.atan2(H/2-this.y,W/2-this.x),this.a)*0.07;
      this.a+=Math.max(-0.07,Math.min(0.07,da)); this.z+=(this.zt-this.z)*0.03;
      this.x+=Math.cos(this.a)*sp; this.y+=Math.sin(this.a)*sp;
      var wig=Math.sin(this.t*(sp>1.2?2.2:1.2))*1.3, h=this.pts[0];
      h.x=this.x-Math.sin(this.a)*wig; h.y=this.y+Math.cos(this.a)*wig;
      for(var k=1;k<this.n;k++){var a=this.pts[k-1],b=this.pts[k],dx=a.x-b.x,dy=a.y-b.y,L=Math.hypot(dx,dy)||1;b.x=a.x-dx/L*this.seg;b.y=a.y-dy/L*this.seg}
    };
    Koi.prototype.outline=function(sc){
      var P=this.pts,n=this.n,L=[],R=[];
      for(var i=0;i<n;i++){var a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=width(i/(n-1),this.len)*sc;
        L.push({x:P[i].x+nx*w,y:P[i].y+ny*w});R.push({x:P[i].x-nx*w,y:P[i].y-ny*w})}
      var hx=P[0].x-P[1].x,hy=P[0].y-P[1].y,hd=Math.hypot(hx,hy)||1;
      x.beginPath();x.moveTo(L[0].x,L[0].y);for(var i=1;i<n;i++)x.lineTo(L[i].x,L[i].y);for(var i=n-1;i>=0;i--)x.lineTo(R[i].x,R[i].y);
      x.quadraticCurveTo(P[0].x+hx/hd*this.seg*1.6,P[0].y+hy/hd*this.seg*1.6,L[0].x,L[0].y);x.closePath();
    };
    Koi.prototype.draw=function(){
      var P=this.pts,n=this.n,f=this.f,z=this.z,sc=1.12-z*0.22,sw=Math.sin(this.t*1.4),off=5+(1-z)*12;
      x.save();x.translate(off*0.6,off);x.fillStyle='rgba(20,5,10,'+(0.32-z*0.12)+')';this.outline(sc);x.fill();x.restore();
      var dx=P[2].x-P[4].x,dy=P[2].y-P[4].y,dir=Math.atan2(dy,dx),w=width(0.2,this.len)*sc;
      x.fillStyle=f.b;x.globalAlpha=0.55*(1-z*0.4);
      for(var s=-1;s<=1;s+=2){x.save();x.translate(P[3].x+Math.cos(dir+s*1.57)*w*0.9,P[3].y+Math.sin(dir+s*1.57)*w*0.9);x.rotate(dir+s*(2.3+sw*0.25));x.beginPath();x.ellipse(w*0.7,0,w*1.05,w*0.42,0,0,6.283);x.fill();x.restore()}
      var tl=P[n-1],tb=P[n-3],td=Math.atan2(tl.y-tb.y,tl.x-tb.x),tw=this.len*0.26*sc,tsw=Math.sin(this.t*1.6)*0.35;
      x.beginPath();x.moveTo(tb.x,tb.y);
      x.quadraticCurveTo(tl.x+Math.cos(td+0.9+tsw)*tw*0.6,tl.y+Math.sin(td+0.9+tsw)*tw*0.6,tl.x+Math.cos(td+0.45+tsw)*tw,tl.y+Math.sin(td+0.45+tsw)*tw);
      x.quadraticCurveTo(tl.x+Math.cos(td+tsw)*tw*0.55,tl.y+Math.sin(td+tsw)*tw*0.55,tl.x+Math.cos(td-0.45+tsw)*tw,tl.y+Math.sin(td-0.45+tsw)*tw);
      x.quadraticCurveTo(tl.x+Math.cos(td-0.9+tsw)*tw*0.6,tl.y+Math.sin(td-0.9+tsw)*tw*0.6,tb.x,tb.y);x.fill();
      x.globalAlpha=1;this.outline(sc);x.fillStyle=f.b;x.fill();
      x.save();this.outline(sc);x.clip();
      for(var k=0;k<this.spots.length;k++){var S=this.spots[k],i=Math.round(S.t*(n-1)),a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],ddx=a.x-b.x,ddy=a.y-b.y,dd=Math.hypot(ddx,ddy)||1,ww=width(S.t,this.len)*sc;
        x.fillStyle=S.c;x.beginPath();x.ellipse(P[i].x+(-ddy/dd)*ww*S.o,P[i].y+(ddx/dd)*ww*S.o,ww*S.r*1.5,ww*S.r,Math.atan2(ddy,ddx),0,6.283);x.fill()}
      var hl=x.createLinearGradient(P[0].x,P[0].y,P[n-1].x,P[n-1].y);hl.addColorStop(0,'rgba(255,255,255,.18)');hl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hl;x.fillRect(0,0,W,H);
      if(z>0.05){x.fillStyle='rgba(62,24,34,'+(z*0.5)+')';x.fillRect(0,0,W,H)}
      x.restore();
      if(this.i===chosen){x.strokeStyle='rgba(248,242,238,.8)';x.lineWidth=1.2;this.outline(sc);x.stroke()}
      x.fillStyle=f.e;var ew=width(0.06,this.len)*sc*0.62;
      for(var s=-1;s<=1;s+=2){x.beginPath();x.arc(P[1].x+Math.cos(dir+s*1.57)*ew,P[1].y+Math.sin(dir+s*1.57)*ew,1.4,0,6.283);x.fill()}
    };
    function hit(px,py){var best=-1,bd=1e9;fish.forEach(function(f,fi){for(var k=0;k<f.n;k+=2){var d=Math.hypot(px-f.pts[k].x,py-f.pts[k].y);if(d<width(k/(f.n-1),f.len)+12&&d<bd){bd=d;best=fi}}});return best}
    function choose(i){
      chosen=(i===chosen||!fish[i]||!fish[i].f.k)?-1:i;
      chips.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===chosen)});
      if(chosen<0){card.hidden=true;return}
      var f=fish[chosen].f;card.hidden=false;card.querySelector('small').innerHTML='';
      var dot=document.createElement('i');dot.style.background=f.b;var lab=card.querySelector('small');lab.appendChild(dot);lab.appendChild(document.createTextNode(f.k));
      card.querySelector('strong').textContent=f.v;card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
      rings.push({x:fish[chosen].x,y:fish[chosen].y,r:2,life:1});
    }
    function feed(px,py){
      for(var k=0;k<4;k++)food.push({x:px+(Math.random()-.5)*36,y:py+(Math.random()-.5)*36,born:T,s:Math.random()*6});
      rings.push({x:px,y:py,r:2,life:1});
      fish.forEach(function(f,fi){if(fi===chosen)return;var best=null,bd=1e9;food.forEach(function(p){var d=Math.hypot(p.x-f.x,p.y-f.y);if(d<bd){bd=d;best=p}});if(best&&bd<Math.max(W,H))f.goal=best});
    }
    function size(){var r=box.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      if(!fish.length){for(var i=0;i<facts.length;i++)fish.push(new Koi(i));
        for(var b=0;b<10;b++)blobs.push({x:Math.random()*W,y:Math.random()*H,r:60+Math.random()*90,vx:(Math.random()-.5)*0.25,vy:(Math.random()-.5)*0.25});
        pads=[{x:W*0.93,y:H*0.14,r:34,a:0.4},{x:W*0.05,y:H*0.86,r:28,a:2.1},{x:W*0.62,y:H*0.92,r:20,a:4},{x:W*0.45,y:H*0.08,r:16,a:5.2}]}}
    function pad(p){
      x.save();x.translate(p.x+Math.sin(T*0.01+p.a)*3,p.y+Math.cos(T*0.012+p.a)*2);x.rotate(p.a+Math.sin(T*0.004)*0.1);
      x.fillStyle='rgba(20,5,10,.3)';x.beginPath();x.ellipse(5,8,p.r,p.r*0.92,0,0.35,6.0);x.lineTo(5,8);x.fill();
      x.fillStyle='#7C9A78';x.beginPath();x.ellipse(0,0,p.r,p.r*0.92,0,0.35,6.0);x.lineTo(0,0);x.fill();
      x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;for(var v=0;v<5;v++){x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(0.9+v*1.1)*p.r*0.85,Math.sin(0.9+v*1.1)*p.r*0.78);x.stroke()}
      x.restore();
    }
    function frame(){
      T++; x.clearRect(0,0,W,H);
      x.globalCompositeOperation='lighter';
      blobs.forEach(function(b){b.x+=b.vx;b.y+=b.vy;if(b.x<-80||b.x>W+80)b.vx*=-1;if(b.y<-80||b.y>H+80)b.vy*=-1;
        var g=x.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);g.addColorStop(0,'rgba(237,182,192,.10)');g.addColorStop(1,'rgba(237,182,192,0)');x.fillStyle=g;x.beginPath();x.arc(b.x,b.y,b.r,0,6.283);x.fill()});
      x.globalCompositeOperation='source-over';
      var order=fish.slice().sort(function(a,b){return b.z-a.z});
      order.forEach(function(f){f.step()}); order.forEach(function(f){f.draw()});
      for(var i=food.length-1;i>=0;i--){var p=food[i];if(T-p.born>600){food.splice(i,1);continue}
        x.fillStyle='rgba(20,5,10,.3)';x.beginPath();x.arc(p.x+2,p.y+3,3.2,0,6.283);x.fill();
        x.fillStyle='#E9AE4A';x.beginPath();x.arc(p.x,p.y+Math.sin((T+p.s*20)*0.05)*0.8,3,0,6.283);x.fill()}
      pads.forEach(pad);
      for(var q=floats.length-1;q>=0;q--){var fl=floats[q];fl.x+=fl.vx;fl.y+=fl.vy;fl.a+=fl.va;var age=T-fl.born;if(age>2400||fl.y>H+20){floats.splice(q,1);continue}x.globalAlpha=Math.min(1,(2400-age)/300);drawPetal(x,fl);x.globalAlpha=1}
      for(var r=rings.length-1;r>=0;r--){var R=rings[r];R.r+=1.4;R.life-=0.014;if(R.life<=0){rings.splice(r,1);continue}
        x.strokeStyle='rgba(248,242,238,'+(R.life*0.5)+')';x.lineWidth=1.3;x.beginPath();x.arc(R.x,R.y,R.r,0,6.283);x.stroke();
        if(R.r>14){x.strokeStyle='rgba(248,242,238,'+(R.life*0.25)+')';x.beginPath();x.arc(R.x,R.y,R.r*0.6,0,6.283);x.stroke()}}
      if(running)requestAnimationFrame(frame);
    }
    new ResizeObserver(size).observe(box); size();
    box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};
      if(e.pointerType==='mouse'&&T-lastRing>14){lastRing=T;rings.push({x:mouse.x,y:mouse.y,r:1,life:0.35})}});
    box.addEventListener('pointerleave',function(){mouse=null});
    box.addEventListener('pointerdown',function(e){if(e.target.closest('.pond-card,.pond-facts,a,button'))return;var r=box.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,h=hit(px,py);
      if(h>=0&&fish[h].f.k)choose(h);else feed(px,py)});
    card.addEventListener('click',function(){choose(chosen)});
    chips.forEach(function(b){b.addEventListener('click',function(){choose(+b.dataset.k)})});
    if(reduce){for(var s=0;s<60;s++)fish.forEach(function(f){f.step()});frame();return}
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!running){running=true;requestAnimationFrame(frame)}else if(!v)running=false}).observe(box)}
    else{running=true;requestAnimationFrame(frame)}
  })();

  // petal drawing shared by the hero and dance layers
  function drawPetal(x,p){
    var s=p.s; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.scale(0.3+0.7*Math.abs(Math.cos(p.ph||0)),1);
    x.fillStyle='rgba(46,15,23,.12)'; x.beginPath(); x.ellipse(2,4,s*0.62,s,0,0,6.283); x.fill();
    var g=x.createLinearGradient(0,-s,0,s); g.addColorStop(0,p.c2); g.addColorStop(1,p.c);
    x.fillStyle=g; x.beginPath(); x.moveTo(0,s);
    x.bezierCurveTo(s*0.95,s*0.45,s*0.7,-s*0.8,s*0.16,-s); x.quadraticCurveTo(0,-s*0.72,-s*0.16,-s);
    x.bezierCurveTo(-s*0.7,-s*0.8,-s*0.95,s*0.45,0,s); x.fill();
    x.strokeStyle='rgba(255,255,255,.35)'; x.lineWidth=0.7; x.beginPath(); x.moveTo(0,s*0.8); x.lineTo(0,-s*0.5); x.stroke();
    x.restore();
  }
  var PET=[['#E39AA8','#F6D3D9'],['#EDB6C0','#FBEFF1'],['#D98597','#F2C2CC']];

  // hero petals: drift down and land on the about pond
  (function(){
    var c=$('#petals'), about=$('#about'); if(!c||!about||reduce) return;
    var x=c.getContext('2d'), W=0, H=0, dpr=Math.min(devicePixelRatio||1,2), ps=[], lastY=scrollY, N=0;
    function top(){return about.getBoundingClientRect().top+scrollY}
    function mk(docY){var k=PET[Math.floor(Math.random()*PET.length)];return {x:Math.random()*W,dy:docY,s:6+Math.random()*6,a:Math.random()*6.28,va:(Math.random()-.5)*0.02,ph:Math.random()*6,vph:0.02+Math.random()*0.03,vy:0.35+Math.random()*0.35,sw:Math.random()*6,c:k[0],c2:k[1]}}
    function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);N=W<600?7:12;
      if(!ps.length)for(var i=0;i<N;i++)ps.push(mk(Math.random()*Math.min(H,top())*0.9))}
    addEventListener('resize',size); size();
    addEventListener('scroll',function(){var d=scrollY-lastY;lastY=scrollY;if(d>0)ps.forEach(function(p){p.dy+=d*0.4})},{passive:true});
    function frame(){
      var at=top(), sy=scrollY; x.clearRect(0,0,W,H);
      if(sy<at+H){
        for(var i=ps.length-1;i>=0;i--){var p=ps[i]; p.dy+=p.vy; p.sw+=0.02; p.x+=Math.sin(p.sw)*0.45; p.a+=p.va; p.ph+=p.vph;
          if(p.dy>=at+6){ if(window.__pond&&p.dy-sy<H)window.__pond.add(p.x,8+Math.random()*24); ps.splice(i,1); continue }
          p.y=p.dy-sy; if(p.y>-30&&p.y<H+30)drawPetal(x,p)}
        while(ps.length<N&&sy<at-120)ps.push(mk(sy-20-Math.random()*60));
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  // dance petals
  (function(){
    var sec=$('#dance'), c=$('#dpetals'); if(!sec||!c||reduce) return;
    var x=c.getContext('2d'), W=0, H=0, dpr=Math.min(devicePixelRatio||1,2), ps=[], running=false;
    var LP=[['#F8F2EE','#FFFFFF'],['#F6D3D9','#FFF6F8'],['#EDB6C0','#FBEFF1']];
    function mk(y){var k=LP[Math.floor(Math.random()*LP.length)];return {x:Math.random()*W,y:y,s:10+Math.random()*7,a:Math.random()*6.28,va:(Math.random()-.5)*0.015,ph:Math.random()*6,vph:0.008+Math.random()*0.012,vy:0.3+Math.random()*0.3,sw:Math.random()*6,c:k[0],c2:k[1]}}
    function size(){W=sec.clientWidth;H=sec.clientHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
      if(!ps.length){var n=W<600?6:10;for(var i=0;i<n;i++)ps.push(mk(Math.random()*H))}}
    new ResizeObserver(size).observe(sec); size();
    function frame(){x.clearRect(0,0,W,H);
      ps.forEach(function(p,i){p.y+=p.vy;p.sw+=0.018;p.x+=Math.sin(p.sw)*0.5;p.a+=p.va;p.ph+=p.vph;if(p.y>H+20){ps[i]=mk(-20)}else drawPetal(x,p)});
      if(running)requestAnimationFrame(frame)}
    new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!running){running=true;requestAnimationFrame(frame)}else if(!v)running=false}).observe(sec);
  })();

  // ripple on hover: impact numbers and award frames
  $$('.impact div,.aw').forEach(function(el){var t=el.classList.contains('aw')?el.querySelector('.aw-img'):el;
    el.addEventListener('pointerenter',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--rx',(e.clientX-r.left)+'px');t.style.setProperty('--ry',(e.clientY-r.top)+'px');t.classList.remove('rip');void t.offsetWidth;t.classList.add('rip')})});

  // copy email
  $('#copyEmail').addEventListener('click',function(){var em='shivani36n@gmail.com';
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(em).then(function(){toast('Email copied ✓')},function(){location.href='mailto:'+em})}else{location.href='mailto:'+em}});

  // contact form -> mailto
  $('#form').addEventListener('submit',function(e){e.preventDefault();var f=e.target;
    var body=f.msg.value+'\n\n— '+f.name.value+' ('+f.email.value+')';
    location.href='mailto:shivani36n@gmail.com?subject='+encodeURIComponent('Hello from '+f.name.value)+'&body='+encodeURIComponent(body);
    toast('Opening your email app…')});
})();
