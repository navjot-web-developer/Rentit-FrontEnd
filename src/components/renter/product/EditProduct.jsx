
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { viewProduct, updateProduct} from "../../../services/productService";
import { categoryMinData } from "../../../services/categoryService";
import { getListAccToCategory} from "../../../services/subcategoryService";

export default function EditProduct() {
 const { id } = useParams();

  const [formData, setFormData] = useState({
    category_id: "",
    subcategory_id: "",
    title: "",
    description: "",
    avalability: "rent",
    available_from: "",
    available_to: "",
    sale_price: "",
    stock: "",
    dailyRate: "",
    weeklyRate: "",
    monthlyRate: "",
    securityDeposit: "",
    city: ""
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
 const [categories, setCategories] = useState([]);
 const [subcategories, setSubCategories] = useState([]);
  // Get All Categories API
    const getCategories = async () => {
        try {
            const res = await categoryMinData({});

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
     
  const getAllSubCategories = async (category_id) => {
        if (!category_id) {
        setSubCategories([]);
        return;
      }

        try {
          const res = await getListAccToCategory({category_id:category_id});
        
          setSubCategories(res.data || []);
        } catch (error) {
          console.log(error);
        }
  };

   const get_single_product = async (e) => {
			try {
				
				const res = await viewProduct({_id:id});
          
                console.log(res.data)

                const formatDate = (date) => {
                if (!date) return "";

                const [day, month, year] = date.split("/");

                return `${year}-${month}-${day}`;
              };



                setFormData({
                    category_id: res.data.category_id || "",
                    subcategory_id: res.data.subcategory_id || "",
                    title: res.data.title || "",
                    description: res.data.description || "",
                    avalability: res.data.avalability || "",
                     available_from: formatDate(res.data.available_from),
                    available_to: formatDate(res.data.available_to),
                    sale_price: res.data.sale_price || "",
                    stock: res.data.stock || "",
                    dailyRate: res.data.pricing.dailyRate || "",
                    weeklyRate: res.data.pricing.weeklyRate || "",
                    monthlyRate: res.data.pricing.monthlyRate || "",
                    securityDeposit: res.data.pricing.securityDeposit || "",
                    city: res.data.city || ""
                    });

                    setImages([]);
                    setPreviews([]);

 // Load subcategories for existing category
      const categoryId =
        res.data.category_id?._id || res.data.category_id;

      await getAllSubCategories(categoryId);

			} catch (error) {
				console.log(error);
			}
		};



const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => {
    const updatedData = {
      ...prev,
      [name]: value
    };

    if (name === "category_id") {
      updatedData.subcategory_id = "";
    }

    return updatedData;
  });

  if (name === "category_id") {
    setSubCategories([]);
    getAllSubCategories(value);
  }
};

  // Handle image upload
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);

    const urls = files.map((file) => URL.createObjectURL(file));

    setPreviews(urls);
  };

  // Reset form
  const resetForm = () => {
    previews.forEach((url) => URL.revokeObjectURL(url));

    setFormData({
      category_id: "",
      subcategory_id: "",
      title: "",
      description: "",
      avalability: "rent",
      available_from: "",
      available_to: "",
      sale_price: "",
      stock: "",
      dailyRate: "",
      weeklyRate: "",
      monthlyRate: "",
      securityDeposit: "",
      city: ""
    });

    setImages([]);
    setPreviews([]);
  };

  // Submit product
  const update_product = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const data = new FormData();
   
    data.append("_id", id);
    data.append("category_id", formData.category_id);
    data.append("subcategory_id", formData.subcategory_id);
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("avalability", formData.avalability);
    data.append("available_from", formData.available_from || "");
    data.append("available_to", formData.available_to || "");
    data.append("city", formData.city);

    if (formData.avalability === "sale") {
      data.append("sale_price", formData.sale_price);
      data.append("stock", formData.stock);
    }

    data.append("pricing[dailyRate]", formData.dailyRate || 0);
    data.append("pricing[weeklyRate]", formData.weeklyRate || 0);
    data.append("pricing[monthlyRate]", formData.monthlyRate || 0);
    data.append("pricing[securityDeposit]", formData.securityDeposit || 0);

    // New images are optional during update
    images.forEach((file) => {
      data.append("image", file);
    });

    const res = await updateProduct(data);

    if (res.success === true) {
      toast.success("Product updated successfully!");

      // Reload updated product
      await get_single_product();

      setImages([]);
      setPreviews([]);

    } else {
      toast.error(
        res.message || "Failed to update product!"
      );
    }

  } catch (error) {
    console.log(error);

    toast.error(
      error.response?.data?.message ||
      "Something went wrong!"
    );

  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  getCategories();
    if (formData.category_id) {
    getAllSubCategories(formData.category_id);
  }
    get_single_product();
  }, [formData.category_id]);
  return (
    <>  
    <main className="content">

      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">

        <div>
          <h1 className="page-title">Edit New Product</h1>
          <div className="text-muted small">
            List an item and start earning
          </div>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => window.history.back()}
        >
          <i className="bi bi-arrow-left me-1"></i>
          Back to My Products
        </button>

      </div>

      <form onSubmit={update_product} encType="multipart/form-data">

        <div className="row g-4">

          {/* LEFT SIDE */}
          <div className="col-lg-8">

            {/* Product Information */}
            <div className="panel-card mb-4">

              <div className="card-head">
                <h5>Product Information</h5>
              </div>

              <div className="card-body-pad">

                <div className="row g-3">

                  {/* Title */}
                  <div className="col-md-12">
                    <label className="form-label">Product Name</label>

                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. Canon DSLR Camera"
                      minLength={3}
                      required
                    />
                  </div>

                  {/* Category ID */}
                  <div className="col-md-6">
                    <label className="form-label">Category</label>

                    <select
                      className="form-select"
                      name="category_id"
                      value={formData.category_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>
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

                  {/* Subcategory ID */}
                  <div className="col-md-6">
                    <label className="form-label">Sub-Category</label>

                    <select
                      className="form-select"
                      name="subcategory_id"
                      value={formData.subcategory_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Sub-Category</option>
                        {subcategories?.map((subcategory) => (
                                                <option
                                                    key={subcategory._id}
                                                    value={subcategory._id}
                                                >
                                                    {subcategory.name}
                                                </option>
                                            ))}
                    </select>
                  </div>

                  {/* City */}
                  <div className="col-md-12">
                    <label className="form-label">Location / City</label>

                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Jalandhar"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="col-md-12">
                    <label className="form-label">Product Description</label>

                    <textarea
                      className="form-control"
                      name="description"
                      rows="5"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Images */}
            <div className="panel-card">

              <div className="card-head">
                <h5>Product Images</h5>
 
              </div>

              <div className="card-body-pad">

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  required
                />

                <div className="form-text">
                  PNG or JPG, up to 5 MB each.
                </div>

                {/* Image Preview */}
                <div className="d-flex flex-wrap gap-3 mt-3">

                  {previews.map((src, index) => (
                    <div key={index}>

                      <img
                        src={src}
                        alt="Product Preview"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                          borderRadius: "8px"
                        }}
                      />

                      {index === 0 && (
                        <div className="small text-primary">
                          Cover Image
                        </div>
                      )}

                    </div>
                  ))}

                </div>

              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-4">

            {/* Pricing */}
            <div className="panel-card mb-4">

              <div className="card-head">
                <h5>Pricing</h5>
              </div>

              <div className="card-body-pad">

                <div className="row g-3">

                  <div className="col-md-12">
                    <label className="form-label">Price per Day (₹)</label>

                    <input
                      type="number"
                      className="form-control"
                      name="dailyRate"
                      value={formData.dailyRate}
                      onChange={handleChange}
                      min="0"
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Price per Week (₹)</label>

                    <input
                      type="number"
                      className="form-control"
                      name="weeklyRate"
                      value={formData.weeklyRate}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Price per Month (₹)</label>

                    <input
                      type="number"
                      className="form-control"
                      name="monthlyRate"
                      value={formData.monthlyRate}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Security Deposit (₹)</label>

                    <input
                      type="number"
                      className="form-control"
                      name="securityDeposit"
                      value={formData.securityDeposit}
                      onChange={handleChange}
                      min="0"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="panel-card mb-4">

              <div className="card-head">
                <h5>Availability</h5>
              </div>

              <div className="card-body-pad">

                <div className="row g-3">

                  <div className="col-md-12">
                    <label className="form-label">Availability Status</label>

                    <select
                      className="form-select"
                      name="avalability"
                      value={formData.avalability}
                      onChange={handleChange}
                      required
                    >
                      <option value="rent">Available for rent</option>
                      <option value="sale">Available for sale</option>
                      <option value="not_available">Not available</option>
                    </select>
                  </div>
                   {formData.avalability === "rent" && (
                    <>
                  <div className="col-md-6">
                    <label className="form-label">Available From</label>

                    <input
                      type="date"
                      className="form-control"
                      name="available_from"
                      value={formData.available_from}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Available Until</label>

                    <input
                      type="date"
                      className="form-control"
                      name="available_to"
                      value={formData.available_to}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  </>
                )}
                </div>
              </div>
            </div>

            {/* Sale Details */}
            {formData.avalability === "sale" && (
              <div className="panel-card mb-4">

                <div className="card-head">
                  <h5>Sale Details</h5>
                </div>

                <div className="card-body-pad">

                  <div className="row g-3">

                    <div className="col-md-12">
                      <label className="form-label">Sale Price (₹)</label>

                      <input
                        type="number"
                        className="form-control"
                        name="sale_price"
                        value={formData.sale_price}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>

                    <div className="col-md-12">
                      <label className="form-label">Stock</label>

                      <input
                        type="number"
                        className="form-control"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        required
                      />
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="d-grid gap-2">

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                <i className="bi bi-send me-1"></i>

                {loading ? "Submitting..." : "Submit for Approval"}
              </button>

              <button
                type="button"
                className="btn btn-light"
                onClick={resetForm}
                disabled={loading}
              >
                Reset Form
              </button>

            </div>

          </div>

        </div>

      </form>

    </main>
    </>
  );
}
