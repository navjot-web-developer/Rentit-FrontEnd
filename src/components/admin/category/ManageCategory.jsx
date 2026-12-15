
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

import {
  categoryAll,
  deleteCategory,
  changeStatus,
} from "../../../services/categoryService";

import AddCategory from "../category/AddCategory";
import EditCategory from "../category/EditCategory";

export default function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const [showAddModel, setShowAddModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // Get all categories
  const getAllCategories = async () => {
    try {
      setLoading(true);
      const res = await categoryAll({});
      setCategories(res.data || []);
    } catch (error) {
      console.log(error);
      toast.error("Unable to load categories");
    } finally {
      setLoading(false);
    }
  };

  // Delete category
  const permanentDelete = async (_id) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#105451",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        const res = await deleteCategory({ _id });

        if (res.success === true) {
          toast.success("Category deleted successfully");
          await getAllCategories();
        } else {
          toast.error(res.message || "Delete failed");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // Change status (available for your existing category logic)
  const onStatusChange = async (_id) => {
    try {
      const res = await changeStatus({ _id });

      if (res.success === true) {
        toast.success(res.message);
        getAllCategories();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // View category
  const viewCategory = (category) => {
    Swal.fire({
      title: category.name,
      html: `
        <div style="text-align:left">
          <p><strong>Description:</strong> ${
            category.description || "No description"
          }</p>
          <p><strong>Products:</strong> ${
            category.products?.length || 0
          }</p>
          <p><strong>Status:</strong> ${
            category.status ? "Active" : "Inactive"
          }</p>
        </div>
      `,
      confirmButtonColor: "#105451",
      confirmButtonText: "Close",
    });
  };

  // Search
  const filteredCategories = categories.filter((category) =>
    `${category.name || ""} ${category.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(
    filteredCategories.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentCategories = filteredCategories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const changePage = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  return (
    <>
      <div className="category-content p-3 p-lg-4">

        {/* Page Heading */}
        <h1 className="h3 mb-1">Categories</h1>

        <p className="small text-secondary mb-3">
          Manage your product categories.
        </p>

        {/* Category Card */}
        <div className="card category-main-card mb-3">

          {/* Toolbar */}
          <div className="card-header bg-white py-3">
            <div className="d-flex flex-wrap gap-2 align-items-center">

              <h2 className="h6 mb-0 me-auto">
                Categories{" "}
                <span className="badge text-bg-light">
                  {categories.length}
                </span>
              </h2>

              <input
                className="form-control form-control-sm category-search"
                type="search"
                placeholder="Search"
                aria-label="Search categories"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                type="button"
                className="btn btn-sm btn-primary category-add-btn"
                onClick={() => setShowAddModel(true)}
              >
                <i className="bi bi-plus-lg me-1"></i>
                Add category
              </button>

            </div>
          </div>

          {/* Category Table */}
          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0 category-table">

              <thead>
                <tr>
                  <th>CatID</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Sub-categories</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

  {loading ? (
    <tr>
      <td colSpan="7" className="text-center py-5">
        Loading categories...
      </td>
    </tr>
  ) : currentCategories.length > 0 ? (
    currentCategories.map((category, index) => (
      <tr key={category._id}>

        {/* Category ID */}
        <td>
          {category.catID || "-"}
        </td>

        {/* Category */}
        <td>
          <div className="d-flex align-items-center gap-2">
            <img
              className="thumb"
              src={category.image || "/default-image.png"}
              alt={category.name}
            />

            <div className="fw-semibold">
              {category.name}
            </div>
          </div>
        </td>

        {/* Description */}
        <td>
          <span className="clip">
            {category.description || "No description"}
          </span>
        </td>

        {/* Sub Categories */}
        <td>
          {category.subCategories?.length ||
            category.subcategories?.length || 0}
        </td>

        {/* Products */}
        <td>
          <span className="badge text-bg-light">
            {category.products?.length || 0}
          </span>
        </td>

        {/* Status */}
        <td>
          <div className="form-check form-switch mb-0">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              checked={!!category.status}
              onChange={() => onStatusChange(category._id)}
            />
          </div>
        </td>

        {/* Actions */}
        <td>
          <div className="acts">

            <button
              type="button"
              className="btn btn-sm btn-light border"
              onClick={() => viewCategory(category)}
              title="View"
            >
              <i className="bi bi-eye"></i>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-light border"
              onClick={() => {
                setSelectedId(category._id);
                setShowEditModel(true);
              }}
              title="Edit"
            >
              <i className="bi bi-pencil"></i>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => permanentDelete(category._id)}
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
      <td colSpan="7" className="text-center py-5">
        No categories found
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
              {filteredCategories.length === 0
                ? 0
                : startIndex + 1}{" "}
              to{" "}
              {Math.min(
                startIndex + itemsPerPage,
                filteredCategories.length
              )}{" "}
              of {filteredCategories.length}
            </small>

            <nav aria-label="Category pages">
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

      {/* Add Category Modal */}
      <AddCategory
        show={showAddModel}
        onClose={() => setShowAddModel(false)}
        onSuccess={getAllCategories}
      />

      {/* Edit Category Modal */}
      <EditCategory
        show={showEditModel}
        onClose={() => setShowEditModel(false)}
        onSuccess={getAllCategories}
        categoryId={selectedId}
      />

    </>
  );
}
