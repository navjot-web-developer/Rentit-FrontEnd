export default function ManageProfile() {

return(
<>

<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">My Profile</h1>
      <div className="text-muted small">
        Manage your personal information and security
      </div>
    </div>
    <div className="d-flex flex-wrap gap-2" />
  </div>
  <div className="row g-4">
    <div className="col-lg-4">
      <div className="panel-card text-center card-body-pad">
        <img
          className="avatar-lg mb-3"
          src="https://randomuser.me/api/portraits/women/68.jpg"
          alt=""
        />
        <h5 className="fw-bold mb-0">Admin User</h5>
        <div className="text-muted mb-3">admin@rentit.com</div>
        <span className="badge-soft bs-primary mb-3">Admin</span>
        <form
          method="post"
          action="profile.html#toast-updated"
          encType="multipart/form-data"
        >
          <input
            type="file"
            className="form-control mb-2"
            name="image"
            accept="image/*"
            required=""
          />
          <button className="btn btn-outline-primary w-100">
            <i className="bi bi-camera me-1" />
            Upload profile image
          </button>
        </form>
      </div>
    </div>
    <div className="col-lg-8">
      <div className="panel-card mb-4">
        <div className="card-head">
          <h5>Personal Information</h5>
        </div>
        <form
          className="card-body-pad"
          method="post"
          action="profile.html#toast-saved"
        >
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                defaultValue="Admin User"
                required=""
                minLength={3}
              />
              <div className="invalid-feedback">
                Please enter a valid full name.
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                defaultValue="admin@rentit.com"
                required=""
              />
              <div className="invalid-feedback">
                Please enter a valid email.
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                defaultValue="99999 99999"
                required=""
              />
              <div className="invalid-feedback">
                Please enter a valid phone number.
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Date of Birth</label>
              <input
                type="date"
                className="form-control"
                name="dob"
                defaultValue=""
              />
              <div className="invalid-feedback">
                Please enter a valid date of birth.
              </div>
            </div>
          </div>
          <button className="btn btn-primary mt-3">Save Changes</button>
        </form>
      </div>
      <div className="panel-card">
        <div className="card-head">
          <h5>Change Password</h5>
        </div>
        <form
          className="card-body-pad"
          method="post"
          action="profile.html#toast-password"
        >
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-control"
                name="current"
                required=""
              />
              <div className="invalid-feedback">Enter current password.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                name="newpass"
                required=""
                minLength={8}
              />
              <div className="invalid-feedback">Minimum 8 characters.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                name="confirm"
                required=""
                minLength={8}
              />
              <div className="invalid-feedback">
                Please repeat the new password.
              </div>
            </div>
          </div>
          <button className="btn btn-primary mt-3">Change Password</button>
        </form>
      </div>
    </div>
  </div>
</main>

</>

)}