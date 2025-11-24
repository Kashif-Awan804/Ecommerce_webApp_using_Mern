// Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react"; // for hamburger icon (optional)
import Cart from "../../components/Cart";
import {useNavigate} from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);


  const navigate = useNavigate();

  function handleCartClick() {
    navigate('/cart');
  }

 


  

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold tracking-wider">
            MyBrand
          </div>

          {/* Page Links */}
          <div className="flex space-x-10 gap-6 font-semibold text-lg">
            <Link
              to="/"
              className="hover:text-gray-200 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="hover:text-gray-200 transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="hover:text-gray-200 transition-colors duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6 gap-4">
            <button className="hover:text-gray-200 transition-colors duration-200">
              <Heart size={28} />
            </button>
            <button className="hover:text-gray-200 transition-colors duration-200" onClick={handleCartClick}>
              <ShoppingCart size={28} />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
