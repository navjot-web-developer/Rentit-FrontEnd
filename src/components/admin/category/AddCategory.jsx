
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

      if (res.success === true) {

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

<>
  <div
    className="modal fade show d-block"
    id="catModal"
    tabIndex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="addCategoryTitle"
  >
    <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">

      <div className="modal-content border-0">

        {/* Modal Header */}
        <div className="modal-header">

          <h2
            className="modal-title h5"
            id="addCategoryTitle"
          >
            Add category
          </h2>

          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            aria-label="Close"
          />

        </div>

        {/* Form */}
        <form onSubmit={add_category}>

          <div className="modal-body">

            <div className="row g-3">

              {/* Category Name */}
              <div className="col-12">

                <label
                  className="form-label fw-semibold"
                  htmlFor="c1n"
                >
                  Name
                </label>

                <input
                  className="form-control"
                  id="c1n"
                  type="text"
                  name="name"
                  placeholder="Enter category name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

              </div>

              {/* Description */}
              <div className="col-12">

                <label
                  className="form-label fw-semibold"
                  htmlFor="c1d"
                >
                  Description
                </label>

                <textarea
                  className="form-control"
                  id="c1d"
                  name="description"
                  rows={3}
                  placeholder="Enter category description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />

              </div>

              {/* Image Upload */}
              <div className="col-12">

                <label
                  className="form-label fw-semibold"
                  htmlFor="c1i"
                >
                  Image
                </label>

                <input
                  className="form-control"
                  id="c1i"
                  type="file"
                  name="image"
                  accept="image/*"
                  required
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setImage(file);
                      setPreview(URL.createObjectURL(file));
                    }
                  }}
                />

                {/* Image Preview */}
                {preview && (
                  <div className="mt-3">

                    <img
                      src={preview}
                      alt="Category Preview"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "1px solid #dee2e6",
                        padding: "4px",
                      }}
                    />

                  </div>
                )}

              </div>

            </div>

          </div>

          {/* Modal Footer */}
          <div className="modal-footer">

            <button
              type="submit"
              className="btn btn-sm btn-primary me-1"
            >
              Save category
            </button>

            <button
              type="button"
              className="btn btn-sm btn-light border"
              onClick={onClose}
            >
              Close
            </button>

          </div>

        </form>

      </div>
    </div>
  </div>
</>

  );
}
