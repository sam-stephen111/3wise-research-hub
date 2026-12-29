/* Looping analysis screen. All values are made-up demonstration data. */
(function(){
 var cv=document.getElementById('screen');if(!cv)return;
 var x=cv.getContext('2d'),W=560,H=350,T=12,t=7.5,last=null,raf=0,visible=true;
 var still=matchMedia('(prefers-reduced-motion: reduce)').matches,playing=!still,C={};
 function colours(){var s=getComputedStyle(document.documentElement);['black','surface','accent','ondark','soft'].forEach(function(k){C[k]=s.getPropertyValue('--'+(k==='ondark'?'on-dark':k==='soft'?'on-dark-soft':k)).trim()})}
 function size(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;cv.width=r.width*d;cv.height=r.width*H/W*d;x.setTransform(cv.width/W,0,0,cv.width/W,0,0);draw()}
 function txt(s,a,b,c,f,al){x.fillStyle=c;x.font=f||'500 14px Figtree,system-ui,sans-serif';x.textAlign=al||'left';x.fillText(s,a,b)}
 function box(a,b,w,h){x.fillStyle=C.surface;x.fillRect(a,b,w,h)}
 function temp(i){var p=i/48*Math.PI*2;return 52+7*Math.sin(p*2)+2.5*Math.sin(p*7)}
 function draw(){
  var k=(t%T)/T,head=k*48,i,px,py;
  x.fillStyle=C.black;x.fillRect(0,0,W,H);
  txt('Solar dryer trial',16,27,C.ondark,'600 17px Figtree,system-ui,sans-serif');
  txt('Demonstration data',W-16,27,C.accent,null,'right');
  var stage=k<.33?0:k<.66?1:2;
  ['Cleaning','Analysing','Interpreting'].forEach(function(n,j){var a=16+j*178;txt(n,a,54,j===stage?C.accent:C.soft);x.globalAlpha=.25;x.fillStyle=C.soft;x.fillRect(a,62,166,3);x.globalAlpha=1;x.fillStyle=C.accent;x.fillRect(a,62,166*Math.max(0,Math.min(1,k*3-j)),3)});
  /* streaming temperature trace */
  box(16,76,348,150);txt('Chamber temperature, °C',28,97,C.soft);
  x.strokeStyle=C.soft;x.globalAlpha=.18;x.lineWidth=1;for(i=0;i<3;i++){x.beginPath();x.moveTo(28,120+i*40);x.lineTo(352,120+i*40);x.stroke()}x.globalAlpha=1;
  x.beginPath();for(i=0;i<=40;i++){px=28+i*8.1;py=214-(temp(head+i)-40)*4.3;i?x.lineTo(px,py):x.moveTo(px,py)}
  x.strokeStyle=C.accent;x.lineWidth=2.5;x.stroke();x.fillStyle=C.accent;x.beginPath();x.arc(px,py,4.5,0,7);x.fill();
  /* rows feeding in */
  box(374,76,170,150);txt('Sample',386,97,C.soft);txt('Moisture %',532,97,C.soft,null,'right');
  x.save();x.beginPath();x.rect(374,106,170,116);x.clip();
  var f=k*24,n=Math.floor(f),o=f-n;
  for(i=-1;i<6;i++){var id=((n+i)%24+24)%24,y=124+(i-o)*24;txt('T-'+(101+id),386,y,C.ondark);txt((48+22*Math.cos(id/24*Math.PI*2)).toFixed(1),532,y,C.ondark,null,'right')}
  x.restore();
  /* distribution */
  box(16,236,190,98);txt('Spread of readings',28,256,C.soft);
  x.fillStyle=C.accent;for(i=0;i<11;i++){var h=14+48*Math.exp(-Math.pow((i-5)/3,2))+7*Math.sin(k*Math.PI*4+i);x.globalAlpha=.45+.55*h/70;x.fillRect(28+i*15.6,324-h,11,h)}x.globalAlpha=1;
  /* plain-language reading */
  box(216,236,328,98);txt('In plain words',228,256,C.accent);
  var m=[['Removing gaps and typing errors','before any test is run.'],['Comparing temperature and moisture','across the drying trial.'],['Longer drying left the tomato slices','with less moisture in this example.']][stage];
  var p=(k*3)%1,chars=Math.floor(Math.min(1,p*2.2)*(m[0].length+m[1].length));
  txt(m[0].slice(0,chars),228,288,C.ondark,'400 17px Figtree,system-ui,sans-serif');txt(m[1].slice(0,Math.max(0,chars-m[0].length)),228,314,C.ondark,'400 17px Figtree,system-ui,sans-serif');
 }
 function tick(now){if(last!==null)t+=Math.min(.1,(now-last)/1000);last=now;draw();raf=requestAnimationFrame(tick)}
 function run(){cancelAnimationFrame(raf);last=null;if(playing&&visible)raf=requestAnimationFrame(tick)}
 addEventListener('resize',size);
 document.addEventListener('palette',function(){colours();draw()});
 if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;run()}).observe(cv);
 colours();size();run();
 document.fonts&&document.fonts.ready.then(draw);
})();
