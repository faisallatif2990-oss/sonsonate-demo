/* Sonsonate Grill — menu, cart, pickup ordering, My Orders, owner dashboard.
   Menu and prices: the restaurant's own Uber Eats listing (5011 S Western Ave),
   checked November 2026. Orders live in memory for this visit only. */
(function () {
  "use strict";

  /* ---------------- menu data ---------------- */
  var CATS = [
    { id: "pupusas", label: "Pupusas", note: "Hand-pressed corn masa, griddled to order. Served with curtido and salsa.", items: [
      ["Pupusas Revueltas", 6.36, "Pork, beans and cheese — the classic"],
      ["Pupusas de Chicharrón con Queso", 6.34, "Ground pork crackling and cheese"],
      ["Pupusas de Queso", 6.34, "Melted cheese"],
      ["Pupusas de Frijol con Queso", 6.36, "Beans and cheese"],
      ["Pupusas de Queso con Loroco", 6.36, "Cheese with loroco, the Salvadoran flower bud"],
      ["Pupusas de Calabaza", 6.36, "Cheese with squash"],
      ["Pupusas de Camarón", 6.36, "Shrimp and cheese"],
      ["Pupusas de Arroz", 6.36, "Made with rice masa"]
    ]},
    { id: "desayunos", label: "Desayunos", note: "Breakfast, Salvadoran style.", items: [
      ["Desayuno Típico", 19.58, "The traditional Salvadoran breakfast plate"],
      ["Desayuno Sonsonateco", 20.74, "The house breakfast, Sonsonate style"],
      ["Desayuno Ejecutivo", 23.05, "The big breakfast"],
      ["Huevos Rancheros", 19.58, "Eggs in ranchera salsa"],
      ["Huevos con Papa", 19.58, ""],
      ["Huevos Revueltos", 19.58, "Scrambled eggs"],
      ["Huevos Estrellados", 19.58, "Fried eggs"],
      ["Huevos Revueltos con Chorizo", 19.58, ""],
      ["Huevos con Carne", 19.58, ""],
      ["Huevos con Jamón", 19.58, ""],
      ["Huevos con Loroco", 19.58, ""],
      ["Huevos con Ejote", 19.58, ""]
    ]},
    { id: "antojitos", label: "Antojitos Típicos", note: "Snacks and small plates from back home.", items: [
      ["Yuca Frita o Sancochada con Chicharrones", 16.75, "Fried or steamed yuca with chicharrones and curtido"],
      ["Pastelitos de Carne", 16.17, "Crisp turnovers filled with seasoned beef"],
      ["Pan con Gallina", 17.90, "Salvadoran chicken sandwich with curtido"],
      ["Empanada de Plátano", 13.86, "Sweet plantain empanada"],
      ["Chilate con Nuegados", 16.17, "Warm corn atol with yuca fritters in panela syrup"],
      ["Tamal de Gallina", 7.51, "Chicken tamal steamed in banana leaf"]
    ]},
    { id: "platillos", label: "Platillos Salvadoreños", note: "Main plates from the Salvadoran kitchen.", items: [
      ["Carne Asada y Camarones a la Plancha", 31.77, "Grilled steak and shrimp on the plancha"],
      ["Carne Asada", 29.46, "Grilled steak with rice, beans, salad and tortillas"],
      ["Bistec Encebollado", 30.29, "Steak with grilled onions"],
      ["Salpicón", 27.72, "Chopped beef with onion, mint and lime"],
      ["Carne Guisada", 28.30, "Beef stewed in tomato sauce"],
      ["Fajita de Res o Pollo", 25.20, "Beef or chicken fajitas"],
      ["Hígado Encebollado", 25.99, "Liver with onions"],
      ["Gallina Guisada", 25.99, "Stewed hen"],
      ["Gallina Empanizada", 25.99, "Breaded chicken"],
      ["Gallina Encebollada", 25.99, "Chicken with onions"],
      ["Chile Relleno de Carne", 25.99, "Stuffed pepper with beef"],
      ["Rellenos de Pacaya", 25.99, "Pacaya palm rellenos"],
      ["Pechuga de Pollo a la Plancha", 25.99, "Grilled chicken breast"],
      ["Ensalada de Pollo", 24.84, "Chicken salad plate"]
    ]},
    { id: "sopas", label: "Sopas", note: "Big bowls, simmered through the day.", items: [
      ["Sopa 7 Mares", 36.91, "Shrimp, fish, crab and mussels in a rich seafood broth"],
      ["Sopa de Pescado y Camarones", 32.29, "Fish and shrimp soup"],
      ["Sopa de Gallina", 29.16, "Hen soup with vegetables and rice"],
      ["Sopa de Res", 27.67, "Beef soup with corn, yuca and vegetables"],
      ["Sopa de Pata", 27.67, "Cow's foot soup, rich and hearty"],
      ["Sopa de Camarones", 27.67, "Shrimp soup"],
      ["Sopa de Pescado", 27.67, "Fish soup"]
    ]},
    { id: "mariscos", label: "Mariscos", note: "Seafood, Salvadoran style.", items: [
      ["Camarones al Mojo de Ajo", 30.80, "Shrimp in garlic sauce"],
      ["Camarones a la Plancha", 30.80, "Grilled shrimp"],
      ["Camarones Rancheros", 30.80, "Shrimp in ranchera sauce"],
      ["Camarones a la Diabla", 30.80, "Shrimp in spicy chile sauce"],
      ["Filete de Pescado Empanizado", 29.98, "Breaded fish fillet"],
      ["Filete de Pescado y Camarones a la Plancha", 29.98, ""],
      ["Fajitas de Camarones", 29.98, "Shrimp fajitas"],
      ["Camarones Empanizados", 29.98, "Breaded shrimp"],
      ["Mojarra Frita", 27.67, "Whole fried mojarra"],
      ["Coctel de Camarones", 26.51, "Shrimp cocktail"]
    ]},
    { id: "especialidades", label: "Especialidades del Mar", note: "From the raw bar.", items: [
      ["Ostiones Montados de Ceviche — 1 Docena", 47.36, "Oysters topped with ceviche"],
      ["Ostiones — 1 Docena", 33.44, "Fresh oysters"],
      ["Ostiones Montados de Ceviche — 1/2 Docena", 28.88, "Oysters topped with ceviche"],
      ["Filete de Pescado al Vapor", 28.88, "Steamed fish fillet"],
      ["Deliciosas Campechanas", 28.88, "Mixed seafood cocktail"],
      ["Ostiones — 1/2 Docena", 23.05, "Fresh oysters"],
      ["Tostada de Ceviche", 15.02, "Ceviche tostada"]
    ]},
    { id: "mexicanos", label: "Platillos Mexicanos", note: "", items: [
      ["Tacos de Asada", 5.78, ""],
      ["Tacos de Pollo", 5.78, ""],
      ["Tacos de Camarones", 6.93, ""],
      ["Burritos de Asada", 13.29, ""],
      ["Burritos de Pollo", 13.29, ""],
      ["Quesadilla de Asada", 16.75, ""]
    ]},
    { id: "parrilladas", label: "Parrilladas", note: "Grill platters built to share, with the house sides.", items: [
      ["Parrillada de Mariscos para 4 Personas", 110.88, "Seafood grill for four"],
      ["Banquete de Camarones", 108.11, "Shrimp banquet"],
      ["Parrillada Salvadoreña para 4 Personas", 105.11, "Salvadoran grill for four"],
      ["Parrillada de Fajitas Mixtas", 105.11, "Mixed fajita grill"],
      ["Parrillada de Mariscos para 2 Personas", 85.47, "Seafood grill for two"],
      ["Parrillada Salvadoreña para 2 Personas", 83.16, "Salvadoran grill for two"]
    ]},
    { id: "extras", label: "Órdenes Extras", note: "", items: [
      ["Plátanos", 9.82, "Fried plantains"],
      ["Chips", 8.67, ""],
      ["Arroz", 5.72, "Rice"],
      ["Frijoles", 5.72, "Beans"],
      ["Crema", 5.72, ""],
      ["Queso", 5.72, "Cheese"],
      ["Curtido", 5.19, "Pickled cabbage slaw"],
      ["Tortillas", 2.89, ""]
    ]},
    { id: "ninos", label: "Menú de Niños", note: "", items: [
      ["Hamburguesa con Papas Fritas", 15.02, "Burger with fries"],
      ["Chicken Nuggets con Papas Fritas", 15.02, "Chicken nuggets with fries"]
    ]},
    { id: "bebidas", label: "Bebidas", note: "Refrescos naturales made fresh, licuados, juices, sodas and hot drinks.", items: [
      ["Horchata", 7.51, "Rice and cinnamon refresco"],
      ["Jamaica", 7.51, "Hibiscus refresco"],
      ["Tamarindo", 7.51, "Tamarind refresco"],
      ["Ensalada", 7.51, "Fruit refresco"],
      ["Guanábana", 7.51, "Soursop refresco"],
      ["Licuado de Banana", 8.03, "Banana shake"],
      ["Licuado de Fresa", 8.03, "Strawberry shake"],
      ["Licuado de Zapote", 8.03, "Sapodilla shake"],
      ["Jugo de Naranja", 9.53, "Orange juice"],
      ["Limonada", 6.93, "Lemonade"],
      ["Chocolate con Leche", 7.51, "Hot chocolate with milk"],
      ["Chocolate", 7.51, ""],
      ["Café", 6.88, "Coffee"],
      ["Té", 6.88, "Tea"],
      ["Kolashampan", 5.72, "Salvadoran cola"],
      ["Coca-Cola 1/2 Litro", 5.72, ""],
      ["Coke", 4.57, ""], ["Pepsi", 4.57, ""], ["Diet Pepsi", 4.57, ""], ["Sprite", 4.57, ""],
      ["Uva", 4.57, ""], ["Naranja", 4.57, ""], ["Fresa", 4.57, ""], ["Coco Frío Entero", 4.57, "Whole cold coconut"]
    ]}
  ];

  var FEATURED = [
    { name: "Pupusas Revueltas", en: "The one everyone starts with", img: "assets/pupusas.jpg", alt: "Two pupusas on a plate with curtido and salsa", desc: "Hand-pressed corn masa filled with pork, beans and cheese, griddled until the edges crisp." },
    { name: "Sopa de Gallina", en: "Hen soup, all day", img: "assets/sopa-gallina.jpg", alt: "A bowl of Salvadoran hen soup with chicken and vegetables", desc: "Golden broth, hen, corn, potato and chayote — the bowl the regulars swear by." },
    { name: "Yuca Frita o Sancochada con Chicharrones", en: "Antojito clásico", img: "assets/yuca.jpg", alt: "Fried yuca with chicharrones and curtido", desc: "Fried or steamed yuca under crispy chicharrones and a mound of curtido." },
    { name: "Carne Asada", en: "Off the grill", img: "assets/carne-asada.jpg", alt: "Carne asada plate with rice, beans, salad, avocado and tortillas", desc: "Grilled steak with rice, beans, salad, avocado and warm tortillas." },
    { name: "Sopa 7 Mares", en: "Seven seas in one bowl", img: "assets/sopa-mares.jpg", alt: "Seafood soup with crab, shrimp and mussels", desc: "Shrimp, fish, crab and mussels in a deep seafood broth, with lime and cilantro." },
    { name: "Horchata", en: "Refrescos naturales", img: "assets/aguas.jpg", alt: "Glasses of horchata, jamaica and tamarindo aguas frescas", desc: "Rice and cinnamon horchata — or jamaica, tamarindo, ensalada and guanábana, made fresh." }
  ];

  /* ---------------- helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function money(n) { return "$" + n.toFixed(2); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  /* One fixed order inside every category: items are listed A–Z
     (Spanish collation, accents ignored, numbers in natural order),
     so the menu reads in a single neat sequence top to bottom. */
  CATS.forEach(function (c) {
    c.items.sort(function (a, b) {
      return a[0].localeCompare(b[0], "es", { sensitivity: "base", numeric: true });
    });
  });
  var ITEMS = {};
  CATS.forEach(function (c) {
    c.items.forEach(function (it) { ITEMS[slug(it[0])] = { id: slug(it[0]), name: it[0], price: it[1] }; });
  });
  var toastTimer = null;
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("on"); }, 2400);
  }

  /* ---------------- render: featured ---------------- */
  var fc = $("featuredCards");
  FEATURED.forEach(function (f) {
    var item = ITEMS[slug(f.name)];
    var card = document.createElement("article");
    card.className = "dish-card tilt";
    card.innerHTML =
      '<img src="' + f.img + '" alt="' + f.alt + '" loading="lazy" />' +
      '<div class="dish-body"><h3>' + f.name + '</h3><p class="dish-en">' + f.en + '</p>' +
      '<p class="desc">' + f.desc + '</p>' +
      '<div class="dish-foot"><span class="price">' + money(item.price) + '</span>' +
      '<button class="add-btn" type="button" data-add="' + item.id + '">Add to order</button></div></div>';
    fc.appendChild(card);
  });

  /* ---------------- render: menu ---------------- */
  var nav = $("menuNav"), catsEl = $("menuCats");
  var allChip = document.createElement("button");
  allChip.className = "chip"; allChip.type = "button"; allChip.textContent = "Todo";
  allChip.setAttribute("aria-pressed", "true");
  allChip.setAttribute("data-filter", "all");
  nav.appendChild(allChip);
  CATS.forEach(function (c) {
    var chip = document.createElement("button");
    chip.className = "chip"; chip.type = "button"; chip.textContent = c.label;
    chip.setAttribute("aria-pressed", "false");
    chip.setAttribute("data-filter", c.id);
    nav.appendChild(chip);

    var sec = document.createElement("div");
    sec.className = "menu-cat"; sec.id = "cat-" + c.id;
    var html = "<h3>" + c.label + "</h3>";
    if (c.note) html += '<p class="cat-note">' + c.note + "</p>";
    html += '<ul class="menu-list">';
    c.items.forEach(function (it) {
      var id = slug(it[0]);
      html += '<li class="menu-item"><img class="mi-thumb" src="assets/menu/' + id + '.jpg" alt="' + it[0] + '" loading="lazy" onerror="this.classList.add(\'off\')" /><div class="mi-main"><span class="mi-name">' + it[0] + "</span>" +
        (it[2] ? '<div class="mi-desc">' + it[2] + "</div>" : "") +
        '</div><span class="mi-price">' + money(it[1]) + "</span>" +
        '<button class="mi-add" type="button" data-add="' + id + '" aria-label="Add ' + it[0] + ' to order">+</button></li>';
    });
    html += "</ul>";
    sec.innerHTML = html;
    catsEl.appendChild(sec);
  });
  nav.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]"); if (!b) return;
    var f = b.getAttribute("data-filter");
    nav.querySelectorAll(".chip").forEach(function (ch) { ch.setAttribute("aria-pressed", ch === b ? "true" : "false"); });
    catsEl.querySelectorAll(".menu-cat").forEach(function (s) {
      s.style.display = (f === "all" || s.id === "cat-" + f) ? "" : "none";
    });
  });

  /* ---------------- 3D tilt on featured cards (fine pointers only) ---------------- */
  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
        card.style.transform = "perspective(800px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------------- cart ---------------- */
  var cart = {}; /* id -> qty */
  var orders = [];
  var STATUSES = ["Received", "In the kitchen", "Ready for pickup", "Picked up"];

  function cartQty() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }
  function cartTotal() { return Object.keys(cart).reduce(function (n, k) { return n + ITEMS[k].price * cart[k]; }, 0); }

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    syncCartBadge();
    if (btn) {
      var old = btn.textContent;
      btn.classList.add("added");
      btn.textContent = btn.classList.contains("mi-add") ? "✓" : "Added ✓";
      setTimeout(function () { btn.classList.remove("added"); btn.textContent = old; }, 1100);
    }
    toast(ITEMS[id].name + " added to your order");
    if (cartView === "cart") renderCart();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (b) addToCart(b.getAttribute("data-add"), b);
  });
  function syncCartBadge() {
    var n = cartQty(), badge = $("cartCount");
    badge.textContent = n;
    badge.classList.toggle("on", n > 0);
  }

  /* ---------------- drawers ---------------- */
  var scrim = $("scrim");
  function openDrawer(el) {
    closeDrawers();
    el.classList.add("on"); el.setAttribute("aria-hidden", "false");
    scrim.classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function closeDrawers() {
    document.querySelectorAll(".drawer").forEach(function (d) { d.classList.remove("on"); d.setAttribute("aria-hidden", "true"); });
    scrim.classList.remove("on");
    document.body.style.overflow = "";
  }
  scrim.addEventListener("click", closeDrawers);
  $("cartClose").addEventListener("click", closeDrawers);
  $("ordersClose").addEventListener("click", closeDrawers);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeDrawers(); closeModal();
    var d = $("dashboard");
    if (d.classList.contains("on")) { d.classList.remove("on"); d.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  });

  /* ---------------- cart views ---------------- */
  var cartView = "cart"; /* cart | checkout | confirm */
  var lastOrder = null;

  $("cartBtn").addEventListener("click", function () { cartView = "cart"; renderCart(); openDrawer($("cartDrawer")); });

  function renderCart() {
    var body = $("cartBody"), foot = $("cartFoot"), title = $("cartTitle");
    if (cartView === "checkout") { renderCheckout(body, foot, title); return; }
    if (cartView === "confirm" && lastOrder) { renderConfirm(body, foot, title); return; }
    title.textContent = "Your order";
    var ids = Object.keys(cart);
    if (!ids.length) {
      body.innerHTML = '<p class="empty-note">Your cart is empty.<br />Add a pupusa or two from the menu.</p>';
      foot.innerHTML = '<button class="wide-btn" type="button" id="browseBtn">Browse the menu</button>';
      $("browseBtn").addEventListener("click", function () { closeDrawers(); document.getElementById("menu").scrollIntoView(); });
      return;
    }
    var html = "";
    ids.forEach(function (id) {
      var it = ITEMS[id];
      html += '<div class="cart-line"><div class="cl-main"><div class="cl-name">' + it.name + '</div>' +
        '<div class="cl-unit">' + money(it.price) + ' each</div>' +
        '<span class="qty"><button type="button" data-dec="' + id + '" aria-label="One less">−</button><output>' + cart[id] + '</output><button type="button" data-inc="' + id + '" aria-label="One more">+</button></span></div>' +
        '<div class="cl-total">' + money(it.price * cart[id]) + "</div></div>";
    });
    body.innerHTML = html;
    foot.innerHTML =
      '<div class="totals"><div class="row"><span>Subtotal</span><span>' + money(cartTotal()) + '</span></div>' +
      '<div class="row grand"><span>Due at pickup</span><span>' + money(cartTotal()) + "</span></div></div>" +
      '<button class="wide-btn" type="button" id="toCheckout">Checkout for pickup</button>' +
      '<p style="color:var(--muted);font-size:13px;margin:10px 0 0;text-align:center">Pay at the counter when you pick up.</p>';
    body.querySelectorAll("[data-inc]").forEach(function (b) { b.addEventListener("click", function () { cart[b.getAttribute("data-inc")]++; syncCartBadge(); renderCart(); }); });
    body.querySelectorAll("[data-dec]").forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-dec"); cart[id]--; if (cart[id] <= 0) delete cart[id]; syncCartBadge(); renderCart(); }); });
    $("toCheckout").addEventListener("click", function () { cartView = "checkout"; renderCart(); });
  }

  function renderCheckout(body, foot, title) {
    title.textContent = "Pickup details";
    body.innerHTML =
      '<form id="coForm" novalidate>' +
      '<div class="field"><label for="coName">Your name</label><input id="coName" type="text" autocomplete="name" placeholder="Name for the order" /></div>' +
      '<div class="field"><label for="coPhone">Phone</label><input id="coPhone" type="tel" autocomplete="tel" placeholder="(323) 555-0100" /><p class="hint">We call this number if there is a question about your order.</p></div>' +
      '<div class="field"><label for="coTime">Pickup time</label><select id="coTime">' +
      '<option value="As soon as possible">As soon as possible</option>' +
      '<option value="In 30 minutes">In 30 minutes</option>' +
      '<option value="In 1 hour">In 1 hour</option>' +
      '<option value="In 2 hours">In 2 hours</option></select></div>' +
      '<div class="field"><label for="coNotes">Notes for the kitchen (optional)</label><textarea id="coNotes" placeholder="Extra curtido, salsa on the side…"></textarea></div>' +
      '<p class="form-error" id="coError"></p></form>';
    foot.innerHTML =
      '<div class="totals"><div class="row grand"><span>Due at pickup</span><span>' + money(cartTotal()) + "</span></div></div>" +
      '<button class="wide-btn" type="button" id="placeOrder">Place order · ' + money(cartTotal()) + '</button>' +
      '<button class="ghost-btn" type="button" id="backToCart">Back to cart</button>';
    $("backToCart").addEventListener("click", function () { cartView = "cart"; renderCart(); });
    $("placeOrder").addEventListener("click", placeOrder);
    /* Pressing Enter inside a field must place the order the same way —
       never submit the form and reload the page (which would lose the cart). */
    $("coForm").addEventListener("submit", function (e) { e.preventDefault(); placeOrder(); });
  }

  function placeOrder() {
    var name = $("coName").value.trim();
    var phone = $("coPhone").value.trim();
    var err = $("coError");
    if (!name) { err.textContent = "Please add the name for the order."; err.style.display = "block"; return; }
    if (phone.replace(/\D/g, "").length < 7) { err.textContent = "Please add a phone number we can reach."; err.style.display = "block"; return; }
    var ref = "SG-" + Math.floor(1000 + Math.random() * 9000);
    var items = Object.keys(cart).map(function (id) { return { id: id, name: ITEMS[id].name, price: ITEMS[id].price, qty: cart[id] }; });
    lastOrder = {
      ref: ref, name: name, phone: phone, time: $("coTime").value,
      notes: $("coNotes").value.trim(), items: items, total: cartTotal(),
      placedAt: Date.now(), manualStep: 0
    };
    orders.unshift(lastOrder);
    cart = {}; syncCartBadge();
    cartView = "confirm";
    renderCart();
    renderOrders();
  }

  function orderStatus(o) {
    var elapsedSteps = Math.min(3, Math.floor((Date.now() - o.placedAt) / 50000));
    return Math.max(elapsedSteps, o.manualStep);
  }
  function stepsHtml(o) {
    var s = orderStatus(o);
    var html = '<ul class="status-steps">';
    STATUSES.forEach(function (label, i) {
      var cls = i < s ? "done" : (i === s ? (s === 3 ? "done" : "now") : "");
      html += '<li class="' + cls + '"><span class="dot">' + (i < s || s === 3 && i === 3 ? "✓" : "") + "</span>" + label + "</li>";
    });
    return html + "</ul>";
  }

  function renderConfirm(body, foot, title) {
    var o = lastOrder;
    title.textContent = "Order confirmed";
    var lines = o.items.map(function (i) { return i.qty + " × " + i.name; }).join("<br />");
    body.innerHTML =
      '<div class="confirm-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></div>' +
      '<p style="text-align:center;color:var(--ink-2);margin:0">Thank you, ' + o.name.split(" ")[0] + '. Your order is with the kitchen.</p>' +
      '<p class="ref-code">' + o.ref + "</p>" +
      '<p style="text-align:center;color:var(--muted);font-size:14px;margin:4px 0 0">Pickup: ' + o.time + " · 5011 S Western Ave<br />" + lines + "<br /><b style='color:var(--ink)'>" + money(o.total) + " due at pickup</b></p>" +
      '<div id="confirmSteps">' + stepsHtml(o) + "</div>" +
      '<p style="color:var(--muted);font-size:13.5px;text-align:center">Give your name and reference <b style="color:var(--ink)">' + o.ref + "</b> at the counter.</p>";
    foot.innerHTML =
      '<button class="wide-btn" type="button" id="confirmOrders">Track it in My Orders</button>' +
      '<button class="ghost-btn" type="button" id="confirmClose">Back to the menu</button>';
    $("confirmOrders").addEventListener("click", function () { openDrawer($("ordersDrawer")); renderOrders(); });
    $("confirmClose").addEventListener("click", closeDrawers);
  }

  /* ---------------- my orders ---------------- */
  function orderCard(o, forDash) {
    var s = orderStatus(o);
    var pillCls = s === 2 ? "pill ready" : (s === 3 ? "pill" : "pill live");
    var items = o.items.map(function (i) { return "<li>" + i.qty + " × " + i.name + " — " + money(i.price * i.qty) + "</li>"; }).join("");
    var html = '<article class="order-card"><div class="oc-head"><span class="oc-ref">' + o.ref + '</span>' +
      '<span class="' + pillCls + '">' + STATUSES[s] + "</span></div>" +
      "<ul>" + items + "</ul>" +
      '<div class="oc-meta">' + o.name + " · " + o.phone + " · Pickup: " + o.time + " · Total " + money(o.total) + " due at pickup" +
      (o.notes ? "<br />Note: " + o.notes : "") + "</div>";
    if (!forDash) html += stepsHtml(o);
    if (forDash && s < 3) html += '<button class="advance-btn" type="button" data-advance="' + o.ref + '">Move to: ' + STATUSES[s + 1] + "</button>";
    return html + "</article>";
  }
  function renderOrders() {
    var body = $("ordersBody");
    body.innerHTML = orders.length
      ? orders.map(function (o) { return orderCard(o, false); }).join("")
      : '<p class="empty-note">No orders yet in this visit.<br />Your pickup orders will show up here with live status.</p>';
  }
  $("myOrdersBtn").addEventListener("click", function () { renderOrders(); openDrawer($("ordersDrawer")); });
  $("footOrders").addEventListener("click", function (e) { e.preventDefault(); renderOrders(); openDrawer($("ordersDrawer")); });

  /* live status ticker */
  setInterval(function () {
    if ($("ordersDrawer").classList.contains("on")) renderOrders();
    if ($("cartDrawer").classList.contains("on") && cartView === "confirm" && lastOrder) {
      var el = $("confirmSteps"); if (el) el.innerHTML = stepsHtml(lastOrder);
    }
    if ($("dashboard").classList.contains("on")) renderDash();
  }, 5000);

  /* ---------------- owner sign-in & dashboard ---------------- */
  var OWNER_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";
  function sha256(str) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  var modal = $("ownerModal");
  function openModal() { modal.classList.add("on"); modal.setAttribute("aria-hidden", "false"); scrim.classList.add("on"); setTimeout(function () { $("ownerCode").focus(); }, 60); }
  function closeModal() { modal.classList.remove("on"); modal.setAttribute("aria-hidden", "true"); if (!document.querySelector(".drawer.on")) scrim.classList.remove("on"); $("ownerError").style.display = "none"; $("ownerCode").value = ""; }
  $("ownerSignIn").addEventListener("click", openModal);
  $("ownerCancel").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  $("ownerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    sha256($("ownerCode").value).then(function (h) {
      if (h === OWNER_HASH) { closeModal(); openDash(); }
      else { $("ownerError").style.display = "block"; }
    });
  });

  function openDash() {
    var d = $("dashboard");
    d.classList.add("on"); d.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderDash();
  }
  $("dashClose").addEventListener("click", function () {
    var d = $("dashboard");
    d.classList.remove("on"); d.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });

  function renderDash() {
    var active = orders.filter(function (o) { return orderStatus(o) < 3; }).length;
    var sales = orders.reduce(function (n, o) { return n + o.total; }, 0);
    $("statOrders").textContent = orders.length;
    $("statActive").textContent = active;
    $("statSales").textContent = money(sales);
    var box = $("dashOrders");
    box.innerHTML = orders.length
      ? orders.map(function (o) { return orderCard(o, true); }).join("")
      : '<p class="empty-note">No orders have come in yet this session. Orders placed on this site appear here.</p>';
    box.querySelectorAll("[data-advance]").forEach(function (b) {
      b.addEventListener("click", function () {
        var o = orders.filter(function (x) { return x.ref === b.getAttribute("data-advance"); })[0];
        if (o) { o.manualStep = Math.min(3, orderStatus(o) + 1); renderDash(); renderOrders(); }
      });
    });
  }

  $("changeCodeForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("changeError"), ok = $("changeOk");
    err.style.display = "none"; ok.style.display = "none";
    var cur = $("currentCode").value, next = $("newCode").value;
    sha256(cur).then(function (h) {
      if (h !== OWNER_HASH) { err.textContent = "The current code does not match."; err.style.display = "block"; return; }
      if (next.length < 4) { err.textContent = "The new code needs at least 4 characters."; err.style.display = "block"; return; }
      sha256(next).then(function (h2) {
        OWNER_HASH = h2;
        ok.style.display = "block";
        $("currentCode").value = ""; $("newCode").value = "";
        toast("Owner access code changed");
      });
    });
  });

  syncCartBadge();
})();
