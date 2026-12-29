
var classes=[
["6:00 AM","Iron Strength","strength","Maya K. · 60 min","HIGH"],
["7:15 AM","Sunrise Spin","cardio","Devon R. · 45 min","MED"],
["12:15 PM","Lunch Express HIIT","hiit","Devon R. · 30 min","HIGH"],
["5:30 PM","Barbell Club","strength","Maya K. · 75 min","HIGH"],
["6:45 PM","Pulse Ride","cardio","Sofia L. · 45 min","MED"],
["7:30 PM","Mobility & Flow","mobility","Sofia L. · 50 min","LOW"],
["8:15 PM","Core Finisher","hiit","Devon R. · 25 min","MED"],
["9:00 AM","Weekend Warrior","strength","Maya K. · 60 min","MED"]];
var sched=document.getElementById('sched');
function render(f){sched.innerHTML=classes.filter(function(c){return f==='all'||c[2]===f}).map(function(c){
return '<article class="cls"><div class="time">'+c[0]+'</div><div><h3>'+c[1]+'</h3><p>'+c[3]+'</p></div><span class="int">'+c[4]+'</span></article>'}).join('')||'<p class="sub">No classes in this style today.</p>'}
render('all');
document.getElementById('filters').addEventListener('click',function(e){if(e.target.tagName!=='BUTTON')return;
document.querySelectorAll('#filters button').forEach(function(b){b.classList.remove('on')});e.target.classList.add('on');render(e.target.dataset.f)});
document.querySelectorAll('.toggle button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.toggle button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
document.querySelectorAll('.price').forEach(function(p){p.innerHTML=(b.dataset.bill==='annual'?p.dataset.a:p.dataset.m)+'<small>/month</small>'});
document.getElementById('planNote').textContent=b.dataset.bill==='annual'?'Annual billing shown per month. Sample prices only.':'Monthly billing, no lock-in. Sample prices only.'})});
document.querySelectorAll('[data-plan]').forEach(function(b){b.addEventListener('click',function(){
document.getElementById('planSelect').value=b.dataset.plan;document.getElementById('trial').scrollIntoView({behavior:'smooth'})})});
document.getElementById('trialForm').addEventListener('submit',function(e){e.preventDefault();
var d=new FormData(e.target),r=document.getElementById('result');r.style.display='block';var esc=function(v){return String(v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
r.innerHTML='<b>Trial pass ready (demo)</b><br>'+esc(d.get('name'))+' — goal: '+esc(d.get('goal'))+'<br>Plan interest: '+esc(d.get('plan'))+' · Best time: '+esc(d.get('day'))+'<br><span style="color:#aeb59e">On a live site the gym would now email your pass and book your tour. This sample sent nothing.</span>';
r.scrollIntoView({behavior:'smooth',block:'center'})});
