export default function ManageEarning(){

return(
<>

<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Earnings</h1>
      <div className="text-muted small">
        Your income, payouts and transaction history
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2">
      <a
        className="btn btn-outline-primary"
        href="../assets/downloads/earnings.csv"
        download=""
      >
        <i className="bi bi-download me-1" />
        Export CSV
      </a>
    </div>
  </div>
  <div className="row g-3 mb-4">
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-green">
          <i className="bi bi-wallet2" />
        </div>
        <div>
          <div className="val">₹29,430</div>
          <div className="lbl">Total Earnings</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-indigo">
          <i className="bi bi-calendar-month" />
        </div>
        <div>
          <div className="val">₹18,090</div>
          <div className="lbl">This Month</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-amber">
          <i className="bi bi-hourglass-split" />
        </div>
        <div>
          <div className="val">₹15,660</div>
          <div className="lbl">Pending Payout</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-rose">
          <i className="bi bi-percent" />
        </div>
        <div>
          <div className="val">₹3,270</div>
          <div className="lbl">Fees Paid (10%)</div>
        </div>
      </div>
    </div>
  </div>
  <div className="row g-3 mb-4">
    <div className="col-lg-8">
      <div className="panel-card">
        <div className="card-head">
          <h5>Earnings Trend</h5>
        </div>
        <div className="card-body-pad">
          <svg viewBox="0 0 600 230" className="cline" role="img">
            <polygon
              points="34.0,196 34.0,125.1 140.4,98.1 246.8,88.8 353.2,76.2 459.6,46.6 566.0,34.0 566.0,196"
              fill="var(--ri-primary)"
              opacity=".12"
            />
            <polyline
              points="34.0,125.1 140.4,98.1 246.8,88.8 353.2,76.2 459.6,46.6 566.0,34.0"
              fill="none"
              stroke="var(--ri-primary)"
              strokeWidth={3}
            />
            <circle cx={34.0} cy="125.1" r="4.5" fill="var(--ri-primary)">
              <title>Jun: 2950</title>
            </circle>
            <text
              x={34.0}
              y="114.1"
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              2950
            </text>
            <text
              x={34.0}
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Jun
            </text>
            <circle cx="140.4" cy="98.1" r="4.5" fill="var(--ri-primary)">
              <title>Jul: 4073</title>
            </circle>
            <text
              x="140.4"
              y="87.1"
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              4073
            </text>
            <text
              x="140.4"
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Jul
            </text>
            <circle cx="246.8" cy="88.8" r="4.5" fill="var(--ri-primary)">
              <title>Aug: 4460</title>
            </circle>
            <text
              x="246.8"
              y="77.8"
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              4460
            </text>
            <text
              x="246.8"
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Aug
            </text>
            <circle cx="353.2" cy="76.2" r="4.5" fill="var(--ri-primary)">
              <title>Sep: 4986</title>
            </circle>
            <text
              x="353.2"
              y="65.2"
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              4986
            </text>
            <text
              x="353.2"
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Sep
            </text>
            <circle cx="459.6" cy="46.6" r="4.5" fill="var(--ri-primary)">
              <title>Oct: 6216</title>
            </circle>
            <text
              x="459.6"
              y="35.6"
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              6216
            </text>
            <text
              x="459.6"
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Oct
            </text>
            <circle cx={566.0} cy={34.0} r="4.5" fill="var(--ri-primary)">
              <title>Nov: 6742</title>
            </circle>
            <text
              x={566.0}
              y={23.0}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              6742
            </text>
            <text
              x={566.0}
              y={220}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7280"
            >
              Nov
            </text>
          </svg>
        </div>
      </div>
    </div>
    <div className="col-lg-4">
      <div className="panel-card h-100">
        <div className="card-head">
          <h5>Payout Account</h5>
          <a className="btn btn-sm btn-outline-primary" href="#bank">
            <i className="bi bi-pencil" />
          </a>
        </div>
        <div className="card-body-pad">
          <div
            className="p-3 rounded-4 text-white mb-3"
            style={{ background: "linear-gradient(135deg,#d97706,#059669)" }}
          >
            <div className="small opacity-75">Bank Account</div>
            <div className="fs-5 fw-bold">HDFC Bank</div>
            <div className="mt-3 font-monospace">XXXX XXXX 4821</div>
            <div className="small mt-2">Rahul Sharma</div>
          </div>
          <div className="small text-muted">
            IFSC: HDFC0001234
            <br />
            Payouts are processed every Monday.
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-en"
      id="f-en-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-en"
      id="f-en-paid"
      className="hide-input fr f-paid"
    />
    <input
      type="radio"
      name="f-en"
      id="f-en-pending"
      className="hide-input fr f-pending"
    />
    <input
      type="radio"
      name="f-en"
      id="f-en-refunded"
      className="hide-input fr f-refunded"
    />
    <input
      type="radio"
      name="p-en"
      id="p-en-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-en"
      id="p-en-2"
      className="hide-input pr pg-2"
    />
    <div className="tbl-toolbar">
      <form className="search-box" role="search" method="get">
        <i className="bi bi-search" />
        <input
          type="search"
          name="q"
          className="form-control"
          placeholder="Search..."
          aria-label="Search"
        />
      </form>
      <div className="d-flex flex-wrap gap-2 fl-group">
        <label htmlFor="f-en-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-en-paid" className="fl fl-paid">
          Paid
        </label>
        <label htmlFor="f-en-pending" className="fl fl-pending">
          Pending
        </label>
        <label htmlFor="f-en-refunded" className="fl fl-refunded">
          Refunded
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>Txn ID</th>
            <th>Booking</th>
            <th>Product</th>
            <th>Buyer</th>
            <th>Date</th>
            <th>Gross</th>
            <th>Fee</th>
            <th>Net</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880000</td>
            <td>BK-1001</td>
            <td>Canon EOS 90D DSLR Camera</td>
            <td>Aarav Mehta</td>
            <td>10 Nov 2026</td>
            <td>₹7,200</td>
            <td>₹720</td>
            <td className="fw-semibold">₹6,480</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880137</td>
            <td>BK-1002</td>
            <td>JBL PartyBox Speaker</td>
            <td>Isha Kapoor</td>
            <td>20 Nov 2026</td>
            <td>₹2,700</td>
            <td>₹270</td>
            <td className="fw-semibold">₹2,430</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-880685</td>
            <td>BK-1006</td>
            <td>Fender Stratocaster Electric Guitar</td>
            <td>Anjali Nair</td>
            <td>25 Nov 2026</td>
            <td>₹1,800</td>
            <td>₹180</td>
            <td className="fw-semibold">₹1,620</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-880959</td>
            <td>BK-1008</td>
            <td>DJI Mini Drone with 4K Camera</td>
            <td>Harsh Vora</td>
            <td>28 Nov 2026</td>
            <td>₹5,400</td>
            <td>₹540</td>
            <td className="fw-semibold">₹4,860</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-881096</td>
            <td>BK-1009</td>
            <td>Canon EOS 90D DSLR Camera</td>
            <td>Tanvi Rao</td>
            <td>20 Oct 2026</td>
            <td>₹4,800</td>
            <td>₹480</td>
            <td className="fw-semibold">₹4,320</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-881370</td>
            <td>BK-1011</td>
            <td>JBL PartyBox Speaker</td>
            <td>Aarav Mehta</td>
            <td>05 Dec 2026</td>
            <td>₹2,700</td>
            <td>₹270</td>
            <td className="fw-semibold">₹2,430</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p1" data-status="refunded">
            <td className="fw-semibold">TXN-881781</td>
            <td>BK-1014</td>
            <td>Fender Stratocaster Electric Guitar</td>
            <td>Aarav Mehta</td>
            <td>08 Nov 2026</td>
            <td>₹1,800</td>
            <td>₹180</td>
            <td className="fw-semibold">₹1,620</td>
            <td>
              <span className="badge-soft bs-info">Refunded</span>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-882055</td>
            <td>BK-1016</td>
            <td>Canon EOS 90D DSLR Camera</td>
            <td>Anjali Nair</td>
            <td>10 Dec 2026</td>
            <td>₹4,800</td>
            <td>₹480</td>
            <td className="fw-semibold">₹4,320</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-882329</td>
            <td>BK-1018</td>
            <td>DJI Mini Drone with 4K Camera</td>
            <td>Isha Kapoor</td>
            <td>02 Nov 2026</td>
            <td>₹5,400</td>
            <td>₹540</td>
            <td className="fw-semibold">₹4,860</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-882603</td>
            <td>BK-1020</td>
            <td>JBL PartyBox Speaker</td>
            <td>Harsh Vora</td>
            <td>30 Oct 2026</td>
            <td>₹2,700</td>
            <td>₹270</td>
            <td className="fw-semibold">₹2,430</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-882740</td>
            <td>BK-1021</td>
            <td>Fender Stratocaster Electric Guitar</td>
            <td>Rohan Das</td>
            <td>01 Dec 2026</td>
            <td>₹2,400</td>
            <td>₹240</td>
            <td className="fw-semibold">₹2,160</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-882877</td>
            <td>BK-1022</td>
            <td>Canon EOS 90D DSLR Camera</td>
            <td>Meera Joshi</td>
            <td>26 Nov 2026</td>
            <td>₹4,800</td>
            <td>₹480</td>
            <td className="fw-semibold">₹4,320</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
          </tr>
          <tr className="p2" data-status="pending">
            <td className="fw-semibold">TXN-883151</td>
            <td>BK-1024</td>
            <td>DJI Mini Drone with 4K Camera</td>
            <td>Aarav Mehta</td>
            <td>22 Dec 2026</td>
            <td>₹5,400</td>
            <td>₹540</td>
            <td className="fw-semibold">₹4,860</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span>13 records</span>
      <ul className="pagination pagination-sm mb-0 pager">
        <li className="page-item">
          <label className="page-link pl pl-1" htmlFor="p-en-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-en-2">
            2
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>








</>
)




}