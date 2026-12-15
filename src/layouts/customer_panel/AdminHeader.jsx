
export default function AdminHeader() {
  return (
  <>

    <header className="topbar d-flex align-items-center gap-3">

      {/* Mobile Menu */}
      <label
        htmlFor="sbToggle"
        className="icon-btn d-lg-none"
        aria-label="Menu"
      >
        <i className="bi bi-list fs-4"></i>
      </label>

      {/* Welcome */}
      <div className="me-auto">
        <div className="fw-bold">Welcome back, Admin 👋</div>
        <div className="small text-muted d-none d-sm-block">
          Admin panel
        </div>
      </div>

      {/* Notifications */}
      <details className="ri-dd">
        <summary className="icon-btn" aria-label="Notifications">
          <i className="bi bi-bell"></i>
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
            <div className="ic"><i className="bi bi-box-seam"></i></div>
            <div>
              <div>2 new products are waiting for approval</div>
              <div className="small text-muted">10 min ago</div>
            </div>
          </div>

          <div className="notif-item">
            <div className="ic"><i className="bi bi-person-plus"></i></div>
            <div>
              <div>New renter registered: Pooja Arora</div>
              <div className="small text-muted">1 hour ago</div>
            </div>
          </div>

          <div className="notif-item">
            <div className="ic"><i className="bi bi-cash-coin"></i></div>
            <div>
              <div>Refund requested for BK-1012</div>
              <div className="small text-muted">3 hours ago</div>
            </div>
          </div>
        </div>
      </details>

      {/* Admin Profile */}
      <details className="ri-dd">
        <summary className="profile-summary d-flex align-items-center gap-2 text-dark">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            className="avatar-xs"
            alt="Admin"
          />

          <span className="d-none d-md-block lh-sm">
            <span className="fw-semibold d-block">Admin User</span>
            <small className="text-muted">Admin</small>
          </span>

          <i className="bi bi-chevron-down small"></i>
        </summary>

        <ul className="dropdown-menu dropdown-menu-end shadow border-0">
          <li>
            <a className="dropdown-item" href="profile.html">
              <i className="bi bi-person me-2"></i>
              My Profile
            </a>
          </li>

          <li>
            <a className="dropdown-item" href="../index.html">
              <i className="bi bi-globe2 me-2"></i>
              Visit Website
            </a>
          </li>

          <li><hr className="dropdown-divider" /></li>

          <li>
            <a className="dropdown-item text-danger" href="../login.html">
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </a>
          </li>
        </ul>
      </details>

    </header>
	</>
  );
}
