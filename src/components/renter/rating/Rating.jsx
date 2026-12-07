export default function Rating(){

return (
<>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Reviews &amp; Ratings</h1>
      <div className="text-muted small">
        What customers say about your products
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="row g-3 mb-4">
    <div className="col-lg-4">
      <div className="panel-card card-body-pad text-center h-100">
        <div className="display-3 fw-bold">4.9</div>
        <div className="fs-4">
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-half" />
          </span>
        </div>
        <div className="text-muted">7 reviews</div>
        <div className="mt-3 text-start">
          <div className="d-flex align-items-center gap-2 mb-1 rating-bar">
            <span className="small" style={{ width: 28 }}>
              5★
            </span>
            <div className="progress flex-grow-1">
              <div className="progress-bar" style={{ width: "86%" }} />
            </div>
            <span className="small text-muted" style={{ width: 24 }}>
              6
            </span>
          </div>
          <div className="d-flex align-items-center gap-2 mb-1 rating-bar">
            <span className="small" style={{ width: 28 }}>
              4★
            </span>
            <div className="progress flex-grow-1">
              <div className="progress-bar" style={{ width: "14%" }} />
            </div>
            <span className="small text-muted" style={{ width: 24 }}>
              1
            </span>
          </div>
          <div className="d-flex align-items-center gap-2 mb-1 rating-bar">
            <span className="small" style={{ width: 28 }}>
              3★
            </span>
            <div className="progress flex-grow-1">
              <div className="progress-bar" style={{ width: "0%" }} />
            </div>
            <span className="small text-muted" style={{ width: 24 }}>
              0
            </span>
          </div>
          <div className="d-flex align-items-center gap-2 mb-1 rating-bar">
            <span className="small" style={{ width: 28 }}>
              2★
            </span>
            <div className="progress flex-grow-1">
              <div className="progress-bar" style={{ width: "0%" }} />
            </div>
            <span className="small text-muted" style={{ width: 24 }}>
              0
            </span>
          </div>
          <div className="d-flex align-items-center gap-2 mb-1 rating-bar">
            <span className="small" style={{ width: 28 }}>
              1★
            </span>
            <div className="progress flex-grow-1">
              <div className="progress-bar" style={{ width: "0%" }} />
            </div>
            <span className="small text-muted" style={{ width: 24 }}>
              0
            </span>
          </div>
        </div>
      </div>
    </div>
    <div className="col-lg-8">
      <div className="panel-card h-100">
        <div className="card-head">
          <h5>Product Ratings</h5>
        </div>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Product</th>
                <th>Rating</th>
                <th>Reviews</th>
              </tr>
            </thead>
            <tbody>
              <tr>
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
                  <span className="stars">
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-half" />
                  </span>{" "}
                  <strong>4.8</strong>
                </td>
                <td>24</td>
              </tr>
              <tr>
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
                  <span className="stars">
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-half" />
                  </span>{" "}
                  <strong>4.9</strong>
                </td>
                <td>31</td>
              </tr>
              <tr>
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
                  <span className="stars">
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-half" />
                  </span>{" "}
                  <strong>4.7</strong>
                </td>
                <td>16</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <div className="panel-card">
    <div className="card-head">
      <h5>Customer Reviews</h5>
    </div>
    <div className="card-body-pad">
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/women/26.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Tanvi Rao{" "}
            <small className="text-muted fw-normal">
              on Canon EOS 90D DSLR Camera · 25 Oct 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            Camera was in mint condition and Rahul was very helpful. Shot an
            entire wedding with it!
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/men/52.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Harsh Vora{" "}
            <small className="text-muted fw-normal">
              on JBL PartyBox Speaker · 02 Nov 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            The speaker made our house party unforgettable. Loud, clean and easy
            to carry.
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Isha Kapoor{" "}
            <small className="text-muted fw-normal">
              on DJI Mini Drone with 4K Camera · 06 Nov 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            Beautiful drone footage on my first flight. Very beginner friendly.
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Rohan Das{" "}
            <small className="text-muted fw-normal">
              on Canon EOS 90D DSLR Camera · 12 Sep 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star" />
          </span>
          <p className="text-muted mb-0 mt-1">
            Great camera, the battery drained quickly but he gave a spare.
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/women/26.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Anjali Nair{" "}
            <small className="text-muted fw-normal">
              on Fender Stratocaster Electric Guitar · 01 Oct 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            The Strat sounds amazing, perfect for our college gig!
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/men/45.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Aarav Mehta{" "}
            <small className="text-muted fw-normal">
              on JBL PartyBox Speaker · 26 Sep 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            Rock solid sound for our rooftop party. Highly recommended.
          </p>
        </div>
      </div>
      <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
        <img
          className="avatar-sm"
          src="https://randomuser.me/api/portraits/men/45.jpg"
          alt=""
        />
        <div>
          <div className="fw-bold">
            Aarav Mehta{" "}
            <small className="text-muted fw-normal">
              on DJI Mini Drone with 4K Camera · 08 Nov 2026
            </small>
          </div>
          <span className="stars">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
          </span>
          <p className="text-muted mb-0 mt-1">
            Stable flight, crisp 4K footage and super light to carry.
          </p>
        </div>
      </div>
    </div>
  </div>
</main>





</>
)
}