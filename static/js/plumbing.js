
var SERVICES=[
 {name:"Leak repair",img:"../static/img/8685611136cd.svg",alt:"Plumber repairing drain pipes beneath a sink",desc:"Dripping joints, pinhole leaks, and mystery water stains found and fixed before they become floor damage.",signs:"Water stains, musty smell, rising water bill",range:"$149 – $450",low:149,high:450,icon:'<path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3z"/>'},
 {name:"Drain cleaning",img:"../static/img/b4d05453c4ac.svg",alt:"Plumber clearing a clogged drain under a kitchen sink",desc:"Slow sinks, gurgling toilets, and full backups cleared with the right tool for the clog — not just a plunger and hope.",signs:"Slow drains, gurgling, sewer smell",range:"$129 – $375",low:129,high:375,icon:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/>'},
 {name:"Water heaters",img:"../static/img/0d21ed5f23f7.svg",alt:"Plumber installing a tank water heater with copper piping",desc:"Repair, replacement, and tankless upgrades sized for your household, so showers stay hot back-to-back.",signs:"Rusty water, rumbling tank, lukewarm showers",range:"$450 – $2,400",low:450,high:2400,icon:'<rect x="7" y="3" width="10" height="18" rx="4"/><path d="M12 8c1.2 1.4 2 2.6 2 3.6a2 2 0 1 1-4 0C10 10.6 10.8 9.4 12 8z"/>'},
 {name:"Emergency plumbing",desc:"Burst pipes, overflowing toilets, and sewer backups handled same-day, with the water stopped first and the fix quoted before it starts.",signs:"Standing water, no water at all, sewage backup",range:"$199 – $750",low:199,high:750,icon:'<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>'},
 {name:"Toilets & fixtures",desc:"Running toilets, wobbly seats, new faucets, and shower valves installed cleanly and tested before we leave.",signs:"Running water sounds, drips, low pressure",range:"$129 – $550",low:129,high:550,icon:'<path d="M5 4h9v6H5zM7 10v3a5 5 0 0 0 5 5h1M6 21h9M12 18v3"/>'},
 {name:"Repiping & remodels",desc:"Whole-home repipes and bathroom rough-ins planned around your schedule, with drywall-friendly access wherever possible.",signs:"Galvanized pipes, remodel plans, repeat leaks",range:"Quoted per project",low:null,high:null,icon:'<path d="M4 20V9a5 5 0 0 1 5-5h11M4 14h7a5 5 0 0 1 5 5v1M2 20h4M14 20h4"/>'}
];
var state={service:"Leak repair",urgency:"This week"};
function $(id){return document.getElementById(id)}
function svc(name){for(var i=0;i<SERVICES.length;i++)if(SERVICES[i].name===name)return SERVICES[i];return SERVICES[0]}

var grid=$("serviceGrid"),priceRows=$("priceRows"),chips=$("serviceChips");
SERVICES.forEach(function(s){
  var card=document.createElement("article");card.className="card";
  card.innerHTML=(s.img?'<img src="'+s.img+'" alt="'+s.alt+'" loading="lazy">':'')+
   '<div class="body"><div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s.icon+'</svg></div>'+
   '<h3>'+s.name+'</h3><p>'+s.desc+'</p><p class="signs"><b>Watch for:</b> '+s.signs+'</p>'+
   '<div class="foot"><span class="range">Sample range*<b>'+s.range+'</b></span><button type="button" class="pick">Get quote</button></div></div>';
  card.querySelector(".pick").addEventListener("click",function(){pickService(s.name);document.getElementById("quote").scrollIntoView({behavior:"smooth"})});
  grid.appendChild(card);
  var tr=document.createElement("tr");tr.innerHTML="<td>"+s.name+"</td><td>"+s.range+"</td>";priceRows.appendChild(tr);
  var chip=document.createElement("button");chip.type="button";chip.className="chip";chip.textContent=s.name;chip.setAttribute("aria-pressed",s.name===state.service?"true":"false");
  chip.addEventListener("click",function(){pickService(s.name)});
  chips.appendChild(chip);
});
function pickService(name){
  state.service=name;
  Array.prototype.forEach.call(chips.children,function(c){c.setAttribute("aria-pressed",c.textContent===name?"true":"false")});
  update();
}
Array.prototype.forEach.call($("urgencyChips").children,function(c){
  c.addEventListener("click",function(){
    state.urgency=c.getAttribute("data-v");
    Array.prototype.forEach.call($("urgencyChips").children,function(x){x.setAttribute("aria-pressed",x===c?"true":"false")});
    update();
  });
});
document.querySelectorAll("[data-pick]").forEach(function(el){
  el.addEventListener("click",function(){
    pickService(el.getAttribute("data-pick"));
    var u=el.getAttribute("data-urgency");
    Array.prototype.forEach.call($("urgencyChips").children,function(x){
      var on=x.getAttribute("data-v")===u;x.setAttribute("aria-pressed",on?"true":"false");if(on)state.urgency=u;
    });
    update();
  });
});
["prop","window"].forEach(function(id){$(id).addEventListener("change",update)});
function update(){
  var s=svc(state.service);
  $("sService").textContent=s.name;
  $("sUrgency").textContent=state.urgency;
  $("sProp").textContent=$("prop").value;
  $("sWindow").textContent=$("window").value;
  if(s.low===null){$("sRange").textContent="Quoted per project";$("sRangeNote").textContent="Bigger jobs get a written, line-by-line quote after a walkthrough."}
  else{
    var lo=s.low,hi=s.high,note="Final quote confirmed on site before work starts.";
    if(state.urgency.indexOf("Emergency")===0){lo=Math.round(lo*1.25);hi=Math.round(hi*1.25);note="Includes a sample emergency-call adjustment. Final quote confirmed on site."}
    $("sRange").textContent="$"+lo.toLocaleString()+" – $"+hi.toLocaleString();
    $("sRangeNote").textContent=note;
  }
}
function summaryText(){
  var lines=["Quote request (demo — BluePipe sample)","Service: "+state.service,"Urgency: "+state.urgency,
   "Property: "+$("prop").value,"Preferred window: "+$("window").value,"Sample range: "+$("sRange").textContent];
  if($("details").value.trim())lines.push("Details: "+$("details").value.trim());
  if($("name").value.trim())lines.push("Name: "+$("name").value.trim());
  if($("phone").value.trim())lines.push("Phone: "+$("phone").value.trim());
  return lines.join("\n");
}
$("quoteForm").addEventListener("submit",function(e){
  e.preventDefault();update();
  var msg=$("sentMsg");msg.style.display="block";
  msg.textContent="✓ Request built for "+state.service.toLowerCase()+" ("+state.urgency.toLowerCase()+"). On a live site, this would text the company instantly. In this demo, nothing was sent.";
  msg.scrollIntoView({behavior:"smooth",block:"nearest"});
});
$("copyBtn").addEventListener("click",function(){
  var btn=this;
  function done(){btn.textContent="Copied ✓";setTimeout(function(){btn.textContent="Copy request summary"},2000)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(summaryText()).then(done,function(){fallback()})}
  else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=summaryText();document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done()}catch(err){btn.textContent="Copy not available here"}
    document.body.removeChild(ta);
  }
});
$("zipBtn").addEventListener("click",function(){
  var z=$("zip").value.trim(),r=$("zipResult");
  if(!/^\d{5}$/.test(z)){r.innerHTML="Enter a 5-digit ZIP code to try the check.";return}
  r.innerHTML="<b>✓ "+z+" — covered in this demo.</b> On a live site, the owner's real ZIP list decides this answer, and uncovered areas get a polite referral message instead.";
});
$("zip").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("zipBtn").click()}});
update();
