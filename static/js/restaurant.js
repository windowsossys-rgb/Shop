
(function(){
  "use strict";
  var $ = function(id){ return document.getElementById(id); };

  /* ---------- sample bar + mobile nav ---------- */
  $("dismissBar").addEventListener("click", function(){ $("sampleBar").remove(); });
  var burger = $("burger"), mobileMenu = $("mobileMenu");
  burger.addEventListener("click", function(){
    var open = mobileMenu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.textContent = open ? "×" : "☰";
  });
  mobileMenu.addEventListener("click", function(e){
    if (e.target.tagName === "A") { mobileMenu.classList.remove("open"); burger.textContent = "☰"; }
  });

  /* ---------- hours model ---------- */
  // index = JS day (0 Sun ... 6 Sat); [openHour, closeHour] or null
  var HOURS = [ [16,21], null, [17,22], [17,22], [17,22], [17,23], [17,23] ];
  var DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  function fmtHour(h){
    var suffix = h >= 12 ? "pm" : "am";
    var hr = h % 12; if (hr === 0) hr = 12;
    return hr + suffix;
  }
  function fmtTime(h, m){
    var suffix = h >= 12 ? "PM" : "AM";
    var hr = h % 12; if (hr === 0) hr = 12;
    return hr + ":" + (m < 10 ? "0" : "") + m + " " + suffix;
  }

  /* open-now pill */
  (function(){
    var now = new Date(), today = HOURS[now.getDay()];
    var dot = $("openDot"), text = $("openText");
    var nowH = now.getHours() + now.getMinutes()/60;
    if (today && nowH >= today[0] && nowH < today[1]) {
      text.textContent = "Open now · kitchen until " + fmtHour(today[1]);
    } else {
      dot.classList.add("closed");
      if (today && nowH < today[0]) {
        text.textContent = "Opens today at " + fmtHour(today[0]);
      } else {
        for (var i = 1; i <= 7; i++) {
          var d = (now.getDay() + i) % 7;
          if (HOURS[d]) {
            text.textContent = "Closed now · opens " + (i === 1 ? "tomorrow" : DAY_NAMES[d]) + " at " + fmtHour(HOURS[d][0]);
            break;
          }
        }
      }
    }
  })();

  /* hours list, Monday-first, today highlighted */
  (function(){
    var order = [1,2,3,4,5,6,0], todayIdx = new Date().getDay(), html = "";
    order.forEach(function(d){
      var h = HOURS[d];
      html += '<li class="' + (d === todayIdx ? "today" : "") + '"><span>' + DAY_NAMES[d] +
        (d === todayIdx ? ' <span class="today-tag">· today</span>' : "") + "</span><span>" +
        (h ? fmtHour(h[0]) + " – " + fmtHour(h[1]) : "Closed") + "</span></li>";
    });
    $("hoursList").innerHTML = html;
  })();

  /* ---------- marquee ---------- */
  (function(){
    var words = ["wood-fired everything","seasonal & local","house-baked bread","natural wine","hearth counter seating","kids eat free Sundays"];
    var half = words.map(function(w){ return "<span>" + w + "</span><span><i>✦</i></span>"; }).join("");
    $("marqueeTrack").innerHTML = half + half;
  })();

  /* ---------- menu ---------- */
  var MENU = {
    "Starters": [
      {name:"Ember Flatbread", desc:"Blistered in the coals, whipped ricotta, hot honey, thyme.", price:13, veg:true},
      {name:"Charred Leeks", desc:"Hazelnut romesco, salsa verde, sourdough crisp.", price:14, veg:true, gf:true},
      {name:"Smoked Trout", desc:"Cured in-house, pickled fennel, rye, crème fraîche.", price:17, gf:true},
      {name:"Burrata & Heirloom Tomato", desc:"Basil oil, aged balsamic, grilled bread.", price:16, veg:true, pop:true},
      {name:"Roasted Bone Marrow", desc:"Parsley salad, onion jam, charred toast.", price:18}
    ],
    "Mains": [
      {name:"Oak-Fired Ribeye", desc:"28-day dry-aged, smoked butter, chimichurri, ember potatoes.", price:42, gf:true, pop:true},
      {name:"Cedar Salmon", desc:"Crisp skin, heirloom tomatoes, brown-butter balsamic.", price:34, gf:true},
      {name:"Half Chicken al Mattone", desc:"Brick-pressed over coals, lemon, rosemary jus, polenta.", price:29, gf:true},
      {name:"Mushroom Ragù", desc:"Hand-cut pasta, roasted mushrooms, pecorino, truffle oil.", price:24, veg:true},
      {name:"Cauliflower Steak", desc:"Romesco, almond, chimichurri, crispy capers.", price:23, veg:true, gf:true},
      {name:"Ember Burger", desc:"Dry-aged blend, smoked cheddar, burnt-onion mayo, fries.", price:21, pop:true}
    ],
    "Sides": [
      {name:"Ember Potatoes", desc:"Crushed, crisped in beef fat, rosemary salt.", price:9, gf:true},
      {name:"Charred Broccolini", desc:"Chili, lemon, toasted garlic.", price:10, veg:true, gf:true, hot:true},
      {name:"Little Gem Salad", desc:"Green goddess, sourdough crumbs, herbs.", price:11, veg:true},
      {name:"Mac & Smoked Cheese", desc:"Three cheeses, toasted crumb, chive.", price:12, veg:true, pop:true}
    ],
    "Desserts & Drinks": [
      {name:"Ember Chocolate", desc:"Dark chocolate crémeux, smoked cherries, hazelnut.", price:14, veg:true, pop:true},
      {name:"Burnt Basque Cheesecake", desc:"Caramelized top, macerated plums.", price:13, veg:true},
      {name:"Smoked Old Fashioned", desc:"Applewood smoke, demerara, orange oils.", price:16, gf:true},
      {name:"Garden Spritz (0%)", desc:"Seedlip garden, elderflower, cucumber, soda.", price:10, veg:true, gf:true},
      {name:"House Lemonade", desc:"Charred lemon, honey, mint.", price:7, veg:true, gf:true}
    ]
  };
  var courses = Object.keys(MENU);
  var activeCourse = courses[0], filterVeg = false, filterGf = false;

  var tabsEl = $("menuTabs");
  courses.forEach(function(c){
    var b = document.createElement("button");
    b.className = "tab"; b.type = "button"; b.textContent = c;
    b.setAttribute("role","tab");
    b.setAttribute("aria-selected", c === activeCourse ? "true" : "false");
    b.addEventListener("click", function(){
      activeCourse = c;
      tabsEl.querySelectorAll(".tab").forEach(function(t){ t.setAttribute("aria-selected", t === b ? "true" : "false"); });
      renderMenu();
    });
    tabsEl.appendChild(b);
  });

  function badges(d){
    var out = "";
    if (d.pop) out += '<span class="badge hot">Popular</span>';
    if (d.veg) out += '<span class="badge">Veg</span>';
    if (d.gf)  out += '<span class="badge">GF</span>';
    if (d.hot) out += '<span class="badge hot">Spicy</span>';
    return out ? '<span class="badges">' + out + "</span>" : "";
  }
  function renderMenu(){
    var items = MENU[activeCourse].filter(function(d){
      return (!filterVeg || d.veg) && (!filterGf || d.gf);
    });
    var grid = $("menuGrid");
    if (!items.length) {
      grid.innerHTML = '<p class="menu-empty">Nothing in ' + activeCourse.toLowerCase() +
        " matches that combo — try clearing a filter, or ask us, we adapt dishes all the time.</p>";
    } else {
      grid.innerHTML = items.map(function(d){
        return '<article class="dish"><div class="dish-row"><h3>' + d.name + badges(d) +
          '</h3><span class="leader"></span><span class="price">$' + d.price +
          "</span></div><p>" + d.desc + "</p></article>";
      }).join("");
    }
    var bits = [items.length + (items.length === 1 ? " dish" : " dishes") + " · " + activeCourse];
    if (filterVeg) bits.push("vegetarian only");
    if (filterGf) bits.push("gluten-free only");
    $("menuNote").textContent = bits.join(" · ");
  }
  $("filterVeg").addEventListener("click", function(){
    filterVeg = !filterVeg; this.setAttribute("aria-pressed", filterVeg); renderMenu();
  });
  $("filterGf").addEventListener("click", function(){
    filterGf = !filterGf; this.setAttribute("aria-pressed", filterGf); renderMenu();
  });
  renderMenu();

  /* ---------- reviews ---------- */
  var REVIEWS = [
    {text:"“The ribeye alone is worth the drive. You can taste the oak smoke in every bite — and the room just glows.”", who:"Priya S.", meta:"Anniversary dinner · Google review"},
    {text:"“Booked online in a minute, table was ready when we walked in. The cedar salmon is the best fish I've had outside the coast.”", who:"Marcus T.", meta:"Regular since 2021 · Google review"},
    {text:"“Brought my parents and my kids — everyone was happy, which never happens. Kids ate free, we ate very, very well.”", who:"Elena R.", meta:"Sunday family dinner · Google review"},
    {text:"“Sat at the hearth counter and watched everything come off the fire. Dinner and a show. That chocolate dessert…”", who:"Jordan K.", meta:"Date night · Google review"}
  ];
  var rIdx = 0, rTimer = null;
  var dotsEl = $("reviewDots");
  REVIEWS.forEach(function(_, i){
    var b = document.createElement("button");
    b.type = "button"; b.innerHTML = "<i></i>";
    b.setAttribute("aria-label", "Show review " + (i+1));
    b.addEventListener("click", function(){ showReview(i); restartReviews(); });
    dotsEl.appendChild(b);
  });
  function showReview(i){
    rIdx = (i + REVIEWS.length) % REVIEWS.length;
    $("reviewText").textContent = REVIEWS[rIdx].text;
    $("reviewer").innerHTML = REVIEWS[rIdx].who + "<span>" + REVIEWS[rIdx].meta + "</span>";
    dotsEl.querySelectorAll("button").forEach(function(b, j){
      b.setAttribute("aria-current", j === rIdx ? "true" : "false");
    });
  }
  function restartReviews(){
    clearInterval(rTimer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rTimer = setInterval(function(){ showReview(rIdx + 1); }, 6000);
    }
  }
  $("reviewPrev").addEventListener("click", function(){ showReview(rIdx - 1); restartReviews(); });
  $("reviewNext").addEventListener("click", function(){ showReview(rIdx + 1); restartReviews(); });
  showReview(0); restartReviews();

  /* ---------- reservation ---------- */
  var party = 2, chosenTime = null;
  var dateInput = $("bookDate"), nameInput = $("bookName"), occasionSel = $("bookOccasion");

  function isoDate(d){
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  }
  var today = new Date();
  dateInput.min = isoDate(today);
  var maxD = new Date(today); maxD.setDate(maxD.getDate() + 60);
  dateInput.max = isoDate(maxD);
  // default: today if open, else next open day
  var def = new Date(today);
  while (!HOURS[def.getDay()]) def.setDate(def.getDate() + 1);
  dateInput.value = isoDate(def);

  function parseDate(){
    if (!dateInput.value) return null;
    var p = dateInput.value.split("-");
    return new Date(+p[0], +p[1]-1, +p[2]);
  }
  function renderTimes(){
    var d = parseDate(), box = $("timeSlots"), hint = $("timeHint");
    box.innerHTML = ""; chosenTime = null;
    if (!d) { hint.textContent = "Pick a date first."; updateSummary(); return; }
    var h = HOURS[d.getDay()];
    if (!h) {
      hint.textContent = "We're closed on Mondays — the hearth rests. Pick another day.";
      updateSummary(); return;
    }
    var isToday = isoDate(d) === isoDate(new Date());
    var nowH = new Date().getHours() + new Date().getMinutes()/60;
    var anyLeft = false;
    for (var t = h[0]; t <= h[1] - 1; t += 0.5) {
      (function(t){
        var hh = Math.floor(t), mm = (t % 1) * 60;
        var label = fmtTime(hh, mm);
        var b = document.createElement("button");
        b.type = "button"; b.className = "time"; b.textContent = label;
        b.setAttribute("aria-pressed","false");
        if (isToday && t <= nowH + 0.5) { b.disabled = true; }
        else { anyLeft = true; }
        b.addEventListener("click", function(){
          chosenTime = label;
          box.querySelectorAll(".time").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          $("bookError").textContent = "";
          updateSummary();
        });
        box.appendChild(b);
      })(t);
    }
    hint.textContent = anyLeft
      ? "Kitchen closes at " + fmtHour(h[1]) + " · last seating one hour before."
      : "No seatings left today — try tomorrow.";
    updateSummary();
  }
  function partyText(){ return party + (party === 1 ? " guest" : " guests"); }
  function updateSummary(){
    var d = parseDate();
    $("sumName").textContent = nameInput.value.trim() || "—";
    $("sumDate").textContent = d
      ? d.toLocaleDateString(undefined, {weekday:"short", month:"short", day:"numeric"})
      : "Pick a date";
    $("sumTime").textContent = chosenTime || "Pick a time";
    $("sumParty").textContent = partyText();
    $("sumOccasion").textContent = occasionSel.value || "Just dinner";
    $("partyOut").textContent = partyText();
    $("partyHint").textContent = party >= 7
      ? "Party of " + party + " — we'll set the long table by the hearth."
      : "";
  }
  $("partyMinus").addEventListener("click", function(){ if (party > 1) party--; updateSummary(); });
  $("partyPlus").addEventListener("click", function(){ if (party < 10) party++; updateSummary(); });
  nameInput.addEventListener("input", updateSummary);
  occasionSel.addEventListener("change", updateSummary);
  dateInput.addEventListener("change", function(){ $("confirmBox").classList.remove("show"); renderTimes(); });
  renderTimes();

  $("bookForm").addEventListener("submit", function(e){
    e.preventDefault();
    var err = $("bookError"), d = parseDate();
    if (!nameInput.value.trim()) { err.textContent = "Add your name so we know who to greet."; nameInput.focus(); return; }
    if (!d) { err.textContent = "Pick a date for your table."; dateInput.focus(); return; }
    if (!HOURS[d.getDay()]) { err.textContent = "We're closed Mondays — pick another day."; return; }
    if (!chosenTime) { err.textContent = "Pick a seating time above."; return; }
    err.textContent = "";
    var code = "EO-" + Math.random().toString(36).slice(2,6).toUpperCase();
    var box = $("confirmBox");
    box.textContent = "";
    var head = document.createElement("b");
    head.textContent = "You're on the list, " + nameInput.value.trim().split(" ")[0] + ".";
    var detail = document.createElement("div");
    detail.textContent = partyText() + " · " +
      d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}) +
      " at " + chosenTime + (occasionSel.value ? " · " + occasionSel.value : "");
    var conf = document.createElement("div");
    conf.appendChild(document.createTextNode("Confirmation "));
    var codeEl = document.createElement("span");
    codeEl.className = "code"; codeEl.textContent = code;
    conf.appendChild(codeEl);
    conf.appendChild(document.createTextNode(" — show this at the door."));
    box.appendChild(head); box.appendChild(detail); box.appendChild(conf);
    box.classList.add("show");
    box.scrollIntoView({behavior:"smooth", block:"nearest"});
  });

  $("copySummary").addEventListener("click", function(){
    var d = parseDate();
    var lines = [
      "Ember & Oak — booking request",
      "Name: " + (nameInput.value.trim() || "—"),
      "Date: " + (d ? d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}) : "—"),
      "Time: " + (chosenTime || "—"),
      "Party: " + partyText(),
      "Occasion: " + (occasionSel.value || "Just dinner")
    ].join("\n");
    var btn = this;
    function done(){ btn.textContent = "Copied ✓"; setTimeout(function(){ btn.textContent = "Copy booking summary"; }, 2000); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).then(done, done);
    } else { done(); }
  });

  /* ---------- reveal + counters ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function animateCount(el){
    var target = +el.getAttribute("data-count");
    if (reduced) { el.textContent = target.toLocaleString(); return; }
    var start = null;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1300, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) {
          en.target.classList.add("in");
          en.target.querySelectorAll("[data-count]").forEach(animateCount);
          io.unobserve(en.target);
        }
      });
    }, {threshold: 0.15});
    document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
    document.querySelectorAll("[data-count]").forEach(animateCount);
  }

  $("year").textContent = new Date().getFullYear();
})();
