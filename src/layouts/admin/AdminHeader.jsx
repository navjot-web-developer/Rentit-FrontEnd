
export default function AdminHeader() {
  return (
  <>
  
  
  <header className="app-top d-flex align-items-center gap-3 px-3 px-lg-4">
  <button
    className="btn btn-light border d-lg-none"
    type="button"
    data-bs-toggle="offcanvas"
    data-bs-target="#side"
    aria-controls="side"
    aria-label="Open menu"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      aria-hidden="true"
      fill="currentColor"
      className="bi bi-list"
      viewBox="0 0 16 16"
    >
      {" "}
      <path
        fillRule="evenodd"
        d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
      />{" "}
    </svg>
  </button>
  <div className="small text-secondary text-capitalize d-none d-sm-block">
    admin / <strong className="text-body">Overview</strong>
  </div>
  <div className="ms-auto d-flex align-items-center gap-3">
    <a className="small" href="index.html">
      View site
    </a>
    <div className="dropdown">
      <button
        className="btn p-0 d-flex align-items-center gap-2"
        data-bs-toggle="dropdown"
        type="button"
        aria-expanded="false"
      >
        <span className="avatar">AR</span>
        <span className="d-none d-md-inline">Asha Rao</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end">
        <li>
          <h6 className="dropdown-header">admin@rentit.demo</h6>
        </li>
        <li>
          <a className="dropdown-item" href="admin-settings.html">
            Website settings
          </a>
        </li>
        <li>
          <a className="dropdown-item" href="login.html">
            Logout
          </a>
        </li>
      </ul>
    </div>
  </div>
</header>


	</>
  );
}
