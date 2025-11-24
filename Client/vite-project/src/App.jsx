import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Signup from './components/SignUp';
import Login from './components/Login';
import AdminAddProduct from './components/AdminAddProduct';
import Home from './pages/Home/Home';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import About from './pages/About/About';
import Navbar from './pages/Navbar/Navbar';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin/add-product" element={<AdminAddProduct />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
