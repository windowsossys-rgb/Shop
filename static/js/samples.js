/* Raw HTML of the ten concept samples, embedded so they open inside
   this page (iframe srcdoc) instead of linking out. Each sample is
   only loaded into the viewer when a visitor opens it. */
window.SAMPLE_HTML={
"ember-and-oak":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="dark" />
<meta name="description" content="Ember & Oak — a wood-fired kitchen concept. Portfolio sample restaurant website designed and built by Nirav." />
<link rel="icon" href="data:," />
<title>Ember &amp; Oak — Wood-Fired Kitchen</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root{
    --ink:#171310; --ink2:#211a15; --ink3:#2b211a;
    --paper:#f3ecdf; --paper2:#e9dfcd;
    --cream:#f7f1e5; --muted:#c9bba6; --muted2:#9c8c76;
    --ember:#e07a3f; --ember2:#c75b28; --gold:#c9a45c;
    --line:rgba(247,241,229,.14); --line-dark:rgba(23,19,16,.14);
    --serif:"Cormorant Garamond",Georgia,serif;
    --sans:"Outfit",system-ui,-apple-system,sans-serif;
    --radius:18px;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--ink);color:var(--cream);font-family:var(--sans);font-weight:300;line-height:1.6;
    padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));-webkit-font-smoothing:antialiased}
  img{max-width:100%;display:block}
  a{color:inherit}
  button,input,select,textarea{font:inherit}
  button{cursor:pointer}
  .wrap{width:min(1180px,100% - 40px);margin-inline:auto}
  h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.05;margin:0}
  h2{font-size:clamp(2.2rem,5vw,3.4rem)}
  h2 em{font-style:italic;color:var(--ember)}
  .eyebrow{letter-spacing:.28em;text-transform:uppercase;font-size:.72rem;font-weight:600;color:var(--ember);margin:0 0 14px}
  .lead{color:var(--muted);font-size:1.08rem;max-width:56ch}
  section{padding:96px 0}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:12px 26px;border-radius:999px;
    border:1px solid transparent;font-weight:600;font-size:.95rem;text-decoration:none;transition:transform .18s,background .18s,border-color .18s}
  .btn:active{transform:scale(.98)}
  .btn-ember{background:var(--ember2);color:#fff}
  .btn-ember:hover{background:var(--ember)}
  .btn-ghost{background:rgba(23,19,16,.35);border-color:rgba(247,241,229,.45);color:var(--cream);backdrop-filter:blur(6px)}
  .btn-ghost:hover{border-color:var(--cream)}
  .btn-dark{background:var(--ink);color:var(--cream)}
  .btn-dark:hover{background:var(--ink3)}

  /* sample bar */
  .sample-bar{background:var(--gold);color:#241a08;font-size:.86rem;font-weight:500}
  .sample-bar .wrap{display:flex;align-items:center;gap:12px;padding:8px 0}
  .sample-bar p{margin:0;flex:1}
  .sample-bar strong{font-weight:700}
  .sample-bar button{background:none;border:0;min-width:36px;min-height:36px;font-size:1.15rem;line-height:1;color:#241a08;border-radius:50%}
  .sample-bar button:hover{background:rgba(36,26,8,.12)}

  /* nav */
  header.nav{position:sticky;top:0;z-index:50;background:rgba(23,19,16,.88);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
  .nav-in{display:flex;align-items:center;gap:28px;min-height:68px}
  .brand{font-family:var(--serif);font-size:1.55rem;font-weight:700;letter-spacing:.02em;text-decoration:none;white-space:nowrap}
  .brand span{color:var(--ember);font-style:italic}
  .nav-links{display:flex;gap:26px;margin-left:auto}
  .nav-links a{text-decoration:none;color:var(--muted);font-weight:500;font-size:.95rem;padding:10px 2px}
  .nav-links a:hover{color:var(--cream)}
  .nav .btn{min-height:42px;padding:8px 20px}
  .burger{display:none;margin-left:auto;background:none;border:1px solid var(--line);border-radius:10px;min-width:44px;min-height:44px;color:var(--cream);font-size:1.2rem}
  .mobile-menu{display:none;border-top:1px solid var(--line);padding:10px 0 18px}
  .mobile-menu a{display:block;padding:13px 4px;text-decoration:none;font-weight:500;border-bottom:1px solid var(--line)}
  .mobile-menu.open{display:block}

  /* hero */
  .hero{position:relative;padding:0;min-height:min(92svh,860px);display:flex;align-items:flex-end;isolation:isolate}
  .hero-bg{position:absolute;inset:0;z-index:-1}
  .hero-bg img{width:100%;height:100%;object-fit:cover;object-position:center 42%}
  .hero-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,19,16,.38) 0%,rgba(23,19,16,.08) 38%,rgba(23,19,16,.88) 88%,var(--ink) 100%)}
  .hero-in{padding:150px 0 64px}
  .open-pill{display:inline-flex;align-items:center;gap:8px;background:rgba(23,19,16,.55);border:1px solid rgba(247,241,229,.3);
    backdrop-filter:blur(6px);border-radius:999px;padding:7px 15px;font-size:.85rem;font-weight:500;margin-bottom:22px}
  .dot{width:9px;height:9px;border-radius:50%;background:#7bc47f;box-shadow:0 0 0 4px rgba(123,196,127,.25)}
  .dot.closed{background:var(--ember)}
  .hero h1{font-size:clamp(3rem,9vw,6.2rem);max-width:12ch;text-shadow:0 2px 30px rgba(0,0,0,.45)}
  .hero h1 em{font-style:italic;color:#f0a56b}
  .hero p.sub{font-size:clamp(1.05rem,2.4vw,1.3rem);color:#efe4d2;max-width:52ch;margin:20px 0 30px;text-shadow:0 1px 14px rgba(0,0,0,.6)}
  .hero-ctas{display:flex;flex-wrap:wrap;gap:14px}
  .hero-meta{display:flex;flex-wrap:wrap;gap:14px 38px;margin-top:44px;padding-top:24px;border-top:1px solid rgba(247,241,229,.28);font-size:.95rem}
  .hero-meta b{display:block;font-family:var(--serif);font-size:1.35rem;font-weight:700;line-height:1.15}
  .hero-meta span{color:var(--muted)}
  .stars{color:var(--gold);letter-spacing:.18em}

  /* marquee */
  .marquee{border-block:1px solid var(--line);padding:16px 0;overflow:hidden;background:var(--ink2)}
  .marquee-track{display:flex;gap:0;width:max-content;animation:scroll 30s linear infinite}
  .marquee span{font-family:var(--serif);font-size:1.25rem;font-style:italic;color:var(--muted);padding:0 26px;white-space:nowrap}
  .marquee i{color:var(--ember);font-style:normal}
  @keyframes scroll{to{transform:translateX(-50%)}}

  /* signatures */
  .sec-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:18px;margin-bottom:44px}
  .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
  .card{background:var(--ink2);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column}
  .card .ph{aspect-ratio:4/3;overflow:hidden}
  .card .ph img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
  .card:hover .ph img{transform:scale(1.05)}
  .card-body{padding:22px 22px 24px;display:flex;flex-direction:column;gap:8px;flex:1}
  .card-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .card h3{font-size:1.6rem}
  .price{font-family:var(--serif);font-size:1.45rem;font-weight:700;color:var(--ember);white-space:nowrap}
  .card p{margin:0;color:var(--muted);font-size:.96rem;flex:1}
  .tag{align-self:flex-start;font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);
    border:1px solid rgba(201,164,92,.45);padding:4px 11px;border-radius:999px}

  /* story */
  .story{background:var(--ink2);border-block:1px solid var(--line)}
  .story-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
  .story-photos{position:relative}
  .story-photos .main{border-radius:var(--radius);aspect-ratio:4/3.4;object-fit:cover;width:100%}
  .story-photos .small{position:absolute;right:-14px;bottom:-34px;width:52%;border-radius:14px;border:6px solid var(--ink2);aspect-ratio:4/3;object-fit:cover}
  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:36px;padding-top:28px;border-top:1px solid var(--line)}
  .stats b{font-family:var(--serif);font-size:2.2rem;font-weight:700;display:block;line-height:1}
  .stats span{color:var(--muted2);font-size:.88rem}
  .sig{font-family:var(--serif);font-style:italic;font-size:1.35rem;color:var(--gold);margin-top:26px}

  /* menu */
  .menu-sec{background:var(--paper);color:var(--ink)}
  .menu-sec .lead{color:#5c4f3d}
  .menu-sec h2 em{color:var(--ember2)}
  .menu-tools{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;margin-bottom:8px}
  .tabs{display:flex;flex-wrap:wrap;gap:8px}
  .tab{min-height:44px;padding:10px 20px;border-radius:999px;border:1px solid var(--line-dark);background:transparent;
    font-weight:600;font-size:.94rem;color:#5c4f3d;transition:all .18s}
  .tab:hover{border-color:var(--ink);color:var(--ink)}
  .tab[aria-selected="true"]{background:var(--ink);color:var(--cream);border-color:var(--ink)}
  .filters{display:flex;gap:8px;flex-wrap:wrap}
  .chip{min-height:40px;padding:8px 16px;border-radius:999px;border:1px dashed rgba(23,19,16,.35);background:transparent;font-weight:500;font-size:.88rem;color:#5c4f3d}
  .chip[aria-pressed="true"]{background:var(--ember2);border:1px solid var(--ember2);color:#fff}
  .menu-note{color:#7a6a54;font-size:.9rem;margin:14px 0 26px}
  .menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px 64px}
  .dish{padding:16px 0;border-bottom:1px solid var(--line-dark)}
  .dish-row{display:flex;align-items:baseline;gap:12px}
  .dish h3{font-size:1.42rem}
  .leader{flex:1;border-bottom:2px dotted rgba(23,19,16,.3);transform:translateY(-4px);min-width:24px}
  .dish .price{color:var(--ember2)}
  .dish p{margin:4px 0 0;color:#5c4f3d;font-size:.94rem;max-width:44ch}
  .badges{display:inline-flex;gap:6px;margin-left:10px;vertical-align:middle}
  .badge{font-family:var(--sans);font-size:.64rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
    padding:2.5px 8px;border-radius:999px;background:var(--paper2);color:#6d5a3e}
  .badge.hot{background:#f6ddcb;color:#9a4a1c}
  .menu-empty{grid-column:1/-1;text-align:center;padding:44px 0;color:#7a6a54;font-family:var(--serif);font-size:1.4rem;font-style:italic}
  .menu-foot{margin-top:34px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
  .menu-foot p{margin:0;color:#5c4f3d;font-size:.94rem}

  /* reviews */
  .review-box{max-width:820px;margin-inline:auto;text-align:center}
  .review-box .stars{font-size:1.15rem}
  blockquote{margin:22px 0 0;font-family:var(--serif);font-size:clamp(1.55rem,3.6vw,2.15rem);font-style:italic;line-height:1.35;min-height:2.7em}
  .reviewer{margin-top:20px;color:var(--muted);font-weight:500}
  .reviewer span{display:block;color:var(--muted2);font-size:.88rem;font-weight:400}
  .review-nav{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:32px}
  .arrow{width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--cream);font-size:1.1rem}
  .arrow:hover{border-color:var(--ember);color:var(--ember)}
  .dots{display:flex;gap:8px}
  .dots button{width:36px;height:36px;border:0;background:none;display:grid;place-items:center}
  .dots i{width:9px;height:9px;border-radius:50%;background:var(--ink3);display:block}
  .dots button[aria-current="true"] i{background:var(--ember)}

  /* reservation */
  .reserve{background:var(--ink2);border-block:1px solid var(--line)}
  .reserve-grid{display:grid;grid-template-columns:1.25fr .85fr;gap:48px;align-items:start}
  .field{margin-bottom:22px}
  .field label,.field legend{display:block;font-weight:600;font-size:.92rem;margin-bottom:9px;padding:0}
  fieldset.field{border:0;padding:0;margin-inline:0}
  .field input[type="text"],.field input[type="date"],.field select{
    width:100%;min-height:50px;padding:12px 15px;border-radius:12px;border:1px solid var(--line);
    background:var(--ink);color:var(--cream);color-scheme:dark}
  .field input:focus,.field select:focus{outline:2px solid var(--ember);outline-offset:1px}
  .two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
  .stepper{display:flex;align-items:center;gap:0;border:1px solid var(--line);border-radius:12px;background:var(--ink);overflow:hidden}
  .stepper button{width:52px;min-height:50px;background:none;border:0;color:var(--cream);font-size:1.3rem}
  .stepper button:hover{color:var(--ember)}
  .stepper output{flex:1;text-align:center;font-weight:600}
  .times{display:flex;flex-wrap:wrap;gap:9px}
  .time{min-height:44px;padding:9px 17px;border-radius:999px;border:1px solid var(--line);background:var(--ink);color:var(--muted);font-weight:500}
  .time:hover{border-color:var(--ember);color:var(--cream)}
  .time[aria-pressed="true"]{background:var(--ember2);border-color:var(--ember2);color:#fff}
  .time:disabled{opacity:.32;cursor:not-allowed;text-decoration:line-through}
  .hint{color:var(--muted2);font-size:.88rem;margin-top:8px}
  .error{color:#f0956b;font-size:.92rem;font-weight:500;min-height:1.4em;margin:6px 0 14px}
  .summary{background:var(--paper);color:var(--ink);border-radius:var(--radius);padding:28px;position:sticky;top:96px}
  .summary h3{font-size:1.7rem;margin-bottom:4px}
  .summary .sub{color:#7a6a54;font-size:.9rem;margin:0 0 20px}
  .summary dl{margin:0;display:grid;gap:13px}
  .summary dl div{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid var(--line-dark);padding-bottom:11px}
  .summary dt{color:#7a6a54;font-size:.9rem}
  .summary dd{margin:0;font-weight:600;text-align:right}
  .summary .btn{width:100%;margin-top:22px}
  .summary .fine{font-size:.82rem;color:#7a6a54;margin:14px 0 0;text-align:center}
  .confirm{display:none;margin-top:20px;background:#e7ecd9;border:1px solid #b9c69a;border-radius:12px;padding:16px 18px;font-size:.94rem}
  .confirm.show{display:block}
  .confirm b{font-family:var(--serif);font-size:1.25rem}
  .confirm .code{letter-spacing:.14em;font-weight:700}

  /* visit */
  .visit-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:44px}
  .visit-grid h3{font-size:1.55rem;margin-bottom:16px}
  .hours{list-style:none;margin:0;padding:0}
  .hours li{display:flex;justify-content:space-between;gap:14px;padding:9px 10px;border-radius:9px;color:var(--muted)}
  .hours li.today{background:var(--ink2);color:var(--cream);font-weight:600;border:1px solid var(--line)}
  .hours .today-tag{color:var(--ember);font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
  .visit-grid p{color:var(--muted);margin:0 0 12px}
  .visit-grid a.big{display:block;font-family:var(--serif);font-size:1.5rem;font-weight:700;text-decoration:none;padding:6px 0}
  .visit-grid a.big:hover{color:var(--ember)}

  /* portfolio CTA + footer */
  .pitch{background:linear-gradient(135deg,#2b1a10,#171310 65%);border-top:1px solid var(--line);text-align:center}
  .pitch .lead{margin-inline:auto}
  .pitch-list{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:30px 0 8px;padding:0;list-style:none}
  .pitch-list li{border:1px solid var(--line);border-radius:999px;padding:9px 18px;font-size:.92rem;color:var(--muted);background:rgba(247,241,229,.04)}
  footer{padding:44px 0 calc(44px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));border-top:1px solid var(--line);color:var(--muted2);font-size:.9rem}
  .foot-in{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center}
  footer .brand{font-size:1.3rem;color:var(--cream)}

  .reveal{transform:translateY(16px);transition:transform .7s ease}
  .reveal.in{transform:none}

  @media (max-width:900px){
    section{padding:68px 0}
    .cards{grid-template-columns:1fr}
    .card .ph{aspect-ratio:16/10}
    .story-grid,.reserve-grid{grid-template-columns:1fr}
    .story-photos{margin-bottom:44px}
    .summary{position:static}
    .menu-grid{grid-template-columns:1fr}
    .visit-grid{grid-template-columns:1fr;gap:36px}
    .nav-links,.nav .btn{display:none}
    .burger{display:block}
    .hero-in{padding-top:110px}
    .two{grid-template-columns:1fr}
  }
  @media (prefers-reduced-motion:reduce){
    html{scroll-behavior:auto}
    .marquee-track{animation:none}
    .reveal{opacity:1;transform:none;transition:none}
    .card .ph img{transition:none}
  }
</style>
</head>
<body>

<div class="sample-bar" id="sampleBar">
  <div class="wrap">
    <p><strong>Portfolio sample</strong> — Ember &amp; Oak is a concept restaurant. This site was designed &amp; built by Nirav to show local restaurants what theirs could look like.</p>
    <button id="dismissBar" aria-label="Dismiss sample notice">×</button>
  </div>
</div>

<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="#top">Ember <span>&amp;</span> Oak</a>
    <nav class="nav-links" aria-label="Main">
      <a href="#signatures">Signatures</a>
      <a href="#story">Our Story</a>
      <a href="#menu">Menu</a>
      <a href="#reviews">Reviews</a>
      <a href="#visit">Visit</a>
    </nav>
    <a class="btn btn-ember" href="#reserve">Book a Table</a>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">☰</button>
  </div>
  <div class="wrap mobile-menu" id="mobileMenu">
    <a href="#signatures">Signatures</a>
    <a href="#story">Our Story</a>
    <a href="#menu">Menu</a>
    <a href="#reviews">Reviews</a>
    <a href="#visit">Visit</a>
    <a href="#reserve">Book a Table</a>
  </div>
</header>

<main id="top">

  <!-- HERO -->
  <section class="hero">
    <div class="hero-bg"><img src="static/img/fb0c92b4ddd3.svg" alt="A marble table set for dinner in front of a roaring wood fireplace at Ember and Oak" /></div>
    <div class="wrap hero-in">
      <div class="open-pill"><span class="dot" id="openDot"></span><span id="openText">Checking tonight's hours…</span></div>
      <h1>Cooked over fire. <em>Served like family.</em></h1>
      <p class="sub">Everything at Ember &amp; Oak touches oak smoke — steaks, salmon, vegetables, even dessert. One hearth, a short seasonal menu, and a dining room that glows.</p>
      <div class="hero-ctas">
        <a class="btn btn-ember" href="#reserve">Book a Table</a>
        <a class="btn btn-ghost" href="#menu">See the Menu</a>
      </div>
      <div class="hero-meta">
        <div><b><span class="stars">★★★★★</span> 4.9</b><span>from 1,200+ guest reviews</span></div>
        <div><b>Tue – Sun</b><span>dinner from 5pm · Sun from 4pm · closed Mondays</span></div>
        <div><b>214 Main Street</b><span>walk-ins welcome at the hearth counter</span></div>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track" id="marqueeTrack"></div>
  </div>

  <!-- SIGNATURES -->
  <section id="signatures">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <p class="eyebrow">From the hearth</p>
          <h2>The dishes people <em>drive across town</em> for</h2>
        </div>
        <a class="btn btn-ghost" href="#menu">Full menu ↓</a>
      </div>
      <div class="cards">
        <article class="card reveal">
          <div class="ph"><img src="static/img/158d2c1c04e7.svg" alt="Sliced chargrilled ribeye with chimichurri on a stoneware plate" loading="lazy" /></div>
          <div class="card-body">
            <span class="tag">Most ordered</span>
            <div class="card-top"><h3>Oak-Fired Ribeye</h3><span class="price">$42</span></div>
            <p>Dry-aged 28 days, finished over oak embers, rested in smoked butter and sliced over chimichurri. Built for sharing — or not.</p>
          </div>
        </article>
        <article class="card reveal">
          <div class="ph"><img src="static/img/6a6ade5efb15.svg" alt="Crisp-skinned seared salmon with heirloom tomatoes and greens" loading="lazy" /></div>
          <div class="card-body">
            <span class="tag">Chef's pick</span>
            <div class="card-top"><h3>Cedar Salmon</h3><span class="price">$34</span></div>
            <p>Crisp skin, blushing center, heirloom tomatoes and a brown-butter balsamic glaze. Light, smoky, gone in minutes.</p>
          </div>
        </article>
        <article class="card reveal">
          <div class="ph"><img src="static/img/0ffd42868098.svg" alt="Glossy dark chocolate dessert with cherries on a slate plate" loading="lazy" /></div>
          <div class="card-body">
            <span class="tag">Save room</span>
            <div class="card-top"><h3>Ember Chocolate</h3><span class="price">$14</span></div>
            <p>Dark chocolate crémeux, smoked cherries and hazelnut crunch. The fire shows up one last time, sweetly.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- STORY -->
  <section class="story" id="story">
    <div class="wrap story-grid">
      <div class="story-photos reveal">
        <img class="main" src="static/img/232a104e2d5b.svg" alt="Chefs plating dishes beside open flames in the Ember and Oak kitchen" loading="lazy" />
        <img class="small" src="static/img/eefc549c9398.svg" alt="The warm wood dining room with a fireplace and set tables" loading="lazy" />
      </div>
      <div class="reveal">
        <p class="eyebrow">Our story</p>
        <h2>One fire, <em>no shortcuts</em></h2>
        <p class="lead" style="margin-top:18px">We opened Ember &amp; Oak with a single idea: cook the way people have cooked for centuries, with the best ingredients our neighbors grow. There's no gas line in our kitchen — just oak, embers, cast iron, and patience.</p>
        <p class="lead">The menu changes with the market, but the hearth never goes cold. Come sit close enough to feel the warmth.</p>
        <div class="stats">
          <div><b><span data-count="9">9</span> yrs</b><span>around the hearth</span></div>
          <div><b><span data-count="14">14</span></b><span>local farms &amp; makers</span></div>
          <div><b><span data-count="1200">1,200</span>+</b><span>five-star reviews</span></div>
        </div>
        <p class="sig">— Maya &amp; Daniel, chef-owners</p>
      </div>
    </div>
  </section>

  <!-- MENU -->
  <section class="menu-sec" id="menu">
    <div class="wrap">
      <div class="reveal">
        <p class="eyebrow">Dinner menu</p>
        <h2>Tonight at <em>the hearth</em></h2>
        <p class="lead" style="margin-top:14px">A short menu, cooked to order. Tap a course, or filter by how you eat — prices include our house bread, baked in the coals.</p>
      </div>
      <div class="menu-tools" style="margin-top:34px">
        <div class="tabs" role="tablist" aria-label="Menu courses" id="menuTabs"></div>
        <div class="filters" aria-label="Dietary filters">
          <button class="chip" id="filterVeg" aria-pressed="false">Vegetarian</button>
          <button class="chip" id="filterGf" aria-pressed="false">Gluten-free</button>
        </div>
      </div>
      <p class="menu-note" id="menuNote"></p>
      <div class="menu-grid" id="menuGrid"></div>
      <div class="menu-foot">
        <p>Allergies? Tell us when you book — most dishes can be adapted. Kids eat free before 6pm on Sundays.</p>
        <a class="btn btn-dark" href="#reserve">Book a Table</a>
      </div>
    </div>
  </section>

  <!-- REVIEWS -->
  <section id="reviews">
    <div class="wrap review-box reveal">
      <p class="eyebrow">Guests say</p>
      <div class="stars" aria-label="Five star reviews">★★★★★</div>
      <blockquote id="reviewText"></blockquote>
      <p class="reviewer" id="reviewer"></p>
      <div class="review-nav">
        <button class="arrow" id="reviewPrev" aria-label="Previous review">←</button>
        <div class="dots" id="reviewDots"></div>
        <button class="arrow" id="reviewNext" aria-label="Next review">→</button>
      </div>
    </div>
  </section>

  <!-- RESERVE -->
  <section class="reserve" id="reserve">
    <div class="wrap">
      <div class="reveal" style="margin-bottom:44px">
        <p class="eyebrow">Reservations</p>
        <h2>Save your seat <em>by the fire</em></h2>
        <p class="lead" style="margin-top:14px">Pick a day, a time, and your crew. Parties of 7+ — call us and we'll set the long table.</p>
      </div>
      <div class="reserve-grid">
        <form id="bookForm" novalidate>
          <div class="two">
            <div class="field">
              <label for="bookName">Your name</label>
              <input type="text" id="bookName" placeholder="e.g. Jordan Lee" autocomplete="name" />
            </div>
            <div class="field">
              <label for="bookDate">Date</label>
              <input type="date" id="bookDate" />
            </div>
          </div>
          <div class="two">
            <div class="field">
              <label id="partyLabel">Party size</label>
              <div class="stepper" role="group" aria-labelledby="partyLabel">
                <button type="button" id="partyMinus" aria-label="One fewer guest">−</button>
                <output id="partyOut">2 guests</output>
                <button type="button" id="partyPlus" aria-label="One more guest">+</button>
              </div>
              <p class="hint" id="partyHint"></p>
            </div>
            <div class="field">
              <label for="bookOccasion">Occasion <span style="color:var(--muted2);font-weight:400">(optional)</span></label>
              <select id="bookOccasion">
                <option value="">Just dinner</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Date night</option>
                <option>Family gathering</option>
                <option>Business dinner</option>
              </select>
            </div>
          </div>
          <fieldset class="field">
            <legend>Time</legend>
            <div class="times" id="timeSlots"></div>
            <p class="hint" id="timeHint"></p>
          </fieldset>
          <p class="error" id="bookError" role="alert"></p>
          <button class="btn btn-ember" type="submit" style="min-width:240px">Request this table</button>
        </form>

        <aside class="summary" aria-live="polite">
          <h3>Your table</h3>
          <p class="sub">Updates as you choose — no surprises.</p>
          <dl>
            <div><dt>Name</dt><dd id="sumName">—</dd></div>
            <div><dt>Date</dt><dd id="sumDate">Pick a date</dd></div>
            <div><dt>Time</dt><dd id="sumTime">Pick a time</dd></div>
            <div><dt>Party</dt><dd id="sumParty">2 guests</dd></div>
            <div><dt>Occasion</dt><dd id="sumOccasion">Just dinner</dd></div>
          </dl>
          <div class="confirm" id="confirmBox"></div>
          <button class="btn btn-dark" id="copySummary" type="button">Copy booking summary</button>
          <p class="fine">Sample booking flow — nothing is sent. On a real site, this connects to the restaurant's reservations.</p>
        </aside>
      </div>
    </div>
  </section>

  <!-- VISIT -->
  <section id="visit">
    <div class="wrap">
      <div class="reveal" style="margin-bottom:44px">
        <p class="eyebrow">Visit us</p>
        <h2>Find the <em>glow</em></h2>
      </div>
      <div class="visit-grid">
        <div class="reveal">
          <h3>Hours</h3>
          <ul class="hours" id="hoursList"></ul>
        </div>
        <div class="reveal">
          <h3>Where</h3>
          <p>214 Main Street<br />Downtown — look for the oak door<br />and the smell of woodsmoke.</p>
          <p>Free parking behind the building after 5pm. Two blocks from the Main St. station.</p>
          <a class="big" href="https://www.google.com/maps/search/?api=1&amp;query=restaurant+near+me" target="_blank" rel="noopener">Get directions →</a>
        </div>
        <div class="reveal">
          <h3>Talk to us</h3>
          <p>Large parties, private events, catering — or just to ask what's on the fire tonight.</p>
          <a class="big" href="tel:+15550142280">(555) 014-2280</a>
          <a class="big" href="mailto:hello@emberandoak.example">hello@emberandoak.example</a>
        </div>
      </div>
    </div>
  </section>

  <!-- PORTFOLIO PITCH -->
  <section class="pitch">
    <div class="wrap reveal">
      <p class="eyebrow">For restaurant owners</p>
      <h2>Your restaurant could <em>look like this</em></h2>
      <p class="lead" style="margin-top:16px">This is a sample site built by Nirav, a local student developer. Everything on this page works — try the menu filters and the booking flow above, on your phone too.</p>
      <ul class="pitch-list">
        <li>Menu guests can actually read on a phone</li>
        <li>Online booking requests</li>
        <li>Hours that show “open now”</li>
        <li>Reviews front and center</li>
        <li>Fast, no monthly website builder fees</li>
      </ul>
      <p class="lead" style="margin-top:22px">Want one for your place? Ask Nirav — first sites are priced for local businesses getting started.</p>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot-in">
    <a class="brand" href="#top">Ember <span>&amp;</span> Oak</a>
    <span>Concept restaurant · Sample website designed &amp; built by Nirav · <span id="year"></span></span>
    <a href="#reserve" style="padding:10px 2px">Book a Table ↑</a>
  </div>
</footer>

<script>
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
    ].join("\\n");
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
<\/script>
<a class="sticky-cta" href="#/contact">Get a free homepage mockup →</a>
</body>
</html>
`,
"bluepipe-plumbing":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>BluePipe Plumbing Co. — Sample Site by Nirav Web Studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f4f8f9; --surface:#ffffff; --surface2:#e8f1f3; --ink:#102a31; --muted:#4d6670;
  --teal:#0b4f5c; --teal-deep:#073642; --teal-soft:#dff0f3; --copper:#e05e1f; --copper-dark:#b84a14;
  --line:#d3e2e6; --good:#147a4d; --shadow:0 14px 36px rgba(7,54,66,.13); --radius:18px;
}
@media (prefers-color-scheme:dark){
  :root{--bg:#0a1c21;--surface:#10282f;--surface2:#16333c;--ink:#ecf6f8;--muted:#a9c2c9;--teal:#2b93a8;--teal-deep:#06242c;--teal-soft:#173d47;--copper:#ff7d3d;--copper-dark:#ff7d3d;--line:#24444d;--good:#4cc38a;--shadow:0 14px 36px rgba(0,0,0,.35)}
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Public Sans",system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
h1,h2,h3,.brand{font-family:Archivo,system-ui,sans-serif;line-height:1.08;margin:0}
p{margin:0}
a{color:inherit}
img{display:block;max-width:100%}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.samplebar{background:var(--teal-deep);color:#dff3f7;font-size:.86rem;padding:10px 0}
.samplebar .wrap{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.samplebar strong{color:#fff}
.pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:3px 10px;font-size:.76rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;padding:13px 0}
.brand{display:flex;align-items:center;gap:11px;font-weight:900;font-size:1.18rem;text-decoration:none;min-height:44px}
.mark{width:42px;height:42px;border-radius:12px;background:var(--teal);display:grid;place-items:center;flex:none}
.mark svg{width:26px;height:26px}
.brand small{display:block;font-family:"Public Sans";font-weight:600;font-size:.72rem;color:var(--muted);letter-spacing:.08em;text-transform:uppercase}
.navlinks{display:flex;gap:4px;margin-left:auto}
.navlinks a{text-decoration:none;font-weight:600;font-size:.94rem;padding:10px 12px;border-radius:10px;min-height:44px;display:flex;align-items:center}
.navlinks a:hover{background:var(--surface2)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;text-decoration:none;font-weight:800;font-family:Archivo,sans-serif;border-radius:13px;padding:14px 22px;min-height:52px;font-size:1rem;transition:transform .15s,background .15s}
.btn:active{transform:scale(.98)}
.btn-copper{background:var(--copper);color:#fff}
.btn-copper:hover{background:var(--copper-dark)}
.btn-teal{background:var(--teal);color:#fff}
.btn-ghost{background:transparent;color:var(--ink);border:2px solid var(--line)}
.btn-ghost:hover{border-color:var(--teal)}
.hero{padding:44px 0 34px}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:38px;align-items:center}
.eyebrow{font-weight:800;letter-spacing:.1em;text-transform:uppercase;font-size:.78rem;color:var(--copper-dark);margin-bottom:14px}
h1{font-size:clamp(2.3rem,5.4vw,3.9rem);font-weight:900;letter-spacing:-.02em}
h1 .hl{color:var(--teal);box-shadow:inset 0 -.32em 0 var(--teal-soft)}
.lede{font-size:1.13rem;color:var(--muted);margin:18px 0 26px;max-width:34rem}
.cta-row{display:flex;gap:12px;flex-wrap:wrap}
.trust{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.trust span{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:.88rem;font-weight:600}
.hero-photo{position:relative}
.hero-photo img{width:100%;height:520px;object-fit:cover;border-radius:24px;box-shadow:var(--shadow)}
.quote-card{position:absolute;left:18px;bottom:18px;right:18px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:var(--shadow);display:flex;gap:14px;align-items:center;justify-content:space-between}
.quote-card b{font-family:Archivo}
.quote-card p{color:var(--muted);font-size:.9rem}
.quote-card .price{font-family:Archivo;font-weight:900;font-size:1.25rem;color:var(--teal);white-space:nowrap}
.emergency{background:var(--teal-deep);color:#e7f4f7;border-radius:24px;padding:30px;margin:14px 0 8px}
.emergency h2{color:#fff;font-size:1.55rem}
.emergency .grid{display:grid;grid-template-columns:1fr 2fr;gap:26px;align-items:start}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.step{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:18px}
.step .num{width:34px;height:34px;border-radius:50%;background:var(--copper);color:#fff;font-family:Archivo;font-weight:900;display:grid;place-items:center;margin-bottom:10px}
.step p{color:#c4dde3;font-size:.94rem}
section{padding:52px 0 8px}
.sec-head{max-width:44rem;margin-bottom:28px}
h2{font-size:clamp(1.7rem,3.6vw,2.4rem);font-weight:900;letter-spacing:-.015em}
.sec-head p{color:var(--muted);margin-top:10px;font-size:1.03rem}
.services{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column}
.card img{height:170px;width:100%;object-fit:cover}
.card .body{padding:20px;display:flex;flex-direction:column;gap:9px;flex:1}
.icon{width:46px;height:46px;border-radius:13px;background:var(--teal-soft);display:grid;place-items:center;color:var(--teal)}
.icon svg{width:25px;height:25px}
.card h3{font-size:1.18rem}
.card p{color:var(--muted);font-size:.95rem}
.signs{font-size:.88rem;color:var(--muted)}
.signs b{color:var(--ink)}
.card .foot{margin-top:auto;padding-top:12px;border-top:1px dashed var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px}
.range{font-size:.82rem;color:var(--muted)}
.range b{display:block;font-family:Archivo;font-size:1.05rem;color:var(--ink)}
.pick{background:var(--teal-soft);color:var(--teal);border:0;border-radius:10px;font-weight:800;padding:10px 14px;min-height:44px;cursor:pointer;font-family:Archivo}
.pick:hover{background:var(--teal);color:#fff}
.how{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.how .card .body{gap:8px}
.how .big{font-family:Archivo;font-weight:900;font-size:2.2rem;color:var(--copper)}
.pricing{display:grid;grid-template-columns:1.15fr .85fr;gap:22px;align-items:start}
table{width:100%;border-collapse:collapse;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
th,td{text-align:left;padding:15px 18px;border-bottom:1px solid var(--line);font-size:.96rem}
th{background:var(--surface2);font-family:Archivo}
tr:last-child td{border-bottom:0}
td:last-child,th:last-child{text-align:right;font-weight:700;white-space:nowrap}
.note{background:var(--teal-soft);border-radius:var(--radius);padding:22px}
.note h3{margin-bottom:8px}
.note p{color:var(--muted);font-size:.95rem}
.quote-wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:22px;align-items:start}
form{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:26px;box-shadow:var(--shadow)}
fieldset{border:0;padding:0;margin:0 0 22px}
legend,label.lab{font-family:Archivo;font-weight:800;margin-bottom:10px;display:block}
.chips{display:flex;flex-wrap:wrap;gap:9px}
.chip{border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:10px 16px;min-height:44px;font-weight:700;cursor:pointer;font-family:"Public Sans";font-size:.93rem}
.chip[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff}
.chip.urgent[aria-pressed="true"]{background:var(--copper);border-color:var(--copper)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
input,select,textarea{width:100%;border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px;padding:13px 14px;font:inherit;min-height:50px}
input:focus,select:focus,textarea:focus{outline:3px solid var(--teal-soft);border-color:var(--teal)}
textarea{min-height:96px;resize:vertical}
.field{margin-bottom:16px}
.field small{color:var(--muted);display:block;margin-top:5px}
.summary{background:var(--teal-deep);color:#e7f4f7;border-radius:22px;padding:26px;position:sticky;top:92px}
.summary h3{color:#fff;font-size:1.3rem;margin-bottom:6px}
.summary .sub{color:#b9d6dd;font-size:.93rem;margin-bottom:18px}
.sum-row{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.14);font-size:.95rem}
.sum-row span:first-child{color:#b9d6dd}
.sum-row span:last-child{font-weight:700;text-align:right}
.est{margin:18px 0;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:16px}
.est b{font-family:Archivo;font-size:1.35rem;color:#fff;display:block}
.est p{color:#b9d6dd;font-size:.87rem}
.summary .btn{width:100%}
.sent{margin-top:14px;background:rgba(76,195,138,.16);border:1px solid rgba(76,195,138,.5);color:#d8f5e6;border-radius:12px;padding:13px 15px;font-size:.92rem;display:none}
.area{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}
.towns{display:flex;flex-wrap:wrap;gap:9px}
.towns span{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:9px 15px;font-weight:600;font-size:.92rem}
.zipbox{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.ziprow{display:flex;gap:10px;margin-top:14px}
.ziprow input{flex:1;min-width:0}
#zipResult{margin-top:14px;font-size:.95rem;color:var(--muted)}
#zipResult b{color:var(--good)}
details{background:var(--surface);border:1px solid var(--line);border-radius:14px;margin-bottom:11px}
summary{cursor:pointer;font-family:Archivo;font-weight:800;padding:18px 20px;min-height:56px;list-style:none;display:flex;justify-content:space-between;gap:14px;align-items:center}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:1.4rem;color:var(--copper-dark);flex:none}
details[open] summary::after{content:"–"}
details p{padding:0 20px 18px;color:var(--muted)}
.owner{background:var(--teal);color:#eaf6f8;border-radius:26px;padding:40px;margin:56px 0 60px}
.owner h2{color:#fff;max-width:36rem}
.owner p{color:#cfe7ec;max-width:42rem;margin-top:12px}
.owner-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
.owner-grid div{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:19px}
.owner-grid b{font-family:Archivo;color:#fff;display:block;margin-bottom:6px}
.owner-grid p{margin:0;font-size:.93rem}
footer{border-top:1px solid var(--line);padding:30px 0 96px;color:var(--muted);font-size:.92rem}
footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.mobilebar{display:none}
@media(max-width:900px){
  .hero-grid,.pricing,.quote-wrap,.area,.emergency .grid{grid-template-columns:1fr}
  .services,.how,.owner-grid{grid-template-columns:1fr 1fr}
  .steps3{grid-template-columns:1fr}
  .hero-photo img{height:380px}
  .summary{position:static}
  .navlinks{display:none}
}
@media(max-width:600px){
  .services,.how,.owner-grid,.two{grid-template-columns:1fr}
  .hero{padding-top:30px}
  .hero-photo img{height:320px}
  .emergency,.owner{padding:24px 20px}
  form{padding:20px}
  .cta-row .btn{flex:1}
  .mobilebar{display:flex;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--surface);border-top:1px solid var(--line);padding:10px 14px calc(10px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}
  .mobilebar .btn{flex:1;min-height:52px}
  footer{padding-bottom:110px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style>
</head>
<body>

<div class="samplebar"><div class="wrap">
  <span><strong>Concept sample by Nirav Web Studio.</strong> BluePipe is a made-up company — your name, logo, phone, and towns go here.</span>
  <span class="pill">Portfolio sample</span>
</div></div>

<header><div class="wrap nav">
  <a class="brand" href="#top" aria-label="BluePipe Plumbing Co. home">
    <span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/></svg></span>
    <span>BluePipe<small>Plumbing Co.</small></span>
  </a>
  <nav class="navlinks" aria-label="Sections">
    <a href="#services">Services</a><a href="#pricing">Pricing</a><a href="#area">Service area</a><a href="#faq">FAQ</a>
  </nav>
  <a class="btn btn-copper" href="#quote" style="margin-left:auto;padding:11px 18px;min-height:48px">Get a quote</a>
</div></header>

<main id="top" class="wrap">
  <div class="hero"><div class="hero-grid">
    <div>
      <p class="eyebrow">Leaks · Drains · Water heaters · Emergencies</p>
      <h1>A leak shouldn't wait. <span class="hl">Neither should you.</span></h1>
      <p class="lede">Tell us what's dripping, clogged, or cold, and get a clear quote before any work starts. No guessing games, no surprise line items — just a plumber who shows up and fixes it.</p>
      <div class="cta-row">
        <a class="btn btn-copper" href="#quote">Request a quote</a>
        <a class="btn btn-ghost" href="#pricing">See sample prices</a>
      </div>
      <div class="trust">
        <span>✓ Upfront quote before work</span>
        <span>✓ Emergency slots held daily</span>
        <span>✓ Text updates on arrival</span>
      </div>
    </div>
    <div class="hero-photo">
      <img src="static/img/fbaa1c985caa.svg" alt="Plumber tightening the drain pipes under a bathroom sink with a wrench">
      <div class="quote-card">
        <div><b>Most repairs quoted on the spot</b><p>Example card — swap in your own promise.</p></div>
        <div class="price">from $149*</div>
      </div>
    </div>
  </div></div>

  <div class="emergency">
    <div class="grid">
      <div>
        <h2>Burst pipe right now?</h2>
        <p style="color:#c4dde3;margin-top:10px">Do these three things first, then request an emergency visit below. This kind of help-first section is what makes a panicked homeowner call <em>you</em> instead of the next listing.</p>
        <a class="btn btn-copper" href="#quote" data-pick="Emergency plumbing" data-urgency="Emergency — today" style="margin-top:18px">Request emergency help</a>
      </div>
      <div class="steps3">
        <div class="step"><div class="num">1</div><b>Shut off the water</b><p>Close the main valve, usually near the street or where the line enters the house.</p></div>
        <div class="step"><div class="num">2</div><b>Kill the water heater</b><p>Turn it off so it doesn't run dry and damage itself while the water is off.</p></div>
        <div class="step"><div class="num">3</div><b>Drain &amp; document</b><p>Open a low faucet to drain lines, then snap photos for insurance before cleanup.</p></div>
      </div>
    </div>
  </div>

  <section id="services">
    <div class="sec-head">
      <p class="eyebrow">Services</p>
      <h2>What we fix, install, and unclog</h2>
      <p>Every service names the warning signs homeowners actually Google at 11 p.m. — and ends with a price range and a button, so a worried visitor becomes a quote request.</p>
    </div>
    <div class="services" id="serviceGrid"></div>
  </section>

  <section>
    <div class="sec-head"><p class="eyebrow">How it works</p><h2>From drip to done in three steps</h2></div>
    <div class="how">
      <div class="card"><div class="body"><div class="big">01</div><h3>Describe the problem</h3><p>Pick a service, say how urgent it is, and add a photo if you have one. Takes about a minute.</p></div></div>
      <div class="card"><div class="body"><div class="big">02</div><h3>Get a clear quote</h3><p>You see the price range up front and approve the exact number before tools come out.</p></div></div>
      <div class="card"><div class="body"><div class="big">03</div><h3>Fixed &amp; cleaned up</h3><p>The repair is tested in front of you, the area is left clean, and you get the invoice by text or email.</p></div></div>
    </div>
  </section>

  <section id="pricing">
    <div class="sec-head">
      <p class="eyebrow">Pricing guidance</p>
      <h2>Honest ranges, before anyone knocks</h2>
      <p>Most plumbing sites hide prices and lose the click. Publishing ranges builds trust — the owner sets the real numbers.</p>
    </div>
    <div class="pricing">
      <table aria-label="Sample price ranges">
        <thead><tr><th>Job</th><th>Sample range*</th></tr></thead>
        <tbody id="priceRows"></tbody>
      </table>
      <div class="note">
        <h3>* Sample ranges for this concept</h3>
        <p>These are placeholder figures to show the layout — a real company replaces them with its own pricing, trip fees, and warranty terms. The final quote always depends on access, parts, and what the plumber finds on site, and it's approved by the homeowner before work begins.</p>
      </div>
    </div>
  </section>

  <section id="quote">
    <div class="sec-head">
      <p class="eyebrow">Quote request</p>
      <h2>Tell us what's going on</h2>
      <p>Try the flow a homeowner would use. This demo builds the request summary on the right — it sends nothing anywhere.</p>
    </div>
    <div class="quote-wrap">
      <form id="quoteForm" novalidate>
        <fieldset>
          <legend>1. What do you need?</legend>
          <div class="chips" id="serviceChips"></div>
        </fieldset>
        <fieldset>
          <legend>2. How urgent is it?</legend>
          <div class="chips" id="urgencyChips">
            <button type="button" class="chip urgent" data-v="Emergency — today" aria-pressed="false">Emergency — today</button>
            <button type="button" class="chip" data-v="This week" aria-pressed="true">This week</button>
            <button type="button" class="chip" data-v="Just planning" aria-pressed="false">Just planning</button>
          </div>
        </fieldset>
        <div class="two">
          <div class="field"><label class="lab" for="prop">Property type</label>
            <select id="prop"><option>Single-family home</option><option>Condo / townhouse</option><option>Rental property</option><option>Small business</option></select></div>
          <div class="field"><label class="lab" for="window">Preferred window</label>
            <select id="window"><option>Morning (8–11)</option><option>Midday (11–2)</option><option>Afternoon (2–5)</option><option>First available</option></select></div>
        </div>
        <div class="field"><label class="lab" for="details">What's happening?</label>
          <textarea id="details" placeholder="e.g. Kitchen sink drains slowly and gurgles. Started two days ago."></textarea>
          <small>Details like this help the plumber bring the right parts the first time.</small></div>
        <div class="two">
          <div class="field"><label class="lab" for="name">Your name</label><input id="name" autocomplete="name" placeholder="Alex Rivera"></div>
          <div class="field"><label class="lab" for="phone">Phone for the quote</label><input id="phone" type="tel" autocomplete="tel" placeholder="(555) 010-1234"></div>
        </div>
        <button class="btn btn-copper" type="submit" style="width:100%">Build my quote request</button>
        <p style="color:var(--muted);font-size:.88rem;margin-top:12px;text-align:center">Demo only — nothing is sent or saved. On a live site this goes straight to the company's phone and inbox.</p>
      </form>
      <aside class="summary" aria-live="polite">
        <h3>Your request</h3>
        <p class="sub">Updates as you tap — this is exactly what the office would receive.</p>
        <div class="sum-row"><span>Service</span><span id="sService">Leak repair</span></div>
        <div class="sum-row"><span>Urgency</span><span id="sUrgency">This week</span></div>
        <div class="sum-row"><span>Property</span><span id="sProp">Single-family home</span></div>
        <div class="sum-row"><span>Window</span><span id="sWindow">Morning (8–11)</span></div>
        <div class="est"><span style="color:#b9d6dd;font-size:.85rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase">Sample range for this job*</span><b id="sRange">$149 – $450</b><p id="sRangeNote">Final quote confirmed on site before work starts.</p></div>
        <button class="btn btn-ghost" id="copyBtn" type="button" style="color:#fff;border-color:rgba(255,255,255,.4)">Copy request summary</button>
        <div class="sent" id="sentMsg"></div>
      </aside>
    </div>
  </section>

  <section id="area">
    <div class="sec-head">
      <p class="eyebrow">Service area</p>
      <h2>Where the truck rolls</h2>
      <p>Example neighborhoods for the concept — a real site lists the owner's actual towns, which also helps it show up in local searches.</p>
    </div>
    <div class="area">
      <div class="towns" aria-label="Example service area">
        <span>Downtown</span><span>North Side</span><span>Riverbend</span><span>Oak Hills</span><span>Maple Grove</span><span>Lakeside</span><span>Old Town</span><span>Westfield</span><span>Cedar Park</span><span>+ nearby suburbs</span>
      </div>
      <div class="zipbox">
        <h3 style="font-size:1.15rem">Check your ZIP</h3>
        <p style="color:var(--muted);font-size:.94rem;margin-top:6px">On a live site, this instantly confirms coverage so homeowners don't bounce to a competitor.</p>
        <div class="ziprow">
          <input id="zip" inputmode="numeric" maxlength="5" placeholder="ZIP code" aria-label="ZIP code">
          <button class="btn btn-teal" id="zipBtn" type="button">Check</button>
        </div>
        <p id="zipResult">Try any 5-digit ZIP to see how the check responds.</p>
      </div>
    </div>
  </section>

  <section id="faq">
    <div class="sec-head"><p class="eyebrow">FAQ</p><h2>Questions homeowners ask first</h2></div>
    <details><summary>Do you charge just to come look?</summary><p>Example answer: the visit fee is quoted before booking and applied toward the repair if you go ahead. A real company puts its own policy here — answering it up front removes the #1 reason people hesitate to call.</p></details>
    <details><summary>How fast can you get here for an emergency?</summary><p>Example answer: emergency slots are held every day, and the quote form flags urgent jobs so they jump the queue. The owner sets the real response promise.</p></details>
    <details><summary>Will I know the price before work starts?</summary><p>Yes — that's the point of the ranges on this page. The plumber confirms the exact number on site, and nothing starts until you approve it.</p></details>
    <details><summary>Should I repair or replace my water heater?</summary><p>Example answer: if it's over 10 years old, rusting at the base, or on its second repair, replacement usually wins. A real site can link this to a water-heater guide that brings in search traffic.</p></details>
    <details><summary>What areas do you cover?</summary><p>See the service-area section above. On a live site this answer names the real towns so both homeowners and search engines know exactly where the company works.</p></details>
  </section>

  <div class="owner">
    <p class="eyebrow" style="color:#ffb38a">For plumbing owners</p>
    <h2>Own a plumbing company? This could be your site.</h2>
    <p>BluePipe is a concept built by <strong style="color:#fff">Nirav Web Studio</strong> to show what's possible. Your version gets your name, your colors, your real prices, your towns, and a quote form that lands on your phone — so the next homeowner with a burst pipe finds you first.</p>
    <div class="owner-grid">
      <div><b>Built to get calls</b><p>Emergency help up top, prices in the open, and a quote button that follows the visitor down the page.</p></div>
      <div><b>Your business, your words</b><p>Services, ranges, service area, and policies all swapped to match how you actually run jobs.</p></div>
      <div><b>Fast on a phone</b><p>Most plumbing searches happen on a phone with water on the floor. This layout is made for that moment.</p></div>
    </div>
  </div>
</main>

<footer><div class="wrap">
  <span><b style="color:var(--ink)">BluePipe Plumbing Co.</b> — a fictional company in a concept sample. No real phone, license, or reviews are shown.</span>
  <span>Designed by Nirav Web Studio</span>
</div></footer>

<div class="mobilebar">
  <a class="btn btn-ghost" href="#services">Services</a>
  <a class="btn btn-copper" href="#quote">Get a quote</a>
</div>

<script>
var SERVICES=[
 {name:"Leak repair",img:"static/img/8685611136cd.svg",alt:"Plumber repairing drain pipes beneath a sink",desc:"Dripping joints, pinhole leaks, and mystery water stains found and fixed before they become floor damage.",signs:"Water stains, musty smell, rising water bill",range:"$149 – $450",low:149,high:450,icon:'<path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3z"/>'},
 {name:"Drain cleaning",img:"static/img/b4d05453c4ac.svg",alt:"Plumber clearing a clogged drain under a kitchen sink",desc:"Slow sinks, gurgling toilets, and full backups cleared with the right tool for the clog — not just a plunger and hope.",signs:"Slow drains, gurgling, sewer smell",range:"$129 – $375",low:129,high:375,icon:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/>'},
 {name:"Water heaters",img:"static/img/0d21ed5f23f7.svg",alt:"Plumber installing a tank water heater with copper piping",desc:"Repair, replacement, and tankless upgrades sized for your household, so showers stay hot back-to-back.",signs:"Rusty water, rumbling tank, lukewarm showers",range:"$450 – $2,400",low:450,high:2400,icon:'<rect x="7" y="3" width="10" height="18" rx="4"/><path d="M12 8c1.2 1.4 2 2.6 2 3.6a2 2 0 1 1-4 0C10 10.6 10.8 9.4 12 8z"/>'},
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
  return lines.join("\\n");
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
  if(!/^\\d{5}$/.test(z)){r.innerHTML="Enter a 5-digit ZIP code to try the check.";return}
  r.innerHTML="<b>✓ "+z+" — covered in this demo.</b> On a live site, the owner's real ZIP list decides this answer, and uncovered areas get a polite referral message instead.";
});
$("zip").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("zipBtn").click()}});
update();
<\/script>
</body>
</html>
`,
"northline-electric":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Northline Electric — Sample Site by Nirav Web Studio</title>
<meta name="description" content="A portfolio concept website for an electrical contractor, built by Nirav Web Studio. Fictional company, sample pricing.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#ffffff; --surface:#f4f5f7; --card:#ffffff;
  --ink:#171a1f; --muted:#565d68; --line:#e2e5ea;
  --char:#171a1f; --char2:#22262e;
  --amber:#f5b301; --amber-d:#c98f00; --amber-soft:#fff6dd;
  --navy:#0b1f3a; --blue:#1e7bff;
  --radius:14px;
  --shadow:0 10px 30px rgba(23,26,31,.10);
}
@media (prefers-color-scheme: dark){
  :root{ --bg:#121418; --surface:#1a1d23; --card:#1e222a; --ink:#f2f3f5; --muted:#a7adb8; --line:#2c313b; --amber-soft:#2a2410; --shadow:0 10px 30px rgba(0,0,0,.4); }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:"Barlow",system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
img{max-width:100%;display:block}
a{color:inherit}
button,input,select,textarea{font:inherit}
button,[role=button],select,summary{min-height:2.25rem}
.wrap{max-width:1140px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:"Barlow Condensed",sans-serif;line-height:1.02;margin:0;text-transform:uppercase;letter-spacing:.01em}
h2{font-size:clamp(2rem,5vw,3rem);font-weight:700}
h2 .hl{color:var(--amber-d)}
@media (prefers-color-scheme:dark){h2 .hl{color:var(--amber)}}
.lede{color:var(--muted);max-width:640px;font-size:1.06rem}
section{padding:72px 0}
.mono{font-family:"IBM Plex Mono",monospace}

/* sample banner */
.sample-bar{background:var(--navy);color:#dbe7ff;font-size:.86rem;padding:9px 0}
.sample-bar .wrap{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.sample-bar b{color:#fff}
.sample-bar .tag{background:var(--blue);color:#fff;font-weight:700;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:99px;white-space:nowrap}

/* header */
header{position:sticky;top:0;z-index:50;background:var(--char);color:#fff;box-shadow:0 2px 14px rgba(0,0,0,.25)}
.header-in{display:flex;align-items:center;gap:18px;padding:12px 0}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:"Barlow Condensed";font-size:1.55rem;font-weight:700;text-transform:uppercase;letter-spacing:.02em;line-height:1}
.logo small{display:block;font-family:"IBM Plex Mono";font-size:.58rem;letter-spacing:.28em;color:var(--amber);font-weight:600}
.bolt{width:38px;height:38px;background:var(--amber);border-radius:9px;display:grid;place-items:center;flex:none}
nav.main{display:flex;gap:4px;margin-left:auto}
nav.main a{text-decoration:none;font-weight:600;font-size:.95rem;padding:10px 12px;border-radius:8px;color:#e8eaee}
nav.main a:hover{background:rgba(255,255,255,.09);color:#fff}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;text-decoration:none;font-weight:700;border-radius:10px;padding:13px 22px;font-size:1rem;transition:transform .12s,background .12s}
.btn:active{transform:scale(.98)}
.btn-amber{background:var(--amber);color:#171a1f}
.btn-amber:hover{background:#ffc61a}
.btn-ghost{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.55)}
.btn-ghost:hover{border-color:#fff}
.btn-dark{background:var(--char);color:#fff}
.btn-sm{padding:10px 16px;font-size:.94rem}
.header-cta{margin-left:6px;white-space:nowrap}
@media(max-width:820px){nav.main{display:none}.header-cta{margin-left:auto}}

/* hero */
.hero{position:relative;background:var(--char);color:#fff;overflow:hidden}
.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(92deg,rgba(18,20,24,.94) 30%,rgba(18,20,24,.55) 65%,rgba(18,20,24,.25))}
.hero-in{position:relative;z-index:2;padding:84px 0 76px;max-width:680px}
.hero .kicker{font-family:"IBM Plex Mono";color:var(--amber);font-size:.82rem;letter-spacing:.14em;text-transform:uppercase;font-weight:600}
.hero h1{font-size:clamp(3rem,8.5vw,5.2rem);font-weight:700;margin:14px 0 16px}
.hero h1 .hl{color:var(--amber)}
.hero p{font-size:1.18rem;color:#e6e8ec;max-width:540px;margin:0 0 28px}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap}
.hero-ctas .btn{padding:16px 26px;font-size:1.05rem}
.call-note{margin-top:16px;font-size:.92rem;color:#c9ced8}
.call-note b{color:#fff}
.trust{display:flex;gap:10px;flex-wrap:wrap;margin-top:34px}
.trust span{border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:7px 14px;font-size:.88rem;font-weight:600;background:rgba(18,20,24,.45)}
.trust span::before{content:"✓ ";color:var(--amber);font-weight:700}

/* emergency strip */
.strip{background:var(--amber);color:#171a1f}
.strip .wrap{display:flex;gap:14px;align-items:center;justify-content:space-between;padding-top:16px;padding-bottom:16px;flex-wrap:wrap}
.strip p{margin:0;font-weight:600;font-size:1.02rem}
.strip p b{font-family:"Barlow Condensed";text-transform:uppercase;font-size:1.25rem;letter-spacing:.02em}

/* services */
.svc-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:28px;margin-top:36px;align-items:start}
.svc-list{display:flex;flex-direction:column;gap:10px}
.svc-btn{display:flex;align-items:center;gap:14px;text-align:left;background:var(--card);border:1.5px solid var(--line);border-radius:var(--radius);padding:16px 18px;cursor:pointer;color:var(--ink);width:100%}
.svc-btn .ic{width:44px;height:44px;flex:none;border-radius:10px;background:var(--surface);display:grid;place-items:center}
.svc-btn .ic svg{width:24px;height:24px;stroke:var(--amber-d)}
@media(prefers-color-scheme:dark){.svc-btn .ic svg{stroke:var(--amber)}}
.svc-btn b{font-size:1.05rem;display:block;line-height:1.25}
.svc-btn span{color:var(--muted);font-size:.9rem}
.svc-btn .from{margin-left:auto;text-align:right;flex:none}
.svc-btn .from small{display:block;color:var(--muted);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}
.svc-btn .from b{font-family:"IBM Plex Mono";font-size:1rem}
.svc-btn[aria-selected=true]{border-color:var(--amber);background:var(--amber-soft);box-shadow:var(--shadow)}
.svc-btn[aria-selected=true] .ic{background:var(--amber)}
.svc-btn[aria-selected=true] .ic svg{stroke:#171a1f}
.svc-panel{background:var(--char);color:#fff;border-radius:18px;overflow:hidden;box-shadow:var(--shadow);position:sticky;top:92px}
.svc-panel img{height:230px;width:100%;object-fit:cover}
.svc-panel .body{padding:26px}
.svc-panel h3{font-size:2rem}
.svc-panel p{color:#d5d9e0;margin:10px 0 16px}
.svc-panel ul{margin:0 0 20px;padding:0;list-style:none;display:grid;gap:8px}
.svc-panel li{padding-left:26px;position:relative;color:#e8eaee}
.svc-panel li::before{content:"⚡";position:absolute;left:0;color:var(--amber);font-size:.85rem;top:2px}
.panel-foot{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,.16);padding-top:18px}
.panel-foot .price small{display:block;color:#aeb4bf;font-size:.74rem;text-transform:uppercase;letter-spacing:.07em}
.panel-foot .price b{font-family:"IBM Plex Mono";font-size:1.3rem;color:var(--amber)}
@media(max-width:860px){.svc-grid{grid-template-columns:1fr}.svc-panel{position:static}}

/* steps */
.steps{background:var(--surface)}
.steps-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}
.step{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:26px}
.step .num{font-family:"Barlow Condensed";font-size:2.6rem;font-weight:700;color:var(--amber);line-height:1;-webkit-text-stroke:1.5px var(--amber-d)}
.step h3{font-size:1.45rem;margin:12px 0 8px}
.step p{color:var(--muted);margin:0}
@media(max-width:760px){.steps-grid{grid-template-columns:1fr}}

/* pricing */
.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}
.price-card{border:1.5px solid var(--line);border-radius:var(--radius);padding:24px;background:var(--card)}
.price-card.featured{border-color:var(--amber);background:var(--amber-soft)}
.price-card .badge{display:inline-block;background:var(--amber);color:#171a1f;font-weight:700;font-size:.72rem;letter-spacing:.07em;text-transform:uppercase;padding:3px 10px;border-radius:99px;margin-bottom:12px}
.price-card h3{font-size:1.5rem}
.price-card .range{font-family:"IBM Plex Mono";font-size:1.45rem;font-weight:600;margin:10px 0 4px}
.price-card .range small{font-size:.85rem;color:var(--muted);font-family:"Barlow"}
.price-card p{color:var(--muted);margin:6px 0 0;font-size:.95rem}
.fine{color:var(--muted);font-size:.9rem;margin-top:20px;max-width:760px}
@media(max-width:860px){.price-grid{grid-template-columns:1fr}}

/* quote */
.quote-sec{background:var(--char);color:#fff}
.quote-sec .lede{color:#c4c9d2}
.quote-grid{display:grid;grid-template-columns:1.25fr .85fr;gap:30px;margin-top:36px;align-items:start}
form.quote{background:#fff;color:#171a1f;border-radius:18px;padding:28px;box-shadow:var(--shadow)}
@media(prefers-color-scheme:dark){form.quote{background:var(--card);color:var(--ink)}}
.f-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.field{margin-bottom:16px}
.field label{display:block;font-weight:700;font-size:.92rem;margin-bottom:6px}
.field input,.field select,.field textarea{width:100%;border:1.5px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--bg);color:var(--ink);min-height:48px}
.field textarea{min-height:96px;resize:vertical}
.field input:focus,.field select:focus,.field textarea:focus{outline:3px solid rgba(245,179,1,.45);border-color:var(--amber)}
.pills{display:flex;gap:8px;flex-wrap:wrap}
.pill{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:10px 16px;font-weight:600;cursor:pointer;min-height:44px}
.pill[aria-pressed=true]{background:var(--char);color:#fff;border-color:var(--char)}
.pill.urgent[aria-pressed=true]{background:#c62f1d;border-color:#c62f1d}
.err{color:#c62f1d;font-weight:600;font-size:.92rem;display:none;margin:0 0 12px}
.summary{background:var(--char2);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:26px;position:sticky;top:92px}
.summary h3{font-size:1.6rem;color:var(--amber)}
.summary .empty{color:#aeb4bf}
.summary dl{margin:16px 0;display:grid;gap:12px}
.summary dt{font-size:.74rem;text-transform:uppercase;letter-spacing:.08em;color:#9aa1ad;font-weight:700}
.summary dd{margin:2px 0 0;font-weight:600;word-break:break-word}
.summary .est{border-top:1px dashed rgba(255,255,255,.25);padding-top:16px;margin-top:4px}
.summary .est b{font-family:"IBM Plex Mono";color:var(--amber);font-size:1.25rem}
.summary .note{color:#9aa1ad;font-size:.86rem}
.copied{color:#7ee2a0;font-weight:700;font-size:.92rem;display:none;margin-top:10px}
@media(max-width:860px){.quote-grid{grid-template-columns:1fr}.summary{position:static}.f-row{grid-template-columns:1fr}}

/* area + faq */
.area-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:start}
.towns{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}
.towns span{background:var(--surface);border:1px solid var(--line);padding:9px 15px;border-radius:99px;font-weight:600;font-size:.94rem}
.towns span::before{content:"📍 ";font-size:.82rem}
details{border:1px solid var(--line);border-radius:12px;background:var(--card);margin-bottom:10px;overflow:hidden}
summary{cursor:pointer;font-weight:700;padding:16px 18px;list-style:none;display:flex;justify-content:space-between;gap:12px;align-items:center}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:1.4rem;color:var(--amber-d);font-weight:700;line-height:1}
details[open] summary::after{content:"–"}
details .a{padding:0 18px 18px;color:var(--muted);margin:0}
@media(max-width:860px){.area-grid{grid-template-columns:1fr}}

/* pitch */
.pitch{background:linear-gradient(135deg,var(--navy),#0e2c52);color:#fff}
.pitch .kicker{font-family:"IBM Plex Mono";color:#7db4ff;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;font-weight:600}
.pitch h2{margin:12px 0 14px}
.pitch h2 .hl{color:var(--blue)}
.pitch p{color:#c9d9f2;max-width:660px;font-size:1.06rem}
.pitch-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:32px 0}
.pitch-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:var(--radius);padding:22px}
.pitch-card h3{font-size:1.4rem;color:#fff}
.pitch-card p{font-size:.96rem;margin:8px 0 0}
.btn-blue{background:var(--blue);color:#fff}
.btn-blue:hover{background:#3d8bff}
@media(max-width:860px){.pitch-grid{grid-template-columns:1fr}}

footer{background:var(--char);color:#aeb4bf;padding:36px 0 110px;font-size:.92rem}
footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
footer b{color:#fff}
@media(min-width:861px){footer{padding-bottom:40px}}

/* mobile sticky bar */
.mobile-bar{display:none}
@media(max-width:860px){
  .mobile-bar{display:grid;grid-template-columns:1fr 1fr;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:60;background:rgba(23,26,31,.96);padding:12px 16px calc(12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}
  .mobile-bar .btn{padding:14px 10px}
  section{padding:54px 0}
  .hero-in{padding:56px 0 60px}
}
@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style>
</head>
<body>

<div class="sample-bar"><div class="wrap">
  <span class="tag">Portfolio sample</span>
  <span><b>Northline Electric is fictional.</b> This concept site was built by <b>Nirav Web Studio</b> to show electrical contractors what their website could look like. Prices are sample ranges; the quote form sends nothing.</span>
</div></div>

<header><div class="wrap header-in">
  <a class="logo" href="#top" aria-label="Northline Electric home">
    <span class="bolt" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="#171a1f"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></span>
    <span>Northline<small>Electric Co.</small></span>
  </a>
  <nav class="main" aria-label="Main">
    <a href="#services">Services</a><a href="#pricing">Pricing</a><a href="#area">Service area</a><a href="#faq">FAQ</a>
  </nav>
  <a class="btn btn-amber btn-sm header-cta" href="#quote">Get a quote</a>
</div></header>

<main id="top">
<!-- HERO -->
<div class="hero">
  <img class="bg" src="static/img/a096fdd21d03.svg" alt="Electrician in a hard hat working inside an open electrical panel">
  <div class="wrap"><div class="hero-in">
    <div class="kicker">Residential electrical · Done right</div>
    <h1>Power problems? <span class="hl">Fixed right,</span> priced up front.</h1>
    <p>Panel upgrades, lighting, ceiling fans, EV chargers, and the mystery outage nobody else could find. You approve the flat-rate price before any work starts — no hourly meter running.</p>
    <div class="hero-ctas">
      <a class="btn btn-amber" href="#quote">⚡ Get my quote</a>
      <a class="btn btn-ghost" href="#services">See services &amp; prices</a>
    </div>
    <p class="call-note">Prefer to talk? Call <b>(555) 010-0199</b> <span aria-hidden="true">·</span> sample number — a real client's number goes here.</p>
    <div class="trust">
      <span>Flat-rate quotes before work</span><span>Same-week appointments</span><span>Work guaranteed in writing</span>
    </div>
  </div></div>
</div>

<div class="strip"><div class="wrap">
  <p><b>Something sparking, buzzing, or dead?</b> &nbsp;Flickering lights and tripping breakers rarely fix themselves.</p>
  <a class="btn btn-dark btn-sm" href="#quote" data-service="troubleshooting">Book a diagnostic visit</a>
</div></div>

<!-- SERVICES -->
<section id="services"><div class="wrap">
  <h2>What we <span class="hl">fix &amp; install</span></h2>
  <p class="lede">Tap a service to see what's included and a sample price range — then send it straight into the quote form. On a real site, these are the exact jobs homeowners search for.</p>
  <div class="svc-grid">
    <div class="svc-list" role="tablist" aria-label="Electrical services" id="svcList"></div>
    <article class="svc-panel" id="svcPanel" aria-live="polite"></article>
  </div>
</div></section>

<!-- STEPS -->
<section class="steps"><div class="wrap">
  <h2>From call to <span class="hl">lights on</span></h2>
  <div class="steps-grid">
    <div class="step"><div class="num">01</div><h3>Tell us what's happening</h3><p>Use the quote form or call. Photos of your panel or fixture help us arrive with the right parts the first time.</p></div>
    <div class="step"><div class="num">02</div><h3>Approve a flat price</h3><p>We inspect, explain your options in plain language, and quote one flat rate. No work starts until you say go.</p></div>
    <div class="step"><div class="num">03</div><h3>Done, tested, guaranteed</h3><p>We test everything with you, label the panel, clean up, and back the work with a written guarantee.</p></div>
  </div>
</div></section>

<!-- PRICING -->
<section id="pricing"><div class="wrap">
  <h2>Sample <span class="hl">price ranges</span></h2>
  <p class="lede">Most electrical websites hide pricing and lose the customer. Showing honest ranges builds trust before the first call. These figures are illustrative samples for this concept.</p>
  <div class="price-grid">
    <div class="price-card"><h3>Diagnostic visit</h3><div class="range">$89–$149 <small>flat</small></div><p>Find the fault, explain it, and quote the repair. Fee credited toward the job if you go ahead.</p></div>
    <div class="price-card"><h3>Ceiling fan install</h3><div class="range">$175–$325 <small>per fan</small></div><p>Existing ceiling box, fan supplied by you. Includes balancing, remote setup, and disposal of the old fixture.</p></div>
    <div class="price-card featured"><span class="badge">Most requested</span><h3>EV charger install</h3><div class="range">$650–$1,400 <small>typical</small></div><p>Level 2 charger, dedicated circuit, permit paperwork handled. Price depends on distance from your panel.</p></div>
    <div class="price-card"><h3>Recessed lighting</h3><div class="range">$150–$275 <small>per light</small></div><p>LED wafer lights with dimmer, patched and ready for paint. Volume pricing for whole rooms.</p></div>
    <div class="price-card"><h3>Panel upgrade</h3><div class="range">$1,800–$3,500 <small>100A → 200A</small></div><p>New panel, breakers, labeling, and inspection coordination. The upgrade that makes EV + AC + everything possible.</p></div>
    <div class="price-card"><h3>Outlets &amp; switches</h3><div class="range">$125–$250 <small>per visit</small></div><p>GFCI protection, USB outlets, smart switches, and fixing the ones that stopped working.</p></div>
  </div>
  <p class="fine">Sample ranges only — a real contractor would publish their own numbers here. Final price is always quoted flat, in writing, after an on-site look. Permits and inspection fees vary by town.</p>
</div></section>

<!-- QUOTE -->
<section class="quote-sec" id="quote"><div class="wrap">
  <h2>Request your <span class="hl">quote</span></h2>
  <p class="lede">Try it: pick a job, tell us how urgent it is, and watch your request summary build itself. On a live site this lands in the contractor's inbox and phone — here, nothing is sent anywhere.</p>
  <div class="quote-grid">
    <form class="quote" id="quoteForm" novalidate>
      <p class="err" id="formErr" role="alert"></p>
      <div class="f-row">
        <div class="field"><label for="qName">Your name</label><input id="qName" type="text" placeholder="e.g. Jordan Miller" autocomplete="name"></div>
        <div class="field"><label for="qContact">Phone or email</label><input id="qContact" type="text" placeholder="How should we reply?" autocomplete="email"></div>
      </div>
      <div class="field"><label for="qService">What do you need?</label>
        <select id="qService"></select>
      </div>
      <div class="field"><label>How urgent is it?</label>
        <div class="pills" id="urgencyPills">
          <button type="button" class="pill" data-v="Planning ahead" aria-pressed="true">Planning ahead</button>
          <button type="button" class="pill" data-v="This week" aria-pressed="false">This week</button>
          <button type="button" class="pill urgent" data-v="Urgent — no power / sparking" aria-pressed="false">⚠ Urgent</button>
        </div>
      </div>
      <div class="f-row">
        <div class="field"><label for="qHome">Home type</label>
          <select id="qHome"><option>Single-family house</option><option>Townhome / condo</option><option>Apartment</option><option>Small business</option></select>
        </div>
        <div class="field"><label for="qWhen">Preferred time</label>
          <select id="qWhen"><option>Weekday morning</option><option>Weekday afternoon</option><option>Weekday evening</option><option>Saturday</option><option>First available</option></select>
        </div>
      </div>
      <div class="field"><label for="qDetails">Tell us about the job</label>
        <textarea id="qDetails" placeholder="e.g. Breaker trips whenever the microwave and toaster run together. Panel is in the garage."></textarea>
      </div>
      <button type="submit" class="btn btn-amber" style="width:100%;padding:16px">Build my quote request</button>
      <p style="color:var(--muted);font-size:.88rem;margin:12px 0 0;text-align:center">Demo form — nothing you type here is sent or saved.</p>
    </form>
    <aside class="summary" id="summary" aria-live="polite">
      <h3>Your request</h3>
      <p class="empty">Fill in the form and your quote request will appear here, ready to copy — exactly what a contractor would receive.</p>
    </aside>
  </div>
</div></section>

<!-- AREA + FAQ -->
<section id="area"><div class="wrap"><div class="area-grid">
  <div>
    <h2>Service <span class="hl">area</span></h2>
    <p class="lede">A real version of this page names every town the contractor serves — that's how homeowners searching “electrician near me” actually find them. Sample area shown:</p>
    <div class="towns">
      <span>Downtown</span><span>Northside</span><span>Riverside</span><span>Oak Heights</span><span>Maplewood</span><span>Lakeview</span><span>Old Town</span><span>Westfield</span><span>Cedar Grove</span><span>Brookfield</span>
    </div>
    <p class="fine">Outside the area? On a live site, this is where a “check my ZIP code” box would go — one more way to turn visitors into calls instead of bounces.</p>
    <img src="static/img/ad1a674b44dc.svg" alt="Modern kitchen with three pendant lights over an island" style="border-radius:16px;margin-top:24px;height:260px;width:100%;object-fit:cover">
  </div>
  <div id="faq">
    <h2>Homeowner <span class="hl">questions</span></h2>
    <div style="height:22px"></div>
    <details><summary>Do I need a permit for this work?</summary><p class="a">Panel upgrades, new circuits, and EV chargers usually require a permit and inspection; swapping a fixture usually doesn't. A good contractor handles the paperwork and tells you upfront which jobs need it.</p></details>
    <details><summary>Why does my breaker keep tripping?</summary><p class="a">It's doing its job — something on that circuit is drawing too much current or faulting. Common culprits are space heaters, kitchen appliances sharing a circuit, or a failing breaker. Repeated trips are worth a diagnostic visit, not a bigger breaker.</p></details>
    <details><summary>Can my panel handle an EV charger?</summary><p class="a">Often yes, especially with a 200-amp service. If your panel is full or undersized, options include a load-management device or a panel upgrade — an electrician can measure your actual load and tell you which you need.</p></details>
    <details><summary>How much will it cost, really?</summary><p class="a">That's what the ranges above are for. After a quick look at the job, you get one flat price in writing before work begins — the number doesn't grow because the job took longer than expected.</p></details>
    <details><summary>Is it safe to wait on flickering lights?</summary><p class="a">Occasional flicker when the AC kicks on can be normal. Flickering in one room, buzzing, warm outlets, or a burning smell are not — turn the circuit off and get it checked promptly.</p></details>
  </div>
</div></div></section>

<!-- PITCH -->
<section class="pitch"><div class="wrap">
  <div class="kicker">For electrical business owners</div>
  <h2>Own an electrical company? <span class="hl">This could be your site.</span></h2>
  <p>Northline Electric doesn't exist — but your company does, and right now a homeowner with a dead panel is choosing between you and whoever shows up first with prices, photos, and a quote form that works on a phone. This concept was built by <b style="color:#fff">Nirav Web Studio</b> to show what's possible.</p>
  <div class="pitch-grid">
    <div class="pitch-card"><h3>Your name, your towns</h3><p>Logo, colors, phone number, license details, and every service area you actually cover — swapped in for the sample content.</p></div>
    <div class="pitch-card"><h3>Quotes that reach you</h3><p>The form above, wired to your email and phone, so a request at 9pm is waiting when you check in the morning — not lost.</p></div>
    <div class="pitch-card"><h3>Priced for local business</h3><p>Starter sites from $399 with monthly care plans, built by a local student developer who answers his own messages.</p></div>
  </div>
  <a class="btn btn-blue" href="#quote">See the quote form again ↑</a>
  <p style="margin-top:18px;font-size:.94rem">Interested? Reach Nirav Web Studio through the same place you found this sample — contact details go here on the live version.</p>
</div></section>
</main>

<footer><div class="wrap">
  <div><b>Northline Electric Co.</b> — a fictional company in a portfolio concept by Nirav Web Studio.<br>Sample phone (555) 010-0199 · Sample pricing · No real services are offered here.</div>
  <div>Built with HTML, CSS &amp; JavaScript.<br>Photos: stock imagery for concept use.</div>
</div></footer>

<div class="mobile-bar">
  <a class="btn btn-ghost" href="#services">Services</a>
  <a class="btn btn-amber" href="#quote">⚡ Get a quote</a>
</div>

<script>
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
   range:'$1,800 – $3,500', img:'static/img/a096fdd21d03.svg', alt:'Electrician working inside an open electrical panel',
   desc:'An undersized or aging panel is behind most “we can\\'t add that” problems. We replace it with a modern 200-amp panel with room to grow — EV charger, hot tub, workshop and all.',
   points:['New panel, breakers & whole-home surge protection','Every circuit labeled and tested with you','Permit & inspection coordinated for you','Most upgrades finished in one day']},
  {id:'ev', name:'EV charger installation', short:'Level 2 home charging, done to code', from:'$650',
   range:'$650 – $1,400', img:'static/img/9a7dd6d073f0.svg', alt:'Technician installing a wall-mounted EV charger in a garage',
   desc:'Wake up to a full battery. We install Level 2 chargers with a dedicated circuit sized for your car and your panel — and tell you honestly if you need a panel upgrade first.',
   points:['Load calculation before we quote','Dedicated 240V circuit & clean conduit runs','Permit paperwork handled','Works with all major charger brands']},
  {id:'lighting', name:'Lighting design & install', short:'Recessed, pendant & under-cabinet lighting', from:'$150',
   range:'$150 – $275 / light', img:'static/img/ad1a674b44dc.svg', alt:'Kitchen island lit by three pendant lights',
   desc:'The fastest way to make a kitchen or living room feel new. We plan placement with you, install dimmable LED lighting, and patch so it looks like it was always there.',
   points:['Recessed, pendant & under-cabinet lighting','Dimmers and smart controls','Layout help — no guesswork on spacing','Dust-controlled drilling, clean finish']},
  {id:'fan', name:'Ceiling fans', short:'Install, replace & balance', from:'$175',
   range:'$175 – $325 / fan', img:'static/img/ad1a674b44dc.svg', alt:'Bright modern kitchen with pendant lighting',
   desc:'A wobbling, humming fan is usually a mounting problem, not a fan problem. We install fan-rated boxes, hang and balance your fan, and set up the remote before we leave.',
   points:['Fan-rated ceiling boxes where needed','Balancing kit included — no wobble','Remote & wall-control setup','Old fixture hauled away']},
  {id:'troubleshooting', name:'Troubleshooting & repair', short:'Dead outlets, tripping breakers, mystery outages', from:'$89',
   range:'$89 – $149 diagnostic', img:'static/img/a096fdd21d03.svg', alt:'Electrician inspecting breakers inside a panel',
   desc:'Half the house dark? One outlet dead for no reason? We trace the fault methodically, show you what failed, and quote the repair flat — the diagnostic fee is credited toward the fix.',
   points:['Systematic fault-finding, not parts-swapping','Photos & plain-language explanation','Flat repair price before work starts','Urgent slots for no-power calls']},
  {id:'outlets', name:'Outlets, switches & smart home', short:'GFCI, USB, dimmers & smart switches', from:'$125',
   range:'$125 – $250 / visit', img:'static/img/9a7dd6d073f0.svg', alt:'Home garage with modern electrical equipment installed',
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
  var text = 'Quote request — '+svcName+'\\nName: '+name+'\\nReply to: '+contact+'\\nUrgency: '+urgency+'\\nHome: '+home+' · Preferred: '+when+(details?'\\nDetails: '+details:'')+'\\nSample range: '+range;
  document.getElementById('copyBtn').addEventListener('click', function(){
    function done(){ document.getElementById('copiedMsg').style.display='block'; }
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done, done); }
    else { var ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(_){} ta.remove(); done(); }
  });
  summary.scrollIntoView({behavior:'smooth', block:'nearest'});
});
<\/script>
</body>
</html>
`,
"redline-barber":`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark"><link rel="icon" href="data:,">
<title>Redline Barber Co. — Concept Sample by Nirav Web Studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Barlow+Condensed:wght@500;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}
:root{--bg:#f4efe6;--surface:#fffaf0;--ink:#191512;--muted:#6d6257;--line:#ddd0bd;--red:#b42318;--red2:#8f1d14;--brass:#b98a3e;--dark:#14100e;--dark2:#211a16}
@media(prefers-color-scheme:dark){:root{--bg:#171310;--surface:#211b17;--ink:#f2e9db;--muted:#b8a894;--line:#3a3028}}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Barlow,system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
button,input,select{font:inherit}button{cursor:pointer}
.sample{background:var(--red);color:#fff;text-align:center;padding:.55rem 1rem;font-size:.86rem;font-weight:600;letter-spacing:.02em}
.sample b{text-transform:uppercase;letter-spacing:.12em}
header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{max-width:1180px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.75rem 1.1rem}
.logo{font-family:"Bebas Neue",sans-serif;font-size:1.65rem;letter-spacing:.06em;line-height:1;text-decoration:none;color:var(--ink)}
.logo span{color:var(--red)} .logo small{display:block;font-family:"Barlow Condensed";font-size:.68rem;letter-spacing:.34em;color:var(--muted)}
.links{display:flex;gap:1.2rem;align-items:center}.links a{color:var(--ink);text-decoration:none;font-weight:600;padding:.5rem 0}.links a.btn{color:#fff;padding:.7rem 1.25rem}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.7rem 1.25rem;border-radius:999px;border:2px solid var(--red);background:var(--red);color:#fff;font-weight:700;text-decoration:none;transition:.2s}
.btn:hover{background:var(--red2);border-color:var(--red2)}
.btn.ghost{background:transparent;color:#fff;border-color:#fff}.btn.ghost:hover{background:#fff;color:#191512}
.btn.darkghost{background:transparent;color:var(--ink);border-color:var(--ink)}
.hero{background:var(--dark);color:#f7efe2}
.hero-grid{max-width:1180px;margin:auto;display:grid;grid-template-columns:1.05fr .95fr;min-height:620px}
.hero-copy{padding:4.5rem 1.1rem 3.5rem;display:flex;flex-direction:column;justify-content:center}
.pole{width:72px;height:10px;border-radius:99px;background:repeating-linear-gradient(45deg,var(--red) 0 12px,#fff 12px 24px,#244a7a 24px 36px);margin-bottom:1.4rem}
h1,h2{font-family:"Bebas Neue",sans-serif;font-weight:400;line-height:.95;margin:0}
h1{font-size:clamp(4rem,9vw,7.5rem)}h1 em{font-style:normal;color:#e4574a}
.lede{font-size:1.2rem;color:#d8cbb8;max-width:34rem}
.hero-cta{display:flex;gap:.8rem;flex-wrap:wrap;margin:1.4rem 0}
.hero-facts{display:flex;gap:1.6rem;flex-wrap:wrap;border-top:1px solid #3a3028;padding-top:1.1rem;color:#cbbda6;font-size:.95rem}
.hero-facts b{color:#fff;display:block;font-family:"Barlow Condensed";letter-spacing:.08em;text-transform:uppercase}
.hero-img{position:relative;min-height:420px}.hero-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero-img:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--dark),transparent 35%)}
.chair-tag{position:absolute;z-index:2;left:1.2rem;bottom:1.2rem;background:#fff;color:#191512;border-radius:14px;padding:.8rem 1rem;max-width:280px;box-shadow:0 16px 40px #0008}
.chair-tag b{font-family:"Barlow Condensed";letter-spacing:.06em;text-transform:uppercase}
.ticker{background:var(--red);color:#fff;overflow:hidden;white-space:nowrap;font-family:"Bebas Neue";font-size:1.25rem;letter-spacing:.12em;padding:.55rem 0}
.ticker div{display:inline-block;animation:tick 26s linear infinite}@keyframes tick{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.ticker div{animation:none}html{scroll-behavior:auto}}
section{max-width:1180px;margin:auto;padding:4.5rem 1.1rem}
.kicker{font-family:"Barlow Condensed";font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--red);margin:0 0 .5rem}
h2{font-size:clamp(2.6rem,6vw,4.4rem)} .sub{color:var(--muted);max-width:42rem;font-size:1.08rem}
.filters{display:flex;gap:.55rem;flex-wrap:wrap;margin:1.6rem 0}
.chip{min-height:40px;padding:.45rem 1rem;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-weight:700}
.chip[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.menu{display:grid;grid-template-columns:1fr 1fr;gap:0 3rem}
.item{display:flex;gap:1rem;align-items:baseline;width:100%;text-align:left;background:none;border:0;border-bottom:1px dashed var(--line);color:var(--ink);padding:1.05rem .4rem;min-height:44px}
.item:hover{background:var(--surface)} .item.selected{outline:2px solid var(--red);border-radius:10px}
.item h3{margin:0;font-size:1.12rem}.item p{margin:.15rem 0 0;color:var(--muted);font-size:.94rem}
.dots{flex:1;border-bottom:2px dotted var(--line);min-width:20px}
.price{font-family:"Bebas Neue";font-size:1.7rem;color:var(--red);white-space:nowrap}.mins{color:var(--muted);font-size:.85rem;white-space:nowrap}
.note{color:var(--muted);font-size:.92rem}
.barbers{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:2rem}
.barber{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1.5rem}
.avatar{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--dark);color:#f4efe6;font-family:"Bebas Neue";font-size:1.6rem;border:3px solid var(--brass)}
.barber h3{font-family:"Bebas Neue";font-weight:400;font-size:2rem;margin:.8rem 0 0;line-height:1}
.role{color:var(--red);font-weight:700;font-family:"Barlow Condensed";letter-spacing:.14em;text-transform:uppercase}
.tags{display:flex;gap:.4rem;flex-wrap:wrap;margin:.9rem 0}.tag{border:1px solid var(--line);border-radius:999px;padding:.18rem .65rem;font-size:.85rem;color:var(--muted)}
.barber button{width:100%}
.gallery{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:1rem;margin-top:2rem}
.gallery figure{margin:0;position:relative;border-radius:20px;overflow:hidden;min-height:320px}
.gallery img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.gallery figcaption{position:absolute;left:0;right:0;bottom:0;padding:2.2rem 1.1rem .9rem;color:#fff;background:linear-gradient(transparent,#000c);font-weight:700}
.bookwrap{background:var(--dark);color:#f4efe6}
.bookgrid{display:grid;grid-template-columns:.85fr 1.15fr;gap:3rem}
.bookgrid .sub{color:#cbbda6}
.steps{list-style:none;padding:0;margin:1.6rem 0;display:grid;gap:.8rem}
.steps li{display:flex;gap:.8rem;align-items:center}.steps b{width:32px;height:32px;flex:none;border-radius:50%;border:2px solid var(--brass);display:grid;place-items:center}
form{background:#fffaf0;color:#191512;border-radius:24px;padding:1.6rem;box-shadow:0 24px 60px #0007}
label{font-family:"Barlow Condensed";font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.9rem;display:block;margin:1.1rem 0 .45rem}
label:first-child{margin-top:0}
select,input[type=text]{width:100%;min-height:48px;border:1.5px solid #ddd0bd;border-radius:12px;padding:.65rem .8rem;background:#fff;color:#191512}
.days,.times{display:flex;gap:.5rem;flex-wrap:wrap}
.day,.time{min-height:44px;border:1.5px solid #ddd0bd;background:#fff;color:#191512;border-radius:12px;padding:.45rem .8rem;font-weight:700}
.day small{display:block;font-weight:500;color:#6d6257}
.day[aria-pressed="true"],.time[aria-pressed="true"]{background:var(--red);border-color:var(--red);color:#fff}
.day[aria-pressed="true"] small{color:#ffd9d4}
.time:disabled{opacity:.35;text-decoration:line-through;cursor:not-allowed}
.summary{background:#f4efe6;border:1px dashed #b98a3e;border-radius:14px;padding:1rem;margin:1.2rem 0}
.error{color:var(--red2);font-weight:700;min-height:1.4em}
form .btn{width:100%}
.success{display:none;background:#eaf5ec;border:1px solid #7fb98a;border-radius:14px;padding:1rem;margin-top:1rem}
.visit{display:grid;grid-template-columns:1fr 1fr;gap:3rem}
.hours{width:100%;border-collapse:collapse}.hours td{padding:.75rem .2rem;border-bottom:1px solid var(--line)}.hours td:last-child{text-align:right;font-weight:700}
.hours tr.today td{color:var(--red)}
.expect{display:grid;gap:1rem}.expect div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:1.1rem 1.25rem}.expect h3{margin:0 0 .25rem}.expect p{margin:0;color:var(--muted)}
.pitch{background:var(--red);color:#fff}.pitch .kicker{color:#ffd9d4}.pitch .sub{color:#ffe3df}
.pitch-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin:2rem 0}
.pitch-card{border:1px solid #ffffff55;border-radius:18px;padding:1.25rem}.pitch-card b{font-family:"Bebas Neue";font-weight:400;font-size:1.7rem;display:block;line-height:1.05}
footer{background:var(--dark);color:#cbbda6;padding:2.5rem 1.1rem calc(2.5rem + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}
.foot{max-width:1180px;margin:auto;display:flex;justify-content:space-between;gap:1.5rem;flex-wrap:wrap}
@media(max-width:820px){.links a:not(.btn){display:none}.hero-grid,.bookgrid,.visit{grid-template-columns:1fr}.hero-copy{padding-top:3rem}.hero-img{min-height:380px}.menu,.barbers,.gallery,.pitch-grid{grid-template-columns:1fr}.gallery figure{min-height:260px}section{padding:3.2rem 1.1rem}}
</style></head>
<body>
<div class="sample"><b>Concept sample</b> · Redline Barber Co. is fictional — a portfolio demo by Nirav Web Studio, not a real client.</div>
<header><nav class="nav"><a class="logo" href="#top">RED<span>LINE</span><small>BARBER CO.</small></a>
<div class="links"><a href="#services">Services</a><a href="#barbers">Barbers</a><a href="#visit">Hours</a><a class="btn" href="#book">Book a chair</a></div></nav></header>

<div class="hero" id="top"><div class="hero-grid">
<div class="hero-copy"><div class="pole" aria-hidden="true"></div>
<h1>Walk in rough.<br><em>Walk out sharp.</em></h1>
<p class="lede">Skin fades, classic cuts, and straight-razor beard work — with prices up front and a chair you can book in under a minute.</p>
<div class="hero-cta"><a class="btn" href="#book">Book a chair</a><a class="btn ghost" href="#services">See prices</a></div>
<div class="hero-facts"><div><b>Walk-ins</b>Welcome when a chair is free</div><div><b>Sample hours</b>Tue–Sat, from 9 AM</div><div><b>No surprises</b>Price shown before you sit</div></div>
</div>
<div class="hero-img"><img src="static/img/39e1767cfe59.svg" alt="Client in a barber chair showing a fresh skin fade in a brick-walled barbershop">
<div class="chair-tag"><b>Try the booking demo ↓</b><br>Pick a service, a barber, and a time — exactly what your customers would do.</div></div>
</div></div>
<div class="ticker" aria-hidden="true"><div>SKIN FADES ✂ CLASSIC CUTS ✂ BEARD TRIMS ✂ HOT TOWEL SHAVES ✂ KIDS CUTS ✂ SKIN FADES ✂ CLASSIC CUTS ✂ BEARD TRIMS ✂ HOT TOWEL SHAVES ✂ KIDS CUTS ✂&nbsp;</div></div>

<section id="services"><p class="kicker">Services &amp; sample prices</p><h2>Know the price before the cape goes on</h2>
<p class="sub">Tap any service to load it into the booking form. Prices below are sample prices for this concept — a real shop sets its own.</p>
<div class="filters" role="group" aria-label="Filter services">
<button class="chip" data-filter="all" aria-pressed="true">Everything</button>
<button class="chip" data-filter="cuts" aria-pressed="false">Cuts &amp; fades</button>
<button class="chip" data-filter="beard" aria-pressed="false">Beard &amp; shave</button>
<button class="chip" data-filter="extras" aria-pressed="false">Extras</button></div>
<div class="menu" id="menu"></div>
<p class="note">Every cut finishes with a neck shave and styling. Card and cash both fine in a real shop — payment details get added for the actual business.</p></section>

<section id="barbers" style="padding-top:0"><p class="kicker">The barbers</p><h2>Pick your barber, not just a time</h2>
<p class="sub">Sample profiles showing how a real shop would introduce its team — specialties help first-time customers choose with confidence.</p>
<div class="barbers" id="barberGrid"></div></section>

<section style="padding-top:0"><p class="kicker">The work</p><h2>Fresh off the chair</h2>
<div class="gallery">
<figure><img src="static/img/bb76090396a5.svg" alt="Barber finishing a sharp fade haircut"><figcaption>Fades, blended clean</figcaption></figure>
<figure><img src="static/img/4cfc33acb27d.svg" alt="Straight-razor detailing along a beard line"><figcaption>Beard lines, razor-sharp</figcaption></figure>
<figure><img src="static/img/ff9a6a16cdfe.svg" alt="Barber shaping a client's beard with a straight razor"><figcaption>The hot-towel finish</figcaption></figure>
</div></section>

<div class="bookwrap"><section id="book"><div class="bookgrid">
<div><p class="kicker">Book a chair</p><h2>Booked before your coffee cools</h2>
<p class="sub">This is a working sample of the booking flow. It runs entirely on this page and sends nothing — a real shop connects it to its calendar and text reminders.</p>
<ol class="steps"><li><b>1</b> Choose a service and barber</li><li><b>2</b> Pick a day and an open time</li><li><b>3</b> Confirm — and get a reminder before your cut</li></ol>
<p class="sub">Prefer to just show up? Walk-ins are welcome whenever a chair is free.</p></div>
<form id="bookForm" novalidate>
<label for="service">Service</label><select id="service"></select>
<label for="barber">Barber</label><select id="barber"></select>
<label>Day</label><div class="days" id="days"></div>
<label>Time</label><div class="times" id="times"></div>
<label for="name">Your name (for the sample summary)</label><input type="text" id="name" autocomplete="name" placeholder="e.g. Jordan">
<div class="summary" id="summary" aria-live="polite"></div>
<p class="error" id="error" role="alert"></p>
<button class="btn" type="submit">Confirm sample booking</button>
<div class="success" id="success"></div>
</form></div></section></div>

<section id="visit"><div class="visit">
<div><p class="kicker">Hours</p><h2>When the chairs are open</h2>
<table class="hours" id="hours"></table>
<p class="note">Sample hours for this concept. A real site adds the shop's address, phone, and a directions button here — no invented contact details on a demo.</p></div>
<div><p class="kicker">First visit?</p><h2 style="font-size:2.6rem">What to expect</h2>
<div class="expect">
<div><h3>Bring a photo</h3><p>A picture of the cut you want beats describing it. Your barber will tell you honestly what works with your hair.</p></div>
<div><h3>Arrive five minutes early</h3><p>Booked chairs are held for a short grace window, then opened to walk-ins so the shop keeps moving.</p></div>
<div><h3>Between cuts</h3><p>A quick neckline clean-up keeps a fade looking fresh — most shops offer it cheap or free within two weeks.</p></div>
</div></div></div></section>

<div class="pitch"><section><p class="kicker">For barber shop owners</p>
<h2>Your chairs fill. Your phone stops ringing.</h2>
<p class="sub">This concept was built by <b>Nirav Web Studio</b> to show what a barber shop website can do. Every name, price, and profile here is a placeholder — yours would carry your shop's real brand, team, and booking calendar.</p>
<div class="pitch-grid">
<div class="pitch-card"><b>Online booking</b>Customers book at midnight without calling — fewer interruptions mid-cut.</div>
<div class="pitch-card"><b>Prices up front</b>No more “how much for a fade?” calls. The menu answers before they ask.</div>
<div class="pitch-card"><b>Barber profiles</b>Regulars rebook their barber directly, and new clients pick with confidence.</div>
<div class="pitch-card"><b>Built for phones</b>Most customers find you on a phone. This page is designed for that screen first.</div>
</div>
<p class="sub" style="margin:0">Want a version with your shop's name on it? Ask Nirav Web Studio for a quote — starter sites from $399.</p>
</section></div>

<footer><div class="foot"><div><span class="logo" style="color:#f4efe6">RED<span>LINE</span></span><br>Fictional concept sample — not a real business.</div>
<div>Designed by Nirav Web Studio · Portfolio sample<br>Services, prices, barbers, and hours are illustrative.</div></div></footer>

<script>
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
<\/script></body></html>
`,
"juniper-and-steam":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Juniper &amp; Steam — Café Concept Sample | Nirav Web Studio</title>
<meta name="description" content="A fictional café concept website by Nirav Web Studio: menu, signature drinks, hours, and an order-ahead preview.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Karla:ital,wght@0,400;0,500;0,700;0,800;1,400&display=swap" rel="stylesheet">
<style>
:root{
  --paper:#fdfaf4; --paper2:#f3ead9; --ink:#22302a; --muted:#5d6b62;
  --forest:#1e3d31; --forest2:#163026; --caramel:#b96a2e; --caramel-d:#9a5522;
  --sage:#dce7d8; --line:#e2d7c3; --card:#ffffff; --chip:#eef3ea;
  --navy:#0b1e3a; --electric:#1f7bff;
  --shadow:0 18px 45px rgba(30,61,49,.16); --radius:20px;
}
@media (prefers-color-scheme:dark){
  :root{--paper:#121a16;--paper2:#1a251f;--ink:#f0eadd;--muted:#b7c2b4;--forest:#9fd0b4;--forest2:#0f2119;--caramel:#e09a55;--caramel-d:#eaa869;--sage:#22382c;--line:#31453a;--card:#1b2821;--chip:#22382c;--shadow:0 18px 45px rgba(0,0,0,.45)}
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Karla,system-ui,sans-serif;background:var(--paper);color:var(--ink);line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
img{max-width:100%;display:block}
a{color:inherit}
button,input,select,textarea{font:inherit}
button{cursor:pointer}
h1,h2,h3,.serif{font-family:"DM Serif Display",Georgia,serif;font-weight:400;line-height:1.08;margin:0}
.wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.sample-bar{background:var(--navy);color:#dbeaff;font-size:.86rem;padding:9px 0;text-align:center}
.sample-bar b{color:#fff}
.sample-bar .dot{color:var(--electric)}
header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--paper) 92%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;min-height:68px}
.brand{display:flex;align-items:center;gap:11px;text-decoration:none;margin-right:auto;padding:8px 0}
.mark{width:42px;height:42px;border-radius:50%;background:var(--forest);color:#f7eeda;display:grid;place-items:center;font-family:"DM Serif Display",serif;font-size:1.25rem;flex:none}
@media(prefers-color-scheme:dark){.mark{background:#2c5c46}}
.brand strong{display:block;font-family:"DM Serif Display",serif;font-weight:400;font-size:1.28rem;line-height:1}
.brand small{color:var(--muted);letter-spacing:.14em;text-transform:uppercase;font-size:.66rem;font-weight:800}
.navlinks{display:flex;gap:4px}
.navlinks a{text-decoration:none;font-weight:700;padding:10px 13px;border-radius:999px;min-height:40px;display:inline-flex;align-items:center}
.navlinks a:hover{background:var(--chip)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 22px;border-radius:999px;border:2px solid var(--forest);background:var(--forest);color:#fdf6e9;text-decoration:none;font-weight:800;transition:transform .15s,background .15s}
@media(prefers-color-scheme:dark){.btn{color:#10231a}}
.btn:hover{transform:translateY(-1px)}
.btn.caramel{background:var(--caramel);border-color:var(--caramel);color:#fff}
.btn.ghost{background:transparent;color:var(--forest)}
.btn.small{min-height:42px;padding:8px 16px;font-size:.92rem}
.hero{position:relative}
.hero-img{height:min(78vh,720px);min-height:520px;width:100%;object-fit:cover}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,32,24,.82) 0%,rgba(13,32,24,.55) 46%,rgba(13,32,24,.05) 78%),linear-gradient(0deg,rgba(13,32,24,.55),transparent 45%)}
.hero-inner{position:absolute;inset:0;z-index:2;display:flex;align-items:center;color:#fdf6e9}
.hero-copy{max-width:640px;padding:48px 0}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;font-size:.74rem;color:#f2c48d}
.eyebrow::before{content:"";width:34px;height:2px;background:var(--caramel)}
.hero h1{font-size:clamp(3rem,8vw,5.6rem);margin:16px 0 18px}
.hero h1 em{color:#f2c48d}
.hero p{font-size:1.18rem;max-width:520px;color:#f3ead9;margin:0 0 28px}
.hero-ctas{display:flex;flex-wrap:wrap;gap:12px}
.hero .btn.ghost{color:#fdf6e9;border-color:rgba(253,246,233,.75)}
.hero-meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.hero-meta span{background:rgba(253,250,244,.14);border:1px solid rgba(253,250,244,.35);backdrop-filter:blur(6px);padding:8px 14px;border-radius:999px;font-weight:700;font-size:.9rem}
section{padding:84px 0}
.sec-head{max-width:680px;margin-bottom:40px}
.sec-head h2{font-size:clamp(2.2rem,5vw,3.4rem);margin:12px 0 12px}
.sec-head p{color:var(--muted);font-size:1.08rem;margin:0}
.kicker{font-weight:800;letter-spacing:.16em;text-transform:uppercase;font-size:.74rem;color:var(--caramel-d)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.sig{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);display:flex;flex-direction:column}
.sig img{height:250px;width:100%;object-fit:cover}
.sig-body{padding:24px;display:flex;flex-direction:column;gap:9px;flex:1}
.sig-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.sig h3{font-size:1.55rem}
.price{font-family:"DM Serif Display",serif;font-size:1.35rem;color:var(--caramel-d);white-space:nowrap}
.sig p{color:var(--muted);margin:0;flex:1}
.tags{display:flex;flex-wrap:wrap;gap:7px}
.tag{background:var(--chip);border-radius:999px;padding:4px 11px;font-size:.8rem;font-weight:700}
.menu-sec{background:var(--paper2)}
.filters{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:30px}
.filter{min-height:46px;padding:10px 20px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:800}
.filter[aria-pressed="true"]{background:var(--forest);border-color:var(--forest);color:#fdf6e9}
@media(prefers-color-scheme:dark){.filter[aria-pressed="true"]{color:#10231a}}
.menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 44px}
.item{display:flex;gap:16px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px}
.item-main{flex:1;min-width:0}
.item h3{font-size:1.28rem;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.item p{color:var(--muted);margin:5px 0 0;font-size:.96rem}
.item-side{text-align:right;display:grid;gap:9px;justify-items:end}
.add{min-height:40px;padding:7px 15px;border-radius:999px;border:2px solid var(--caramel);background:transparent;color:var(--caramel-d);font-weight:800;white-space:nowrap}
.add:hover,.add.added{background:var(--caramel);color:#fff}
.badge{font-family:Karla,sans-serif;font-size:.68rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;background:var(--sage);color:var(--forest);padding:3px 9px;border-radius:999px}
@media(prefers-color-scheme:dark){.badge{color:#cfe8d4}}
.menu-note{color:var(--muted);margin-top:26px;font-size:.95rem}
.order-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:start}
.steps{display:grid;gap:0;margin-top:8px}
.step{display:flex;gap:18px;padding:22px 0;border-bottom:1px dashed var(--line)}
.step:last-child{border-bottom:0}
.step-num{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid var(--caramel);color:var(--caramel-d);display:grid;place-items:center;font-family:"DM Serif Display",serif;font-size:1.2rem}
.step h3{font-size:1.3rem;margin-bottom:4px}
.step p{color:var(--muted);margin:0}
.order-card{background:var(--card);border:1px solid var(--line);border-radius:24px;box-shadow:var(--shadow);padding:28px;position:sticky;top:92px}
.order-card h3{font-size:1.7rem;margin-bottom:4px}
.order-sub{color:var(--muted);margin:0 0 20px;font-size:.95rem}
.cart-empty{border:2px dashed var(--line);border-radius:16px;padding:26px;text-align:center;color:var(--muted)}
.cart-row{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid var(--line)}
.cart-row .name{flex:1;font-weight:700}
.cart-row .unit{display:block;font-weight:400;color:var(--muted);font-size:.86rem}
.qty{display:flex;align-items:center;gap:6px}
.qty button{width:38px;height:38px;border-radius:50%;border:2px solid var(--line);background:var(--paper);color:var(--ink);font-weight:800;font-size:1.05rem;line-height:1}
.qty b{min-width:22px;text-align:center}
.line-total{font-weight:800;min-width:58px;text-align:right}
.totals{display:flex;justify-content:space-between;font-size:1.12rem;font-weight:800;padding:18px 0 4px}
.field{margin-top:16px}
.field label{display:block;font-weight:800;margin-bottom:7px;font-size:.94rem}
.field input,.field select{width:100%;min-height:50px;border:2px solid var(--line);border-radius:12px;background:var(--paper);color:var(--ink);padding:11px 14px}
.order-card .btn{width:100%;margin-top:20px}
.preview{display:none;margin-top:20px;background:var(--chip);border-radius:16px;padding:20px}
.preview.show{display:block}
.preview h4{margin:0 0 8px;font-family:"DM Serif Display",serif;font-weight:400;font-size:1.3rem}
.preview pre{white-space:pre-wrap;font-family:Karla,sans-serif;margin:0;color:var(--ink)}
.preview .btn{margin-top:16px}
.visit{background:var(--forest2);color:#f3ead9}
.visit .sec-head p{color:#c9d8c9}
.visit .kicker{color:#f2c48d}
.visit-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.visit img{border-radius:24px;height:520px;width:100%;object-fit:cover;box-shadow:var(--shadow)}
.hours{width:100%;border-collapse:collapse;margin:8px 0 26px}
.hours td{padding:12px 4px;border-bottom:1px solid rgba(243,234,217,.22)}
.hours td:last-child{text-align:right;font-weight:700}
.hours tr.today td{color:#f2c48d;font-weight:800}
.visit-list{display:grid;gap:14px;margin:0;padding:0;list-style:none}
.visit-list li{display:flex;gap:13px;align-items:flex-start}
.visit-list .ic{width:38px;height:38px;flex:none;border-radius:12px;background:rgba(242,196,141,.16);display:grid;place-items:center}
.visit-list b{display:block}
.visit-list span{color:#c9d8c9}
.placeholder-note{margin-top:24px;border:1px dashed rgba(242,196,141,.6);border-radius:14px;padding:15px 18px;color:#f2ddba;font-size:.95rem}
.pitch{background:var(--navy);color:#eaf2ff}
.pitch .kicker{color:#7db8ff}
.pitch h2{font-size:clamp(2.2rem,5vw,3.4rem);margin:12px 0 14px;max-width:720px}
.pitch .lead{color:#bcd4f5;font-size:1.12rem;max-width:720px;margin:0 0 38px}
.pitch-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:38px}
.pitch-card{border:1px solid rgba(125,184,255,.35);border-radius:18px;padding:24px;background:rgba(31,123,255,.08)}
.pitch-card h3{font-size:1.35rem;margin-bottom:8px}
.pitch-card p{color:#bcd4f5;margin:0}
.pitch .btn{background:var(--electric);border-color:var(--electric);color:#fff}
.pitch .btn.ghost{background:transparent;color:#dbeaff;border-color:rgba(219,234,255,.5)}
.pitch-ctas{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.copy-msg{color:#9fd0b4;font-weight:700;min-height:1.4em}
footer{padding:38px 0 54px;color:var(--muted);font-size:.94rem}
.foot{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between}
.toast{position:fixed;left:50%;bottom:calc(22px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translate(-50%,80px);background:var(--forest2);color:#fdf6e9;padding:14px 22px;border-radius:999px;font-weight:800;box-shadow:var(--shadow);z-index:80;transition:transform .25s;max-width:calc(100vw - 32px);text-align:center}
.toast.show{transform:translate(-50%,0)}
@media(max-width:900px){
  .cards,.pitch-grid{grid-template-columns:1fr}
  .sig img{height:230px}
  .menu-grid,.order-grid,.visit-grid{grid-template-columns:1fr}
  .order-card{position:static}
  .visit img{height:360px}
  section{padding:60px 0}
}
@media(max-width:640px){
  .wrap{width:calc(100% - 32px)}
  .navlinks{display:none}
  .hero-img{min-height:560px;height:82vh}
  .hero::after{background:linear-gradient(0deg,rgba(13,32,24,.88) 8%,rgba(13,32,24,.45) 55%,rgba(13,32,24,.15))}
  .hero-inner{align-items:flex-end}
  .hero-copy{padding:36px 0 44px}
  .item{padding:17px}
  .brand small{display:none}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style>
</head>
<body>

<div class="sample-bar"><div class="wrap"><b>Concept sample</b> <span class="dot">●</span> Juniper &amp; Steam is a fictional café created by <b>Nirav Web Studio</b> to show what a real café site could look like.</div></div>

<header>
  <div class="wrap nav">
    <a class="brand" href="#top" aria-label="Juniper and Steam home">
      <span class="mark" aria-hidden="true">J</span>
      <span><strong>Juniper &amp; Steam</strong><small>Coffee · Bakery · Brunch</small></span>
    </a>
    <nav class="navlinks" aria-label="Page sections">
      <a href="#signatures">Signatures</a>
      <a href="#menu">Menu</a>
      <a href="#visit">Visit</a>
    </nav>
    <a class="btn caramel small" href="#order">Order ahead</a>
  </div>
</header>

<main id="top">
  <div class="hero">
    <img class="hero-img" src="static/img/5676538682a0.svg" alt="A barista working at a wooden café counter with a latte and pastries in warm window light">
    <div class="hero-inner"><div class="wrap"><div class="hero-copy">
      <span class="eyebrow">Neighborhood café · Est. in your imagination</span>
      <h1>Slow mornings, <em>poured properly.</em></h1>
      <p>Small-batch espresso, pastries still warm from the oven, and a corner table with your name on it. Skip the line — order ahead and we’ll have it ready at the counter.</p>
      <div class="hero-ctas">
        <a class="btn caramel" href="#order">Build my order</a>
        <a class="btn ghost" href="#menu">See the menu</a>
      </div>
      <div class="hero-meta">
        <span>☕ Sample hours: 7am – 4pm</span>
        <span>🥐 Baked in-house</span>
        <span>💻 Wi-Fi &amp; outlets</span>
      </div>
    </div></div></div>
  </div>

  <section id="signatures">
    <div class="wrap">
      <div class="sec-head">
        <span class="kicker">House signatures</span>
        <h2>The drinks people cross town for</h2>
        <p>Three signatures carry the menu — and the photos do the selling before a customer ever walks in. Tap “Add” to start a sample order.</p>
      </div>
      <div class="cards">
        <article class="sig">
          <img src="static/img/877b72409c8d.svg" alt="A cup of latte with leaf latte art on a wooden table">
          <div class="sig-body">
            <div class="sig-top"><h3>Honey Cardamom Latte</h3><span class="price">$5.75</span></div>
            <p>Double espresso, steamed milk, local honey, and a whisper of cardamom. Our most-ordered drink, hot or iced.</p>
            <div class="tags"><span class="tag">Hot or iced</span><span class="tag">Oat milk +$0.50</span></div>
            <button class="add" data-add="Honey Cardamom Latte" data-price="5.75">+ Add to order</button>
          </div>
        </article>
        <article class="sig">
          <img src="static/img/f993350b0f2d.svg" alt="A tall iced matcha latte with layered green tea and milk">
          <div class="sig-body">
            <div class="sig-top"><h3>Iced Juniper Matcha</h3><span class="price">$6.25</span></div>
            <p>Ceremonial-grade matcha whisked to order over milk and ice, finished with juniper-vanilla syrup.</p>
            <div class="tags"><span class="tag">Iced</span><span class="tag">Lightly sweet</span></div>
            <button class="add" data-add="Iced Juniper Matcha" data-price="6.25">+ Add to order</button>
          </div>
        </article>
        <article class="sig">
          <img src="static/img/ddc2cc338dce.svg" alt="Coffee dripping through a pour-over dripper into a glass carafe">
          <div class="sig-body">
            <div class="sig-top"><h3>Slow Pour-Over</h3><span class="price">$5.50</span></div>
            <p>Single-origin beans, brewed by hand one cup at a time. Ask what’s on the bar today — it rotates weekly.</p>
            <div class="tags"><span class="tag">Single origin</span><span class="tag">Brewed to order</span></div>
            <button class="add" data-add="Slow Pour-Over" data-price="5.50">+ Add to order</button>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="menu-sec" id="menu">
    <div class="wrap">
      <div class="sec-head">
        <span class="kicker">Menu</span>
        <h2>Everything on the board</h2>
        <p>Filter by craving, then add items straight to your pickup order. Prices shown are sample prices for this concept.</p>
      </div>
      <div class="filters" role="group" aria-label="Filter menu">
        <button class="filter" data-filter="all" aria-pressed="true">Everything</button>
        <button class="filter" data-filter="coffee" aria-pressed="false">Coffee</button>
        <button class="filter" data-filter="notcoffee" aria-pressed="false">Not coffee</button>
        <button class="filter" data-filter="food" aria-pressed="false">Bakery &amp; brunch</button>
      </div>
      <div class="menu-grid" id="menuGrid"></div>
      <p class="menu-note">Milk alternatives: oat, almond, or soy (+$0.50). Decaf and half-caf available on any espresso drink. Ask about today’s pastry case.</p>
    </div>
  </section>

  <section id="order">
    <div class="wrap order-grid">
      <div>
        <div class="sec-head" style="margin-bottom:10px">
          <span class="kicker">Order ahead</span>
          <h2>Skip the morning line</h2>
          <p>This is a working preview of the flow your customers would use. It builds an order summary right here — nothing is sent or charged.</p>
        </div>
        <div class="steps">
          <div class="step"><span class="step-num">1</span><div><h3>Add your favorites</h3><p>Pick drinks and pastries from the signatures or the full menu above.</p></div></div>
          <div class="step"><span class="step-num">2</span><div><h3>Choose a pickup time</h3><p>On the way to work, before class, mid-dog-walk — your call.</p></div></div>
          <div class="step"><span class="step-num">3</span><div><h3>Grab it at the counter</h3><p>Your name’s on the cup and the croissant’s still warm. That’s the whole pitch.</p></div></div>
        </div>
        <img src="static/img/bea19a75475d.svg" alt="A golden croissant on a wooden board beside a coffee" style="border-radius:20px;height:260px;width:100%;object-fit:cover;margin-top:28px">
      </div>

      <div class="order-card" aria-live="polite">
        <h3>Your pickup order</h3>
        <p class="order-sub">Sample checkout — preview only, no payment, nothing sent.</p>
        <div id="cartArea"></div>
        <div class="totals"><span>Estimated total</span><span id="cartTotal">$0.00</span></div>
        <div class="field">
          <label for="pickupTime">Pickup time</label>
          <select id="pickupTime">
            <option>As soon as possible (~10 min)</option>
            <option>In 20 minutes</option>
            <option>In 30 minutes</option>
            <option>In 45 minutes</option>
            <option>In 1 hour</option>
          </select>
        </div>
        <div class="field">
          <label for="pickupName">Name for the cup</label>
          <input id="pickupName" type="text" placeholder="e.g. Alex" autocomplete="off">
        </div>
        <button class="btn caramel" id="previewBtn">Preview my order</button>
        <div class="preview" id="previewBox">
          <h4>Order preview</h4>
          <pre id="previewText"></pre>
          <button class="btn small ghost" id="copyOrderBtn">Copy order summary</button>
        </div>
      </div>
    </div>
  </section>

  <section class="visit" id="visit">
    <div class="wrap">
      <div class="sec-head">
        <span class="kicker">Visit us</span>
        <h2>Find your corner table</h2>
        <p>Hours, directions, and the details people actually check before visiting — all in one place instead of buried in social posts.</p>
      </div>
      <div class="visit-grid">
        <img src="static/img/edfd84d56474.svg" alt="Avocado toast with greens and a cup of black coffee on a wooden café table">
        <div>
          <table class="hours" aria-label="Sample opening hours">
            <tr data-day="1"><td>Monday</td><td>7:00am – 4:00pm</td></tr>
            <tr data-day="2"><td>Tuesday</td><td>7:00am – 4:00pm</td></tr>
            <tr data-day="3"><td>Wednesday</td><td>7:00am – 4:00pm</td></tr>
            <tr data-day="4"><td>Thursday</td><td>7:00am – 4:00pm</td></tr>
            <tr data-day="5"><td>Friday</td><td>7:00am – 5:00pm</td></tr>
            <tr data-day="6"><td>Saturday</td><td>8:00am – 5:00pm</td></tr>
            <tr data-day="0"><td>Sunday</td><td>8:00am – 3:00pm</td></tr>
          </table>
          <ul class="visit-list">
            <li><span class="ic">📍</span><div><b>Your street address here</b><span>Placeholder for this sample — a real site links straight to directions.</span></div></li>
            <li><span class="ic">💻</span><div><b>Work-friendly</b><span>Fast Wi-Fi, outlets at most tables, and a no-rush policy on weekdays.</span></div></li>
            <li><span class="ic">🐾</span><div><b>Dogs welcome on the patio</b><span>Water bowl by the door, puppuccinos on request.</span></div></li>
            <li><span class="ic">🎂</span><div><b>Whole cakes &amp; catering</b><span>48 hours’ notice — a real site would take the request right here.</span></div></li>
          </ul>
          <p class="placeholder-note">Sample site: address, phone, and ordering links are placeholders. On a real build, this section carries your actual location, hours, and contact details.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="pitch" id="owners">
    <div class="wrap">
      <span class="kicker">For café owners · From Nirav Web Studio</span>
      <h2>Like this? Your café could have one with your name on it.</h2>
      <p class="lead">Juniper &amp; Steam isn’t a real client — it’s a concept sample showing what I build for local cafés. Swap in your name, menu, photos, and hours, and this becomes the site your regulars bookmark.</p>
      <div class="pitch-grid">
        <div class="pitch-card"><h3>A menu that sells</h3><p>Signature drinks with real photos, clear prices, and filters — so customers decide before they reach the register.</p></div>
        <div class="pitch-card"><h3>Order-ahead built in</h3><p>Pickup orders smooth out the morning rush and turn “the line’s too long” into a sale you keep.</p></div>
        <div class="pitch-card"><h3>Easy to keep current</h3><p>Seasonal drinks, holiday hours, a new pastry — updates are quick, and I can handle them for you.</p></div>
      </div>
      <div class="pitch-ctas">
        <button class="btn" id="copyPitchBtn">Copy a message to Nirav</button>
        <a class="btn ghost" href="#top">Back to the top ↑</a>
        <span class="copy-msg" id="copyMsg" role="status"></span>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot">
    <span><strong>Juniper &amp; Steam</strong> — a fictional café. Any resemblance to a real shop is a compliment.</span>
    <span>Concept sample by <strong>Nirav Web Studio</strong> · Menu &amp; prices are illustrative</span>
  </div>
</footer>

<div class="toast" id="toast" role="status"></div>

<script>
var MENU=[
 {name:"Espresso",desc:"Double shot, rich crema, no nonsense.",price:3.50,cat:"coffee"},
 {name:"Cortado",desc:"Equal parts espresso and warm milk in a small glass.",price:4.25,cat:"coffee"},
 {name:"Cappuccino",desc:"Classic thirds — espresso, milk, airy foam, cocoa dust.",price:4.75,cat:"coffee"},
 {name:"Honey Cardamom Latte",desc:"Our signature: honey, cardamom, silky steamed milk.",price:5.75,cat:"coffee",badge:"Signature"},
 {name:"Slow Pour-Over",desc:"Single-origin, brewed by hand. Rotates weekly.",price:5.50,cat:"coffee",badge:"Signature"},
 {name:"Cold Brew",desc:"18-hour steep, chocolatey and smooth over ice.",price:4.95,cat:"coffee"},
 {name:"Iced Juniper Matcha",desc:"Ceremonial matcha, juniper-vanilla syrup, milk, ice.",price:6.25,cat:"notcoffee",badge:"Signature"},
 {name:"Golden Turmeric Latte",desc:"Turmeric, ginger, cinnamon, steamed oat milk.",price:5.50,cat:"notcoffee"},
 {name:"Hot Chocolate",desc:"Real melted chocolate, torched marshmallow on top.",price:4.95,cat:"notcoffee"},
 {name:"Chai Latte",desc:"House-spiced black tea with steamed milk.",price:5.25,cat:"notcoffee"},
 {name:"Sparkling Lemonade",desc:"Fresh-squeezed, lightly sparkling, mint if you like.",price:4.50,cat:"notcoffee"},
 {name:"Butter Croissant",desc:"Laminated over three days, baked every morning.",price:4.25,cat:"food",badge:"Baked daily"},
 {name:"Cardamom Morning Bun",desc:"Sugar-crusted, orange zest, gone by ten most days.",price:4.75,cat:"food"},
 {name:"Avocado Toast",desc:"Sourdough, smashed avocado, chili crunch, greens.",price:9.50,cat:"food"},
 {name:"Egg & Cheddar Sandwich",desc:"Soft egg, aged cheddar, herb mayo, brioche bun.",price:8.75,cat:"food"},
 {name:"Seasonal Fruit Tart",desc:"Whatever the market brought this week, in a crisp shell.",price:5.95,cat:"food"}
];
var cart={}; // name -> {price, qty}
var grid=document.getElementById('menuGrid');
function money(n){return '$'+n.toFixed(2)}
function renderMenu(filter){
  grid.innerHTML='';
  MENU.filter(function(i){return filter==='all'||i.cat===filter}).forEach(function(i){
    var el=document.createElement('article');el.className='item';
    el.innerHTML='<div class="item-main"><h3>'+i.name+(i.badge?' <span class="badge">'+i.badge+'</span>':'')+'</h3><p>'+i.desc+'</p></div>'+
      '<div class="item-side"><span class="price">'+money(i.price)+'</span>'+
      '<button class="add" data-add="'+i.name+'" data-price="'+i.price+'">+ Add</button></div>';
    grid.appendChild(el);
  });
  bindAddButtons();
}
document.querySelectorAll('.filter').forEach(function(btn){
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter').forEach(function(b){b.setAttribute('aria-pressed','false')});
    btn.setAttribute('aria-pressed','true');
    renderMenu(btn.dataset.filter);
  });
});
var toastTimer;
function toast(msg){
  var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show')},2400);
}
function bindAddButtons(){
  document.querySelectorAll('[data-add]').forEach(function(btn){
    if(btn.dataset.bound)return;btn.dataset.bound='1';
    btn.addEventListener('click',function(){
      var name=btn.dataset.add,price=parseFloat(btn.dataset.price);
      if(!cart[name])cart[name]={price:price,qty:0};
      cart[name].qty++;
      renderCart();
      var old=btn.textContent;btn.textContent='Added ✓';btn.classList.add('added');
      setTimeout(function(){btn.textContent=old;btn.classList.remove('added')},1100);
      toast(name+' added to your order');
    });
  });
}
function cartEntries(){return Object.keys(cart).filter(function(k){return cart[k].qty>0})}
function cartTotal(){return cartEntries().reduce(function(s,k){return s+cart[k].price*cart[k].qty},0)}
function renderCart(){
  var area=document.getElementById('cartArea');
  var names=cartEntries();
  if(!names.length){
    area.innerHTML='<div class="cart-empty">Your cup is empty — for now.<br>Add a drink or pastry from the menu above.</div>';
  }else{
    area.innerHTML='';
    names.forEach(function(name){
      var row=document.createElement('div');row.className='cart-row';
      row.innerHTML='<span class="name">'+name+'<span class="unit">'+money(cart[name].price)+' each</span></span>'+
        '<span class="qty"><button aria-label="Remove one '+name+'" data-dec="'+name+'">−</button><b>'+cart[name].qty+'</b><button aria-label="Add one '+name+'" data-inc="'+name+'">+</button></span>'+
        '<span class="line-total">'+money(cart[name].price*cart[name].qty)+'</span>';
      area.appendChild(row);
    });
    area.querySelectorAll('[data-inc]').forEach(function(b){b.addEventListener('click',function(){cart[b.dataset.inc].qty++;renderCart()})});
    area.querySelectorAll('[data-dec]').forEach(function(b){b.addEventListener('click',function(){cart[b.dataset.dec].qty--;renderCart()})});
  }
  document.getElementById('cartTotal').textContent=money(cartTotal());
}
function orderSummary(){
  var names=cartEntries();
  var name=document.getElementById('pickupName').value.trim()||'(your name)';
  var when=document.getElementById('pickupTime').value;
  var lines=['Juniper & Steam — sample pickup order','Name: '+name,'Pickup: '+when,''];
  names.forEach(function(n){lines.push(cart[n].qty+' × '+n+' — '+money(cart[n].price*cart[n].qty))});
  lines.push('','Estimated total: '+money(cartTotal()));
  return lines.join('\\n');
}
document.getElementById('previewBtn').addEventListener('click',function(){
  if(!cartEntries().length){toast('Add at least one item first');document.getElementById('menu').scrollIntoView({behavior:'smooth'});return}
  document.getElementById('previewText').textContent=orderSummary()+'\\n\\n(Sample preview — nothing was sent or charged.)';
  document.getElementById('previewBox').classList.add('show');
});
function copyText(text,msgEl){
  function done(){if(msgEl)msgEl.textContent='Copied — paste it anywhere.';toast('Copied to clipboard')}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}
  else fallback();
  function fallback(){
    var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');done()}catch(e){toast('Copy not available here')}
    ta.remove();
  }
}
document.getElementById('copyOrderBtn').addEventListener('click',function(){copyText(orderSummary(),null)});
document.getElementById('copyPitchBtn').addEventListener('click',function(){
  copyText("Hi Nirav — I saw your Juniper & Steam café sample site and I'd like a website like that for my café. Can we talk about what it would cost and what you'd need from me?",document.getElementById('copyMsg'));
});
// highlight today's hours
var today=new Date().getDay();
document.querySelectorAll('.hours tr').forEach(function(r){if(parseInt(r.dataset.day,10)===today)r.classList.add('today')});
renderMenu('all');
renderCart();
<\/script>
</body>
</html>
`,
"fernwood-dental":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Fernwood Dental — Concept Sample by Nirav Web Studio</title>
<meta name="description" content="A concept website sample for a dental practice, created by Nirav Web Studio. Fictional practice, sample content only.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,900&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f4f8f6; --surface:#ffffff; --surface2:#e8f2ee; --ink:#17332e; --muted:#55706a;
  --teal:#0e6b5c; --teal-dark:#0a4a3f; --mint:#bfe3d6; --mint-soft:#e2f0ea; --sand:#f3e7d3;
  --accent:#e8a13a; --line:#d7e6df; --shadow:0 18px 45px rgba(14,80,66,.13);
  --radius:22px;
}
@media (prefers-color-scheme:dark){
  :root{--bg:#0c1d19;--surface:#122a24;--surface2:#17362e;--ink:#eaf4f0;--muted:#a9c4bb;--teal:#3ec9a7;--teal-dark:#8fe0ca;--mint:#1d4a3e;--mint-soft:#17362e;--sand:#3a3222;--line:#24463c;--shadow:0 18px 45px rgba(0,0,0,.35)}
}
*{box-sizing:border-box} html{scroll-behavior:smooth}
body{margin:0;font-family:"DM Sans",system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
img{max-width:100%;display:block} a{color:inherit}
button,input,select,textarea{font:inherit} button{cursor:pointer}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.sample-bar{background:var(--teal-dark);color:#eafff6;text-align:center;font-size:.86rem;font-weight:700;padding:9px 16px}
@media(prefers-color-scheme:dark){.sample-bar{background:#081511;color:#bfe3d6}}
.sample-bar span{opacity:.75;font-weight:500}
header.nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;gap:18px;padding:13px 0}
.logo{display:flex;align-items:center;gap:11px;text-decoration:none;font-weight:900;letter-spacing:-.02em;font-size:1.12rem;margin-right:auto}
.logo-mark{width:42px;height:42px;border-radius:13px;background:var(--teal);display:grid;place-items:center;flex:none}
.logo small{display:block;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:700}
.nav-links{display:flex;gap:4px}
.nav-links a{text-decoration:none;font-weight:700;font-size:.94rem;padding:10px 12px;border-radius:999px;color:var(--muted)}
.nav-links a:hover{background:var(--mint-soft);color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 22px;border-radius:999px;border:2px solid transparent;font-weight:900;text-decoration:none;font-size:.98rem;transition:transform .15s,background .15s}
.btn:active{transform:scale(.98)}
.btn-primary{background:var(--teal);color:#fff}
@media(prefers-color-scheme:dark){.btn-primary{color:#07231c}}
.btn-primary:hover{background:var(--teal-dark)}
.btn-ghost{background:transparent;border-color:var(--line);color:var(--ink)}
.btn-ghost:hover{border-color:var(--teal)}
.btn-sm{min-height:44px;padding:9px 18px;font-size:.92rem}
@media(max-width:820px){.nav-links{display:none}.logo{font-size:1rem}.logo small{display:none}.nav-in .btn{padding:9px 14px;white-space:nowrap}}
.hero{padding-top:52px;padding-bottom:64px;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:44px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:8px;background:var(--mint-soft);border:1px solid var(--line);color:var(--teal-dark);font-weight:800;font-size:.84rem;padding:7px 14px;border-radius:999px}
.pill i{width:8px;height:8px;border-radius:50%;background:#2fae7d;display:block}
h1,h2{font-family:"DM Serif Display",Georgia,serif;font-weight:400;line-height:1.06;letter-spacing:-.01em;margin:0}
h1{font-size:clamp(2.6rem,6vw,4.4rem);margin:20px 0 18px}
h1 em{font-style:italic;color:var(--teal)}
h2{font-size:clamp(2rem,4.4vw,3.1rem)}
.lede{font-size:1.14rem;color:var(--muted);max-width:34rem;margin:0 0 28px}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap}
.hero-points{display:flex;gap:22px;flex-wrap:wrap;margin-top:30px;color:var(--muted);font-size:.92rem;font-weight:700}
.hero-points span{display:flex;gap:7px;align-items:center}
.hero-points b{color:var(--teal)}
.hero-photo{position:relative}
.hero-photo>img{width:100%;height:560px;object-fit:cover;border-radius:32px;box-shadow:var(--shadow)}
.float-card{position:absolute;left:-26px;bottom:28px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:16px 18px;max-width:300px}
.float-card strong{display:block;font-size:1rem}
.float-card p{margin:3px 0 0;color:var(--muted);font-size:.88rem}
.float-card .tag{font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--teal);font-weight:900}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr}.hero-photo>img{height:380px}.float-card{left:14px;bottom:14px}}
section{padding-top:72px;padding-bottom:72px}
.sec-head{max-width:42rem;margin-bottom:36px}
.sec-head p{color:var(--muted);font-size:1.05rem;margin:14px 0 0}
.kicker{font-size:.78rem;font-weight:900;letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin-bottom:12px}
/* services */
.svc-layout{display:grid;grid-template-columns:340px 1fr;gap:22px;align-items:start}
.svc-list{display:grid;gap:10px}
.svc-btn{display:flex;align-items:center;gap:14px;text-align:left;background:var(--surface);border:1.5px solid var(--line);border-radius:16px;padding:15px 17px;color:var(--ink);min-height:64px;width:100%}
.svc-btn .ic{width:42px;height:42px;border-radius:12px;background:var(--mint-soft);display:grid;place-items:center;font-size:1.25rem;flex:none}
.svc-btn strong{display:block;font-size:1rem}
.svc-btn small{color:var(--muted)}
.svc-btn[aria-selected="true"]{border-color:var(--teal);background:var(--mint-soft)}
.svc-btn[aria-selected="true"] .ic{background:var(--teal)}
.svc-panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:32px;box-shadow:var(--shadow)}
.svc-panel h3{font-family:"DM Serif Display",serif;font-weight:400;font-size:1.9rem;margin:0 0 10px}
.svc-panel>p{color:var(--muted);margin:0 0 22px;max-width:36rem}
.svc-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:24px}
.meta{background:var(--surface2);border-radius:14px;padding:14px 16px}
.meta small{display:block;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;font-weight:900;color:var(--teal)}
.meta strong{font-size:1.02rem}
.svc-panel ul{margin:0 0 26px;padding:0;list-style:none;display:grid;gap:9px}
.svc-panel li{display:flex;gap:10px;color:var(--muted)}
.svc-panel li::before{content:"✓";color:var(--teal);font-weight:900}
.note{font-size:.85rem;color:var(--muted)}
@media(max-width:900px){.svc-layout{grid-template-columns:1fr}.svc-list{grid-template-columns:1fr 1fr}.svc-btn small{display:none}.svc-meta{grid-template-columns:1fr}}
@media(max-width:520px){.svc-list{grid-template-columns:1fr}.svc-panel{padding:24px 20px}}
/* journey */
.band{background:var(--surface);border-block:1px solid var(--line)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.step{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:22px}
.step .num{width:38px;height:38px;border-radius:50%;background:var(--teal);color:#fff;font-weight:900;display:grid;place-items:center;margin-bottom:14px}
@media(prefers-color-scheme:dark){.step .num{color:#07231c}}
.step h3{margin:0 0 7px;font-size:1.06rem}
.step p{margin:0;color:var(--muted);font-size:.94rem}
.bring{margin-top:22px;background:var(--sand);border-radius:18px;padding:22px 26px;display:flex;gap:18px;flex-wrap:wrap;align-items:center}
.bring strong{font-size:1.02rem}
.bring ul{display:flex;gap:10px 22px;flex-wrap:wrap;margin:0;padding:0;list-style:none;color:var(--muted);font-weight:700;font-size:.94rem}
.bring li::before{content:"○ ";color:var(--accent);font-weight:900}
@media(max-width:900px){.steps{grid-template-columns:1fr 1fr}}
@media(max-width:540px){.steps{grid-template-columns:1fr}}
/* comfort */
.comfort-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.comfort-grid figure{margin:0;position:relative}
.comfort-grid img{width:100%;height:420px;object-fit:cover;border-radius:26px}
.comfort-grid figcaption{position:absolute;left:16px;bottom:16px;background:color-mix(in srgb,var(--surface) 92%,transparent);border-radius:14px;padding:12px 16px;max-width:85%}
.comfort-grid figcaption strong{display:block}
.comfort-grid figcaption span{color:var(--muted);font-size:.88rem}
.comfort-list{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:20px}
.comfort-card{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px}
.comfort-card .ic{font-size:1.5rem;margin-bottom:10px}
.comfort-card h3{margin:0 0 6px;font-size:1.04rem}
.comfort-card p{margin:0;color:var(--muted);font-size:.94rem}
@media(max-width:820px){.comfort-grid,.comfort-list{grid-template-columns:1fr}.comfort-grid img{height:300px}}
/* faq */
.faq{max-width:820px}
details{background:var(--surface);border:1px solid var(--line);border-radius:16px;margin-bottom:11px;overflow:hidden}
summary{cursor:pointer;font-weight:800;padding:18px 22px;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;min-height:56px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:1.4rem;color:var(--teal);font-weight:400;flex:none}
details[open] summary::after{content:"–"}
details .a{padding:0 22px 20px;color:var(--muted);margin:0}
/* booking */
.booking{background:var(--teal-dark);border-radius:34px;padding:44px;color:#eafff6}
@media(prefers-color-scheme:dark){.booking{background:#123a30}}
.booking h2{color:#fff}
.booking .sub{color:#bfe3d6;max-width:36rem;margin:14px 0 30px}
.book-grid{display:grid;grid-template-columns:1.25fr .75fr;gap:26px;align-items:start}
.book-card{background:var(--surface);color:var(--ink);border-radius:24px;padding:28px}
.progress{display:flex;gap:7px;margin-bottom:24px}
.progress i{height:6px;flex:1;border-radius:99px;background:var(--line)}
.progress i.on{background:var(--teal)}
.step-pane{display:none}.step-pane.active{display:block}
.step-pane h3{margin:0 0 6px;font-size:1.25rem}
.step-pane .hint{color:var(--muted);margin:0 0 18px;font-size:.94rem}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{min-height:48px;padding:11px 18px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-weight:800}
.chip[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff}
@media(prefers-color-scheme:dark){.chip[aria-pressed="true"]{color:#07231c}}
.field{margin-bottom:16px}
.field label{display:block;font-weight:800;font-size:.92rem;margin-bottom:7px}
.field input,.field select,.field textarea{width:100%;min-height:50px;border:1.5px solid var(--line);border-radius:13px;padding:12px 14px;background:var(--bg);color:var(--ink)}
.field textarea{min-height:84px;resize:vertical}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.book-nav{display:flex;justify-content:space-between;gap:12px;margin-top:24px}
.err{color:#c0392b;font-weight:700;font-size:.92rem;min-height:1.4em;margin:12px 0 0}
@media(prefers-color-scheme:dark){.err{color:#ff9d8a}}
.summary{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:24px;padding:26px}
.summary h3{margin:0 0 16px;color:#fff}
.summary dl{margin:0;display:grid;gap:13px}
.summary dt{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:#9fd8c4;font-weight:900}
.summary dd{margin:2px 0 0;font-weight:700}
.summary .empty{color:#bfe3d6;font-weight:500}
.done{display:none;text-align:center;padding:14px 0}
.done.active{display:block}
.done .big{font-size:2.6rem}
.done pre{text-align:left;white-space:pre-wrap;background:var(--surface2);border-radius:14px;padding:16px;font-family:inherit;font-size:.94rem}
@media(max-width:900px){.book-grid{grid-template-columns:1fr}.booking{padding:28px 20px}.two{grid-template-columns:1fr}}
/* emergency + pitch */
.emergency{display:flex;gap:20px;align-items:center;background:var(--sand);border-radius:24px;padding:28px 32px;flex-wrap:wrap}
.emergency .ic{font-size:2rem}
.emergency div{flex:1;min-width:240px}
.emergency h3{margin:0 0 5px;font-size:1.25rem}
.emergency p{margin:0;color:var(--muted)}
.pitch{background:var(--surface);border:1px solid var(--line);border-radius:34px;padding:48px;display:grid;grid-template-columns:1.1fr .9fr;gap:40px;box-shadow:var(--shadow)}
.pitch p{color:var(--muted)}
.pitch ul{margin:0;padding:0;list-style:none;display:grid;gap:12px}
.pitch li{display:flex;gap:11px;font-weight:700}
.pitch li::before{content:"→";color:var(--teal);font-weight:900}
.pitch li span{color:var(--muted);font-weight:500}
@media(max-width:860px){.pitch{grid-template-columns:1fr;padding:30px 24px}}
footer{padding-top:44px;padding-bottom:56px;color:var(--muted);font-size:.92rem}
.foot{display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;border-top:1px solid var(--line);padding-top:28px}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style>
</head>
<body>
<div class="sample-bar">Concept sample by Nirav Web Studio <span>— Fernwood Dental is fictional; names, hours, and prices are placeholders to customize.</span></div>

<header class="nav">
  <div class="wrap nav-in">
    <a class="logo" href="#top">
      <span class="logo-mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 3.5C4.8 3.5 3 5.3 3 7.6c0 3.4 1.6 4.6 2 7.6.3 2.3.6 5.3 2.2 5.3 1.8 0 1.4-4.4 4.8-4.4s3 4.4 4.8 4.4c1.6 0 1.9-3 2.2-5.3.4-3 2-4.2 2-7.6 0-2.3-1.8-4.1-4-4.1-1.9 0-2.9 1-5 1s-3.1-1-5-1Z" fill="#fff"/></svg></span>
      <span>Fernwood Dental<small>Family &amp; cosmetic dentistry</small></span>
    </a>
    <nav class="nav-links" aria-label="Page sections">
      <a href="#services">Services</a><a href="#new-patients">New patients</a><a href="#insurance">Insurance</a><a href="#faq">FAQ</a>
    </nav>
    <a class="btn btn-primary btn-sm" href="#book">Request appointment</a>
  </div>
</header>

<main id="top">
  <div class="wrap hero">
    <div class="hero-grid">
      <div>
        <span class="pill"><i></i> Now welcoming new patients — sample</span>
        <h1>Dental care that feels <em>calm</em> from the first visit.</h1>
        <p class="lede">Cleanings, whitening, implants, and same-week emergency visits — explained in plain language, with costs talked through before treatment begins. No lectures, no surprises.</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="#book">Request an appointment</a>
          <a class="btn btn-ghost" href="#services">Explore services</a>
        </div>
        <div class="hero-points">
          <span><b>✓</b> Gentle, anxiety-aware visits</span>
          <span><b>✓</b> Estimates before treatment</span>
          <span><b>✓</b> Family appointments together</span>
        </div>
      </div>
      <div class="hero-photo">
        <img src="static/img/394235fb59d5.svg" alt="Bright, calm dental clinic reception area with treatment rooms behind glass">
        <div class="float-card">
          <span class="tag">Sample hours</span>
          <strong>Mon–Thu 8am–5pm · Fri 8am–2pm</strong>
          <p>Early-morning slots for school and work schedules. Replace with your real hours.</p>
        </div>
      </div>
    </div>
  </div>

  <section id="services" class="wrap" style="padding-top:20px">
    <div class="sec-head">
      <div class="kicker">Services</div>
      <h2>Everything your smile needs, under one roof</h2>
      <p>Tap a service to see what the visit looks like. Prices shown are sample starting points for this concept — a real practice would list its own.</p>
    </div>
    <div class="svc-layout">
      <div class="svc-list" role="tablist" aria-label="Dental services" id="svcList"></div>
      <article class="svc-panel" id="svcPanel" aria-live="polite"></article>
    </div>
  </section>

  <section id="new-patients" class="band">
    <div class="wrap">
      <div class="sec-head">
        <div class="kicker">New patients</div>
        <h2>Your first visit, step by step</h2>
        <p>Most first visits take about an hour. Here's exactly what happens, so there are no unknowns.</p>
      </div>
      <div class="steps">
        <div class="step"><div class="num">1</div><h3>Request a time</h3><p>Pick a service and a time that suits you using the form below. The office confirms by your preferred contact method.</p></div>
        <div class="step"><div class="num">2</div><h3>Forms, made easy</h3><p>Health history and insurance details are completed ahead of time — on your phone, not on a clipboard in the waiting room.</p></div>
        <div class="step"><div class="num">3</div><h3>Exam &amp; cleaning</h3><p>A gentle exam, any needed X-rays, and a cleaning. Everything is explained as it happens, and you can pause anytime.</p></div>
        <div class="step"><div class="num">4</div><h3>A plan you understand</h3><p>If anything needs attention, you leave with options, priorities, and a written estimate — no pressure to decide on the spot.</p></div>
      </div>
      <div class="bring">
        <strong>What to bring:</strong>
        <ul><li>Photo ID</li><li>Insurance card (if you have one)</li><li>List of medications</li><li>Recent X-rays, if available</li></ul>
      </div>
    </div>
  </section>

  <section class="wrap">
    <div class="sec-head">
      <div class="kicker">Comfort first</div>
      <h2>Nervous about the dentist? You're the reason this page exists.</h2>
      <p>A practice website should lower anxiety before a patient ever sits in the chair — with honest photos, clear steps, and real people.</p>
    </div>
    <div class="comfort-grid">
      <figure>
        <img src="static/img/ebc9915fa85c.svg" alt="Smiling patient in a dental chair with the dentist behind her">
        <figcaption><strong>Meet the team</strong><span>Placeholder photo — swap in your real dentists and hygienists.</span></figcaption>
      </figure>
      <figure>
        <img src="static/img/a20935434e90.svg" alt="Close-up of a bright, healthy smile">
        <figcaption><strong>Smiles, naturally</strong><span>Whitening and cosmetic options, discussed honestly.</span></figcaption>
      </figure>
    </div>
    <div class="comfort-list">
      <div class="comfort-card"><div class="ic">🖐️</div><h3>Raise a hand, we stop</h3><p>Agree on a stop signal before treatment starts. You're in control the whole visit.</p></div>
      <div class="comfort-card"><div class="ic">🎧</div><h3>Music &amp; blankets</h3><p>Bring headphones, ask for a blanket — small comforts that make a real difference.</p></div>
      <div class="comfort-card"><div class="ic">💬</div><h3>Plain-language answers</h3><p>What it is, why it matters, what it costs, what happens if you wait. Every time.</p></div>
    </div>
  </section>

  <section id="insurance" class="band">
    <div class="wrap">
      <div class="sec-head">
        <div class="kicker">Insurance &amp; payment</div>
        <h2>Costs, explained before you commit</h2>
        <p>The questions every new patient asks — answered up front, so cost never becomes the reason someone avoids care.</p>
      </div>
      <div class="faq" id="faq">
        <details open>
          <summary>Do you accept my insurance?</summary>
          <p class="a">This sample page would list the practice's in-network plans here (for example, major PPO networks) and offer a quick benefits check before your first visit. Even out of network, many plans still cover part of preventive care — the office can verify your specific coverage.</p>
        </details>
        <details>
          <summary>What if I don't have insurance?</summary>
          <p class="a">A common option is an in-house membership plan: a flat monthly or yearly fee covering routine cleanings and exams, with a discount on other treatment. This concept shows where that offer would live — pricing would be set by the real practice.</p>
        </details>
        <details>
          <summary>Will I know the cost before treatment?</summary>
          <p class="a">Yes — that's the point of this section. After your exam, you'd receive a written estimate showing what insurance is expected to cover and what you'd owe, before any treatment is scheduled.</p>
        </details>
        <details>
          <summary>Can I spread payments out?</summary>
          <p class="a">Many practices offer payment plans for larger treatment like implants or crowns, either in-house or through a financing partner. A real version of this page would name the options and link to applications.</p>
        </details>
        <details>
          <summary>What does a first visit typically include?</summary>
          <p class="a">A comprehensive exam, any X-rays the dentist recommends, a professional cleaning, and time to talk through questions or concerns. If a deeper cleaning is needed, that would be explained and scheduled separately.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="wrap" id="book">
    <div class="booking">
      <div class="kicker" style="color:#9fd8c4">Appointment request</div>
      <h2>Request your visit in under a minute</h2>
      <p class="sub">Try the sample flow below — it builds a tidy request summary a front desk can act on. This demo sends nothing; a live site would deliver it to the practice inbox or booking system.</p>
      <div class="book-grid">
        <div class="book-card">
          <div class="progress" aria-hidden="true"><i class="on"></i><i></i><i></i></div>

          <div class="step-pane active" data-step="1">
            <h3>What do you need?</h3>
            <p class="hint">Choose the closest match — the office will confirm details with you.</p>
            <div class="chips" id="svcChips"></div>
            <div class="field" style="margin-top:20px">
              <label for="patientType">Are you a new or returning patient?</label>
              <select id="patientType"><option>New patient</option><option>Returning patient</option><option>Booking for my child</option></select>
            </div>
          </div>

          <div class="step-pane" data-step="2">
            <h3>When works for you?</h3>
            <p class="hint">Pick a preferred day and time window. The office confirms the exact slot.</p>
            <div class="chips" id="dayChips"></div>
            <div class="chips" id="timeChips" style="margin-top:14px"></div>
          </div>

          <div class="step-pane" data-step="3">
            <h3>How should the office reach you?</h3>
            <p class="hint">Sample only — nothing you type here is sent or saved.</p>
            <div class="two">
              <div class="field"><label for="fName">Your name</label><input id="fName" autocomplete="name" placeholder="e.g. Jordan Lee"></div>
              <div class="field"><label for="fContact">Phone or email</label><input id="fContact" placeholder="Best way to confirm"></div>
            </div>
            <div class="field"><label for="fNotes">Anything they should know? <span style="color:var(--muted);font-weight:500">(optional)</span></label>
            <textarea id="fNotes" placeholder="e.g. Nervous about cleanings, prefer a quiet room, tooth sensitivity on the left…"></textarea></div>
          </div>

          <div class="done" id="donePane">
            <div class="big">🦷</div>
            <h3>Request ready to send</h3>
            <p class="hint">On a live site, this summary would go straight to the practice. Here, copy it to see exactly what they'd receive.</p>
            <pre id="doneText"></pre>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
              <button class="btn btn-primary btn-sm" id="copyBtn" type="button">Copy request summary</button>
              <button class="btn btn-ghost btn-sm" id="againBtn" type="button">Start over</button>
            </div>
          </div>

          <p class="err" id="bookErr" role="alert"></p>
          <div class="book-nav" id="bookNav">
            <button class="btn btn-ghost btn-sm" id="backBtn" type="button" style="visibility:hidden">← Back</button>
            <button class="btn btn-primary btn-sm" id="nextBtn" type="button">Continue →</button>
          </div>
        </div>

        <aside class="summary" aria-live="polite">
          <h3>Your request so far</h3>
          <dl id="summaryList"></dl>
        </aside>
      </div>
    </div>

    <div class="emergency" style="margin-top:24px">
      <div class="ic">🚨</div>
      <div>
        <h3>Tooth pain or a broken tooth?</h3>
        <p>Emergency slots are held each morning in this concept. A real practice would put its phone number here — big, tappable, and impossible to miss.</p>
      </div>
      <a class="btn btn-primary" href="#book" id="emergencyBtn">Request urgent visit</a>
    </div>
  </section>

  <section class="wrap" style="padding-top:8px">
    <div class="pitch">
      <div>
        <div class="kicker">For practice owners</div>
        <h2>Own a dental practice? This could be your website.</h2>
        <p>Fernwood Dental is a fictional concept by <strong>Nirav Web Studio</strong>, built to show how a calm, clear website turns nervous searchers into booked new patients. Your version would be built around your practice — your team, your plans, your neighborhood.</p>
        <p>Starter sites from <strong>$399</strong>, with care plans from $99/mo. Ask Nirav for a version with your practice name on it.</p>
      </div>
      <ul>
        <li>Your real team &amp; office photos <span>— trust before the first visit</span></li>
        <li>Your accepted insurance list <span>— fewer "do you take…?" calls</span></li>
        <li>Online appointment requests <span>— booked while you sleep</span></li>
        <li>Google reviews &amp; directions <span>— easy to find, easy to choose</span></li>
        <li>Emergency number up front <span>— urgent patients call you first</span></li>
      </ul>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot">
    <span><strong>Fernwood Dental</strong> — a fictional practice in a concept sample.</span>
    <span>Designed by Nirav Web Studio · Sample content only, not medical advice.</span>
  </div>
</footer>

<script>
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
    'Appointment request — Fernwood Dental (sample)\\n'+
    'Service: '+state.service+'\\n'+
    'Patient type: '+document.getElementById('patientType').value+'\\n'+
    'Preferred: '+state.day+', '+state.time.toLowerCase()+'\\n'+
    'Name: '+val('fName')+'\\n'+
    'Contact: '+val('fContact')+(notes?'\\nNotes: '+notes:'');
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
<\/script>
</body>
</html>
`,
"ascend-tutoring":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Ascend Tutoring Co. — Concept Sample by Nirav Web Studio</title>
<meta name="description" content="A concept tutoring website sample by Nirav Web Studio: subjects, grade levels, sample pricing, a plan finder, and a free-session request builder.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{
  --plum:#34194d; --plum2:#4a2568; --coral:#ff5d3a; --coral-dark:#d9431f;
  --sun:#ffc53d; --mint:#2ec4a6;
  --bg:#f6f1fb; --surface:#ffffff; --surface2:#efe6fa;
  --ink:#241333; --muted:#5f4d73; --line:#e2d4f2;
  --shadow:0 18px 40px rgba(52,25,77,.14);
  --radius:20px;
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#170d24; --surface:#241437; --surface2:#2e1a47;
    --ink:#f4ecff; --muted:#c3aede; --line:#3d2760;
    --shadow:0 18px 40px rgba(0,0,0,.45);
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto} *{transition:none!important}}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Public Sans",system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
h1,h2,h3{font-family:"Bricolage Grotesque","Public Sans",sans-serif;line-height:1.08;margin:0}
p{margin:0}
a{color:inherit}
img{max-width:100%;display:block}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
button{font:inherit;cursor:pointer;min-height:44px}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px;border-radius:6px}

/* concept banner */
.concept{background:var(--plum);color:#f1e7ff;font-size:.86rem;padding:9px 0}
.concept .wrap{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.concept b{color:var(--sun)}
.concept .dot{width:8px;height:8px;border-radius:50%;background:var(--mint);flex:none}

/* nav */
header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;padding-top:12px;padding-bottom:12px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.18rem}
.logo-mark{width:38px;height:38px;border-radius:11px;background:var(--coral);color:#fff;display:grid;place-items:center;font-size:1.15rem;transform:rotate(-4deg)}
.logo small{display:block;font-family:"Public Sans",sans-serif;font-weight:600;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.nav-links{margin-left:auto;display:flex;gap:4px;align-items:center}
.nav-links a{text-decoration:none;font-weight:600;font-size:.95rem;padding:10px 12px;border-radius:999px}
.nav-links a:hover{background:var(--surface2)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:999px;padding:13px 24px;font-weight:700;text-decoration:none;min-height:48px;transition:transform .15s,background .15s}
.btn-coral{background:var(--coral);color:#fff}
.btn-coral:hover{background:var(--coral-dark)}
.btn-ghost{background:var(--surface);color:var(--ink);border:2px solid var(--line)}
.btn-ghost:hover{border-color:var(--plum2)}
.btn-sun{background:var(--sun);color:#3a2703}
.nav .btn{padding:11px 20px;min-height:44px}
@media(max-width:760px){.nav-links a:not(.btn){display:none}.nav{gap:10px}.logo{font-size:1.05rem}.logo-mark{width:34px;height:34px}.nav .btn{padding:10px 14px;font-size:.9rem;white-space:nowrap}}

/* hero */
.hero{padding:52px 0 64px;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:44px;align-items:center}
.eyebrow{display:inline-flex;align-items:center;gap:8px;background:var(--surface2);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-size:.82rem;font-weight:700;color:var(--plum2)}
@media(prefers-color-scheme:dark){.eyebrow{color:#e6d4ff}}
.hero h1{font-size:clamp(2.5rem,6vw,4.1rem);font-weight:800;margin:18px 0 16px}
.hero h1 .hl{color:var(--coral);position:relative;white-space:nowrap}
.hero h1 .hl svg{position:absolute;left:0;right:0;bottom:-8px;width:100%;height:10px}
.lede{font-size:1.13rem;color:var(--muted);max-width:34rem}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap;margin:28px 0 22px}
.chips{display:flex;gap:8px;flex-wrap:wrap;list-style:none;margin:0;padding:0}
.chips li{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:.88rem;font-weight:600}
.hero-media{position:relative}
.hero-media img{border-radius:28px;aspect-ratio:4/3.4;object-fit:cover;width:100%;box-shadow:var(--shadow)}
.sticker{position:absolute;left:-14px;bottom:26px;background:var(--sun);color:#3a2703;border-radius:16px;padding:14px 18px;transform:rotate(-3deg);box-shadow:var(--shadow);max-width:230px}
.sticker b{font-family:"Bricolage Grotesque",sans-serif;font-size:1.05rem;display:block}
.sticker span{font-size:.85rem}
.badge-grade{position:absolute;top:-16px;right:14px;background:var(--plum);color:#fff;border-radius:999px;padding:9px 16px;font-weight:700;font-size:.88rem;transform:rotate(2deg)}
@media(max-width:860px){.hero-grid{grid-template-columns:1fr}.sticker{left:10px}.hero{padding-top:34px}}

/* sections */
section{padding:64px 0}
.sec-head{max-width:42rem;margin-bottom:34px}
.sec-head h2{font-size:clamp(1.9rem,4vw,2.7rem);font-weight:800;margin-bottom:12px}
.sec-head p{color:var(--muted);font-size:1.05rem}
.kicker{font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;color:var(--coral-dark)}
@media(prefers-color-scheme:dark){.kicker{color:#ff9a7d}}

/* finder */
.finder{background:var(--plum);color:#f4ecff;border-radius:32px;padding:40px}
.finder h2{color:#fff}
.finder .sec-head p{color:#d9c6f5}
.finder-grid{display:grid;grid-template-columns:1.25fr .85fr;gap:34px}
.q{margin-bottom:24px}
.q>span{font-weight:700;display:block;margin-bottom:10px}
.opts{display:flex;gap:9px;flex-wrap:wrap}
.opt{background:rgba(255,255,255,.08);color:#f4ecff;border:2px solid rgba(255,255,255,.25);border-radius:999px;padding:10px 18px;font-weight:600}
.opt:hover{border-color:var(--sun)}
.opt[aria-pressed="true"]{background:var(--sun);color:#3a2703;border-color:var(--sun)}
.result{background:#fff;color:#241333;border-radius:22px;padding:26px;align-self:start;position:sticky;top:96px}
.result .tag{display:inline-block;background:#ffe9e2;color:#b93a17;font-weight:700;font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:4px 12px;margin-bottom:12px}
.result h3{font-size:1.5rem;margin-bottom:8px}
.result p{color:#5f4d73;font-size:.97rem}
.result dl{display:grid;grid-template-columns:1fr auto;gap:8px 16px;margin:18px 0;padding-top:16px;border-top:1px dashed #e2d4f2;font-size:.95rem}
.result dt{color:#5f4d73}.result dd{margin:0;font-weight:700;text-align:right}
.result .btn{width:100%}
.result .fine{font-size:.8rem;color:#8a76a3;margin-top:12px;text-align:center}
@media(max-width:860px){.finder{padding:28px 20px}.finder-grid{grid-template-columns:1fr}.result{position:static}}

/* subjects */
.filters{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:26px}
.filter{background:var(--surface);border:2px solid var(--line);border-radius:999px;padding:9px 18px;font-weight:700;color:var(--ink)}
.filter[aria-pressed="true"]{background:var(--plum);color:#fff;border-color:var(--plum)}
.subjects{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.subject{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.subject .icon{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.05rem;margin-bottom:14px}
.subject h3{font-size:1.2rem;margin-bottom:6px}
.subject p{color:var(--muted);font-size:.95rem;margin-bottom:14px}
.subject .meta{display:flex;gap:6px;flex-wrap:wrap}
.subject .meta span{font-size:.78rem;font-weight:700;background:var(--surface2);border-radius:999px;padding:4px 10px}
.subject[hidden]{display:none}
@media(max-width:900px){.subjects{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.subjects{grid-template-columns:1fr}}

/* how it works */
.how{background:var(--surface);border-block:1px solid var(--line)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:40px}
.step{background:var(--bg);border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.step .num{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:2rem;color:var(--coral);line-height:1}
.step h3{font-size:1.12rem;margin:12px 0 8px}
.step p{color:var(--muted);font-size:.94rem}
.formats{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.format{position:relative;border-radius:24px;overflow:hidden;min-height:300px;display:flex;align-items:flex-end}
.format img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.format .cap{position:relative;background:linear-gradient(transparent,rgba(23,10,38,.88) 45%);color:#fff;padding:64px 24px 22px;width:100%}
.format h3{font-size:1.35rem;margin-bottom:5px}
.format p{color:#e9dcfa;font-size:.95rem;max-width:26rem}
@media(max-width:900px){.steps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.steps,.formats{grid-template-columns:1fr}}

/* pricing */
.toggle-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:28px}
.toggle{display:inline-flex;background:var(--surface2);border-radius:999px;padding:4px}
.toggle button{border:0;background:transparent;border-radius:999px;padding:9px 18px;font-weight:700;color:var(--muted)}
.toggle button[aria-pressed="true"]{background:var(--plum);color:#fff}
.toggle-note{color:var(--muted);font-size:.92rem}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}
.plan{background:var(--surface);border:2px solid var(--line);border-radius:24px;padding:28px;display:flex;flex-direction:column}
.plan.featured{border-color:var(--coral);box-shadow:var(--shadow);position:relative}
.plan .pop{position:absolute;top:-14px;left:24px;background:var(--coral);color:#fff;font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;padding:5px 13px}
.plan h3{font-size:1.25rem}
.plan .for{color:var(--muted);font-size:.94rem;margin:6px 0 18px}
.price{font-family:"Bricolage Grotesque",sans-serif;font-size:2.4rem;font-weight:800;line-height:1}
.price small{font-size:.95rem;font-weight:600;color:var(--muted);font-family:"Public Sans",sans-serif}
.per{color:var(--muted);font-size:.9rem;margin:6px 0 18px}
.plan ul{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:10px;font-size:.95rem}
.plan li{display:flex;gap:10px}
.plan li::before{content:"✓";color:var(--mint);font-weight:800}
.plan .btn{margin-top:auto;width:100%}
.sample-note{margin-top:20px;color:var(--muted);font-size:.9rem}
@media(max-width:900px){.plans{grid-template-columns:1fr}}

/* booking */
.book-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:start}
form.book{background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:28px;display:grid;gap:18px}
.field label{font-weight:700;display:block;margin-bottom:8px;font-size:.95rem}
.field input,.field select,.field textarea{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:12px 14px;min-height:48px}
.field textarea{min-height:84px;resize:vertical}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.day-opts{display:flex;gap:8px;flex-wrap:wrap}
.day{background:var(--bg);border:2px solid var(--line);border-radius:999px;padding:9px 16px;font-weight:600;color:var(--ink)}
.day[aria-pressed="true"]{background:var(--plum);color:#fff;border-color:var(--plum)}
.summary{background:var(--surface2);border:2px dashed var(--plum2);border-radius:24px;padding:28px}
.summary h3{font-size:1.3rem;margin-bottom:10px}
.summary p{color:var(--muted);font-size:.96rem}
.summary pre{white-space:pre-wrap;font:inherit;font-size:.95rem;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;margin:16px 0}
.summary .row{display:flex;gap:10px;flex-wrap:wrap}
.copied{font-weight:700;color:var(--mint);align-self:center}
@media(max-width:860px){.book-grid{grid-template-columns:1fr}}
@media(max-width:480px){.two{grid-template-columns:1fr}}

/* faq */
.faq{max-width:820px}
details{background:var(--surface);border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 22px}
summary{font-weight:700;padding:18px 0;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;min-height:44px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-family:"Bricolage Grotesque",sans-serif;font-size:1.4rem;color:var(--coral);flex:none}
details[open] summary::after{content:"–"}
details p{color:var(--muted);padding-bottom:20px;max-width:44rem}

/* pitch */
.pitch{background:var(--plum);color:#f1e7ff;border-radius:32px;padding:48px;display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center}
.pitch h2{color:#fff;font-size:clamp(1.9rem,4vw,2.6rem);margin-bottom:14px}
.pitch p{color:#d9c6f5;max-width:32rem}
.pitch ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.pitch li{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:16px 18px}
.pitch li b{color:var(--sun);display:block;margin-bottom:2px}
.pitch li span{color:#e4d5fa;font-size:.94rem}
.pitch .btn{margin-top:26px}
@media(max-width:860px){.pitch{grid-template-columns:1fr;padding:32px 22px}}

footer{padding:36px 0 calc(36px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));border-top:1px solid var(--line);color:var(--muted);font-size:.9rem}
footer .wrap{display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between}
</style>
</head>
<body>

<div class="concept">
  <div class="wrap"><span class="dot" aria-hidden="true"></span><span><b>Concept sample</b> by Nirav Web Studio — Ascend Tutoring Co. is fictional, built to show tutoring owners what their site could look like.</span></div>
</div>

<header>
  <div class="wrap nav">
    <a class="logo" href="#top"><span class="logo-mark" aria-hidden="true">A↑</span><span>Ascend<small>Tutoring Co.</small></span></a>
    <nav class="nav-links" aria-label="Main">
      <a href="#subjects">Subjects</a>
      <a href="#how">How it works</a>
      <a href="#pricing">Pricing</a>
      <a href="#faq">Parent FAQ</a>
      <a class="btn btn-coral" href="#book">Book a free session</a>
    </nav>
  </div>
</header>

<main id="top">
  <!-- HERO -->
  <div class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="eyebrow">Grades 2–12 · Online &amp; in person</span>
        <h1>Confidence in class starts with <span class="hl">one good hour<svg viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8 Q 100 -2 198 7" stroke="#ffc53d" stroke-width="5" fill="none" stroke-linecap="round"/></svg></span> a week.</h1>
        <p class="lede">Ascend pairs your student with a tutor who teaches the way they learn — same tutor every week, a plan you can actually see, and a short update after every session.</p>
        <div class="hero-ctas">
          <a class="btn btn-coral" href="#finder">Find my student's plan</a>
          <a class="btn btn-ghost" href="#subjects">Browse subjects</a>
        </div>
        <ul class="chips">
          <li>Math &amp; science</li><li>Reading &amp; writing</li><li>SAT / ACT prep</li><li>Homework help</li>
        </ul>
      </div>
      <div class="hero-media">
        <span class="badge-grade">First session free*</span>
        <img src="static/img/7737c91d6c35.svg" alt="A tutor pointing to a notebook while a teenage student works through homework at a table">
        <div class="sticker"><b>No long-term contract</b><span>Start with one free session. Stay only if it clicks.</span></div>
      </div>
    </div>
  </div>

  <!-- PLAN FINDER -->
  <section id="finder" style="padding-top:8px">
    <div class="wrap">
      <div class="finder">
        <div class="sec-head">
          <p class="kicker" style="color:var(--sun)">Plan finder</p>
          <h2>Answer four questions. Get a starting plan.</h2>
          <p>This is the kind of tool that turns a curious parent into a booked first session — try it.</p>
        </div>
        <div class="finder-grid">
          <div>
            <div class="q" data-q="grade">
              <span>1. What grade is your student in?</span>
              <div class="opts">
                <button class="opt" aria-pressed="false" data-v="elementary">Grades 2–5</button>
                <button class="opt" aria-pressed="true" data-v="middle">Grades 6–8</button>
                <button class="opt" aria-pressed="false" data-v="high">Grades 9–12</button>
              </div>
            </div>
            <div class="q" data-q="subject">
              <span>2. Where do they need help most?</span>
              <div class="opts">
                <button class="opt" aria-pressed="true" data-v="math">Math</button>
                <button class="opt" aria-pressed="false" data-v="reading">Reading &amp; writing</button>
                <button class="opt" aria-pressed="false" data-v="science">Science</button>
                <button class="opt" aria-pressed="false" data-v="test">SAT / ACT</button>
                <button class="opt" aria-pressed="false" data-v="homework">Homework &amp; study skills</button>
              </div>
            </div>
            <div class="q" data-q="goal">
              <span>3. What's the goal?</span>
              <div class="opts">
                <button class="opt" aria-pressed="false" data-v="catchup">Catch up</button>
                <button class="opt" aria-pressed="true" data-v="grades">Raise grades</button>
                <button class="opt" aria-pressed="false" data-v="ahead">Get ahead</button>
                <button class="opt" aria-pressed="false" data-v="exam">Ace a big test</button>
              </div>
            </div>
            <div class="q" data-q="format">
              <span>4. Online or in person?</span>
              <div class="opts">
                <button class="opt" aria-pressed="true" data-v="online">Online</button>
                <button class="opt" aria-pressed="false" data-v="inperson">In person</button>
                <button class="opt" aria-pressed="false" data-v="either">Either works</button>
              </div>
            </div>
          </div>
          <div class="result" aria-live="polite">
            <span class="tag">Suggested starting plan</span>
            <h3 id="rTitle">Middle-school math, weekly</h3>
            <p id="rDesc"></p>
            <dl>
              <dt>Sessions</dt><dd id="rSessions"></dd>
              <dt>Session length</dt><dd id="rLength"></dd>
              <dt>Format</dt><dd id="rFormat"></dd>
              <dt>Sample price</dt><dd id="rPrice"></dd>
            </dl>
            <a class="btn btn-coral" href="#book" id="rCta">Book the free first session</a>
            <p class="fine">Sample recommendation &amp; pricing for this concept site.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SUBJECTS -->
  <section id="subjects">
    <div class="wrap">
      <div class="sec-head">
        <p class="kicker">Subjects &amp; grade levels</p>
        <h2>Help for every stage, from phonics to physics.</h2>
        <p>Filter by level to see what a real Ascend site would offer your family.</p>
      </div>
      <div class="filters" role="group" aria-label="Filter subjects by level">
        <button class="filter" aria-pressed="true" data-f="all">All levels</button>
        <button class="filter" aria-pressed="false" data-f="elementary">Elementary (2–5)</button>
        <button class="filter" aria-pressed="false" data-f="middle">Middle school (6–8)</button>
        <button class="filter" aria-pressed="false" data-f="high">High school (9–12)</button>
        <button class="filter" aria-pressed="false" data-f="test">Test prep</button>
      </div>
      <div class="subjects" id="subjectGrid"></div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="how" id="how">
    <div class="wrap">
      <div class="sec-head">
        <p class="kicker">How it works</p>
        <h2>From first call to first “I get it now.”</h2>
        <p>A clear process is what parents are really buying. Here's how this concept site explains it.</p>
      </div>
      <div class="steps">
        <div class="step"><div class="num">1</div><h3>Free first session</h3><p>We meet your student, check where they are, and see if the tutor fit feels right — no payment, no pressure.</p></div>
        <div class="step"><div class="num">2</div><h3>A plan you can see</h3><p>You get a simple written plan: what we'll work on, in what order, and how we'll know it's working.</p></div>
        <div class="step"><div class="num">3</div><h3>Same tutor, weekly</h3><p>Consistency builds trust. Sessions follow your student's classwork, not a generic worksheet packet.</p></div>
        <div class="step"><div class="num">4</div><h3>Updates after every session</h3><p>A short note on what was covered, what clicked, and what's next — so you're never guessing.</p></div>
      </div>
      <div class="formats">
        <div class="format">
          <img src="static/img/dfa67cb51cb2.svg" alt="A student taking notes during an online tutoring session on a laptop">
          <div class="cap"><h3>Online, from your kitchen table</h3><p>Live one-on-one video sessions with a shared whiteboard. No driving, no waiting rooms.</p></div>
        </div>
        <div class="format">
          <img src="static/img/9fbd5fedbb61.svg" alt="A tutor reading one-on-one with a young elementary student">
          <div class="cap"><h3>In person, for younger learners</h3><p>Face-to-face sessions for early readers and students who focus better with someone beside them.</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing">
    <div class="wrap">
      <div class="sec-head">
        <p class="kicker">Sample pricing</p>
        <h2>Clear prices, before you ever talk to us.</h2>
        <p>Parents compare tutoring options at midnight. Showing sample packages up front earns the first call.</p>
      </div>
      <div class="toggle-row">
        <div class="toggle" role="group" aria-label="Billing period">
          <button id="tMonthly" aria-pressed="true">Monthly plan</button>
          <button id="tPack" aria-pressed="false">8-session pack</button>
        </div>
        <span class="toggle-note" id="toggleNote">Billed monthly · pause or cancel anytime</span>
      </div>
      <div class="plans">
        <div class="plan">
          <h3>Homework Help</h3>
          <p class="for">One session a week to stay on top of classwork.</p>
          <div class="price" data-monthly="$189" data-pack="$359">$189<small data-suffix> /month</small></div>
          <p class="per" data-per>≈ $47 per session</p>
          <ul><li>4 one-hour sessions a month</li><li>Same tutor every week</li><li>Update after each session</li><li>Online or in person</li></ul>
          <a class="btn btn-ghost" href="#book">Start with a free session</a>
        </div>
        <div class="plan featured">
          <span class="pop">Most popular</span>
          <h3>Grade Builder</h3>
          <p class="for">Two sessions a week to catch up and pull grades up.</p>
          <div class="price" data-monthly="$349" data-pack="$639">$349<small data-suffix> /month</small></div>
          <p class="per" data-per>≈ $44 per session</p>
          <ul><li>8 one-hour sessions a month</li><li>Written learning plan</li><li>Test &amp; quiz prep built in</li><li>Monthly progress check-in with parents</li></ul>
          <a class="btn btn-coral" href="#book">Start with a free session</a>
        </div>
        <div class="plan">
          <h3>Test Prep Sprint</h3>
          <p class="for">Focused SAT / ACT or finals prep with a deadline.</p>
          <div class="price" data-monthly="$429" data-pack="$799">$429<small data-suffix> /month</small></div>
          <p class="per" data-per>≈ $54 per session</p>
          <ul><li>8 sessions + practice tests</li><li>Score-target study plan</li><li>Timed practice &amp; review</li><li>Parent progress report</li></ul>
          <a class="btn btn-ghost" href="#book">Start with a free session</a>
        </div>
      </div>
      <p class="sample-note">* Sample packages and prices for this concept site — a real business would set its own. First session free is a sample offer.</p>
    </div>
  </section>

  <!-- BOOKING BUILDER -->
  <section id="book" style="padding-top:8px">
    <div class="wrap book-grid">
      <div>
        <div class="sec-head" style="margin-bottom:24px">
          <p class="kicker">Free first session</p>
          <h2>Tell us about your student.</h2>
          <p>Fill this in and the site builds a tidy request you could send. On a real site, this form would land straight in the tutor's inbox.</p>
        </div>
        <form class="book" id="bookForm">
          <div class="two">
            <div class="field"><label for="parentName">Your first name</label><input id="parentName" type="text" placeholder="e.g. Priya" autocomplete="given-name"></div>
            <div class="field"><label for="grade">Student's grade</label>
              <select id="grade"><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option selected>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select>
            </div>
          </div>
          <div class="two">
            <div class="field"><label for="subject">Subject</label>
              <select id="subject"><option selected>Math</option><option>Reading &amp; writing</option><option>Science</option><option>SAT / ACT prep</option><option>Homework &amp; study skills</option><option>Not sure yet</option></select>
            </div>
            <div class="field"><label for="format">Format</label>
              <select id="format"><option selected>Online</option><option>In person</option><option>Either works</option></select>
            </div>
          </div>
          <div class="field"><label>Days that usually work</label>
            <div class="day-opts" id="days">
              <button type="button" class="day" aria-pressed="false">Mon</button>
              <button type="button" class="day" aria-pressed="false">Tue</button>
              <button type="button" class="day" aria-pressed="true">Wed</button>
              <button type="button" class="day" aria-pressed="false">Thu</button>
              <button type="button" class="day" aria-pressed="false">Fri</button>
              <button type="button" class="day" aria-pressed="false">Sat</button>
              <button type="button" class="day" aria-pressed="false">Sun</button>
            </div>
          </div>
          <div class="field"><label for="goalText">What would success look like? <span style="color:var(--muted);font-weight:500">(optional)</span></label>
            <textarea id="goalText" placeholder="e.g. She's fine with homework but freezes on tests."></textarea>
          </div>
          <button class="btn btn-coral" type="submit">Build my request</button>
        </form>
      </div>
      <div class="summary" aria-live="polite">
        <h3>Your request</h3>
        <p id="summaryHint">Your summary will appear here, ready to copy and send.</p>
        <pre id="summaryText" hidden></pre>
        <div class="row">
          <button class="btn btn-ghost" id="copyBtn" type="button" hidden>Copy request</button>
          <span class="copied" id="copiedMsg" hidden>Copied ✓</span>
        </div>
        <p style="margin-top:16px;font-size:.85rem">Demo only — this sample site doesn't send or store anything you type.</p>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" style="padding-top:8px">
    <div class="wrap">
      <div class="sec-head">
        <p class="kicker">Parent FAQ</p>
        <h2>Questions every parent asks first.</h2>
      </div>
      <div class="faq">
        <details><summary>How does the free first session work?</summary><p>It's a real working session, not a sales call. The tutor meets your student, checks their current level, and teaches something useful. Afterwards you get a short summary and a suggested plan — then you decide.</p></details>
        <details><summary>Will my student have the same tutor every week?</summary><p>Yes. Consistency is the point: the same tutor learns how your student thinks, what their teacher expects, and where they get stuck. If the fit isn't right, you can ask to switch.</p></details>
        <details><summary>Online or in person — which is better?</summary><p>For most middle and high schoolers, online works just as well and is far easier to schedule. Younger students and early readers usually do better in person. The free session is a good way to test it.</p></details>
        <details><summary>How will I know it's working?</summary><p>You'd get a short update after every session — what was covered, what improved, what's next — plus a monthly check-in. A real Ascend site would spell out exactly what parents receive.</p></details>
        <details><summary>Do I have to sign a long-term contract?</summary><p>No. Sample plans here are month-to-month or simple session packs, so families can pause for summer or stop when goals are met.</p></details>
        <details><summary>What if we need to reschedule?</summary><p>Life happens. A real business would put its rescheduling window here — for example, free rescheduling with 24 hours' notice — so parents know the rules before they book.</p></details>
      </div>
    </div>
  </section>

  <!-- PITCH -->
  <section style="padding-top:8px">
    <div class="wrap">
      <div class="pitch">
        <div>
          <p class="kicker" style="color:var(--sun)">For tutoring owners</p>
          <h2>Run a tutoring business? This could be your site.</h2>
          <p>Ascend Tutoring Co. is a concept sample by <b style="color:#fff">Nirav Web Studio</b>. Everything here — name, colors, subjects, and prices — can be rebuilt around your business, your tutors, and your town.</p>
          <a class="btn btn-sun" href="#finder">Try the plan finder again</a>
        </div>
        <ul>
          <li><b>A plan finder that sells for you</b><span>Parents answer four questions and land on a package — no phone tag needed.</span></li>
          <li><b>Prices parents can see</b><span>Clear sample packages build trust before the first conversation.</span></li>
          <li><b>A free-session request builder</b><span>Every inquiry arrives with grade, subject, and schedule already filled in.</span></li>
          <li><b>Your real details, added by you</b><span>No invented phone numbers or reviews — your contact info and story go in when you're ready.</span></li>
        </ul>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <span>Ascend Tutoring Co. — a fictional business in a concept sample by Nirav Web Studio.</span>
    <span>Sample subjects &amp; pricing · Nothing on this page is sent or stored</span>
  </div>
</footer>

<script>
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
    summaryText.textContent = lines.join("\\n");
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
<\/script>
</body>
</html>
`,
"ironpulse-fitness":`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark"><link rel="icon" href="data:,">
<title>IronPulse Fitness — Gym Concept Sample</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,700;0,900;1,900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#0a0b09;color:#f4f6ef;font-family:Inter,system-ui,sans-serif;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
button,input,select{min-height:44px;font:inherit} a{color:inherit}
.wrap{max-width:1160px;margin:auto;padding:0 20px}
.concept{background:#c9f31d;color:#111;font-weight:700;text-align:center;padding:10px 16px;font-size:14px}
header{position:sticky;top:0;z-index:20;background:rgba(10,11,9,.92);backdrop-filter:blur(10px);border-bottom:1px solid #262a20}
.nav{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 20px}
.logo{font-family:Archivo;font-weight:900;font-style:italic;font-size:24px;letter-spacing:-.5px}.logo span{color:#c9f31d}
.links{display:flex;gap:22px;font-size:14px;font-weight:600}.links a{text-decoration:none;padding:10px 0}
.links a.cta{padding:11px 18px}.cta{background:#c9f31d;color:#111!important;padding:11px 18px;border-radius:4px;font-weight:800;text-decoration:none;display:inline-block}
.hero{position:relative;overflow:hidden}
.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%;opacity:.55}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,11,9,.96) 20%,rgba(10,11,9,.35)),linear-gradient(0deg,#0a0b09,transparent 40%)}
.hero-in{position:relative;z-index:2;padding:92px 20px 84px;max-width:800px}
.eyebrow{color:#c9f31d;font-weight:800;letter-spacing:.18em;font-size:12px;text-transform:uppercase}
h1,h2{font-family:Archivo;font-weight:900;font-style:italic;line-height:.95;letter-spacing:-1px;margin:14px 0}
h1{font-size:clamp(52px,9vw,104px)}h1 em{color:#c9f31d}h2{font-size:clamp(36px,5.5vw,58px)}
.lede{font-size:19px;line-height:1.6;color:#d8dccf;max-width:600px}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.ghost{border:1px solid #6b7260;padding:12px 18px;border-radius:4px;font-weight:700;text-decoration:none}
.stats{display:flex;gap:0;margin-top:48px;border-top:1px solid #ffffff33;max-width:640px}.stat{padding:16px 22px 0 0;margin-right:22px}.stat b{font-family:Archivo;font-size:26px;display:block}.stat span{color:#b9beac;font-size:13px}
.marquee{background:#c9f31d;color:#111;font-family:Archivo;font-weight:900;font-style:italic;padding:12px 0;overflow:hidden;white-space:nowrap;font-size:18px}
section{padding:76px 0}.sub{color:#b9beac;line-height:1.6;max-width:640px}
.toggle{display:inline-flex;background:#171a14;border:1px solid #2c3124;border-radius:999px;padding:4px;margin:22px 0}
.toggle button{background:transparent;border:0;color:#cfd4c2;padding:9px 20px;border-radius:999px;font-weight:700;cursor:pointer}
.toggle button.on{background:#c9f31d;color:#111}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.plan{background:#141712;border:1px solid #2a2f22;border-radius:14px;padding:28px}
.plan.hot{border-color:#c9f31d;background:#1a1f12}.tag{display:inline-block;background:#c9f31d;color:#111;font-size:11px;font-weight:900;letter-spacing:.1em;padding:5px 9px;border-radius:3px}
.price{font-family:Archivo;font-size:52px;font-weight:900;margin:14px 0 2px}.price small{font-size:15px;color:#aeb59e;font-family:Inter}
.plan ul{list-style:none;padding:0;line-height:2;color:#d5d9c9}.plan li:before{content:"✓ ";color:#c9f31d;font-weight:900}
.plan button{width:100%;border:0;border-radius:5px;background:#262b1e;color:#fff;font-weight:800;cursor:pointer;padding:13px}
.plan.hot button{background:#c9f31d;color:#111}
.filters{display:flex;gap:9px;flex-wrap:wrap;margin:24px 0}
.filters button{background:#171a14;color:#dfe3d2;border:1px solid #303626;border-radius:999px;padding:10px 18px;font-weight:700;cursor:pointer}
.filters button.on{background:#c9f31d;color:#111;border-color:#c9f31d}
.sched{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cls{display:flex;gap:16px;align-items:center;background:#141712;border:1px solid #282e20;border-radius:12px;padding:18px}
.time{font-family:Archivo;font-weight:900;font-size:19px;color:#c9f31d;min-width:86px}
.cls h3{margin:0 0 4px;font-size:17px}.cls p{margin:0;color:#aeb59e;font-size:14px}
.int{margin-left:auto;font-size:11px;font-weight:800;letter-spacing:.08em;border:1px solid #454d36;padding:5px 8px;border-radius:3px;white-space:nowrap}
.split{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center}
.split img{width:100%;height:460px;object-fit:cover;border-radius:16px}
.trainers{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
.trainer{background:#141712;border:1px solid #282e20;border-radius:14px;padding:24px}
.avatar{width:58px;height:58px;border-radius:50%;background:#c9f31d;color:#111;display:grid;place-items:center;font-family:Archivo;font-weight:900;font-size:20px}
.trainer h3{margin:16px 0 4px}.trainer p{color:#aeb59e;line-height:1.55;font-size:14px}
.fac{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:28px}
.fac div{background:#141712;border:1px solid #282e20;border-radius:12px;padding:22px}.fac b{display:block;font-family:Archivo;font-size:18px;margin-bottom:7px}.fac span{color:#aeb59e;font-size:14px;line-height:1.5}
.trial{background:#c9f31d;color:#111;border-radius:20px;padding:40px;display:grid;grid-template-columns:1fr 1fr;gap:36px}
.trial .sub{color:#2c3318}form{display:grid;gap:12px}
label{font-weight:700;font-size:14px;display:grid;gap:6px}
input,select{width:100%;padding:12px 14px;border:2px solid #1113;border-radius:7px;background:#fff;color:#111}
form button{background:#111;color:#c9f31d;border:0;border-radius:7px;padding:15px;font-weight:900;cursor:pointer}
#result{display:none;background:#111;color:#f4f6ef;border-radius:12px;padding:20px;line-height:1.6}
#result b{color:#c9f31d}
.pitch{text-align:center;padding:84px 0}.pitch p{color:#b9beac;max-width:640px;margin:16px auto 26px;line-height:1.65}
footer{border-top:1px solid #262a20;padding:28px 0;color:#8f9681;font-size:14px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
@media(max-width:820px){.links a:not(.cta){display:none}.plans,.trainers,.sched,.split,.trial{grid-template-columns:1fr}.fac{grid-template-columns:1fr 1fr}.hero-in{padding:60px 20px}.split img{height:320px}.trial{padding:26px}}
@media(max-width:480px){.fac{grid-template-columns:1fr}.stats{flex-wrap:wrap}}
</style></head><body>
<div class="concept">Concept sample by Nirav Web Studio — IronPulse Fitness is fictional. Prices &amp; trainers are examples a real gym would replace with its own.</div>
<header><div class="wrap nav"><div class="logo">IRON<span>PULSE</span></div>
<nav class="links"><a href="#plans">Membership</a><a href="#classes">Classes</a><a href="#trainers">Trainers</a><a href="#facilities">Facilities</a><a class="cta" href="#trial">Free trial</a></nav></div></header>

<div class="hero"><img class="bg" src="static/img/bbd85be26272.svg" alt="Athlete deadlifting a loaded barbell in a dark modern gym">
<div class="wrap hero-in"><div class="eyebrow">Strength · Conditioning · Community</div>
<h1>SHOW UP.<br><em>GET STRONGER.</em></h1>
<p class="lede">Coached lifting, high-energy classes, and a floor full of equipment — with memberships that fit how often you actually train. First workout is on us.</p>
<div class="btns"><a class="cta" href="#trial">Claim a free trial workout</a><a class="ghost" href="#classes">See class schedule</a></div>
<div class="stats"><div class="stat"><b>5 AM–11 PM</b><span>Sample opening hours</span></div><div class="stat"><b>30+</b><span>Classes a week (sample)</span></div><div class="stat"><b>No lock-in</b><span>On monthly plans</span></div></div>
</div></div>
<div class="marquee">LIFT ✦ SWEAT ✦ REPEAT ✦ LIFT ✦ SWEAT ✦ REPEAT ✦ LIFT ✦ SWEAT ✦ REPEAT ✦ LIFT ✦ SWEAT ✦ REPEAT ✦</div>

<section id="plans"><div class="wrap"><div class="eyebrow">Membership</div><h2>PICK YOUR PACE</h2>
<p class="sub">Sample pricing to show how clearly a gym can present its plans online — no “call for prices,” no surprises at the desk.</p>
<div class="toggle" role="group" aria-label="Billing period"><button class="on" data-bill="monthly">Monthly</button><button data-bill="annual">Annual — save ~17%</button></div>
<div class="plans">
<article class="plan"><h3>Starter</h3><div class="price" data-m="$29" data-a="$24">$29<small>/month</small></div><p class="sub">For solo training on your own schedule.</p><ul><li>Full gym floor access</li><li>Locker room &amp; showers</li><li>1 guest pass a month</li></ul><button data-plan="Starter">Start with Starter</button></article>
<article class="plan hot"><span class="tag">MOST POPULAR</span><h3>All-In</h3><div class="price" data-m="$59" data-a="$49">$59<small>/month</small></div><p class="sub">Classes, coaching check-ins, the works.</p><ul><li>Everything in Starter</li><li>Unlimited group classes</li><li>Monthly progress check-in</li><li>Recovery zone access</li></ul><button data-plan="All-In">Start with All-In</button></article>
<article class="plan"><h3>Coached</h3><div class="price" data-m="$149" data-a="$129">$149<small>/month</small></div><p class="sub">Personal training built around your goals.</p><ul><li>Everything in All-In</li><li>4 personal sessions / month</li><li>Custom training program</li><li>Nutrition guidance</li></ul><button data-plan="Coached">Start with Coached</button></article>
</div><p class="sub" id="planNote" style="margin-top:16px">Sample prices only — a real gym sets its own.</p></div></section>

<section id="classes" style="background:#0e100c"><div class="wrap"><div class="eyebrow">Class schedule</div><h2>TODAY AT IRONPULSE</h2>
<p class="sub">Filter by training style. On a live site this schedule updates weekly and members book their spot in two taps.</p>
<div class="filters" id="filters">
<button class="on" data-f="all">All classes</button><button data-f="strength">Strength</button><button data-f="cardio">Cardio</button><button data-f="mobility">Mobility</button><button data-f="hiit">HIIT</button></div>
<div class="sched" id="sched"></div>
<div class="split" style="margin-top:44px"><img src="static/img/9c97be8a0554.svg" alt="Group cycling class riding stationary bikes in a studio">
<div><h2 style="font-size:38px">FIRST CLASS NERVOUS?</h2><p class="sub">Every class lists its intensity and coach up front, and beginners get a quick setup tour before the music starts. That one reassuring paragraph is often the difference between a visitor and a member.</p><a class="cta" href="#trial" style="margin-top:14px">Try a class free</a></div></div>
</div></section>

<section id="trainers"><div class="wrap"><div class="eyebrow">Coaches</div><h2>MEET THE TRAINERS</h2>
<p class="sub">Sample trainer profiles — a real gym would feature its actual coaches, specialties, and certifications here.</p>
<div class="trainers">
<article class="trainer"><div class="avatar">MK</div><h3>Maya K. <small style="color:#8f9681">(sample)</small></h3><p><b style="color:#c9f31d">Strength &amp; powerlifting</b><br>Technique-first coaching for squat, bench, and deadlift — from first barbell to competition prep.</p></article>
<article class="trainer"><div class="avatar">DR</div><h3>Devon R. <small style="color:#8f9681">(sample)</small></h3><p><b style="color:#c9f31d">Conditioning &amp; HIIT</b><br>High-energy circuits scaled to your level, with heart-rate zones on screen so you pace it right.</p></article>
<article class="trainer"><div class="avatar">SL</div><h3>Sofia L. <small style="color:#8f9681">(sample)</small></h3><p><b style="color:#c9f31d">Mobility &amp; recovery</b><br>Yoga-flow and mobility work that keeps lifters lifting — hips, shoulders, and everything in between.</p></article>
</div>
<div class="split" style="margin-top:44px"><div><h2 style="font-size:38px">COACHING, NOT JUST EQUIPMENT</h2><p class="sub">Anyone can buy machines. What members renew for is a coach who knows their name and their next goal — so the website sells the coaching first and the equipment second.</p></div>
<img src="static/img/efcc014703b0.svg" alt="Trainer coaching a member through a dumbbell press"></div>
</div></section>

<section id="facilities" style="background:#0e100c"><div class="wrap"><div class="eyebrow">The space</div><h2>EVERYTHING UNDER ONE ROOF</h2>
<div class="fac">
<div><b>Free-weights floor</b><span>Racks, platforms, dumbbells to heavy — space to lift without waiting.</span></div>
<div><b>Cardio deck</b><span>Treadmills, rowers, bikes, and stair climbers facing the windows.</span></div>
<div><b>Class studio</b><span>Cycling, HIIT, and mobility classes with online spot booking.</span></div>
<div><b>Recovery zone</b><span>Stretching area, foam rollers, and massage guns after hard days.</span></div>
</div></div></section>

<section id="trial"><div class="wrap"><div class="trial">
<div><div class="eyebrow" style="color:#111">Free trial</div><h2>YOUR FIRST WORKOUT IS FREE</h2>
<p class="sub">Pick a goal and a day — this demo builds your trial pass summary on the spot. On a real gym's site, this form would send the request straight to the front desk. <b>Here, nothing is sent or saved.</b></p>
<div id="result" aria-live="polite"></div></div>
<form id="trialForm">
<label>Your name<input name="name" required placeholder="e.g. Jordan" autocomplete="name"></label>
<label>Main goal<select name="goal"><option>Build strength</option><option>Lose weight</option><option>Train for a sport</option><option>General fitness &amp; energy</option><option>Just exploring</option></select></label>
<label>Preferred plan<select name="plan" id="planSelect"><option>Starter</option><option selected>All-In</option><option>Coached</option><option>Not sure yet</option></select></label>
<label>Best day for your trial<select name="day"><option>Weekday morning</option><option>Weekday evening</option><option>Saturday</option><option>Sunday</option></select></label>
<button type="submit">Build my trial pass →</button>
</form></div></div></section>

<div class="wrap pitch"><div class="eyebrow">For gym owners</div><h2>WANT A SITE THAT FILLS CLASSES?</h2>
<p>This concept was built by <b style="color:#fff">Nirav Web Studio</b> to show what a local gym's website can do: clear membership pricing, a filterable class schedule, trainer profiles, and a free-trial form that turns curious visitors into booked first workouts. Your gym's name, colors, prices, and coaches would replace every sample detail here.</p>
<a class="cta" href="#trial">See the trial flow again</a></div>

<footer><div class="wrap" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;width:100%">
<span>IRONPULSE FITNESS — fictional concept sample</span><span>Designed by Nirav Web Studio · No real contact details — add yours when you launch</span></div></footer>

<script>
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
<\/script></body></html>
`,
"lumiere-hair":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Lumière Hair Atelier — Salon Concept Sample by Nirav Web Studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#fdf9f7; --surface:#ffffff; --ink:#33222e; --muted:#7d6874;
  --plum:#5b2a4a; --plum-deep:#3d1a32; --rose:#c48a9a; --rose-soft:#f6e3e8;
  --gold:#b98a5e; --line:#ecdde3; --chip:#f9eff2;
  --shadow:0 18px 45px rgba(91,42,74,.13);
}
@media (prefers-color-scheme:dark){
  :root{--bg:#1d1219;--surface:#2a1a24;--ink:#f6e9ef;--muted:#c4a7b4;--plum:#e3a9c2;--plum-deep:#f3d3e0;--rose:#d69cae;--rose-soft:#3a2432;--gold:#d9ab7c;--line:#46303d;--chip:#35222d;--shadow:0 18px 45px rgba(0,0,0,.45)}
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Jost,system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
img{max-width:100%;display:block}
button,input,select{font:inherit;min-height:44px}
h1,h2,h3,.serif{font-family:"Cormorant Garamond",Georgia,serif;line-height:1.08;margin:0}
.wrap{max-width:1140px;margin:0 auto;padding:0 20px}
.concept{background:var(--plum-deep);color:#fbeef4;text-align:center;padding:10px 16px;font-size:.92rem}
@media(prefers-color-scheme:dark){.concept{background:#120a10;color:#f3d3e0}}
.concept strong{color:#f0c9a8}
nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:12px;padding-bottom:12px}
.logo{font-family:"Cormorant Garamond",serif;font-size:1.7rem;font-weight:700;color:var(--plum);text-decoration:none;white-space:nowrap}
.logo span{color:var(--gold);font-style:italic}
.nav-links{display:flex;gap:4px;align-items:center}
.nav-links a{color:var(--ink);text-decoration:none;padding:10px 12px;border-radius:999px;font-weight:500}
.nav-links a:hover{background:var(--chip)}
.nav-links a.btn{color:#fff}
.nav-links a.btn:hover{background:var(--plum-deep)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--plum);color:#fff;border:0;border-radius:999px;padding:12px 24px;font-weight:600;cursor:pointer;text-decoration:none;transition:transform .15s,opacity .15s}
@media(prefers-color-scheme:dark){.btn{background:#a84e7c}}
.btn:hover{transform:translateY(-1px)}
.btn.ghost{background:transparent;color:var(--plum);border:1.5px solid var(--rose)}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:44px;align-items:center;padding-top:56px;padding-bottom:64px}
.eyebrow{letter-spacing:.22em;text-transform:uppercase;font-size:.78rem;font-weight:600;color:var(--gold);margin:0 0 14px}
.hero h1{font-size:clamp(2.9rem,6vw,4.6rem);font-weight:600}
.hero h1 em{color:var(--plum)}
.hero p.lede{font-size:1.16rem;color:var(--muted);max-width:34rem;margin:20px 0 28px}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap}
.hero-points{display:flex;gap:22px;flex-wrap:wrap;margin-top:34px;color:var(--muted);font-size:.95rem}
.hero-points b{color:var(--ink);display:block;font-family:"Cormorant Garamond",serif;font-size:1.35rem}
.arch{border-radius:999px 999px 24px 24px;overflow:hidden;box-shadow:var(--shadow);aspect-ratio:4/5}
.arch img{width:100%;height:100%;object-fit:cover}
.hero-media{position:relative}
.hero-card{position:absolute;left:-18px;bottom:26px;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:14px 18px;max-width:250px}
.hero-card b{font-family:"Cormorant Garamond",serif;font-size:1.2rem;color:var(--plum)}
.hero-card p{margin:2px 0 0;color:var(--muted);font-size:.9rem}
section{padding:64px 0}
.sec-head{max-width:640px;margin-bottom:34px}
.sec-head h2{font-size:clamp(2.1rem,4vw,3rem);font-weight:600}
.sec-head p{color:var(--muted);margin:12px 0 0;font-size:1.05rem}
.alt{background:var(--chip)}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
.tab{background:var(--surface);color:var(--ink);border:1.5px solid var(--line);border-radius:999px;padding:10px 22px;cursor:pointer;font-weight:600}
.tab[aria-selected="true"]{background:var(--plum);color:#fff;border-color:var(--plum)}
@media(prefers-color-scheme:dark){.tab[aria-selected="true"]{background:#a84e7c}}
.menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 44px}
.service{display:flex;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px 20px;text-align:left;cursor:pointer;width:100%;color:var(--ink);align-items:flex-start}
.service:hover{border-color:var(--rose)}
.service h3{font-size:1.35rem;font-weight:600}
.service p{margin:4px 0 0;color:var(--muted);font-size:.94rem}
.service .meta{text-align:right;white-space:nowrap}
.price{font-family:"Cormorant Garamond",serif;font-size:1.45rem;font-weight:700;color:var(--plum)}
.dur{color:var(--muted);font-size:.86rem}
.book-link{color:var(--gold);font-weight:600;font-size:.9rem}
.note{color:var(--muted);font-size:.92rem;margin-top:18px}
.stylists{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.stylist{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px 20px;text-align:center}
.mono{width:76px;height:76px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;font-family:"Cormorant Garamond",serif;font-size:1.7rem;font-weight:700;color:#fff;background:linear-gradient(135deg,var(--rose),var(--plum))}
.stylist h3{font-size:1.45rem}
.stylist .role{color:var(--gold);font-weight:600;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;margin:4px 0 8px}
.stylist p{color:var(--muted);margin:0;font-size:.95rem}
.stylist button{margin-top:16px}
.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.g-item{border:0;padding:0;border-radius:18px;overflow:hidden;cursor:pointer;position:relative;background:none;min-height:0}
.g-item img{width:100%;height:320px;object-fit:cover;transition:transform .35s}
.g-item:hover img{transform:scale(1.04)}
.g-item figcaption{position:absolute;left:0;right:0;bottom:0;padding:34px 16px 14px;color:#fff;text-align:left;background:linear-gradient(transparent,rgba(40,14,32,.78));font-family:"Cormorant Garamond",serif;font-size:1.25rem}
.booking{display:grid;grid-template-columns:1.35fr .85fr;gap:28px;align-items:start}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:28px;box-shadow:var(--shadow)}
.step-label{display:flex;align-items:center;gap:10px;font-weight:600;margin:26px 0 12px}
.step-label:first-child{margin-top:0}
.step-num{width:28px;height:28px;border-radius:50%;background:var(--rose-soft);color:var(--plum);display:grid;place-items:center;font-size:.9rem;flex:none}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{background:var(--bg);border:1.5px solid var(--line);color:var(--ink);border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:500}
.chip[aria-pressed="true"]{background:var(--plum);border-color:var(--plum);color:#fff}
@media(prefers-color-scheme:dark){.chip[aria-pressed="true"]{background:#a84e7c}}
.chip small{opacity:.75}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}
.day{background:var(--bg);border:1.5px solid var(--line);color:var(--ink);border-radius:14px;padding:10px 2px;cursor:pointer;text-align:center}
.day b{display:block;font-size:1.05rem}
.day span{font-size:.78rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
.day[aria-pressed="true"]{background:var(--plum);color:#fff;border-color:var(--plum)}
.day[aria-pressed="true"] span{color:#f3d3e0}
.summary{position:sticky;top:86px}
.summary h3{font-size:1.7rem;margin-bottom:14px}
.sum-row{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px dashed var(--line)}
.sum-row span{color:var(--muted)}
.sum-row b{text-align:right}
.sum-total{display:flex;justify-content:space-between;padding:14px 0 4px;font-size:1.1rem}
.sum-total b{font-family:"Cormorant Garamond",serif;font-size:1.6rem;color:var(--plum)}
.summary .btn{width:100%;margin-top:16px}
.fine{color:var(--muted);font-size:.88rem;margin-top:12px}
.confirm{display:none;text-align:center;padding:12px 0}
.confirm.show{display:block}
.confirm .tick{width:64px;height:64px;border-radius:50%;background:var(--rose-soft);color:var(--plum);display:grid;place-items:center;font-size:1.8rem;margin:0 auto 14px}
.confirm h3{font-size:1.9rem}
.confirm p{color:var(--muted)}
.hours{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center}
.hours img{border-radius:22px;height:100%;max-height:420px;width:100%;object-fit:cover;box-shadow:var(--shadow)}
.h-row{display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--line);max-width:420px}
.h-row span{color:var(--muted)}
.pitch{background:var(--plum-deep);color:#fbeef4;border-radius:28px;padding:52px 44px;text-align:center}
@media(prefers-color-scheme:dark){.pitch{background:#120a10}}
.pitch h2{font-size:clamp(2rem,4vw,3rem)}
.pitch p{color:#e8c9d8;max-width:38rem;margin:16px auto 26px;font-size:1.08rem}
.pitch .btn{background:#f0c9a8;color:#3d1a32}
.pitch-points{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:30px}
.pitch-points span{border:1px solid rgba(251,238,244,.35);border-radius:999px;padding:8px 16px;font-size:.94rem}
footer{padding:34px 0 44px;color:var(--muted);text-align:center;font-size:.94rem}
.lightbox{position:fixed;inset:0;background:rgba(24,8,20,.9);display:none;place-items:center;z-index:50;padding:20px}
.lightbox.show{display:grid}
.lightbox img{max-height:84vh;border-radius:16px}
.lightbox button{position:absolute;top:18px;right:18px;background:#fff;border:0;border-radius:50%;width:46px;height:46px;font-size:1.2rem;cursor:pointer}
@media(max-width:860px){
  .hero,.booking,.hours{grid-template-columns:1fr}
  .menu-grid{grid-template-columns:1fr}
  .stylists{grid-template-columns:1fr 1fr}
  .gallery{grid-template-columns:1fr 1fr}
  .nav-links a:not(.btn){display:none}
  .hero{padding-top:36px}
  .hero-card{left:12px}
  .summary{position:static}
  .pitch{padding:40px 22px}
  section{padding:48px 0}
}
@media(max-width:520px){
  .stylists,.gallery{grid-template-columns:1fr}
  .g-item img{height:280px}
  .days{grid-template-columns:repeat(4,1fr)}
  .logo{font-size:1.45rem}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto}}
</style>
</head>
<body>
<div class="concept">✂️ <strong>Concept sample</strong> by Nirav Web Studio — Lumière is a fictional salon, built to show what your salon's website could look like.</div>
<nav><div class="wrap nav-in">
  <a class="logo" href="#top">Lumière <span>Hair Atelier</span></a>
  <div class="nav-links">
    <a href="#services">Services</a><a href="#stylists">Stylists</a><a href="#gallery">Gallery</a><a href="#visit">Visit</a>
    <a class="btn" href="#book">Book a chair</a>
  </div>
</div></nav>

<header class="wrap hero" id="top">
  <div>
    <p class="eyebrow">Cuts · Colour · Styling</p>
    <h1>Walk in as you are. <em>Leave luminous.</em></h1>
    <p class="lede">A calm, light-filled atelier for precision cuts, dimensional colour, and blowouts that last past the weekend. Pick your service, pick your stylist, and book in under a minute.</p>
    <div class="hero-cta">
      <a class="btn" href="#book">Book an appointment</a>
      <a class="btn ghost" href="#services">See services &amp; prices</a>
    </div>
    <div class="hero-points">
      <div><b>Same-week</b>appointments</div>
      <div><b>Free</b>colour consultation</div>
      <div><b>Quiet chairs</b>on request</div>
    </div>
  </div>
  <div class="hero-media">
    <div class="arch"><img src="static/img/05bd50be556c.svg" alt="A serene salon styling station with a cream chair, arched mirror and warm sconce light"></div>
    <div class="hero-card"><b>New here?</b><p>Start with a free 15-minute consultation — bring your inspiration photos.</p></div>
  </div>
</header>

<section class="alt" id="services"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">The menu</p><h2>Services &amp; sample prices</h2>
  <p>Tap any service to start booking it. Prices are sample starting points — a real salon would list its own.</p></div>
  <div class="tabs" role="tablist" aria-label="Service categories">
    <button class="tab" role="tab" aria-selected="true" data-cat="cuts">Cuts</button>
    <button class="tab" role="tab" aria-selected="false" data-cat="color">Colour</button>
    <button class="tab" role="tab" aria-selected="false" data-cat="styling">Styling &amp; care</button>
  </div>
  <div class="menu-grid" id="menuGrid"></div>
  <p class="note">Every colour service includes a consultation and gloss. Long or extra-thick hair may add time — your stylist will confirm before starting.</p>
</div></section>

<section id="stylists"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Meet the team</p><h2>Stylists you'd ask for by name</h2>
  <p>Sample team profiles — on a real site, these would be your actual stylists with their specialties and chairs.</p></div>
  <div class="stylists" id="stylistGrid"></div>
</div></section>

<section class="alt" id="gallery"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Recent work</p><h2>The gallery clients scroll before booking</h2>
  <p>Tap a photo to view it larger. Filter by the look you're dreaming about.</p></div>
  <div class="tabs" id="galleryTabs">
    <button class="tab" aria-selected="true" data-g="all">All looks</button>
    <button class="tab" aria-selected="false" data-g="color">Colour</button>
    <button class="tab" aria-selected="false" data-g="styling">Styling</button>
    <button class="tab" aria-selected="false" data-g="salon">The space</button>
  </div>
  <div class="gallery" id="galleryGrid"></div>
</div></section>

<section id="book"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Book online</p><h2>Reserve your chair</h2>
  <p>Try the full flow — choose a service, stylist, day and time. This sample sends nothing; a real salon's version would confirm by text and sync with the front desk.</p></div>
  <div class="booking">
    <div class="panel" id="bookPanel">
      <div class="step-label"><span class="step-num">1</span> Choose a service</div>
      <div class="chips" id="serviceChips"></div>
      <div class="step-label"><span class="step-num">2</span> Choose your stylist</div>
      <div class="chips" id="stylistChips"></div>
      <div class="step-label"><span class="step-num">3</span> Pick a day</div>
      <div class="days" id="dayGrid"></div>
      <div class="step-label"><span class="step-num">4</span> Pick a time</div>
      <div class="chips" id="timeChips"></div>
    </div>
    <aside class="panel summary">
      <div id="summaryBody">
        <h3>Your appointment</h3>
        <div class="sum-row"><span>Service</span><b id="sumService">—</b></div>
        <div class="sum-row"><span>Stylist</span><b id="sumStylist">—</b></div>
        <div class="sum-row"><span>When</span><b id="sumWhen">—</b></div>
        <div class="sum-row"><span>Time in chair</span><b id="sumDur">—</b></div>
        <div class="sum-total"><span>From</span><b id="sumPrice">$0</b></div>
        <button class="btn" id="confirmBtn" disabled>Confirm sample booking</button>
        <p class="fine">Demo only — nothing is sent or saved. On your salon's site, this button would book the chair and text the client a reminder.</p>
      </div>
      <div class="confirm" id="confirmBox">
        <div class="tick">✓</div>
        <h3>You're on the books</h3>
        <p id="confirmText"></p>
        <button class="btn ghost" id="againBtn">Book another</button>
      </div>
    </aside>
  </div>
</div></section>

<section class="alt" id="visit"><div class="wrap hours">
  <img src="static/img/4954f2d9b727.svg" alt="Sunlight falling across a cream salon chair beside a gold-framed mirror">
  <div>
    <p class="eyebrow">Visit</p>
    <h2 class="serif" style="font-size:2.4rem;font-weight:600">Sample opening hours</h2>
    <div style="margin-top:18px">
      <div class="h-row"><span>Tuesday – Friday</span><b>9:00 AM – 7:00 PM</b></div>
      <div class="h-row"><span>Saturday</span><b>8:00 AM – 5:00 PM</b></div>
      <div class="h-row"><span>Sunday – Monday</span><b>Closed</b></div>
    </div>
    <p class="note">A real salon's site would put its address, parking notes, and a tap-to-call button right here — no invented contact details on this sample.</p>
  </div>
</div></section>

<section><div class="wrap"><div class="pitch">
  <p class="eyebrow" style="color:#f0c9a8">For salon owners</p>
  <h2>Your chairs deserve a site like this</h2>
  <p>I'm Nirav, of Nirav Web Studio. I build websites for local businesses — with online booking, your real services and prices, your stylists, and a gallery that sells the appointment before the client ever calls.</p>
  <div class="pitch-points"><span>Online booking</span><span>Services &amp; prices</span><span>Stylist profiles</span><span>Photo gallery</span><span>Works on every phone</span></div>
  <a class="btn" href="#book">Try the booking flow again ↑</a>
  <p class="fine" style="color:#e8c9d8;margin-top:18px">Lumière Hair Atelier is a fictional concept sample — not a real client. Your salon's version would carry your name, your team, and your chairs.</p>
</div></div></section>

<footer><div class="wrap">Lumière Hair Atelier — concept sample by <b>Nirav Web Studio</b>. Fictional salon, sample prices, demo booking.</div></footer>

<div class="lightbox" id="lightbox" role="dialog" aria-label="Photo viewer">
  <button id="lightboxClose" aria-label="Close photo">✕</button>
  <img id="lightboxImg" src="static/img/d8f76774ca01.svg" alt="">
</div>

<script>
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
 {src:'static/img/d8f76774ca01.svg',cat:'color',label:'Lived-in balayage',alt:'Long wavy hair with blonde balayage highlights seen from behind in a salon'},
 {src:'static/img/933f20d5ca16.svg',cat:'styling',label:'Long layers, soft wave',alt:'Woman with long layered brunette hair and caramel highlights'},
 {src:'static/img/a39c1273372e.svg',cat:'styling',label:'The signature blowout',alt:'Stylist round-brush blow-drying a smiling client in the salon'},
 {src:'static/img/9ee5dad0b9e2.svg',cat:'color',label:'Golden-hour blonde',alt:'Side profile of long blonde balayage waves'},
 {src:'static/img/05bd50be556c.svg',cat:'salon',label:'The styling stations',alt:'Cream salon chair before a tall arched mirror with warm light'},
 {src:'static/img/4954f2d9b727.svg',cat:'salon',label:'Morning light, quiet chairs',alt:'Sunlit salon chair beside a gold-framed mirror'}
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
<\/script>
</body>
</html>
`,
"willow-and-main":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>Willow &amp; Main — Shop Sample Site by Nirav Web Studio</title>
<meta name="description" content="A concept sample website for a local gift and home-goods shop, built by Nirav Web Studio.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Public+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#fbf7ef; --surface:#fffdf8; --surface2:#f1e8d8; --ink:#22302a; --muted:#5d6a62;
  --forest:#1e3a2f; --forest2:#2c5242; --clay:#bc5a34; --clay-dark:#9c4725; --gold:#d9a441;
  --line:#e2d7c4; --chip:#eee4d0; --navy:#0b1f3a; --electric:#1f7aff; --shadow:0 18px 45px rgba(30,58,47,.14);
  --radius:20px;
}
@media (prefers-color-scheme:dark){
  :root{
    --bg:#121a16; --surface:#1a2620; --surface2:#223129; --ink:#eef3ec; --muted:#a9b8ad;
    --forest:#dcebe0; --forest2:#bcd6c4; --clay:#e08a5f; --clay-dark:#eda37c; --gold:#e3b45c;
    --line:#2e4036; --chip:#26372d; --shadow:0 18px 45px rgba(0,0,0,.4);
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Public Sans",system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
img{max-width:100%;display:block}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
a{color:inherit}
.wrap{width:min(1180px,100% - 40px);margin-inline:auto}
h1,h2,h3,.serif{font-family:"DM Serif Display",Georgia,serif;font-weight:400;line-height:1.08;margin:0}
h2{font-size:clamp(2rem,4.5vw,3.1rem)}
.lede{color:var(--muted);font-size:1.08rem;max-width:62ch}
section{padding:72px 0}
.eyebrow{font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--clay);margin:0 0 12px}

/* concept bar */
.concept{background:var(--navy);color:#dbe9ff;font-size:.86rem}
.concept .wrap{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between;padding:9px 0}
.concept strong{color:#fff}
.concept .dot{color:var(--electric)}

/* nav */
header.nav{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;gap:18px;padding:14px 0}
.brand{display:flex;align-items:center;gap:11px;text-decoration:none;margin-right:auto}
.brand-mark{width:42px;height:42px;border-radius:50% 50% 50% 8px;background:var(--forest);color:#f4ead6;display:grid;place-items:center;font-family:"DM Serif Display",serif;font-size:1.25rem;flex:none}
@media (prefers-color-scheme:dark){.brand-mark{background:#2c5242}}
.brand-name{font-family:"DM Serif Display",serif;font-size:1.45rem;line-height:1;color:var(--forest)}
.brand-sub{font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--clay)}
.nav-links{display:flex;gap:4px}
.nav-links a{text-decoration:none;font-weight:600;padding:10px 12px;border-radius:999px;min-height:40px;display:inline-flex;align-items:center}
.nav-links a:hover{background:var(--chip)}
.basket-btn{border:0;background:var(--clay);color:#fff;font-weight:700;border-radius:999px;padding:11px 18px;min-height:44px;display:inline-flex;gap:9px;align-items:center;white-space:nowrap;flex:none}
.brand-name{white-space:nowrap}
.basket-btn:hover{background:var(--clay-dark)}
.basket-count{background:#fff;color:var(--clay-dark);border-radius:999px;min-width:24px;height:24px;display:grid;place-items:center;font-size:.85rem;padding:0 6px}

/* hero */
.hero{padding:56px 0 64px;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:52px;align-items:center}
.hero h1{font-size:clamp(2.9rem,6.4vw,5rem);color:var(--forest)}
.hero h1 em{color:var(--clay);font-style:italic}
.hero p.lede{margin:22px 0 28px;font-size:1.16rem}
.cta-row{display:flex;flex-wrap:wrap;gap:12px}
.btn{border-radius:999px;padding:14px 24px;min-height:50px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:2px solid transparent}
.btn-primary{background:var(--forest);color:#f7efe0}
@media (prefers-color-scheme:dark){.btn-primary{background:#2c5242;color:#fff}}
.btn-primary:hover{background:var(--forest2)}
.btn-ghost{border-color:var(--forest);color:var(--forest);background:transparent}
.btn-ghost:hover{background:var(--chip)}
.hero-points{display:flex;flex-wrap:wrap;gap:8px;margin-top:30px;padding:0;list-style:none}
.hero-points li{background:var(--chip);border-radius:999px;padding:8px 14px;font-size:.88rem;font-weight:600}
.hero-photo{position:relative}
.hero-photo img{width:100%;height:560px;object-fit:cover;border-radius:230px 230px 24px 24px;box-shadow:var(--shadow)}
.price-tag{position:absolute;left:-18px;bottom:38px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 18px;box-shadow:var(--shadow);max-width:250px;transform:rotate(-2deg)}
.price-tag b{display:block;font-family:"DM Serif Display",serif;font-weight:400;font-size:1.15rem;color:var(--forest)}
.price-tag span{font-size:.88rem;color:var(--muted)}
.open-badge{position:absolute;top:26px;right:-8px;background:var(--gold);color:#3a2a08;font-weight:800;font-size:.82rem;border-radius:999px;padding:9px 15px;transform:rotate(3deg);box-shadow:var(--shadow)}

/* category strip */
.cats{padding:0 0 8px}
.cat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.cat-card{border:1px solid var(--line);background:var(--surface);border-radius:var(--radius);padding:22px;text-align:left;min-height:118px;transition:transform .18s,border-color .18s}
.cat-card:hover{transform:translateY(-3px);border-color:var(--clay)}
.cat-card .ico{font-size:1.5rem;display:block;margin-bottom:8px}
.cat-card b{font-family:"DM Serif Display",serif;font-weight:400;font-size:1.3rem;color:var(--forest);display:block}
.cat-card span{color:var(--muted);font-size:.9rem}

/* shop */
.shop-head{display:flex;flex-wrap:wrap;gap:18px;align-items:end;justify-content:space-between;margin-bottom:24px}
.controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px}
.pill{border:1.5px solid var(--line);background:var(--surface);border-radius:999px;padding:10px 18px;min-height:44px;font-weight:700}
.pill[aria-pressed="true"]{background:var(--forest);color:#f7efe0;border-color:var(--forest)}
@media (prefers-color-scheme:dark){.pill[aria-pressed="true"]{background:#2c5242;color:#fff}}
.controls .spacer{flex:1}
.search,.sort{border:1.5px solid var(--line);background:var(--surface);border-radius:999px;padding:11px 16px;min-height:44px}
.search{min-width:min(230px,100%)}
.result-note{color:var(--muted);font-size:.92rem;margin:8px 0 20px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column}
.card img{width:100%;height:250px;object-fit:cover}
.card-body{padding:20px;display:flex;flex-direction:column;gap:7px;flex:1}
.card-top{display:flex;justify-content:space-between;gap:10px;align-items:center}
.tag{font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--clay)}
.stock{font-size:.78rem;font-weight:700;color:var(--forest2);background:var(--chip);padding:4px 10px;border-radius:999px;white-space:nowrap}
.stock.low{color:var(--clay-dark)}
.card h3{font-size:1.42rem;color:var(--forest)}
.card p{margin:0;color:var(--muted);font-size:.95rem;flex:1}
.card-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px}
.price{font-size:1.3rem;font-weight:800}
.price small{display:block;font-size:.72rem;font-weight:600;color:var(--muted);letter-spacing:.04em}
.add-btn{border:0;background:var(--clay);color:#fff;font-weight:700;border-radius:999px;padding:12px 18px;min-height:46px}
.add-btn:hover{background:var(--clay-dark)}
.add-btn.added{background:var(--forest2)}
.empty{grid-column:1/-1;text-align:center;padding:48px 20px;border:1.5px dashed var(--line);border-radius:var(--radius);color:var(--muted)}
.empty button{margin-top:14px}

/* gift finder */
.finder{background:var(--forest);color:#eef3ec;border-radius:32px;padding:52px;display:grid;grid-template-columns:1fr 1fr;gap:48px}
@media (prefers-color-scheme:dark){.finder{background:#1d2f26;border:1px solid var(--line)}}
.finder h2{color:#f7efe0}
.finder .lede{color:#c4d4c7}
.finder label{display:block;font-weight:700;margin:18px 0 8px;font-size:.92rem}
.finder select{width:100%;border:0;border-radius:14px;padding:14px 16px;min-height:52px;background:#fffdf8;color:#22302a}
.finder-result{background:rgba(255,253,248,.08);border:1px solid rgba(247,239,224,.25);border-radius:24px;padding:26px;align-self:center}
.finder-result img{width:100%;height:210px;object-fit:cover;border-radius:16px;margin-bottom:18px}
.finder-result h3{font-size:1.7rem;color:#f7efe0}
.finder-result p{color:#c4d4c7;margin:8px 0 16px}
.finder-result .row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.finder-result .price{color:#f7efe0}

/* services */
.services{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:36px}
.service{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:28px}
.service .ico{width:52px;height:52px;border-radius:16px;background:var(--chip);display:grid;place-items:center;font-size:1.45rem;margin-bottom:16px}
.service h3{font-size:1.45rem;color:var(--forest);margin-bottom:8px}
.service p{margin:0;color:var(--muted)}

/* visit */
.visit-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.visit-grid>img{width:100%;height:520px;object-fit:cover;border-radius:24px 24px 180px 24px;box-shadow:var(--shadow)}
.hours{width:100%;border-collapse:collapse;margin:22px 0}
.hours td{padding:11px 4px;border-bottom:1px solid var(--line)}
.hours td:last-child{text-align:right;font-weight:700}
.placeholder-box{border:1.5px dashed var(--clay);border-radius:16px;padding:18px 20px;background:var(--surface)}
.placeholder-box b{color:var(--clay-dark)}
.placeholder-box p{margin:4px 0 0;color:var(--muted)}

/* owner pitch */
.pitch{background:var(--navy);color:#dbe9ff;border-radius:32px;padding:56px}
.pitch h2{color:#fff;max-width:18ch}
.pitch .lede{color:#b9cfef}
.pitch-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:36px 0}
.pitch-item{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px}
.pitch-item b{color:#fff;display:block;margin-bottom:6px}
.pitch-item span{color:#b9cfef;font-size:.93rem}
.pitch .btn{background:var(--electric);color:#fff}
.pitch .fine{color:#8fb0dd;font-size:.9rem;margin-top:18px}

footer{border-top:1px solid var(--line);padding:38px 0 52px;color:var(--muted);font-size:.92rem}
footer .wrap{display:flex;flex-wrap:wrap;gap:10px 28px;justify-content:space-between}

/* drawer */
.overlay{position:fixed;inset:0;background:rgba(18,26,22,.55);opacity:0;pointer-events:none;transition:opacity .25s;z-index:60}
.overlay.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;height:100dvh;width:min(430px,100vw);background:var(--surface);z-index:70;transform:translateX(105%);transition:transform .3s;display:flex;flex-direction:column;box-shadow:var(--shadow)}
.drawer.open{transform:none}
.drawer-head{display:flex;align-items:center;justify-content:space-between;padding:20px 22px;border-bottom:1px solid var(--line)}
.drawer-head h2{font-size:1.7rem;color:var(--forest)}
.close-btn{border:1px solid var(--line);background:var(--bg);width:44px;height:44px;border-radius:50%;font-size:1.15rem}
.drawer-body{overflow-y:auto;padding:20px 22px;flex:1;padding-bottom:max(24px,env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
.line-item{display:grid;grid-template-columns:64px 1fr auto;gap:14px;padding:14px 0;border-bottom:1px solid var(--line);align-items:center}
.line-item img{width:64px;height:64px;object-fit:cover;border-radius:12px}
.line-item b{display:block;line-height:1.3}
.line-item .unit{color:var(--muted);font-size:.88rem}
.qty{display:inline-flex;align-items:center;gap:4px;margin-top:8px;border:1px solid var(--line);border-radius:999px;padding:2px}
.qty button{width:36px;height:36px;border:0;background:transparent;font-size:1.1rem;border-radius:50%}
.qty button:hover{background:var(--chip)}
.qty span{min-width:22px;text-align:center;font-weight:700}
.remove{border:0;background:none;color:var(--clay);font-weight:700;padding:8px 4px;min-height:36px;font-size:.88rem}
.totals{padding:18px 0;border-bottom:1px solid var(--line)}
.totals div{display:flex;justify-content:space-between;padding:4px 0}
.totals .grand{font-size:1.2rem;font-weight:800}
.drawer label{display:block;font-weight:700;margin:18px 0 7px;font-size:.92rem}
.drawer input,.drawer select,.drawer textarea{width:100%;border:1.5px solid var(--line);background:var(--bg);border-radius:14px;padding:13px 15px;min-height:50px}
.toggle-btn{width:100%;border:1.5px solid var(--line);background:var(--bg);border-radius:14px;padding:13px 15px;min-height:50px;font-weight:700;text-align:left;display:flex;justify-content:space-between;gap:10px}
.toggle-btn[aria-pressed="true"]{border-color:var(--clay);color:var(--clay-dark)}
.reserve-btn{width:100%;border:0;background:var(--clay);color:#fff;font-weight:800;border-radius:999px;padding:16px;min-height:56px;margin-top:22px;font-size:1.02rem}
.reserve-btn:disabled{opacity:.45;cursor:not-allowed}
.demo-note{font-size:.86rem;color:var(--muted);text-align:center;margin:12px 0 0}
.summary{display:none;background:var(--chip);border-radius:16px;padding:20px;margin-top:20px}
.summary.show{display:block}
.summary h3{color:var(--forest);font-size:1.35rem;margin-bottom:8px}
.summary pre{white-space:pre-wrap;font-family:inherit;margin:0 0 14px;font-size:.94rem}
.copy-btn{border:1.5px solid var(--forest);background:transparent;color:var(--forest);font-weight:700;border-radius:999px;padding:11px 18px;min-height:44px}
.basket-empty{text-align:center;color:var(--muted);padding:44px 10px}
.toast{position:fixed;left:50%;bottom:calc(24px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translate(-50%,80px);opacity:0;visibility:hidden;background:var(--forest);color:#f7efe0;padding:13px 22px;border-radius:999px;font-weight:700;z-index:80;transition:transform .3s;box-shadow:var(--shadow);width:max-content;max-width:calc(100vw - 32px);text-align:center}
@media (prefers-color-scheme:dark){.toast{background:#2c5242;color:#fff}}
.toast.show{transform:translate(-50%,0);opacity:1;visibility:visible}

@media (max-width:900px){
  .hero-grid,.finder,.visit-grid{grid-template-columns:1fr}
  .grid{grid-template-columns:repeat(2,1fr)}
  .cat-grid{grid-template-columns:repeat(2,1fr)}
  .services{grid-template-columns:1fr}
  .pitch-grid{grid-template-columns:repeat(2,1fr)}
  .hero-photo img{height:420px}
  .nav-links{display:none}
  .finder,.pitch{padding:36px 26px}
  section{padding:52px 0}
}
@media (max-width:560px){
  .grid{grid-template-columns:1fr}
  .pitch-grid{grid-template-columns:1fr}
  .price-tag{left:12px}
  .open-badge{right:12px}
  .controls .spacer{display:none}
  .search{flex:1}
  .brand-sub{display:none}
  .brand-name{font-size:1.18rem}
  .brand-mark{width:36px;height:36px}
  .basket-btn{padding:10px 14px}
}
</style>
</head>
<body>

<div class="concept">
  <div class="wrap">
    <span><strong>Concept sample</strong> <span class="dot">•</span> Willow &amp; Main is a fictional shop — products, prices &amp; hours are samples</span>
    <span>Built by <strong>Nirav Web Studio</strong></span>
  </div>
</div>

<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="#top" aria-label="Willow and Main home">
      <span class="brand-mark" aria-hidden="true">W</span>
      <span><span class="brand-name">Willow &amp; Main</span><br><span class="brand-sub">Gift &amp; Home Goods</span></span>
    </a>
    <nav class="nav-links" aria-label="Shop sections">
      <a href="#shop">Shop</a>
      <a href="#gift-finder">Gift finder</a>
      <a href="#visit">Visit us</a>
    </nav>
    <button class="basket-btn" id="openBasket" type="button">🧺 Basket <span class="basket-count" id="basketCount">0</span></button>
  </div>
</header>

<main id="top">
  <!-- HERO -->
  <div class="hero">
    <div class="wrap hero-grid">
      <div>
        <p class="eyebrow">Your neighborhood gift &amp; home-goods shop</p>
        <h1>Good things, gathered <em>close to home.</em></h1>
        <p class="lede">Candles, ceramics, pantry treats and plants from makers near and far — browse what's in store, reserve it here, and pick it up on your way home. No shipping, no waiting, no guessing.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="#shop">Shop featured goods</a>
          <a class="btn btn-ghost" href="#gift-finder">Find a gift →</a>
        </div>
        <ul class="hero-points">
          <li>🎁 Free gift wrap in store</li>
          <li>🧺 Reserve online, pick up today</li>
          <li>🌿 New goods every week</li>
        </ul>
      </div>
      <div class="hero-photo">
        <img src="static/img/ce695754d95b.svg" alt="Inside a cozy gift shop: a wooden table with greeting cards, handmade soaps, vases of dried flowers and folded textiles">
        <span class="open-badge">Sample hours · Open today till 6</span>
        <div class="price-tag">
          <b>Reserve it before it's gone</b>
          <span>Small-batch goods sell out fast — hold yours for pickup in about a minute.</span>
        </div>
      </div>
    </div>
  </div>

  <!-- CATEGORIES -->
  <div class="cats">
    <div class="wrap">
      <div class="cat-grid" id="catGrid"></div>
    </div>
  </div>

  <!-- SHOP -->
  <section id="shop">
    <div class="wrap">
      <div class="shop-head">
        <div>
          <p class="eyebrow">On the shelves now</p>
          <h2>Featured goods</h2>
        </div>
        <p class="lede" style="max-width:42ch">Sample catalog — a real shop's site would show its actual stock and prices, updated as things sell.</p>
      </div>

      <div class="controls" role="group" aria-label="Filter products by category">
        <span id="filterPills" style="display:contents"></span>
        <span class="spacer"></span>
        <input class="search" id="search" type="search" placeholder="Search goods…" aria-label="Search products">
        <select class="sort" id="sort" aria-label="Sort products">
          <option value="featured">Sort: Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
      <p class="result-note" id="resultNote" aria-live="polite"></p>
      <div class="grid" id="productGrid"></div>
    </div>
  </section>

  <!-- GIFT FINDER -->
  <section id="gift-finder" style="padding-top:8px">
    <div class="wrap">
      <div class="finder">
        <div>
          <p class="eyebrow" style="color:var(--gold)">Not sure what to get?</p>
          <h2>Try the gift finder</h2>
          <p class="lede">Answer three quick questions and we'll point you at something on the shelf that fits — then reserve it for pickup.</p>
          <label for="occasion">What's the occasion?</label>
          <select id="occasion">
            <option value="housewarming">Housewarming</option>
            <option value="thankyou">Thank-you</option>
            <option value="birthday">Birthday</option>
            <option value="justbecause">Just because</option>
          </select>
          <label for="budget">Your budget</label>
          <select id="budget">
            <option value="20">Under $20</option>
            <option value="35" selected>$20 – $35</option>
            <option value="999">$35 and up</option>
          </select>
          <label for="vibe">They'd love something…</label>
          <select id="vibe">
            <option value="cozy">Cozy for the home</option>
            <option value="tasty">Tasty from the pantry</option>
            <option value="pampering">Pampering</option>
            <option value="green">Green and growing</option>
          </select>
        </div>
        <div class="finder-result" id="finderResult" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section style="padding-top:8px">
    <div class="wrap">
      <p class="eyebrow">More than a shelf</p>
      <h2>Why shop on Main Street</h2>
      <div class="services">
        <div class="service">
          <span class="ico" aria-hidden="true">🧺</span>
          <h3>Reserve &amp; pick up</h3>
          <p>See something you like? Hold it from your phone and we'll have it bagged at the counter — pay when you arrive.</p>
        </div>
        <div class="service">
          <span class="ico" aria-hidden="true">🎁</span>
          <h3>Gift wrap, on us</h3>
          <p>Kraft paper, ribbon and a handwritten card, wrapped while you browse. One less thing on your list.</p>
        </div>
        <div class="service">
          <span class="ico" aria-hidden="true">🤝</span>
          <h3>Makers you can meet</h3>
          <p>Many of our goods come from local makers. Ask us who made it — we probably know them by name.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- VISIT -->
  <section id="visit" style="padding-top:8px">
    <div class="wrap visit-grid">
      <img src="static/img/aee740fe01e0.svg" alt="Warmly lit shop interior with wooden shelves of candles, ceramics, baskets and folded blankets">
      <div>
        <p class="eyebrow">Come say hello</p>
        <h2>Visit the shop</h2>
        <table class="hours" aria-label="Sample opening hours">
          <tr><td>Monday – Friday</td><td>10am – 6pm</td></tr>
          <tr><td>Saturday</td><td>9am – 5pm</td></tr>
          <tr><td>Sunday</td><td>11am – 4pm</td></tr>
        </table>
        <div class="placeholder-box">
          <b>📍 Your address goes here</b>
          <p>[Street address, City] — a real shop's site would put its address, a map and directions right here, plus phone and email for questions.</p>
        </div>
        <p class="lede" style="margin-top:20px;font-size:1rem">Street parking out front, bike rack by the door, and well-behaved dogs get a treat at the counter. (Sample details — yours would be the real ones.)</p>
      </div>
    </div>
  </section>

  <!-- OWNER PITCH -->
  <section style="padding-top:8px">
    <div class="wrap">
      <div class="pitch">
        <p class="eyebrow" style="color:#7db4ff">For shop owners</p>
        <h2>Your shop could have a site like this</h2>
        <p class="lede">This is a concept sample by <strong style="color:#fff">Nirav Web Studio</strong> — websites that bring local businesses more customers. Everything here adapts to your real shop:</p>
        <div class="pitch-grid">
          <div class="pitch-item"><b>🛍️ Your real catalog</b><span>Products with photos, prices and categories customers can filter and search.</span></div>
          <div class="pitch-item"><b>🧺 Reserve for pickup</b><span>Customers hold items online and pay in store — no full online store needed to start.</span></div>
          <div class="pitch-item"><b>🎁 A gift finder</b><span>Helps browsers pick something fast instead of leaving empty-handed.</span></div>
          <div class="pitch-item"><b>📍 Hours &amp; directions</b><span>Your address, hours and contact details where Google can find them.</span></div>
        </div>
        <a class="btn" href="#shop">Try the sample again ↑</a>
        <p class="fine">Like what you see? Ask Nirav at Nirav Web Studio about a site for your shop — this sample's name, colors, products and prices would all become yours.</p>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <span><strong>Willow &amp; Main</strong> — a fictional shop. Concept sample; nothing here is for sale.</span>
    <span>Sample site by Nirav Web Studio · Navy, white &amp; electric blue, adapted per client</span>
  </div>
</footer>

<!-- BASKET DRAWER -->
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Pickup basket" aria-hidden="true">
  <div class="drawer-head">
    <h2>Your pickup basket</h2>
    <button class="close-btn" id="closeBasket" type="button" aria-label="Close basket">✕</button>
  </div>
  <div class="drawer-body">
    <div id="basketItems"></div>
    <div id="basketForm">
      <div class="totals">
        <div><span>Subtotal (sample prices)</span><span id="subtotal">$0.00</span></div>
        <div><span>Gift wrap</span><span id="wrapCost">—</span></div>
        <div class="grand"><span>Due at pickup</span><span id="grandTotal">$0.00</span></div>
      </div>
      <label for="pickupName">Name for pickup</label>
      <input id="pickupName" type="text" placeholder="e.g. Alex" autocomplete="name">
      <label for="pickupDay">Pickup day</label>
      <select id="pickupDay">
        <option>Today</option>
        <option>Tomorrow</option>
        <option>This Saturday</option>
        <option>This Sunday</option>
      </select>
      <label>Gift wrap</label>
      <button class="toggle-btn" id="wrapToggle" type="button" aria-pressed="false"><span>🎁 Wrap it for me (free in store)</span><span id="wrapState">Off</span></button>
      <label for="pickupNote">Note for the shop <span style="color:var(--muted);font-weight:400">(optional)</span></label>
      <textarea id="pickupNote" rows="2" placeholder="e.g. It's a birthday gift — card message inside, please"></textarea>
      <button class="reserve-btn" id="reserveBtn" type="button">Create pickup request</button>
      <p class="demo-note">Demo only: this sends nothing and takes no payment. A real shop's site would send this request straight to the store.</p>
      <div class="summary" id="summary" aria-live="polite">
        <h3>Pickup request ready 🎉</h3>
        <pre id="summaryText"></pre>
        <button class="copy-btn" id="copyBtn" type="button">Copy request summary</button>
      </div>
    </div>
  </div>
</aside>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>
var PRODUCTS = [
  {id:"mugs",  name:"Stoneware Mug, Set of 2", cat:"Home",      price:34, stock:"In store",  img:"static/img/f113019cb7a8.svg",   alt:"Stack of handmade stoneware mugs in earthy brown and grey glazes", desc:"Hand-thrown feel, dishwasher friendly. The mug your morning deserves.", vibes:["cozy"], occasions:["housewarming","thankyou"]},
  {id:"candle",name:"Amber & Vanilla Candle",  cat:"Self-care", price:24, stock:"In store",  img:"static/img/20b25877c8b4.svg", alt:"Lit amber glass candle labeled Amber and Vanilla", desc:"Natural soy wax, warm and calm. About 45 hours of slow evenings.", vibes:["cozy","pampering"], occasions:["birthday","justbecause","thankyou"]},
  {id:"tote",  name:"Market Canvas Tote",      cat:"Gifts",     price:28, stock:"In store",  img:"static/img/f313edd8a845.svg",   alt:"Plain natural canvas tote bags with long handles", desc:"Heavyweight canvas that actually fits the farmers-market haul.", vibes:["green"], occasions:["birthday","justbecause"]},
  {id:"plant", name:"Monstera in Terracotta",  cat:"Home",      price:32, stock:"Low stock", img:"static/img/bcf669e0c817.svg",  alt:"Monstera plant with split leaves in a terracotta pot", desc:"A cheerful corner-filler. Care card included, judgment not.", vibes:["green","cozy"], occasions:["housewarming","justbecause"]},
  {id:"throw", name:"Washed Linen Throw",      cat:"Home",      price:58, stock:"In store",  img:"static/img/3fd01e7fcc11.svg",  alt:"Folded natural linen throw blanket with fringe", desc:"Softens with every wash. Sofa naps, upgraded.", vibes:["cozy"], occasions:["housewarming","birthday"]},
  {id:"soap",  name:"Botanical Soap Trio",     cat:"Self-care", price:18, stock:"In store",  img:"static/img/c0dfe80e1743.svg",   alt:"Handmade natural soap bars with dried botanicals", desc:"Three small-batch bars — lavender, oat and honey. Gentle, not perfumey.", vibes:["pampering"], occasions:["thankyou","birthday","justbecause"]},
  {id:"honey", name:"Wildflower Honey, 12 oz", cat:"Pantry",    price:14, stock:"In store",  img:"static/img/cf97756638b4.svg",  alt:"Glass jar of golden honey with a wooden dipper", desc:"Raw and local-tasting, with a dipper for slow Sunday toast.", vibes:["tasty"], occasions:["thankyou","housewarming"]},
  {id:"jam",   name:"Small-Batch Strawberry Jam",cat:"Pantry",  price:11, stock:"Low stock", img:"static/img/a14b48b6cb4f.svg",    alt:"Jar of red strawberry jam with a spoonful lifted out", desc:"More fruit than sugar. Dangerous on warm biscuits.", vibes:["tasty"], occasions:["thankyou","justbecause"]},
  {id:"vase",  name:"Bud Vase & Dried Stems",  cat:"Gifts",     price:26, stock:"In store",  img:"static/img/a8c1b4f14090.svg",   alt:"Ceramic vase holding dried flowers and grasses", desc:"A ready-made arrangement that never needs watering. Ever.", vibes:["cozy","green"], occasions:["birthday","housewarming","justbecause"]}
];
var CATS = [
  {name:"Home", icon:"🏡", blurb:"Ceramics, textiles & plants"},
  {name:"Pantry", icon:"🍯", blurb:"Honey, jam & small-batch treats"},
  {name:"Self-care", icon:"🕯️", blurb:"Candles, soaps & slow evenings"},
  {name:"Gifts", icon:"🎁", blurb:"Ready to give, wrap included"}
];
var state = {filter:"All", search:"", sort:"featured", basket:{}, wrap:false};
var money = function(n){ return "$" + n.toFixed(2); };
var byId = function(id){ return PRODUCTS.filter(function(p){return p.id===id;})[0]; };

/* category cards */
document.getElementById("catGrid").innerHTML = CATS.map(function(c){
  var n = PRODUCTS.filter(function(p){return p.cat===c.name;}).length;
  return '<button type="button" class="cat-card" data-cat="'+c.name+'"><span class="ico" aria-hidden="true">'+c.icon+'</span><b>'+c.name+'</b><span>'+c.blurb+' · '+n+' featured</span></button>';
}).join("");
Array.prototype.forEach.call(document.querySelectorAll(".cat-card"), function(el){
  el.addEventListener("click", function(){
    setFilter(el.getAttribute("data-cat"));
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  });
});

/* filter pills */
var pillNames = ["All"].concat(CATS.map(function(c){return c.name;}));
document.getElementById("filterPills").innerHTML = pillNames.map(function(n){
  return '<button type="button" class="pill" data-filter="'+n+'" aria-pressed="'+(n==="All")+'">'+n+'</button>';
}).join("");
function setFilter(name){
  state.filter = name;
  Array.prototype.forEach.call(document.querySelectorAll(".pill"), function(p){
    p.setAttribute("aria-pressed", String(p.getAttribute("data-filter")===name));
  });
  renderProducts();
}
Array.prototype.forEach.call(document.querySelectorAll(".pill"), function(p){
  p.addEventListener("click", function(){ setFilter(p.getAttribute("data-filter")); });
});
document.getElementById("search").addEventListener("input", function(e){ state.search = e.target.value.trim().toLowerCase(); renderProducts(); });
document.getElementById("sort").addEventListener("change", function(e){ state.sort = e.target.value; renderProducts(); });

function visibleProducts(){
  var list = PRODUCTS.filter(function(p){
    var okCat = state.filter==="All" || p.cat===state.filter;
    var okSearch = !state.search || (p.name+" "+p.cat+" "+p.desc).toLowerCase().indexOf(state.search) > -1;
    return okCat && okSearch;
  });
  if(state.sort==="low") list = list.slice().sort(function(a,b){return a.price-b.price;});
  if(state.sort==="high") list = list.slice().sort(function(a,b){return b.price-a.price;});
  if(state.sort==="name") list = list.slice().sort(function(a,b){return a.name.localeCompare(b.name);});
  return list;
}
function renderProducts(){
  var list = visibleProducts();
  var grid = document.getElementById("productGrid");
  document.getElementById("resultNote").textContent =
    "Showing " + list.length + " of " + PRODUCTS.length + " featured goods" +
    (state.filter!=="All" ? " in " + state.filter : "") +
    (state.search ? ' matching "' + state.search + '"' : "") + ". Sample prices.";
  if(!list.length){
    grid.innerHTML = '<div class="empty"><p>No goods match that — try another search or category.</p><button type="button" class="btn btn-ghost" id="resetFilters">Show everything</button></div>';
    document.getElementById("resetFilters").addEventListener("click", function(){
      state.search=""; document.getElementById("search").value=""; setFilter("All");
    });
    return;
  }
  grid.innerHTML = list.map(function(p){
    var inBasket = state.basket[p.id] || 0;
    return '<article class="card">' +
      '<img src="'+p.img+'" alt="'+p.alt+'" loading="lazy">' +
      '<div class="card-body">' +
        '<div class="card-top"><span class="tag">'+p.cat+'</span><span class="stock'+(p.stock==="Low stock"?" low":"")+'">'+p.stock+'</span></div>' +
        '<h3>'+p.name+'</h3><p>'+p.desc+'</p>' +
        '<div class="card-foot"><span class="price">'+money(p.price)+'<small>sample price</small></span>' +
        '<button type="button" class="add-btn'+(inBasket?" added":"")+'" data-add="'+p.id+'">'+(inBasket ? "In basket ×"+inBasket+" · Add" : "Add to basket")+'</button></div>' +
      '</div></article>';
  }).join("");
  Array.prototype.forEach.call(grid.querySelectorAll("[data-add]"), function(btn){
    btn.addEventListener("click", function(){ addToBasket(btn.getAttribute("data-add")); });
  });
}

/* basket */
var toastTimer;
function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}
function basketCount(){
  return Object.keys(state.basket).reduce(function(s,id){ return s + state.basket[id]; }, 0);
}
function addToBasket(id){
  state.basket[id] = (state.basket[id]||0) + 1;
  renderProducts(); renderBasket();
  toast("🧺 " + byId(id).name + " added to your pickup basket");
}
function renderBasket(){
  document.getElementById("basketCount").textContent = basketCount();
  var ids = Object.keys(state.basket);
  var box = document.getElementById("basketItems");
  var form = document.getElementById("basketForm");
  if(!ids.length){
    box.innerHTML = '<div class="basket-empty"><p style="font-size:2.2rem;margin:0">🧺</p><p>Your basket is empty.<br>Add something from the shelves and reserve it for pickup.</p></div>';
    form.style.display = "none";
    return;
  }
  form.style.display = "";
  box.innerHTML = ids.map(function(id){
    var p = byId(id), q = state.basket[id];
    return '<div class="line-item"><img src="'+p.img+'" alt="">' +
      '<div><b>'+p.name+'</b><span class="unit">'+money(p.price)+' each</span>' +
      '<div class="qty"><button type="button" data-dec="'+id+'" aria-label="Remove one '+p.name+'">−</button><span>'+q+'</span><button type="button" data-inc="'+id+'" aria-label="Add one '+p.name+'">+</button></div>' +
      '<button type="button" class="remove" data-remove="'+id+'">Remove</button></div>' +
      '<b>'+money(p.price*q)+'</b></div>';
  }).join("");
  Array.prototype.forEach.call(box.querySelectorAll("[data-inc]"), function(b){ b.addEventListener("click", function(){ state.basket[b.getAttribute("data-inc")]++; renderBasket(); renderProducts(); }); });
  Array.prototype.forEach.call(box.querySelectorAll("[data-dec]"), function(b){ b.addEventListener("click", function(){ var id=b.getAttribute("data-dec"); state.basket[id]--; if(state.basket[id]<=0) delete state.basket[id]; renderBasket(); renderProducts(); }); });
  Array.prototype.forEach.call(box.querySelectorAll("[data-remove]"), function(b){ b.addEventListener("click", function(){ delete state.basket[b.getAttribute("data-remove")]; renderBasket(); renderProducts(); }); });
  var subtotal = ids.reduce(function(s,id){ return s + byId(id).price * state.basket[id]; }, 0);
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("wrapCost").textContent = state.wrap ? "Free" : "—";
  document.getElementById("grandTotal").textContent = money(subtotal);
}

/* drawer open/close */
var drawer = document.getElementById("drawer"), overlay = document.getElementById("overlay");
function openDrawer(){ drawer.classList.add("open"); overlay.classList.add("open"); drawer.setAttribute("aria-hidden","false"); document.getElementById("closeBasket").focus(); }
function closeDrawer(){ drawer.classList.remove("open"); overlay.classList.remove("open"); drawer.setAttribute("aria-hidden","true"); document.getElementById("openBasket").focus(); }
document.getElementById("openBasket").addEventListener("click", openDrawer);
document.getElementById("closeBasket").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
document.addEventListener("keydown", function(e){ if(e.key==="Escape" && drawer.classList.contains("open")) closeDrawer(); });

/* wrap toggle */
document.getElementById("wrapToggle").addEventListener("click", function(){
  state.wrap = !state.wrap;
  this.setAttribute("aria-pressed", String(state.wrap));
  document.getElementById("wrapState").textContent = state.wrap ? "On ✓" : "Off";
  renderBasket();
});

/* reserve */
document.getElementById("reserveBtn").addEventListener("click", function(){
  var ids = Object.keys(state.basket);
  if(!ids.length) return;
  var name = document.getElementById("pickupName").value.trim() || "(name not given)";
  var day = document.getElementById("pickupDay").value;
  var note = document.getElementById("pickupNote").value.trim();
  var code = "WM-" + Math.random().toString(36).slice(2,6).toUpperCase();
  var lines = ids.map(function(id){ var p=byId(id); return "• " + state.basket[id] + " × " + p.name + " — " + money(p.price*state.basket[id]); });
  var total = ids.reduce(function(s,id){ return s + byId(id).price*state.basket[id]; }, 0);
  var text = "Willow & Main — pickup request " + code + " (demo)\\n" +
    "Name: " + name + "\\nPickup: " + day + "\\n" + lines.join("\\n") +
    "\\nGift wrap: " + (state.wrap ? "Yes, please (free)" : "No thanks") +
    (note ? "\\nNote: " + note : "") +
    "\\nDue at pickup: " + money(total) + " (sample prices, pay in store)";
  document.getElementById("summaryText").textContent = text;
  document.getElementById("summary").classList.add("show");
  document.getElementById("summary").scrollIntoView({behavior:"smooth", block:"nearest"});
  toast("🎉 Pickup request " + code + " created (demo — nothing was sent)");
});
document.getElementById("copyBtn").addEventListener("click", function(){
  var text = document.getElementById("summaryText").textContent;
  function done(){ toast("📋 Summary copied"); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ toast("Copy not available here — long-press the summary to copy it"); });
  } else {
    toast("Copy not available here — long-press the summary to copy it");
  }
});

/* gift finder */
function runFinder(){
  var occasion = document.getElementById("occasion").value;
  var budget = Number(document.getElementById("budget").value);
  var vibe = document.getElementById("vibe").value;
  var scored = PRODUCTS.map(function(p){
    var score = 0;
    if(p.vibes.indexOf(vibe) > -1) score += 3;
    if(p.occasions.indexOf(occasion) > -1) score += 2;
    if(p.price <= budget) score += 2; else score -= Math.ceil((p.price - budget)/10);
    return {p:p, score:score};
  }).sort(function(a,b){ return b.score - a.score || a.p.price - b.p.price; });
  var pick = scored[0].p;
  var occasionLabel = {housewarming:"a housewarming", thankyou:"a thank-you", birthday:"a birthday", justbecause:"just because"}[occasion];
  document.getElementById("finderResult").innerHTML =
    '<img src="'+pick.img+'" alt="'+pick.alt+'">' +
    '<p class="eyebrow" style="color:var(--gold)">Our pick for '+occasionLabel+'</p>' +
    '<h3>'+pick.name+'</h3><p>'+pick.desc+'</p>' +
    '<div class="row"><span class="price">'+money(pick.price)+' <small style="font-size:.75rem;font-weight:600;opacity:.75">sample price</small></span>' +
    '<button type="button" class="add-btn" id="finderAdd">Add to basket</button></div>';
  document.getElementById("finderAdd").addEventListener("click", function(){ addToBasket(pick.id); });
}
["occasion","budget","vibe"].forEach(function(id){
  document.getElementById(id).addEventListener("change", runFinder);
});

renderProducts();
renderBasket();
runFinder();
<\/script>
</body>
</html>
`
};
