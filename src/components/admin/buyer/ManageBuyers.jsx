export default function ManageBuyers() {

return(
<>

<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Buyers</h1>
      <div className="text-muted small">Customers who rent products</div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-bu"
      id="f-bu-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-bu"
      id="f-bu-active"
      className="hide-input fr f-active"
    />
    <input
      type="radio"
      name="f-bu"
      id="f-bu-inactive"
      className="hide-input fr f-inactive"
    />
    <input
      type="radio"
      name="p-bu"
      id="p-bu-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-bu"
      id="p-bu-2"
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
        <label htmlFor="f-bu-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-bu-active" className="fl fl-active">
          Active
        </label>
        <label htmlFor="f-bu-inactive" className="fl fl-inactive">
          Inactive
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>#</th>
            <th>Buyer</th>
            <th>Phone</th>
            <th>City</th>
            <th>Bookings</th>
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
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted">buyer@rentit.com</small>
                </div>
              </div>
            </td>
            <td>98881 00011</td>
            <td>Jalandhar</td>
            <td>7</td>
            <td>20 Jan 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-1"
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
                  <div className="fw-semibold">Isha Kapoor</div>
                  <small className="text-muted">isha@mail.com</small>
                </div>
              </div>
            </td>
            <td>98882 00022</td>
            <td>Ludhiana</td>
            <td>3</td>
            <td>12 Feb 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-2"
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
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rohan Das</div>
                  <small className="text-muted">rohan@mail.com</small>
                </div>
              </div>
            </td>
            <td>98883 00033</td>
            <td>Chandigarh</td>
            <td>3</td>
            <td>02 Mar 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-3"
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
            <td>4</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Meera Joshi</div>
                  <small className="text-muted">meera@mail.com</small>
                </div>
              </div>
            </td>
            <td>98884 00044</td>
            <td>Delhi</td>
            <td>3</td>
            <td>27 Mar 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-4"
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
            <td>5</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/12.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Dev Patel</div>
                  <small className="text-muted">dev@mail.com</small>
                </div>
              </div>
            </td>
            <td>98885 00055</td>
            <td>Amritsar</td>
            <td>0</td>
            <td>15 Apr 2026</td>
            <td>
              <span className="badge-soft bs-secondary">Inactive</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-5"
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
            <td>6</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Anjali Nair</div>
                  <small className="text-muted">anjali@mail.com</small>
                </div>
              </div>
            </td>
            <td>98886 00066</td>
            <td>Mohali</td>
            <td>2</td>
            <td>09 May 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-6"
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
                  src="https://randomuser.me/api/portraits/men/52.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Harsh Vora</div>
                  <small className="text-muted">harsh@mail.com</small>
                </div>
              </div>
            </td>
            <td>98887 00077</td>
            <td>Patiala</td>
            <td>2</td>
            <td>18 Jun 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-7"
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
            <td>8</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Tanvi Rao</div>
                  <small className="text-muted">tanvi@mail.com</small>
                </div>
              </div>
            </td>
            <td>98888 00088</td>
            <td>Gurugram</td>
            <td>2</td>
            <td>21 Jul 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-8"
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
          <tr className="p2" data-status="inactive">
            <td>9</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Yash Bansal</div>
                  <small className="text-muted">yash@mail.com</small>
                </div>
              </div>
            </td>
            <td>98889 00099</td>
            <td>Jalandhar</td>
            <td>0</td>
            <td>30 Aug 2026</td>
            <td>
              <span className="badge-soft bs-secondary">Inactive</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-9"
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
          <tr className="p2" data-status="active">
            <td>10</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Kavya Iyer</div>
                  <small className="text-muted">kavya@mail.com</small>
                </div>
              </div>
            </td>
            <td>98890 00100</td>
            <td>Delhi</td>
            <td>2</td>
            <td>25 Sep 2026</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-primary action-btn"
                href="#edit-buyer-10"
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
        </tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span>10 records</span>
      <ul className="pagination pagination-sm mb-0 pager">
        <li className="page-item">
          <label className="page-link pl pl-1" htmlFor="p-bu-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-bu-2">
            2
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>



</>

)}