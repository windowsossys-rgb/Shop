(function(){
  "use strict";
  var money = function(n){ return "$" + n.toLocaleString("en-US"); };
  var esc = function(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); };
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function sampleBtn(s, cls, style){
    return '<button type="button" class="btn ' + cls + '"' + (style ? ' style="' + style + '"' : '')
      + ' data-open-sample="' + s.slug + '" aria-haspopup="dialog">'
      + 'View sample ' + arrow + '</button>';
  }

  /* ---------------- Data: ten concept samples ---------------- */
  var SAMPLES = [
    { slug:"ember-and-oak", name:"Ember & Oak", industry:"Restaurant", key:"restaurant",
      domain:"emberandoak.example", eyebrow:"Wood-fired kitchen", tagline:"Cooked over fire. Served like family.",
      desc:"A warm, editorial site for a wood-fired restaurant — built to make people hungry, then make reserving effortless.",
      bg:"linear-gradient(160deg,#1a120b,#3a2413 60%,#572f16)", fg:"#f7ead9", sub:"#e6d5bd", accent:"#e8b877",
      fillBg:"#e8b877", fillFg:"#2a1a0c", line:"rgba(247,234,217,.55)", serif:true,
      btns:["Book a table","View menu"],
      rows:[["Charred Short Rib","$28","Smoked jus, ember onions"],["Cedar-Plank Salmon","$26","Miso glaze, charred lemon"]],
      features:[["Filterable menu","Guests browse by course and dietary needs — no PDF menus."],
        ["Table booking flow","A short reservation flow designed to finish on a phone."],
        ["Atmosphere-first design","Colors and type that sell the room before the first bite."]],
      tags:["Filterable menu","Reservations","Hours & map"],
      palette:[["#1a120b","Charcoal brown"],["#572f16","Ember"],["#e8b877","Brass"],["#f7ead9","Cream"]],
      paletteLabel:"Charcoal, ember & brass",
      pages:["Home","Menu","Reservations","Private dining","Visit us"],
      proof:"Swap in your name, menu, and photos, and this structure is ready for your dining room." },
    { slug:"bluepipe-plumbing", name:"BluePipe Plumbing Co.", industry:"Plumbing", key:"plumbing",
      domain:"bluepipe.example", eyebrow:"Plumbing · Emergency slots daily", tagline:"A leak shouldn't wait. Neither should you.",
      desc:"A teal-and-copper site for a plumbing company — built for the homeowner searching at 11 p.m. with water on the floor.",
      bg:"linear-gradient(155deg,#06333d,#0b5a6b 62%,#0e7c8c)", fg:"#eaf7f9", sub:"#cfe9ee", accent:"#f0b27a",
      fillBg:"#d97742", fillFg:"#ffffff", line:"rgba(234,247,249,.55)",
      btns:["Request emergency help","See sample prices"],
      rows:[["Emergency visit","from $149*","Sample price range, shown up front"],["Drain clearing","sample range","Warning signs + a clear next step"]],
      features:[["Emergency section","Help-first steps for a panicked homeowner, then one clear call to action."],
        ["Services with sample price ranges","Six services that name the warning signs and show a range — no hiding prices."],
        ["Quote builder + ZIP check","Visitors build a quote request and check the service area in seconds."]],
      tags:["Emergency help","Price ranges","Quote builder","ZIP check"],
      palette:[["#06333d","Deep teal"],["#0e7c8c","Pipe blue"],["#d97742","Copper"],["#eaf7f9","Mist"]],
      paletteLabel:"Teal & copper",
      pages:["Home","Emergency","Services","Pricing","Service area","Request a quote"],
      proof:"One emergency job can pay for the whole site — this design is built to win that call." },
    { slug:"northline-electric", name:"Northline Electric Co.", industry:"Electrical", key:"electrical",
      domain:"northline.example", eyebrow:"Electrical contractor", tagline:"Power problems? Fixed right, priced up front.",
      desc:"A charcoal-and-amber site for an electrical contractor — built to look as precise and trustworthy as the work itself.",
      bg:"linear-gradient(155deg,#14171c,#232830 62%,#31363f)", fg:"#f4f5f7", sub:"#c9ced8", accent:"#ffb81c",
      fillBg:"#ffb81c", fillFg:"#171a1f", line:"rgba(244,245,247,.5)",
      btns:["Request a quote","Explore services"],
      rows:[["Panel upgrades","sample range","Capacity for EV chargers & more"],["EV charger install","sample range","Home charging, done to code"]],
      features:[["Services explorer","Panel upgrades, EV chargers, lighting, and more — tap to compare."],
        ["Sample price ranges","Up-front ranges that build trust before the first call."],
        ["Quote-request builder","A guided request that tells the electrician exactly what the job needs."]],
      tags:["Services explorer","Price ranges","Quote builder"],
      palette:[["#14171c","Charcoal"],["#31363f","Slate"],["#ffb81c","Amber"],["#f4f5f7","White"]],
      paletteLabel:"Charcoal & amber",
      pages:["Home","Services","Pricing","Safety","Request a quote"],
      proof:"When a panel dies, homeowners pick whoever looks credible first — this site makes sure that's you." },
    { slug:"redline-barber", name:"Redline Barber Co.", industry:"Barber", key:"barber",
      domain:"redlinebarber.example", eyebrow:"Barbershop · Walk-ins welcome", tagline:"Sharp cuts. No waiting around.",
      desc:"A black, red, and brass site for a barbershop — built to fill chairs and turn walk-ins into regulars.",
      bg:"linear-gradient(155deg,#0b0b0d,#1a1a1e 60%,#2a1718)", fg:"#f5f0e8", sub:"#d8d2c6", accent:"#c9a15a",
      fillBg:"#c1272d", fillFg:"#ffffff", line:"rgba(201,161,90,.7)",
      btns:["Book a chair","See prices"],
      rows:[["Skin fade","$35*","Sample price, shown before booking"],["Hot towel shave","$30*","Pick your barber, pick your time"]],
      features:[["Services & prices up front","Every cut and shave priced clearly — no guessing, no awkward asks."],
        ["Barber profiles","Clients find their barber and book with the person they trust."],
        ["Booking flow","Service, barber, and time in a few taps from a phone."]],
      tags:["Price list","Barber profiles","Online booking"],
      palette:[["#0b0b0d","Black"],["#c1272d","Redline red"],["#c9a15a","Brass"],["#f5f0e8","Bone"]],
      paletteLabel:"Black, red & brass",
      pages:["Home","Services & prices","Barbers","Gallery","Book a chair"],
      proof:"A client who books online comes back on schedule — this site makes rebooking the easy choice." },
    { slug:"juniper-and-steam", name:"Juniper & Steam", industry:"Café", key:"cafe",
      domain:"juniperandsteam.example", eyebrow:"Café & bakery", tagline:"Slow mornings, strong coffee.",
      desc:"A forest-green and caramel site for a café — built for the morning rush and the regulars who fuel it.",
      bg:"linear-gradient(155deg,#12291c,#1d4530 62%,#2c5c3e)", fg:"#f3ecdd", sub:"#d9e4d2", accent:"#e0aa6e",
      fillBg:"#c98a4b", fillFg:"#231407", line:"rgba(243,236,221,.55)",
      btns:["Order ahead","View menu"],
      rows:[["Juniper latte","$5.50*","Sample menu price"],["Cardamom bun","$4.75*","Baked fresh, listed daily"]],
      features:[["Filterable menu","Drinks, bakes, and dietary options — easy to scan in line."],
        ["Order-ahead preview","Regulars order before they arrive and skip the counter wait."],
        ["Hours & daily specials","The two things café customers check most, impossible to miss."]],
      tags:["Filterable menu","Order ahead","Daily specials"],
      palette:[["#12291c","Forest"],["#2c5c3e","Juniper"],["#c98a4b","Caramel"],["#f3ecdd","Cream"]],
      paletteLabel:"Forest green & caramel",
      pages:["Home","Menu","Order ahead","Our story","Visit us"],
      proof:"The café people can order from on the way is the café they choose every morning." },
    { slug:"fernwood-dental", name:"Fernwood Dental", industry:"Dentist", key:"dentist",
      domain:"fernwooddental.example", eyebrow:"Dental studio", tagline:"Gentle dentistry, clear next steps.",
      desc:"A calm teal-and-mint site for a dental practice — built to make nervous patients feel at ease before they ever sit in the chair.",
      bg:"linear-gradient(155deg,#eaf8f3,#d3f0e4 62%,#b9e6d8)", fg:"#0d3b36", sub:"#335f57", accent:"#0e7c6b",
      fillBg:"#0e7c6b", fillFg:"#ffffff", line:"rgba(13,59,54,.45)",
      btns:["Request an appointment","Explore services"],
      rows:[["Cleaning & exam","sample range","What to expect, step by step"],["Teeth whitening","sample range","Options explained in plain words"]],
      features:[["Services explorer","Cleanings to whitening, explained without the jargon."],
        ["New-patient info","First-visit expectations, forms, and insurance basics in one place."],
        ["Appointment requests","A short request flow patients can finish after hours."]],
      tags:["Services explorer","New patients","Appointment requests"],
      palette:[["#0d3b36","Deep teal"],["#0e7c6b","Fern"],["#b9e6d8","Mint"],["#eaf8f3","Mist"]],
      paletteLabel:"Teal & mint",
      pages:["Home","Services","New patients","Insurance","Request appointment"],
      proof:"Patients pick the practice that feels calm and clear online — this design earns that first call." },
    { slug:"ascend-tutoring", name:"Ascend Tutoring Co.", industry:"Tutoring", key:"tutoring",
      domain:"ascendtutoring.example", eyebrow:"Tutoring · All grade levels", tagline:"Confidence, one session at a time.",
      desc:"A plum, coral, and yellow site for a tutoring company — built to help parents find the right help without the overwhelm.",
      bg:"linear-gradient(155deg,#2a1847,#47246e 62%,#5c2a72)", fg:"#fdf6ec", sub:"#e6dcf5", accent:"#ffd166",
      fillBg:"#ff7a66", fillFg:"#33100a", line:"rgba(255,209,102,.7)",
      btns:["Book a free session","Find your plan"],
      rows:[["Math tutoring","sample plan","Matched to grade and goals"],["Reading & writing","sample plan","Progress parents can see"]],
      features:[["Plan finder","A few quick questions point families to the right plan."],
        ["Subjects by grade","Parents see exactly what's offered for their child's level."],
        ["Free-session booking","A no-pressure first step that turns interest into a meeting."]],
      tags:["Plan finder","Subjects by grade","Free session"],
      palette:[["#2a1847","Plum"],["#5c2a72","Violet"],["#ff7a66","Coral"],["#ffd166","Yellow"]],
      paletteLabel:"Plum, coral & yellow",
      pages:["Home","Subjects","Plans","Tutors","Book free session"],
      proof:"Parents enroll with the tutor who makes the first step feel easy — that's what this site does." },
    { slug:"ironpulse-fitness", name:"IronPulse Fitness", industry:"Gym", key:"gym",
      domain:"ironpulse.example", eyebrow:"Gym · First workout free", tagline:"Train hard. Start free.",
      desc:"A black-and-volt-lime site for a gym — built to turn “I should join” into a first workout this week.",
      bg:"linear-gradient(155deg,#07090a,#12161a 62%,#1b2118)", fg:"#f4f7ec", sub:"#ccd6c0", accent:"#b8e62e",
      fillBg:"#b8e62e", fillFg:"#141a05", line:"rgba(244,247,236,.5)",
      btns:["Start free trial","See classes"],
      rows:[["Membership","sample pricing","Plans compared side by side"],["Strength class","sample schedule","Times that fit real life"]],
      features:[["Membership pricing","Clear plans with no fine-print surprises."],
        ["Class schedule","Members check times at a glance, right from their phone."],
        ["Free-trial signup","The lowest-friction first step a gym can offer."]],
      tags:["Membership pricing","Class schedule","Free trial"],
      palette:[["#07090a","Black"],["#1b2118","Iron"],["#b8e62e","Volt lime"],["#f4f7ec","White"]],
      paletteLabel:"Black & volt lime",
      pages:["Home","Membership","Classes","Trainers","Free trial"],
      proof:"Every free trial booked online is a member you didn't have to chase — this site books them for you." },
    { slug:"lumiere-hair", name:"Lumière Hair Atelier", industry:"Salon", key:"salon",
      domain:"lumierehair.example", eyebrow:"Hair atelier", tagline:"Hair that feels like you, only more so.",
      desc:"A plum-and-rose site for a hair salon — built to show off the work and fill the appointment book.",
      bg:"linear-gradient(155deg,#33132b,#5c2148 62%,#7c2d55)", fg:"#fbeef3", sub:"#efd3de", accent:"#f2b8c6",
      fillBg:"#e88ca7", fillFg:"#38101f", line:"rgba(251,238,243,.55)", serif:true,
      btns:["Book an appointment","View services"],
      rows:[["Balayage","sample range","Color services, priced clearly"],["Cut & finish","sample range","Choose your stylist"]],
      features:[["Services & pricing","Cuts, color, and treatments with clear starting prices."],
        ["Stylists & gallery","Clients see real results and pick the stylist behind them."],
        ["Booking flow","Service, stylist, and time booked in a few taps."]],
      tags:["Services & pricing","Gallery","Online booking"],
      palette:[["#33132b","Plum"],["#7c2d55","Berry"],["#e88ca7","Rose"],["#fbeef3","Blush"]],
      paletteLabel:"Plum & rose",
      pages:["Home","Services","Stylists","Gallery","Book"],
      proof:"Great hair sells itself when people can see it — this site puts your best work front and center." },
    { slug:"willow-and-main", name:"Willow & Main", industry:"Shop", key:"shop",
      domain:"willowandmain.example", eyebrow:"Gift & home goods", tagline:"Thoughtful gifts, close to home.",
      desc:"A forest-green and clay site for a gift & home-goods shop — built to bring browsers through the door.",
      bg:"linear-gradient(155deg,#1f3327,#33513d 62%,#47624c)", fg:"#f7f1e5", sub:"#dde5d3", accent:"#e2a37c",
      fillBg:"#c96f4a", fillFg:"#ffffff", line:"rgba(247,241,229,.55)", serif:true,
      btns:["Find a gift","Reserve for pickup"],
      rows:[["Handmade ceramic vase","sample price","Local makers, featured weekly"],["Washed linen throw","sample price","Reserve online, pick up in store"]],
      features:[["Product catalog","Seasonal picks and local makers, easy to browse on a phone."],
        ["Gift finder","Answer two questions, get gift ideas that actually fit."],
        ["Reserve for pickup","Shoppers claim an item online and collect it in store."]],
      tags:["Product catalog","Gift finder","Reserve for pickup"],
      palette:[["#1f3327","Forest"],["#47624c","Willow"],["#c96f4a","Clay"],["#f7f1e5","Linen"]],
      paletteLabel:"Forest green & clay",
      pages:["Home","Shop","Gift finder","Local makers","Visit us"],
      proof:"A reserved item is a customer already on their way — this site turns browsing into foot traffic." }
  ];

  var SERVICES = [
    { title:"New websites", from:"Starting at $399",
      icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10.5 6.5h.01"/></svg>',
      desc:"A complete site from scratch — home, services or menu, about, and contact — designed around your business and built to load fast on any phone.",
      chips:["Custom design","Mobile-first","Maps & hours","Contact forms"] },
    { title:"Website redesigns", from:"Starting at $499",
      icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/></svg>',
      desc:"Already have a site that looks dated or breaks on phones? I'll rebuild it with a modern look, clearer pages, and the details customers actually look for.",
      chips:["Modern refresh","Faster pages","Clearer menus & pricing","Photo updates"] },
    { title:"Booking & contact tools", from:"Add-on from $149",
      icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 16l2 2 4-4"/></svg>',
      desc:"The features that turn a visit into a customer: table or appointment booking, quote requests, click-to-call, and directions — right where people expect them.",
      chips:["Online booking","Quote requests","Click-to-call","Review links"] },
    { title:"Monthly care & updates", from:"$99–$199 / month",
      icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z"/></svg>',
      desc:"Menus change, hours change, photos get old. I keep your site current so you never have to think about it — just send me the update.",
      chips:["Content updates","New photos & offers","Small fixes","Priority help"] }
  ];

  /* ---------------- Render helpers ---------------- */
  function previewHTML(s){
    return '<div class="browser" aria-label="Preview of the ' + esc(s.name) + ' concept website">'
      + '<div class="browser-bar" aria-hidden="true">'
      + '<span class="dot" style="background:#ff5f57"></span><span class="dot" style="background:#febc2e"></span><span class="dot" style="background:#28c840"></span>'
      + '<span class="url">' + esc(s.domain) + ' — concept sample</span></div>'
      + '<div class="preview" style="background:' + s.bg + ';color:' + s.fg + '">'
      + '<p class="p-eyebrow" style="color:' + s.accent + '">' + esc(s.eyebrow) + '</p>'
      + '<h3' + (s.serif ? ' style="font-family:Georgia,serif;font-weight:600"' : '') + '>' + esc(s.name) + '</h3>'
      + '<p style="color:' + s.sub + '">' + esc(s.tagline) + '</p>'
      + '<div class="preview-btns"><span style="background:' + s.fillBg + ';color:' + s.fillFg + '">' + esc(s.btns[0]) + '</span>'
      + '<span style="border:1px solid ' + s.line + ';color:' + s.fg + '">' + esc(s.btns[1]) + '</span></div>'
      + '</div>'
      + '<div class="preview-rows" aria-hidden="true">'
      + s.rows.map(function(r){ return '<div class="dish"><b>' + esc(r[0]) + ' <i>' + esc(r[1]) + '</i></b><span>' + esc(r[2]) + '</span></div>'; }).join("")
      + '</div></div>';
  }
  function cardHTML(s){
    return '<article class="sample-card reveal" data-industry="' + s.key + '">'
      + previewHTML(s)
      + '<div class="sample-body">'
      + '<div class="sample-meta"><span class="industry-chip">' + esc(s.industry) + '</span>'
      + '<span class="concept-chip">Concept sample</span></div>'
      + '<h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p>'
      + '<div class="tag-row">' + s.tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join("") + '</div>'
      + '<div class="palette" aria-label="Color palette: ' + esc(s.paletteLabel) + '">'
      + s.palette.map(function(c){ return '<i style="background:' + c[0] + '"></i>'; }).join("")
      + '<span>' + esc(s.paletteLabel) + '</span></div>'
      + '<div class="card-link">' + sampleBtn(s, "btn-primary")
      + '<a class="case-link" href="#/work/' + s.slug + '">View case study ' + arrow + '</a></div>'
      + '</div></article>';
  }
  function serviceHTML(s){
    return '<article class="service-card reveal"><div class="icon">' + s.icon + '</div>'
      + '<h3>' + esc(s.title) + '</h3><p class="from">' + esc(s.from) + '</p><p>' + esc(s.desc) + '</p>'
      + '<ul>' + s.chips.map(function(c){ return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></article>';
  }

  document.getElementById("featuredGrid").innerHTML =
    [SAMPLES[0], SAMPLES[3], SAMPLES[7]].map(cardHTML).join("");
  document.getElementById("workGrid").innerHTML = SAMPLES.map(cardHTML).join("");
  document.getElementById("homeServices").innerHTML = SERVICES.map(serviceHTML).join("");
  document.getElementById("servicesGrid").innerHTML = SERVICES.map(serviceHTML).join("");

  /* ---------------- Portfolio filter ---------------- */
  var filtersEl = document.getElementById("workFilters");
  var filterCount = document.getElementById("filterCount");
  var filterDefs = [{key:"all", label:"All 10 samples"}].concat(
    SAMPLES.map(function(s){ return {key:s.key, label:s.industry}; }));
  filtersEl.innerHTML = filterDefs.map(function(f, i){
    return '<button class="work-filter" data-filter="' + f.key + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + '</button>';
  }).join("");
  function applyFilter(key){
    var shown = 0;
    document.querySelectorAll("#workGrid .sample-card").forEach(function(card){
      var show = key === "all" || card.getAttribute("data-industry") === key;
      card.hidden = !show;
      if (show){ shown++; card.classList.add("in"); }
    });
    filterCount.textContent = key === "all"
      ? "Showing all 10 concept samples."
      : "Showing " + shown + " concept sample" + (shown === 1 ? "" : "s") + " — tap “All 10 samples” to see the full portfolio.";
  }
  filtersEl.addEventListener("click", function(e){
    var btn = e.target.closest(".work-filter");
    if (!btn) return;
    filtersEl.querySelectorAll(".work-filter").forEach(function(b){ b.setAttribute("aria-pressed","false"); });
    btn.setAttribute("aria-pressed","true");
    applyFilter(btn.getAttribute("data-filter"));
  });
  applyFilter("all");

  /* ---------------- Sample detail page ---------------- */
  function renderSample(s){
    var idx = SAMPLES.indexOf(s);
    var prev = SAMPLES[(idx + SAMPLES.length - 1) % SAMPLES.length];
    var next = SAMPLES[(idx + 1) % SAMPLES.length];
    document.getElementById("sampleDetail").innerHTML =
      '<div class="detail-hero" style="background:' + s.bg + ';color:' + s.fg + '"><div class="wrap">'
      + '<p class="crumbs"><a href="#/work">← All samples</a> &nbsp;/&nbsp; ' + esc(s.industry) + ' · Concept sample</p>'
      + '<p class="p-eyebrow" style="color:' + s.accent + '">' + esc(s.eyebrow) + '</p>'
      + '<h1' + (s.serif ? ' style="font-family:Georgia,serif;font-weight:600"' : '') + '>' + esc(s.name) + '</h1>'
      + '<p class="lede" style="color:' + s.sub + '">' + esc(s.tagline) + ' ' + esc(s.desc) + '</p>'
      + '<div class="cta-actions">' + sampleBtn(s, "", 'background:' + s.fillBg + ';color:' + s.fillFg)
      + '<a class="btn" style="border-color:' + s.line + ';color:' + s.fg + '" href="#/contact">I want a site like this</a>'
      + '<a class="btn" style="border-color:' + s.line + ';color:' + s.fg + '" href="#/pricing">See starter pricing</a></div>'
      + '</div></div>'
      + '<section><div class="wrap detail-grid"><div>'
      + '<div class="sec-head" style="margin-bottom:1.8rem"><p class="eyebrow">Case study</p>'
      + '<h2>What this concept demonstrates</h2>'
      + '<p class="lede">Designed and built by Nirav Web Studio as a concept sample — not a paying client. Prices shown are illustrative and would be set by the owner on a real site.</p></div>'
      + '<ul class="feature-list">'
      + s.features.map(function(f){
          return '<li><span class="tick">✓</span><div><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div></li>';
        }).join("")
      + '</ul>'
      + '<p class="honest-note" style="margin-top:2rem"><b>For owners:</b> ' + esc(s.proof) + '</p>'
      + '</div><div>'
      + previewHTML(s)
      + '<div class="detail-side" style="margin-top:1.4rem">'
      + '<h3>Pages in this concept</h3><ul class="page-list">'
      + s.pages.map(function(p){ return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>'
      + '<h3>Color palette</h3><div class="swatch-row">'
      + s.palette.map(function(c){
          return '<div class="swatch"><i style="background:' + c[0] + '"></i>' + esc(c[1]) + '</div>';
        }).join("")
      + '</div>'
      + '<h3>Key features</h3><div class="tag-row" style="margin-top:0">'
      + s.tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join("") + '</div>'
      + '</div></div></div>'
      + '<div class="wrap"><nav class="detail-nav" aria-label="More samples">'
      + '<a href="#/work/' + prev.slug + '"><small>← Previous sample</small>' + esc(prev.name) + '</a>'
      + '<a href="#/work/' + next.slug + '" style="text-align:right"><small>Next sample →</small>' + esc(next.name) + '</a>'
      + '</nav></div></section>';
  }

  /* ---------------- Embedded sample viewer ----------------
     Opens a sample's raw HTML (window.SAMPLE_HTML) in an iframe below
     the studio nav bar, so visitors never leave the portfolio. */
  var viewer = document.getElementById("sampleViewer");
  var viewerFrame = document.getElementById("viewerFrame");
  var viewerTitle = document.getElementById("viewerTitle");
  var viewerClose = document.getElementById("viewerClose");
  var headerEl = document.querySelector("header");
  var viewerReturn = null;   /* button to refocus on close */
  var viewerScrollY = 0;     /* portfolio scroll position to restore */
  function sizeViewer(){
    if (viewer.classList.contains("open"))
      viewer.style.top = headerEl.offsetHeight + "px";
  }
  window.addEventListener("resize", sizeViewer);
  function openSample(slug, trigger){
    var s = SAMPLES.filter(function(x){ return x.slug === slug; })[0];
    var raw = window.SAMPLE_HTML && window.SAMPLE_HTML[slug];
    if (!s || !raw) return;
    viewerReturn = trigger || null;
    viewerScrollY = window.scrollY;
    viewerTitle.textContent = s.name + " — " + s.industry;
    viewerFrame.title = s.name + " concept sample website";
    viewer.classList.add("open");
    document.body.classList.add("viewer-open");
    sizeViewer();
    viewerFrame.srcdoc = raw;   /* lazy: sample loads only when opened */
    viewerClose.focus();
  }
  function closeSample(){
    if (!viewer.classList.contains("open")) return;
    viewer.classList.remove("open");
    document.body.classList.remove("viewer-open");
    viewerFrame.removeAttribute("srcdoc");
    viewerFrame.src = "about:blank";
    window.scrollTo(0, viewerScrollY);
    if (viewerReturn) viewerReturn.focus();
    viewerReturn = null;
  }
  viewerClose.addEventListener("click", closeSample);
  /* Escape should also work after clicking inside the sample itself */
  viewerFrame.addEventListener("load", function(){
    try {
      viewerFrame.contentDocument.addEventListener("keydown", function(e){
        if (e.key === "Escape") closeSample();
      });
    } catch (err) { /* X button still closes */ }
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") closeSample();
  });
  document.addEventListener("click", function(e){
    var btn = e.target.closest("[data-open-sample]");
    if (btn) openSample(btn.getAttribute("data-open-sample"), btn);
  });

  /* ---------------- Router ---------------- */
  var PAGES = ["home","work","services","pricing","about","contact"];
  var TITLES = {
    home:"Nirav Web Studio — Websites for Local Businesses",
    work:"Work & Portfolio — Nirav Web Studio",
    services:"Services — Nirav Web Studio",
    pricing:"Pricing — Nirav Web Studio",
    about:"About — Nirav Web Studio",
    contact:"Start a Project — Nirav Web Studio"
  };
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  function closeMenu(){
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded","false");
    menuBtn.textContent = "☰";
  }
  menuBtn.addEventListener("click", function(){
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "✕" : "☰";
  });

  function route(){
    closeSample();
    var hash = window.location.hash || "#/home";
    /* Legacy single-page anchors */
    var legacy = {"#top":"#/home","#services":"#/services","#work":"#/work","#pricing":"#/pricing",
      "#about":"#/about","#faq":"#/about","#contact":"#/contact","#process":"#/services"};
    if (legacy[hash]){ window.location.replace(legacy[hash]); return; }
    var parts = hash.replace(/^#\//,"").split("/");
    var page = parts[0] || "home";
    var sample = null;
    if (page === "work" && parts[1]){
      sample = SAMPLES.filter(function(s){ return s.slug === parts[1]; })[0] || null;
      if (sample) renderSample(sample); else page = "work";
    }
    if (PAGES.indexOf(page) === -1) page = "home";
    var active = sample ? "sample" : page;
    document.querySelectorAll(".page").forEach(function(el){
      el.classList.toggle("active", el.getAttribute("data-page") === active);
    });
    var navKey = sample ? "work" : page;
    document.querySelectorAll("[data-nav]").forEach(function(a){
      if (a.getAttribute("data-nav") === navKey) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    document.title = sample
      ? sample.name + " (" + sample.industry + " concept) — Nirav Web Studio"
      : TITLES[page];
    closeMenu();
    window.scrollTo(0, 0);
    observeReveals();
  }
  window.addEventListener("hashchange", route);

  /* ---------------- Reveal on scroll ---------------- */
  var io = null;
  if ("IntersectionObserver" in window){
    io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
  }
  function observeReveals(){
    document.querySelectorAll(".page.active .reveal:not(.in)").forEach(function(el){
      if (io) io.observe(el); else el.classList.add("in");
    });
  }

  /* ---------------- Estimator (Pricing page) ---------------- */
  var state = { pkgName:"Launch Site", pkg:399, extras:0, monthly:0 };
  function renderEst(){
    document.getElementById("estPkgName").textContent = state.pkgName;
    document.getElementById("estPkgPrice").textContent = money(state.pkg);
    document.getElementById("estExtras").textContent = money(state.extras);
    document.getElementById("estTotal").textContent = money(state.pkg + state.extras);
    document.getElementById("estMonthly").textContent = money(state.monthly) + "/mo";
  }
  function singleSelect(rowId, apply){
    var row = document.getElementById(rowId);
    row.addEventListener("click", function(e){
      var btn = e.target.closest(".pill");
      if (!btn) return;
      row.querySelectorAll(".pill").forEach(function(p){ p.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      apply(btn);
      renderEst();
    });
  }
  singleSelect("pkgRow", function(btn){
    state.pkgName = btn.getAttribute("data-name");
    state.pkg = parseInt(btn.getAttribute("data-price"), 10);
  });
  singleSelect("careRow", function(btn){
    state.monthly = parseInt(btn.getAttribute("data-price"), 10);
  });
  document.getElementById("extraRow").addEventListener("click", function(e){
    var btn = e.target.closest(".pill");
    if (!btn) return;
    var on = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", on ? "false" : "true");
    var price = parseInt(btn.getAttribute("data-price"), 10);
    state.extras += on ? -price : price;
    renderEst();
  });
  renderEst();

  /* ---------------- Brief builder (Contact page) ---------------- */
  var planSelect = document.getElementById("fPlan");
  document.querySelectorAll("[data-plan]").forEach(function(a){
    a.addEventListener("click", function(){
      var want = a.getAttribute("data-plan");
      for (var i = 0; i < planSelect.options.length; i++){
        if (planSelect.options[i].text === want){ planSelect.selectedIndex = i; break; }
      }
      updateBrief();
    });
  });
  var fields = ["fName","fBiz","fType","fPlan","fMsg"].map(function(id){ return document.getElementById(id); });
  var out = document.getElementById("briefOut");
  function val(id, fallback){
    var v = document.getElementById(id).value.trim();
    return v || fallback;
  }
  function updateBrief(){
    out.textContent =
      "Hi Nirav! I'd like to talk about a website.\n" +
      "Name: " + val("fName","(your name)") + "\n" +
      "Business: " + val("fBiz","(business name)") + " — " + val("fType","") + "\n" +
      "Interested in: " + val("fPlan","") + "\n" +
      "What I need: " + val("fMsg","(tell Nirav what your site should do)");
  }
  fields.forEach(function(f){ f.addEventListener("input", updateBrief); f.addEventListener("change", updateBrief); });
  updateBrief();

  var copyBtn = document.getElementById("copyBtn");
  var copyMsg = document.getElementById("copyMsg");
  copyBtn.addEventListener("click", function(){
    var text = out.textContent;
    function done(){ copyMsg.textContent = "Copied — send it to Nirav however you like."; }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch(e){ copyMsg.textContent = "Copy didn't work here — select the brief text above and copy it manually."; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  });

  route();
})();
