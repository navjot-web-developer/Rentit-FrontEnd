export default function ManageRenters() {

return(
<>
    <main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Renters</h1>
      <div className="text-muted small">People who list items for rent</div>
    </div>
    <div className="d-flex flex-wrap gap-2">
      <a className="btn btn-primary" href="#add-renter">
        <i className="bi bi-plus-lg me-1" />
        Add Renter
      </a>
    </div>
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-re"
      id="f-re-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-re"
      id="f-re-active"
      className="hide-input fr f-active"
    />
    <input
      type="radio"
      name="f-re"
      id="f-re-inactive"
      className="hide-input fr f-inactive"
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
        <label htmlFor="f-re-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-re-active" className="fl fl-active">
          Active
        </label>
        <label htmlFor="f-re-inactive" className="fl fl-inactive">
          Inactive
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>#</th>
            <th>Renter</th>
            <th>Phone</th>
            <th>City</th>
            <th>Products</th>
            <th>Joined</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="active">
            <td>1</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rahul Sharma</div>
                  <small className="text-muted">renter@rentit.com</small>
                </div>
              </div>
            </td>
            <td>98765 43210</td>
            <td>Jalandhar</td>
            <td>4</td>
            <td>14 Jan 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-1"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="active">
            <td>2</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Simran Kaur</div>
                  <small className="text-muted">simran@mail.com</small>
                </div>
              </div>
            </td>
            <td>98140 22211</td>
            <td>Ludhiana</td>
            <td>2</td>
            <td>03 Feb 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-2"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="active">
            <td>3</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Vikram Singh</div>
                  <small className="text-muted">vikram@mail.com</small>
                </div>
              </div>
            </td>
            <td>98550 11122</td>
            <td>Chandigarh</td>
            <td>1</td>
            <td>19 Feb 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-3"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="inactive">
            <td>4</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Neha Verma</div>
                  <small className="text-muted">neha@mail.com</small>
                </div>
              </div>
            </td>
            <td>97800 33344</td>
            <td>Amritsar</td>
            <td>1</td>
            <td>08 Mar 2026</td>
            <td>
              <span className="badge-soft bs-secondary">Inactive</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-4"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-off" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="active">
            <td>5</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Amit Khanna</div>
                  <small className="text-muted">amit@mail.com</small>
                </div>
              </div>
            </td>
            <td>99150 55566</td>
            <td>Delhi</td>
            <td>1</td>
            <td>22 Apr 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-5"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="active">
            <td>6</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/12.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Karan Malhotra</div>
                  <small className="text-muted">karan@mail.com</small>
                </div>
              </div>
            </td>
            <td>98760 77788</td>
            <td>Mohali</td>
            <td>1</td>
            <td>11 May 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-6"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="active">
            <td>7</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Pooja Arora</div>
                  <small className="text-muted">pooja@mail.com</small>
                </div>
              </div>
            </td>
            <td>98720 99900</td>
            <td>Patiala</td>
            <td>1</td>
            <td>30 Jun 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-7"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-on" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="inactive">
            <td>8</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/52.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Sandeep Gill</div>
                  <small className="text-muted">sandeep@mail.com</small>
                </div>
              </div>
            </td>
            <td>98110 12345</td>
            <td>Gurugram</td>
            <td>1</td>
            <td>05 Aug 2026</td>
            <td>
              <span className="badge-soft bs-secondary">Inactive</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-renter-8"
                title="Edit"
              >
                <i className="bi bi-pencil" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#toast-status"
                title="Activate / deactivate"
              >
                <i className="bi bi-toggle-off" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span>8 records</span>
      <ul className="pagination pagination-sm mb-0 pager" />
    </div>
  </div>
</main>


</>

)
}