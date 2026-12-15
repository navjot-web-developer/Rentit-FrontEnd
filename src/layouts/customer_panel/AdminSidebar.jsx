import { NavLink } from "react-router-dom";
export default function AdminSidebar() {
    return (
        <>  
   <aside className="sidebar">
    <NavLink className="brand" to="/">
      <img src="../assets/images/logo.svg" className="logo-img" alt="" />
      Rentit<span className="role-tag">Admin</span>
    </NavLink>
    <nav>
      <div className="menu-label">Main</div>
      <NavLink className="nav-item-link active" to="/">
        <i className="bi bi-speedometer2" />
        Dashboard
      </NavLink>
      <div className="menu-label">Users</div>
      <NavLink className="nav-item-link " to="/renters/list">
        <i className="bi bi-person-badge" />
        Manage Renters
      </NavLink>
      <NavLink className="nav-item-link " to="/buyers/list">
        <i className="bi bi-people" />
        Manage Buyers
      </NavLink>     
      <div className="menu-label">Marketplace</div>
      <NavLink className="nav-item-link " to="/category/list">
        <i className="bi bi-grid" />
        Categories
      </NavLink>  
	   <NavLink className="nav-item-link " to="/sub-category/list">
        <i className="bi bi-grid" />
        Sub-Categories
      </NavLink>
      <NavLink className="nav-item-link " to="/product/list">
        <i className="bi bi-box-seam" />
        Products
      </NavLink>
      <NavLink className="nav-item-link " to="/booking/list">
        <i className="bi bi-calendar-check" />
        Rental Bookings
      </NavLink>
      <NavLink className="nav-item-link " to="purchase-orders.html">
        <i className="bi bi-bag-check" />
        Purchase Orders
      </NavLink>
      <div className="menu-label">Finance &amp; Insights</div>
      <NavLink className="nav-item-link " to="/payments/list">
        <i className="bi bi-credit-card" />
        Payments
      </NavLink>
      <NavLink className="nav-item-link " to="/reports">
        <i className="bi bi-bar-chart-line" />
        Reports
      </NavLink>
      <div className="menu-label">Engagement</div>
      <NavLink className="nav-item-link " to="/reviews/list">
        <i className="bi bi-star" />
        Reviews &amp; Ratings
      </NavLink>
      <NavLink className="nav-item-link " to="/support">
        <i className="bi bi-headset" />
        Complaints &amp; Support
      </NavLink>
      <NavLink className="nav-item-link " to="banners.html">
        <i className="bi bi-megaphone" />
        Banners &amp; Offers
      </NavLink>
      <div className="menu-label">Account</div>
      <NavLink className="nav-item-link " to="settings.html">
        <i className="bi bi-gear" />
        Settings
      </NavLink>
      <NavLink className="nav-item-link " to="/profile">
        <i className="bi bi-person-circle" />
        Profile    
      </NavLink>
      <div className="menu-label">Session</div>
      <NavLink className="nav-item-link" to="../index.html">
        <i className="bi bi-globe2" />
        Visit Website
      </NavLink>
      <NavLink className="nav-item-link logout" to="../login.html">
        <i className="bi bi-box-arrow-right" />
        Logout
      </NavLink>
    </nav>
  </aside>

        </>
    )
    
}