
export default function CustomerHeader() {
  return (
  <>
  
<nav className="navbar navbar-expand-lg bg-white border-bottom">
  <div className="container">
    <a className="navbar-brand fs-3" href="/">
      Rent<span className="brand-it">it</span>
    </a>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#menu"
      aria-controls="menu"
      aria-expanded="false"
      aria-label="Menu"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="menu">
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <a className="nav-link active" href="/">
            Home
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="products">
            Explore Products
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="categories">
            Categories
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="howitworks">
            How It Works
          </a>
        </li>
      </ul>
      <a className="btn btn-sm btn-outline-primary" href="/partner/login">
      Partner with Rentit
        </a>
      <div className="d-flex flex-wrap gap-2 py-2 py-lg-0">
        <a className="btn btn-sm btn-outline-primary" href="/login">
          Login
        </a>
        <a className="btn btn-sm btn-outline-primary" href="/signup">
          Sign Up
        </a>
        
      </div>
    </div>
  </div>
</nav>

  </>
  )
};