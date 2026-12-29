
var ICONS = {
  panel:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/></svg>',
  lighting:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/></svg>',
  fan:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1-6 4-6 1 2.5-.5 5-4 6zM14 12c3 0 6 1 6 4-2.5 1-5-.5-6-4zM12 14c0 3-1 6-4 6-1-2.5.5-5 4-6zM10 12c-3 0-6-1-6-4 2.5-1 5 .5 6 4z"/></svg>',
  ev:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  trouble:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v3l2 2"/></svg>',
  outlets:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9.5 8v3M14.5 8v3M9.5 15v3M14.5 15v3"/></svg>'
};
var SERVICES = [
  {id:'panel', name:'Panel upgrades', short:'100A → 200A service, breaker replacement', from:'$1,800',
   range:'$1,800 – $3,500', img:'../static/img/a096fdd21d03.svg', alt:'Electrician working inside an open electrical panel',
   desc:'An undersized or aging panel is behind most “we can\'t add that” problems. We replace it with a modern 200-amp panel with room to grow — EV charger, hot tub, workshop and all.',
   points:['New panel, breakers & whole-home surge protection','Every circuit labeled and tested with you','Permit & inspection coordinated for you','Most upgrades finished in one day']},
  {id:'ev', name:'EV charger installation', short:'Level 2 home charging, done to code', from:'$650',
   range:'$650 – $1,400', img:'../static/img/9a7dd6d073f0.svg', alt:'Technician installing a wall-mounted EV charger in a garage',
   desc:'Wake up to a full battery. We install Level 2 chargers with a dedicated circuit sized for your car and your panel — and tell you honestly if you need a panel upgrade first.',
   points:['Load calculation before we quote','Dedicated 240V circuit & clean conduit runs','Permit paperwork handled','Works with all major charger brands']},
  {id:'lighting', name:'Lighting design & install', short:'Recessed, pendant & under-cabinet lighting', from:'$150',
   range:'$150 – $275 / light', img:'../static/img/ad1a674b44dc.svg', alt:'Kitchen island lit by three pendant lights',
   desc:'The fastest way to make a kitchen or living room feel new. We plan placement with you, install dimmable LED lighting, and patch so it looks like it was always there.',
   points:['Recessed, pendant & under-cabinet lighting','Dimmers and smart controls','Layout help — no guesswork on spacing','Dust-controlled drilling, clean finish']},
  {id:'fan', name:'Ceiling fans', short:'Install, replace & balance', from:'$175',
   range:'$175 – $325 / fan', img:'../static/img/ad1a674b44dc.svg', alt:'Bright modern kitchen with pendant lighting',
   desc:'A wobbling, humming fan is usually a mounting problem, not a fan problem. We install fan-rated boxes, hang and balance your fan, and set up the remote before we leave.',
   points:['Fan-rated ceiling boxes where needed','Balancing kit included — no wobble','Remote & wall-control setup','Old fixture hauled away']},
  {id:'troubleshooting', name:'Troubleshooting & repair', short:'Dead outlets, tripping breakers, mystery outages', from:'$89',
   range:'$89 – $149 diagnostic', img:'../static/img/a096fdd21d03.svg', alt:'Electrician inspecting breakers inside a panel',
   desc:'Half the house dark? One outlet dead for no reason? We trace the fault methodically, show you what failed, and quote the repair flat — the diagnostic fee is credited toward the fix.',
   points:['Systematic fault-finding, not parts-swapping','Photos & plain-language explanation','Flat repair price before work starts','Urgent slots for no-power calls']},
  {id:'outlets', name:'Outlets, switches & smart home', short:'GFCI, USB, dimmers & smart switches', from:'$125',
   range:'$125 – $250 / visit', img:'../static/img/9a7dd6d073f0.svg', alt:'Home garage with modern electrical equipment installed',
   desc:'Small upgrades, big daily difference: GFCI protection where code requires it, USB-C outlets by the bed, and smart switches that actually stay connected.',
   points:['GFCI protection for kitchens & baths','USB / USB-C combination outlets','Smart switches, dimmers & timers','Whole-home safety check available']}
];

var listEl = document.getElementById('svcList');
var panelEl = document.getElementById('svcPanel');
var selectEl = document.getElementById('qService');
var current = SERVICES[0];

SERVICES.forEach(function(s){
  var b = document.createElement('button');
  b.type='button'; b.className='svc-btn'; b.setAttribute('role','tab');
  b.setAttribute('aria-selected', s===current ? 'true':'false');
  b.dataset.id=s.id;
  b.innerHTML = '<span class="ic">'+(ICONS[s.id]||ICONS.ev)+'</span><span><b>'+s.name+'</b><span>'+s.short+'</span></span><span class="from"><small>Sample from</small><b>'+s.from+'</b></span>';
  b.addEventListener('click', function(){ selectService(s.id, false); });
  listEl.appendChild(b);
  var o=document.createElement('option'); o.value=s.id; o.textContent=s.name; selectEl.appendChild(o);
});
var other=document.createElement('option'); other.value='other'; other.textContent='Something else / not sure'; selectEl.appendChild(other);

function selectService(id, scrollToForm){
  var s = SERVICES.filter(function(x){return x.id===id;})[0] || SERVICES[0];
  current = s;
  listEl.querySelectorAll('.svc-btn').forEach(function(b){ b.setAttribute('aria-selected', b.dataset.id===id ? 'true':'false'); });
  panelEl.innerHTML =
    '<img src="'+s.img+'" alt="'+s.alt+'"><div class="body">'+
    '<h3>'+s.name+'</h3><p>'+s.desc+'</p><ul>'+
    s.points.map(function(p){return '<li>'+p+'</li>';}).join('')+
    '</ul><div class="panel-foot"><div class="price"><small>Sample price range</small><b>'+s.range+'</b></div>'+
    '<button type="button" class="btn btn-amber" id="panelQuote">Quote this job →</button></div></div>';
  document.getElementById('panelQuote').addEventListener('click', function(){
    selectEl.value = s.id;
    document.getElementById('quote').scrollIntoView({behavior:'smooth'});
  });
  if(scrollToForm){ selectEl.value=s.id; }
}
selectService('panel', false);

document.querySelectorAll('[data-service]').forEach(function(a){
  a.addEventListener('click', function(){ selectService(a.dataset.service, true); });
});

/* urgency pills */
var urgency = 'Planning ahead';
document.querySelectorAll('#urgencyPills .pill').forEach(function(p){
  p.addEventListener('click', function(){
    document.querySelectorAll('#urgencyPills .pill').forEach(function(x){x.setAttribute('aria-pressed','false');});
    p.setAttribute('aria-pressed','true'); urgency = p.dataset.v;
  });
});

/* quote summary */
function esc(t){ var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
document.getElementById('quoteForm').addEventListener('submit', function(e){
  e.preventDefault();
  var name=document.getElementById('qName').value.trim();
  var contact=document.getElementById('qContact').value.trim();
  var details=document.getElementById('qDetails').value.trim();
  var err=document.getElementById('formErr');
  if(!name || !contact){
    err.textContent='Add your name and a phone or email so the contractor could reply — then try again.';
    err.style.display='block'; return;
  }
  err.style.display='none';
  var svc = SERVICES.filter(function(x){return x.id===selectEl.value;})[0];
  var svcName = svc ? svc.name : 'Something else / not sure';
  var range = svc ? svc.range : 'Quoted after a look';
  var home=document.getElementById('qHome').value;
  var when=document.getElementById('qWhen').value;
  var summary=document.getElementById('summary');
  summary.innerHTML =
    '<h3>⚡ Request ready</h3>'+
    '<dl>'+
    '<div><dt>Name</dt><dd>'+esc(name)+'</dd></div>'+
    '<div><dt>Reply to</dt><dd>'+esc(contact)+'</dd></div>'+
    '<div><dt>Job</dt><dd>'+esc(svcName)+'</dd></div>'+
    '<div><dt>Urgency</dt><dd>'+esc(urgency)+'</dd></div>'+
    '<div><dt>Home · Preferred time</dt><dd>'+esc(home)+' · '+esc(when)+'</dd></div>'+
    (details ? '<div><dt>Details</dt><dd>'+esc(details)+'</dd></div>' : '')+
    '</dl>'+
    '<div class="est">Sample range for this job<br><b>'+range+'</b></div>'+
    '<p class="note">On a live site, tapping send would deliver this to the contractor instantly. In this sample, nothing was sent or saved.</p>'+
    '<button type="button" class="btn btn-amber btn-sm" id="copyBtn">Copy request text</button>'+
    '<p class="copied" id="copiedMsg">Copied — paste it anywhere.</p>';
  var text = 'Quote request — '+svcName+'\nName: '+name+'\nReply to: '+contact+'\nUrgency: '+urgency+'\nHome: '+home+' · Preferred: '+when+(details?'\nDetails: '+details:'')+'\nSample range: '+range;
  document.getElementById('copyBtn').addEventListener('click', function(){
    function done(){ document.getElementById('copiedMsg').style.display='block'; }
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done, done); }
    else { var ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(_){} ta.remove(); done(); }
  });
  summary.scrollIntoView({behavior:'smooth', block:'nearest'});
});
