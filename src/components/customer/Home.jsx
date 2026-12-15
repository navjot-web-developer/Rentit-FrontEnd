export default function Home() {
  return (
  <>
    <main>
  <section className="hero py-5">
    <div className="container">
      <div className="row g-4 align-items-center">
        <div className="col-lg-7">
          <h1>Rent What You Need. Earn From What You Own.</h1>
          <p className="lead">
            Why buy when you can rent it from your neighbour? Borrow cameras,
            tools and more from people nearby, or earn from the things you
            rarely use.
          </p>
          <form className="card card-body mb-3" action="explore.html">
            <div className="row g-2 align-items-end">
              <div className="col-md-5">
                <label className="form-label small fw-semibold" htmlFor="q">
                  What do you need?
                </label>
                <input
                  className="form-control"
                  id="q"
                  type="search"
                  placeholder="Camera, drill, tent"
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small fw-semibold" htmlFor="loc">
                  Where
                </label>
                <select className="form-select" id="loc">
                  <option>All of Bengaluru</option>
                  <option>Indiranagar</option>
                  <option>Koramangala</option>
                  <option>HSR Layout</option>
                  <option>Jayanagar</option>
                  <option>Whitefield</option>
                  <option>Domlur</option>
                </select>
              </div>
              <div className="col-md-3 d-grid">
                <button className="btn btn-coral">Explore Items</button>
              </div>
            </div>
          </form>
          <a className="btn btn-outline-light" href="list-item.html">
            List Your Item
          </a>
        </div>
        <div className="col-lg-5">
          <div className="row g-3">
            <div className="col-6">
              <a
                className="card text-decoration-none h-100"
                href="product-p1.html"
              >
                <img
                  src="images/camera-p1.svg"
                  className="card-img-top"
                  alt="Illustration of Mirrorless camera with 24-70mm lens"
                />
                <div className="card-body p-2 small fw-semibold">
                  Mirrorless camera with 24-70mm lens · ₹900/day
                </div>
              </a>
            </div>
            <div className="col-6">
              <a
                className="card text-decoration-none h-100"
                href="product-p3.html"
              >
                <img
                  src="images/tent-p3.svg"
                  className="card-img-top"
                  alt="Illustration of 4-person dome tent"
                />
                <div className="card-body p-2 small fw-semibold">
                  4-person dome tent · ₹450/day
                </div>
              </a>
            </div>
            <div className="col-6">
              <a
                className="card text-decoration-none h-100"
                href="product-p4.html"
              >
                <img
                  src="images/bike-p4.svg"
                  className="card-img-top"
                  alt="Illustration of 21-speed hybrid bicycle"
                />
                <div className="card-body p-2 small fw-semibold">
                  21-speed hybrid bicycle · ₹300/day
                </div>
              </a>
            </div>
            <div className="col-6">
              <a
                className="card text-decoration-none h-100"
                href="product-p2.html"
              >
                <img
                  src="images/drill-p2.svg"
                  className="card-img-top"
                  alt="Illustration of 18V cordless drill and bit set"
                />
                <div className="card-body p-2 small fw-semibold">
                  18V cordless drill and bit set · ₹220/day
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="container py-5">
    <h2 className="h3 mb-3">Popular categories</h2>
    <div className="row g-3">
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#electronics"
        >
          <img className="cat-icon" src="images/cat-electronics.svg" alt="" />
          Electronics
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#cameras"
        >
          <img className="cat-icon" src="images/cat-cameras.svg" alt="" />
          Cameras
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#tools"
        >
          <img className="cat-icon" src="images/cat-tools.svg" alt="" />
          Tools
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#furniture"
        >
          <img className="cat-icon" src="images/cat-furniture.svg" alt="" />
          Furniture
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#sports-equipment"
        >
          <img
            className="cat-icon"
            src="images/cat-sports-equipment.svg"
            alt=""
          />
          Sports Equipment
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#vehicles-and-accessories"
        >
          <img
            className="cat-icon"
            src="images/cat-vehicles-and-accessories.svg"
            alt=""
          />
          Vehicles and Accessories
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#fashion"
        >
          <img className="cat-icon" src="images/cat-fashion.svg" alt="" />
          Fashion
        </a>
      </div>
      <div className="col-6 col-md-3">
        <a
          className="card card-body h-100 flex-row align-items-center gap-3 text-decoration-none fw-semibold"
          href="explore.html#home-appliances"
        >
          <img
            className="cat-icon"
            src="images/cat-home-appliances.svg"
            alt=""
          />
          Home Appliances
        </a>
      </div>
    </div>
  </section>
  <section className="container pb-5">
    <div className="d-flex justify-content-between">
      <h2 className="h3 mb-3">Featured near you</h2>
      <a href="explore.html">See all items</a>
    </div>
    <div className="row g-3">
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/camera-p1.svg"
            className="card-img-top"
            alt="Illustration of Mirrorless camera with 24-70mm lens"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Mirrorless camera with 24-70mm lens</h3>
            <div className="small text-secondary">Indiranagar · ★ 4.9 (32)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹900</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p1.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/drill-p2.svg"
            className="card-img-top"
            alt="Illustration of 18V cordless drill and bit set"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">18V cordless drill and bit set</h3>
            <div className="small text-secondary">Indiranagar · ★ 4.8 (41)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹220</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p2.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/tent-p3.svg"
            className="card-img-top"
            alt="Illustration of 4-person dome tent"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">4-person dome tent</h3>
            <div className="small text-secondary">Koramangala · ★ 4.7 (27)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹450</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p3.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/bike-p4.svg"
            className="card-img-top"
            alt="Illustration of 21-speed hybrid bicycle"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">21-speed hybrid bicycle</h3>
            <div className="small text-secondary">Koramangala · ★ 4.6 (19)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹300</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p4.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/projector-p5.svg"
            className="card-img-top"
            alt="Illustration of Full HD home projector"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Full HD home projector</h3>
            <div className="small text-secondary">HSR Layout · ★ 4.8 (23)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹700</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p5.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/vacuum-p6.svg"
            className="card-img-top"
            alt="Illustration of Wet and dry vacuum cleaner"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Wet and dry vacuum cleaner</h3>
            <div className="small text-secondary">HSR Layout · ★ 4.5 (15)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹350</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p6.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/table-p7.svg"
            className="card-img-top"
            alt="Illustration of Folding table and 6 chairs"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Folding table and 6 chairs</h3>
            <div className="small text-secondary">Indiranagar · ★ 4.7 (12)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹400</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p7.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-lg-3">
        <div className="card h-100">
          <img
            src="images/sherwani-p8.svg"
            className="card-img-top"
            alt="Illustration of Ivory sherwani, size 40"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Ivory sherwani, size 40</h3>
            <div className="small text-secondary">Jayanagar · ★ 4.9 (8)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹1,200</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p8.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="container pb-5">
    <h2 className="h3 mb-3">How Rentit works</h2>
    <div className="row g-3">
      <div className="col-sm-6 col-lg-3 border-top border-2 pt-3">
        <div className="h2 coral-text">1</div>
        <h3 className="h5">Find what you need</h3>
        <p className="text-secondary">Search by item and neighbourhood.</p>
      </div>
      <div className="col-sm-6 col-lg-3 border-top border-2 pt-3">
        <div className="h2 coral-text">2</div>
        <h3 className="h5">Request a rental</h3>
        <p className="text-secondary">
          Pick your dates. The owner accepts or declines.
        </p>
      </div>
      <div className="col-sm-6 col-lg-3 border-top border-2 pt-3">
        <div className="h2 coral-text">3</div>
        <h3 className="h5">Collect and enjoy</h3>
        <p className="text-secondary">Pay, then pick it up nearby.</p>
      </div>
      <div className="col-sm-6 col-lg-3 border-top border-2 pt-3">
        <div className="h2 coral-text">4</div>
        <h3 className="h5">Return the product</h3>
        <p className="text-secondary">Hand it back and leave a review.</p>
      </div>
    </div>
  </section>
  <section className="container pb-5">
    <div className="row g-4">
      <div className="col-lg-6">
        <h2 className="h3">Why choose Rentit</h2>
        <ul className="list-group list-group-flush">
          <li className="list-group-item bg-transparent px-0">
            <strong className="d-block">Save money</strong>Pay only for the days
            you need.
          </li>
          <li className="list-group-item bg-transparent px-0">
            <strong className="d-block">Earn extra income</strong>Idle items can
            pay for themselves.
          </li>
          <li className="list-group-item bg-transparent px-0">
            <strong className="d-block">Rent locally</strong>Collect from a
            neighbour.
          </li>
          <li className="list-group-item bg-transparent px-0">
            <strong className="d-block">Buy less</strong>One shared drill can
            serve a whole street.
          </li>
        </ul>
      </div>
      <div className="col-lg-6">
        <h2 className="h3">What renting is like</h2>
        <p className="small text-secondary">
          Sample reviews written for this demo.
        </p>
        <blockquote className="card card-body mb-2">
          <div className="coral-text">★★★★★</div>
          <p className="mb-1">
            Tent was clean and all the pegs were there. Farhan showed me how to
            pitch it.
          </p>
          <small className="text-secondary">Neha Iyer (sample)</small>
        </blockquote>
        <blockquote className="card card-body mb-2">
          <div className="coral-text">★★★★★</div>
          <p className="mb-1">
            Batteries were charged and the lens was spotless. Easy pickup.
          </p>
          <small className="text-secondary">Rohit Das (sample)</small>
        </blockquote>
        <blockquote className="card card-body mb-2">
          <div className="coral-text">★★★★</div>
          <p className="mb-1">
            Good picture at night. The screen stand was a little loose.
          </p>
          <small className="text-secondary">Neha Iyer (sample)</small>
        </blockquote>
      </div>
    </div>
  </section>
  <section className="peach py-5">
    <div className="container d-flex flex-wrap justify-content-between align-items-center gap-3">
      <div>
        <h2 className="h3">Got something sitting in a cupboard?</h2>
        <p className="mb-0">
          List it, set your price and approve every request.
        </p>
      </div>
      <a className="btn btn-primary btn-lg" href="list-item.html">
        List Your Item
      </a>
    </div>
  </section>
</main>



  </>
  )}