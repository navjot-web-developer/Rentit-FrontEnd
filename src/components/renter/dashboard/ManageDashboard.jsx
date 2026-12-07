export default function ManageDashboard() {
    return (
        <>

        <main className="content">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <div>
                <h1 className="page-title">Renter Dashboard</h1>
                <div className="text-muted small">
                    Track your listings, bookings and earnings
                </div>
                </div>
                <div className="d-flex flex-wrap gap-2">
                <a href="add-product.html" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-1" />
                    Add New Product
                </a>
                </div>
            </div>
            <div className="row g-3 mb-4">
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-indigo">
                    <i className="bi bi-box-seam" />
                    </div>
                    <div>
                    <div className="val">4</div>
                    <div className="lbl">Total Products</div>
                    </div>
                </div>
                </div>
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-green">
                    <i className="bi bi-check2-circle" />
                    </div>
                    <div>
                    <div className="val">3</div>
                    <div className="lbl">Active Products</div>
                    </div>
                </div>
                </div>
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-amber">
                    <i className="bi bi-hourglass-split" />
                    </div>
                    <div>
                    <div className="val">1</div>
                    <div className="lbl">Pending Products</div>
                    </div>
                </div>
                </div>
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-violet">
                    <i className="bi bi-calendar-check" />
                    </div>
                    <div>
                    <div className="val">13</div>
                    <div className="lbl">Total Bookings</div>
                    </div>
                </div>
                </div>
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-cyan">
                    <i className="bi bi-bag-check" />
                    </div>
                    <div>
                    <div className="val">3</div>
                    <div className="lbl">Completed Bookings</div>
                    </div>
                </div>
                </div>
                <div className="col-sm-6 col-xl-4">
                <div className="stat-card">
                    <div className="ic ic-rose">
                    <i className="bi bi-wallet2" />
                    </div>
                    <div>
                    <div className="val">₹29,430</div>
                    <div className="lbl">Total Earnings</div>
                    </div>
                </div>
                </div>
            </div>
            <div className="row g-3 mb-4">
                <div className="col-lg-8">
                <div className="panel-card">
                    <div className="card-head">
                    <h5>Monthly Earnings</h5>
                    </div>
                    <div className="card-body-pad">
                    <div className="cbars" style={{ height: 266 }}>
                        <div className="cbar" title="Jun: ₹2,950">
                        <span className="cval">₹2,950</span>
                        <div className="cfill" style={{ height: 91 }} />
                        <span className="clab">Jun</span>
                        </div>
                        <div className="cbar" title="Jul: ₹4,073">
                        <span className="cval">₹4,073</span>
                        <div className="cfill" style={{ height: 126 }} />
                        <span className="clab">Jul</span>
                        </div>
                        <div className="cbar" title="Aug: ₹4,460">
                        <span className="cval">₹4,460</span>
                        <div className="cfill" style={{ height: 138 }} />
                        <span className="clab">Aug</span>
                        </div>
                        <div className="cbar" title="Sep: ₹4,986">
                        <span className="cval">₹4,986</span>
                        <div className="cfill" style={{ height: 155 }} />
                        <span className="clab">Sep</span>
                        </div>
                        <div className="cbar" title="Oct: ₹6,216">
                        <span className="cval">₹6,216</span>
                        <div className="cfill" style={{ height: 193 }} />
                        <span className="clab">Oct</span>
                        </div>
                        <div className="cbar" title="Nov: ₹6,742">
                        <span className="cval">₹6,742</span>
                        <div className="cfill" style={{ height: 210 }} />
                        <span className="clab">Nov</span>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-lg-4">
                <div className="panel-card h-100">
                    <div className="card-head">
                    <h5>Bookings by Status</h5>
                    </div>
                    <div className="card-body-pad">
                    <div
                        className="cdonut"
                        style={{
                        background:
                            "conic-gradient(#059669 0.00% 7.69%, #f59e0b 7.69% 38.46%, #f59e0b 38.46% 69.23%, #10b981 69.23% 92.31%, #9ca3af 92.31% 100.00%)"
                        }}
                    >
                        <span>13</span>
                    </div>
                    <ul className="clegend">
                        <li>
                        <span className="sw" style={{ background: "#059669" }} />
                        active<strong className="ms-auto">1</strong>
                        </li>
                        <li>
                        <span className="sw" style={{ background: "#f59e0b" }} />
                        approved<strong className="ms-auto">4</strong>
                        </li>
                        <li>
                        <span className="sw" style={{ background: "#f59e0b" }} />
                        pending<strong className="ms-auto">4</strong>
                        </li>
                        <li>
                        <span className="sw" style={{ background: "#10b981" }} />
                        completed<strong className="ms-auto">3</strong>
                        </li>
                        <li>
                        <span className="sw" style={{ background: "#9ca3af" }} />
                        cancelled<strong className="ms-auto">1</strong>
                        </li>
                    </ul>
                    </div>
                </div>
                </div>
            </div>
            <div className="row g-3">
                <div className="col-xl-7">
                <div className="panel-card">
                    <div className="card-head">
                    <h5>Latest Booking Requests</h5>
                    <a
                        href="booking-requests.html"
                        className="btn btn-sm btn-outline-primary"
                    >
                        View all
                    </a>
                    </div>
                    <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead>
                        <tr>
                            <th>Product</th>
                            <th>Buyer</th>
                            <th>Dates</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>DJI Mini Drone with 4K Camera</td>
                            <td>Aarav Mehta</td>
                            <td className="text-nowrap">22 Dec → 24 Dec</td>
                            <td>₹5,400</td>
                            <td>
                            <span className="badge-soft bs-warning">Pending</span>
                            </td>
                        </tr>
                        <tr>
                            <td>Canon EOS 90D DSLR Camera</td>
                            <td>Anjali Nair</td>
                            <td className="text-nowrap">10 Dec → 13 Dec</td>
                            <td>₹4,800</td>
                            <td>
                            <span className="badge-soft bs-warning">Pending</span>
                            </td>
                        </tr>
                        <tr>
                            <td>JBL PartyBox Speaker</td>
                            <td>Aarav Mehta</td>
                            <td className="text-nowrap">05 Dec → 07 Dec</td>
                            <td>₹2,700</td>
                            <td>
                            <span className="badge-soft bs-info">Approved</span>
                            </td>
                        </tr>
                        <tr>
                            <td>Fender Stratocaster Electric Guitar</td>
                            <td>Rohan Das</td>
                            <td className="text-nowrap">01 Dec → 04 Dec</td>
                            <td>₹2,400</td>
                            <td>
                            <span className="badge-soft bs-info">Approved</span>
                            </td>
                        </tr>
                        <tr>
                            <td>DJI Mini Drone with 4K Camera</td>
                            <td>Harsh Vora</td>
                            <td className="text-nowrap">28 Nov → 30 Nov</td>
                            <td>₹5,400</td>
                            <td>
                            <span className="badge-soft bs-warning">Pending</span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    </div>
                </div>
                </div>
                <div className="col-xl-5">
                <div className="panel-card">
                    <div className="card-head">
                    <h5>Top Performing Products</h5>
                    </div>
                    <div className="d-flex align-items-center gap-3 p-3 border-bottom">
                    <img
                        className="tbl-img"
                        src="https://loremflickr.com/640/480/speaker,party?lock=51"
                        alt=""
                    />
                    <div className="flex-grow-1">
                        <div className="fw-semibold">JBL PartyBox Speaker</div>
                        <small className="text-muted">31 reviews</small>
                    </div>
                    <span className="stars">
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-half" />
                    </span>
                    </div>
                    <div className="d-flex align-items-center gap-3 p-3 border-bottom">
                    <img
                        className="tbl-img"
                        src="https://loremflickr.com/640/480/dslr,camera?lock=11"
                        alt=""
                    />
                    <div className="flex-grow-1">
                        <div className="fw-semibold">Canon EOS 90D DSLR Camera</div>
                        <small className="text-muted">24 reviews</small>
                    </div>
                    <span className="stars">
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-half" />
                    </span>
                    </div>
                    <div className="d-flex align-items-center gap-3 p-3 border-bottom">
                    <img
                        className="tbl-img"
                        src="https://loremflickr.com/640/480/drone?lock=121"
                        alt=""
                    />
                    <div className="flex-grow-1">
                        <div className="fw-semibold">DJI Mini Drone with 4K Camera</div>
                        <small className="text-muted">11 reviews</small>
                    </div>
                    <span className="stars">
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-half" />
                    </span>
                    </div>
                    <div className="d-flex align-items-center gap-3 p-3 border-bottom">
                    <img
                        className="tbl-img"
                        src="https://loremflickr.com/640/480/electricguitar?lock=91"
                        alt=""
                    />
                    <div className="flex-grow-1">
                        <div className="fw-semibold">
                        Fender Stratocaster Electric Guitar
                        </div>
                        <small className="text-muted">16 reviews</small>
                    </div>
                    <span className="stars">
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-half" />
                    </span>
                    </div>
                </div>
                </div>
            </div>
            </main>



        </>

    )
    
}