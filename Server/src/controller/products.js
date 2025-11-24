const Product = require('../model/product');


// Create a new product (Admin only)
const createProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, category } = req.body;
    const product = await Product.create({ name, description, price, imageUrl, category });
    res.status(201).json({ success: true, message: "Product created successfully", product });
  } catch (error) {
    res.status(500).json({ success: false, message: "Product creation failed", error: error.message });
  }
};

// Get all products (Public)
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ success: true, products });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch products", error: error.message });
    }
};

//Get product by Id (Public)
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.status(200).json({ success: true, product });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch product", error: error.message });
    }
};

module.exports = { createProduct, getAllProducts, getProductById };