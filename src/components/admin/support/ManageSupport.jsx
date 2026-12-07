export default function ManageSupport() {

return(
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Complaints &amp; Support</h1>
      <div className="text-muted small">Customer and partner tickets</div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-sp"
      id="f-sp-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-sp"
      id="f-sp-open"
      className="hide-input fr f-open"
    />
    <input
      type="radio"
      name="f-sp"
      id="f-sp-in-progress"
      className="hide-input fr f-in-progress"
    />
    <input
      type="radio"
      name="f-sp"
      id="f-sp-resolved"
      className="hide-input fr f-resolved"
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
        <label htmlFor="f-sp-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-sp-open" className="fl fl-open">
          Open
        </label>
        <label htmlFor="f-sp-in-progress" className="fl fl-in-progress">
          In progress
        </label>
        <label htmlFor="f-sp-resolved" className="fl fl-resolved">
          Resolved
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>Ticket</th>
            <th>Raised by</th>
            <th>Subject</th>
            <th>Priority</th>
            <th>Opened</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="open">
            <td className="fw-semibold">SUP-3011</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted">Buyer</small>
                </div>
              </div>
            </td>
            <td>Payment refund not received</td>
            <td>
              <span className="badge-soft bs-danger">High</span>
            </td>
            <td>15 Nov 2026</td>
            <td>
              <span className="badge-soft bs-danger">Open</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-tk-SUP-3011"
                title="Open ticket"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a className="btn btn-sm btn-primary" href="#toast-resolved">
                Resolve
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="in-progress">
            <td className="fw-semibold">SUP-3010</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rohan Das</div>
                  <small className="text-muted">Buyer</small>
                </div>
              </div>
            </td>
            <td>Item arrived damaged</td>
            <td>
              <span className="badge-soft bs-danger">High</span>
            </td>
            <td>14 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">In progress</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-tk-SUP-3010"
                title="Open ticket"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a className="btn btn-sm btn-primary" href="#toast-resolved">
                Resolve
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="open">
            <td className="fw-semibold">SUP-3007</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Meera Joshi</div>
                  <small className="text-muted">Buyer</small>
                </div>
              </div>
            </td>
            <td>Unable to extend rental</td>
            <td>
              <span className="badge-soft bs-warning">Medium</span>
            </td>
            <td>13 Nov 2026</td>
            <td>
              <span className="badge-soft bs-danger">Open</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-tk-SUP-3007"
                title="Open ticket"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a className="btn btn-sm btn-primary" href="#toast-resolved">
                Resolve
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="in-progress">
            <td className="fw-semibold">SUP-3005</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Simran Kaur</div>
                  <small className="text-muted">Renter</small>
                </div>
              </div>
            </td>
            <td>Payout delayed for last week</td>
            <td>
              <span className="badge-soft bs-warning">Medium</span>
            </td>
            <td>12 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">In progress</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-tk-SUP-3005"
                title="Open ticket"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a className="btn btn-sm btn-primary" href="#toast-resolved">
                Resolve
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="resolved">
            <td className="fw-semibold">SUP-2999</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rahul Sharma</div>
                  <small className="text-muted">Renter</small>
                </div>
              </div>
            </td>
            <td>Invoice request</td>
            <td>
              <span className="badge-soft bs-secondary">Low</span>
            </td>
            <td>11 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Resolved</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-tk-SUP-2999"
                title="Open ticket"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <span className="text-muted small">Done</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span>5 records</span>
      <ul className="pagination pagination-sm mb-0 pager" />
    </div>
  </div>
</main>

</>
)}