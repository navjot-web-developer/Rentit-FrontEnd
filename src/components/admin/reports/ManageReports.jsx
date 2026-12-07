export default function ManageSupport() {

return(
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Reports</h1>
      <div className="text-muted small">
        Revenue, booking and user analytics
      </div>
    </div>
    <div className="d-flex gap-2">
      <button className="btn btn-outline-primary" id="exportCsv">
        <i className="bi bi-download me-1" />
        Export CSV
      </button>
      <button className="btn btn-primary" onclick="window.print()">
        <i className="bi bi-printer me-1" />
        Print
      </button>
    </div>
  </div>
  <ul className="nav nav-pills report-tabs mb-4 gap-2" id="reportTabs">
    <li className="nav-item">
      <button
        className="nav-link active"
        data-bs-toggle="pill"
        data-bs-target="#tabRevenue"
        data-report="revenue"
      >
        Revenue Report
      </button>
    </li>
    <li className="nav-item">
      <button
        className="nav-link"
        data-bs-toggle="pill"
        data-bs-target="#tabBooking"
        data-report="booking"
      >
        Booking Report
      </button>
    </li>
    <li className="nav-item">
      <button
        className="nav-link"
        data-bs-toggle="pill"
        data-bs-target="#tabUser"
        data-report="user"
      >
        User Report
      </button>
    </li>
  </ul>
  <div className="tab-content">
    <div className="tab-pane fade show active" id="tabRevenue">
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="panel-card">
            <div className="card-head">
              <h5>Monthly Revenue</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpRevenue" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="panel-card">
            <div className="card-head">
              <h5>Revenue by Category</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpCategory" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="panel-card">
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Gross Revenue</th>
                    <th>Platform Fee (10%)</th>
                    <th>Owner Payouts</th>
                  </tr>
                </thead>
                <tbody id="rpRevenueTable" />
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="tab-pane fade" id="tabBooking">
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="panel-card">
            <div className="card-head">
              <h5>Bookings per Month</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpBookings" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="panel-card">
            <div className="card-head">
              <h5>Status Split</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpStatus" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="panel-card">
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Bookings</th>
                    <th>Total Value</th>
                  </tr>
                </thead>
                <tbody id="rpBookingTable" />
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="tab-pane fade" id="tabUser">
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="panel-card">
            <div className="card-head">
              <h5>User Growth</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpUsers" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="panel-card">
            <div className="card-head">
              <h5>Renters vs Buyers</h5>
            </div>
            <div className="card-body-pad">
              <div className="chart-box">
                <canvas id="rpRoles" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="panel-card">
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Total Users</th>
                    <th>New Users</th>
                  </tr>
                </thead>
                <tbody id="rpUserTable" />
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>


</>
)}