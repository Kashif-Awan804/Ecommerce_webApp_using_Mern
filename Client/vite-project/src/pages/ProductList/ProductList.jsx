// ProductList.jsx
import React, { useState } from "react";
import { useGetProductsQuery } from "../../features/products/productApi";
// import Image from "../../assets/pics.jpg";
import {addToCart} from "../../features/cart/cartSlice";
import { useDispatch } from "react-redux";
import {useNavigate} from "react-router-dom";


const ProductList = () => {
  const { data, isLoading, isError } = useGetProductsQuery();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dispatch = useDispatch();
  const products = data?.products || [];
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));  
  };

  

// Card click function
const handleProductClick = (product) => {
  navigate(`/product/${product._id}`);
};



  if (isLoading)
    return <p className="text-center mt-10 text-gray-700">Loading products...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">Failed to load products.</p>
    );

  return (
    <div
      className="relative p-0 min-h-screen"
      style={{
        // backgroundImage: `url(${Image})`,
        background: "linear-gradient(rgba(7, 231, 231, 0.5), rgba(214, 19, 19, 0.5))",
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}
    >
      {/* Overlay for darkening background */}
      <div className="absolute inset-0" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400 mb-4 md:mb-0">
            Our Collections
          </h1>
          <p className="text-gray-100 text-sm md:text-base text-center md:text-left">
            Discover trending products with smooth interactions
          </p>
        </div>

        {/* Product Grid */}
        <div className="flex -row justify-center items-center gap-6 flex-wrap">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-lg h-90 w-60 rounded-lg overflow-hidden"
              onClick={() => handleProductClick(product)}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                {product.images ? (
                  <img
                    src={
                        product.imageUrl || product.images 
                    }
                    alt={product.productName || product.title || product.name}
                    className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-black-400">
                    No Image
                  </div>
                )}

                {/* Price badge */}
                <div className="absolute bottom-3 right-3  bg-red-500 text-white px-3 py-1 rounded-full font-semibold text-sm shadow-lg transform transition-transform duration-300 group-hover:scale-105">
                  ${product.price}
                </div>

                {/* Quick View Button */}
                <button
                  className="bg-blue-400 text-white text-sm px-4 py-2 rounded-full absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(product);
                  }}
                >
                  Quick View
                </button>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-md font-semibold text-gray-900 mb-1 line-clamp-2">
                  {product.productName || product.title || product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">⭐ {product.rating || "4.8"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden transform transition-all duration-300 scale-100 lg:scale-100"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <button
                className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow hover:rotate-90 transform transition-transform duration-300"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-60 lg:h-auto bg-gray-100 flex items-center justify-center overflow-hidden">
                  {selectedProduct.images ? (
                    <img
                      src={
                        selectedProduct.images.startsWith("http")
                          ? selectedProduct.images
                          : selectedProduct.imageUrl || selectedProduct.images
                      }
                      alt={
                        selectedProduct.productName ||
                        selectedProduct.title ||
                        selectedProduct.name
                      }
                      className="w-full h-full object-cover transition-transform duration-500 transform hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-extrabold mb-2">
                    {selectedProduct.productName ||
                      selectedProduct.title ||
                      selectedProduct.name}
                  </h2>
                  <p className="text-sm text-gray-500 mb-4">
                    {selectedProduct.description}
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl font-bold text-indigo-600">
                      ${selectedProduct.price}
                    </div>
                    <div className="text-sm text-gray-400">incl. taxes</div>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <button
                      className="flex-1 bg-pink-500 text-white py-2 rounded-lg font-semibold shadow hover:scale-105 transform transition"
                      onClick={() => handleAddToCart(selectedProduct)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="w-12 h-12 bg-white border rounded-lg flex items-center justify-center hover:shadow-md transition"
                      aria-label="Wishlist"
                      onClick={() => {
                        // Wishlist action
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-pink-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 015.656 5.656L10 18.343 3.172 11.5a4 4 0 010-5.656z" />
                      </svg>
                    </button>
                  </div>

                  <div className="text-xs text-gray-400">
                    SKU: <span className="text-gray-600">{selectedProduct._id}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
