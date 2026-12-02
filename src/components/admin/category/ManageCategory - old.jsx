import { useState, useEffect } from "react";
import { categoryAll } from "../../../services/categoryService";

export default function ManageCategory() {
  const [categories, setCategories] = useState([]);

  const getAllCategories = async () => {
    try {
      const res = await categoryAll({});
      console.log(res);

      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);



    return(
        <>
        
<main className="panel-content">
  <div className="rt-card">
    <div className="rt-card-header">
      <h5>Product categories sdsd</h5>
      <button
        className="btn btn-accent btn-sm"
        data-bs-toggle="modal"
        data-bs-target="#catModal"
      >
        <i className="bi bi-plus-lg" /> Add category
      </button>
    </div>
    <div className="table-responsive">
      <table className="table rt-table" id="catTbl">
        <thead>
          <tr>
            <th>Name</th>
            <th>Slug</th>
            <th>Products</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
        

     {categories.map((category) => (
  <tr key={category._id}>
    <td>{category.name}</td>

    <td>
      <img
        src={category.image || "/default-image.png"}
        alt={category.name}
        style={{
          height: "30px",
          width: "30px",
          objectFit: "cover",
          borderRadius: "5px",
        }}
      />
    </td>

    <td>{category.products?.length || 0}</td>

    <td>
      {category.status ? (
        <span className="rt-badge js-status success">
          Active
        </span>
      ) : (
        <span className="rt-badge js-status danger">
          Inactive
        </span>
      )}
    </td>

    <td>
      <button
        className="btn btn-sm btn-outline-navy"
        data-bs-toggle="modal"
        data-bs-target="#catModal"
      >
        Edit
      </button>

      <button className="btn btn-sm btn-outline-danger">
        Delete
      </button>
    </td>
  </tr>
))}
    
        </tbody>
      </table>
    </div>
  </div>
</main>


<div className="modal fade" id="catModal" tabIndex={-1}>
  <div className="modal-dialog">
    <div className="modal-content">
      <form data-validate="" data-success="Category saved (demo)" noValidate="">
        <div className="modal-header">
          <h5 className="modal-title">Category</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" />
        </div>
        <div className="modal-body">
          <label className="form-label" htmlFor="cn">
            Category name
          </label>
          <input id="cn" className="form-control" required="" minLength={3} />
          <div className="invalid-feedback">Enter a name.</div>
          <label className="form-label mt-3" htmlFor="ci">
            Icon (Bootstrap Icons class)
          </label>
          <input id="ci" className="form-control" placeholder="bi-tv" />
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline-navy"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
          <button className="btn btn-accent">Save</button>
        </div>
      </form>
    </div>
  </div>
</div>



        </>
    )
}