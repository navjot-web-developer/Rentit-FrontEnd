export default function ManageBuyers() {

return(
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Reviews &amp; Ratings</h1>
      <div className="text-muted small">
        Moderate customer feedback – only published reviews appear on the
        website
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-rv"
      id="f-rv-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-rv"
      id="f-rv-published"
      className="hide-input fr f-published"
    />
    <input
      type="radio"
      name="f-rv"
      id="f-rv-pending"
      className="hide-input fr f-pending"
    />
    <input
      type="radio"
      name="p-rv"
      id="p-rv-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-rv"
      id="p-rv-2"
      className="hide-input pr pg-2"
    />
    <input
      type="radio"
      name="p-rv"
      id="p-rv-3"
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
        <label htmlFor="f-rv-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-rv-published" className="fl fl-published">
          Published
        </label>
        <label htmlFor="f-rv-pending" className="fl fl-pending">
          Pending
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>Product</th>
            <th>Reviewer</th>
            <th>Rating</th>
            <th>Review</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/dslr,camera?lock=11"
                  alt=""
                  loading="lazy"
                />
                <strong>Canon EOS 90D DSLR Camera</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Tanvi Rao</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Camera was in mint condition and Rahul was very helpful. Shot an
              entire wedding with it!
            </td>
            <td>25 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/speaker,party?lock=51"
                  alt=""
                  loading="lazy"
                />
                <strong>JBL PartyBox Speaker</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/52.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Harsh Vora</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              The speaker made our house party unforgettable. Loud, clean and
              easy to carry.
            </td>
            <td>02 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/mountainbike?lock=21"
                  alt=""
                  loading="lazy"
                />
                <strong>Trek Marlin Mountain Bike</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Smooth ride and good brakes. Chain needed a little oil but overall
              great value.
            </td>
            <td>07 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/playstation,console?lock=71"
                  alt=""
                  loading="lazy"
                />
                <strong>PlayStation 5 Console</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Meera Joshi</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              PS5 with games included for a weekend, absolutely worth it. Super
              quick handover.
            </td>
            <td>16 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/projector?lock=61"
                  alt=""
                  loading="lazy"
                />
                <strong>Epson Full HD Projector</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Bright picture and the tripod screen was a nice surprise. Would
              rent again.
            </td>
            <td>18 Sep 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/drill,tools?lock=41"
                  alt=""
                  loading="lazy"
                />
                <strong>Bosch Power Drill Set (13 pcs)</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Meera Joshi</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Did the job for my shelves. Batteries lasted well.
            </td>
            <td>26 Aug 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/drone?lock=121"
                  alt=""
                  loading="lazy"
                />
                <strong>DJI Mini Drone with 4K Camera</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Isha Kapoor</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Beautiful drone footage on my first flight. Very beginner
              friendly.
            </td>
            <td>06 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p1" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/mountainbike?lock=21"
                  alt=""
                  loading="lazy"
                />
                <strong>Trek Marlin Mountain Bike</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Kavya Iyer</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Perfect for my weekend trail ride, the owner even gave tips about
              routes.
            </td>
            <td>20 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/dslr,camera?lock=11"
                  alt=""
                  loading="lazy"
                />
                <strong>Canon EOS 90D DSLR Camera</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rohan Das</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Great camera, the battery drained quickly but he gave a spare.
            </td>
            <td>12 Sep 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/electricguitar?lock=91"
                  alt=""
                  loading="lazy"
                />
                <strong>Fender Stratocaster Electric Guitar</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Anjali Nair</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              The Strat sounds amazing, perfect for our college gig!
            </td>
            <td>01 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/tent,camping?lock=31"
                  alt=""
                  loading="lazy"
                />
                <strong>4-Person Camping Tent</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Rohan Das</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Spacious tent and easy to pitch. Kept us dry during the drizzle.
            </td>
            <td>28 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="pending">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/pressurewasher?lock=101"
                  alt=""
                  loading="lazy"
                />
                <strong>Karcher Pressure Washer</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Isha Kapoor</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Works fine but the hose is a bit short. Okay for the price.
            </td>
            <td>09 Oct 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-success action-btn"
                href="#toast-published"
                title="Publish"
              >
                <i className="bi bi-eye" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/speaker,party?lock=51"
                  alt=""
                  loading="lazy"
                />
                <strong>JBL PartyBox Speaker</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Rock solid sound for our rooftop party. Highly recommended.
            </td>
            <td>26 Sep 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="pending">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/playstation,console?lock=71"
                  alt=""
                  loading="lazy"
                />
                <strong>PlayStation 5 Console</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Kavya Iyer</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Console works perfectly; wish there were more game options.
            </td>
            <td>04 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-success action-btn"
                href="#toast-published"
                title="Publish"
              >
                <i className="bi bi-eye" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/projector?lock=61"
                  alt=""
                  loading="lazy"
                />
                <strong>Epson Full HD Projector</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/women/26.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Tanvi Rao</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Used it for a movie night with 20 people, flawless.
            </td>
            <td>03 Oct 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p2" data-status="published">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/drone?lock=121"
                  alt=""
                  loading="lazy"
                />
                <strong>DJI Mini Drone with 4K Camera</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Aarav Mehta</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Stable flight, crisp 4K footage and super light to carry.
            </td>
            <td>08 Nov 2026</td>
            <td>
              <span className="badge-soft bs-success">Published</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-warning action-btn"
                href="#toast-hidden"
                title="Hide"
              >
                <i className="bi bi-eye-slash" />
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
          <tr className="p3" data-status="pending">
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/pressurewasher?lock=101"
                  alt=""
                  loading="lazy"
                />
                <strong>Karcher Pressure Washer</strong>
              </div>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="avatar-xs"
                  src="https://randomuser.me/api/portraits/men/12.jpg"
                  alt=""
                />
                <div className="lh-sm">
                  <div className="fw-semibold">Dev Patel</div>
                  <small className="text-muted" />
                </div>
              </div>
            </td>
            <td>
              <span className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star" />
                <i className="bi bi-star" />
                <i className="bi bi-star" />
                <i className="bi bi-star" />
              </span>
            </td>
            <td style={{ maxWidth: 320 }} className="text-muted small">
              Terrible!!! Do not buy from this seller, contact me on 99xxxxxx
              for a better deal.
            </td>
            <td>10 Nov 2026</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-success action-btn"
                href="#toast-published"
                title="Publish"
              >
                <i className="bi bi-eye" />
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
      <span>17 records</span>
      <ul className="pagination pagination-sm mb-0 pager">
        <li className="page-item">
          <label className="page-link pl pl-1" htmlFor="p-rv-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-rv-2">
            2
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-3" htmlFor="p-rv-3">
            3
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>




</>

)}