/* ==========================================================
   Rentit – buyer.js
   Page logic for the Buyer panel (keyed by data-page).
   Browse Products and Product Details are handled by public.js,
   which is shared with the public website.
   ========================================================== */
(function () {
  'use strict';
  const R = window.Rentit, RD = window.RD;
  const { $, $$, money, fmtDate, toast, esc, badge, DataTable, modal, confirm: ask } = R;
  const page = document.body.dataset.page;
  const user = R.session.get();
  if (!user) return;
  const me = user.id;
  const BK_KEY = 'rentit_buyer_bookings', RV_KEY = 'rentit_buyer_reviews';

  // Merge bookings / reviews created in this browser (until a backend exists)
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  load(BK_KEY).forEach(b => { if (!RD.bookings.find(x => x.id === b.id)) RD.bookings.push(b); });
  load(RV_KEY).forEach(r => { if (!RD.reviews.find(x => x.id === r.id)) RD.reviews.push(r); });

  const myBookings = () => RD.bookings.filter(b => b.buyerId === me);
  const myPayments = () => RD.payments.filter(p => p.buyerId === me);
  const myReviews = () => RD.reviews.filter(r => r.buyerId === me);
  const pName = id => RD.product(id).name;
  const rName = id => RD.renter(id).name;
  const btn = (act, id, icon, cls, title) => `<button class="btn btn-sm btn-outline-${cls} action-btn" data-act="${act}" data-id="${id}" title="${title}"><i class="bi ${icon}"></i></button>`;
  const onAction = (sel, fn) => $(sel).addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) fn(b.dataset.act, b.dataset.id); });
  const statusColors = { pending: '#f59e0b', approved: '#3b82f6', active: '#0d9488', completed: '#10b981', cancelled: '#9ca3af', rejected: '#ef4444' };
  const productCell = p => `<div class="d-flex align-items-center gap-2"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><strong>${esc(p.name)}</strong></div>`;

  /* ---------------- Dashboard ---------------- */
  function initDashboard() {
    const bk = myBookings();
    $('#stTotal').textContent = bk.length;
    $('#stPending').textContent = bk.filter(b => b.status === 'pending').length;
    $('#stActive').textContent = bk.filter(b => b.status === 'active').length;
    $('#stCompleted').textContent = bk.filter(b => b.status === 'completed').length;

    R.chart('spendChart', { type: 'bar', data: { labels: RD.monthly.labels, datasets: [{ label: 'Spent (₹)', data: [0, 0, 1800, 2400, 3600, 5200], backgroundColor: '#99f6e4', borderRadius: 8 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } }, plugins: { legend: { display: false } } } });
    const st = {}; bk.forEach(b => st[b.status] = (st[b.status] || 0) + 1);
    R.chart('statusChart', { type: 'doughnut', data: { labels: Object.keys(st).map(s => s[0].toUpperCase() + s.slice(1)), datasets: [{ data: Object.values(st), backgroundColor: Object.keys(st).map(s => statusColors[s]), borderWidth: 0 }] }, options: { cutout: '65%', plugins: { legend: { position: 'bottom' } } } });

    const up = bk.filter(b => ['pending', 'approved', 'active'].includes(b.status)).sort((a, b) => a.from.localeCompare(b.from)).slice(0, 5);
    $('#upcoming').innerHTML = up.map(b => `<tr><td>${esc(pName(b.productId))}</td><td>${esc(rName(b.renterId))}</td><td class="small text-nowrap">${fmtDate(b.from)} → ${fmtDate(b.to)}</td><td>${money(b.amount)}</td><td>${badge(b.status)}</td></tr>`).join('')
      || '<tr><td colspan="5" class="text-center text-muted py-4">No current or upcoming rentals</td></tr>';
    $('#recommended').innerHTML = RD.products.filter(p => p.status === 'approved' && p.available).sort((a, b) => b.rating - a.rating).slice(0, 4).map(p => R.productCard(p)).join('');
  }

  /* ---------------- My Bookings ---------------- */
  function initBookings() {
    const dt = new DataTable({ tbody: '#bkBody', search: '#bkSearch', pager: '#bkPager', info: '#bkInfo', cols: 7, data: myBookings(),
      text: b => [b.id, pName(b.productId), rName(b.renterId), b.status].join(' '),
      row: b => { const p = RD.product(b.productId); return `<tr><td class="fw-semibold">${b.id}</td><td>${productCell(p)}</td><td>${esc(rName(b.renterId))}</td>
        <td class="small text-nowrap">${fmtDate(b.from)} → ${fmtDate(b.to)}<br><span class="text-muted">${b.days} day(s)</span></td><td>${money(b.amount)}</td><td>${badge(b.status)}</td>
        <td class="text-nowrap">${btn('view', b.id, 'bi-eye', 'primary', 'Details')}${['pending', 'approved'].includes(b.status) ? ' ' + btn('cancel', b.id, 'bi-x-circle', 'danger', 'Cancel booking') : ''}${b.status === 'completed' ? ' <a class="btn btn-sm btn-outline-warning action-btn" title="Write review" href="reviews.html?product=' + p.id + '"><i class="bi bi-star"></i></a>' : ''}</td></tr>`; } });
    $('#bkFilter').addEventListener('change', e => dt.setFilter(b => !e.target.value || b.status === e.target.value));
    onAction('#bkBody', (act, id) => {
      const b = RD.bookings.find(x => x.id === id), p = RD.product(b.productId), o = RD.renter(b.renterId);
      if (act === 'cancel') {
        ask({ title: 'Cancel this booking?', message: 'Refunds follow the cancellation policy.', btn: 'Yes, cancel', variant: 'warning' }, () => {
          b.status = 'cancelled';
          const saved = load(BK_KEY), s = saved.find(x => x.id === b.id); if (s) { s.status = 'cancelled'; localStorage.setItem(BK_KEY, JSON.stringify(saved)); }
          dt.render(); toast(`Booking ${b.id} cancelled`, 'info');
        });
        return;
      }
      $('#bookingViewBody').innerHTML = `<div class="d-flex justify-content-between mb-3"><h5 class="fw-bold mb-0">${b.id}</h5>${badge(b.status)}</div>
        <div class="row g-3"><div class="col-md-6"><div class="p-3 bg-light rounded-3 h-100"><div class="text-muted small mb-1">Product</div>${productCell(p)}<div class="small text-muted mt-1">${esc(p.city)}</div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3 h-100"><div class="text-muted small mb-1">Booking dates</div><strong>${fmtDate(b.from)} → ${fmtDate(b.to)}</strong><div class="text-muted">${b.days} day(s)</div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="text-muted small mb-1">Owner</div><div class="d-flex align-items-center gap-2"><img class="avatar-xs" src="${R.img(o.img)}" alt=""><strong>${esc(o.name)}</strong></div><div class="small mt-1"><i class="bi bi-telephone"></i> ${esc(o.phone)}</div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="d-flex justify-content-between"><span class="text-muted">Rent</span><strong>${money(b.amount)}</strong></div><div class="d-flex justify-content-between"><span class="text-muted">Deposit</span><span>${money(b.deposit)}</span></div><hr class="my-2"><div class="d-flex justify-content-between"><strong>Total</strong><strong class="text-primary">${money(b.amount + b.deposit)}</strong></div></div></div></div>`;
      modal('#bookingView').show();
    });
  }

  /* ---------------- Payments ---------------- */
  function initPayments() {
    const pays = myPayments(), sum = (st, f) => pays.filter(p => p.status === st).reduce((s, p) => s + f(p), 0);
    $('#pyPaid').textContent = money(sum('paid', p => p.amount));
    $('#pyPending').textContent = money(sum('pending', p => p.amount));
    $('#pyRefund').textContent = money(pays.reduce((s, p) => s + p.refund, 0));
    const bookingOf = p => RD.bookings.find(b => b.id === p.bookingId);
    const dt = new DataTable({ tbody: '#pyBody', search: '#pySearch', pager: '#pyPager', info: '#pyInfo', cols: 8, data: pays,
      text: p => [p.id, p.bookingId, pName(bookingOf(p).productId), p.method, p.status].join(' '),
      row: p => `<tr><td class="fw-semibold">${p.id}</td><td>${p.bookingId}</td><td>${esc(pName(bookingOf(p).productId))}</td><td>${p.method}</td><td>${fmtDate(p.date)}</td><td>${money(p.amount)}</td><td>${badge(p.status)}</td><td>${btn('view', p.id, 'bi-receipt', 'primary', 'Transaction details')}</td></tr>` });
    $('#pyFilter').addEventListener('change', e => dt.setFilter(p => !e.target.value || p.status === e.target.value));
    onAction('#pyBody', (act, id) => {
      const p = RD.payments.find(x => x.id === id), b = bookingOf(p);
      $('#paymentViewBody').innerHTML = `<div class="text-center mb-3"><div class="display-6 fw-bold text-primary">${money(p.amount)}</div>${badge(p.status)}</div>
        <table class="table table-sm mb-0"><tr><td class="text-muted">Transaction ID</td><td class="fw-semibold">${p.id}</td></tr><tr><td class="text-muted">Booking</td><td>${p.bookingId}</td></tr>
        <tr><td class="text-muted">Product</td><td>${esc(pName(b.productId))}</td></tr><tr><td class="text-muted">Paid to</td><td>${esc(rName(p.renterId))}</td></tr>
        <tr><td class="text-muted">Method</td><td>${p.method}</td></tr><tr><td class="text-muted">Date</td><td>${fmtDate(p.date)}</td></tr>
        ${p.refund ? `<tr><td class="text-muted">Refunded</td><td class="text-success fw-semibold">${money(p.refund)}</td></tr>` : ''}</table>`;
      modal('#paymentView').show();
    });
  }

  /* ---------------- Wishlist ---------------- */
  function initWishlist() {
    function draw() {
      const items = R.wishlist.get().map(id => RD.product(id)).filter(Boolean);
      $('#wishGrid').innerHTML = items.length ? items.map(p => R.productCard(p)).join('')
        : '<div class="col-12"><div class="panel-card"><div class="empty-state"><i class="bi bi-heart"></i>Your wishlist is empty.<div class="mt-3"><a href="browse-products.html" class="btn btn-primary">Browse products</a></div></div></div></div>';
    }
    draw();
    document.addEventListener('wishlist:change', draw);   // heart click removes the card
  }

  /* ---------------- Reviews ---------------- */
  function initReviews() {
    const form = $('#reviewForm');
    function draw() {
      const list = myReviews();
      $('#myReviews').innerHTML = list.length ? list.map(r => { const p = RD.product(r.productId);
        return `<div class="col-lg-6"><div class="panel-card card-body-pad h-100"><div class="d-flex gap-3"><img class="tbl-img" style="width:60px;height:60px" src="${R.prodImg(p)}" alt="">
          <div class="flex-grow-1"><div class="d-flex justify-content-between"><strong>${esc(p.name)}</strong><small class="text-muted">${fmtDate(r.date)}</small></div>${R.stars(r.rating)}
          <p class="text-muted mt-2 mb-2">${esc(r.text)}</p><button class="btn btn-sm btn-outline-primary" data-act="edit" data-id="${r.id}"><i class="bi bi-pencil"></i> Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-act="delete" data-id="${r.id}"><i class="bi bi-trash"></i> Delete</button></div></div></div></div>`; }).join('')
        : '<div class="col-12"><div class="panel-card"><div class="empty-state"><i class="bi bi-star"></i>You have not written any reviews yet.</div></div></div>';
    }
    function fillProducts(selectedId) {
      const done = [...new Set(myBookings().filter(b => b.status === 'completed').map(b => b.productId))];
      const reviewed = myReviews().map(r => r.productId);
      const ids = done.filter(id => !reviewed.includes(id) || id == selectedId);
      $('#rvProduct').innerHTML = '<option value="">Select a rented product</option>' + ids.map(id => `<option value="${id}">${esc(pName(id))}</option>`).join('');
      return ids.length;
    }
    function openForm(r, preselect) {
      form.reset(); form.classList.remove('was-validated'); $('#ratingErr').classList.add('d-none');
      const n = fillProducts(r ? r.productId : preselect);
      if (!r && !n) { toast('You have already reviewed all your completed rentals', 'info'); return; }
      form.elements.id.value = r ? r.id : '';
      if (r) { form.elements.productId.value = r.productId; form.elements.text.value = r.text; $('#st' + r.rating).checked = true; }
      else if (preselect) form.elements.productId.value = preselect;
      $('#reviewModalTitle').textContent = r ? 'Edit Review' : 'Write a Review'; modal('#reviewModal').show();
    }
    draw();
    $('#writeReview').addEventListener('click', () => openForm());
    onAction('#myReviews', (act, id) => {
      const r = RD.reviews.find(x => x.id == id);
      if (act === 'edit') openForm(r);
      else ask({ title: 'Delete review?', message: 'Your review will be removed.' }, () => { RD.reviews.splice(RD.reviews.indexOf(r), 1); persist(); draw(); toast('Review deleted'); });
    });
    function persist() { localStorage.setItem(RV_KEY, JSON.stringify(RD.reviews.filter(r => r.id >= 1000))); }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = R.validate(form), rating = form.elements.rating.value;
      $('#ratingErr').classList.toggle('d-none', !!rating);
      if (!ok || !rating) return;
      const id = form.elements.id.value;
      if (id) { const r = RD.reviews.find(x => x.id == id); Object.assign(r, { rating: +rating, text: form.elements.text.value.trim(), productId: +form.elements.productId.value }); toast('Review updated'); }
      else {
        RD.reviews.push({ id: Math.max(999, ...RD.reviews.map(x => x.id)) + 1, productId: +form.elements.productId.value, buyerId: me, rating: +rating,
          text: form.elements.text.value.trim(), date: new Date().toISOString().slice(0, 10) });
        toast('Thanks! Your review has been submitted');
      }
      persist(); modal('#reviewModal').hide(); draw();
    });
    const pre = R.qs('product'); if (pre) setTimeout(() => openForm(null, pre), 300);
  }

  const init = { dashboard: initDashboard, 'my-bookings': initBookings, payments: initPayments, wishlist: initWishlist, reviews: initReviews, profile: R.initProfile };
  document.addEventListener('DOMContentLoaded', () => init[page] && init[page]());
})();
