
var SERVICES=[
 {id:'cut',cat:'cuts',name:'Signature Cut & Finish',desc:'Consultation, precision cut, wash and styled finish.',price:68,dur:60},
 {id:'trim',cat:'cuts',name:'Trim & Tidy',desc:'Ends refreshed, shape kept. In and out, still polished.',price:45,dur:40},
 {id:'curly',cat:'cuts',name:'Curly Cut',desc:'Cut dry, curl by curl, with a styling lesson to take home.',price:82,dur:75},
 {id:'kids',cat:'cuts',name:'Young Client Cut (under 12)',desc:'Patient, friendly cuts for smaller heads of hair.',price:38,dur:35},
 {id:'balayage',cat:'color',name:'Balayage / Lived-In Colour',desc:'Hand-painted dimension that grows out gracefully.',price:185,dur:165},
 {id:'fullcolor',cat:'color',name:'Full Colour',desc:'Root-to-ends colour with gloss and finish.',price:130,dur:120},
 {id:'roots',cat:'color',name:'Root Touch-Up',desc:'Regrowth covered and blended, gloss included.',price:85,dur:90},
 {id:'partial',cat:'color',name:'Partial Highlights',desc:'Brightness around the face and crown.',price:125,dur:120},
 {id:'blowout',cat:'styling',name:'Blowout',desc:'Wash, round-brush finish, bounce that lasts for days.',price:55,dur:50},
 {id:'updo',cat:'styling',name:'Occasion Updo',desc:'Weddings, proms and big nights — trial available.',price:95,dur:75},
 {id:'treatment',cat:'styling',name:'Repair Treatment + Blowout',desc:'Deep-conditioning ritual for stressed hair.',price:80,dur:70},
 {id:'consult',cat:'styling',name:'Colour Consultation',desc:'Fifteen minutes, honest advice, a plan and a quote.',price:0,dur:15}
];
var STYLISTS=[
 {id:'any',name:'First available',role:'Fastest booking',bio:'The soonest open chair with any of our stylists.'},
 {id:'maya',name:'Maya Laurent',role:'Master stylist · Colour',bio:'Known for lived-in blondes and colour corrections that still feel like you.'},
 {id:'sofia',name:'Sofia Reyes',role:'Senior stylist · Cuts',bio:'Precision bobs, long layers, and curly cuts with a styling lesson built in.'},
 {id:'june',name:'June Park',role:'Stylist · Styling',bio:'Blowouts, occasion updos, and glass-hair finishes for big days.'}
];
var GALLERY=[
 {src:'../static/img/d8f76774ca01.svg',cat:'color',label:'Lived-in balayage',alt:'Long wavy hair with blonde balayage highlights seen from behind in a salon'},
 {src:'../static/img/933f20d5ca16.svg',cat:'styling',label:'Long layers, soft wave',alt:'Woman with long layered brunette hair and caramel highlights'},
 {src:'../static/img/a39c1273372e.svg',cat:'styling',label:'The signature blowout',alt:'Stylist round-brush blow-drying a smiling client in the salon'},
 {src:'../static/img/9ee5dad0b9e2.svg',cat:'color',label:'Golden-hour blonde',alt:'Side profile of long blonde balayage waves'},
 {src:'../static/img/05bd50be556c.svg',cat:'salon',label:'The styling stations',alt:'Cream salon chair before a tall arched mirror with warm light'},
 {src:'../static/img/4954f2d9b727.svg',cat:'salon',label:'Morning light, quiet chairs',alt:'Sunlit salon chair beside a gold-framed mirror'}
];
var TIMES=['9:00 AM','10:30 AM','12:00 PM','1:30 PM','3:00 PM','4:30 PM','6:00 PM'];
var state={service:null,stylist:'any',day:null,time:null};

function $(id){return document.getElementById(id)}
function svc(id){return SERVICES.filter(function(s){return s.id===id})[0]}
function sty(id){return STYLISTS.filter(function(s){return s.id===id})[0]}

function renderMenu(cat){
  $('menuGrid').innerHTML=SERVICES.filter(function(s){return s.cat===cat}).map(function(s){
    return '<button class="service" data-book="'+s.id+'"><span><h3>'+s.name+'</h3><p>'+s.desc+'</p><span class="book-link">Book this →</span></span>'+
    '<span class="meta"><span class="price">'+(s.price?'$'+s.price:'Free')+'</span><div class="dur">'+s.dur+' min</div></span></button>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-book]'),function(b){
    b.addEventListener('click',function(){selectService(b.getAttribute('data-book'));document.getElementById('book').scrollIntoView({behavior:'smooth'});});
  });
}
Array.prototype.forEach.call(document.querySelectorAll('.tab[data-cat]'),function(t){
  t.addEventListener('click',function(){
    Array.prototype.forEach.call(document.querySelectorAll('.tab[data-cat]'),function(x){x.setAttribute('aria-selected','false')});
    t.setAttribute('aria-selected','true');renderMenu(t.getAttribute('data-cat'));
  });
});
renderMenu('cuts');

$('stylistGrid').innerHTML=STYLISTS.slice(1).concat([]).map(function(s){
  var initials=s.name.split(' ').map(function(w){return w[0]}).join('');
  return '<article class="stylist"><div class="mono">'+initials+'</div><h3>'+s.name+'</h3><div class="role">'+s.role+'</div><p>'+s.bio+'</p>'+
  '<button class="btn ghost" data-stylist="'+s.id+'">Book with '+s.name.split(' ')[0]+'</button></article>';
}).join('')+'<article class="stylist"><div class="mono">✦</div><h3>First available</h3><div class="role">Fastest booking</div><p>Want in this week? Take the soonest open chair with any stylist.</p><button class="btn ghost" data-stylist="any">See soonest chairs</button></article>';
Array.prototype.forEach.call(document.querySelectorAll('[data-stylist]'),function(b){
  b.addEventListener('click',function(){selectStylist(b.getAttribute('data-stylist'));document.getElementById('book').scrollIntoView({behavior:'smooth'});});
});

function renderGallery(cat){
  $('galleryGrid').innerHTML=GALLERY.filter(function(g){return cat==='all'||g.cat===cat}).map(function(g){
    return '<figure class="g-item" style="margin:0"><button class="g-item" data-src="'+g.src+'" data-alt="'+g.alt+'" style="width:100%"><img src="'+g.src+'" alt="'+g.alt+'" loading="lazy"><figcaption>'+g.label+'</figcaption></button></figure>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('#galleryGrid [data-src]'),function(b){
    b.addEventListener('click',function(){
      $('lightboxImg').src=b.getAttribute('data-src');$('lightboxImg').alt=b.getAttribute('data-alt');
      $('lightbox').classList.add('show');
    });
  });
}
Array.prototype.forEach.call(document.querySelectorAll('#galleryTabs .tab'),function(t){
  t.addEventListener('click',function(){
    Array.prototype.forEach.call(document.querySelectorAll('#galleryTabs .tab'),function(x){x.setAttribute('aria-selected','false')});
    t.setAttribute('aria-selected','true');renderGallery(t.getAttribute('data-g'));
  });
});
renderGallery('all');
$('lightboxClose').addEventListener('click',function(){$('lightbox').classList.remove('show')});
$('lightbox').addEventListener('click',function(e){if(e.target===this)this.classList.remove('show')});

/* Booking */
function renderChips(){
  $('serviceChips').innerHTML=SERVICES.map(function(s){
    return '<button class="chip" data-svc="'+s.id+'" aria-pressed="'+(state.service===s.id)+'">'+s.name+' <small>'+(s.price?'$'+s.price:'Free')+'</small></button>';
  }).join('');
  $('stylistChips').innerHTML=STYLISTS.map(function(s){
    return '<button class="chip" data-sty="'+s.id+'" aria-pressed="'+(state.stylist===s.id)+'">'+s.name+'</button>';
  }).join('');
  $('timeChips').innerHTML=TIMES.map(function(t){
    return '<button class="chip" data-time="'+t+'" aria-pressed="'+(state.time===t)+'">'+t+'</button>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-svc]'),function(b){b.addEventListener('click',function(){selectService(b.getAttribute('data-svc'))})});
  Array.prototype.forEach.call(document.querySelectorAll('[data-sty]'),function(b){b.addEventListener('click',function(){selectStylist(b.getAttribute('data-sty'))})});
  Array.prototype.forEach.call(document.querySelectorAll('[data-time]'),function(b){b.addEventListener('click',function(){state.time=b.getAttribute('data-time');renderChips();renderSummary();})});
}
function renderDays(){
  var days=[],now=new Date();
  for(var i=1;days.length<14;i++){
    var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);
    if(d.getDay()===0||d.getDay()===1)continue; /* closed Sun–Mon */
    days.push(d);
  }
  $('dayGrid').innerHTML=days.map(function(d){
    var label=d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
    return '<button class="day" data-day="'+label+'" aria-pressed="'+(state.day===label)+'"><span>'+d.toLocaleDateString(undefined,{weekday:'short'})+'</span><b>'+d.getDate()+'</b><span>'+d.toLocaleDateString(undefined,{month:'short'})+'</span></button>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-day]'),function(b){
    b.addEventListener('click',function(){state.day=b.getAttribute('data-day');renderDays();renderSummary();});
  });
}
function selectService(id){state.service=id;renderChips();renderSummary();}
function selectStylist(id){state.stylist=id;renderChips();renderSummary();}
function renderSummary(){
  var s=state.service?svc(state.service):null;
  $('sumService').textContent=s?s.name:'Choose a service';
  $('sumStylist').textContent=sty(state.stylist).name;
  $('sumWhen').textContent=(state.day||'Pick a day')+(state.time?' · '+state.time:'');
  $('sumDur').textContent=s?s.dur+' minutes':'—';
  $('sumPrice').textContent=s?(s.price?'$'+s.price:'Free'):'$0';
  $('confirmBtn').disabled=!(state.service&&state.day&&state.time);
}
$('confirmBtn').addEventListener('click',function(){
  var s=svc(state.service);
  $('confirmText').textContent=s.name+' with '+sty(state.stylist).name+' on '+state.day+' at '+state.time+' ('+(s.price?'from $'+s.price:'free')+', '+s.dur+' min). This is a sample — nothing was sent. On a real salon site, the client would now get a text confirmation and reminder.';
  $('summaryBody').style.display='none';$('confirmBox').classList.add('show');
});
$('againBtn').addEventListener('click',function(){
  state={service:null,stylist:'any',day:null,time:null};
  $('summaryBody').style.display='';$('confirmBox').classList.remove('show');
  renderChips();renderDays();renderSummary();
});
renderChips();renderDays();renderSummary();
