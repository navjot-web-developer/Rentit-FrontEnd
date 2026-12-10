import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { categoryAll, deleteCategory, changeStatus} from "../../../services/categoryService";
import Swal from 'sweetalert2'
import { Switch } from 'react-toggle-switch';
import AddCategory from '../category/AddCategory';
import EditCategory from '../category/EditCategory';

export default function ManageCategory() {
	const [categories, setCategories] = useState([]);
	const [showAddModel, setShowAddModel] =useState(false);
	const [showEditModel, setShowEditModel] =useState(false);
  const [selectedId,setSelectedId]= useState('')
  
  const getAllCategories = async () => {
    try {  
      const res = await categoryAll({});
       
      setCategories(res.data);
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
					   const res = await deleteCategory({_id:_id});
						console.log(res);
				  }
			
			 
			 
		  getAllCategories();
		} catch (error) {
		  console.log(error);
		}
	}
	const onStatusChange= async(_id,status)=>{

		 try {
			  const res = await changeStatus({_id:_id});
			   
         if (res.success === true) {
            toast.success(res.message);
            getAllCategories();
          } else {
            toast.error(res.message);
          }



			  
			} catch (error) {
			  console.log(error);
			}
	}
	

	useEffect(() => {
    getAllCategories();
  }, []);
  
  
    return(
        <>
<main className="content">
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
    <div>
      <h1 className="page-title">Manage Categories</h1>
      <div className="text-muted small">Organise products into categories</div>
    </div>
    <div className="d-flex gap-2">
      <button className="btn btn-primary" onClick= {()=>setShowAddModel(true)}>
        <i className="bi bi-plus-lg me-1" />
        Add Category 
      </button>
    </div>  
  </div>{" "}
  <div className="panel-card">
    <div className="tbl-toolbar">
      <div className="search-box">
        <i className="bi bi-search" />
        <input id="ctSearch" className="form-control" placeholder="Search..." />
      </div>
      <div className="d-flex flex-wrap gap-2" />
    </div>
    <div className="table-responsive">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Description</th>
			<th>image</th>
            <th>Products</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="ctBody">
		{categories.map((category) => (
	  <tr key={category.catID}>
	  <td>{category.catID}</td>
		<td>{category.name}</td>
		<td>{category.description}</td>
	   
    <td>
      <img
        src={category.image || "/default-image.png"}
        alt=""
        style={{
          height: "40px",
          width: "40px",
          objectFit: "cover",
          borderRadius: "5px",
        }}
      />
    </td>

    <td>{category.products?.length || 0}</td>

    <td>
      
	  
	 <div className="form-check form-switch">
		  <input
			className={`form-check-input ${
			  category.status ? "switch-active" : "switch-inactive"
			}`}
			type="checkbox"
			role="switch"
			checked={category.status}
			onChange={() => onStatusChange(category._id, category.status)}
		  />
		</div>
    </td>

   <td className="text-nowrap">
   <button className="btn btn-sm btn-outline-primary " onClick= {()=>{setShowEditModel(true); setSelectedId(category._id);}} title="Edit">
	  <i className="bi bi-pencil"></i>
	  </button>
	   <button className="btn btn-sm btn-outline-danger action-btn" onClick={()=>permanentDelete(category._id)} title="Delete"><i className="bi bi-trash"></i></button>
	  </td>
  </tr>
))}
    
		</tbody>
      </table>
    </div>
    <div className="tbl-footer">
      <span id="ctInfo" />
      <ul className="pagination pagination-sm mb-0" id="ctPager" />
    </div>
  </div>
  
</main>
	<AddCategory 
	show= {showAddModel}
	onClose = {()=>setShowAddModel(false)}
	onSuccess= {getAllCategories}
	>
	  
	</AddCategory>


	<EditCategory 
	show= {showEditModel}
	onClose = {()=>setShowEditModel(false)}
	onSuccess= {getAllCategories}
  categoryId={selectedId}
	>
	</EditCategory>

        </>
    )
}