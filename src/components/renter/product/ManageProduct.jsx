import { useState, useEffect } from "react";
import { renter_productsAll } from "../../../services/productService";

import { Link } from "react-router-dom";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {  
      const res = await renter_productsAll({});
       
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };
   
	useEffect(() => {
    getAllProducts();
  }, []);
  
  

	return(
        <>

<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Products</h1>
      <div className="text-muted small">
        Review, approve and manage all listings
      </div>
    </div>
  <div className="d-flex flex-wrap gap-2">
    <Link to="/renter/product/add" className="btn btn-primary">
        <i className="bi bi-plus-lg me-1"></i>
        Add New Product
    </Link>
</div>
  </div>
  <div className="panel-card tblwrap">
    <input
      type="radio"
      name="f-pr"
      id="f-pr-all"
      className="hide-input fr f-all"
      defaultChecked=""
    />
    <input
      type="radio"
      name="f-pr"
      id="f-pr-approved"
      className="hide-input fr f-approved"
    />
    <input
      type="radio"
      name="f-pr"
      id="f-pr-pending"
      className="hide-input fr f-pending"
    />
    <input
      type="radio"
      name="f-pr"
      id="f-pr-rejected"
      className="hide-input fr f-rejected"
    />
    <input
      type="radio"
      name="p-pr"
      id="p-pr-1"
      className="hide-input pr pg-1"
      defaultChecked=""
    />
    <input
      type="radio"
      name="p-pr"
      id="p-pr-2"
      className="hide-input pr pg-2"
    />
    <div className="tbl-toolbar">
      <form className="search-box" role="search" method="get">
        <i className="bi bi-search" />
        <input
          type="search"
          name="q"
          className="form-control"
          placeholder="Search..."
          aria-label="Search"
        />
      </form>
      <div className="d-flex flex-wrap gap-2 fl-group">
        <label htmlFor="f-pr-all" className="fl fl-all">
          All
        </label>
        <label htmlFor="f-pr-approved" className="fl fl-approved">
          Approved
        </label>
        <label htmlFor="f-pr-pending" className="fl fl-pending">
          Pending
        </label>
        <label htmlFor="f-pr-rejected" className="fl fl-rejected">
          Rejected
        </label>
      </div>
    </div>
    <div className="table-responsive tbl">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>#</th>
            <th>Product</th>
            <th>Category</th>
            <th>Renter</th>
           
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        
<tbody>
  {products.map((product, index) => (
    <tr key={product._id}>
      <td>{product.prodID}</td>

      <td>
        <div className="d-flex align-items-center gap-2">
          <img
            src={product.image || "/default-image.png"}
            alt=""
            style={{
              height: "40px",
              width: "40px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
          />
          <strong>{product.title}</strong>
        </div>
      </td>

      <td>{product.category_id?.name || "N/A"}</td>

      <td>Renter Name</td>

      

      <td>
        <span className="badge-soft bs-info">
          {product.status}
        </span>
      </td>

      <td className="text-nowrap">
        <button className="btn btn-sm btn-navy" data-action="approve">Approve</button>
		<button className="btn btn-sm btn-outline-danger" data-action="reject">Reject</button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
    <div className="tbl-footer">
      <span>12 records</span>
      <ul className="pagination pagination-sm mb-0 pager">
        <li className="page-item">
          <label className="page-link pl pl-1" htmlFor="p-pr-1">
            1
          </label>
        </li>
        <li className="page-item">
          <label className="page-link pl pl-2" htmlFor="p-pr-2">
            2
          </label>
        </li>
      </ul>
    </div>
  </div>
</main>



</>



)

}