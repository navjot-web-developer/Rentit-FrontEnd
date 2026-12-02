/* ==========================================================
   Rentit – renter.js
   Page logic for every Renter panel page (keyed by data-page).
   ========================================================== */
(function () {
  'use strict';
  const R = window.Rentit, RD = window.RD;
  const { $, $$, money, fmtDate, toast, esc, badge, DataTable, fillSelect, modal, confirm: ask } = R;
  const page = document.body.dataset.page;
  const user = R.session.get();
  if (!user) return;
  const me = user.id;
  const EXTRA_KEY = 'rentit_renter_products';

  // Merge products this renter added on add-product.html (kept in localStorage until backend exists)
  try { JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]').forEach(p => { if (!RD.product(p.id)) RD.products.push(p); }); } catch (e) { /* ignore */ }

  const mine = () => RD.products.filter(p => p.renterId === me);
  const myBookings = () => RD.bookings.filter(b => b.renterId === me);
  const myPayments = () => RD.payments.filter(p => p.renterId === me);
  const net = p => p.amount - p.commission;
  const pName = id => RD.product(id).name;
  const bName = id => RD.buyer(id).name;
  const nextId = arr => Math.max(0, ...arr.map(x => x.id)) + 1;
  const formData = f => Object.fromEntries(new FormData(f).entries());
  const btn = (act, id, icon, cls, title) => `<button class="btn btn-sm btn-outline-${cls} action-btn" data-act="${act}" data-id="${id}" title="${title}"><i class="bi ${icon}"></i></button>`;
  const buyerCell = b => `<div class="d-flex align-items-center gap-2"><img class="avatar-xs" src="${R.img(b.img)}" alt=""><div class="lh-sm"><div class="fw-semibold">${esc(b.name)}</div><small class="text-muted">${esc(b.city)}</small></div></div>`;
  const onAction = (sel, fn) => $(sel).addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) fn(b.dataset.act, b.dataset.id, b); });
  const statusColors = { pending: '#f59e0b', approved: '#3b82f6', active: '#d97706', completed: '#10b981', cancelled: '#9ca3af', rejected: '#ef4444' };
  const earnSeries = { labels: RD.monthly.labels, data: [4200, 6100, 5800, 7400, 9100, 10300] };

  /* ---------------- Dashboard ---------------- */
  function initDashboard() {
    const bk = myBookings();
    $('#stTotal').textContent = mine().length;
    $('#stActive').textContent = mine().filter(p => p.status === 'approved').length;
    $('#stPending').textContent = mine().filter(p => p.status === 'pending').length;
    $('#stBookings').textContent = bk.length;
    $('#stCompleted').textContent = bk.filter(b => b.status === 'completed').length;
    $('#stEarnings').textContent = money(myPayments().filter(p => p.status === 'paid').reduce((s, p) => s + net(p), 0));

    R.chart('earnChart', { type: 'bar', data: { labels: earnSeries.labels, datasets: [{ label: 'Earnings (₹)', data: earnSeries.data, backgroundColor: '#fcd34d', borderRadius: 8 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } }, plugins: { legend: { display: false } } } });
    const st = {}; bk.forEach(b => st[b.status] = (st[b.status] || 0) + 1);
    R.chart('statusChart', { type: 'doughnut', data: { labels: Object.keys(st).map(s => s[0].toUpperCase() + s.slice(1)), datasets: [{ data: Object.values(st), backgroundColor: Object.keys(st).map(s => statusColors[s]), borderWidth: 0 }] }, options: { cutout: '65%', plugins: { legend: { position: 'bottom' } } } });

    $('#recentReq').innerHTML = [...bk].reverse().slice(0, 5).map(b => `<tr><td>${esc(pName(b.productId))}</td><td>${esc(bName(b.buyerId))}</td><td class="small text-nowrap">${fmtDate(b.from)}</td><td>${money(b.amount)}</td><td>${badge(b.status)}</td></tr>`).join('') || '<tr><td colspan="5" class="text-center text-muted py-4">No bookings yet</td></tr>';
    const top = mine().map(p => ({ p, n: bk.filter(b => b.productId === p.id).length })).sort((a, b) => b.n - a.n).slice(0, 4);
    $('#topProducts').innerHTML = top.map(t => `<div class="d-flex align-items-center gap-3 p-3 border-bottom"><img class="tbl-img" src="${R.prodImg(t.p)}" alt="">
      <div class="flex-grow-1"><div class="fw-semibold">${esc(t.p.name)}</div><small class="text-muted">${R.stars(t.p.rating)} ${t.p.rating}</small></div><span class="badge-soft bs-primary">${t.n} bookings</span></div>`).join('')
      || '<div class="empty-state"><i class="bi bi-box-seam"></i>No products yet</div>';
  }

  /* ---------------- My Products ---------------- */
  function initMyProducts() {
    const form = $('#productForm'); fillSelect('#mpCat', RD.categories.map(c => c.name));
    R.previewImages($('#editImages'), '#editPreview', true);
    const dt = new DataTable({ tbody: '#mpBody', search: '#mpSearch', pager: '#mpPager', info: '#mpInfo', cols: 7, data: mine(), perPage: 6,
      text: p => [p.name, p.cat, p.status].join(' '),
      row: (p, i) => `<tr><td>${p.id}</td><td><div class="d-flex align-items-center gap-2"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><div class="lh-sm"><strong>${esc(p.name)}</strong><br><small class="text-muted">${esc(p.city)}</small></div></div></td>
        <td>${esc(p.cat)}</td><td>${money(p.price)}</td>
        <td><div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" data-act="avail" data-id="${p.id}" ${p.available ? 'checked' : ''}><label class="form-check-label small">${p.available ? 'Available' : 'Unavailable'}</label></div></td>
        <td>${badge(p.status)}</td><td class="text-nowrap">${btn('view', p.id, 'bi-eye', 'secondary', 'View')} ${btn('edit', p.id, 'bi-pencil', 'primary', 'Edit')} ${btn('delete', p.id, 'bi-trash', 'danger', 'Delete')}</td></tr>` });
    $('#mpFilter').addEventListener('change', e => dt.setFilter(p => !e.target.value || p.status === e.target.value));
    onAction('#mpBody', (act, id) => {
      const p = RD.product(id);
      if (act === 'avail') { p.available = !p.available; dt.render(); toast(`${p.name} marked ${p.available ? 'available' : 'unavailable'}`, 'info'); }
      else if (act === 'view') {
        const revs = RD.reviews.filter(r => r.productId === p.id).length;
        $('#productViewBody').innerHTML = `<div class="row g-4"><div class="col-md-5"><img class="w-100 rounded-3 mb-2" src="${R.prodImg(p)}" alt="">
          <div class="row g-2">${p.images.slice(1).map(im => `<div class="col-6"><img class="w-100 rounded-3" src="${R.ROOT + im}" alt=""></div>`).join('')}</div></div>
          <div class="col-md-7"><h4 class="fw-bold">${esc(p.name)}</h4>${badge(p.status)} ${badge(p.available ? 'available' : 'unavailable')}
          <p class="text-muted mt-2">${esc(p.desc)}</p><table class="table table-sm mb-0"><tr><td class="text-muted">Category</td><td>${esc(p.cat)}</td></tr>
          <tr><td class="text-muted">Price</td><td>${money(p.price)}/day · ${money(p.week)}/week · ${money(p.month)}/month</td></tr><tr><td class="text-muted">Deposit</td><td>${money(p.deposit)}</td></tr>
          <tr><td class="text-muted">Rating</td><td>${R.stars(p.rating)} ${p.rating} (${revs} reviews)</td></tr></table></div></div>`;
        modal('#productView').show();
      } else if (act === 'edit') {
        form.classList.remove('was-validated'); form.elements.id.value = p.id;
        ['name', 'cat', 'city', 'price', 'week', 'month', 'deposit', 'desc'].forEach(k => form.elements[k].value = p[k]); form.elements.available.value = String(p.available);
        $('#editPreview').innerHTML = ''; modal('#productModal').show();
      } else if (act === 'delete') {
        ask({ title: 'Delete product?', message: `"${p.name}" will be removed from your listings.` }, () => {
          RD.products.splice(RD.products.indexOf(p), 1); dt.setData(mine()); toast('Product deleted');
        });
      }
    });
    form.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(form)) return; const d = formData(form), p = RD.product(d.id);
      Object.assign(p, { name: d.name, cat: d.cat, city: d.city, price: +d.price, week: +d.week, month: +d.month, deposit: +d.deposit, available: d.available === 'true', desc: d.desc, status: p.status === 'rejected' ? 'pending' : p.status });
      modal('#productModal').hide(); dt.render(); toast('Product updated successfully');
    });
  }

  /* ---------------- Add Product ---------------- */
  function initAddProduct() {
    const form = $('#addProductForm'), imgs = $('#apImages');
    fillSelect('#apCat', RD.categories.filter(c => c.status === 'active').map(c => c.name), 'Select category');
    R.previewImages(imgs, '#apPreview', true);
    $('#apFrom').value = new Date().toISOString().slice(0, 10);
    let touched = false;
    ['apWeek', 'apMonth'].forEach(id => $('#' + id).addEventListener('input', () => touched = true));
    $('#apDay').addEventListener('input', e => { if (!touched) { $('#apWeek').value = Math.round(e.target.value * 6) || ''; $('#apMonth').value = Math.round(e.target.value * 22) || ''; } });
    $('#apReset').addEventListener('click', () => { $('#apPreview').innerHTML = ''; touched = false; form.classList.remove('was-validated'); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!R.validate(form)) { toast('Please fill all required fields', 'error'); return; }
      if (!imgs.files.length) { toast('Please upload at least one product image', 'error'); return; }
      const d = formData(form), id = Math.max(100, nextId(RD.products));
      const specs = {}; (d.specs || '').split('\n').forEach(l => { const [k, ...v] = l.split(':'); if (k && v.length) specs[k.trim()] = v.join(':').trim(); });
      const ph = 1 + (id % 12), imgsArr = [1, 2, 3].map(v => `assets/images/p${ph}-${v}.svg`);
      const prod = { id, name: d.name, cat: d.cat, price: +d.price, week: +d.week, month: +d.month, deposit: +d.deposit, city: d.city, renterId: me, rating: 0, reviews: 0,
        status: 'pending', available: d.available === 'true', added: new Date().toISOString().slice(0, 10), desc: d.desc, specs: Object.keys(specs).length ? specs : { Condition: 'Good' }, img: imgsArr[0], images: imgsArr };
      const list = JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]'); list.push(prod); localStorage.setItem(EXTRA_KEY, JSON.stringify(list));
      toast('Product submitted for admin approval!', 'success');
      setTimeout(() => location.href = 'my-products.html', 1300);
    });
  }

  /* ---------------- Booking Requests ---------------- */
  function initRequests() {
    const box = $('#reqList');
    function draw() {
      const reqs = myBookings().filter(b => b.status === 'pending');
      box.innerHTML = reqs.length ? reqs.map(b => { const p = RD.product(b.productId), by = RD.buyer(b.buyerId);
        return `<div class="col-lg-6"><div class="request-card h-100">
          <div class="d-flex gap-3 mb-3"><img class="tbl-img" style="width:64px;height:64px" src="${R.prodImg(p)}" alt=""><div class="flex-grow-1"><div class="d-flex justify-content-between"><strong>${esc(p.name)}</strong>${badge('pending')}</div>
            <small class="text-muted">${b.id}</small></div></div>
          <div class="row g-2 small mb-3"><div class="col-6"><div class="text-muted">Buyer</div>${buyerCell(by)}</div>
            <div class="col-6"><div class="text-muted">Booking amount</div><div class="fs-5 fw-bold text-primary">${money(b.amount)}</div></div>
            <div class="col-12"><div class="text-muted">Dates</div><i class="bi bi-calendar-event me-1"></i><strong>${fmtDate(b.from)} → ${fmtDate(b.to)}</strong> (${b.days} day${b.days > 1 ? 's' : ''})</div></div>
          <div class="d-flex gap-2"><button class="btn btn-success flex-grow-1" data-act="accept" data-id="${b.id}"><i class="bi bi-check-lg me-1"></i>Accept</button>
            <button class="btn btn-outline-danger flex-grow-1" data-act="reject" data-id="${b.id}"><i class="bi bi-x-lg me-1"></i>Reject</button>
            <button class="btn btn-outline-secondary" data-act="buyer" data-id="${b.id}" title="Buyer details"><i class="bi bi-person"></i></button></div>
        </div></div>`; }).join('') : '<div class="col-12"><div class="panel-card"><div class="empty-state"><i class="bi bi-inbox"></i>No pending booking requests</div></div></div>';
    }
    draw();
    onAction('#reqList', (act, id) => {
      const b = RD.bookings.find(x => x.id === id);
      if (act === 'accept') { b.status = 'approved'; draw(); toast(`Booking ${id} accepted`); }
      else if (act === 'reject') ask({ title: 'Reject this request?', message: 'The buyer will be notified.', btn: 'Yes, reject', variant: 'warning' }, () => { b.status = 'rejected'; draw(); toast(`Booking ${id} rejected`, 'info'); });
      else {
        const by = RD.buyer(b.buyerId);
        $('#buyerViewBody').innerHTML = `<div class="d-flex align-items-center gap-3 mb-3"><img class="avatar-lg" style="width:80px;height:80px" src="${R.img(by.img)}" alt=""><div><h5 class="fw-bold mb-0">${esc(by.name)}</h5><span class="text-muted">Member since ${fmtDate(by.joined)}</span></div></div>
          <table class="table table-sm mb-0"><tr><td class="text-muted">Email</td><td>${esc(by.email)}</td></tr><tr><td class="text-muted">Phone</td><td>${esc(by.phone)}</td></tr>
          <tr><td class="text-muted">Address</td><td>${esc(by.address)}, ${esc(by.city)}, ${esc(by.state)} - ${esc(by.pincode)}</td></tr>
          <tr><td class="text-muted">Total bookings</td><td>${RD.bookings.filter(x => x.buyerId === by.id).length}</td></tr></table>`;
        modal('#buyerView').show();
      }
    });
  }

  /* ---------------- My Bookings ---------------- */
  function initBookings() {
    let tab = 'all';
    const inTab = (b, t) => t === 'all' || (t === 'cancelled' ? ['cancelled', 'rejected'].includes(b.status) : b.status === t);
    const counts = () => ['all', 'pending', 'approved', 'active', 'completed', 'cancelled'].forEach(t => $('#cnt-' + t).textContent = myBookings().filter(b => inTab(b, t)).length);
    counts();
    const dt = new DataTable({ tbody: '#bkBody', search: '#bkSearch', pager: '#bkPager', info: '#bkInfo', cols: 7, data: myBookings(),
      text: b => [b.id, pName(b.productId), bName(b.buyerId), b.status].join(' '),
      row: b => `<tr><td class="fw-semibold">${b.id}</td><td>${esc(pName(b.productId))}</td><td>${esc(bName(b.buyerId))}</td>
        <td class="small text-nowrap">${fmtDate(b.from)} → ${fmtDate(b.to)}</td><td>${money(b.amount)}</td><td>${badge(b.status)}</td>
        <td class="text-nowrap">${btn('view', b.id, 'bi-eye', 'primary', 'Details')}${b.status === 'approved' ? ' ' + btn('active', b.id, 'bi-box-arrow-right', 'info', 'Mark handed over') : ''}${b.status === 'active' ? ' ' + btn('complete', b.id, 'bi-check2-all', 'success', 'Mark returned / completed') : ''}</td></tr>` });
    $$('#bkTabs [data-tab]').forEach(t => t.addEventListener('click', () => { $$('#bkTabs .nav-link').forEach(x => x.classList.remove('active')); t.classList.add('active'); tab = t.dataset.tab; dt.setFilter(b => inTab(b, tab)); }));
    onAction('#bkBody', (act, id) => {
      const b = RD.bookings.find(x => x.id === id);
      if (act === 'active') { b.status = 'active'; toast('Item marked as handed over'); }
      else if (act === 'complete') { b.status = 'completed'; toast('Booking completed – earnings credited'); }
      else {
        const p = RD.product(b.productId), by = RD.buyer(b.buyerId);
        $('#bookingViewBody').innerHTML = `<div class="d-flex justify-content-between mb-3"><h5 class="fw-bold mb-0">${b.id}</h5>${badge(b.status)}</div>
          <div class="row g-3"><div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="text-muted small">Product</div><div class="d-flex gap-2 align-items-center"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><strong>${esc(p.name)}</strong></div></div></div>
          <div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="text-muted small">Buyer</div>${buyerCell(by)}<div class="small mt-1"><i class="bi bi-telephone"></i> ${esc(by.phone)}</div></div></div>
          <div class="col-12"><div class="p-3 bg-light rounded-3 d-flex flex-wrap justify-content-between gap-2"><span><i class="bi bi-calendar-event"></i> ${fmtDate(b.from)} → ${fmtDate(b.to)} (${b.days} days)</span><strong class="text-primary">${money(b.amount)}</strong></div></div></div>`;
        modal('#bookingView').show(); return;
      }
      counts(); dt.render();
    });
  }

  /* ---------------- Earnings ---------------- */
  function initEarnings() {
    const pays = myPayments(), ym = new Date().toISOString().slice(0, 7);
    const sum = (arr, f) => arr.reduce((s, p) => s + f(p), 0);
    $('#enTotal').textContent = money(sum(pays.filter(p => p.status === 'paid'), net));
    $('#enMonth').textContent = money(sum(pays.filter(p => p.status === 'paid' && p.date.startsWith(ym)), net));
    $('#enPending').textContent = money(sum(pays.filter(p => p.status === 'pending'), net));
    $('#enFee').textContent = money(sum(pays.filter(p => p.status === 'paid'), p => p.commission));
    R.chart('earnChart', { type: 'line', data: { labels: earnSeries.labels, datasets: [{ label: 'Earnings (₹)', data: earnSeries.data, borderColor: '#d97706', backgroundColor: 'rgba(8,145,178,.12)', fill: true, tension: .4 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } }, plugins: { legend: { display: false } } } });
    const dt = new DataTable({ tbody: '#enBody', search: '#enSearch', pager: '#enPager', info: '#enInfo', cols: 9, data: pays, perPage: 6,
      text: p => [p.id, p.bookingId, bName(p.buyerId), p.status].join(' '),
      row: p => { const b = RD.bookings.find(x => x.id === p.bookingId); return `<tr><td class="fw-semibold">${p.id}</td><td>${p.bookingId}</td><td>${esc(pName(b.productId))}</td><td>${esc(bName(p.buyerId))}</td><td>${fmtDate(p.date)}</td>
        <td>${money(p.amount)}</td><td class="text-danger">-${money(p.commission)}</td><td class="fw-semibold">${money(net(p))}</td><td>${badge(p.status)}</td></tr>`; } });
    $('#enFilter').addEventListener('change', e => dt.setFilter(p => !e.target.value || p.status === e.target.value));
    $('#exportEarn').addEventListener('click', () => {
      R.downloadCSV('rentit-earnings.csv', [['Txn ID', 'Booking', 'Buyer', 'Date', 'Gross', 'Fee', 'Net', 'Status']].concat(pays.map(p => [p.id, p.bookingId, bName(p.buyerId), p.date, p.amount, p.commission, net(p), p.status])));
      toast('Transactions exported');
    });
    const bf = $('#bankForm');
    $('#editBank').addEventListener('click', () => { bf.elements.bank.value = $('#bankName').textContent; bf.elements.holder.value = $('#bankHolder').textContent; bf.elements.acc.value = ''; bf.elements.ifsc.value = $('#bankIfsc').textContent; modal('#bankModal').show(); });
    bf.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(bf)) return;
      $('#bankName').textContent = bf.elements.bank.value; $('#bankHolder').textContent = bf.elements.holder.value;
      $('#bankNo').textContent = 'XXXX XXXX ' + bf.elements.acc.value.slice(-4); $('#bankIfsc').textContent = bf.elements.ifsc.value.toUpperCase();
      modal('#bankModal').hide(); toast('Payment details updated');
    });
  }

  /* ---------------- Reviews ---------------- */
  function initReviews() {
    const ids = mine().map(p => p.id), revs = RD.reviews.filter(r => ids.includes(r.productId));
    const avg = revs.length ? revs.reduce((s, r) => s + r.rating, 0) / revs.length : 0;
    $('#avgRating').textContent = avg.toFixed(1); $('#avgStars').innerHTML = R.stars(avg); $('#totalReviews').textContent = `Based on ${revs.length} reviews`;
    $('#ratingBars').innerHTML = [5, 4, 3, 2, 1].map(n => { const c = revs.filter(r => r.rating === n).length, pc = revs.length ? c / revs.length * 100 : 0;
      return `<div class="d-flex align-items-center gap-2 small mb-1"><span style="width:28px">${n} ★</span><div class="progress flex-grow-1" style="height:8px"><div class="progress-bar bg-warning" style="width:${pc}%"></div></div><span style="width:20px" class="text-end">${c}</span></div>`; }).join('');
    $('#prodRatings').innerHTML = mine().map(p => { const rv = revs.filter(r => r.productId === p.id), a = rv.length ? rv.reduce((s, r) => s + r.rating, 0) / rv.length : 0;
      return `<tr><td><div class="d-flex align-items-center gap-2"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><strong>${esc(p.name)}</strong></div></td><td class="text-nowrap">${R.stars(a)} <strong>${a ? a.toFixed(1) : '–'}</strong></td><td>${rv.length}</td></tr>`; }).join('');
    function draw(f) {
      const list = revs.filter(r => !f || r.rating === +f);
      $('#reviewList').innerHTML = list.length ? list.map(r => { const b = RD.buyer(r.buyerId); return `<div class="d-flex gap-3 pb-3 mb-3 border-bottom"><img class="avatar-sm" src="${R.img(b.img)}" alt="">
        <div><div class="fw-bold">${esc(b.name)} <small class="text-muted fw-normal">on ${esc(pName(r.productId))} · ${fmtDate(r.date)}</small></div>${R.stars(r.rating)}<p class="text-muted mb-0 mt-1">${esc(r.text)}</p></div></div>`; }).join('')
        : '<div class="empty-state"><i class="bi bi-chat-square-text"></i>No reviews found</div>';
    }
    draw(); $('#rvFilter').addEventListener('change', e => draw(e.target.value));
  }

  const init = { dashboard: initDashboard, 'my-products': initMyProducts, 'add-product': initAddProduct, 'booking-requests': initRequests, bookings: initBookings, earnings: initEarnings, reviews: initReviews, profile: R.initProfile };
  document.addEventListener('DOMContentLoaded', () => init[page] && init[page]());
})();
