import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { productsAll,productUpdateStatus } from "../../../services/productService";
 

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [status, setstatus] = useState(null);

  const getAllProducts = async () => {
    try {  
      let data={}
      if(status!=null){
        data={
        status:status
      }
      }
      const res = await productsAll(data);
       
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  	const statusUpdate= async(_id,status)=>{

		 try {
			  const res = await productUpdateStatus({_id:_id,status:status});
			   
         if (res.success === true) {
            toast.success(res.message);
            getAllProducts();
          } else {
            toast.error(res.message);
          }

			} catch (error) {
			  console.log(error);
			}
	}
   
	useEffect(() => {
    getAllProducts();
  }, [status]);
  
  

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
        <label onClick={(()=>{
          setstatus(null)
          
        })} htmlFor="f-pr-all" className="fl fl-all">
          All
        </label>
        <label onClick={(()=>{
          setstatus("approved")
          
        })} htmlFor="f-pr-approved" className="fl fl-approved">
          Approved
        </label>
        <label onClick={(()=>{
          setstatus("pending")
          
        })} htmlFor="f-pr-pending" className="fl fl-pending">
          Pending
        </label>
        <label onClick={(()=>{
          setstatus("rejected")
          
        })} htmlFor="f-pr-rejected" className="fl fl-rejected">
          Rejected
        </label>
      </div>
    </div>
    <div className="table-responsive ">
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
        <span className={`badge-soft ${
          product.status === "approved"
              ? "bs-success text-success"
              : product.status === "rejected"
              ? "bs-danger text-danger"
              : "bs-warning text-warning"
      }`}>
          {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
      </span>
      </td>

      <td className="text-nowrap">
          {product.status === "pending" ? (
            <>
              <button className="btn btn-sm btn-outline-success" onClick={()=>statusUpdate(product._id,"approved")} data-action="approve">
                Approve
              </button>
              <button className="btn btn-sm btn-outline-danger" onClick={()=>statusUpdate(product._id,"rejected")} data-action="reject">
                Reject
              </button>
            </>
          ) : product.status === "approved" ? (
            <button className="btn btn-sm btn-outline-danger"  onClick={()=>statusUpdate(product._id,"rejected")} data-action="reject">
              Reject
            </button>
          ) : null}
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