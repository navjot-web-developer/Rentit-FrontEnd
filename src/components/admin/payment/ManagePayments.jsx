export default function ManageBuyers() {

return(
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Payments</h1>
      <div className="text-muted small">
        Transactions, payment status and refunds
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="row g-3 mb-4">
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-green">
          <i className="bi bi-cash-stack" />
        </div>
        <div>
          <div className="val">₹45,150</div>
          <div className="lbl">Total Collected</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-amber">
          <i className="bi bi-hourglass-split" />
        </div>
        <div>
          <div className="val">₹20,200</div>
          <div className="lbl">Pending</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-cyan">
          <i className="bi bi-arrow-counterclockwise" />
        </div>
        <div>
          <div className="val">₹3,240</div>
          <div className="lbl">Total Refunded</div>
        </div>
      </div>
    </div>
    <div className="col-sm-6 col-xl-3">
      <div className="stat-card">
        <div className="ic ic-indigo">
          <i className="bi bi-percent" />
        </div>
        <div>
          <div className="val">₹4,515</div>
          <div className="lbl">Platform Fees</div>
        </div>
      </div>
    </div>
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-pm"
      id="f-pm-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-pm"
      id="f-pm-paid"
      className="hide-input fr f-paid"
    />
    <input
      type="radio"
      name="f-pm"
      id="f-pm-pending"
      className="hide-input fr f-pending"
    />
    <input
      type="radio"
      name="f-pm"
      id="f-pm-refunded"
      className="hide-input fr f-refunded"
    />
    <input
      type="radio"
      name="f-pm"
      id="f-pm-failed"
      className="hide-input fr f-failed"
    />
    <input
      type="radio"
      name="p-pm"
      id="p-pm-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-pm"
      id="p-pm-2"
      className="hide-input pr pg-2"
    />
    <input
      type="radio"
      name="p-pm"
      id="p-pm-3"
      className="hide-input pr pg-3"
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
        <label htmlFor="f-pm-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-pm-paid" className="fl fl-paid">
          Paid
        </label>
        <label htmlFor="f-pm-pending" className="fl fl-pending">
          Pending
        </label>
        <label htmlFor="f-pm-refunded" className="fl fl-refunded">
          Refunded
        </label>
        <label htmlFor="f-pm-failed" className="fl fl-failed">
          Failed
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>Txn ID</th>
            <th>Booking</th>
            <th>Buyer</th>
            <th>Renter</th>
            <th>Method</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880000</td>
            <td>BK-1001</td>
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td>UPI</td>
            <td>₹7,200</td>
            <td>10 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880000"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880137</td>
            <td>BK-1002</td>
            <td>Isha Kapoor</td>
            <td>Rahul Sharma</td>
            <td>Credit Card</td>
            <td>₹2,700</td>
            <td>20 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880137"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880274</td>
            <td>BK-1003</td>
            <td>Aarav Mehta</td>
            <td>Simran Kaur</td>
            <td>Net Banking</td>
            <td>₹1,800</td>
            <td>02 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880274"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-880411</td>
            <td>BK-1004</td>
            <td>Rohan Das</td>
            <td>Vikram Singh</td>
            <td>Wallet</td>
            <td>₹1,400</td>
            <td>18 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880411"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880548</td>
            <td>BK-1005</td>
            <td>Meera Joshi</td>
            <td>Karan Malhotra</td>
            <td>Debit Card</td>
            <td>₹2,100</td>
            <td>12 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880548"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-880685</td>
            <td>BK-1006</td>
            <td>Anjali Nair</td>
            <td>Rahul Sharma</td>
            <td>UPI</td>
            <td>₹1,800</td>
            <td>25 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880685"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="paid">
            <td className="fw-semibold">TXN-880822</td>
            <td>BK-1007</td>
            <td>Aarav Mehta</td>
            <td>Amit Khanna</td>
            <td>Credit Card</td>
            <td>₹2,400</td>
            <td>14 Sep 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880822"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">TXN-880959</td>
            <td>BK-1008</td>
            <td>Harsh Vora</td>
            <td>Rahul Sharma</td>
            <td>Net Banking</td>
            <td>₹5,400</td>
            <td>28 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-880959"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-881096</td>
            <td>BK-1009</td>
            <td>Tanvi Rao</td>
            <td>Rahul Sharma</td>
            <td>Wallet</td>
            <td>₹4,800</td>
            <td>20 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881096"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-881233</td>
            <td>BK-1010</td>
            <td>Isha Kapoor</td>
            <td>Sandeep Gill</td>
            <td>Debit Card</td>
            <td>₹1,500</td>
            <td>12 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881233"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-881370</td>
            <td>BK-1011</td>
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td>UPI</td>
            <td>₹2,700</td>
            <td>05 Dec 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881370"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="refunded">
            <td className="fw-semibold">TXN-881507</td>
            <td>BK-1012</td>
            <td>Rohan Das</td>
            <td>Simran Kaur</td>
            <td>Credit Card</td>
            <td>₹1,800</td>
            <td>28 Sep 2026</td>
            <td>
              <span className="badge-soft bs-info">Refunded</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881507"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-881644</td>
            <td>BK-1013</td>
            <td>Meera Joshi</td>
            <td>Neha Verma</td>
            <td>Net Banking</td>
            <td>₹750</td>
            <td>22 Aug 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881644"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="refunded">
            <td className="fw-semibold">TXN-881781</td>
            <td>BK-1014</td>
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td>Wallet</td>
            <td>₹1,800</td>
            <td>08 Nov 2026</td>
            <td>
              <span className="badge-soft bs-info">Refunded</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881781"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="paid">
            <td className="fw-semibold">TXN-881918</td>
            <td>BK-1015</td>
            <td>Kavya Iyer</td>
            <td>Karan Malhotra</td>
            <td>Debit Card</td>
            <td>₹2,100</td>
            <td>14 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-881918"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="pending">
            <td className="fw-semibold">TXN-882055</td>
            <td>BK-1016</td>
            <td>Anjali Nair</td>
            <td>Rahul Sharma</td>
            <td>UPI</td>
            <td>₹4,800</td>
            <td>10 Dec 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882055"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="pending">
            <td className="fw-semibold">TXN-882192</td>
            <td>BK-1017</td>
            <td>Aarav Mehta</td>
            <td>Vikram Singh</td>
            <td>Credit Card</td>
            <td>₹1,400</td>
            <td>18 Dec 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882192"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="paid">
            <td className="fw-semibold">TXN-882329</td>
            <td>BK-1018</td>
            <td>Isha Kapoor</td>
            <td>Rahul Sharma</td>
            <td>Net Banking</td>
            <td>₹5,400</td>
            <td>02 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882329"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="failed">
            <td className="fw-semibold">TXN-882466</td>
            <td>BK-1019</td>
            <td>Tanvi Rao</td>
            <td>Amit Khanna</td>
            <td>Wallet</td>
            <td>₹1,600</td>
            <td>05 Nov 2026</td>
            <td>
              <span className="badge-soft bs-danger">Failed</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882466"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="paid">
            <td className="fw-semibold">TXN-882603</td>
            <td>BK-1020</td>
            <td>Harsh Vora</td>
            <td>Rahul Sharma</td>
            <td>Debit Card</td>
            <td>₹2,700</td>
            <td>30 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882603"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="paid">
            <td className="fw-semibold">TXN-882740</td>
            <td>BK-1021</td>
            <td>Rohan Das</td>
            <td>Rahul Sharma</td>
            <td>UPI</td>
            <td>₹2,400</td>
            <td>01 Dec 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882740"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="paid">
            <td className="fw-semibold">TXN-882877</td>
            <td>BK-1022</td>
            <td>Meera Joshi</td>
            <td>Rahul Sharma</td>
            <td>Credit Card</td>
            <td>₹4,800</td>
            <td>26 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-882877"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="paid">
            <td className="fw-semibold">TXN-883014</td>
            <td>BK-1023</td>
            <td>Kavya Iyer</td>
            <td>Simran Kaur</td>
            <td>Net Banking</td>
            <td>₹1,800</td>
            <td>15 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Paid</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-883014"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-refund"
                title="Refund"
              >
                <i className="bi bi-arrow-counterclockwise" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="pending">
            <td className="fw-semibold">TXN-883151</td>
            <td>BK-1024</td>
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td>Wallet</td>
            <td>₹5,400</td>
            <td>22 Dec 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pm-TXN-883151"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span>24 records</span>
      <ul className="pagination pagination-sm mb-0 pager">
        <li className="page-item">
          <label className="page-link pl pl-1" htmlFor="p-pm-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-pm-2">
            2
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-3" htmlFor="p-pm-3">
            3
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>





</>
)}