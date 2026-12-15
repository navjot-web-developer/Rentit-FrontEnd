import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { subcategoryAll, deleteSubCategory, changeStatus} from "../../../services/subcategoryService";
import Swal from 'sweetalert2'
import { Switch } from 'react-toggle-switch';
import AddSubCategory from '../subcategory/AddSubCategory';
import EditSubCategory from '../subcategory/EditSubCategory';

export default function ManageSubCategory() {
  const [subcategories, setSubCategories] = useState([]);
  const [show, setShow] =useState(false);
  const [showEditModel, setShowEditModel] =useState(false);
  const [selectedId,setSelectedId]= useState('')
  
  
  const getAllSubCategories = async () => {
    try {
      const res = await subcategoryAll({});
    
      setSubCategories(res.data);
       setCurrentPage(1);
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
						text: "Your file has been deleted.",
						icon: "success"
					  });
					   const res = await deleteSubCategory({_id:_id});
						console.log(res);
				  }
			
			 
			 
		  getAllSubCategories();
		} catch (error) {
		  console.log(error);
		}
	}
	const onStatusChange= async(_id,status)=>{
		 try {
			  const res = await changeStatus({_id:_id});
			  
			     if (res.success === true) {
            toast.success(res.message);
            getAllSubCategories(); 
          } else {
            toast.error(res.message);
          }



			} catch (error) {
			  console.log(error);
			}
	}

   // View category
  const viewSubCategory = (subcategory) => {
    Swal.fire({
      title: subcategory.name,
      html: `
        <div style="text-align:left">
        <p><strong>Description:</strong> ${
            subcategory.category_id?.name || "No description"
          }</p>
          <p><strong>Description:</strong> ${
            subcategory.description || "No description"
          }</p>
          <p><strong>Products:</strong> ${
            subcategory.products?.length || 0
          }</p>
          <p><strong>Status:</strong> ${
            subcategory.status ? "Active" : "Inactive"
          }</p>
        </div>
      `,
      confirmButtonColor: "#105451",
      confirmButtonText: "Close",
    });
  };

  const [loading, setLoading] = useState(false);
 
const [search, setSearch] = useState("");
const [currentPage, setCurrentPage] = useState(1);

const itemsPerPage = 10;

// Search Subcategories
const filteredSubcategories = subcategories.filter((subcategory) => {
  const searchText = search.toLowerCase();

  return (
    subcategory.name?.toLowerCase().includes(searchText) ||
    subcategory.scatID?.toString().toLowerCase().includes(searchText) ||
    subcategory.category_id?.name?.toLowerCase().includes(searchText) ||
    subcategory.description?.toLowerCase().includes(searchText)
  );
});

// Pagination
const totalPages = Math.ceil(
  filteredSubcategories.length / itemsPerPage
);

const startIndex = (currentPage - 1) * itemsPerPage;

const currentSubcategories = filteredSubcategories.slice(
  startIndex,
  startIndex + itemsPerPage
);

const changePage = (page) => {
  setCurrentPage(page);
};


	useEffect(() => {
    getAllSubCategories();
  }, []);
  
  
    return(
        <>

<div className="category-content p-3 p-lg-4">

  {/* Page Heading */}
  <h1 className="h3 mb-1">Sub-Categories</h1>

  <p className="small text-secondary mb-3">
    Manage your product sub-categories.
  </p>

  {/* Sub-Category Card */}
  <div className="card category-main-card mb-3">

    {/* Toolbar */}
    <div className="card-header bg-white py-3">
      <div className="d-flex flex-wrap gap-2 align-items-center">

        <h2 className="h6 mb-0 me-auto">
          Sub-Categories{" "}
          <span className="badge text-bg-light">
            {filteredSubcategories.length}
          </span>
        </h2>

        <input
          className="form-control form-control-sm category-search"
          type="search"
          placeholder="Search sub-categories..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <button
          type="button"
          className="btn btn-sm btn-primary category-add-btn"
          onClick={() => setShow(true)}
        >
          <i className="bi bi-plus-lg me-1"></i>
          Add Sub-Category
        </button>

      </div>
    </div>

    {/* Sub-Category Table */}
    <div className="table-responsive">

      <table className="table table-hover align-middle mb-0 category-table">

        <thead>
          <tr>
            <th>SubCatID</th>
            <th>Category</th>
            <th>Sub-Category</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {loading ? (
            <tr>
              <td colSpan="6" className="text-center py-5">
                Loading sub-categories...
              </td>
            </tr>
          ) : currentSubcategories.length > 0 ? (

            currentSubcategories.map((subcategory) => (

              <tr key={subcategory._id}>

                {/* Sub-Category ID */}
                <td>
                  {subcategory.scatID || "-"}
                </td>

                {/* Parent Category */}
                <td>
                  <span className="fw-semibold">
                    {subcategory.category_id?.name || "-"}
                  </span>
                </td>

                {/* Sub-Category */}
                <td>
                  <div className="fw-semibold">
                    {subcategory.name}
                  </div>
                </td>

                {/* Description */}
                <td>
                  <span className="clip">
                    {subcategory.description || "No description"}
                  </span>
                </td>

                {/* Status */}
                <td>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      checked={!!subcategory.status}
                      onChange={() =>
                        onStatusChange(
                          subcategory._id,
                          subcategory.status
                        )
                      }
                    />
                  </div>
                </td>

                {/* Actions */} 
                <td>
                  <div className="acts">

                    <button
                      type="button"
                      className="btn btn-sm btn-light border"
                      onClick={() => viewSubCategory(subcategory)}
                      title="View"
                    >
                      <i className="bi bi-eye"></i>
                    </button>
                    

                    <button
                      type="button"
                      className="btn btn-sm btn-light border"
                      onClick={() => {
                        setSelectedId(subcategory._id);
                        setShowEditModel(true);
                      }}
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() =>
                        permanentDelete(subcategory._id)
                      }
                      title="Delete"
                    >
                      <i className="bi bi-trash"></i>
                    </button>

                  </div>
                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="6" className="text-center py-5">
                No sub-categories found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

    {/* Pagination Footer */}
    <div className="card-footer bg-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">

      <small className="text-secondary">
        Showing{" "}
        {filteredSubcategories.length === 0
          ? 0
          : startIndex + 1}{" "}
        to{" "}
        {Math.min(
          startIndex + itemsPerPage,
          filteredSubcategories.length
        )}{" "}
        of {filteredSubcategories.length}
      </small>

      <nav aria-label="Sub-category pages">
        <ul className="pagination pagination-sm mb-0">

          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
            >
              Previous
            </button>
          </li>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <li
              key={page}
              className={`page-item ${
                currentPage === page ? "active" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => changePage(page)}
              >
                {page}
              </button>
            </li>

          ))}

          <li
            className={`page-item ${
              currentPage === totalPages || totalPages === 0
                ? "disabled"
                : ""
            }`}
          >
            <button
              className="page-link"
              disabled={
                currentPage === totalPages || totalPages === 0
              }
              onClick={() => changePage(currentPage + 1)}
            >
              Next
            </button>
          </li>

        </ul>
      </nav>

    </div>

  </div>
</div>

{/* Add Sub-Category Modal */}
<AddSubCategory
  show={show}
  onClose={() => setShow(false)}
  onSuccess={getAllSubCategories}
/>

{/* Edit Sub-Category Modal */}
<EditSubCategory
  show={showEditModel}
  onClose={() => setShowEditModel(false)}
  onSuccess={getAllSubCategories}
  subcategoryId={selectedId}
/>

  
        </>
    )
}