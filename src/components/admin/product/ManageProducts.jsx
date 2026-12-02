import { useState, useEffect } from "react";
import { productsAll } from "../../../services/productService";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {  
      const res = await productsAll({});
       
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
    <div className="d-flex flex-wrap gap-2" />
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
            <th>Price/day</th>
            <th>Availability</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          	{products.map((product) => (
          <tr className="p1" data-status="approved">
            <td>1</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <img
                  className="tbl-img"
                  src="https://loremflickr.com/640/480/dslr,camera?lock=11"
                  alt=""
                  loading="lazy"
                />
                <strong>{product.title}</strong>
              </div>
            </td>
            <td>Electronics</td>
            <td>Rahul Sharma</td>
            <td>₹1,200</td>
            <td>
              <span className="badge-soft bs-success">Available</span>
            </td>
            <td>
              <span className="badge-soft bs-info">Approved</span>
            </td>
            <td className="text-nowrap">
              <a
                className="btn btn-sm btn-outline-secondary action-btn"
                href="#view-pr-1"
                title="View"
              >
                <i className="bi bi-eye" />
              </a>{" "}
              <a
                className="btn btn-sm btn-outline-danger action-btn"
                href="#confirm-delete"
                title="Delete"
              >
                <i className="bi bi-trash" />
              </a>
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