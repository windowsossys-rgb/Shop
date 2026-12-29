
var SERVICES=[
{id:"fade",name:"Skin Fade",cat:"cuts",price:35,mins:40,desc:"Low, mid, or high — blended to skin, finished with a razor line-up."},
{id:"classic",name:"Classic Cut",cat:"cuts",price:30,mins:35,desc:"Scissor cut, tapered or squared, styled how you wear it."},
{id:"crop",name:"Textured Crop",cat:"cuts",price:33,mins:40,desc:"Choppy top, tight fade, matte finish."},
{id:"kids",name:"Kids Cut (12 & under)",cat:"cuts",price:25,mins:30,desc:"Patient, quick, and parent-approved."},
{id:"beard",name:"Beard Trim & Shape",cat:"beard",price:22,mins:25,desc:"Shaped, lined, and finished with beard oil."},
{id:"shave",name:"Hot Towel Shave",cat:"beard",price:38,mins:45,desc:"Straight razor, hot towels, the full ritual."},
{id:"combo",name:"Cut + Beard Combo",cat:"beard",price:50,mins:60,desc:"The full reset — hair and beard in one sitting."},
{id:"lineup",name:"Line-Up / Edge-Up",cat:"extras",price:15,mins:15,desc:"Crisp hairline and neckline between cuts."},
{id:"wash",name:"Wash & Style",cat:"extras",price:18,mins:20,desc:"Shampoo, scalp massage, and a styled finish."},
{id:"grey",name:"Grey Blending",cat:"extras",price:28,mins:30,desc:"Subtle color that takes the edge off grey."}];
var BARBERS=[
{id:"any",name:"First available",role:"Fastest chair",initials:"✂",bio:"Happy with whoever's free? We'll seat you with the first open barber.",tags:["Shortest wait"]},
{id:"marcus",name:"Marcus Reed",role:"Master barber · sample",initials:"MR",bio:"Fifteen years behind the chair. Classic cuts and hot-towel shaves are his religion.",tags:["Classic cuts","Hot towel shave","Grey blending"]},
{id:"dre",name:"Dre Carter",role:"Fade specialist · sample",initials:"DC",bio:"Skin fades, crops, and designs. If it's sharp and modern, it's Dre.",tags:["Skin fades","Textured crops","Line-ups"]},
{id:"sam",name:"Sam Ortiz",role:"Barber · sample",initials:"SO",bio:"Beard work and kids cuts. Calm hands, zero rush, great with first-timers.",tags:["Beard shaping","Kids cuts","First visits"]}];
var HOURS=[["Monday","Closed"],["Tuesday","9 AM – 7 PM"],["Wednesday","9 AM – 7 PM"],["Thursday","9 AM – 8 PM"],["Friday","9 AM – 8 PM"],["Saturday","8 AM – 5 PM"],["Sunday","Closed"]];
var TIMES=["9:00 AM","9:45 AM","10:30 AM","11:15 AM","12:00 PM","1:00 PM","1:45 PM","2:30 PM","3:15 PM","4:00 PM","4:45 PM","5:30 PM","6:15 PM"];
var state={service:"fade",barber:"any",day:null,time:null};

function svc(id){return SERVICES.filter(function(s){return s.id===id})[0]}
function brb(id){return BARBERS.filter(function(b){return b.id===id})[0]}

/* menu */
var menu=document.getElementById('menu');
function renderMenu(filter){
 menu.innerHTML=SERVICES.filter(function(s){return filter==='all'||s.cat===filter}).map(function(s){
  return '<button type="button" class="item'+(state.service===s.id?' selected':'')+'" data-svc="'+s.id+'"><span><h3>'+s.name+'</h3><p>'+s.desc+'</p></span><span class="dots"></span><span class="mins">'+s.mins+' min</span><span class="price">$'+s.price+'</span></button>'}).join('');
 menu.querySelectorAll('[data-svc]').forEach(function(b){b.addEventListener('click',function(){state.service=b.dataset.svc;sync();document.getElementById('book').scrollIntoView({behavior:'smooth'})})});
}
document.querySelectorAll('[data-filter]').forEach(function(c){c.addEventListener('click',function(){
 document.querySelectorAll('[data-filter]').forEach(function(x){x.setAttribute('aria-pressed','false')});
 c.setAttribute('aria-pressed','true');renderMenu(c.dataset.filter)})});

/* barbers */
document.getElementById('barberGrid').innerHTML=BARBERS.slice(1).map(function(b){
 return '<article class="barber"><div class="avatar">'+b.initials+'</div><h3>'+b.name+'</h3><div class="role">'+b.role+'</div><p>'+b.bio+'</p><div class="tags">'+b.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div><button type="button" class="btn darkghost" data-barber="'+b.id+'">Book with '+b.name.split(' ')[0]+'</button></article>'}).join('');
document.querySelectorAll('[data-barber]').forEach(function(b){b.addEventListener('click',function(){state.barber=b.dataset.barber;sync();document.getElementById('book').scrollIntoView({behavior:'smooth'})})});

/* selects */
var svcSel=document.getElementById('service'),brbSel=document.getElementById('barber');
svcSel.innerHTML=SERVICES.map(function(s){return '<option value="'+s.id+'">'+s.name+' — $'+s.price+' · '+s.mins+' min</option>'}).join('');
brbSel.innerHTML=BARBERS.map(function(b){return '<option value="'+b.id+'">'+b.name+'</option>'}).join('');
svcSel.addEventListener('change',function(){state.service=svcSel.value;sync()});
brbSel.addEventListener('change',function(){state.barber=brbSel.value;sync()});

/* days: next 7 open days (closed Mon/Sun) */
var daysEl=document.getElementById('days'),dayList=[],d=new Date();d.setDate(d.getDate()+1);
while(dayList.length<7){if(d.getDay()!==0&&d.getDay()!==1)dayList.push(new Date(d));d.setDate(d.getDate()+1)}
function dayLabel(dt){return dt.toLocaleDateString(undefined,{weekday:'short'})}
function dateLabel(dt){return dt.toLocaleDateString(undefined,{month:'short',day:'numeric'})}
daysEl.innerHTML=dayList.map(function(dt,i){return '<button type="button" class="day" data-day="'+i+'" aria-pressed="false">'+dayLabel(dt)+'<small>'+dateLabel(dt)+'</small></button>'}).join('');
daysEl.querySelectorAll('[data-day]').forEach(function(b){b.addEventListener('click',function(){state.day=+b.dataset.day;state.time=null;sync()})});

/* times: deterministic pseudo-availability */
var timesEl=document.getElementById('times');
function renderTimes(){
 if(state.day===null){timesEl.innerHTML='<span class="note">Pick a day first.</span>';return}
 var seed=dayList[state.day].getDate()*7+state.barber.length*13+state.service.length;
 timesEl.innerHTML=TIMES.map(function(t,i){
  var taken=((seed+i*3)%5===0);
  return '<button type="button" class="time" data-time="'+t+'" aria-pressed="'+(state.time===t)+'" '+(taken?'disabled title="Already booked (sample)"':'')+'>'+t+'</button>'}).join('');
 timesEl.querySelectorAll('[data-time]').forEach(function(b){b.addEventListener('click',function(){state.time=b.dataset.time;sync()})});
}

function sync(){
 svcSel.value=state.service;brbSel.value=state.barber;
 daysEl.querySelectorAll('[data-day]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.day===state.day)});
 renderTimes();renderMenu(document.querySelector('[data-filter][aria-pressed="true"]').dataset.filter);
 var s=svc(state.service);
 document.getElementById('summary').innerHTML='<b>'+s.name+'</b> with <b>'+brb(state.barber).name+'</b>'+
  (state.day!==null?' · '+dayLabel(dayList[state.day])+', '+dateLabel(dayList[state.day]):' · pick a day')+
  (state.time?' at <b>'+state.time+'</b>':'')+'<br>'+s.mins+' minutes · <b>$'+s.price+'</b> sample price, paid at the shop.';
}
document.getElementById('bookForm').addEventListener('submit',function(e){
 e.preventDefault();
 var err=document.getElementById('error'),ok=document.getElementById('success');
 if(state.day===null||!state.time){err.textContent='Pick a day and an open time to finish the sample booking.';ok.style.display='none';return}
 err.textContent='';
 var name=document.getElementById('name').value.trim(),s=svc(state.service);
 ok.innerHTML='<b>Sample booking confirmed'+(name?', '+name.replace(/</g,'&lt;'):'')+'.</b><br>'+s.name+' with '+brb(state.barber).name+' — '+dayLabel(dayList[state.day])+', '+dateLabel(dayList[state.day])+' at '+state.time+' ($'+s.price+', '+s.mins+' min).<br><span class="note">Demo only: nothing was sent or saved. A real shop would text a confirmation and reminder.</span>';
 ok.style.display='block';ok.scrollIntoView({behavior:'smooth',block:'nearest'});
});

/* hours with today highlighted */
var today=(new Date().getDay()+6)%7;
document.getElementById('hours').innerHTML=HOURS.map(function(h,i){
 return '<tr'+(i===today?' class="today"':'')+'><td>'+h[0]+(i===today?' · today':'')+'</td><td>'+h[1]+'</td></tr>'}).join('');
sync();
