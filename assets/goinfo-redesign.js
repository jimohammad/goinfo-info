(function(){
 var cards=[].slice.call(document.querySelectorAll('#guideGrid .guide'));
 if(!cards.length)return;
 var btns=[].slice.call(document.querySelectorAll('.filters button'));
 var line=document.getElementById('resultLine'),empty=document.getElementById('emptyState');
 var input=document.getElementById('siteSearch'),filter='all';
 var params=new URLSearchParams(location.search);
 if(input&&params.get('q'))input.value=params.get('q');
 function apply(){
  var q=input?input.value.trim().toLowerCase():'',words=q?q.split(/\s+/):[],shown=0;
  cards.forEach(function(c){
   var ok=(filter==='all'||c.dataset.category===filter)&&words.every(function(w){return (c.textContent+' '+(c.dataset.search||'')).toLowerCase().indexOf(w)!==-1});
   c.hidden=!ok;if(ok)shown++;
  });
  if(empty)empty.classList.toggle('show',shown===0);
  if(line)line.textContent=(q||filter!=='all')?('Showing '+shown+' of '+cards.length+' guides & tools'+(q?' for "'+q+'"':'')+'.'):'';
 }
 btns.forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.filter;btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply();});});
 if(input){input.addEventListener('input',apply);var f=document.getElementById('searchForm');if(f)f.addEventListener('submit',function(e){e.preventDefault();apply();});}
 apply();
})();

/* GoInfo visitor counter: counts each visitor once per day.
   Aggregate count only; the day flag stays in this browser
   (localStorage + first-party cookie). No IP or tracking data sent. */
(function(){
 var el=document.querySelector('[data-visitor-count]');
 if(!el||!window.fetch)return;
 var KEY='goinfo-visitor-counted';
 var now=new Date();
 var today=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
 function countedToday(){
  try{if(window.localStorage&&localStorage.getItem(KEY)===today)return true;}catch(e){}
  return document.cookie.split(';').some(function(c){return c.trim()===KEY+'='+today;});
 }
 function markCounted(){
  try{if(window.localStorage)localStorage.setItem(KEY,today);}catch(e){}
  var midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  var maxAge=Math.max(60,Math.floor((midnight-now)/1000));
  document.cookie=KEY+'='+today+'; Max-Age='+maxAge+'; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
 }
 var endpoint='/api/goinfo-visitor-count.php';
 var script=document.currentScript;
 if(script&&script.src){
  var derived=script.src.replace(/assets\/goinfo-redesign\.js(?:\?.*)?$/,'api/goinfo-visitor-count.php');
  if(derived!==script.src)endpoint=derived;
 }
 var already=countedToday();
 fetch(endpoint,{
  method:already?'GET':'POST',
  credentials:'same-origin',
  headers:{'Accept':'application/json'},
  cache:'no-store'
 }).then(function(r){
  if(!r.ok)throw new Error('counter');
  return r.json();
 }).then(function(data){
  if(!data||typeof data.count!=='number'||!isFinite(data.count))throw new Error('counter');
  if(!already)markCounted();
  el.textContent='Visitors: '+data.count.toLocaleString('en-US');
  el.hidden=false;
 }).catch(function(){
  el.hidden=true; /* counter unavailable: hide it, page works as normal */
 });
})();
