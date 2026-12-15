import { useState, useEffect, useMemo } from "react";
import { renter_productsAll, deleteProduct} from "../../../services/productService";
import Swal from 'sweetalert2'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [status, setstatus] = useState(null);
   const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);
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


    const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const category = product.category_id?.name || "";
      const subcategory =
        product.subcategory_id?.name ||
        product.subCategory_id?.name ||
        product.sub_category_id?.name ||
        "";

      const searchText = [
        product.prodID,
        product.title,
        category,
        subcategory,
        product.status
      ].join(" ").toLowerCase();

      return searchText.includes(search.toLowerCase());
    });
  }, [products, search]);
  const getRenterName = (product) => {
    return (
      product.userId?.name ||
      product.renter_id?.name ||
      product.renter?.name ||
      "N/A"
    );
  };

  const getSubcategoryName = (product) => {
    return (
      product.subcategory_id?.name ||
      product.subCategory_id?.name ||
      product.sub_category_id?.name ||
      "N/A"
    );
  };





	useEffect(() => {
    getAllProducts();
  }, [status]);
  
  

	return(
        <>

<div className="category-content p-3 p-lg-4">

      {/* Page Heading */}
      <h1 className="h3 mb-1">Manage Products</h1>

      <p className="small text-secondary mb-3">
        Review, approve and manage all product listings.
      </p>

      {/* Product Card */}
      <div className="card category-main-card mb-3">

        {/* Toolbar */}
        <div className="card-header bg-white py-3">

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h5 className="mb-0">
              Products{" "}
              <span className="badge bg-light text-dark">
                {filteredProducts.length}
              </span>
            </h5>
          </div>

          <div className="row g-2 align-items-center">

            {/* Search */}
            <div className="col-lg-5">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="search"
                  className="form-control"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Status Filters */}
            <div className="col-lg-7">
              <div className="d-flex flex-wrap gap-2 justify-content-lg-end">

                <button
                  type="button"
                  className={`btn btn-sm ${
                    status === null
                      ? "btn-dark"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => setStatus(null)}
                >
                  All
                </button>

                <button
                  type="button"
                  className={`btn btn-sm ${
                    status === "approved"
                      ? "btn-success"
                      : "btn-outline-success"
                  }`}
                  onClick={() => setStatus("approved")}
                >
                  Approved
                </button>

                <button
                  type="button"
                  className={`btn btn-sm ${
                    status === "pending"
                      ? "btn-warning"
                      : "btn-outline-warning"
                  }`}
                  onClick={() => setStatus("pending")}
                >
                  Pending
                </button>

                <button
                  type="button"
                  className={`btn btn-sm ${
                    status === "rejected"
                      ? "btn-danger"
                      : "btn-outline-danger"
                  }`}
                  onClick={() => setStatus("rejected")}
                >
                  Rejected
                </button>

              </div>
            </div>
          </div>
        </div>

        {/* Product Table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">

            <thead>
              <tr>
                <th>PRODID</th>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>SUB-CATEGORY</th>
                <th>RENTER</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product._id}>

                    <td className="text-nowrap">
                      {product.prodID || "N/A"}
                    </td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={product.image || "/default-image.png"}
                          alt={product.title || "Product"}
                          style={{
                            width: "48px",
                            height: "48px",
                            objectFit: "cover",
                            borderRadius: "8px"
                          }}
                        />

                        <strong>{product.title || "N/A"}</strong>
                      </div>
                    </td>

                    <td>
                      {product.category_id?.name || "N/A"}
                    </td>

                    <td>
                      {getSubcategoryName(product)}
                    </td>

                    <td>
                      {getRenterName(product)}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          product.status === "approved"
                            ? "bg-success-subtle text-success"
                            : product.status === "rejected"
                            ? "bg-danger-subtle text-danger"
                            : "bg-warning-subtle text-warning-emphasis"
                        }`}
                      >
                        {product.status
                          ? product.status.charAt(0).toUpperCase() +
                            product.status.slice(1)
                          : "Pending"}
                      </span>
                    </td>

                    <td className="text-nowrap">
                      {product.status === "pending" && (
                        <>
                          <button
                            className="btn btn-sm btn-outline-success me-1"
                            disabled={updatingId === product._id}
                            onClick={() =>
                              statusUpdate(product._id, "approved")
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            disabled={updatingId === product._id}
                            onClick={() =>
                              statusUpdate(product._id, "rejected")
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {product.status === "approved" && (
                        <button
                          className="btn btn-sm btn-outline-danger"
                          disabled={updatingId === product._id}
                          onClick={() =>
                            statusUpdate(product._id, "rejected")
                          }
                        >
                          Reject
                        </button>
                      )}

                      {product.status === "rejected" && (
                        <button
                          className="btn btn-sm btn-outline-success"
                          disabled={updatingId === product._id}
                          onClick={() =>
                            statusUpdate(product._id, "approved")
                          }
                        >
                          Approve
                        </button>
                      )}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Footer */}
        <div className="card-footer bg-white py-3">
          <small className="text-muted">
            Showing {filteredProducts.length} of {products.length} products
          </small>
        </div>

      </div>
  
</div>

</>



)

}