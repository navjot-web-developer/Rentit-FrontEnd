export default function Dashboard() {
    return (
        <>

       <main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Admin Dashboard</h1>
      <div className="text-muted small">
        Overview of everything happening on Rentit
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="row g-3 mb-4">
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-indigo">
          <i className="bi bi-people" />
        </div>
        <div>
          <div className="val">18</div>
          <div className="lbl">Total Users</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-cyan">
          <i className="bi bi-person-badge" />
        </div>
        <div>
          <div className="val">8</div>
          <div className="lbl">Total Renters</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-green">
          <i className="bi bi-bag-check" />
        </div>
        <div>
          <div className="val">10</div>
          <div className="lbl">Total Buyers</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-amber">
          <i className="bi bi-box-seam" />
        </div>
        <div>
          <div className="val">12</div>
          <div className="lbl">Total Products</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-violet">
          <i className="bi bi-calendar-check" />
        </div>
        <div>
          <div className="val">24</div>
          <div className="lbl">Total Bookings</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-4">
      <div className="stat-card">
        <div className="ic ic-rose">
          <i className="bi bi-currency-rupee" />
        </div>
        <div>
          <div className="val">₹41,900</div>
          <div className="lbl">Total Revenue (10% fee)</div>
        </div>
      </div>
    </div>
  </div>
  <div className="row g-3 mb-4">
    <div className="col-lg-8">
      <div className="panel-card">
        <div className="card-head">
          <h5>Revenue (last 6 months)</h5>
        </div>
        <div className="card-body-pad">
          <div className="cbars" style={{ height: 266 }}>
            <div className="cbar" title="Jun: ₹42k">
              <span className="cval">₹42k</span>
              <div className="cfill" style={{ height: 91 }} />
              <span className="clab">Jun</span>
            </div>
            <div className="cbar" title="Jul: ₹58k">
              <span className="cval">₹58k</span>
              <div className="cfill" style={{ height: 126 }} />
              <span className="clab">Jul</span>
            </div>
            <div className="cbar" title="Aug: ₹63k">
              <span className="cval">₹63k</span>
              <div className="cfill" style={{ height: 138 }} />
              <span className="clab">Aug</span>
            </div>
            <div className="cbar" title="Sep: ₹71k">
              <span className="cval">₹71k</span>
              <div className="cfill" style={{ height: 155 }} />
              <span className="clab">Sep</span>
            </div>
            <div className="cbar" title="Oct: ₹88k">
              <span className="cval">₹88k</span>
              <div className="cfill" style={{ height: 193 }} />
              <span className="clab">Oct</span>
            </div>
            <div className="cbar" title="Nov: ₹96k">
              <span className="cval">₹96k</span>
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
                "conic-gradient(#059669 0.00% 12.50%, #f59e0b 12.50% 29.17%, #10b981 29.17% 62.50%, #f59e0b 62.50% 87.50%, #9ca3af 87.50% 95.83%, #ef4444 95.83% 100.00%)"
            }}
          >
            <span>24</span>
          </div>
          <ul className="clegend">
            <li>
              <span className="sw" style={{ background: "#059669" }} />
              active<strong className="ms-auto">3</strong>
            </li>
            <li>
              <span className="sw" style={{ background: "#f59e0b" }} />
              approved<strong className="ms-auto">4</strong>
            </li>
            <li>
              <span className="sw" style={{ background: "#10b981" }} />
              completed<strong className="ms-auto">8</strong>
            </li>
            <li>
              <span className="sw" style={{ background: "#f59e0b" }} />
              pending<strong className="ms-auto">6</strong>
            </li>
            <li>
              <span className="sw" style={{ background: "#9ca3af" }} />
              cancelled<strong className="ms-auto">2</strong>
            </li>
            <li>
              <span className="sw" style={{ background: "#ef4444" }} />
              rejected<strong className="ms-auto">1</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div className="row g-3">
    <div className="col-xl-8">
      <div className="panel-card">
        <div className="card-head">
          <h5>Recent Bookings</h5>
          <a href="bookings.html" className="btn btn-sm btn-outline-primary">
            View all
          </a>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Buyer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-semibold">BK-1024</td>
                <td>DJI Mini Drone with 4K Camera</td>
                <td>Aarav Mehta</td>
                <td>₹5,400</td>
                <td>
                  <span className="badge-soft bs-warning">Pending</span>
                </td>
              </tr>
              <tr>
                <td className="fw-semibold">BK-1017</td>
                <td>4-Person Camping Tent</td>
                <td>Aarav Mehta</td>
                <td>₹1,400</td>
                <td>
                  <span className="badge-soft bs-warning">Pending</span>
                </td>
              </tr>
              <tr>
                <td className="fw-semibold">BK-1016</td>
                <td>Canon EOS 90D DSLR Camera</td>
                <td>Anjali Nair</td>
                <td>₹4,800</td>
                <td>
                  <span className="badge-soft bs-warning">Pending</span>
                </td>
              </tr>
              <tr>
                <td className="fw-semibold">BK-1011</td>
                <td>JBL PartyBox Speaker</td>
                <td>Aarav Mehta</td>
                <td>₹2,700</td>
                <td>
                  <span className="badge-soft bs-info">Approved</span>
                </td>
              </tr>
              <tr>
                <td className="fw-semibold">BK-1021</td>
                <td>Fender Stratocaster Electric Guitar</td>
                <td>Rohan Das</td>
                <td>₹2,400</td>
                <td>
                  <span className="badge-soft bs-info">Approved</span>
                </td>
              </tr>
              <tr>
                <td className="fw-semibold">BK-1008</td>
                <td>DJI Mini Drone with 4K Camera</td>
                <td>Harsh Vora</td>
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
    <div className="col-xl-4">
      <div className="panel-card">
        <div className="card-head">
          <h5>Pending Approvals</h5>
          <a href="products.html" className="btn btn-sm btn-outline-primary">
            Manage
          </a>
        </div>
        <div className="d-flex align-items-center gap-3 p-3 border-bottom">
          <img
            className="tbl-img"
            src="https://loremflickr.com/640/480/lehenga,wedding?lock=81"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-semibold">Designer Bridal Lehenga</div>
            <small className="text-muted">by Pooja Arora</small>
          </div>
          <a className="btn btn-sm btn-success" href="#toast-approved">
            Approve
          </a>
        </div>
        <div className="d-flex align-items-center gap-3 p-3 border-bottom">
          <img
            className="tbl-img"
            src="https://loremflickr.com/640/480/drone?lock=121"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-semibold">DJI Mini Drone with 4K Camera</div>
            <small className="text-muted">by Rahul Sharma</small>
          </div>
          <a className="btn btn-sm btn-success" href="#toast-approved">
            Approve
          </a>
        </div>
      </div>
    </div>
  </div>
</main>


        </>

    )
    
}