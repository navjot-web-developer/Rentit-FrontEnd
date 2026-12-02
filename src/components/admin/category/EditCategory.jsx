
import { useState, useEffect } from "react";
import toast, { Toaster } from 'react-hot-toast';
import { editCategory,singleCategory} from "../../../services/categoryService";

export default function EditCategory({show,onClose,onSuccess,categoryId}) {
    const [name, setName] = useState([]);
    const [description, setDescription] = useState([]);
    const [image, setImage] = useState([]);
    const [preview, setPreview] = useState("");

    const get_single_category = async (e) => {
			try {
				
				const res = await singleCategory({_id:categoryId});
          
                const category = res.data.category || res.data;

                setName(category.name || "");
                setDescription(category.description || "");
                setPreview(category.image || "")
			} catch (error) {
				console.log(error);
			}
		};


		const update_category = async (e) => {
			try {
				e.preventDefault();

				const formData = new FormData();

				formData.append("name", name);
				formData.append("description", description);
                formData.append("_id", categoryId);
				 if (image) {
                    formData.append("image", image);
                }

				const res = await editCategory(formData);

				 if (res.data.status === true) {
                    toast.success("Category updated successfully!");

                    onClose();
                    onSuccess();
                    } else {
                    toast.error("Failed to update category!");
                    }

			} catch (error) {
				 console.log(error);
                  toast.error("Something went wrong!");
			}
		};



        
useEffect(() => {
  if (show && categoryId) {
    get_single_category();
  }
}, [show, categoryId]);
  
   if(!show) return null

  return (
     <>
	 
	 
	<div className="modal fade show d-block" id="catModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered ">
            <div className="modal-content border-0">
                <div className="modal-header">
                <h5 className="modal-title fw-bold" id="catModalTitle">Update Category</h5>
                <button className="btn-close" onClick={onClose}></button>
                </div>
                    <form onSubmit={update_category}>
                        <div className="modal-body">
                        <input type="hidden" name="id"/>
                            <div className="row g-3">
                                <div className="col-md-12">
                                <label className="form-label">Category Name</label>
                                <input type="text" className="form-control" name="name" value={name} onChange={(e)=>setName(e.target.value)} required />
                                <div className="invalid-feedback">Please enter a valid category name.</div>
                             </div>
                            <div className="col-md-12">
                                <label className="form-label">Description</label>
                                <textarea className="form-control" name="desc" rows="2" value={description} onChange={(e)=>setDescription(e.target.value)}  required></textarea>
                                <div className="invalid-feedback">Description is required.</div>
                            </div>
                            {/* Image Upload */}
                <div className="col-md-12">
                  <label className="form-label">
                    Category Image
                  </label>

                            <input
                                type="file"
                                className="form-control"
                                name="image"
                                accept="image/*"
                                onChange={(e) => {
                                const file = e.target.files[0];

                                if (file) {
                                    setImage(file);
                                    setPreview(URL.createObjectURL(file));
                                }
                                }}
                                
                            />

                            {preview && (
                                <img
                                src={preview}
                                alt="Category Preview"
                                style={{
                                    width: "100px",
                                    height: "100px",
                                    objectFit: "cover",
                                    marginTop: "10px",
                                    borderRadius: "8px"
                                }}
                                />
                            )}

                            </div>

                           
                        </div>
                    </div>
                    
              
                <div className="modal-footer">
                <button type="button" className="btn btn-light" onClick={onClose} >Cancel</button>
                <button type="submit" className="btn btn-primary" onClick={onSuccess}>Update Category</button></div>
        </form>
    </div>
	</div>
  </div>
	 </>
  )
}



