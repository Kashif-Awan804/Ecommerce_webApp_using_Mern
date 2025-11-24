// Home.jsx
import React from "react";
// import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";
import ProductList from "../ProductList/ProductList";
import ErrorBoundary from "../../components/ErrorBoundry";
import Footer from "../footer/Footer";

const Home = () => {
 return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(" }}
    >
      {/* Overlay for slightly dark background */}
      <div className="bg-red-400 bg-opacity-50 ">
        
        {/* Navbar */}
        {/* <Navbar /> */}

        {/* Hero Section */}
        <div className="pt-0">
          <Hero />
        </div>

        {/* Featured Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-0">
          <h2 className="text-4xl font-extrabold text-white mb-0 text-center drop-shadow-lg">
            Featured Products
          </h2>
          <ErrorBoundary>
            <ProductList />
          </ErrorBoundary>
        </section>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
