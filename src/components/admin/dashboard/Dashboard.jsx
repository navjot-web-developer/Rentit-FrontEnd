export default function Dashboard() {
    return (
        <>

     <div className="p-3 p-lg-4">
  <h1 className="h3 mb-1">Overview</h1>
  <p className="small text-secondary mb-3">
    Sample data. Changes are not saved.
  </p>
  <div className="row g-3 mb-3">
    <div className="col-sm-6 col-xl-3">
      <div className="card card-body h-100 flex-row justify-content-between align-items-start">
        <div>
          <div className="small text-secondary">Total users</div>
          <div className="stat fs-3">6</div>
          <small className="text-secondary">3 renters, 2 customers</small>
        </div>
        <span className="stat-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            aria-hidden="true"
            fill="currentColor"
            className="bi bi-people"
            viewBox="0 0 16 16"
          >
            {" "}
            <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />{" "}
          </svg>
        </span>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="card card-body h-100 flex-row justify-content-between align-items-start">
        <div>
          <div className="small text-secondary">Live listings</div>
          <div className="stat fs-3">12</div>
          <small className="text-secondary">1 waiting for approval</small>
        </div>
        <span className="stat-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            aria-hidden="true"
            fill="currentColor"
            className="bi bi-box-seam"
            viewBox="0 0 16 16"
          >
            {" "}
            <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z" />{" "}
          </svg>
        </span>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="card card-body h-100 flex-row justify-content-between align-items-start">
        <div>
          <div className="small text-secondary">Gross bookings</div>
          <div className="stat fs-3">₹9,890</div>
          <small className="text-secondary">5 paid rentals</small>
        </div>
        <span className="stat-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            aria-hidden="true"
            fill="currentColor"
            className="bi bi-calendar-check"
            viewBox="0 0 16 16"
          >
            {" "}
            <path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0" />{" "}
            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z" />{" "}
          </svg>
        </span>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="card card-body h-100 flex-row justify-content-between align-items-start">
        <div>
          <div className="small text-secondary">Platform revenue</div>
          <div className="stat fs-3">₹989</div>
          <small className="text-secondary">10% fee</small>
        </div>
        <span className="stat-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            aria-hidden="true"
            fill="currentColor"
            className="bi bi-cash-stack"
            viewBox="0 0 16 16"
          >
            {" "}
            <path d="M1 3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1zm7 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />{" "}
            <path d="M0 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V7a2 2 0 0 1-2-2z" />{" "}
          </svg>
        </span>
      </div>
    </div>
  </div>
  <div className="row g-3">
    <div className="col-xl-8">
      <div className="card card-body mb-3">
        <h2 className="h5">Bookings by month (sample)</h2>
        <div className="bars">
          <div>
            <span />
            <i style={{ height: "0%" }} />
            Jul
          </div>
          <div>
            <span>₹2,100</span>
            <i style={{ height: "30.28846153846154%" }} />
            Aug
          </div>
          <div>
            <span>₹360</span>
            <i style={{ height: "5.1923076923076925%" }} />
            Sep
          </div>
          <div>
            <span>₹5,200</span>
            <i style={{ height: "75%" }} />
            Oct
          </div>
          <div>
            <span>₹1,350</span>
            <i style={{ height: "19.471153846153847%" }} />
            Nov
          </div>
          <div>
            <span>₹1,780</span>
            <i style={{ height: "25.673076923076923%" }} />
            Dec
          </div>
        </div>
      </div>
    </div>
    <div className="col-xl-4">
      <div className="card mb-3">
        <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2 py-3">
          <h2 className="h6 mb-0">Needs attention</h2>
        </div>
        <div className="list-group list-group-flush">
          <a
            className="list-group-item list-group-item-action d-flex justify-content-between py-3"
            href="admin-products.html"
          >
            Listings to approve<span className="badge text-bg-warning">1</span>
          </a>
          <a
            className="list-group-item list-group-item-action d-flex justify-content-between py-3"
            href="admin-complaints.html"
          >
            Open complaints<span className="badge text-bg-warning">1</span>
          </a>
          <a
            className="list-group-item list-group-item-action d-flex justify-content-between py-3"
            href="admin-reports.html"
          >
            Reported listings<span className="badge text-bg-warning">1</span>
          </a>
          <a
            className="list-group-item list-group-item-action d-flex justify-content-between py-3"
            href="admin-rentals.html"
          >
            Pending requests<span className="badge text-bg-warning">1</span>
          </a>
        </div>
      </div>
    </div>
  </div>
  <div className="card mb-3">
    <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2 py-3">
      <h2 className="h6 mb-0">Recent rentals</h2>
      <a className="small" href="admin-rentals.html">
        View all
      </a>
    </div>
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Customer</th>
            <th scope="col">Dates</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>18V cordless drill and bit set</td>
            <td>Neha Iyer</td>
            <td>11 Dec to 14 Dec</td>
            <td>₹880</td>
            <td>
              <span className="badge text-bg-success">Confirmed</span>
            </td>
          </tr>
          <tr>
            <td>Mirrorless camera with 24-70mm lens</td>
            <td>Neha Iyer</td>
            <td>18 Dec to 20 Dec</td>
            <td>₹2,700</td>
            <td>
              <span className="badge text-bg-warning">Awaiting payment</span>
            </td>
          </tr>
          <tr>
            <td>Folding table and 6 chairs</td>
            <td>Rohit Das</td>
            <td>16 Dec to 17 Dec</td>
            <td>₹800</td>
            <td>
              <span className="badge text-bg-warning">pending</span>
            </td>
          </tr>
          <tr>
            <td>4-person dome tent</td>
            <td>Neha Iyer</td>
            <td>12 Nov to 14 Nov</td>
            <td>₹1,350</td>
            <td>
              <span className="badge text-bg-success">completed</span>
            </td>
          </tr>
          <tr>
            <td>Mirrorless camera with 24-70mm lens</td>
            <td>Rohit Das</td>
            <td>21 Oct to 27 Oct</td>
            <td>₹5,200</td>
            <td>
              <span className="badge text-bg-success">completed</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>



        </>

    )
    
}