
export default function BookingRequest(){


return (

<>

<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Booking Requests</h1>
      <div className="text-muted small">Accept or reject incoming requests</div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="row g-3">
    <div className="col-lg-6">
      <div className="panel-card card-body-pad h-100">
        <div className="d-flex gap-3">
          <img
            className="tbl-img"
            style={{ width: 84, height: 64 }}
            src="https://loremflickr.com/640/480/electricguitar?lock=91"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-bold">Fender Stratocaster Electric Guitar</div>
            <small className="text-muted">
              BK-1006 · requested 25 Nov 2026
            </small>
          </div>
          <span className="badge-soft bs-warning">Pending</span>
        </div>
        <hr />
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <img
              className="avatar-xs"
              src="https://randomuser.me/api/portraits/women/26.jpg"
              alt=""
            />
            <div className="lh-sm">
              <div className="fw-semibold">Anjali Nair</div>
              <small className="text-muted">Mohali</small>
            </div>
          </div>
          <div className="text-end">
            <div className="fw-semibold">₹1,800</div>
            <small className="text-muted">25 Nov → 27 Nov · 3 days</small>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3">
          <a className="btn btn-success flex-fill" href="#toast-accepted">
            <i className="bi bi-check-lg me-1" />
            Accept
          </a>
          <a
            className="btn btn-outline-danger flex-fill"
            href="#toast-rejected"
          >
            <i className="bi bi-x-lg me-1" />
            Reject
          </a>
          <a
            className="btn btn-outline-secondary"
            href="#buyer-BK-1006"
            title="Buyer details"
          >
            <i className="bi bi-person" />
          </a>
        </div>
      </div>
    </div>
    <div className="col-lg-6">
      <div className="panel-card card-body-pad h-100">
        <div className="d-flex gap-3">
          <img
            className="tbl-img"
            style={{ width: 84, height: 64 }}
            src="https://loremflickr.com/640/480/drone?lock=121"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-bold">DJI Mini Drone with 4K Camera</div>
            <small className="text-muted">
              BK-1008 · requested 28 Nov 2026
            </small>
          </div>
          <span className="badge-soft bs-warning">Pending</span>
        </div>
        <hr />
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <img
              className="avatar-xs"
              src="https://randomuser.me/api/portraits/men/52.jpg"
              alt=""
            />
            <div className="lh-sm">
              <div className="fw-semibold">Harsh Vora</div>
              <small className="text-muted">Patiala</small>
            </div>
          </div>
          <div className="text-end">
            <div className="fw-semibold">₹5,400</div>
            <small className="text-muted">28 Nov → 30 Nov · 3 days</small>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3">
          <a className="btn btn-success flex-fill" href="#toast-accepted">
            <i className="bi bi-check-lg me-1" />
            Accept
          </a>
          <a
            className="btn btn-outline-danger flex-fill"
            href="#toast-rejected"
          >
            <i className="bi bi-x-lg me-1" />
            Reject
          </a>
          <a
            className="btn btn-outline-secondary"
            href="#buyer-BK-1008"
            title="Buyer details"
          >
            <i className="bi bi-person" />
          </a>
        </div>
      </div>
    </div>
    <div className="col-lg-6">
      <div className="panel-card card-body-pad h-100">
        <div className="d-flex gap-3">
          <img
            className="tbl-img"
            style={{ width: 84, height: 64 }}
            src="https://loremflickr.com/640/480/dslr,camera?lock=11"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-bold">Canon EOS 90D DSLR Camera</div>
            <small className="text-muted">
              BK-1016 · requested 10 Dec 2026
            </small>
          </div>
          <span className="badge-soft bs-warning">Pending</span>
        </div>
        <hr />
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <img
              className="avatar-xs"
              src="https://randomuser.me/api/portraits/women/26.jpg"
              alt=""
            />
            <div className="lh-sm">
              <div className="fw-semibold">Anjali Nair</div>
              <small className="text-muted">Mohali</small>
            </div>
          </div>
          <div className="text-end">
            <div className="fw-semibold">₹4,800</div>
            <small className="text-muted">10 Dec → 13 Dec · 4 days</small>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3">
          <a className="btn btn-success flex-fill" href="#toast-accepted">
            <i className="bi bi-check-lg me-1" />
            Accept
          </a>
          <a
            className="btn btn-outline-danger flex-fill"
            href="#toast-rejected"
          >
            <i className="bi bi-x-lg me-1" />
            Reject
          </a>
          <a
            className="btn btn-outline-secondary"
            href="#buyer-BK-1016"
            title="Buyer details"
          >
            <i className="bi bi-person" />
          </a>
        </div>
      </div>
    </div>
    <div className="col-lg-6">
      <div className="panel-card card-body-pad h-100">
        <div className="d-flex gap-3">
          <img
            className="tbl-img"
            style={{ width: 84, height: 64 }}
            src="https://loremflickr.com/640/480/drone?lock=121"
            alt=""
          />
          <div className="flex-grow-1">
            <div className="fw-bold">DJI Mini Drone with 4K Camera</div>
            <small className="text-muted">
              BK-1024 · requested 22 Dec 2026
            </small>
          </div>
          <span className="badge-soft bs-warning">Pending</span>
        </div>
        <hr />
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <img
              className="avatar-xs"
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt=""
            />
            <div className="lh-sm">
              <div className="fw-semibold">Aarav Mehta</div>
              <small className="text-muted">Jalandhar</small>
            </div>
          </div>
          <div className="text-end">
            <div className="fw-semibold">₹5,400</div>
            <small className="text-muted">22 Dec → 24 Dec · 3 days</small>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3">
          <a className="btn btn-success flex-fill" href="#toast-accepted">
            <i className="bi bi-check-lg me-1" />
            Accept
          </a>
          <a
            className="btn btn-outline-danger flex-fill"
            href="#toast-rejected"
          >
            <i className="bi bi-x-lg me-1" />
            Reject
          </a>
          <a
            className="btn btn-outline-secondary"
            href="#buyer-BK-1024"
            title="Buyer details"
          >
            <i className="bi bi-person" />
          </a>
        </div>
      </div>
    </div>
  </div>
</main>
</>
)}