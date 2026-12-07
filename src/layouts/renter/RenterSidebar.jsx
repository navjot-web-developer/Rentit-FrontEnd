
import { NavLink } from "react-router-dom";

export default function RenterSidebar() {
    return (
        <aside className="sidebar">   

            {/* Brand */}
            <NavLink className="brand" to="/renter/dashboard">
                <img
                    src="../assets/images/logo.svg"
                    className="logo-img"
                    alt="Rentit"
                />
                Rentit<span className="role-tag">Renter</span>
            </NavLink>

            <nav>

                {/* Main */}
                <div className="menu-label">Main</div>

                <NavLink
                    to="/renter/dashboard"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-speedometer2" />
                    Dashboard
                </NavLink>

                {/* Listings */}
                <div className="menu-label">Listings</div>

                <NavLink
                    to="/renter/product/list"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-box-seam" />
                    My Products
                </NavLink>

                <NavLink
                    to="/renter/product/add"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-plus-circle" />
                    Add Product
                </NavLink>

                {/* Rentals */}
                <div className="menu-label">Rentals</div>

                <NavLink
                    to="/renter/booking/request"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-inbox" />
                    Booking Requests
                </NavLink>

                <NavLink
                    to="/renter/booking/list"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-calendar-check" />
                    My Bookings
                </NavLink>

                {/* Money & Feedback */}
                <div className="menu-label">Money &amp; Feedback</div>

                <NavLink
                    to="/renter/earning"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-wallet2" />
                    Earnings
                </NavLink>

                <NavLink
                    to="/renter/rating"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-star" />
                    Reviews &amp; Ratings
                </NavLink>

                {/* Account */}
                <div className="menu-label">Account</div>

                <NavLink
                    to="/renter/profile"
                    className={({ isActive }) =>
                        `nav-item-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-person-circle" />
                    Profile &amp; Business
                </NavLink>

                {/* Session */}
                <div className="menu-label">Session</div>

                <a className="nav-item-link" href="/">
                    <i className="bi bi-globe2" />
                    Visit Website
                </a>

                <NavLink
                    to="/login"
                    className={({ isActive }) =>
                        `nav-item-link logout ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-box-arrow-right" />
                    Logout
                </NavLink>

            </nav>
        </aside>
    );
}
