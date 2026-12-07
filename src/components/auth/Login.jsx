import { useState } from "react"
import setItems, { login } from "../../services/authService"

export default function Login() {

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
            

               let setPayload = {
                token: res.token,
                email: res.data.email,
                _id: res.data._id,
                name: res.data.name,
                userType: res.data.userType,
            }

           setItems(setPayload)




            console.log("Res: ", res)
        }catch(err){
            console.log(err)
        }
    }


    return (
        <>
      
<div className="wrap">
  <aside className="side">
    <a className="brand" href="index.html" aria-label="Rentit home">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width={40} height={40} rx={10} fill="#fff" />
        <path
          d="M12 29V11h9a6 6 0 0 1 2 11.6L28 29h-5l-4.2-5.8H16V29zm4-9.5h5a2.5 2.5 0 0 0 0-5h-5z"
          fill="#059669"
        />
      </svg>
      Rentit
    </a>
    <div>
      <h1>
        Run the whole marketplace <span>from one place.</span>
      </h1>
      <p>
        Approve listings, manage bookings and payments, moderate reviews and
        keep the platform running smoothly.
      </p>
      <ul className="perks">
        <li>
          <i className="bi bi-box-seam" />
          Approve or reject product listings
        </li>
        <li>
          <i className="bi bi-credit-card" />
          Track payments, commissions and refunds
        </li>
        <li>
          <i className="bi bi-bar-chart-line" />
          Live reports and analytics
        </li>
      </ul>
    </div>
    <small>© 2026 Rentit. Authorised administrators only.</small>
  </aside>
  <main className="main">
    <div className="card-login">
      <span className="badge-admin">
        <i className="bi bi-shield-lock-fill" />
        ADMIN PORTAL
      </span>
      <h2>Welcome back</h2>
      <p className="text-muted mb-4">
        Sign in with your administrator account.
      </p>
      {/* Change action to your login route (e.g. /api/admin/login) when the backend is ready */}
      <form method="post"  onSubmit={handleLogin} autoComplete="on">
        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Admin email
          </label>
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-envelope" />
            </span>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rentit.com"
              required=""
              autoComplete="username"
            />
          </div>
          <div className="invalid-feedback">
            Please enter a valid email address.
          </div>
        </div>
        <div className="mb-3">
          <label
            className="form-label d-flex justify-content-between"
            htmlFor="password"
          >
            <span>Password</span>
            <a href="forgot-password.html" className="small">
              Forgot password?
            </a>
          </label>
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-lock" />
            </span>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required=""
              minLength={6}
              autoComplete="current-password"
            />
          </div>
          <div className="invalid-feedback">
            Password must be at least 6 characters.
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="remember"
              name="remember"
            />
            <label className="form-check-label" htmlFor="remember">
              Keep me signed in
            </label>
          </div>
        </div>
        <button className="btn btn-brand w-100" type="submit">
          <i className="bi bi-box-arrow-in-right me-2" />
          Sign in to Admin
        </button>
      </form>
      <div className="secure">
        <i className="bi bi-info-circle-fill" />
        <div>
          <strong>Demo mode:</strong> enter any email and a password of 6+
          characters to open the admin dashboard.
        </div>
      </div>
      <p className="text-center text-muted small mt-4 mb-0">
        Not an admin? <a href="login.html">Customer / Renter login</a>
      </p>
    </div>
  </main>
</div>


        </>
    )
}