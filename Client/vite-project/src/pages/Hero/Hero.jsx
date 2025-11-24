// Hero.jsx
import React from "react";
import { ShoppingCart } from "lucide-react"; // cart icon
import { Link , useNavigate} from "react-router-dom";
import Image from "../../assets/shoes.jpg";
import background from "../../assets/bg.jpeg";

const Hero = () => {
  
  const navigate = useNavigate();

  function handleAddToCart() {
    // Navigate to the cart page
    navigate('/cart');
  }

  

  return (
    <section className="relative bg-blue-400 text-white">
      {/* Banner Image */}
      <div className="absolute inset-0">
        <img
          src={background}
          alt="Shop Banner"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-row md:flex-row items-center justify-between justify-center">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
            Upgrade Your Style <span className="text-yellow-300">Today</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-100 mb-4">
            Discover the latest trends in fashion, electronics, and lifestyle
            products. Shop now and enjoy exclusive offers!
          </p>
          <div className="flex space-x-4 gap-6">
            <button className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-500 transition-all flex items-center space-x-2">
              <ShoppingCart size={20} />
              <span onClick={handleAddToCart}>Add to Cart</span>
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all">
              Explore Products
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src={Image}
            alt="Product Showcase"
            className="rounded-2xl shadow-2xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
