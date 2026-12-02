/* ==========================================================
   Rentit – main.js
   Shared helpers used by the public site AND all 3 panels.
   Requires: data.js, Bootstrap 5 bundle.
   ========================================================== */
(function () {
  'use strict';

  const body = document.body;
  const ROOT = body.dataset.root || '';          // '' for public pages, '../' for panel pages
  const SESSION_KEY = 'rentit_session';
  const WISH_KEY = 'rentit_wishlist';

  /* ---------- Small utilities ---------- */
  const money = n => '₹' + Number(n || 0).toLocaleString('en-IN');
  const fmtDate = d => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const qs = k => new URLSearchParams(location.search).get(k);
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const img = file => ROOT + 'assets/images/' + file;
  const prodImg = p => ROOT + p.img;

  const session = {
    get() { try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; } },
    set(u) { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); },
    clear() { localStorage.removeItem(SESSION_KEY); }
  };
  const dashboardOf = role => ROOT + role + '/dashboard.html';

  /* ---------- Wishlist (stored in localStorage until backend exists) ---------- */
  const wishlist = {
    get() { try { return JSON.parse(localStorage.getItem(WISH_KEY)) || [2, 5, 7]; } catch (e) { return [2, 5, 7]; } },
    save(a) { localStorage.setItem(WISH_KEY, JSON.stringify(a)); },
    has(id) { return this.get().includes(+id); },
    toggle(id) {
      id = +id; const a = this.get(); const i = a.indexOf(id);
      if (i > -1) a.splice(i, 1); else a.push(id);
      this.save(a); return i === -1;
    }
  };

  /* ---------- Toast notifications ---------- */
  function toast(message, type) {
    type = type || 'success';
    let wrap = $('#toastWrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'toastWrap'; wrap.className = 'toast-wrap'; body.appendChild(wrap); }
    const icons = { success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', info: 'bi-info-circle-fill' };
    const el = document.createElement('div');
    el.className = 'toast-ri ' + type;
    el.innerHTML = `<i class="bi ${icons[type] || icons.info}"></i><div class="flex-grow-1">${esc(message)}</div>`;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = 0; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 3200);
  }

  /* ---------- Confirmation dialog (used before every delete) ---------- */
  function confirmDialog(opts, cb) {
    if (typeof opts === 'string') opts = { message: opts };
    let m = $('#confirmModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'confirmModal'; m.className = 'modal fade'; m.tabIndex = -1;
      m.innerHTML = `<div class="modal-dialog modal-dialog-centered modal-sm"><div class="modal-content border-0 shadow">
        <div class="modal-body text-center p-4">
          <div class="mx-auto mb-3 rounded-circle d-grid" id="cfIcon" style="width:64px;height:64px;place-items:center;font-size:1.8rem"></div>
          <h5 class="fw-bold" id="cfTitle"></h5><p class="text-muted mb-4" id="cfMsg"></p>
          <div class="d-flex gap-2 justify-content-center">
            <button class="btn btn-light px-4" data-bs-dismiss="modal">Cancel</button>
            <button class="btn px-4" id="cfOk"></button></div></div></div></div>`;
      body.appendChild(m);
    }
    const variant = opts.variant || 'danger';
    $('#cfIcon', m).className = 'mx-auto mb-3 rounded-circle d-grid bg-' + variant + '-subtle text-' + variant;
    $('#cfIcon', m).innerHTML = `<i class="bi ${variant === 'danger' ? 'bi-trash3' : 'bi-question-circle'}"></i>`;
    $('#cfTitle', m).textContent = opts.title || 'Are you sure?';
    $('#cfMsg', m).textContent = opts.message || 'This action cannot be undone.';
    const ok = $('#cfOk', m); ok.className = 'btn px-4 btn-' + variant; ok.textContent = opts.btn || 'Yes, delete';
    const clone = ok.cloneNode(true); ok.replaceWith(clone);
    const inst = bootstrap.Modal.getOrCreateInstance(m);
    clone.addEventListener('click', () => { inst.hide(); cb && cb(); });
    inst.show();
  }

  /* ---------- Rendering helpers ---------- */
  const STATUS_CLASS = {
    pending: 'warning', approved: 'info', active: 'primary', completed: 'success', cancelled: 'secondary', rejected: 'danger',
    paid: 'success', refunded: 'info', failed: 'danger', inactive: 'secondary', available: 'success', unavailable: 'secondary'
  };
  const badge = s => `<span class="badge-soft bs-${STATUS_CLASS[s] || 'secondary'}">${s.charAt(0).toUpperCase() + s.slice(1)}</span>`;

  function stars(r) {
    let h = '';
    for (let i = 1; i <= 5; i++) h += r >= i ? '<i class="bi bi-star-fill"></i>' : (r >= i - .5 ? '<i class="bi bi-star-half"></i>' : '<i class="bi bi-star"></i>');
    return `<span class="stars">${h}</span>`;
  }

  function productCard(p, opts) {
    opts = opts || {};
    const owner = RD.renter(p.renterId);
    const wished = wishlist.has(p.id);
    return `<div class="${opts.col || 'col-sm-6 col-lg-4 col-xl-3'}">
      <div class="product-card">
        <div class="thumb">
          <a href="product-details.html?id=${p.id}"><img src="${prodImg(p)}" alt="${esc(p.name)}" loading="lazy"></a>
          <span class="badge badge-cat">${esc(p.cat)}</span>
          <button class="wish-btn" data-id="${p.id}" title="Wishlist"><i class="bi ${wished ? 'bi-heart-fill' : 'bi-heart'}"></i></button>
        </div>
        <div class="body">
          <a class="title" href="product-details.html?id=${p.id}">${esc(p.name)}</a>
          <div class="small text-muted mb-2"><i class="bi bi-geo-alt"></i> ${esc(p.city)} · by ${esc(owner.name)}</div>
          <div class="d-flex align-items-center gap-1 small mb-2">${stars(p.rating)} <span class="fw-semibold">${p.rating}</span><span class="text-muted">(${p.reviews})</span></div>
          <div class="d-flex align-items-center justify-content-between mt-auto">
            <div class="price">${money(p.price)}<small> / day</small></div>
            ${p.available ? '<span class="badge-soft bs-success">Available</span>' : '<span class="badge-soft bs-secondary">Booked</span>'}
          </div>
        </div>
      </div></div>`;
  }

  /* ---------- Reusable searchable / paginated table ---------- */
  class DataTable {
    constructor(o) {
      this.o = o;
      this.data = o.data || [];
      this.page = 1;
      this.perPage = o.perPage || 8;
      this.query = '';
      this.filter = () => true;
      this.tbody = $(o.tbody);
      this.pager = o.pager ? $(o.pager) : null;
      this.info = o.info ? $(o.info) : null;
      this.cols = o.cols || 6;
      if (o.search) $(o.search).addEventListener('input', e => { this.query = e.target.value.trim().toLowerCase(); this.page = 1; this.render(); });
      if (o.perPageSelect) $(o.perPageSelect).addEventListener('change', e => { this.perPage = +e.target.value; this.page = 1; this.render(); });
      this.render();
    }
    text(d) { return this.o.text ? this.o.text(d) : Object.values(d).filter(v => typeof v !== 'object').join(' '); }
    get rows() { return this.data.filter(d => this.filter(d) && (!this.query || this.text(d).toLowerCase().includes(this.query))); }
    setData(d) { this.data = d; this.render(); }
    setFilter(fn) { this.filter = fn; this.page = 1; this.render(); }
    render() {
      const rows = this.rows;
      const pages = Math.max(1, Math.ceil(rows.length / this.perPage));
      if (this.page > pages) this.page = pages;
      const start = (this.page - 1) * this.perPage;
      const slice = rows.slice(start, start + this.perPage);
      this.tbody.innerHTML = slice.length ? slice.map(this.o.row).join('')
        : `<tr><td colspan="${this.cols}"><div class="empty-state"><i class="bi bi-inbox"></i>No records found</div></td></tr>`;
      if (this.info) this.info.textContent = rows.length ? `Showing ${start + 1}–${start + slice.length} of ${rows.length} entries` : 'No entries';
      if (this.pager) this.renderPager(pages);
      if (this.o.onRender) this.o.onRender(slice);
    }
    renderPager(pages) {
      let h = `<li class="page-item ${this.page === 1 ? 'disabled' : ''}"><a class="page-link" href="#" data-p="${this.page - 1}">&laquo;</a></li>`;
      for (let i = 1; i <= pages; i++) h += `<li class="page-item ${i === this.page ? 'active' : ''}"><a class="page-link" href="#" data-p="${i}">${i}</a></li>`;
      h += `<li class="page-item ${this.page === pages ? 'disabled' : ''}"><a class="page-link" href="#" data-p="${this.page + 1}">&raquo;</a></li>`;
      this.pager.innerHTML = h;
      $$('a', this.pager).forEach(a => a.addEventListener('click', e => {
        e.preventDefault(); const p = +a.dataset.p;
        if (p >= 1 && p <= pages) { this.page = p; this.render(); }
      }));
    }
  }

  /* ---------- Forms ---------- */
  function validate(form) {
    form.classList.add('was-validated');
    return form.checkValidity();
  }
  function checkPasswordMatch(form, a, b) {
    const p1 = form.querySelector(a), p2 = form.querySelector(b);
    if (!p1 || !p2) return true;
    const ok = p1.value === p2.value;
    p2.setCustomValidity(ok ? '' : 'Passwords do not match');
    return ok;
  }
  function togglePassword(btn) {
    const input = btn.closest('.input-group').querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.innerHTML = `<i class="bi ${show ? 'bi-eye-slash' : 'bi-eye'}"></i>`;
  }
  function previewImages(input, container, multiple) {
    const box = $(container); if (!box) return;
    const dt = new DataTransfer();
    function draw() {
      box.innerHTML = '';
      Array.from(dt.files).forEach((f, i) => {
        const url = URL.createObjectURL(f);
        const d = document.createElement('div'); d.className = 'pv';
        d.innerHTML = `<img src="${url}" alt=""><button type="button" title="Remove">&times;</button>`;
        d.querySelector('button').onclick = () => {
          const n = new DataTransfer(); Array.from(dt.files).forEach((x, j) => j !== i && n.items.add(x));
          dt.items.clear(); Array.from(n.files).forEach(x => dt.items.add(x)); input.files = dt.files; draw();
        };
        box.appendChild(d);
      });
    }
    input.addEventListener('change', () => {
      if (!multiple) dt.items.clear();
      Array.from(input.files).forEach(f => f.type.startsWith('image/') && dt.items.add(f));
      input.files = dt.files; draw();
    });
  }
  function fillSelect(sel, items, placeholder) {
    sel = typeof sel === 'string' ? $(sel) : sel; if (!sel) return;
    sel.innerHTML = (placeholder ? `<option value="">${placeholder}</option>` : '') + items.map(i => `<option value="${esc(i)}">${esc(i)}</option>`).join('');
  }
  function modal(id) { return bootstrap.Modal.getOrCreateInstance($(id)); }

  /* ---------- Chart.js defaults ---------- */
  function chart(id, cfg) {
    if (!window.Chart) return null;
    Chart.defaults.font.family = "'Poppins','Segoe UI',system-ui,sans-serif";
    Chart.defaults.color = '#6b7280';
    cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false }, cfg.options || {});
    return new Chart(document.getElementById(id), cfg);
  }

  /* ---------- Public navbar + footer ---------- */
  function buildPublicLayout() {
    const nav = $('#site-navbar'), foot = $('#site-footer');
    const active = body.dataset.active || '';
    const user = session.get();
    const link = (k, href, label) => `<li class="nav-item"><a class="nav-link ${active === k ? 'active' : ''}" href="${ROOT + href}">${label}</a></li>`;
    if (nav) nav.innerHTML = `<nav class="navbar navbar-expand-lg site-nav sticky-top"><div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="${ROOT}index.html"><img src="${img('logo.svg')}" class="logo-img" alt="Rentit logo">Rentit</a>
      <button class="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#mainNav"><i class="bi bi-list fs-2"></i></button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          ${link('home', 'index.html', 'Home')}${link('products', 'products.html', 'Browse Products')}${link('categories', 'categories.html', 'Categories')}
          ${link('how', 'how-it-works.html', 'How It Works')}${link('about', 'about.html', 'About Us')}${link('contact', 'contact.html', 'Contact')}
        </ul>
        <div class="d-flex gap-2">
          ${user ? `<a class="btn btn-primary" href="${dashboardOf(user.role)}"><i class="bi bi-speedometer2 me-1"></i>My Dashboard</a>
                    <button class="btn btn-outline-secondary" data-logout>Logout</button>`
                 : `<a class="btn btn-outline-primary" href="${ROOT}login.html">Login</a><a class="btn btn-primary" href="${ROOT}register.html">Get Started</a>`}
        </div></div></div></nav>`;
    if (foot) foot.innerHTML = `<footer class="site-footer"><div class="container"><div class="row g-4">
      <div class="col-lg-4"><div class="d-flex align-items-center gap-2 mb-3"><img src="${img('logo.svg')}" class="logo-img" alt=""><span class="fs-4 fw-bold text-white">Rentit</span></div>
        <p class="pe-lg-5">Rent Smart, Live Better. India's friendly marketplace to rent what you need and earn from what you own.</p>
        <div class="social"><a href="#"><i class="bi bi-facebook"></i></a><a href="#"><i class="bi bi-twitter-x"></i></a><a href="#"><i class="bi bi-instagram"></i></a><a href="#"><i class="bi bi-linkedin"></i></a><a href="#"><i class="bi bi-youtube"></i></a></div></div>
      <div class="col-6 col-lg-2"><h6>Company</h6><a href="${ROOT}about.html">About Us</a><a href="${ROOT}how-it-works.html">How It Works</a><a href="${ROOT}contact.html">Contact Us</a><a href="#">Careers</a></div>
      <div class="col-6 col-lg-2"><h6>Explore</h6><a href="${ROOT}products.html">Browse Products</a><a href="${ROOT}categories.html">Categories</a><a href="${ROOT}register.html?role=renter">Become a Renter</a><a href="${ROOT}login.html">Login</a></div>
      <div class="col-lg-4"><h6>Contact</h6>
        <a href="#"><i class="bi bi-geo-alt me-2"></i>Model Town, Jalandhar, Punjab</a><a href="mailto:support@rentit.com"><i class="bi bi-envelope me-2"></i>support@rentit.com</a><a href="tel:+919999999999"><i class="bi bi-telephone me-2"></i>+91 99999 99999</a></div>
      </div><div class="footer-bottom d-flex flex-wrap justify-content-between gap-2"><span>&copy; 2026 Rentit. All rights reserved.</span><span><a class="d-inline me-3" href="#">Privacy Policy</a><a class="d-inline" href="#">Terms of Service</a></span></div></div></footer>`;
  }

  /* ---------- Panel layout (sidebar + topbar) ---------- */
  const MENUS = {
    admin: [
      ['Main'], ['dashboard', 'Dashboard', 'bi-speedometer2'],
      ['Users'], ['renters', 'Manage Renters', 'bi-person-badge'], ['buyers', 'Manage Buyers', 'bi-people'],
      ['Marketplace'], ['categories', 'Categories', 'bi-grid'], ['products', 'Products', 'bi-box-seam'], ['bookings', 'Bookings', 'bi-calendar-check'],
      ['Finance & Insights'], ['payments', 'Payments', 'bi-credit-card'], ['reviews', 'Reviews & Ratings', 'bi-star'], ['reports', 'Reports', 'bi-bar-chart-line'],
      ['Account'], ['profile', 'Profile', 'bi-person-circle']
    ],
    renter: [
      ['Main'], ['dashboard', 'Dashboard', 'bi-speedometer2'],
      ['Listings'], ['my-products', 'My Products', 'bi-box-seam'], ['add-product', 'Add Product', 'bi-plus-circle'],
      ['Rentals'], ['booking-requests', 'Booking Requests', 'bi-inbox'], ['bookings', 'My Bookings', 'bi-calendar-check'],
      ['Money & Feedback'], ['earnings', 'Earnings', 'bi-wallet2'], ['reviews', 'Reviews & Ratings', 'bi-star'],
      ['Account'], ['profile', 'Profile', 'bi-person-circle']
    ],
    buyer: [
      ['Main'], ['dashboard', 'Dashboard', 'bi-speedometer2'],
      ['Shop'], ['browse-products', 'Browse Products', 'bi-search'], ['wishlist', 'Wishlist', 'bi-heart'],
      ['My Rentals'], ['my-bookings', 'My Bookings', 'bi-calendar-check'], ['payments', 'My Payments', 'bi-credit-card'], ['reviews', 'My Reviews', 'bi-star'],
      ['Account'], ['profile', 'Profile', 'bi-person-circle']
    ]
  };

  function buildPanel() {
    const role = body.dataset.role;
    if (!role) return;
    const user = session.get();
    if (!user || user.role !== role) { location.replace(ROOT + 'login.html?role=' + role + '&expired=1'); return; }
    const active = body.dataset.active;
    const sb = $('#sidebar'), tb = $('#topbar');
    const roleName = { admin: 'Admin', renter: 'Renter', buyer: 'Buyer' }[role];

    sb.innerHTML = `<a class="brand" href="${ROOT}index.html"><img src="${img('logo.svg')}" class="logo-img" alt="">Rentit<span class="role-tag">${roleName}</span></a>
      <nav>${MENUS[role].map(m => m.length === 1 ? `<div class="menu-label">${m[0]}</div>`
        : `<a class="nav-item-link ${active === m[0] ? 'active' : ''}" href="${m[0]}.html"><i class="bi ${m[2]}"></i>${m[1]}</a>`).join('')}
        <div class="menu-label">Session</div>
        <a class="nav-item-link" href="${ROOT}index.html"><i class="bi bi-globe2"></i>Visit Website</a>
        <a class="nav-item-link logout" href="#" data-logout><i class="bi bi-box-arrow-right"></i>Logout</a></nav>`;

    const notes = RD.notifications[role];
    tb.innerHTML = `<button class="icon-btn d-lg-none" id="sidebarToggle" aria-label="Menu"><i class="bi bi-list fs-4"></i></button>
      <div class="me-auto"><div class="fw-bold">Welcome back, ${esc(user.name.split(' ')[0])} 👋</div><div class="small text-muted d-none d-sm-block">${roleName} panel · ${fmtDate(new Date())}</div></div>
      <div class="dropdown"><button class="icon-btn" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-label="Notifications"><i class="bi bi-bell"></i><span class="dot" id="notifCount">${notes.length}</span></button>
        <div class="dropdown-menu dropdown-menu-end notif-menu shadow border-0">
          <div class="d-flex justify-content-between align-items-center px-3 py-2 border-bottom"><strong>Notifications</strong><a href="#" id="markRead" class="small">Mark all read</a></div>
          ${notes.map(n => `<div class="notif-item"><div class="ic"><i class="bi ${n.icon}"></i></div><div><div>${esc(n.text)}</div><div class="small text-muted">${n.time}</div></div></div>`).join('')}
        </div></div>
      <div class="dropdown"><a href="#" class="d-flex align-items-center gap-2 text-dark" data-bs-toggle="dropdown">
        <img src="${img(user.img)}" class="avatar-xs" alt=""><span class="d-none d-md-block lh-sm"><span class="fw-semibold d-block">${esc(user.name)}</span><small class="text-muted">${roleName}</small></span><i class="bi bi-chevron-down small"></i></a>
        <ul class="dropdown-menu dropdown-menu-end shadow border-0"><li><a class="dropdown-item" href="profile.html"><i class="bi bi-person me-2"></i>My Profile</a></li>
          <li><a class="dropdown-item" href="${ROOT}index.html"><i class="bi bi-globe2 me-2"></i>Visit Website</a></li><li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item text-danger" href="#" data-logout><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li></ul></div>`;

    const bd = $('#sidebarBackdrop');
    const toggle = open => { sb.classList.toggle('open', open); bd && bd.classList.toggle('show', open); };
    $('#sidebarToggle').addEventListener('click', () => toggle(!sb.classList.contains('open')));
    bd && bd.addEventListener('click', () => toggle(false));
    $('#markRead').addEventListener('click', e => { e.preventDefault(); $('#notifCount').remove(); toast('All notifications marked as read', 'info'); });
  }

  /* ---------- Global events ---------- */
  document.addEventListener('click', e => {
    const lo = e.target.closest('[data-logout]');
    if (lo) { e.preventDefault(); session.clear(); toast('You have been logged out', 'info'); setTimeout(() => location.href = ROOT + 'login.html', 600); return; }
    const w = e.target.closest('.wish-btn');
    if (w) {
      e.preventDefault();
      const u = session.get();
      if (!u) { toast('Please login as a buyer to use your wishlist', 'info'); return; }
      const added = wishlist.toggle(w.dataset.id);
      $$('.wish-btn[data-id="' + w.dataset.id + '"] i').forEach(i => i.className = 'bi ' + (added ? 'bi-heart-fill' : 'bi-heart'));
      toast(added ? 'Added to wishlist' : 'Removed from wishlist', added ? 'success' : 'info');
      document.dispatchEvent(new CustomEvent('wishlist:change', { detail: { id: +w.dataset.id, added } }));
    }
    const pw = e.target.closest('[data-toggle-password]');
    if (pw) togglePassword(pw);
  });

  document.addEventListener('DOMContentLoaded', () => { buildPublicLayout(); buildPanel(); });

  /* ---------- Profile page (shared by all three panels) ---------- */
  const STATES = ['Punjab', 'Haryana', 'Delhi', 'Chandigarh', 'Himachal Pradesh', 'Rajasthan', 'Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Gujarat', 'Tamil Nadu', 'West Bengal'];

  function initProfile() {
    const user = session.get(); if (!user) return;
    const rec = user.role === 'renter' ? RD.renter(user.id) : user.role === 'buyer' ? RD.buyer(user.id) : null;
    $('#pfAvatar').src = img(user.img); $('#pfName').textContent = user.name; $('#pfEmail').textContent = user.email;
    const pf = $('#profileForm');
    pf.elements.name.value = user.name; pf.elements.email.value = user.email; pf.elements.phone.value = rec ? rec.phone : '98765 00000';
    const af = $('#addressForm');
    if (af) {
      fillSelect('#pfState', STATES);
      if (rec) { af.elements.address.value = rec.address; af.elements.city.value = rec.city; af.elements.state.value = rec.state; af.elements.pincode.value = rec.pincode; }
    }
    $('#pfImage').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      $('#pfAvatar').src = URL.createObjectURL(f); toast('Profile image updated (preview)', 'success');
    });
    pf.addEventListener('submit', e => {
      e.preventDefault(); if (!validate(pf)) return;
      user.name = pf.elements.name.value.trim(); user.email = pf.elements.email.value.trim(); session.set(user);
      $('#pfName').textContent = user.name; $('#pfEmail').textContent = user.email; toast('Profile updated successfully');
    });
    if (af) af.addEventListener('submit', e => { e.preventDefault(); if (validate(af)) toast('Address updated successfully'); });
    const pw = $('#passwordForm');
    const match = () => $('#confirmPass').setCustomValidity($('#confirmPass').value === $('#newPass').value ? '' : 'mismatch');
    $('#newPass').addEventListener('input', match); $('#confirmPass').addEventListener('input', match);
    pw.addEventListener('submit', e => {
      e.preventDefault(); match();
      if (!validate(pw)) { toast('Please check the password fields', 'error'); return; }
      toast('Password changed successfully'); pw.reset(); pw.classList.remove('was-validated');
    });
  }

  /* ---------- CSV export helper ---------- */
  function downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = filename; a.click();
  }

  window.Rentit = { money, fmtDate, qs, $, $$, esc, img, prodImg, session, dashboardOf, wishlist, toast, confirm: confirmDialog, badge, stars,
    productCard, DataTable, validate, checkPasswordMatch, previewImages, fillSelect, modal, chart, initProfile, downloadCSV, STATES, ROOT };
})();
