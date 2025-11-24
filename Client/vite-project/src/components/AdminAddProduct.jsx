import React, { useState } from "react";
import { useAddProductMutation } from "../features/products/productApi";
import { useSelector } from "react-redux";
import Login from "./Login";

const AddProduct = () => {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);

 // 🔹 Debugging: Check token and user
  console.log("TOKEN:", token);
  console.log("USER:", user);

  const [addProduct, { isLoading }] = useAddProductMutation();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct(form).unwrap();
      alert("Product Added Successfully!");
      setForm({
        name: "",
        description: "",
        price: "",
        imageUrl: "",
        category: "",
      });
    } catch (err) {
      alert(err.data?.message || "Failed to add product");
    }
  };

  // -------------------------
  // 🔐 ACCESS PROTECTION
  // -------------------------

  if (!token) return <Login />;

  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-red-50">
        <div className="p-8 bg-white shadow-lg rounded-xl text-center">
          <h1 className="text-3xl font-extrabold text-red-600 mb-4">
            Access Denied
          </h1>
          <p className="text-gray-600 text-lg font-semibold">
            Only Admins can add new products.
          </p>
        </div>
      </div>
    );
  }

  // ----------------------------
  // 🟢 ADMIN PRODUCT FORM
  // ----------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-xl rounded-2xl w-full max-w-lg border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Add New Product
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md w-full h-24 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />

          <input
            type="text"
            name="imageUrl"
            placeholder="Product Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

          <input
            type="text"
            name="category"
            placeholder="Category (e.g. Shoes, Mobile, Shirt)"
            value={form.category}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-md w-full transition-all shadow-md"
        >
          {isLoading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
