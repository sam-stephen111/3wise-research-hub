(function(){
 var f=document.getElementById('quote');if(!f)return;
 var err=document.getElementById('err'),done=document.getElementById('done'),link=document.getElementById('open');
 function el(n){return f.elements[n]}
 function type(){return f.querySelector('[name=type]:checked').value}
 function sync(){var org=type()==='Organisation';f.querySelectorAll('[data-student]').forEach(function(l){l.hidden=org});document.getElementById('inst-label').textContent=org?'Organisation name':'Institution'}
 if(location.hash==='#organisation')f.querySelector('[value=Organisation]').checked=true;
 sync();
 f.addEventListener('change',sync);
 f.addEventListener('input',function(){done.hidden=true});
 function send(){done.hidden=true;
  var org=type()==='Organisation',need=['name','phone','institution'].concat(org?[]:['level','department'],['service','problem','consent']),bad=[];
  Array.prototype.forEach.call(f.elements,function(x){x.removeAttribute('aria-invalid')});
  need.forEach(function(n){var x=el(n),ok=x.type==='checkbox'?x.checked:x.value.trim()!=='';if(n==='phone'&&ok)ok=/^\+?[\d\s()-]+$/.test(x.value)&&x.value.replace(/\D/g,'').length>=10&&x.value.replace(/\D/g,'').length<=15;if(!ok){x.setAttribute('aria-invalid','true');bad.push(x)}});
  if(bad.length){
   var names={name:'your name',phone:'a valid WhatsApp number',institution:org?'your organisation name':'your institution',level:'your level',department:'your department',service:'a service',problem:'the problem',consent:'your consent'};
   err.textContent='Please add '+bad.map(function(x){return names[x.name]}).join(', ')+'.';err.hidden=false;bad[0].focus();return;
  }
  err.hidden=true;
  function v(n){return el(n).value.trim()}
  var lines=['Hello 3WISE Research Hub, I would like a quote.','','Name: '+v('name'),'WhatsApp: '+v('phone'),'I am: '+type(),(org?'Organisation: ':'Institution: ')+v('institution')];
  if(!org)lines.push('Level: '+v('level'),'Department: '+v('department'));
  lines.push('Service: '+v('service'),'Deadline: '+(v('deadline')||'Not stated'),'','Problem: '+v('problem'));
  var text=lines.join('\n');msg.textContent=text;copy.textContent='Copy message';
  link.href='https://wa.me/2349069340228?text='+encodeURIComponent(text);
  done.hidden=false;link.focus();
  link.click(); // opens WhatsApp straight away; the link stays as a backup
  done.scrollIntoView({block:'center'});
 }
 document.getElementById('make').addEventListener('click',send);
 f.addEventListener('submit',function(e){e.preventDefault();send()});
 var msg=document.getElementById('msg'),copy=document.getElementById('copy');
 copy.addEventListener('click',function(){
  function sel(){var r=document.createRange();r.selectNodeContents(msg);var s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent='Selected. Now copy it'}
  try{navigator.clipboard.writeText(msg.textContent).then(function(){copy.textContent='Copied'},sel)}catch(x){sel()}
 });
})();
