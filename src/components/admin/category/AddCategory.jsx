
import React, { useState } from "react";
import toast from "react-hot-toast";
import { addCategory } from "../../../services/categoryService";

export default function AddCategory({ show, onClose, onSuccess }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const add_category = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);

      if (image) {
        formData.append("image", image);
      }

      const res = await addCategory(formData);

      if (res.data.success === true) {

        toast.success("Category added successfully!");

        setName("");
        setDescription("");
        setImage(null);
        setPreview("");

        onClose();
        onSuccess();

      } else {
        toast.error("Failed to add category!");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" id="catModal" tabIndex="-1">

      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0">

          <div className="modal-header">
            <h5 className="modal-title fw-bold">
              Add Category
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={add_category}>

            <div className="modal-body">

              <div className="row g-3">

                {/* Category Name */}
                <div className="col-md-12">
                  <label className="form-label">
                    Category Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Description */}
                <div className="col-md-12">
                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    name="description"
                    rows="2"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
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
                    required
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

              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Save Category
              </button>

            </div>

          </form>

        </div>
      </div>

     
    </div>
  );
}
