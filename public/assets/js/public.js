/* ==========================================================
   Rentit – public.js
   Page logic for public pages. The same product list / details
   logic is reused by buyer/browse-products.html and
   buyer/product-details.html (they load this file too).
   ========================================================== */
(function () {
  'use strict';
  const R = window.Rentit, RD = window.RD;
  const { $, $$, money, fmtDate, toast, esc } = R;
  const page = document.body.dataset.page;
  const approved = () => RD.products.filter(p => p.status === 'approved');
  const STATES = ['Punjab', 'Haryana', 'Delhi', 'Chandigarh', 'Himachal Pradesh', 'Rajasthan', 'Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Gujarat', 'Tamil Nadu', 'West Bengal'];

  /* ---------------- Home ---------------- */
  function initHome() {
    R.fillSelect('#heroCat', RD.categories.map(c => c.name), 'All categories');
    $('#heroSearch').addEventListener('submit', e => {
      e.preventDefault();
      location.href = 'products.html?q=' + encodeURIComponent($('#heroQuery').value) + '&cat=' + encodeURIComponent($('#heroCat').value);
    });
    $('#homeCategories').innerHTML = RD.categories.map(c => `<div class="col-6 col-md-4 col-lg-3">
      <a class="category-card" href="products.html?cat=${encodeURIComponent(c.name)}"><div class="icon"><i class="bi ${c.icon}"></i></div>
      <h6 class="fw-bold mb-1">${esc(c.name)}</h6><small class="text-muted">${RD.products.filter(p => p.cat === c.name && p.status === 'approved').length * 12 + 20}+ items</small></a></div>`).join('');
    $('#featuredProducts').innerHTML = approved().filter(p => p.rating >= 4.7).slice(0, 4).map(p => R.productCard(p)).join('');
    $('#recentProducts').innerHTML = approved().sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4).map(p => R.productCard(p)).join('');
    $('#homeReviews').innerHTML = RD.testimonials.map(t => `<div class="col-md-4"><div class="review-card">
      <div class="mb-3">${R.stars(t.rating)}</div><p class="text-muted">“${esc(t.text)}”</p>
      <div class="d-flex align-items-center gap-3 mt-3"><img class="avatar-sm" src="assets/images/${t.img}" alt=""><div><div class="fw-bold">${esc(t.name)}</div><small class="text-muted">${esc(t.role)}</small></div></div></div></div>`).join('');
  }

  /* ---------------- Product listing (public + buyer) ---------------- */
  function initProducts() {
    const PER = 9; let pageNo = 1;
    R.fillSelect('#fCategory', RD.categories.map(c => c.name), 'All categories');
    R.fillSelect('#fCity', [...new Set(RD.products.map(p => p.city))].sort(), 'All locations');
    const q = R.qs('q'), cat = R.qs('cat');
    if (q) $('#fSearch').value = q;
    if (cat) $('#fCategory').value = cat;

    function list() {
      const s = $('#fSearch').value.trim().toLowerCase(), c = $('#fCategory').value, city = $('#fCity').value;
      const max = +$('#fPrice').value, av = $('#fAvail').value, sort = $('#fSort').value;
      let items = approved().filter(p => (!s || p.name.toLowerCase().includes(s)) && (!c || p.cat === c) && (!city || p.city === city) &&
        p.price <= max && (!av || (av === 'yes') === p.available));
      if (sort === 'low') items.sort((a, b) => a.price - b.price);
      else if (sort === 'high') items.sort((a, b) => b.price - a.price);
      else if (sort === 'rate') items.sort((a, b) => b.rating - a.rating);
      else items.sort((a, b) => b.added.localeCompare(a.added));
      return items;
    }
    function render() {
      const items = list(), pages = Math.max(1, Math.ceil(items.length / PER));
      if (pageNo > pages) pageNo = pages;
      const slice = items.slice((pageNo - 1) * PER, pageNo * PER);
      $('#productGrid').innerHTML = slice.length ? slice.map(p => R.productCard(p, { col: 'col-sm-6 col-xl-4' })).join('')
        : '<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i>No products match your filters.</div></div>';
      $('#resultCount').innerHTML = `<strong>${items.length}</strong> product${items.length === 1 ? '' : 's'} found`;
      let h = '';
      if (pages > 1) for (let i = 1; i <= pages; i++) h += `<li class="page-item ${i === pageNo ? 'active' : ''}"><a class="page-link" href="#" data-p="${i}">${i}</a></li>`;
      $('#productPager').innerHTML = h;
    }
    $('#productPager').addEventListener('click', e => {
      const a = e.target.closest('a[data-p]'); if (!a) return; e.preventDefault(); pageNo = +a.dataset.p; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    ['fSearch', 'fCategory', 'fCity', 'fAvail', 'fSort'].forEach(id => $('#' + id).addEventListener('input', () => { pageNo = 1; render(); }));
    $('#fPrice').addEventListener('input', e => { $('#priceVal').textContent = money(e.target.value); pageNo = 1; render(); });
    $('#resetFilters').addEventListener('click', e => {
      e.preventDefault(); $('#fSearch').value = ''; ['fCategory', 'fCity', 'fAvail'].forEach(id => $('#' + id).value = '');
      $('#fPrice').value = 2000; $('#priceVal').textContent = money(2000); pageNo = 1; render();
    });
    render();
  }

  /* ---------------- Categories ---------------- */
  function initCategories() {
    $('#categoryGrid').innerHTML = RD.categories.map(c => {
      const n = RD.products.filter(p => p.cat === c.name && p.status === 'approved').length;
      return `<div class="col-sm-6 col-lg-3"><a class="category-card" href="products.html?cat=${encodeURIComponent(c.name)}">
        <div class="icon"><i class="bi ${c.icon}"></i></div><h5 class="fw-bold">${esc(c.name)}</h5>
        <p class="text-muted small mb-2">${esc(c.desc)}</p><span class="badge-soft bs-primary">${n} listed now</span></a></div>`;
    }).join('');
  }

  /* ---------------- Product details (public + buyer) ---------------- */
  function initDetails() {
    const p = RD.product(R.qs('id') || 1);
    const root = $('#pdRoot');
    if (!p || p.status !== 'approved' && !R.session.get()) { root.innerHTML = '<div class="empty-state"><i class="bi bi-emoji-frown"></i>Product not found.</div>'; return; }
    const owner = RD.renter(p.renterId);
    const revs = RD.reviews.filter(r => r.productId === p.id);
    document.title = p.name + ' – Rentit';
    $('#pdTitle').textContent = p.name; $('#pdCrumb').textContent = p.name;
    const booked = new Set();
    RD.bookingsOf(p.id).filter(b => ['approved', 'active', 'pending'].includes(b.status)).forEach(b => {
      for (let d = new Date(b.from); d <= new Date(b.to); d.setDate(d.getDate() + 1)) booked.add(d.toISOString().slice(0, 10));
    });

    root.innerHTML = `<div class="row g-5">
      <div class="col-lg-6">
        <div class="gallery-main mb-3"><img id="mainImg" src="${R.prodImg(p)}" alt="${esc(p.name)}"></div>
        <div class="row g-2">${p.images.map((im, i) => `<div class="col-4"><img class="gallery-thumb ${i === 0 ? 'active' : ''}" src="${R.ROOT + im}" alt=""></div>`).join('')}</div>
      </div>
      <div class="col-lg-6">
        <span class="badge-soft bs-primary mb-2">${esc(p.cat)}</span> ${p.available ? '<span class="badge-soft bs-success">Available</span>' : '<span class="badge-soft bs-secondary">Currently booked</span>'}
        <h2 class="fw-bold mt-2">${esc(p.name)}</h2>
        <div class="d-flex align-items-center gap-2 mb-3">${R.stars(p.rating)}<strong>${p.rating}</strong><span class="text-muted">(${p.reviews} reviews)</span><span class="text-muted">· <i class="bi bi-geo-alt"></i> ${esc(p.city)}</span></div>
        <div class="filter-card mb-3">
          <ul class="nav nav-pills nav-fill mb-3" id="planTabs">
            <li class="nav-item"><button class="nav-link active" data-plan="day" type="button">Per Day</button></li>
            <li class="nav-item"><button class="nav-link" data-plan="week" type="button">Per Week</button></li>
            <li class="nav-item"><button class="nav-link" data-plan="month" type="button">Per Month</button></li></ul>
          <div class="d-flex align-items-end justify-content-between flex-wrap gap-2">
            <div><div class="price fs-2" id="planPrice">${money(p.price)}<small> / day</small></div><small class="text-muted">Refundable deposit: ${money(p.deposit)}</small></div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary btn-lg" id="rentNow" ${p.available ? '' : 'disabled'}><i class="bi bi-calendar2-check me-1"></i>Rent Now</button>
              <button class="btn btn-outline-danger btn-lg wish-btn-lg wish-btn" data-id="${p.id}" style="position:static;width:auto;border-radius:10px;background:#fff;box-shadow:none;border:1px solid #fca5a5"><i class="bi ${R.wishlist.has(p.id) ? 'bi-heart-fill' : 'bi-heart'}"></i></button>
            </div></div>
        </div>
        <div class="filter-card d-flex align-items-center gap-3">
          <img class="avatar-sm" src="${R.img(owner.img)}" alt=""><div class="flex-grow-1"><div class="fw-bold">${esc(owner.name)} <i class="bi bi-patch-check-fill text-primary" title="Verified"></i></div>
          <small class="text-muted"><i class="bi bi-geo-alt"></i> ${esc(owner.city)}, ${esc(owner.state)} · Joined ${fmtDate(owner.joined)}</small></div>
          <button class="btn btn-sm btn-outline-primary" id="contactOwner"><i class="bi bi-chat-dots"></i> Contact</button>
        </div>
      </div></div>

      <div class="row g-4 mt-2">
        <div class="col-lg-8">
          <ul class="nav nav-tabs mb-3"><li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tDesc" type="button">Description</button></li>
            <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tSpec" type="button">Specifications</button></li>
            <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tRev" type="button">Reviews (${revs.length})</button></li></ul>
          <div class="tab-content">
            <div class="tab-pane fade show active" id="tDesc"><p class="text-muted">${esc(p.desc)}</p>
              <ul class="text-muted"><li>Pickup from the owner's location in ${esc(p.city)}</li><li>Valid ID required at pickup</li><li>Late returns charged at one extra day</li></ul></div>
            <div class="tab-pane fade" id="tSpec"><table class="table spec-table"><tbody>${Object.entries(p.specs).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="fw-semibold">${esc(v)}</td></tr>`).join('')}</tbody></table></div>
            <div class="tab-pane fade" id="tRev">${revs.length ? revs.map(r => { const b = RD.buyer(r.buyerId); return `<div class="d-flex gap-3 mb-3 pb-3 border-bottom">
              <img class="avatar-sm" src="${R.img(b.img)}" alt=""><div><div class="fw-bold">${esc(b.name)} <small class="text-muted fw-normal">· ${fmtDate(r.date)}</small></div>${R.stars(r.rating)}<p class="text-muted mb-0 mt-1">${esc(r.text)}</p></div></div>`; }).join('')
              : '<div class="empty-state"><i class="bi bi-chat-square-text"></i>No reviews yet.</div>'}</div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="filter-card"><div class="d-flex justify-content-between align-items-center mb-3">
            <button class="btn btn-sm btn-light" id="calPrev"><i class="bi bi-chevron-left"></i></button><strong id="calTitle"></strong>
            <button class="btn btn-sm btn-light" id="calNext"><i class="bi bi-chevron-right"></i></button></div>
            <div class="cal-grid" id="calGrid"></div>
            <div class="d-flex flex-wrap gap-3 small text-muted mt-3"><span><i class="bi bi-square-fill" style="color:#a7f3d0"></i> Free</span><span><i class="bi bi-square-fill" style="color:#fecaca"></i> Booked</span><span><i class="bi bi-square-fill text-primary"></i> Selected</span></div>
          </div>
        </div>
      </div>
      <h4 class="fw-bold mt-5 mb-3">Similar products</h4>
      <div class="row g-4">${approved().filter(x => x.cat === p.cat && x.id !== p.id).concat(approved().filter(x => x.cat !== p.cat)).slice(0, 4).map(x => R.productCard(x)).join('')}</div>`;

    /* gallery */
    $$('.gallery-thumb').forEach(t => t.addEventListener('click', () => {
      $('#mainImg').src = t.src; $$('.gallery-thumb').forEach(x => x.classList.remove('active')); t.classList.add('active');
    }));
    /* price plan */
    $$('#planTabs [data-plan]').forEach(b => b.addEventListener('click', () => {
      $$('#planTabs .nav-link').forEach(x => x.classList.remove('active')); b.classList.add('active');
      const pl = b.dataset.plan, val = { day: p.price, week: p.week, month: p.month }[pl];
      $('#planPrice').innerHTML = `${money(val)}<small> / ${pl}</small>`;
    }));
    /* contact */
    $('#contactOwner').addEventListener('click', () => toast('Message sent to ' + owner.name + '. They will reply soon.', 'success'));

    /* calendar */
    let view = new Date(); view.setDate(1);
    let selFrom = null, selTo = null;
    const iso = d => d.toISOString().slice(0, 10);
    const todayIso = iso(new Date());
    function drawCal() {
      $('#calTitle').textContent = view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      const first = view.getDay(), days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      let h = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<div class="dow">${d}</div>`).join('') + '<div class="empty"></div>'.repeat(first);
      for (let d = 1; d <= days; d++) {
        const key = `${view.getFullYear()}-${String(view.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        let cls = 'day';
        if (key < todayIso) cls += ' past'; else if (booked.has(key)) cls += ' booked';
        if (selFrom && key >= selFrom && key <= (selTo || selFrom)) cls += ' selected';
        h += `<div class="${cls}" data-d="${key}">${d}</div>`;
      }
      $('#calGrid').innerHTML = h;
    }
    $('#calPrev').onclick = () => { view.setMonth(view.getMonth() - 1); drawCal(); };
    $('#calNext').onclick = () => { view.setMonth(view.getMonth() + 1); drawCal(); };
    $('#calGrid').addEventListener('click', e => {
      const c = e.target.closest('.day'); if (!c || c.classList.contains('past') || c.classList.contains('booked')) return;
      const d = c.dataset.d;
      if (!selFrom || selTo) { selFrom = d; selTo = null; }
      else if (d < selFrom) { selFrom = d; }
      else {
        for (let x = new Date(selFrom); x <= new Date(d); x.setDate(x.getDate() + 1)) if (booked.has(iso(x))) { toast('Selected range includes booked dates', 'error'); selFrom = null; drawCal(); return; }
        selTo = d;
      }
      drawCal();
      if (selTo) { $('#rentFrom').value = selFrom; $('#rentTo').value = selTo; calcSummary(); toast('Dates selected – click Rent Now to continue', 'info'); }
    });
    drawCal();

    /* rent modal */
    function priceFor(days) {
      const m = Math.floor(days / 30), rem = days % 30, w = Math.floor(rem / 7), d = rem % 7;
      return m * p.month + w * p.week + d * p.price;
    }
    function calcSummary() {
      const f = $('#rentFrom').value, t = $('#rentTo').value, box = $('#rentSummary');
      if (!f || !t || t < f) { box.innerHTML = '<span class="text-muted">Select valid dates to see the price.</span>'; return null; }
      const days = Math.round((new Date(t) - new Date(f)) / 864e5) + 1, rent = priceFor(days);
      box.innerHTML = `<div class="d-flex justify-content-between"><span>${esc(p.name)} × ${days} day${days > 1 ? 's' : ''}</span><strong>${money(rent)}</strong></div>
        <div class="d-flex justify-content-between"><span>Refundable deposit</span><span>${money(p.deposit)}</span></div><hr class="my-2">
        <div class="d-flex justify-content-between fs-5"><strong>Total payable</strong><strong class="text-primary">${money(rent + p.deposit)}</strong></div>`;
      return days;
    }
    $('#rentNow').addEventListener('click', () => {
      $('#rentFrom').min = $('#rentTo').min = todayIso;
      if (selFrom) { $('#rentFrom').value = selFrom; $('#rentTo').value = selTo || selFrom; }
      calcSummary(); R.modal('#rentModal').show();
    });
    ['rentFrom', 'rentTo'].forEach(id => $('#' + id).addEventListener('change', calcSummary));
    $('#rentForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = $('#rentFrom').value, t = $('#rentTo').value;
      if (!R.validate(e.target)) return;
      if (t < f) { toast('End date must be after start date', 'error'); return; }
      for (let x = new Date(f); x <= new Date(t); x.setDate(x.getDate() + 1)) if (booked.has(iso(x))) { toast('Some selected dates are already booked', 'error'); return; }
      const u = R.session.get();
      if (!u) { toast('Please login as a buyer to rent this item', 'info'); setTimeout(() => location.href = R.ROOT + 'login.html', 1200); return; }
      if (u.role !== 'buyer') { toast('Only buyer accounts can rent items', 'error'); return; }
      // Keep the new booking in localStorage so buyer/my-bookings.html can show it (replace with an API POST later)
      const days = calcSummary(), key = 'rentit_buyer_bookings';
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      saved.push({ id: 'BK-' + (2000 + saved.length + 1), productId: p.id, buyerId: u.id, renterId: p.renterId, from: f, to: t, days,
        amount: priceFor(days), deposit: p.deposit, status: 'pending', created: todayIso });
      localStorage.setItem(key, JSON.stringify(saved));
      R.modal('#rentModal').hide(); toast('Booking request sent to ' + owner.name + '!', 'success');
      setTimeout(() => location.href = R.dashboardOf('buyer').replace('dashboard', 'my-bookings'), 1400);
    });
  }

  /* ---------------- Contact ---------------- */
  function initContact() {
    $('#contactForm').addEventListener('submit', e => {
      e.preventDefault();
      if (!R.validate(e.target)) { toast('Please fix the highlighted fields', 'error'); return; }
      toast('Thanks! Your message has been sent.', 'success'); e.target.reset(); e.target.classList.remove('was-validated');
    });
  }

  /* ---------------- Login ---------------- */
  function initLogin() {
    if (R.qs('expired')) toast('Please login to continue', 'info');
    $$('[data-demo]').forEach(b => b.addEventListener('click', () => { $('#loginEmail').value = b.dataset.demo; $('#loginPass').value = '123456'; }));
    $('#loginForm').addEventListener('submit', e => {
      e.preventDefault();
      if (!R.validate(e.target)) return;
      const email = $('#loginEmail').value.trim().toLowerCase(), pass = $('#loginPass').value;
      let user = Object.values(RD.demoAccounts).find(a => a.email === email);
      if (!user) {
        const r = RD.renters.find(x => x.email === email), b = RD.buyers.find(x => x.email === email);
        const f = r || b; if (f) user = { id: f.id, role: r ? 'renter' : 'buyer', name: f.name, email: f.email, img: f.img };
      }
      const reg = JSON.parse(localStorage.getItem('rentit_registered') || '[]').find(x => x.email === email && x.password === pass);
      if (reg) user = { id: 99, role: reg.role, name: reg.name, email: reg.email, img: reg.img };
      if (!user || (!reg && pass !== '123456')) { toast('Invalid email or password', 'error'); return; }
      R.session.set(user); toast('Login successful! Redirecting...', 'success');
      setTimeout(() => location.href = R.dashboardOf(user.role), 900);
    });
  }

  /* ---------------- Register ---------------- */
  function initRegister() {
    R.fillSelect('#regState', STATES, 'Select state');
    const role = R.qs('role'); if (role === 'renter') $('#roleRenter').checked = true;
    $('#regImage').addEventListener('change', e => { const f = e.target.files[0]; if (f) $('#regAvatar').src = URL.createObjectURL(f); });
    const form = $('#registerForm');
    const match = () => $('#regConfirm').setCustomValidity($('#regConfirm').value === $('#regPass').value ? '' : 'mismatch');
    $('#regPass').addEventListener('input', match); $('#regConfirm').addEventListener('input', match);
    form.addEventListener('submit', e => {
      e.preventDefault(); match();
      if (!R.validate(form)) { toast('Please correct the errors in the form', 'error'); return; }
      const d = Object.fromEntries(new FormData(form).entries());
      const list = JSON.parse(localStorage.getItem('rentit_registered') || '[]');
      if (list.some(x => x.email === d.email.toLowerCase())) { toast('This email is already registered', 'error'); return; }
      const rec = { role: d.role, name: d.name, email: d.email.toLowerCase(), password: d.password, img: d.role === 'renter' ? 'avatar-1.svg' : 'avatar-2.svg' };
      list.push(rec); localStorage.setItem('rentit_registered', JSON.stringify(list));
      toast('Account created! Please login to continue.', 'success');
      setTimeout(() => location.href = 'login.html', 1400);
    });
  }

  /* ---------------- Forgot password ---------------- */
  function initForgot() {
    $('#forgotForm').addEventListener('submit', e => {
      e.preventDefault();
      if (!R.validate(e.target)) return;
      $('#sentTo').textContent = $('#forgotEmail').value;
      $('#forgotStep1').classList.add('d-none'); $('#forgotStep2').classList.remove('d-none');
      toast('Reset link sent to your email', 'success');
    });
  }

  const init = { home: initHome, products: initProducts, 'browse-products': initProducts, categories: initCategories, 'product-details': initDetails, contact: initContact, login: initLogin, register: initRegister, forgot: initForgot };
  document.addEventListener('DOMContentLoaded', () => init[page] && init[page]());
})();
