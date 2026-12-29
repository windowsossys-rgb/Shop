
var PRODUCTS = [
  {id:"mugs",  name:"Stoneware Mug, Set of 2", cat:"Home",      price:34, stock:"In store",  img:"../static/img/f113019cb7a8.svg",   alt:"Stack of handmade stoneware mugs in earthy brown and grey glazes", desc:"Hand-thrown feel, dishwasher friendly. The mug your morning deserves.", vibes:["cozy"], occasions:["housewarming","thankyou"]},
  {id:"candle",name:"Amber & Vanilla Candle",  cat:"Self-care", price:24, stock:"In store",  img:"../static/img/20b25877c8b4.svg", alt:"Lit amber glass candle labeled Amber and Vanilla", desc:"Natural soy wax, warm and calm. About 45 hours of slow evenings.", vibes:["cozy","pampering"], occasions:["birthday","justbecause","thankyou"]},
  {id:"tote",  name:"Market Canvas Tote",      cat:"Gifts",     price:28, stock:"In store",  img:"../static/img/f313edd8a845.svg",   alt:"Plain natural canvas tote bags with long handles", desc:"Heavyweight canvas that actually fits the farmers-market haul.", vibes:["green"], occasions:["birthday","justbecause"]},
  {id:"plant", name:"Monstera in Terracotta",  cat:"Home",      price:32, stock:"Low stock", img:"../static/img/bcf669e0c817.svg",  alt:"Monstera plant with split leaves in a terracotta pot", desc:"A cheerful corner-filler. Care card included, judgment not.", vibes:["green","cozy"], occasions:["housewarming","justbecause"]},
  {id:"throw", name:"Washed Linen Throw",      cat:"Home",      price:58, stock:"In store",  img:"../static/img/3fd01e7fcc11.svg",  alt:"Folded natural linen throw blanket with fringe", desc:"Softens with every wash. Sofa naps, upgraded.", vibes:["cozy"], occasions:["housewarming","birthday"]},
  {id:"soap",  name:"Botanical Soap Trio",     cat:"Self-care", price:18, stock:"In store",  img:"../static/img/c0dfe80e1743.svg",   alt:"Handmade natural soap bars with dried botanicals", desc:"Three small-batch bars — lavender, oat and honey. Gentle, not perfumey.", vibes:["pampering"], occasions:["thankyou","birthday","justbecause"]},
  {id:"honey", name:"Wildflower Honey, 12 oz", cat:"Pantry",    price:14, stock:"In store",  img:"../static/img/cf97756638b4.svg",  alt:"Glass jar of golden honey with a wooden dipper", desc:"Raw and local-tasting, with a dipper for slow Sunday toast.", vibes:["tasty"], occasions:["thankyou","housewarming"]},
  {id:"jam",   name:"Small-Batch Strawberry Jam",cat:"Pantry",  price:11, stock:"Low stock", img:"../static/img/a14b48b6cb4f.svg",    alt:"Jar of red strawberry jam with a spoonful lifted out", desc:"More fruit than sugar. Dangerous on warm biscuits.", vibes:["tasty"], occasions:["thankyou","justbecause"]},
  {id:"vase",  name:"Bud Vase & Dried Stems",  cat:"Gifts",     price:26, stock:"In store",  img:"../static/img/a8c1b4f14090.svg",   alt:"Ceramic vase holding dried flowers and grasses", desc:"A ready-made arrangement that never needs watering. Ever.", vibes:["cozy","green"], occasions:["birthday","housewarming","justbecause"]}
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
  var text = "Willow & Main — pickup request " + code + " (demo)\n" +
    "Name: " + name + "\nPickup: " + day + "\n" + lines.join("\n") +
    "\nGift wrap: " + (state.wrap ? "Yes, please (free)" : "No thanks") +
    (note ? "\nNote: " + note : "") +
    "\nDue at pickup: " + money(total) + " (sample prices, pay in store)";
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
