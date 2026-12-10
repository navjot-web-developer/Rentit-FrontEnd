import { useState, useEffect } from "react";
import { renter_productsAll, deleteProduct} from "../../../services/productService";
import Swal from 'sweetalert2'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [status, setstatus] = useState(null);
    const navigate = useNavigate();
  const getAllProducts = async () => {
    try {  

        let data={}
      if(status!=null){
        data={
        status:status
      }
      }
      const res = await renter_productsAll(data);
      setProducts(res.data);

    } catch (error) {
      console.log(error);
    }
  };
   
  const permanentDelete = async (_id)=>{
		 try {
			 const result = await Swal.fire({
				  title: "Are you sure?",
				  text: "You won't be able to revert this!",
				  icon: "warning",
				  showCancelButton: true,
				  confirmButtonColor: "#3085d6",
				  cancelButtonColor: "#d33",
				  confirmButtonText: "Yes, delete it!"
				})
				
				  if (result.isConfirmed){
					  
					  Swal.fire({
						title: "Deleted!",
						text: "Product has been deleted.",
						icon: "success"
					  });
					   const res = await deleteProduct({_id:_id});
						
				  }
			
			 
			 
		  getAllProducts();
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
  <div className="d-flex flex-wrap gap-2">
    <Link to="/renter/product/add" className="btn btn-primary">
        <i className="bi bi-plus-lg me-1"></i>
        Add New Product
    </Link>
</div>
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
   <button className="btn btn-sm btn-outline-primary " onClick={() => navigate(`/renter/product/edit/${product._id}`)} title="Edit">
	  <i className="bi bi-pencil"></i>
	  </button>
    <button className="btn btn-sm btn-outline-primary " title="view">
	  <i className="bi bi-eye"></i>
	  </button>
	   <button className="btn btn-sm btn-outline-danger action-btn"  onClick={()=>permanentDelete(product._id)} title="Delete"><i className="bi bi-trash"></i></button>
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