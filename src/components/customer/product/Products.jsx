export default function Home() {
  return (
  <>
  <main>
  <section className="container py-5">
    <h1 className="mb-4">Explore products</h1>
    <div className="d-flex flex-wrap gap-2 mb-4">
      <a className="btn btn-sm btn-outline-primary" href="#electronics">
        Electronics
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#cameras">
        Cameras
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#tools">
        Tools
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#furniture">
        Furniture
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#sports-equipment">
        Sports Equipment
      </a>
      <a
        className="btn btn-sm btn-outline-primary"
        href="#vehicles-and-accessories"
      >
        Vehicles and Accessories
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#fashion">
        Fashion
      </a>
      <a className="btn btn-sm btn-outline-primary" href="#home-appliances">
        Home Appliances
      </a>
    </div>
    <h2 className="h4 mt-4" id="electronics">
      Electronics
    </h2>
    <div className="row g-3">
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
            src="images/speaker-p9.svg"
            className="card-img-top"
            alt="Illustration of Portable party speaker with mic"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Portable party speaker with mic</h3>
            <div className="small text-secondary">Whitefield · ★ 4.6 (29)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹500</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p9.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
    <h2 className="h4 mt-4" id="cameras">
      Cameras
    </h2>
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
    </div>
    <h2 className="h4 mt-4" id="tools">
      Tools
    </h2>
    <div className="row g-3">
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
            src="images/ladder-p10.svg"
            className="card-img-top"
            alt="Illustration of Aluminium ladder, 12 ft"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Aluminium ladder, 12 ft</h3>
            <div className="small text-secondary">Domlur · ★ 4.8 (17)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹180</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p10.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
    <h2 className="h4 mt-4" id="furniture">
      Furniture
    </h2>
    <div className="row g-3">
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
    </div>
    <h2 className="h4 mt-4" id="sports-equipment">
      Sports Equipment
    </h2>
    <div className="row g-3">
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
    </div>
    <h2 className="h4 mt-4" id="vehicles-and-accessories">
      Vehicles and Accessories
    </h2>
    <div className="row g-3">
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
            src="images/rack-p11.svg"
            className="card-img-top"
            alt="Illustration of Car roof carrier box, 400 L"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Car roof carrier box, 400 L</h3>
            <div className="small text-secondary">Jayanagar · ★ 4.4 (9)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹380</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p11.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
    <h2 className="h4 mt-4" id="fashion">
      Fashion
    </h2>
    <div className="row g-3">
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
    <h2 className="h4 mt-4" id="home-appliances">
      Home Appliances
    </h2>
    <div className="row g-3">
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
            src="images/cooler-p12.svg"
            className="card-img-top"
            alt="Illustration of Tower air cooler"
          />
          <div className="card-body d-flex flex-column gap-2">
            <h3 className="h6 mb-0">Tower air cooler</h3>
            <div className="small text-secondary">Whitefield · ★ 4.3 (11)</div>
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <span className="price">₹250</span> / day
              </span>
              <span className="badge text-bg-success">Available</span>
            </div>
            <a
              className="btn btn-sm btn-outline-primary mt-auto"
              href="product-p12.html"
            >
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>


  </>
  )};