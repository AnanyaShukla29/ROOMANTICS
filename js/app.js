/* ============================================================
   roomantic — app
   ============================================================ */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const TYPE_NAME = { poster: "poster", flag: "flag", mirror: "mirror", incense: "incense cigarettes" };
  const FREE_SHIP = 499, SHIP_FEE = 49;
  const SIZES = {
    poster: [{ k: "A4", add: 0 }, { k: "A3", add: 100 }],
    flag: [{ k: "90×60 cm", add: 0 }, { k: "150×100 cm", add: 200 }]
  };
  const BUNDLE = { id: "kit", name: "Hostel Glow-Up Kit", price: 799, mrp: 1326 };

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("roomantic:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("roomantic:" + k, JSON.stringify(v)); } catch { } }
  };

  const state = {
    cart: store.get("cart", []),          // [{key, id, size, qty}]
    wish: new Set(store.get("wish", [])),
    coupon: store.get("coupon", null),
    vibe: store.get("vibe", "dreamy"),
    filter: { group: "all", value: null },
    q: "", max: 1500, sort: "featured"
  };

  /* ============================================================
     VIBE / THEME
     ============================================================ */
  function setVibe(v, announce) {
    state.vibe = v;
    document.documentElement.dataset.vibe = v;
    $$(".vibe-dot").forEach(d => d.classList.toggle("active", d.dataset.vibe === v));
    store.set("vibe", v);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#FBF6F1";
    if (announce) toast(`vibe switched to <b>${VIBES[v].name}</b>`, "✦");
  }
  $$(".vibe-dot").forEach(d => d.addEventListener("click", () => setVibe(d.dataset.vibe, true)));
  setVibe(state.vibe);

  /* ============================================================
     HERO COLLAGE
     ============================================================ */
  function buildCollage() {
    const el = $("#collage");
    const items = [
      { id: "p1", cls: "", style: "width:42%;left:4%;top:4%;", r: -6, d: 0.6, cap: "golden hour" },
      { id: "f2", cls: "polaroid--flag", style: "width:62%;right:-2%;top:0;", r: 4, d: 0.3 },
      { id: "p2", cls: "", style: "width:36%;right:6%;top:34%;", r: 7, d: 0.9, cap: "3am thoughts" },
      { id: "m1", cls: "polaroid--mirror", style: "width:36%;left:34%;top:50%;", r: -3, d: 0.45 },
      { id: "p7", cls: "", style: "width:30%;right:2%;bottom:-2%;", r: -4, d: 0.75, cap: "player 1" }
    ];
    el.innerHTML = `<div class="vinyl-wrap"><div class="vinyl"><img src="images/logo.png" alt="" /></div></div>` + items.map(it => `
      <figure class="polaroid ${it.cls}" data-depth="${it.d}" data-rot="${it.r}" data-id="${it.id}"
        style="${it.style}transform:rotate(${it.r}deg)">
        ${Art.render(byId(it.id))}${it.cap ? `<figcaption>${it.cap}</figcaption>` : ""}
      </figure>`).join("") +
      `<div class="float-tag" style="left:48%;top:30%"><i>♡</i>student fav</div>
       <div class="float-tag" style="left:-4%;top:40%;animation-delay:-2s"><i>₹</i>from 199</div>`;
    $$(".polaroid", el).forEach(f => f.addEventListener("click", () => openQuick(f.dataset.id)));

    if (matchMedia("(hover: hover)").matches) {
      const hero = $(".hero");
      hero.addEventListener("mousemove", e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        $$(".polaroid", el).forEach(f => {
          const d = +f.dataset.depth;
          f.style.transform = `translate(${x * 40 * d}px, ${y * 40 * d}px) rotate(${+f.dataset.rot + x * 6 * d}deg)`;
        });
      });
      hero.addEventListener("mouseleave", () => $$(".polaroid", el).forEach(f => f.style.transform = `rotate(${f.dataset.rot}deg)`));
    }
  }

  /* ============================================================
     CATEGORY SECTIONS
     ============================================================ */
  const count = (group, key) => PRODUCTS.filter(p => match(p, group, key)).length;
  const arrow = `<span class="arrow">→</span>`;

  function buildCategories() {
    const reps = { poster: "lv2", flag: "bf2", mirror: "bm1", incense: "i2" };
    $("#productCats").innerHTML = CATEGORIES.product.map((c, i) => `
      <a href="#shop" class="pcat reveal" style="--c:${c.tint};--d:${i * 80}ms" data-filter="product:${c.key}">
        <span class="pcat__num">0${i + 1} · ${count("product", c.key)} items</span>
        <div class="pcat__art">${Art.render(byId(reps[c.key]))}</div>
        <div class="pcat__foot"><div><h3>${c.name}</h3><p>${c.blurb}</p></div>${arrow}</div>
      </a>`).join("");

    $("#spaceCats").innerHTML = CATEGORIES.space.map((c, i) => `
      <a href="#shop" class="scat reveal" style="--d:${i * 100}ms" data-filter="space:${c.key}">
        ${Art.scene(c.scene)}
        <div class="scat__info"><div><h3>${c.name}</h3><p>${c.blurb} · ${count("space", c.key)} pieces</p></div>${arrow}</div>
      </a>`).join("");

    $("#cornerCats").innerHTML = CATEGORIES.corner.map((c, i) => {
      const picks = PRODUCTS.filter(p => p.corners.includes(c.key)).sort((a, b) => b.rating - a.rating).slice(0, 3);
      return `
      <a href="#shop" class="ccat reveal" style="--c:${c.tint};--d:${i * 80}ms" data-filter="corner:${c.key}">
        <span class="ccat__emoji">${c.emoji}</span>
        <div class="ccat__stack">${picks.map(p => `<div>${Art.render(p)}</div>`).join("")}</div>
        <div class="ccat__foot"><div><h3>${c.name}</h3><p>${c.blurb} · ${count("corner", c.key)} items</p></div>${arrow}</div>
      </a>`;
    }).join("");

    $$("[data-scroll]").forEach(b => b.addEventListener("click", () =>
      $("#cornerCats").scrollBy({ left: +b.dataset.scroll * 300, behavior: "smooth" })));
  }

  /* ============================================================
     SHOP: FILTERS + GRID
     ============================================================ */
  function match(p, group, key) {
    if (group === "all" || !key) return true;
    if (group === "product") return p.type === key;
    if (group === "space") return p.spaces.includes(key);
    if (group === "corner") return p.corners.includes(key);
    return true;
  }

  function buildFilters() {
    const g = (label, group, list) => `
      <div class="fgroup"><span class="fgroup__label">${label}</span>
        ${list.map(c => `<button class="chip" data-chip="${group}:${c.key}">${c.name}</button>`).join("")}
      </div>`;
    $("#filterGroups").innerHTML = `
      <div class="fgroup"><button class="chip active" data-chip="all:">All</button></div>
      ${g("product", "product", CATEGORIES.product)}
      ${g("space", "space", CATEGORIES.space)}
      ${g("corner", "corner", CATEGORIES.corner)}`;
    $$("[data-chip]").forEach(ch => ch.addEventListener("click", () => {
      const [group, value] = ch.dataset.chip.split(":");
      applyFilter(group, value || null, false);
    }));
    $("#shopSearch").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
    $("#priceRange").addEventListener("input", e => { state.max = +e.target.value; $("#priceVal").textContent = state.max; renderGrid(); });
    $("#sortSel").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
    $("#resetFilters").addEventListener("click", resetFilters);
  }

  function resetFilters() {
    state.q = ""; state.max = 1500; state.sort = "featured";
    $("#shopSearch").value = ""; $("#priceRange").value = 1500; $("#priceVal").textContent = 1500; $("#sortSel").value = "featured";
    applyFilter("all", null, false);
  }

  function applyFilter(group, value, scroll = true) {
    state.filter = { group, value };
    $$("[data-chip]").forEach(c => c.classList.toggle("active", c.dataset.chip === `${group}:${value || ""}`));
    renderGrid();
    if (scroll) $("#shop").scrollIntoView({ behavior: "smooth" });
  }

  // any [data-filter] link anywhere on the page
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-filter]");
    if (!a) return;
    e.preventDefault();
    const [g, v] = a.dataset.filter.split(":");
    closeNav();
    applyFilter(g, v);
  });

  function filtered() {
    const { group, value } = state.filter;
    let list = PRODUCTS.filter(p => match(p, group, value) && p.price <= state.max);
    if (state.q) list = list.filter(p => haystack(p).includes(state.q));
    const s = state.sort;
    if (s === "low") list.sort((a, b) => a.price - b.price);
    else if (s === "high") list.sort((a, b) => b.price - a.price);
    else if (s === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (s === "new") list.sort((a, b) => (b.tag === "new") - (a.tag === "new"));
    else if (group === "space") {
      // a space's own collection first, real-photo products ahead of illustrated ones
      const score = p => (p.spaces[0] === value ? 2 : 0) + (p.img ? 1 : 0);
      list.sort((a, b) => score(b) - score(a));
    }
    return list;
  }
  const haystack = p => [p.name, p.type, TYPE_NAME[p.type], p.desc, p.vibe, p.scent, p.line, ...(p.text || []), ...p.spaces, ...p.corners].join(" ").toLowerCase();

  const heartSvg = `<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>`;
  const hot = t => ["bestseller", "trending"].includes(t);

  function cardHTML(p, i) {
    return `
    <article class="card" style="animation-delay:${Math.min(i, 12) * 45}ms" data-id="${p.id}">
      <div class="card__media" data-quick="${p.id}">
        ${Art.render(p)}
        ${p.tag ? `<span class="card__tag ${hot(p.tag) ? "card__tag--hot" : ""}">${p.tag}</span>` : ""}
        <button class="heart ${state.wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">${heartSvg}</button>
        <button class="card__plus" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button>
        <div class="card__quick">
          <button class="btn" data-add="${p.id}">add to bag</button>
          <button class="btn btn--ghost" data-quick="${p.id}" aria-label="Quick view">👁</button>
        </div>
      </div>
      <div class="card__body">
        <div>
          <p class="card__type">${TYPE_NAME[p.type]}</p>
          <h3 class="card__name" data-quick="${p.id}">${p.name}</h3>
          <p class="card__rating"><b>★</b> ${p.rating} <span>(${p.reviews})</span></p>
        </div>
        <div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s></div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const list = filtered();
    $("#productGrid").innerHTML = list.map(cardHTML).join("");
    $("#emptyState").hidden = list.length > 0;
    const { group, value } = state.filter;
    const label = group === "all" ? "everything" : (CATEGORIES[group].find(c => c.key === value) || {}).name;
    $("#resultsLine").innerHTML = `showing <b>${list.length}</b> ${list.length === 1 ? "piece" : "pieces"} in <b>${label}</b>${state.q ? ` matching “${escapeHTML(state.q)}”` : ""}`;
  }

  /* delegated card actions (grid, quiz, search, gallery, collage) */
  document.addEventListener("click", e => {
    const w = e.target.closest("[data-wish]");
    if (w) { e.stopPropagation(); toggleWish(w.dataset.wish, w); return; }
    const a = e.target.closest("[data-add]");
    if (a) { e.stopPropagation(); addToCart(a.dataset.add, null, 1, a); return; }
    const q = e.target.closest("[data-quick]");
    if (q) { openQuick(q.dataset.quick); }
  });

  /* ============================================================
     WISHLIST
     ============================================================ */
  function toggleWish(id, btn) {
    const p = byId(id);
    if (state.wish.has(id)) { state.wish.delete(id); toast(`removed from wishlist`, "♡"); }
    else { state.wish.add(id); toast(`<b>${p.name}</b> saved to wishlist`, "♥"); }
    store.set("wish", [...state.wish]);
    $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle("on", state.wish.has(id)); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
    renderWish();
  }
  function renderWish() {
    const n = state.wish.size;
    const b = $("#wishCount"); b.textContent = n; b.classList.toggle("show", n > 0);
    const items = [...state.wish].map(byId).filter(Boolean);
    $("#wishItems").innerHTML = items.length ? items.map(p => `
      <div class="citem">
        <div class="citem__img" data-quick="${p.id}">${Art.render(p)}</div>
        <div><p class="citem__name">${p.name}</p><p class="citem__meta">${TYPE_NAME[p.type]} · ${inr(p.price)}</p>
          <button class="btn btn--sm" data-add="${p.id}">add to bag</button></div>
        <div class="citem__right"><button class="remove" data-wish="${p.id}">remove</button></div>
      </div>`).join("")
      : `<div class="drawer__empty"><p class="hand">no crushes yet ♡</p><p class="muted">tap the heart on anything you love.</p><a href="#shop" class="btn btn--ghost" data-closeall>browse the shop</a></div>`;
  }

  /* ============================================================
     CART
     ============================================================ */
  const unitPrice = (id, size) => {
    if (id === BUNDLE.id) return BUNDLE.price;
    const p = byId(id), s = (SIZES[p.type] || []).find(x => x.k === size);
    return p.price + (s ? s.add : 0);
  };
  const itemName = id => id === BUNDLE.id ? BUNDLE.name : byId(id).name;

  function addToCart(id, size, qty = 1, fromEl) {
    const p = id === BUNDLE.id ? null : byId(id);
    if (p && !size && SIZES[p.type]) size = SIZES[p.type][0].k;
    const key = id + "|" + (size || "");
    const line = state.cart.find(l => l.key === key);
    if (line) line.qty += qty; else state.cart.push({ key, id, size, qty });
    saveCart();
    if (fromEl) flyToCart(fromEl);
    toast(`<b>${itemName(id)}</b> added to bag`, "✓");
  }
  function saveCart() { store.set("cart", state.cart); renderCart(); }

  function totals() {
    const sub = state.cart.reduce((s, l) => s + unitPrice(l.id, l.size) * l.qty, 0);
    const mrp = state.cart.reduce((s, l) => s + (l.id === BUNDLE.id ? BUNDLE.mrp : byId(l.id).mrp + (unitPrice(l.id, l.size) - byId(l.id).price)) * l.qty, 0);
    const disc = state.coupon === "ROOMIE15" ? sub * 0.15 : 0;
    const ship = sub === 0 || sub >= FREE_SHIP ? 0 : SHIP_FEE;
    return { sub, mrp, disc, ship, total: sub - disc + ship, count: state.cart.reduce((s, l) => s + l.qty, 0) };
  }

  function renderCart() {
    const t = totals();
    const b = $("#cartCount"); b.textContent = t.count; b.classList.toggle("show", t.count > 0);
    b.classList.remove("bump"); void b.offsetWidth; if (t.count) b.classList.add("bump");
    $("#bagCountTxt").textContent = t.count ? `(${t.count})` : "";

    const left = Math.max(0, FREE_SHIP - t.sub);
    $("#shipMsg").innerHTML = t.sub === 0 ? `add ${inr(FREE_SHIP)} for <b>free shipping</b> ✦`
      : left > 0 ? `you're <b>${inr(left)}</b> away from free shipping!` : `yay! you've unlocked <b>free shipping</b> 🎉`;
    $("#shipBar").style.width = Math.min(100, (t.sub / FREE_SHIP) * 100) + "%";

    $("#cartItems").innerHTML = state.cart.length ? state.cart.map(l => {
      const isKit = l.id === BUNDLE.id;
      const art = isKit ? Art.render(byId("f1")) : Art.render(byId(l.id));
      const meta = isKit ? "bundle · 4 posters + flag + incense" : `${TYPE_NAME[byId(l.id).type]}${l.size ? " · " + l.size : ""}`;
      return `
      <div class="citem">
        <div class="citem__img">${art}</div>
        <div><p class="citem__name">${itemName(l.id)}</p><p class="citem__meta">${meta}</p>
          <div class="qty"><button data-dec="${l.key}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${l.key}" aria-label="Increase">+</button></div>
        </div>
        <div class="citem__right"><b>${inr(unitPrice(l.id, l.size) * l.qty)}</b><button class="remove" data-rm="${l.key}">remove</button></div>
      </div>`;
    }).join("")
      : `<div class="drawer__empty"><p class="hand">your bag is feeling lonely</p><p class="muted">your walls deserve better. go fill this up ✦</p><a href="#shop" class="btn btn--ghost" data-closeall>start shopping</a></div>`;

    $("#totals").innerHTML = `
      <div><span>subtotal</span><span>${inr(t.sub)}</span></div>
      ${t.mrp > t.sub ? `<div class="save"><span>you save (vs MRP)</span><span>−${inr(t.mrp - t.sub)}</span></div>` : ""}
      ${t.disc ? `<div class="save"><span>ROOMIE15 (15% off)</span><span>−${inr(t.disc)}</span></div>` : ""}
      <div><span>shipping</span><span>${t.ship ? inr(t.ship) : "free"}</span></div>
      <div class="grand"><span>total</span><span>${inr(t.total)}</span></div>`;
    $("#checkout").disabled = !state.cart.length;
    $("#checkout").style.opacity = state.cart.length ? 1 : .5;
    if (state.coupon) $("#couponIn").value = state.coupon;
  }

  $("#cartItems").addEventListener("click", e => {
    const k = e.target.dataset.inc || e.target.dataset.dec || e.target.dataset.rm;
    if (!k) return;
    const l = state.cart.find(x => x.key === k);
    if (e.target.dataset.inc) l.qty++;
    else if (e.target.dataset.dec) l.qty--;
    if (e.target.dataset.rm || l.qty <= 0) state.cart = state.cart.filter(x => x.key !== k);
    saveCart();
  });

  $("#couponForm").addEventListener("submit", e => {
    e.preventDefault();
    const c = $("#couponIn").value.trim().toUpperCase();
    if (c === "ROOMIE15") { state.coupon = c; store.set("coupon", c); toast("coupon applied — 15% off!", "🎉"); }
    else { state.coupon = null; store.set("coupon", null); toast("hmm, that code doesn't work", "✕"); }
    renderCart();
  });

  $("#checkout").addEventListener("click", () => {
    if (!state.cart.length) return;
    const t = totals();
    toast(`order placed! ${inr(t.total)} · your room glow-up is on its way 💌`, "✦");
    burst($("#cartDrawer"));
    state.cart = []; state.coupon = null; store.set("coupon", null); $("#couponIn").value = "";
    saveCart();
  });

  $("#addBundle").addEventListener("click", e => addToCart(BUNDLE.id, null, 1, e.currentTarget));

  function flyToCart(el) {
    const from = el.getBoundingClientRect(), to = $("#openCart").getBoundingClientRect();
    const dot = document.createElement("div");
    dot.className = "fly";
    dot.style.left = from.left + from.width / 2 + "px";
    dot.style.top = from.top + from.height / 2 + "px";
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${to.left - from.left - from.width / 2 + 12}px, ${to.top - from.top - from.height / 2 + 12}px) scale(.4)`;
      dot.style.opacity = ".3";
    });
    setTimeout(() => dot.remove(), 850);
  }

  /* ============================================================
     QUICK VIEW
     ============================================================ */
  function openQuick(id) {
    const p = byId(id); if (!p) return;
    const sizes = SIZES[p.type];
    let size = sizes ? sizes[0].k : null, qty = 1;
    const tags = [...p.spaces.map(s => CATEGORIES.space.find(c => c.key === s).name), ...p.corners.map(s => CATEGORIES.corner.find(c => c.key === s).name)];
    const off = Math.round((1 - p.price / p.mrp) * 100);
    $("#qvBox").innerHTML = `
      <button class="icon-btn qv__close" data-close aria-label="Close">✕</button>
      <div class="qv__media">${Art.render(p)}</div>
      <div class="qv__body">
        <p class="eyebrow" style="margin:0">${TYPE_NAME[p.type]} · ${VIBES[p.vibe].name}</p>
        <h3>${p.name}</h3>
        <p class="card__rating"><b>★★★★★</b> ${p.rating} · ${p.reviews} reviews</p>
        <div class="qv__price"><b id="qvPrice">${inr(p.price)}</b><s>${inr(p.mrp)}</s><span class="pill">${off}% off</span></div>
        <p class="muted">${p.desc}</p>
        ${sizes ? `<p class="opt-label">size</p><div class="sizes">${sizes.map((s, i) => `<button class="${i ? "" : "active"}" data-size="${s.k}">${s.k}${s.add ? ` <small>+${inr(s.add)}</small>` : ""}</button>`).join("")}</div>` : ""}
        <div class="qv__tags">${tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="qv__actions">
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span id="qvQty">1</span><button data-q="1" aria-label="Increase">+</button></div>
          <button class="btn" id="qvAdd">add to bag</button>
          <button class="heart ${state.wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" style="position:static" aria-label="Wishlist">${heartSvg}</button>
        </div>
        <div class="qv__note">
          <span>🩹 damage-free mounting included</span><span>📦 dispatched within 24h · COD available</span>
          ${p.type === "incense" ? "<span>🌿 100% tobacco & nicotine free — for aroma only</span>" : ""}
        </div>
      </div>`;
    const box = $("#qvBox");
    $$("[data-size]", box).forEach(b => b.addEventListener("click", () => {
      size = b.dataset.size;
      $$("[data-size]", box).forEach(x => x.classList.toggle("active", x === b));
      $("#qvPrice").textContent = inr(unitPrice(p.id, size));
    }));
    $$("[data-q]", box).forEach(b => b.addEventListener("click", () => {
      qty = Math.max(1, qty + +b.dataset.q); $("#qvQty").textContent = qty;
    }));
    $("#qvAdd").addEventListener("click", e => { addToCart(p.id, size, qty, e.currentTarget); closeAll(); setTimeout(() => open("cart"), 350); });
    open("quick");
  }

  /* ============================================================
     OVERLAYS
     ============================================================ */
  const panels = { cart: "#cartDrawer", wish: "#wishDrawer", quick: "#quickView", search: "#searchOv" };

  /* phone Back button closes the open overlay instead of leaving the site */
  let historyPushed = false, pendingBack = false;
  try { history.scrollRestoration = "manual"; } catch { }
  function overlayOpened() {
    if (historyPushed) return;
    try { history.pushState({ roomanticOverlay: 1 }, ""); historyPushed = true; } catch { }
  }
  function overlayClosed() {
    const anyOpen = nav.classList.contains("open") || Object.values(panels).some(s => $(s).classList.contains("open"));
    if (historyPushed && !anyOpen) {
      historyPushed = false; pendingBack = true;
      try { history.back(); } catch { pendingBack = false; }
    }
  }
  let afterPop = null; // work to run once our history.back() has landed
  addEventListener("popstate", () => {
    if (historyPushed) { historyPushed = false; closeAll(); }
    pendingBack = false;
    if (afterPop) { const f = afterPop; afterPop = null; setTimeout(f, 30); }
  });
  // scroll to an in-page section after overlays close (avoids racing history.back with hash links)
  function goTo(hash) {
    const t = hash && hash.length > 1 && document.querySelector(hash);
    if (!t) return;
    const go = () => t.scrollIntoView({ behavior: "smooth" });
    if (pendingBack) { afterPop = go; setTimeout(() => { if (afterPop === go) { afterPop = null; go(); } }, 600); }
    else setTimeout(go, 30);
  }

  function open(name) {
    closeAll(true);
    overlayOpened();
    const el = $(panels[name]);
    el.classList.add("open"); el.setAttribute("aria-hidden", "false");
    if (name !== "search") $("#scrim").classList.add("show");
    document.body.classList.add("lock");
    if (name === "search") setTimeout(() => $("#globalSearch").focus(), 100);
  }
  function closeAll(silent) {
    Object.values(panels).forEach(s => { const el = $(s); el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); });
    $("#scrim").classList.remove("show");
    if (!silent) document.body.classList.remove("lock");
    closeNav(silent);
    if (!silent) overlayClosed();
  }
  $("#openCart").addEventListener("click", () => open("cart"));
  $("#openWish").addEventListener("click", () => open("wish"));
  $("#openSearch").addEventListener("click", () => open("search"));
  $("#scrim").addEventListener("click", () => closeAll());
  $("#quickView").addEventListener("click", e => { if (e.target.id === "quickView") closeAll(); });
  document.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) closeAll();
    const ca = e.target.closest("[data-closeall]");
    if (ca) { e.preventDefault(); closeAll(); goTo(ca.getAttribute("href")); }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAll();
    if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open("search"); }
  });

  /* search overlay */
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    const list = q ? PRODUCTS.filter(p => haystack(p).includes(q)) : PRODUCTS.filter(p => hot(p.tag));
    $("#searchResults").innerHTML = (list.length ? list : []).map((p, i) => `
      <div class="sres" data-quick="${p.id}" style="animation-delay:${i * 30}ms">
        <div class="sres__img">${Art.render(p)}</div><p>${p.name}</p><span>${TYPE_NAME[p.type]} · ${inr(p.price)}</span>
      </div>`).join("") || `<p class="hand" style="font-size:1.8rem">no matches… try “moon” or “coffee”</p>`;
  }
  $("#globalSearch").addEventListener("input", e => renderSearch(e.target.value));
  $$(".search-ov__tags button").forEach(b => b.addEventListener("click", () => { $("#globalSearch").value = b.textContent; renderSearch(b.textContent); }));
  $("#searchResults").addEventListener("click", () => { /* openQuick handled globally; it closes search via open() */ });

  /* mobile nav */
  const nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", () => {
    if (nav.classList.contains("open")) return closeNav();
    nav.classList.add("open"); burger.classList.add("open"); $("#header").classList.add("nav-open");
    burger.setAttribute("aria-label", "Close menu");
    $("#scrim").classList.add("show"); document.body.classList.add("lock");
    overlayOpened();
  });
  function closeNav(silent) {
    if (!nav.classList.contains("open")) return;
    nav.classList.remove("open"); burger.classList.remove("open"); $("#header").classList.remove("nav-open");
    burger.setAttribute("aria-label", "Open menu");
    const panelOpen = Object.values(panels).some(s => $(s).classList.contains("open"));
    if (!panelOpen) { $("#scrim").classList.remove("show"); document.body.classList.remove("lock"); if (!silent) overlayClosed(); }
  }
  $(".has-mega > .nav__link").addEventListener("click", e => { if (innerWidth <= 960) e.currentTarget.parentElement.classList.toggle("open"); });
  $$(".nav > a.nav__link").forEach(a => a.addEventListener("click", e => {
    if (!nav.classList.contains("open")) return; // desktop: normal anchor jump
    e.preventDefault(); closeAll(); goTo(a.getAttribute("href"));
  }));

  /* ============================================================
     BUNDLE + COUNTDOWN
     ============================================================ */
  function buildBundle() {
    const ids = [["p1", "left:4%;top:6%;transform:rotate(-8deg)"], ["p8", "left:30%;top:0;z-index:2"], ["p2", "right:4%;top:8%;transform:rotate(8deg)"],
                 ["f1", "left:6%;bottom:2%;width:60%;z-index:3"], ["i2", "right:8%;bottom:0;width:28%;z-index:4"]];
    $("#bundleArt").innerHTML = ids.map(([id, st]) => `<div style="${st}">${Art.render(byId(id))}</div>`).join("");

    let end = store.get("kitEnd", 0);
    if (!end || end < Date.now()) { end = Date.now() + (2 * 86400 + 13 * 3600 + 27 * 60) * 1000; store.set("kitEnd", end); }
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const parts = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.entries(parts).forEach(([k, v]) => $(`[data-cd="${k}"]`).textContent = String(v).padStart(2, "0"));
    };
    tick(); setInterval(tick, 1000);
  }

  /* ============================================================
     QUIZ
     ============================================================ */
  let qi = 0, answers = [];
  function renderQuiz() {
    const card = $("#quizCard");
    if (qi < QUIZ.length) {
      const q = QUIZ[qi];
      card.innerHTML = `
        <div class="quiz__progress">${QUIZ.map((_, i) => `<span class="${i < qi ? "done" : ""}"></span>`).join("")}</div>
        <div class="quiz__anim">
          <p class="quiz__step">question ${qi + 1} of ${QUIZ.length}</p>
          <p class="quiz__q">${q.q}</p>
          <div class="quiz__opts">${q.a.map(a => `<button class="quiz__opt" data-v="${a.v}">${a.t}</button>`).join("")}</div>
        </div>`;
      $$(".quiz__opt", card).forEach(b => b.addEventListener("click", () => { answers.push(b.dataset.v); qi++; renderQuiz(); }));
    } else {
      const tally = answers.reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {});
      const vibe = Object.keys(tally).sort((a, b) => tally[b] - tally[a] || answers.lastIndexOf(b) - answers.lastIndexOf(a))[0];
      const types = ["poster", "flag", "mirror", "incense"];
      const picks = types.map(t => PRODUCTS.filter(p => p.vibe === vibe && p.type === t).sort((a, b) => b.rating - a.rating)[0]).filter(Boolean).slice(0, 3);
      card.innerHTML = `
        <div class="quiz__progress">${QUIZ.map(() => `<span class="done"></span>`).join("")}</div>
        <div class="quiz__result quiz__anim">
          <p class="quiz__step">your room aesthetic is…</p>
          <h3><em>${VIBES[vibe].name}</em></h3>
          <p class="muted">${VIBES[vibe].line}</p>
          <div class="quiz__picks">${picks.map(p => `<div class="quiz__pick" data-quick="${p.id}">${Art.render(p)}<p>${p.name} · ${inr(p.price)}</p></div>`).join("")}</div>
          <div class="quiz__actions">
            <button class="btn" id="quizAddAll">add all 3 to bag</button>
            <button class="btn btn--ghost" id="quizRetry">retake quiz</button>
          </div>
        </div>`;
      setVibe(vibe, true);
      burst(card);
      $("#quizAddAll").addEventListener("click", e => { picks.forEach(p => addToCart(p.id, null, 1)); flyToCart(e.currentTarget); });
      $("#quizRetry").addEventListener("click", () => { qi = 0; answers = []; renderQuiz(); });
    }
  }

  function burst(host) {
    const colors = ["var(--accent)", "var(--accent-2)", "var(--accent-3)", "#FFE066"];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.background = colors[i % 4];
      c.style.animationDelay = Math.random() * .5 + "s";
      c.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
      host.appendChild(c);
      setTimeout(() => c.remove(), 3600);
    }
  }

  /* ============================================================
     GALLERY + TESTIMONIALS
     ============================================================ */
  function buildGallery() {
    const tiles = [
      ["lv8", "#2B2C4F", "@ishita.rooms", "Delhi"], ["f1", "#F8D9D3", "@kabirplays", "Mumbai"], ["m2", "#ECE5F7", "@meher.diaries", "Pune"],
      ["p5", "#EADBC8", "@coffee.and.chaos", "Bangalore"], ["i1", "#F1E7F7", "@softgirl.hostel", "Manipal"], ["p8", "#FAF0CF", "@riya.reads", "Jaipur"],
      ["f4", "#1D1B33", "@lvl.up.room", "Hyderabad"], ["m3", "#EFE3D3", "@aarav.space", "Chennai"], ["lv1", "#E9E1F5", "@slowliving.pg", "Goa"],
      ["f3", "#EEF1DC", "@exam.szn", "Kota"], ["lv2", "#E3E8F5", "@sana.smiles", "Kolkata"], ["m1", "#FBE9EE", "@cloud9.room", "Noida"]
    ];
    $("#galleryGrid").innerHTML = tiles.map(([id, c, h, city], i) => `
      <div class="gtile reveal" style="--c:${c};--d:${(i % 4) * 70}ms;${i % 3 === 1 ? "padding:44px 26px" : ""}" data-quick="${id}">
        ${Art.render(byId(id))}
        <div class="gtile__cap"><b>${h}</b><span>${city}</span></div>
      </div>`).join("");

    const t = TESTIMONIALS.map(x => `
      <div class="tcard">
        <span class="tcard__stars">★★★★★</span>
        <q>${x.q}</q>
        <div class="tcard__who"><i>${x.n[0]}</i><div><b>${x.n}</b><span>${x.w}</span></div></div>
      </div>`).join("");
    $("#tTrack").innerHTML = t + t;
  }

  /* ============================================================
     NEWSLETTER
     ============================================================ */
  $("#newsForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.hidden = true;
    $("#newsCode").hidden = false;
    burst($(".news"));
  });
  $("#copyCode").addEventListener("click", () => {
    const done = () => toast("code copied — apply it in your bag!", "✓");
    try { navigator.clipboard.writeText("ROOMIE15").then(done, done); } catch { done(); }
  });

  /* ============================================================
     MICRO-INTERACTIONS
     ============================================================ */
  function toast(html, icon = "✦") {
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<i>${icon}</i><span>${html}</span>`;
    $("#toasts").appendChild(t);
    setTimeout(() => t.remove(), 3100);
  }

  function escapeHTML(s) { return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  function observeReveal() {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
    $$(".reveal:not(.in)").forEach(el => io.observe(el));
  }

  function countUp() {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, dec = +(el.dataset.decimals || 0), pre = el.dataset.prefix || "";
      const t0 = performance.now(), dur = 1600;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), v = target * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN")) + (target >= 1000 && k === 1 ? "+" : "");
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    }), { threshold: .5 });
    $$("[data-count]").forEach(el => io.observe(el));
  }

  function cursor() {
    if (!matchMedia("(hover: hover)").matches) return;
    const c = $(".cursor");
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; c.classList.add("on"); });
    document.addEventListener("mouseleave", () => c.classList.remove("on"));
    document.addEventListener("mouseover", e => c.classList.toggle("hover", !!e.target.closest("a, button, .card__media, .gtile, .polaroid, .quiz__pick, .sres")));
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`; requestAnimationFrame(loop); })();
  }

  addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 10), { passive: true });

  /* ============================================================
     INIT
     ============================================================ */
  $("#year").textContent = new Date().getFullYear();
  buildCollage();
  buildCategories();
  buildFilters();
  renderGrid();
  buildBundle();
  renderQuiz();
  buildGallery();
  renderWish();
  renderCart();
  renderSearch("");
  observeReveal();
  countUp();
  cursor();
})();
