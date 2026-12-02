
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";

import { addSubCategory } from "../../../services/subcategoryService";
import { categoryAll } from "../../../services/categoryService";

export default function AddSubCategory({ show, onClose, onSuccess }) {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [categoryId, setCategoryId] = useState("");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Get All Categories API
    const getCategories = async () => {
        try {
            const res = await categoryAll({});

            if (res.success === true) {
                setCategories(res.data || []);
            } else {
                toast.error("Failed to load categories!");
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong while loading categories!");
        }
    };

    // Fetch categories when modal opens
    useEffect(() => {
        if (show) {
            getCategories();
        }
    }, [show]);

    // Add Sub Category
    const add_sub_category = async (e) => {
        e.preventDefault();

        if (!categoryId) {
            toast.error("Please select a category!");
            return;
        }

        try {
          
            const formdata = {
                name:name,
                description:description,
                category_id:categoryId
            }
            const res = await addSubCategory(formdata);

            if (res.success === true) {

                toast.success("Sub-Category added successfully!");

                setName("");
                setDescription("");
                setCategoryId("");

                onClose();
                onSuccess();

            } else {
                toast.error("Failed to add Sub-Category!");
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!");

        } 
    };

    if (!show) return null;

    return (
        <>
            <div className="modal fade show d-block" id="catModal" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0">

                        <div className="modal-header">
                            <h5 className="modal-title fw-bold">
                                Add Sub-Category
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                            ></button>
                        </div>

                        <form onSubmit={add_sub_category}>

                            <div className="modal-body">

                                <div className="row g-3">

                                    {/* Category Dropdown */}
                                    <div className="col-md-12">
                                        <label className="form-label">
                                            Select Category
                                        </label>

                                        <select
                                            className="form-select"
                                            onChange={(e) => setCategoryId(e.target.value)}
                                            required
                                        >
                                            <option value="">
                                                -- Select Category --
                                            </option>

                                            {categories.map((category) => (
                                                <option
                                                    key={category._id}
                                                    value={category._id}
                                                >
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Sub Category Name */}
                                    <div className="col-md-12">
                                        <label className="form-label">
                                            Sub-Category Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter sub-category name"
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
                                            placeholder="Enter description"
                                            required
                                        ></textarea>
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
                                   Add Sub-Category
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            </div>
        </>
    );
}
