"use client";
import { useState } from "react";

function AddProductForm() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    inStock: false,
  });

  // Dynamic input handling
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Product:", product);
    alert(`${product.name} has been successfully added!`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" ,marginTop:"60px"}}>
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={product.name}
        onChange={handleChange}
        required
      />
      
      <select name="category" value={product.category} onChange={handleChange} required>
        <option value="">Select Category</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Food">Food</option>
      </select>

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={product.price}
        onChange={handleChange}
        required
      />

      <label>
        <input
          type="checkbox"
          name="inStock"
          checked={product.inStock}
          onChange={handleChange}
        />
        In Stock?
      </label>

      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProductForm;