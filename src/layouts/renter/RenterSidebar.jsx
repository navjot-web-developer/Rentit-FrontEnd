
import { NavLink } from "react-router-dom";

const RenterSidebar = () => {
  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <aside
      className="offcanvas-lg offcanvas-start app-side"
      tabIndex={-1}
      id="side"
      aria-label="renter menu"
    >
      <div className="offcanvas-body">

        {/* Brand */}
        <div className="d-flex justify-content-between align-items-center px-2 mb-1">
          <NavLink
            className="h4 text-white text-decoration-none mb-0"
            to="/renter/dashboard"
          >
            Rent<span style={{ color: "var(--coral)" }}>it</span>
            <small className="ms-2 text-white-50" style={{ fontSize: "12px" }}>
              Renter
            </small>
          </NavLink>

          <button
            type="button"
            className="btn-close btn-close-white d-lg-none"
            data-bs-dismiss="offcanvas"
            data-bs-target="#side"
            aria-label="Close menu"
          />
        </div>

        <ul className="nav flex-column gap-1">

          {/* Dashboard */}
          <li className="group">Dashboard</li>

          <li className="nav-item">
            <NavLink to="/renter/dashboard" end className={navClass}>
              <i className="bi bi-grid-1x2" />
              <span>Overview</span>
            </NavLink>
          </li>

          {/* Listings */}
          <li className="group">Manage Listings</li>

          <li className="nav-item">
            <NavLink to="/renter/product/list" className={navClass}>
              <i className="bi bi-box-seam" />
              <span>My Products</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/renter/product/add" className={navClass}>
              <i className="bi bi-plus-circle" />
              <span>Add Product</span>
            </NavLink>
          </li>

          {/* Rentals */}
          <li className="group">Rental Operations</li>

          <li className="nav-item">
            <NavLink to="/renter/booking/request" className={navClass}>
              <i className="bi bi-inbox" />
              <span>Booking Requests</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/renter/booking/list" className={navClass}>
              <i className="bi bi-calendar-check" />
              <span>My Bookings</span>
            </NavLink>
          </li>

          {/* Money & Feedback */}
          <li className="group">Money &amp; Feedback</li>

          <li className="nav-item">
            <NavLink to="/renter/earning" className={navClass}>
              <i className="bi bi-wallet2" />
              <span>Earnings</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/renter/rating" className={navClass}>
              <i className="bi bi-star" />
              <span>Reviews &amp; Ratings</span>
            </NavLink>
          </li>

          {/* Account */}
          <li className="group">Account</li>

          <li className="nav-item">
            <NavLink to="/renter/profile" className={navClass}>
              <i className="bi bi-person-circle" />
              <span>Profile &amp; Business</span>
            </NavLink>
          </li>

          {/* Website */}
          <li className="group">Platform</li>

          <li className="nav-item">
            <a href="/" className="nav-link">
              <i className="bi bi-globe2" />
              <span>Visit Website</span>
            </a>
          </li>

        </ul>

        {/* Logout */}
        <NavLink
          to="/login"
          className="nav-link mt-auto pt-3"
        >
          <i className="bi bi-box-arrow-left" />
          <span>Logout</span>
        </NavLink>

      </div>
    </aside>
  );
};

export default RenterSidebar;
