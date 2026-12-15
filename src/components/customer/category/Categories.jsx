import { useState, useEffect } from "react";

import {categoryAll} from "../../../services/categoryService";
export default function Categories() {

   const [categories, setCategories] = useState([]);
  
   // Get all categories
  const getAllCategories = async () => {
    try {
     
      const res = await categoryAll({});
      setCategories(res.data || []);
    } catch (error) {
      console.log(error);
     
    } 
  };

  useEffect(() => {
    getAllCategories();
  }, []);



    return (
        <>

<main>
  <section className="container py-5">
    <h1 className="mb-4">Categories</h1>
    <div className="row g-4">
     { categories.map((category) => (
      <div className="col-sm-6 col-lg-3">
        <a
          className="card h-100 text-decoration-none cat-card"
          href="explore.html#electronics"
        >
          <img
            className="card-img-top"
            src={category.image}
            alt="Electronics"
          />
          <div className="card-body">
            <h2 className="h5 mb-1">{category.name}</h2>
            <p className="small text-secondary mb-2">
              {category.description}
            </p>
            <span className="small fw-semibold coral-text">2 items →</span>
          </div>
        </a>
      </div>
      ))}
    </div>
  </section>
</main>


</>
    )};