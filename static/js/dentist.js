
var SERVICES=[
 {id:"cleaning",icon:"🪥",name:"Cleanings & exams",tag:"Routine preventive care",
  desc:"A gentle professional cleaning and a thorough exam — the foundation visit that keeps small issues small and catches problems while they're easy to fix.",
  visit:"About 60 min",price:"Sample: from $129*",good:"Everyone, twice a year",
  points:["Plaque and tartar removal, polish, and floss","Gum health check and oral cancer screening","Digital X-rays only when needed, explained first","A clear summary of anything to watch or treat"]},
 {id:"whitening",icon:"✨",name:"Teeth whitening",tag:"Brighten your smile",
  desc:"Professional whitening options — in-office for faster results or take-home trays you use on your schedule — with honest guidance on what shade change to expect.",
  visit:"60–90 min",price:"Sample: from $299*",good:"Stains from coffee, tea, age",
  points:["Shade assessment before you commit","Sensitivity managed with protective steps","Take-home touch-up options explained","Honest expectations — no overpromising"]},
 {id:"implants",icon:"🦷",name:"Dental implants",tag:"Replace missing teeth",
  desc:"A consultation-first approach to implants: imaging, a step-by-step plan, timeline, and full cost breakdown before any treatment begins.",
  visit:"Consult first",price:"Quoted per plan*",good:"One or more missing teeth",
  points:["3D imaging and candidacy assessment","Written plan with phases and timeline","Financing options discussed up front","Crown matched to your natural teeth"]},
 {id:"crowns",icon:"👑",name:"Crowns & fillings",tag:"Repair and protect",
  desc:"Tooth-colored fillings and crowns that blend in naturally, restoring strength to cracked, worn, or decayed teeth.",
  visit:"1–2 visits",price:"Sample: from $249*",good:"Chips, cracks, cavities",
  points:["Natural-looking, tooth-colored materials","Bite checked carefully before you leave","Options compared: filling vs. crown","Care instructions in plain language"]},
 {id:"kids",icon:"🧒",name:"Kids & family",tag:"Gentle first experiences",
  desc:"Friendly, unhurried visits for children — and family block appointments so everyone can be seen in one trip.",
  visit:"30–45 min",price:"Sample: from $99*",good:"Ages 3 and up",
  points:["Tell-show-do approach for nervous kids","Parents welcome in the room","Fluoride and sealant options explained","Family appointments back-to-back"]},
 {id:"emergency",icon:"🚨",name:"Emergency care",tag:"Pain, breaks, swelling",
  desc:"Same-day or next-morning emergency slots held for tooth pain, broken teeth, lost crowns, and swelling — with the cost of the emergency exam stated up front.",
  visit:"Same-day slots",price:"Sample exam: $79*",good:"Urgent pain or damage",
  points:["Priority morning emergency slots","Pain relief as the first goal","Clear options before treatment","Follow-up plan before you leave"]}
];
var state={service:null,day:null,time:null,step:1};
var svcList=document.getElementById('svcList'),svcPanel=document.getElementById('svcPanel');
SERVICES.forEach(function(s,i){
  var b=document.createElement('button');b.className='svc-btn';b.type='button';b.setAttribute('role','tab');
  b.setAttribute('aria-selected',i===0?'true':'false');b.dataset.id=s.id;
  b.innerHTML='<span class="ic">'+s.icon+'</span><span><strong>'+s.name+'</strong><small>'+s.tag+'</small></span>';
  b.onclick=function(){selectService(s.id,true)};svcList.appendChild(b);
});
function renderPanel(s){
  svcPanel.innerHTML='<h3>'+s.icon+' '+s.name+'</h3><p>'+s.desc+'</p>'+
   '<div class="svc-meta"><div class="meta"><small>Typical visit</small><strong>'+s.visit+'</strong></div>'+
   '<div class="meta"><small>Sample pricing</small><strong>'+s.price+'</strong></div>'+
   '<div class="meta"><small>Good for</small><strong>'+s.good+'</strong></div></div>'+
   '<ul>'+s.points.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ul>'+
   '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><a class="btn btn-primary btn-sm" href="#book" data-book="'+s.id+'">Request this visit</a>'+
   '<span class="note">*Placeholder pricing for this concept — a real practice sets its own.</span></div>';
  var link=svcPanel.querySelector('[data-book]');
  link.onclick=function(){chooseService(s.id)};
}
function selectService(id,scroll){
  document.querySelectorAll('.svc-btn').forEach(function(b){b.setAttribute('aria-selected',b.dataset.id===id?'true':'false')});
  renderPanel(SERVICES.filter(function(s){return s.id===id})[0]);
}
renderPanel(SERVICES[0]);

/* booking */
var svcChips=document.getElementById('svcChips'),dayChips=document.getElementById('dayChips'),timeChips=document.getElementById('timeChips');
function chip(parent,label,group){
  var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=label;b.setAttribute('aria-pressed','false');
  b.onclick=function(){
    parent.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
    b.setAttribute('aria-pressed','true');state[group]=label;updateSummary();clearErr();
  };
  parent.appendChild(b);return b;
}
SERVICES.forEach(function(s){var b=chip(svcChips,s.name,'service');b.dataset.id=s.id});
["Mon","Tue","Wed","Thu","Fri","First available"].forEach(function(d){chip(dayChips,d,'day')});
["Early morning","Mid-morning","Lunch hour","Afternoon","Late afternoon"].forEach(function(t){chip(timeChips,t,'time')});
function chooseService(id){
  var s=SERVICES.filter(function(x){return x.id===id})[0];
  svcChips.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed',c.dataset.id===id?'true':'false')});
  state.service=s.name;updateSummary();
}
document.getElementById('emergencyBtn').onclick=function(){chooseService('emergency')};

var summaryList=document.getElementById('summaryList');
function val(id){return document.getElementById(id).value.trim()}
function updateSummary(){
  var rows=[
    ["Service",state.service],["Patient",document.getElementById('patientType').value],
    ["Preferred day",state.day],["Preferred time",state.time],
    ["Name",val('fName')||null],["Contact",val('fContact')||null]
  ];
  summaryList.innerHTML=rows.map(function(r){
    return '<div><dt>'+r[0]+'</dt><dd class="'+(r[1]?'':'empty')+'">'+(r[1]||'Not chosen yet')+'</dd></div>';
  }).join('');
}
['fName','fContact','patientType'].forEach(function(id){
  document.getElementById(id).addEventListener('input',updateSummary);
  document.getElementById(id).addEventListener('change',updateSummary);
});
updateSummary();

var err=document.getElementById('bookErr');
function clearErr(){err.textContent=''}
function goStep(n){
  state.step=n;clearErr();
  document.querySelectorAll('.step-pane').forEach(function(p){p.classList.toggle('active',+p.dataset.step===n)});
  document.getElementById('donePane').classList.remove('active');
  document.getElementById('bookNav').style.display='flex';
  document.querySelectorAll('.progress i').forEach(function(bar,i){bar.classList.toggle('on',i<n)});
  document.getElementById('backBtn').style.visibility=n===1?'hidden':'visible';
  document.getElementById('nextBtn').textContent=n===3?'Review & finish ✓':'Continue →';
}
document.getElementById('backBtn').onclick=function(){if(state.step>1)goStep(state.step-1)};
document.getElementById('nextBtn').onclick=function(){
  if(state.step===1&&!state.service){err.textContent='Please choose a service to continue.';return}
  if(state.step===2&&(!state.day||!state.time)){err.textContent='Please pick a preferred day and time window.';return}
  if(state.step===3){
    if(!val('fName')||!val('fContact')){err.textContent='Please add your name and a phone or email so the office could confirm.';return}
    finish();return;
  }
  goStep(state.step+1);
};
function finish(){
  document.querySelectorAll('.step-pane').forEach(function(p){p.classList.remove('active')});
  document.getElementById('bookNav').style.display='none';
  document.querySelectorAll('.progress i').forEach(function(b){b.classList.add('on')});
  var notes=val('fNotes');
  document.getElementById('doneText').textContent=
    'Appointment request — Fernwood Dental (sample)\n'+
    'Service: '+state.service+'\n'+
    'Patient type: '+document.getElementById('patientType').value+'\n'+
    'Preferred: '+state.day+', '+state.time.toLowerCase()+'\n'+
    'Name: '+val('fName')+'\n'+
    'Contact: '+val('fContact')+(notes?'\nNotes: '+notes:'');
  document.getElementById('donePane').classList.add('active');
  clearErr();
}
document.getElementById('copyBtn').onclick=function(){
  var btn=this,text=document.getElementById('doneText').textContent;
  function ok(){btn.textContent='Copied ✓';setTimeout(function(){btn.textContent='Copy request summary'},2000)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok).catch(function(){fallback()})}
  else fallback();
  function fallback(){
    var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);
    ta.select();try{document.execCommand('copy');ok()}catch(e){btn.textContent='Select the text above to copy'}
    document.body.removeChild(ta);
  }
};
document.getElementById('againBtn').onclick=function(){
  state.service=state.day=state.time=null;
  document.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
  ['fName','fContact','fNotes'].forEach(function(id){document.getElementById(id).value=''});
  updateSummary();goStep(1);
};
