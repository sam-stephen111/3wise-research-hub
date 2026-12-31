// Services search: filters the page and lists the matches right under the box.
(function(){
  var f=document.getElementById('find'),box=document.getElementById('found');
  if(!f||!box)return;
  function run(){
    var q=f.value.trim().toLowerCase(),words=q.split(/\s+/),hits=[],total=0;
    document.querySelectorAll('.group').forEach(function(g){
      var n=0,head=g.querySelector('h2').textContent.toLowerCase();
      g.querySelectorAll('.items li').forEach(function(li){
        var text=head+' '+li.textContent.replace('Ask on WhatsApp','').toLowerCase();
        var ok=words.every(function(w){return text.indexOf(w)>-1}); // every word, in any order
        li.hidden=!ok;if(ok){n++;if(q)hits.push(li.querySelector('a'))}
      });
      g.hidden=!n;total+=n;
    });
    document.getElementById('none').hidden=total>0;
    document.getElementById('count').textContent=total+' services shown';
    box.textContent='';box.hidden=!q;
    if(!q)return;
    var p=document.createElement('p');
    p.textContent=total?total+(total===1?' match':' matches')+'. Tap one to ask on WhatsApp.':'No match. Try another word, or message us on WhatsApp.';
    box.appendChild(p);
    var ul=document.createElement('ul');
    hits.forEach(function(a){
      if(!a)return;
      var li=document.createElement('li'),c=a.cloneNode(false);
      c.textContent=a.querySelector('b').textContent;li.appendChild(c);ul.appendChild(li);
    });
    if(!total){
      var none=document.querySelector('#none a');
      if(none){var li=document.createElement('li'),c=none.cloneNode(true);c.removeAttribute('class');li.appendChild(c);ul.appendChild(li)}
    }
    box.appendChild(ul);
  }
  f.addEventListener('input',run);f.addEventListener('search',run);
  if(f.value)run();
})();
