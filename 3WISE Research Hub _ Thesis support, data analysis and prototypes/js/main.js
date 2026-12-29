(function(){
 var d=document,root=d.documentElement;
 var cover=d.querySelector('.cover');
 function end(){root.classList.remove('intro');['keydown','wheel','touchstart'].forEach(function(t){removeEventListener(t,end)})}
 if(cover&&root.classList.contains('intro')){
  cover.addEventListener('click',end);
  ['keydown','wheel','touchstart'].forEach(function(t){addEventListener(t,end,{passive:true})});
  setTimeout(end,1900);
 }
 var btn=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
 function menu(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'Close':'Menu'}
 btn&&btn.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav&&nav.classList.contains('open')){menu(false);btn.focus()}});

 var dock=d.querySelector('.dock'),hero=d.querySelector('.hero'),last=d.querySelector('.closing');
 if(dock&&hero&&last&&'IntersectionObserver' in window){
  var seen={hero:true,last:false};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.target===hero?'hero':'last']=e.isIntersecting});dock.classList.toggle('show',!seen.hero&&!seen.last)});
  io.observe(hero);io.observe(last);
 }

 var list=window.TESTIMONIALS||[],box=d.getElementById('testimonials');
 if(box&&list.length){
  list.forEach(function(t){var q=d.createElement('blockquote'),p=d.createElement('p'),c=d.createElement('cite');p.textContent=t.quote;c.textContent=t.name+', '+t.detail;q.append(p,c);box.querySelector('.wrap').append(q)});
  box.hidden=false;
 }

 var T=window.TRACKING||{},loaded=false;
 var reset=d.getElementById('cookie-reset');
 reset&&reset.addEventListener('click',function(){try{localStorage.removeItem('consent')}catch(e){}if(T.gaId||T.metaPixelId)location.reload();else reset.textContent='No optional cookies are in use'});
 function store(v){try{if(v===undefined)return localStorage.getItem('consent');localStorage.setItem('consent',v)}catch(e){return null}}
 function script(src){var s=d.createElement('script');s.async=true;s.src=src;d.head.appendChild(s)}
 function load(){
  if(loaded)return;loaded=true;
  if(T.gaId){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',T.gaId);script('https://www.googletagmanager.com/gtag/js?id='+T.gaId)}
  if(T.metaPixelId){var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};f.queue=[];f.loaded=true;f.version='2.0';window._fbq=f;script('https://connect.facebook.net/en_US/fbevents.js');fbq('init',T.metaPixelId);fbq('track','PageView')}
 }
 if(T.gaId||T.metaPixelId){
  if(store()==='yes')load();
  else if(store()!=='no'){
   var c=d.createElement('div');c.className='consent';c.setAttribute('role','region');c.setAttribute('aria-label','Cookie choice');
   c.innerHTML='<p>We would like to use analytics and advertising cookies to see which pages lead to enquiries. They load only if you agree.</p><button class="btn btn-ink" data-v="yes">Accept</button><button class="btn" data-v="no">Decline</button>';
   c.addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(!v)return;store(v);c.remove();if(v==='yes')load()});
   d.body.appendChild(c);
  }
 }
 d.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');if(!a||!loaded)return;
  var where=a.getAttribute('data-track')||'other';
  window.gtag&&gtag('event','whatsapp_click',{placement:where});
  window.fbq&&fbq('track','Contact',{placement:where});
 });
})();
/* laptop follows the pointer on desktop */
(function(){var s=document.querySelector('.stage'),l=document.querySelector('.laptop');
if(!s||!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();l.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*18+'deg');l.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*12+'deg')});
s.addEventListener('pointerleave',function(){l.style.removeProperty('--ry');l.style.removeProperty('--rx')});
})();
/* service cards: equal height, stick, and settle back as the next one covers them */
(function(){
 var c=[].slice.call(document.querySelectorAll('.stack .card'));if(!c.length)return;
 var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,h=0,base=92,waiting=false;
 function fit(){
  c.forEach(function(x){x.style.height='';x.style.transform='';x.style.filter=''});
  h=Math.max.apply(null,c.map(function(x){return x.offsetHeight}));
  var bottom=innerWidth<1088?80:16;
  /* a card taller than the screen sticks later, so all of its text is seen first */
  base=Math.min(92,innerHeight-h-bottom-(c.length-1)*14);
  c.forEach(function(x,i){x.style.height=h+'px';x.style.top=(base+i*14)+'px'});
  draw();
 }
 function draw(){
  waiting=false;if(calm)return;
  var tops=c.map(function(x){return x.getBoundingClientRect().top});
  c.forEach(function(x,i){
   var depth=0;
   for(var j=i+1;j<c.length;j++)depth+=Math.max(0,Math.min(1,(base+i*14+h-tops[j])/(h-14*(j-i))));
   x.style.transform=depth?'scale('+(1-depth*.035)+')':'';
   x.style.filter=depth?'brightness('+(1-depth*.12)+')':'';
  });
 }
 addEventListener('scroll',function(){if(!waiting){waiting=true;requestAnimationFrame(draw)}},{passive:true});
 var w=innerWidth,t;
 /* ignore the small height changes a phone makes when its address bar hides */
 var ih=innerHeight;
 addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){if(innerWidth!==w||Math.abs(innerHeight-ih)>120){w=innerWidth;ih=innerHeight;fit()}},150)});
 fit();document.fonts&&document.fonts.ready.then(fit);
})();
