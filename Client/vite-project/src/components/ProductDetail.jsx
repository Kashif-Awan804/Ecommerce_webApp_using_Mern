import React from "react";
import { useParams } from "react-router-dom";
import { useGetSingleProductQuery } from "../features/products/productApi";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // ✅ Single product fetch by ID
  const { data, isLoading, isError } = useGetSingleProductQuery(id);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError || !data?.product)
    return <p className="text-center mt-10 text-red-500">Product not found!</p>;

  const product = data.product;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Product Image */}
        <img
          src={product.images?.startsWith("http") ? product.images : product.imageUrl}
          alt={product.productName || product.title || product.name}
          className="w-full md:w-1/2 h-80 object-cover rounded-xl shadow-lg"
        />

        {/* Product Details */}
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.productName || product.title || product.name}</h1>
          <p className="text-gray-500">{product.description}</p>
          <div className="text-2xl font-semibold text-indigo-600">${product.price}</div>
          <button
            className="bg-pink-500 text-white py-2 rounded-lg mt-4 hover:bg-pink-600 transition"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
