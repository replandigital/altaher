/* Al Taher store. Front-end demo: cart, wishlist and orders live in this browser only; nothing is sent anywhere. */
{
const D = window.AT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 600) => { const m = innerWidth <= 640; return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${m ? Math.min(w, 800) : Math.min(w, 1600)}&q=${m ? 60 : 75}`; };
const egp = n => 'EGP ' + Math.round(n).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const byId = id => D.items.find(i => i.id === id);
const catName = id => D.cats.find(c => c.id === id)?.name || '';
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('at_' + k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('at_' + k, JSON.stringify(v)); } catch (e) {} },
};
document.documentElement.classList.add('js');

let cart = store.get('cart', []);   // [{id, qty}]
let wish = new Set(store.get('wish', []));
let orders = store.get('orders', []);
let filter = 'all', query = '', sortBy = 'pop';

const hydrate = (root = document) => {
  $$('[data-img]', root).forEach(el => { const paint = () => { el.style.backgroundImage = `linear-gradient(90deg,rgba(6,24,60,.92) 0%,rgba(6,24,60,.6) 42%,rgba(6,24,60,.08) 100%),url(${IMG(el.dataset.img, 2000)})`; }; if (!el.classList.contains('slide') || el.classList.contains('is-on')) paint(); else addEventListener('load', () => setTimeout(paint, 1500)); });
  $$('[data-bg]', root).forEach(el => el.style.setProperty('--bg', `url(${IMG(el.dataset.bg, 1400)})`));
  $$('img[data-src]', root).forEach(im => { im.src = IMG(im.dataset.src, +im.dataset.w || 700); im.loading = 'lazy'; im.removeAttribute('data-src'); });
};
let tt; const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2200); };

/* ---------- categories ---------- */
$('#catGrid').innerHTML = D.cats.map(c => `<button class="catc" data-shop="${c.id}"><span class="catc-img"><img src="${IMG(c.img, 400)}" alt="" loading="lazy"></span><b>${c.name}</b></button>`).join('');
$('#catMenu').innerHTML = D.cats.map(c => `<button data-shop="${c.id}">${c.name}</button>`).join('');
$('#ftCats').innerHTML = D.cats.slice(0, 6).map(c => `<button data-shop="${c.id}">${c.name}</button>`).join('');
$('#brandRow').innerHTML = D.brands.map(b => `<button class="brand" data-brand="${b}">${b}</button>`).join('');

/* ---------- product card ---------- */
const pct = it => it.old ? Math.round((1 - it.price / it.old) * 100) : 0;
const card = it => `
  <article class="pc" data-prod="${it.id}" tabindex="0" aria-label="${esc(it.name)}, ${egp(it.price)}">
    <div class="pc-img"><img src="${IMG(it.img, 500)}" alt="" loading="lazy">${it.old ? `<span class="off">${pct(it)}% OFF</span>` : ''}
      <button class="wbtn ${wish.has(it.id) ? 'is-on' : ''}" data-wish="${it.id}" aria-label="Save ${esc(it.name)} to wishlist" aria-pressed="${wish.has(it.id)}"><svg class="ic"><use href="#i-heart"/></svg></button></div>
    <div class="pc-b"><small>${esc(it.brand === 'Generic' ? catName(it.cat) : it.brand)}</small><h3>${esc(it.name)}</h3>
      <div class="price"><b class="${it.old ? 'red' : ''}">${egp(it.price)}</b>${it.old ? `<s>${egp(it.old)}</s>` : ''}<span>/ ${it.unit}</span></div>
      <button class="btn btn-b btn-xs btn-full" data-add="${it.id}"><svg class="ic"><use href="#i-cart"/></svg>Add to Cart</button></div>
  </article>`;

const rails = () => {
  $('#rail-feat').innerHTML = D.items.filter(i => i.feat).map(card).join('');
  $('#rail-offer').innerHTML = D.items.filter(i => i.offer).map(card).join('');
};
$$('[data-rail]').forEach(b => b.onclick = () => { const r = $('#rail-' + b.dataset.rail); r.scrollBy({left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth'}); });

/* ---------- catalogue ---------- */
const chips = [{id: 'all', name: 'All'}, {id: 'offers', name: 'Offers'}, ...D.cats];
const renderShop = () => {
  $('#chips').innerHTML = chips.map(c => `<button class="chip ${filter === c.id ? 'is-on' : ''}" data-chip="${c.id}">${c.name}</button>`).join('') +
    (query ? `<button class="chip chip-q" data-clearq>“${esc(query)}” <svg class="ic"><use href="#i-x"/></svg></button>` : '');
  const q = query.toLowerCase();
  let list = D.items.filter(i => (filter === 'all' || (filter === 'offers' ? i.offer : filter.startsWith('brand:') ? i.brand === filter.slice(6) : i.cat === filter)) &&
    (!q || `${i.name} ${i.brand} ${catName(i.cat)}`.toLowerCase().includes(q)));
  if (sortBy === 'low') list.sort((a, b) => a.price - b.price);
  if (sortBy === 'high') list.sort((a, b) => b.price - a.price);
  if (sortBy === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'pop') list.sort((a, b) => (b.feat + b.offer) - (a.feat + a.offer));
  $('#pgrid').innerHTML = list.map(card).join('');
  $('#empty').hidden = !!list.length;
  $('#shopCount').textContent = `(${list.length})`;
};
const goShop = (f = 'all', q = query) => { filter = f; query = q; renderShop(); $('#shop').scrollIntoView({behavior: 'smooth'}); };
$('#sort').onchange = e => { sortBy = e.target.value; renderShop(); };
$('#hsearch').onsubmit = e => { e.preventDefault(); goShop('all', $('#hq').value.trim()); };

/* ---------- sheets ---------- */
const scrim = $('#scrim'); let open = null, lastFocus = null;
const show = id => { if (open) open.classList.remove('is-open'); const s = $('#' + id); lastFocus = lastFocus || document.activeElement; s.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('lock'); open = s; badges(); setTimeout(() => s.querySelector('button,input')?.focus(), 60); };
const hide = () => { if (!open) return; open.classList.remove('is-open'); open = null; scrim.classList.remove('is-open'); document.body.classList.remove('lock'); lastFocus?.focus?.(); lastFocus = null; badges(); };
scrim.onclick = hide; document.addEventListener('keydown', e => e.key === 'Escape' && hide());
const head = (t, s = '') => `<div class="sh-h"><div><h3>${t}</h3>${s ? `<small>${s}</small>` : ''}</div><button class="xbtn" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>`;

/* ---------- cart ---------- */
const sub = () => cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
const saved = () => cart.reduce((s, l) => { const i = byId(l.id); return s + (i.old ? (i.old - i.price) * l.qty : 0); }, 0);
const count = () => cart.reduce((s, l) => s + l.qty, 0);
const saveCart = () => { store.set('cart', cart); badges(); };
const badges = () => {
  const n = count();
  $('#cartBadge').textContent = n; $('#cartBadge').classList.toggle('is-on', n > 0);
  $('#wishBadge').textContent = wish.size; $('#wishBadge').classList.toggle('is-on', wish.size > 0);
  $('#cartBar').hidden = !n || !!open; $('#cbN').textContent = n; $('#cbT').textContent = egp(sub());
};
const addToCart = (id, qty = 1) => { const l = cart.find(x => x.id === id); l ? l.qty += qty : cart.push({id, qty}); saveCart(); toast(`${byId(id).name} added to cart`); };
const renderCart = () => {
  const s = $('#cartSheet');
  if (!cart.length) { s.innerHTML = head('Your Cart') + `<div class="blank"><svg class="ic"><use href="#i-cart"/></svg><b>Your cart is empty</b><p class="dim">Browse our categories and add what your project needs.</p><button class="btn btn-b" data-close data-shop="all">Shop Now</button></div>`; return; }
  const st = sub(), sv = saved();
  s.innerHTML = head('Your Cart', `${count()} item${count() > 1 ? 's' : ''}`) + `<div class="sh-body">
    ${cart.map((l, k) => { const i = byId(l.id); return `<div class="line"><img src="${IMG(i.img, 160)}" alt=""><div class="line-m"><b>${esc(i.name)}</b><small>${egp(i.price)} / ${i.unit}</small><span>${egp(i.price * l.qty)}</span></div>
      <div class="qty"><button data-l="${k}" data-d="-1" aria-label="Decrease">${l.qty === 1 ? '<svg class="ic"><use href="#i-trash"/></svg>' : '<svg class="ic"><use href="#i-minus"/></svg>'}</button><input data-li="${k}" value="${l.qty}" inputmode="numeric" aria-label="Quantity"><button data-l="${k}" data-d="1" aria-label="Increase"><svg class="ic"><use href="#i-plus"/></svg></button></div></div>`; }).join('')}
    ${sv ? `<div class="hint ok"><svg class="ic"><use href="#i-tag"/></svg>You're saving ${egp(sv)} on offers</div>` : ''}
    ${st < D.freeDeliveryOver ? `<div class="hint"><svg class="ic"><use href="#i-truck"/></svg>Add ${egp(D.freeDeliveryOver - st)} more for free delivery</div>` : `<div class="hint ok"><svg class="ic"><use href="#i-check"/></svg>Free delivery unlocked</div>`}
  </div><div class="sh-foot"><div class="tot"><span>Subtotal</span><b>${egp(st)}</b></div>${st < D.minOrder ? `<p class="dim sm">Minimum order is ${egp(D.minOrder)}</p>` : ''}<button class="btn btn-b btn-full" id="toCo" ${st < D.minOrder ? 'disabled' : ''}>Proceed to Checkout<svg class="ic"><use href="#i-arrow"/></svg></button></div>`;
  $$('[data-l]', s).forEach(b => b.onclick = () => { const l = cart[+b.dataset.l]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(+b.dataset.l, 1); saveCart(); renderCart(); });
  $$('[data-li]', s).forEach(inp => inp.onchange = () => { const v = Math.max(0, Math.min(9999, parseInt(inp.value, 10) || 0)); const k = +inp.dataset.li; v ? cart[k].qty = v : cart.splice(k, 1); saveCart(); renderCart(); });
  $('#toCo')?.addEventListener('click', openCheckout);
};

/* ---------- wishlist ---------- */
const renderWish = () => {
  const s = $('#wishSheet'), list = [...wish].map(byId).filter(Boolean);
  s.innerHTML = head('Wishlist', list.length ? `${list.length} saved` : '') + (list.length ? `<div class="sh-body">${list.map(i => `<div class="line"><img src="${IMG(i.img, 160)}" alt=""><div class="line-m"><b>${esc(i.name)}</b><span>${egp(i.price)}</span></div><div class="wl-a"><button class="btn btn-b btn-xs" data-add="${i.id}">Add</button><button class="xbtn" data-wish="${i.id}" aria-label="Remove"><svg class="ic"><use href="#i-trash"/></svg></button></div></div>`).join('')}</div>`
    : `<div class="blank"><svg class="ic"><use href="#i-heart"/></svg><b>No saved items</b><p class="dim">Tap the heart on any product to save it here.</p></div>`);
};

/* ---------- product details ---------- */
const openProd = id => {
  const i = byId(id); let qty = 1; const s = $('#prodSheet');
  s.innerHTML = `<button class="xbtn px" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button>
    <div class="pd"><div class="pd-img"><img src="${IMG(i.img, 900)}" alt="${esc(i.name)}">${i.old ? `<span class="off">${pct(i)}% OFF</span>` : ''}</div>
    <div class="pd-b"><small class="dim">${esc(i.brand === 'Generic' ? '' : i.brand + ' · ')}${catName(i.cat)}</small><h3>${esc(i.name)}</h3>
      <div class="price lg"><b class="${i.old ? 'red' : ''}">${egp(i.price)}</b>${i.old ? `<s>${egp(i.old)}</s>` : ''}<span>/ ${i.unit}</span></div>
      <ul class="pd-pts"><li><svg class="ic"><use href="#i-check"/></svg>In stock · ships in 1–2 days</li><li><svg class="ic"><use href="#i-truck"/></svg>Free delivery on orders over ${egp(D.freeDeliveryOver)}</li><li><svg class="ic"><use href="#i-shield"/></svg>100% original product</li><li><svg class="ic"><use href="#i-cash"/></svg>Cash on delivery available</li></ul>
      <div class="pd-act"><div class="qty lg"><button data-q="-1" aria-label="Decrease"><svg class="ic"><use href="#i-minus"/></svg></button><input id="pdQ" value="1" inputmode="numeric" aria-label="Quantity"><button data-q="1" aria-label="Increase"><svg class="ic"><use href="#i-plus"/></svg></button></div>
        <button class="btn btn-b" id="pdAdd">Add to Cart · <span id="pdT">${egp(i.price)}</span></button>
        <button class="wbtn big ${wish.has(i.id) ? 'is-on' : ''}" data-wish="${i.id}" aria-label="Save to wishlist" aria-pressed="${wish.has(i.id)}"><svg class="ic"><use href="#i-heart"/></svg></button></div>
      <p class="dim sm">Need a large quantity? <a href="#quote" data-close class="lnk-i">Request a project quote</a> for special pricing.</p></div></div>`;
  const upd = () => { $('#pdQ').value = qty; $('#pdT').textContent = egp(i.price * qty); };
  $$('[data-q]', s).forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(9999, qty + +b.dataset.q)); upd(); });
  $('#pdQ').onchange = e => { qty = Math.max(1, Math.min(9999, parseInt(e.target.value, 10) || 1)); upd(); };
  $('#pdAdd').onclick = () => { addToCart(i.id, qty); hide(); };
  show('prodSheet');
};

/* ---------- checkout ---------- */
let co = {mode: 'delivery', promo: ''};
const fees = () => { const s = sub(); const del = co.mode === 'delivery' && s < D.freeDeliveryOver ? D.deliveryFee : 0; const disc = co.promo ? Math.round(s * D.promo[co.promo]) : 0; return {s, del, disc, total: s + del - disc}; };
const openCheckout = () => {
  const p = store.get('profile', {}), s = $('#coSheet');
  s.innerHTML = head('Checkout', 'Demo store: no real order or payment is made') + `<form class="sh-body co" id="coForm" novalidate>
    <div class="seg"><label><input type="radio" name="mode" value="delivery" checked><span><svg class="ic"><use href="#i-truck"/></svg>Delivery<small>1–3 working days</small></span></label><label><input type="radio" name="mode" value="pickup"><span><svg class="ic"><use href="#i-store"/></svg>Pickup<small>Alexandria showroom</small></span></label></div>
    <h4>Contact details</h4>
    <div class="row2"><label class="fl"><span>Full name *</span><input id="cN" value="${esc(p.n || '')}" autocomplete="name"></label><label class="fl"><span>Mobile *</span><input id="cP" type="tel" value="${esc(p.p || '')}" placeholder="01xxxxxxxxx" autocomplete="tel"></label>
    <label class="fl"><span>Company (optional)</span><input id="cC" value="${esc(p.c || '')}" autocomplete="organization"></label><label class="fl"><span>Email (optional)</span><input id="cE" type="email" value="${esc(p.e || '')}" autocomplete="email"></label></div>
    <div id="addr"><h4>Delivery address</h4><div class="row2">
      <label class="fl"><span>Governorate *</span><select id="cG"><option value="">Choose</option>${['Alexandria', 'Cairo', 'Giza', 'Beheira', 'Gharbia', 'Dakahlia', 'Sharqia', 'Qalyubia', 'Monufia', 'Kafr El Sheikh', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Matrouh', 'Red Sea', 'Fayoum', 'Beni Suef', 'Minya', 'Assiut', 'Sohag', 'Qena', 'Luxor', 'Aswan'].map(g => `<option ${p.g === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
      <label class="fl"><span>City / Area *</span><input id="cA" value="${esc(p.a || '')}"></label></div>
      <label class="fl"><span>Street, building, site notes *</span><input id="cS" value="${esc(p.s || '')}" placeholder="e.g. 14 El Horreya Rd, gate 2, site entrance on the left"></label></div>
    <div id="pick" hidden><div class="hint"><svg class="ic"><use href="#i-store"/></svg>Pick up from Al Taher showroom, Alexandria · Mon–Sat 8:00 AM – 6:00 PM</div></div>
    <h4>Payment</h4>
    <div class="pays"><label class="pay"><input type="radio" name="pay" value="cash" checked><svg class="ic"><use href="#i-cash"/></svg><span><b>Cash on delivery</b><small>Pay when your materials arrive</small></span></label>
      <label class="pay"><input type="radio" name="pay" value="card"><svg class="ic"><use href="#i-card"/></svg><span><b>Card / bank transfer</b><small>Not available in the demo</small></span></label></div>
    <p class="demo" id="payN" hidden>Online payment is switched off in this demo store, so no card or bank details are collected. Choose cash on delivery to place your order.</p>
    <h4>Promo code</h4><div class="promo"><svg class="ic"><use href="#i-tag"/></svg><input id="cPr" placeholder="Try BUILD10"><button type="button" id="cAp">Apply</button></div><p class="msg" id="prO"></p>
    <div class="sum" id="sum"></div><p class="msg" id="coO" role="alert"></p></form>
    <div class="sh-foot"><button class="btn btn-b btn-full" id="coBtn" form="coForm">Place Order · <span id="coT"></span></button></div>`;
  const draw = () => { const f = fees(); $('#sum').innerHTML = `<div><span>Subtotal</span><b>${egp(f.s)}</b></div>${saved() ? `<div class="ok"><span>Offer savings</span><b>−${egp(saved())}</b></div>` : ''}${co.mode === 'delivery' ? `<div><span>Delivery</span><b>${f.del ? egp(f.del) : 'Free'}</b></div>` : ''}${f.disc ? `<div class="ok"><span>Promo (${co.promo})</span><b>−${egp(f.disc)}</b></div>` : ''}<div class="grand"><span>Total</span><b>${egp(f.total)}</b></div>`; $('#coT').textContent = egp(f.total); $('#coBtn').disabled = $('input[name=pay]:checked').value !== 'cash'; };
  const f = $('#coForm');
  f.onchange = e => { if (e.target.name === 'mode') { co.mode = e.target.value; $('#addr').hidden = co.mode === 'pickup'; $('#pick').hidden = co.mode === 'delivery'; } if (e.target.name === 'pay') $('#payN').hidden = e.target.value === 'cash'; draw(); };
  $('#cAp').onclick = () => { const v = $('#cPr').value.trim().toUpperCase(), o = $('#prO'); if (D.promo[v]) { co.promo = v; o.className = 'msg is-ok'; o.textContent = `${D.promo[v] * 100}% off applied`; } else { co.promo = ''; o.className = 'msg is-err'; o.textContent = v ? 'This code is not valid' : 'Enter a code'; } draw(); };
  f.onsubmit = e => {
    e.preventDefault(); const v = id => $(id).value.trim(), o = $('#coO');
    const err = v('#cN').length < 3 ? 'Please enter your full name.' : !/^01[0125]\d{8}$/.test(v('#cP').replace(/\D/g, '')) ? 'Enter an 11-digit Egyptian mobile number starting with 01.'
      : v('#cE') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('#cE')) ? 'The email address looks incorrect.'
      : co.mode === 'delivery' && !v('#cG') ? 'Choose your governorate.' : co.mode === 'delivery' && v('#cA').length < 2 ? 'Enter your city or area.' : co.mode === 'delivery' && v('#cS').length < 5 ? 'Enter the street and building.' : '';
    if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
    store.set('profile', {n: v('#cN'), p: v('#cP'), c: v('#cC'), e: v('#cE'), g: $('#cG').value, a: v('#cA'), s: v('#cS')});
    const fz = fees(), ord = {no: 'AT-' + String(Date.now()).slice(-6), at: Date.now(), mode: co.mode, name: v('#cN'), addr: co.mode === 'delivery' ? `${v('#cS')}, ${v('#cA')}, ${$('#cG').value}` : 'Pickup · Alexandria showroom', lines: cart.map(l => ({id: l.id, name: byId(l.id).name, qty: l.qty, total: byId(l.id).price * l.qty})), ...fz, promo: co.promo};
    orders.unshift(ord); store.set('orders', orders.slice(0, 20)); cart = []; co = {mode: 'delivery', promo: ''}; saveCart();
    openOrder(ord.no, true);
  };
  co = {mode: 'delivery', promo: ''}; draw(); show('coSheet');
};

/* ---------- orders ---------- */
const STEPS = ['Order received', 'Confirmed', 'Preparing', 'Out for delivery', 'Delivered'];
const stage = o => { const m = (Date.now() - o.at) / 60000; return m < .25 ? 0 : m < 1 ? 1 : m < 3 ? 2 : m < 6 ? 3 : 4; };
const openOrder = (no, fresh) => {
  const o = orders.find(x => x.no === no); if (!o) return; const st = stage(o), steps = o.mode === 'pickup' ? [...STEPS.slice(0, 3), 'Ready for pickup', 'Collected'] : STEPS;
  $('#ordSheet').innerHTML = head(`Order ${o.no}`, new Date(o.at).toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'})) + `<div class="sh-body">
    ${fresh ? `<div class="done"><svg class="ic"><use href="#i-check"/></svg><div><b>Thank you, ${esc(o.name.split(' ')[0])}!</b><small>Your order has been received. We'll call you to confirm delivery.</small></div></div>` : ''}
    <ol class="track">${steps.map((s, i) => `<li class="${i < st ? 'ok' : i === st ? 'now' : ''}"><i>${i < st ? '<svg class="ic"><use href="#i-check"/></svg>' : i + 1}</i>${s}</li>`).join('')}</ol>
    <p class="dim sm">Demo tracking: the status moves forward automatically over a few minutes.</p>
    <h4>${o.mode === 'pickup' ? 'Pickup' : 'Deliver to'}</h4><p class="addr"><svg class="ic"><use href="#i-pin"/></svg>${esc(o.addr)}</p>
    <h4>Items</h4>${o.lines.map(l => `<div class="ol"><span>${l.qty} × ${esc(l.name)}</span><b>${egp(l.total)}</b></div>`).join('')}
    <div class="sum"><div><span>Subtotal</span><b>${egp(o.s)}</b></div>${o.mode === 'delivery' ? `<div><span>Delivery</span><b>${o.del ? egp(o.del) : 'Free'}</b></div>` : ''}${o.disc ? `<div class="ok"><span>Promo</span><b>−${egp(o.disc)}</b></div>` : ''}<div class="grand"><span>Total · Cash</span><b>${egp(o.total)}</b></div></div>
  </div><div class="sh-foot two"><button class="btn btn-l" id="allO">All orders</button><button class="btn btn-b" id="reO">Buy again</button></div>`;
  $('#allO').onclick = renderOrders;
  $('#reO').onclick = () => { o.lines.forEach(l => byId(l.id) && (cart.find(c => c.id === l.id) ? cart.find(c => c.id === l.id).qty += l.qty : cart.push({id: l.id, qty: l.qty}))); saveCart(); renderCart(); show('cartSheet'); };
  show('ordSheet');
};
const renderOrders = () => {
  $('#ordSheet').innerHTML = head('My Orders') + (orders.length ? `<div class="sh-body">${orders.map(o => { const st = stage(o); return `<button class="ord" data-ord="${o.no}"><div><b>${o.no}</b><small>${new Date(o.at).toLocaleDateString('en-GB', {dateStyle: 'medium'})} · ${o.lines.reduce((a, l) => a + l.qty, 0)} items</small></div><span class="pill ${st === 4 ? 'ok' : ''}">${STEPS[st]}</span><b>${egp(o.total)}</b></button>`; }).join('')}</div>`
    : `<div class="blank"><svg class="ic"><use href="#i-user"/></svg><b>No orders yet</b><p class="dim">Orders you place will appear here with their status.</p><button class="btn btn-b" data-close data-shop="all">Start shopping</button></div>`);
  show('ordSheet');
};

/* ---------- video modal (placeholder) ---------- */
const VIDS = {supply: ['Our Supply Process', '1531834685032-c34bf0d84c77', 'From our warehouses to your site: how we plan, load and deliver building materials on schedule.'], color: ['Choosing the Right Paint', '1525909002-1b05e0c869d8', 'Interior or exterior, matte or gloss: a quick guide to picking the right paint for every surface.']};
const openVid = k => { const [t, img, d] = VIDS[k]; $('#vidSheet').innerHTML = `<button class="xbtn px" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button><div class="vbox" style="--bg:url(${IMG(img, 1200)})"><span class="play big"><svg class="ic"><use href="#i-play"/></svg></span><em>Video coming soon</em></div><div class="pd-b"><h3>${t}</h3><p class="dim">${d}</p></div>`; show('vidSheet'); };

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const w = t.closest('[data-wish]');
  if (w) { e.stopPropagation(); const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); store.set('wish', [...wish]); $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('is-on', wish.has(id)); b.setAttribute('aria-pressed', wish.has(id)); }); badges(); toast(wish.has(id) ? 'Saved to wishlist' : 'Removed from wishlist'); if (open?.id === 'wishSheet') renderWish(); return; }
  const a = t.closest('[data-add]'); if (a) { e.stopPropagation(); addToCart(a.dataset.add); if (open?.id === 'wishSheet') renderWish(); return; }
  const sh = t.closest('[data-shop]'); if (sh) { if (open) hide(); closeCats(); goShop(sh.dataset.shop, ''); $('#hq').value = ''; return; }
  const br = t.closest('[data-brand]'); if (br) { goShop('brand:' + br.dataset.brand, ''); return; }
  const ch = t.closest('[data-chip]'); if (ch) { filter = ch.dataset.chip; renderShop(); return; }
  if (t.closest('[data-clearq]')) { query = ''; $('#hq').value = ''; renderShop(); return; }
  if (t.closest('[data-close]')) { hide(); return; }
  const v = t.closest('[data-vid]'); if (v) { openVid(v.dataset.vid); return; }
  const od = t.closest('[data-ord]'); if (od) { openOrder(od.dataset.ord); return; }
  const op = t.closest('[data-open]');
  if (op) { const k = op.dataset.open; if (k === 'cart') { renderCart(); show('cartSheet'); } if (k === 'wish') { renderWish(); show('wishSheet'); } if (k === 'orders') renderOrders(); return; }
  const p = t.closest('[data-prod]'); if (p) { openProd(p.dataset.prod); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-prod]')) openProd(e.target.dataset.prod); });

/* ---------- all-categories menu ---------- */
const closeCats = () => { $('#catMenu').classList.remove('is-open'); $('#allCatsBtn').setAttribute('aria-expanded', 'false'); };
$('#allCatsBtn').onclick = e => { e.stopPropagation(); const o = $('#catMenu').classList.toggle('is-open'); $('#allCatsBtn').setAttribute('aria-expanded', o); };
document.addEventListener('click', e => { if (!e.target.closest('#catMenu,#allCatsBtn')) closeCats(); });

/* ---------- hero slider ---------- */
const slides = $$('.slide'); let cur = 0, timer;
$('#hDots').innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join('');
const go = i => { cur = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('is-on', k === cur)); $$('#hDots button').forEach((d, k) => d.classList.toggle('is-on', k === cur)); clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(cur + 1), 7000); };
$('#hPrev').onclick = () => go(cur - 1); $('#hNext').onclick = () => go(cur + 1); $$('#hDots button').forEach((d, i) => d.onclick = () => go(i)); go(0);

/* ---------- quote form (demo) ---------- */
$('#qForm').onsubmit = e => {
  e.preventDefault(); const v = id => $(id).value.trim(), o = $('#qOut');
  const err = v('#qName').length < 3 ? 'Please enter your full name.' : v('#qPhone').replace(/\D/g, '').length < 10 ? 'Please enter a valid phone number.' : v('#qEmail') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('#qEmail')) ? 'The email address looks incorrect.' : v('#qDetails').length < 10 ? 'Tell us a little about your project.' : '';
  o.className = 'msg ' + (err ? 'is-err' : 'is-ok'); o.textContent = err || `Thank you, ${v('#qName').split(' ')[0]}! Our sales team will contact you within one working day.`; if (!err) e.target.reset();
};

/* ---------- header, top ---------- */
const hd = $('#hd'), top = $('#totop');
addEventListener('scroll', () => { hd.classList.toggle('is-stuck', scrollY > 40); top.classList.toggle('is-show', scrollY > 800); }, {passive: true});
top.onclick = () => scrollTo({top: 0, behavior: 'smooth'});
$('#yr').textContent = new Date().getFullYear();

rails(); renderShop(); hydrate(); badges();
}
