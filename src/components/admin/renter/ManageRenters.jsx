import {useEffect, useState} from 'react'
import {rentersAll} from "../../../services/usersService";

export default function ManageRenters() {
const [renters,setRenters]=useState([])

const getAllRenters = async () => {
    try {
      const res = await rentersAll({});
    
      setRenters(res.data);
       
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
    getAllRenters();
  }, []);

return(
<>
   <div className="p-3 p-lg-4">
  <h1 className="h3 mb-1">Users Management</h1>
  <p className="small text-secondary mb-3">
    Sample data. Changes are not saved.
  </p>
  <div className="card mb-3">
    <div className="card-header bg-white py-3">
      <div className="d-flex flex-wrap gap-2 align-items-center">
        <h2 className="h6 mb-0 me-auto">
          Users <span className="badge text-bg-light">6</span>
        </h2>
        <input
          className="form-control form-control-sm w-auto"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <select className="form-select form-select-sm w-auto" aria-label="Role">
          <option>Role: All</option>
          <option>Customer</option>
          <option>Renter</option>
          <option>Admin</option>
        </select>
      </div>
    </div>
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">User</th>
            <th scope="col">Role</th>
            <th scope="col">Area</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {renters.map((renter)=>(
          <tr>
            <td>
              <div className="d-flex align-items-center gap-2">
                <span className="avatar">AR</span>
                <div>
                  <div className="fw-semibold">{renter.name}</div>
                  <small className="text-secondary">{renter.email}</small>
                </div>
              </div>
            </td>
            <td>
              <span className="text-capitalize">{String(renter.userType) === "2"
    ? "Renter"
    : String(renter.userType) === "3"
        ? "Buyer"
        : ""}
 </span>
            </td>
            <td>{renter.city}</td>
            <td>
              <span className="badge text-bg-success">{renter.status}</span>
            </td>
            <td>
              <div className="acts">
                <button
                  type="button"
                  className="btn btn-sm btn-light border"
                  data-bs-toggle="modal"
                  data-bs-target="#m9"
                  title="View"
                  aria-label="View"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    aria-hidden="true"
                    fill="currentColor"
                    className="bi bi-eye"
                    viewBox="0 0 16 16"
                  >
                    {" "}
                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />{" "}
                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />{" "}
                  </svg>
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-light border"
                  data-bs-toggle="modal"
                  data-bs-target="#m10"
                  title="Edit"
                  aria-label="Edit"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    aria-hidden="true"
                    fill="currentColor"
                    className="bi bi-pencil"
                    viewBox="0 0 16 16"
                  >
                    {" "}
                    <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />{" "}
                  </svg>
                </button>
              </div>
            </td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="card-footer bg-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">
      <small className="text-secondary">Showing 1 to 5 of 6</small>
      <nav aria-label="Pages">
        <ul className="pagination pagination-sm mb-0">
          <li className="page-item disabled">
            <a className="page-link" href="admin-users.html">
              Previous
            </a>
          </li>
          <li className="page-item active">
            <a
              className="page-link"
              href="admin-users.html"
              aria-current="page"
            >
              1
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="admin-users-2.html">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="admin-users-2.html">
              Next
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</div>

</>

)
}