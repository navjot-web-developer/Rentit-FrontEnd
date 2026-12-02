/* ==========================================================
   Rentit – admin.js
   Page logic for every Admin panel page (keyed by data-page).
   Replace the RD.* array operations with fetch() calls to your
   Express API when the backend is ready.
   ========================================================== */
(function () {
  'use strict';
  const R = window.Rentit, RD = window.RD;
  const { $, $$, money, fmtDate, toast, esc, badge, DataTable, fillSelect, modal, confirm: ask } = R;
  const page = document.body.dataset.page;

  const userCell = u => `<div class="d-flex align-items-center gap-2"><img class="avatar-xs" src="${R.img(u.img)}" alt="">
    <div class="lh-sm"><div class="fw-semibold">${esc(u.name)}</div><small class="text-muted">${esc(u.email)}</small></div></div>`;
  const btn = (act, id, icon, cls, title) => `<button class="btn btn-sm btn-outline-${cls} action-btn" data-act="${act}" data-id="${id}" title="${title}"><i class="bi ${icon}"></i></button>`;
  const formData = f => Object.fromEntries(new FormData(f).entries());
  const pName = id => RD.product(id).name;
  const bName = id => RD.buyer(id).name;
  const rName = id => RD.renter(id).name;
  const nextId = arr => Math.max(0, ...arr.map(x => x.id)) + 1;
  function onAction(tbodySel, fn) {
    $(tbodySel).addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) fn(b.dataset.act, b.dataset.id); });
  }
  const CHART_COLORS = ['#059669', '#f59e0b', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b'];
  const statusColors = { pending: '#f59e0b', approved: '#3b82f6', active: '#059669', completed: '#10b981', cancelled: '#9ca3af', rejected: '#ef4444' };

  /* ---------------- Dashboard ---------------- */
  function initDashboard() {
    const paid = RD.payments.filter(p => p.status === 'paid');
    $('#stUsers').textContent = RD.renters.length + RD.buyers.length;
    $('#stRenters').textContent = RD.renters.length;
    $('#stBuyers').textContent = RD.buyers.length;
    $('#stProducts').textContent = RD.products.length;
    $('#stBookings').textContent = RD.bookings.length;
    $('#stRevenue').textContent = money(paid.reduce((s, p) => s + p.commission, 0));

    R.chart('revChart', {
      data: { labels: RD.monthly.labels, datasets: [
        { type: 'bar', label: 'Revenue (₹)', data: RD.monthly.revenue, backgroundColor: '#a7f3d0', borderRadius: 8, yAxisID: 'y' },
        { type: 'line', label: 'Bookings', data: RD.monthly.bookings, borderColor: '#059669', backgroundColor: '#059669', tension: .35, yAxisID: 'y1' }] },
      options: { scales: { y: { grid: { color: '#f1f5f9' } }, y1: { position: 'right', grid: { display: false } } }, plugins: { legend: { position: 'bottom' } } }
    });
    const st = {}; RD.bookings.forEach(b => st[b.status] = (st[b.status] || 0) + 1);
    R.chart('statusChart', { type: 'doughnut', data: { labels: Object.keys(st).map(s => s[0].toUpperCase() + s.slice(1)), datasets: [{ data: Object.values(st), backgroundColor: Object.keys(st).map(s => statusColors[s]), borderWidth: 0 }] },
      options: { cutout: '65%', plugins: { legend: { position: 'bottom' } } } });

    $('#recentBookings').innerHTML = [...RD.bookings].reverse().slice(0, 6).map(b => `<tr><td class="fw-semibold">${b.id}</td><td>${esc(pName(b.productId))}</td><td>${esc(bName(b.buyerId))}</td><td>${money(b.amount)}</td><td>${badge(b.status)}</td></tr>`).join('');

    function drawPending() {
      const pend = RD.products.filter(p => p.status === 'pending');
      $('#pendingList').innerHTML = pend.length ? pend.map(p => `<div class="d-flex align-items-center gap-3 p-3 border-bottom">
        <img class="tbl-img" src="${R.prodImg(p)}" alt=""><div class="flex-grow-1"><div class="fw-semibold">${esc(p.name)}</div><small class="text-muted">by ${esc(rName(p.renterId))}</small></div>
        <button class="btn btn-sm btn-success action-btn" data-act="approve" data-id="${p.id}" title="Approve"><i class="bi bi-check-lg"></i></button>
        <button class="btn btn-sm btn-danger action-btn" data-act="reject" data-id="${p.id}" title="Reject"><i class="bi bi-x-lg"></i></button></div>`).join('')
        : '<div class="empty-state"><i class="bi bi-check2-all"></i>All caught up!</div>';
    }
    drawPending();
    $('#pendingList').addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const p = RD.product(b.dataset.id); p.status = b.dataset.act === 'approve' ? 'approved' : 'rejected';
      toast(`${p.name} ${p.status}`, p.status === 'approved' ? 'success' : 'error'); drawPending();
    });
  }

  /* ---------------- Renters ---------------- */
  function initRenters() {
    const form = $('#renterForm'), pw = form.elements.password;
    fillSelect(form.elements.state, R.STATES);
    const dt = new DataTable({ tbody: '#rtBody', search: '#rtSearch', pager: '#rtPager', info: '#rtInfo', cols: 8, data: RD.renters,
      text: r => [r.name, r.email, r.phone, r.city, r.status].join(' '),
      row: r => `<tr><td>${r.id}</td><td>${userCell(r)}</td><td>${esc(r.phone)}</td><td>${esc(r.city)}</td>
        <td>${RD.products.filter(p => p.renterId === r.id).length}</td><td>${fmtDate(r.joined)}</td><td>${badge(r.status)}</td>
        <td class="text-nowrap">${btn('edit', r.id, 'bi-pencil', 'primary', 'Edit')} ${btn('toggle', r.id, r.status === 'active' ? 'bi-toggle-on' : 'bi-toggle-off', r.status === 'active' ? 'success' : 'secondary', r.status === 'active' ? 'Deactivate' : 'Activate')} ${btn('delete', r.id, 'bi-trash', 'danger', 'Delete')}</td></tr>` });
    $('#rtFilter').addEventListener('change', e => dt.setFilter(r => !e.target.value || r.status === e.target.value));

    $('#addRenterBtn').addEventListener('click', () => {
      form.reset(); form.classList.remove('was-validated'); form.elements.id.value = '';
      $('#pwWrap').classList.remove('d-none'); pw.required = true; $('#renterModalTitle').textContent = 'Add Renter'; modal('#renterModal').show();
    });
    onAction('#rtBody', (act, id) => {
      const r = RD.renter(id);
      if (act === 'edit') {
        form.classList.remove('was-validated');
        ['name', 'email', 'phone', 'city', 'state', 'pincode', 'address'].forEach(k => form.elements[k].value = r[k]);
        form.elements.id.value = r.id; $('#pwWrap').classList.add('d-none'); pw.required = false;
        $('#renterModalTitle').textContent = 'Edit Renter'; modal('#renterModal').show();
      } else if (act === 'toggle') {
        r.status = r.status === 'active' ? 'inactive' : 'active'; dt.render(); toast(`${r.name} is now ${r.status}`, r.status === 'active' ? 'success' : 'info');
      } else if (act === 'delete') {
        ask({ title: 'Delete renter?', message: `${r.name} and their account will be removed permanently.` }, () => {
          RD.renters.splice(RD.renters.indexOf(r), 1); dt.render(); toast('Renter deleted', 'success');
        });
      }
    });
    form.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(form)) return;
      const d = formData(form);
      if (d.id) { Object.assign(RD.renter(d.id), { name: d.name, email: d.email, phone: d.phone, city: d.city, state: d.state, pincode: d.pincode, address: d.address }); toast('Renter updated successfully'); }
      else {
        RD.renters.push({ id: nextId(RD.renters), name: d.name, email: d.email, phone: d.phone, city: d.city, state: d.state, pincode: d.pincode, address: d.address,
          img: 'avatar-' + (1 + RD.renters.length % 8) + '.svg', status: 'active', joined: new Date().toISOString().slice(0, 10) });
        toast('Renter added successfully');
      }
      modal('#renterModal').hide(); dt.render();
    });
  }

  /* ---------------- Buyers ---------------- */
  function initBuyers() {
    const form = $('#buyerForm'); fillSelect(form.elements.state, R.STATES);
    const dt = new DataTable({ tbody: '#byBody', search: '#bySearch', pager: '#byPager', info: '#byInfo', cols: 8, data: RD.buyers,
      text: b => [b.name, b.email, b.phone, b.city, b.status].join(' '),
      row: b => `<tr><td>${b.id}</td><td>${userCell(b)}</td><td>${esc(b.phone)}</td><td>${esc(b.city)}</td>
        <td>${RD.bookings.filter(x => x.buyerId === b.id).length}</td><td>${fmtDate(b.joined)}</td><td>${badge(b.status)}</td>
        <td class="text-nowrap">${btn('edit', b.id, 'bi-pencil', 'primary', 'Edit')} ${btn('toggle', b.id, b.status === 'active' ? 'bi-toggle-on' : 'bi-toggle-off', b.status === 'active' ? 'success' : 'secondary', b.status === 'active' ? 'Deactivate' : 'Activate')}</td></tr>` });
    $('#byFilter').addEventListener('change', e => dt.setFilter(b => !e.target.value || b.status === e.target.value));
    onAction('#byBody', (act, id) => {
      const b = RD.buyer(id);
      if (act === 'edit') {
        form.classList.remove('was-validated');
        ['name', 'email', 'phone', 'city', 'state', 'pincode', 'address'].forEach(k => form.elements[k].value = b[k]);
        form.elements.id.value = b.id; modal('#buyerModal').show();
      } else { b.status = b.status === 'active' ? 'inactive' : 'active'; dt.render(); toast(`${b.name} is now ${b.status}`, b.status === 'active' ? 'success' : 'info'); }
    });
    form.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(form)) return;
      const d = formData(form); Object.assign(RD.buyer(d.id), { name: d.name, email: d.email, phone: d.phone, city: d.city, state: d.state, pincode: d.pincode, address: d.address });
      modal('#buyerModal').hide(); dt.render(); toast('Buyer details updated');
    });
  }

  /* ---------------- Categories ---------------- */
  function initCategories() {
    const form = $('#catForm');
    const dt = new DataTable({ tbody: '#ctBody', search: '#ctSearch', pager: '#ctPager', info: '#ctInfo', cols: 6, data: RD.categories, perPage: 6,
      text: c => [c.name, c.desc, c.status].join(' '),
      row: c => `<tr><td>${c.id}</td><td><div class="d-flex align-items-center gap-2"><span class="ic ic-indigo d-grid rounded-3" style="width:38px;height:38px;place-items:center"><i class="bi ${c.icon}"></i></span><strong>${esc(c.name)}</strong></div></td>
        <td class="text-muted">${esc(c.desc)}</td><td>${RD.products.filter(p => p.cat === c.name).length}</td><td>${badge(c.status)}</td>
        <td class="text-nowrap">${btn('edit', c.id, 'bi-pencil', 'primary', 'Edit')} ${btn('delete', c.id, 'bi-trash', 'danger', 'Delete')}</td></tr>` });
    $('#addCatBtn').addEventListener('click', () => { form.reset(); form.classList.remove('was-validated'); form.elements.id.value = ''; $('#catModalTitle').textContent = 'Add Category'; modal('#catModal').show(); });
    onAction('#ctBody', (act, id) => {
      const c = RD.categories.find(x => x.id == id);
      if (act === 'edit') {
        form.classList.remove('was-validated'); ['name', 'desc', 'icon', 'status'].forEach(k => form.elements[k].value = c[k]); form.elements.id.value = c.id;
        $('#catModalTitle').textContent = 'Edit Category'; modal('#catModal').show();
      } else {
        const n = RD.products.filter(p => p.cat === c.name).length;
        if (n) { toast(`Cannot delete: ${n} product(s) use this category`, 'error'); return; }
        ask({ title: 'Delete category?', message: `"${c.name}" will be removed.` }, () => { RD.categories.splice(RD.categories.indexOf(c), 1); dt.render(); toast('Category deleted'); });
      }
    });
    form.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(form)) return; const d = formData(form);
      if (d.id) { const c = RD.categories.find(x => x.id == d.id); RD.products.forEach(p => { if (p.cat === c.name) p.cat = d.name; }); Object.assign(c, { name: d.name, desc: d.desc, icon: d.icon, status: d.status }); toast('Category updated'); }
      else { RD.categories.push({ id: nextId(RD.categories), name: d.name, desc: d.desc, icon: d.icon, status: d.status }); toast('Category added'); }
      modal('#catModal').hide(); dt.render();
    });
  }

  /* ---------------- Products ---------------- */
  function initProducts() {
    const form = $('#productForm'); fillSelect('#prCat', RD.categories.map(c => c.name));
    const dt = new DataTable({ tbody: '#prBody', search: '#prSearch', pager: '#prPager', info: '#prInfo', cols: 8, data: RD.products,
      text: p => [p.name, p.cat, rName(p.renterId), p.status].join(' '),
      row: p => `<tr><td>${p.id}</td><td><div class="d-flex align-items-center gap-2"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><strong>${esc(p.name)}</strong></div></td>
        <td>${esc(p.cat)}</td><td>${esc(rName(p.renterId))}</td><td>${money(p.price)}</td><td>${badge(p.available ? 'available' : 'unavailable')}</td><td>${badge(p.status)}</td>
        <td class="text-nowrap">${btn('view', p.id, 'bi-eye', 'secondary', 'View')}
        ${p.status !== 'approved' ? btn('approve', p.id, 'bi-check-lg', 'success', 'Approve') : ''}${p.status !== 'rejected' ? ' ' + btn('reject', p.id, 'bi-x-lg', 'warning', 'Reject') : ''}
        ${btn('edit', p.id, 'bi-pencil', 'primary', 'Edit')} ${btn('delete', p.id, 'bi-trash', 'danger', 'Delete')}</td></tr>` });
    $('#prFilter').addEventListener('change', e => dt.setFilter(p => !e.target.value || p.status === e.target.value));
    onAction('#prBody', (act, id) => {
      const p = RD.product(id);
      if (act === 'view') {
        $('#productViewBody').innerHTML = `<div class="row g-4"><div class="col-md-5"><img class="w-100 rounded-3" src="${R.prodImg(p)}" alt=""></div>
          <div class="col-md-7"><h4 class="fw-bold">${esc(p.name)}</h4>${badge(p.status)} ${badge(p.available ? 'available' : 'unavailable')}
          <p class="text-muted mt-2">${esc(p.desc)}</p><table class="table table-sm mb-0"><tr><td class="text-muted">Category</td><td>${esc(p.cat)}</td></tr>
          <tr><td class="text-muted">Renter</td><td>${esc(rName(p.renterId))}</td></tr><tr><td class="text-muted">Location</td><td>${esc(p.city)}</td></tr>
          <tr><td class="text-muted">Price</td><td>${money(p.price)}/day · ${money(p.week)}/week · ${money(p.month)}/month</td></tr>
          <tr><td class="text-muted">Listed on</td><td>${fmtDate(p.added)}</td></tr></table></div></div>`;
        modal('#productView').show();
      } else if (act === 'approve' || act === 'reject') {
        p.status = act === 'approve' ? 'approved' : 'rejected'; dt.render(); toast(`${p.name} ${p.status}`, act === 'approve' ? 'success' : 'info');
      } else if (act === 'edit') {
        form.classList.remove('was-validated'); form.elements.id.value = p.id;
        ['name', 'cat', 'price', 'status', 'desc'].forEach(k => form.elements[k].value = p[k]); form.elements.available.value = String(p.available);
        modal('#productModal').show();
      } else if (act === 'delete') {
        ask({ title: 'Delete product?', message: `"${p.name}" will be removed from the marketplace.` }, () => { RD.products.splice(RD.products.indexOf(p), 1); dt.render(); toast('Product deleted'); });
      }
    });
    form.addEventListener('submit', e => {
      e.preventDefault(); if (!R.validate(form)) return; const d = formData(form), p = RD.product(d.id);
      Object.assign(p, { name: d.name, cat: d.cat, price: +d.price, week: Math.round(d.price * 6), month: Math.round(d.price * 22), status: d.status, available: d.available === 'true', desc: d.desc });
      modal('#productModal').hide(); dt.render(); toast('Product updated');
    });
  }

  /* ---------------- Bookings ---------------- */
  function initBookings() {
    const dt = new DataTable({ tbody: '#bkBody', search: '#bkSearch', pager: '#bkPager', info: '#bkInfo', cols: 8, data: RD.bookings,
      text: b => [b.id, pName(b.productId), bName(b.buyerId), rName(b.renterId), b.status].join(' '),
      row: b => `<tr><td class="fw-semibold">${b.id}</td><td>${esc(pName(b.productId))}</td><td>${esc(bName(b.buyerId))}</td><td>${esc(rName(b.renterId))}</td>
        <td class="text-nowrap small">${fmtDate(b.from)} → ${fmtDate(b.to)}<br><span class="text-muted">${b.days} day(s)</span></td><td>${money(b.amount)}</td><td>${badge(b.status)}</td>
        <td>${btn('view', b.id, 'bi-eye', 'primary', 'View details')}</td>` });
    $('#bkFilter').addEventListener('change', e => dt.setFilter(b => !e.target.value || b.status === e.target.value));
    onAction('#bkBody', (act, id) => {
      const b = RD.bookings.find(x => x.id === id), p = RD.product(b.productId), buyer = RD.buyer(b.buyerId), rn = RD.renter(b.renterId);
      $('#bookingViewBody').innerHTML = `<div class="d-flex justify-content-between mb-3"><h5 class="fw-bold mb-0">${b.id}</h5>${badge(b.status)}</div>
        <div class="row g-3"><div class="col-md-6"><div class="p-3 bg-light rounded-3 h-100"><div class="text-muted small mb-1">Product</div><div class="d-flex gap-2 align-items-center"><img class="tbl-img" src="${R.prodImg(p)}" alt=""><strong>${esc(p.name)}</strong></div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3 h-100"><div class="text-muted small mb-1">Rental period</div><strong>${fmtDate(b.from)} → ${fmtDate(b.to)}</strong><div class="text-muted">${b.days} day(s)</div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="text-muted small mb-1">Buyer</div>${userCell(buyer)}<div class="small mt-2"><i class="bi bi-telephone"></i> ${esc(buyer.phone)}</div></div></div>
        <div class="col-md-6"><div class="p-3 bg-light rounded-3"><div class="text-muted small mb-1">Renter</div>${userCell(rn)}<div class="small mt-2"><i class="bi bi-telephone"></i> ${esc(rn.phone)}</div></div></div>
        <div class="col-12"><div class="p-3 bg-light rounded-3 d-flex flex-wrap justify-content-between gap-2"><span>Rent: <strong>${money(b.amount)}</strong></span><span>Deposit: <strong>${money(b.deposit)}</strong></span><span>Total: <strong class="text-primary">${money(b.amount + b.deposit)}</strong></span></div></div></div>`;
      const opts = ['pending', 'approved', 'active', 'completed', 'cancelled', 'rejected'].map(s => `<option value="${s}" ${s === b.status ? 'selected' : ''}>${s[0].toUpperCase() + s.slice(1)}</option>`).join('');
      $('#bookingViewFooter').innerHTML = `<select class="form-select w-auto me-auto" id="bkStatusSel">${opts}</select><button class="btn btn-primary" id="bkUpdate">Update Status</button><button class="btn btn-light" data-bs-dismiss="modal">Close</button>`;
      $('#bkUpdate').onclick = () => { b.status = $('#bkStatusSel').value; dt.render(); modal('#bookingView').hide(); toast(`Booking ${b.id} marked as ${b.status}`); };
      modal('#bookingView').show();
    });
  }

  /* ---------------- Payments ---------------- */
  function initPayments() {
    const stats = () => {
      $('#pmTotal').textContent = money(RD.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0));
      $('#pmPending').textContent = money(RD.payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0));
      $('#pmRefund').textContent = money(RD.payments.reduce((s, p) => s + p.refund, 0));
      $('#pmFee').textContent = money(RD.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.commission, 0));
    };
    stats();
    const dt = new DataTable({ tbody: '#pmBody', search: '#pmSearch', pager: '#pmPager', info: '#pmInfo', cols: 9, data: RD.payments,
      text: p => [p.id, p.bookingId, bName(p.buyerId), rName(p.renterId), p.method, p.status].join(' '),
      row: p => `<tr><td class="fw-semibold">${p.id}</td><td>${p.bookingId}</td><td>${esc(bName(p.buyerId))}</td><td>${esc(rName(p.renterId))}</td><td>${p.method}</td>
        <td>${money(p.amount)}</td><td>${fmtDate(p.date)}</td><td>${badge(p.status)}</td>
        <td class="text-nowrap">${btn('view', p.id, 'bi-eye', 'primary', 'Details')}${p.status === 'paid' ? ' ' + btn('refund', p.id, 'bi-arrow-counterclockwise', 'warning', 'Issue refund') : ''}</td></tr>` });
    $('#pmFilter').addEventListener('change', e => dt.setFilter(p => !e.target.value || p.status === e.target.value));
    onAction('#pmBody', (act, id) => {
      const p = RD.payments.find(x => x.id === id);
      if (act === 'view') {
        $('#paymentViewBody').innerHTML = `<div class="row g-3"><div class="col-md-6"><table class="table table-sm mb-0">
          <tr><td class="text-muted">Transaction ID</td><td class="fw-semibold">${p.id}</td></tr><tr><td class="text-muted">Booking</td><td>${p.bookingId}</td></tr><tr><td class="text-muted">Date</td><td>${fmtDate(p.date)}</td></tr>
          <tr><td class="text-muted">Method</td><td>${p.method}</td></tr><tr><td class="text-muted">Status</td><td>${badge(p.status)}</td></tr></table></div>
          <div class="col-md-6"><table class="table table-sm mb-0"><tr><td class="text-muted">Paid by</td><td>${esc(bName(p.buyerId))}</td></tr><tr><td class="text-muted">Owner</td><td>${esc(rName(p.renterId))}</td></tr>
          <tr><td class="text-muted">Amount</td><td class="fw-semibold">${money(p.amount)}</td></tr><tr><td class="text-muted">Platform fee</td><td>${money(p.commission)}</td></tr>
          <tr><td class="text-muted">Owner payout</td><td>${money(p.amount - p.commission)}</td></tr></table></div>
          ${p.refund ? `<div class="col-12"><div class="alert alert-info mb-0"><i class="bi bi-arrow-counterclockwise me-1"></i><strong>Refund issued:</strong> ${money(p.refund)} (90% of amount) returned to the buyer's original payment method.</div></div>` : ''}</div>`;
        modal('#paymentView').show();
      } else {
        ask({ title: 'Issue refund?', message: `${money(Math.round(p.amount * .9))} will be refunded to ${bName(p.buyerId)}.`, btn: 'Refund', variant: 'warning' }, () => {
          p.status = 'refunded'; p.refund = Math.round(p.amount * .9); dt.render(); stats(); toast('Refund processed');
        });
      }
    });
  }

  /* ---------------- Reviews ---------------- */
  function initReviews() {
    const dt = new DataTable({ tbody: '#rvBody', search: '#rvSearch', pager: '#rvPager', info: '#rvInfo', cols: 6, data: RD.reviews,
      text: r => [pName(r.productId), bName(r.buyerId), r.text].join(' '),
      row: r => `<tr><td><div class="d-flex align-items-center gap-2"><img class="tbl-img" src="${R.prodImg(RD.product(r.productId))}" alt=""><strong>${esc(pName(r.productId))}</strong></div></td>
        <td>${esc(bName(r.buyerId))}</td><td class="text-nowrap">${R.stars(r.rating)}</td><td style="min-width:260px" class="text-muted small">${esc(r.text)}</td><td class="text-nowrap">${fmtDate(r.date)}</td>
        <td>${btn('delete', r.id, 'bi-trash', 'danger', 'Delete review')}</td></tr>` });
    $('#rvFilter').addEventListener('change', e => { const v = +e.target.value; dt.setFilter(r => !v || (v === 2 ? r.rating <= 2 : r.rating === v)); });
    onAction('#rvBody', (act, id) => {
      const r = RD.reviews.find(x => x.id == id);
      ask({ title: 'Delete review?', message: 'This review will be removed permanently.' }, () => { RD.reviews.splice(RD.reviews.indexOf(r), 1); dt.render(); toast('Review deleted'); });
    });
  }

  /* ---------------- Reports ---------------- */
  function initReports() {
    const M = RD.monthly;
    R.chart('rpRevenue', { type: 'line', data: { labels: M.labels, datasets: [{ label: 'Revenue (₹)', data: M.revenue, borderColor: '#059669', backgroundColor: 'rgba(5,150,105,.12)', fill: true, tension: .4 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } } } });
    const byCat = {}; RD.payments.filter(p => p.status === 'paid').forEach(p => { const c = RD.product(RD.bookings.find(b => b.id === p.bookingId).productId).cat; byCat[c] = (byCat[c] || 0) + p.amount; });
    R.chart('rpCategory', { type: 'doughnut', data: { labels: Object.keys(byCat), datasets: [{ data: Object.values(byCat), backgroundColor: CHART_COLORS, borderWidth: 0 }] }, options: { cutout: '60%', plugins: { legend: { position: 'bottom' } } } });
    $('#rpRevenueTable').innerHTML = M.labels.map((l, i) => `<tr><td>${l} 2026</td><td>${money(M.revenue[i])}</td><td>${money(Math.round(M.revenue[i] * .1))}</td><td>${money(Math.round(M.revenue[i] * .9))}</td></tr>`).join('');

    R.chart('rpBookings', { type: 'bar', data: { labels: M.labels, datasets: [{ label: 'Bookings', data: M.bookings, backgroundColor: '#f59e0b', borderRadius: 8 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } } } });
    const st = {}; RD.bookings.forEach(b => { st[b.status] = st[b.status] || { n: 0, v: 0 }; st[b.status].n++; st[b.status].v += b.amount; });
    R.chart('rpStatus', { type: 'pie', data: { labels: Object.keys(st), datasets: [{ data: Object.values(st).map(x => x.n), backgroundColor: Object.keys(st).map(s => statusColors[s]), borderWidth: 0 }] }, options: { plugins: { legend: { position: 'bottom' } } } });
    $('#rpBookingTable').innerHTML = Object.entries(st).map(([s, x]) => `<tr><td>${badge(s)}</td><td>${x.n}</td><td>${money(x.v)}</td></tr>`).join('');

    R.chart('rpUsers', { type: 'line', data: { labels: M.labels, datasets: [{ label: 'Total users', data: M.users, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,.12)', fill: true, tension: .4 }] }, options: { scales: { y: { grid: { color: '#f1f5f9' } } } } });
    R.chart('rpRoles', { type: 'doughnut', data: { labels: ['Renters', 'Buyers'], datasets: [{ data: [RD.renters.length, RD.buyers.length], backgroundColor: ['#059669', '#f59e0b'], borderWidth: 0 }] }, options: { cutout: '60%', plugins: { legend: { position: 'bottom' } } } });
    $('#rpUserTable').innerHTML = M.labels.map((l, i) => `<tr><td>${l} 2026</td><td>${M.users[i]}</td><td>+${M.users[i] - (M.users[i - 1] || 0)}</td></tr>`).join('');

    let current = 'revenue';
    $$('#reportTabs [data-report]').forEach(b => b.addEventListener('click', () => current = b.dataset.report));
    $('#exportCsv').addEventListener('click', () => {
      const tbl = { revenue: '#rpRevenueTable', booking: '#rpBookingTable', user: '#rpUserTable' }[current];
      const head = $$(tbl.replace('Table', 'Table') ).length ? $(tbl).closest('table').querySelectorAll('th') : [];
      const rows = [Array.from(head).map(h => h.textContent)].concat($$('tr', $(tbl)).map(tr => $$('td', tr).map(td => td.textContent.trim())));
      R.downloadCSV(`rentit-${current}-report.csv`, rows); toast('Report exported as CSV');
    });
  }

  const init = { dashboard: initDashboard, renters: initRenters, buyers: initBuyers, categories: initCategories, products: initProducts, bookings: initBookings,
    payments: initPayments, reviews: initReviews, reports: initReports, profile: R.initProfile };
  document.addEventListener('DOMContentLoaded', () => { if (R.session.get() && init[page]) init[page](); });
})();
