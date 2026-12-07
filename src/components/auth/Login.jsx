import { useState } from "react"
import { login } from "../../services/authService"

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
			
            console.log("Res: ", res)
        }catch(err){
            console.log(err)
        }
    }


    return (
        <>
         <div className="admin-login-wrap">
  <div className="admin-login-card">
    <div className="text-center mb-3">
      <a className="rt-brand" href="../index.html">
        <span className="mark">
          <i className="bi bi-box-seam" />
        </span>
        <span>
          Rent<em>Things</em>
        </span>
      </a>
      <div className="small text-muted mt-1">Admin console</div>
    </div>
    <div className="alert alert-info small py-2">
      Demo: any valid email and 8+ character password opens the sample console.
    </div>
    <form
      data-validate=""
      data-redirect="dashboard.html"
      data-success="Signed in (demo)"
      noValidate=""
      onSubmit={handleLogin}
    >
      <div className="mb-3">
        <label className="form-label" htmlFor="ae">
          Admin email
        </label>
        <input id="ae" type="email" className="form-control" required=""  onChange={(e)=>{setEmail(e.target.value)}} />
        <div className="invalid-feedback">Enter a valid email.</div>
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="ap">
          Password
        </label>
        <input
          id="ap"
          type="password"
          className="form-control"
          required=""
         
          onChange={(e)=>{setPassword(e.target.value)}}
        />   
       
      </div>
      <button className="btn btn-navy w-100">Sign in</button>
    </form>
    <p className="text-center small mt-3 mb-0">
      <a href="../index.html">Back to website</a>
    </p>
  </div>
</div>


        </>
    )
}