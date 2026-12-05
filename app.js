(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // toast
  var toastT; function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2200)}

  // nav: scrolled state, progress, back-to-top, parallax
  var nav=$('#nav'), prog=$('.progress'), top=$('#toTop'), arch=$('#arch');
  function onScroll(){
    var y=window.scrollY, h=document.documentElement.scrollHeight-innerHeight;
    nav.classList.toggle('scrolled',y>20);
    prog.style.transform='scaleX('+(h>0?y/h:0)+')';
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
  var navLinks=$$('.links a'), secs=['about','alti','experience','recognition','dance','contact'].map(function(id){return document.getElementById(id)});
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
      var light=e.target.closest('.exp');ring.classList.toggle('light',!!light);dot.classList.toggle('light',!!light);var red=e.target.closest('.dance');ring.classList.toggle('onred',!!red);dot.classList.toggle('onred',!!red)});
    function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';
      pts.unshift({x:rx,y:ry});if(pts.length>14)pts.pop();
      tx.clearRect(0,0,innerWidth,innerHeight);
      var light=ring.classList.contains('light'), col=light?'180,68,31':ring.classList.contains('onred')?'255,246,236':'233,174,74';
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

  // copy email
  $('#copyEmail').addEventListener('click',function(){var em='shivani36n@gmail.com';
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(em).then(function(){toast('Email copied ✓')},function(){location.href='mailto:'+em})}else{location.href='mailto:'+em}});

  // contact form -> mailto
  $('#form').addEventListener('submit',function(e){e.preventDefault();var f=e.target;
    var body=f.msg.value+'\n\n— '+f.name.value+' ('+f.email.value+')';
    location.href='mailto:shivani36n@gmail.com?subject='+encodeURIComponent('Hello from '+f.name.value)+'&body='+encodeURIComponent(body);
    toast('Opening your email app…')});
})();
