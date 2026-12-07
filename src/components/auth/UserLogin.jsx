import { useState } from "react"
import { login } from "../../services/authService"

export default function UserLogin() {

     const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const handleLogin =  async(e)=> {

        e.preventDefault()

        try{

            let payload = {
                email: email,
                password: password
            }

            const res = await login(payload)
			
            console.log("Res: ", res)
        }catch(err){
            console.log(err)
        }
    }


    return (
        <>
        <div className="auth-wrap">
  <div className="auth-side">
    <a
      href="index.html"
      className="d-flex align-items-center gap-2 text-white mb-5"
    >
      <img src="assets/images/logo.svg" className="logo-img" alt="" />
      <span className="fs-3 fw-bold">Rentit</span>
    </a>
    <h1 className="fw-bold display-6 mb-3">Rent Smart, Live Better.</h1>
    <p className="opacity-75 fs-5">
      Sign in to manage your rentals, bookings and earnings from one place.
    </p>
    <ul className="list-unstyled mt-4 opacity-90">
      <li className="mb-2">
        <i className="bi bi-check-circle-fill me-2" />
        Thousands of products to rent
      </li>
      <li className="mb-2">
        <i className="bi bi-check-circle-fill me-2" />
        Earn from items you own
      </li>
      <li>
        <i className="bi bi-check-circle-fill me-2" />
        Safe and secure payments
      </li>
    </ul>
  </div>
  <div className="auth-form">
    <div className="auth-box">
      <a
        href="index.html"
        className="d-lg-none d-flex align-items-center gap-2 text-dark mb-4"
      >
        <img src="assets/images/logo.svg" className="logo-img" alt="" />
        <span className="fs-4 fw-bold">Rentit</span>
      </a>
      <h2 className="fw-bold">Welcome back 👋</h2>
      <p className="text-muted mb-4">Please enter your details to sign in.</p>
      <form id="loginForm" onSubmit={handleLogin} noValidate="">
        <div className="mb-3">
          <label className="form-label">Email</label>
          <div className="input-group has-validation">
            <span className="input-group-text bg-white">
              <i className="bi bi-envelope" />
            </span>
            <input
              type="email"
              id="loginEmail"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required=""
            />
            <div className="invalid-feedback">
              Please enter a valid email address.
            </div>
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group has-validation">
            <span className="input-group-text bg-white">
              <i className="bi bi-lock" />
            </span>
            <input
              type="password"
              id="loginPass"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required=""
              minLength={6}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              data-toggle-password=""
            >
              <i className="bi bi-eye" />
            </button>
            <div className="invalid-feedback">
              Password must be at least 6 characters.
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="remember" />
            <label className="form-check-label" htmlFor="remember">
              Remember me
            </label>
          </div>
          <a href="forgot-password.html">Forgot Password?</a>
        </div>
        <button className="btn btn-primary w-100 py-2 mb-3" type="submit">
          Login
        </button>
        <p className="text-center text-muted mb-0">
          Don't have an account?{" "}
          <a href="register.html" className="fw-semibold">
            Register Now
          </a>
        </p>
      </form>
      <div className="demo-box mt-4">
        <div className="fw-semibold mb-2">
          <i className="bi bi-lightning-charge-fill text-warning" /> Demo logins
          (password: <code>123456</code>)
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-demo="admin@rentit.com"
          >
            Admin
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-demo="renter@rentit.com"
          >
            Renter
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-demo="buyer@rentit.com"
          >
            Buyer
          </button>
        </div>
      </div>
    </div>
  </div>
</div>


        </>
    )
}