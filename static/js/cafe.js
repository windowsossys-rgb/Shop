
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
  return lines.join('\n');
}
document.getElementById('previewBtn').addEventListener('click',function(){
  if(!cartEntries().length){toast('Add at least one item first');document.getElementById('menu').scrollIntoView({behavior:'smooth'});return}
  document.getElementById('previewText').textContent=orderSummary()+'\n\n(Sample preview — nothing was sent or charged.)';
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
