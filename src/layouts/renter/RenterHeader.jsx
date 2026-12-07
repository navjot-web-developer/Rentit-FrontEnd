
export default function RenterHeader() {
  return (
  <>

   <header className="topbar">
      <label htmlFor="sbToggle" className="icon-btn d-lg-none" aria-label="Menu">
        <i className="bi bi-list fs-4" />
      </label>
      <div className="me-auto">
        <div className="fw-bold">Welcome back, Rahul 👋</div>
        <div className="small text-muted d-none d-sm-block">Renter panel</div>
      </div>
      <details className="ri-dd">
        <summary className="icon-btn" aria-label="Notifications">
          <i className="bi bi-bell" />
          <span className="dot">3</span>
        </summary>
        <div className="dropdown-menu dropdown-menu-end notif-menu shadow border-0">
          <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
            <strong>Notifications</strong>
            <a href="#toast-info" className="small">
              Mark all read
            </a>
          </div>
          <div className="notif-item">
            <div className="ic">
              <i className="bi bi-calendar-check" />
            </div>
            <div>
              <div>New booking request for Canon EOS 90D</div>
              <div className="small text-muted">5 min ago</div>
            </div>
          </div>
          <div className="notif-item">
            <div className="ic">
              <i className="bi bi-star" />
            </div>
            <div>
              <div>Rohan left a 5★ review on JBL PartyBox</div>
              <div className="small text-muted">2 hours ago</div>
            </div>
          </div>
          <div className="notif-item">
            <div className="ic">
              <i className="bi bi-wallet2" />
            </div>
            <div>
              <div>Payout of ₹6,300 credited</div>
              <div className="small text-muted">Yesterday</div>
            </div>
          </div>
        </div>
      </details>
      <details className="ri-dd">
        <summary className="d-flex align-items-center gap-2 text-dark">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="avatar-xs"
            alt=""
          />
          <span className="d-none d-md-block lh-sm">
            <span className="fw-semibold d-block">Rahul Sharma</span>
            <small className="text-muted">Renter</small>
          </span>
          <i className="bi bi-chevron-down small" />
        </summary>
        <ul className="dropdown-menu dropdown-menu-end shadow border-0">
          <li>
            <a className="dropdown-item" href="profile.html">
              <i className="bi bi-person me-2" />
              My Profile
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="../index.html">
              <i className="bi bi-globe2 me-2" />
              Visit Website
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item text-danger" href="../login.html">
              <i className="bi bi-box-arrow-right me-2" />
              Logout
            </a>
          </li>
        </ul>
      </details>
    </header>

	</>
  );
}
