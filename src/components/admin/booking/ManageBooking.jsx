export default function ManageBooking() {

return(
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Bookings</h1>
      <div className="text-muted small">
        All rental bookings across the platform
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-bk"
      id="f-bk-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-pending"
      className="hide-input fr f-pending"
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-approved"
      className="hide-input fr f-approved"
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-active"
      className="hide-input fr f-active"
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-completed"
      className="hide-input fr f-completed"
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-cancelled"
      className="hide-input fr f-cancelled"
    />
    <input
      type="radio"
      name="f-bk"
      id="f-bk-rejected"
      className="hide-input fr f-rejected"
    />
    <input
      type="radio"
      name="p-bk"
      id="p-bk-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-bk"
      id="p-bk-2"
      className="hide-input pr pg-2"
    />
    <input
      type="radio"
      name="p-bk"
      id="p-bk-3"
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
        <label htmlFor="f-bk-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-bk-pending" className="fl fl-pending">
          Pending
        </label>
        <label htmlFor="f-bk-approved" className="fl fl-approved">
          Approved
        </label>
        <label htmlFor="f-bk-active" className="fl fl-active">
          Active
        </label>
        <label htmlFor="f-bk-completed" className="fl fl-completed">
          Completed
        </label>
        <label htmlFor="f-bk-cancelled" className="fl fl-cancelled">
          Cancelled
        </label>
        <label htmlFor="f-bk-rejected" className="fl fl-rejected">
          Rejected
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Product</th>
            <th>Buyer</th>
            <th>Renter</th>
            <th>Dates</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="p1" data-status="active">
            <td className="fw-semibold">BK-1001</td>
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
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">10 Nov → 15 Nov</td>
            <td>₹7,200</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1001"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="approved">
            <td className="fw-semibold">BK-1002</td>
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
            <td>Isha Kapoor</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">20 Nov → 22 Nov</td>
            <td>₹2,700</td>
            <td>
              <span className="badge-soft bs-info">Approved</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1002"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="completed">
            <td className="fw-semibold">BK-1003</td>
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
            <td>Aarav Mehta</td>
            <td>Simran Kaur</td>
            <td className="text-nowrap">02 Oct → 05 Oct</td>
            <td>₹1,800</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1003"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">BK-1004</td>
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
            <td>Rohan Das</td>
            <td>Vikram Singh</td>
            <td className="text-nowrap">18 Nov → 21 Nov</td>
            <td>₹1,400</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1004"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="completed">
            <td className="fw-semibold">BK-1005</td>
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
            <td>Meera Joshi</td>
            <td>Karan Malhotra</td>
            <td className="text-nowrap">12 Oct → 14 Oct</td>
            <td>₹2,100</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1005"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">BK-1006</td>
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
            <td>Anjali Nair</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">25 Nov → 27 Nov</td>
            <td>₹1,800</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1006"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="completed">
            <td className="fw-semibold">BK-1007</td>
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
            <td>Aarav Mehta</td>
            <td>Amit Khanna</td>
            <td className="text-nowrap">14 Sep → 16 Sep</td>
            <td>₹2,400</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1007"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p1" data-status="pending">
            <td className="fw-semibold">BK-1008</td>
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
            <td>Harsh Vora</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">28 Nov → 30 Nov</td>
            <td>₹5,400</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1008"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="completed">
            <td className="fw-semibold">BK-1009</td>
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
            <td>Tanvi Rao</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">20 Oct → 23 Oct</td>
            <td>₹4,800</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1009"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="active">
            <td className="fw-semibold">BK-1010</td>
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
            <td>Isha Kapoor</td>
            <td>Sandeep Gill</td>
            <td className="text-nowrap">12 Nov → 14 Nov</td>
            <td>₹1,500</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1010"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="approved">
            <td className="fw-semibold">BK-1011</td>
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
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">05 Dec → 07 Dec</td>
            <td>₹2,700</td>
            <td>
              <span className="badge-soft bs-info">Approved</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1011"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="cancelled">
            <td className="fw-semibold">BK-1012</td>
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
            <td>Rohan Das</td>
            <td>Simran Kaur</td>
            <td className="text-nowrap">28 Sep → 01 Oct</td>
            <td>₹1,800</td>
            <td>
              <span className="badge-soft bs-secondary">Cancelled</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1012"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="completed">
            <td className="fw-semibold">BK-1013</td>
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
            <td>Meera Joshi</td>
            <td>Neha Verma</td>
            <td className="text-nowrap">22 Aug → 24 Aug</td>
            <td>₹750</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1013"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="cancelled">
            <td className="fw-semibold">BK-1014</td>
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
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">08 Nov → 10 Nov</td>
            <td>₹1,800</td>
            <td>
              <span className="badge-soft bs-secondary">Cancelled</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1014"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="active">
            <td className="fw-semibold">BK-1015</td>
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
            <td>Kavya Iyer</td>
            <td>Karan Malhotra</td>
            <td className="text-nowrap">14 Nov → 16 Nov</td>
            <td>₹2,100</td>
            <td>
              <span className="badge-soft bs-primary">Active</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1015"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p2" data-status="pending">
            <td className="fw-semibold">BK-1016</td>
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
            <td>Anjali Nair</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">10 Dec → 13 Dec</td>
            <td>₹4,800</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1016"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="pending">
            <td className="fw-semibold">BK-1017</td>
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
            <td>Aarav Mehta</td>
            <td>Vikram Singh</td>
            <td className="text-nowrap">18 Dec → 21 Dec</td>
            <td>₹1,400</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1017"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="completed">
            <td className="fw-semibold">BK-1018</td>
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
            <td>Isha Kapoor</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">02 Nov → 04 Nov</td>
            <td>₹5,400</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1018"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="rejected">
            <td className="fw-semibold">BK-1019</td>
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
            <td>Tanvi Rao</td>
            <td>Amit Khanna</td>
            <td className="text-nowrap">05 Nov → 06 Nov</td>
            <td>₹1,600</td>
            <td>
              <span className="badge-soft bs-danger">Rejected</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1019"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="completed">
            <td className="fw-semibold">BK-1020</td>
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
            <td>Harsh Vora</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">30 Oct → 01 Nov</td>
            <td>₹2,700</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1020"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="approved">
            <td className="fw-semibold">BK-1021</td>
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
            <td>Rohan Das</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">01 Dec → 04 Dec</td>
            <td>₹2,400</td>
            <td>
              <span className="badge-soft bs-info">Approved</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1021"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="approved">
            <td className="fw-semibold">BK-1022</td>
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
            <td>Meera Joshi</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">26 Nov → 29 Nov</td>
            <td>₹4,800</td>
            <td>
              <span className="badge-soft bs-info">Approved</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1022"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="completed">
            <td className="fw-semibold">BK-1023</td>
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
            <td>Kavya Iyer</td>
            <td>Simran Kaur</td>
            <td className="text-nowrap">15 Oct → 18 Oct</td>
            <td>₹1,800</td>
            <td>
              <span className="badge-soft bs-success">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1023"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>
            </td>
          </tr>
          <tr className="p3" data-status="pending">
            <td className="fw-semibold">BK-1024</td>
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
            <td>Aarav Mehta</td>
            <td>Rahul Sharma</td>
            <td className="text-nowrap">22 Dec → 24 Dec</td>
            <td>₹5,400</td>
            <td>
              <span className="badge-soft bs-warning">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-bk-BK-1024"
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
          <label className="page-link pl pl-1" htmlFor="p-bk-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-bk-2">
            2
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-3" htmlFor="p-bk-3">
            3
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>


</>
)}