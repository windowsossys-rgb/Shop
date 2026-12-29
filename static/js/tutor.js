
(function(){
  "use strict";

  /* ---------- Subjects ---------- */
  var subjects = [
    {t:"Early Reading & Phonics", d:"Sounding out words, building fluency, and falling in love with books — one short, happy session at a time.", levels:["elementary"], tags:["Grades 2–5","In person"], icon:"Aa", bg:"#ffe9e2", fg:"#b93a17"},
    {t:"Elementary Math", d:"Number sense, fractions, and word problems taught with games and visuals, not just drills.", levels:["elementary"], tags:["Grades 2–5","Online or in person"], icon:"÷", bg:"#e3f6f1", fg:"#0c6b57"},
    {t:"Middle-School Math", d:"Pre-algebra and algebra foundations — the years where confidence is won or lost.", levels:["middle"], tags:["Grades 6–8","Online or in person"], icon:"x²", bg:"#efe6fa", fg:"#4a2568"},
    {t:"Reading & Writing", d:"Essays, comprehension, and grammar for students who have ideas but freeze at a blank page.", levels:["middle","high"], tags:["Grades 6–12","Online"], icon:"✎", bg:"#fff3d6", fg:"#8a5a00"},
    {t:"Algebra, Geometry & Beyond", d:"Algebra I & II, geometry, pre-calc, and calculus support matched to your student's class.", levels:["high"], tags:["Grades 9–12","Online or in person"], icon:"π", bg:"#ffe9e2", fg:"#b93a17"},
    {t:"Science", d:"Biology, chemistry, and physics explained plainly, with lab reports and test prep included.", levels:["middle","high"], tags:["Grades 6–12","Online"], icon:"⚗", bg:"#e3f6f1", fg:"#0c6b57"},
    {t:"SAT / ACT Prep", d:"A score-target plan with timed practice, strategy coaching, and review of every missed question.", levels:["high","test"], tags:["Grades 10–12","Online"], icon:"◎", bg:"#efe6fa", fg:"#4a2568"},
    {t:"Homework & Study Skills", d:"Planning, note-taking, and test-day calm for capable students who struggle to stay organized.", levels:["elementary","middle","high"], tags:["Grades 2–12","Online or in person"], icon:"✓", bg:"#fff3d6", fg:"#8a5a00"},
    {t:"Finals & Big-Test Sprint", d:"Short, focused prep in the weeks before finals, AP exams, or state testing.", levels:["middle","high","test"], tags:["Grades 6–12","Online"], icon:"⚑", bg:"#ffe9e2", fg:"#b93a17"}
  ];
  var grid = document.getElementById("subjectGrid");
  subjects.forEach(function(s){
    var el = document.createElement("article");
    el.className = "subject";
    el.dataset.levels = s.levels.join(" ");
    el.innerHTML = '<div class="icon" style="background:'+s.bg+';color:'+s.fg+'" aria-hidden="true">'+s.icon+'</div>' +
      "<h3>"+s.t+"</h3><p>"+s.d+'</p><div class="meta">' +
      s.tags.map(function(t){return "<span>"+t+"</span>"}).join("") + "</div>";
    grid.appendChild(el);
  });
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function(btn){
    btn.addEventListener("click", function(){
      filters.forEach(function(b){ b.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      var f = btn.dataset.f;
      grid.querySelectorAll(".subject").forEach(function(card){
        card.hidden = !(f === "all" || card.dataset.levels.split(" ").indexOf(f) > -1);
      });
    });
  });

  /* ---------- Plan finder ---------- */
  var state = { grade:"middle", subject:"math", goal:"grades", format:"online" };
  var gradeLabel = { elementary:"Elementary (grades 2–5)", middle:"Middle school (grades 6–8)", high:"High school (grades 9–12)" };
  var subjectLabel = { math:"math", reading:"reading & writing", science:"science", test:"SAT / ACT prep", homework:"homework & study skills" };
  var formatLabel = { online:"Online", inperson:"In person", either:"Online or in person" };

  function recommend(){
    var sessions, length, price, planName, desc;
    var intensive = (state.goal === "catchup" || state.goal === "exam");
    if (state.subject === "test" || state.goal === "exam") {
      planName = "Test Prep Sprint";
      sessions = "2× per week"; length = "60 minutes"; price = "$429/mo sample";
      desc = "A focused sprint for " + gradeLabel[state.grade].toLowerCase() + " " + subjectLabel[state.subject] + ": timed practice, strategy, and a review of every missed question before test day.";
    } else if (intensive) {
      planName = "Grade Builder";
      sessions = "2× per week"; length = state.grade === "elementary" ? "45 minutes" : "60 minutes"; price = "$349/mo sample";
      desc = "Two sessions a week of " + subjectLabel[state.subject] + " for " + gradeLabel[state.grade].toLowerCase() + " — enough reps to close gaps fast, with a written plan parents can follow.";
    } else {
      planName = "Homework Help";
      sessions = "1× per week"; length = state.grade === "elementary" ? "45 minutes" : "60 minutes"; price = "$189/mo sample";
      desc = "One steady session a week of " + subjectLabel[state.subject] + " for " + gradeLabel[state.grade].toLowerCase() + " — keeps classwork on track and confidence up without overloading the schedule.";
    }
    if (state.goal === "ahead" && state.subject !== "test") {
      desc += " Sessions would stretch beyond classwork so your student stays challenged, not bored.";
    }
    document.getElementById("rTitle").textContent = planName + " — " + subjectLabel[state.subject];
    document.getElementById("rDesc").textContent = desc;
    document.getElementById("rSessions").textContent = sessions;
    document.getElementById("rLength").textContent = length;
    document.getElementById("rFormat").textContent = formatLabel[state.format];
    document.getElementById("rPrice").textContent = price;
    // keep booking form in sync
    var subjMap = { math:"Math", reading:"Reading & writing", science:"Science", test:"SAT / ACT prep", homework:"Homework & study skills" };
    document.getElementById("subject").value = subjMap[state.subject];
    document.getElementById("format").value = formatLabel[state.format] === "Online or in person" ? "Either works" : formatLabel[state.format];
  }
  document.querySelectorAll(".q").forEach(function(q){
    var key = q.dataset.q;
    q.querySelectorAll(".opt").forEach(function(btn){
      btn.addEventListener("click", function(){
        q.querySelectorAll(".opt").forEach(function(b){ b.setAttribute("aria-pressed","false"); });
        btn.setAttribute("aria-pressed","true");
        state[key] = btn.dataset.v;
        recommend();
      });
    });
  });
  recommend();

  /* ---------- Pricing toggle ---------- */
  var tMonthly = document.getElementById("tMonthly");
  var tPack = document.getElementById("tPack");
  var perMonthly = ["≈ $47 per session","≈ $44 per session","≈ $54 per session"];
  var perPack = ["≈ $45 per session · use within 3 months","≈ $40 per session · use within 3 months","≈ $50 per session · use within 3 months"];
  function setBilling(pack){
    tMonthly.setAttribute("aria-pressed", String(!pack));
    tPack.setAttribute("aria-pressed", String(pack));
    document.getElementById("toggleNote").textContent = pack
      ? "One payment · 8 sessions to use within 3 months"
      : "Billed monthly · pause or cancel anytime";
    document.querySelectorAll(".plan").forEach(function(plan, i){
      var priceEl = plan.querySelector(".price");
      priceEl.firstChild.textContent = pack ? priceEl.dataset.pack : priceEl.dataset.monthly;
      priceEl.querySelector("[data-suffix]").textContent = pack ? " /8 sessions" : " /month";
      plan.querySelector("[data-per]").textContent = pack ? perPack[i] : perMonthly[i];
    });
  }
  tMonthly.addEventListener("click", function(){ setBilling(false); });
  tPack.addEventListener("click", function(){ setBilling(true); });

  /* ---------- Booking builder ---------- */
  document.querySelectorAll("#days .day").forEach(function(btn){
    btn.addEventListener("click", function(){
      btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
    });
  });
  var summaryText = document.getElementById("summaryText");
  var copyBtn = document.getElementById("copyBtn");
  var copiedMsg = document.getElementById("copiedMsg");
  document.getElementById("bookForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("parentName").value.trim();
    var grade = document.getElementById("grade").value;
    var subject = document.getElementById("subject").value;
    var format = document.getElementById("format").value;
    var goal = document.getElementById("goalText").value.trim();
    var days = Array.prototype.slice.call(document.querySelectorAll("#days .day[aria-pressed='true']"))
      .map(function(b){ return b.textContent; }).join(", ");
    var lines = [
      "Hi Ascend Tutoring Co.! I'd like to book a free first session.",
      "",
      (name ? "Parent: " + name : "Parent: (add your name)"),
      "Student: " + grade,
      "Subject: " + subject,
      "Format: " + format,
      "Days that work: " + (days || "Flexible — let's find a time")
    ];
    if (goal) lines.push("Goal: " + goal);
    lines.push("", "Thanks!");
    summaryText.textContent = lines.join("\n");
    summaryText.hidden = false;
    copyBtn.hidden = false;
    copiedMsg.hidden = true;
    document.getElementById("summaryHint").textContent = "Here's your request — copy it and send it however the real business prefers:";
    summaryText.scrollIntoView({ behavior:"smooth", block:"nearest" });
  });
  copyBtn.addEventListener("click", function(){
    var text = summaryText.textContent;
    function done(){ copiedMsg.hidden = false; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch(e) {}
      document.body.removeChild(ta);
    }
  });
})();
