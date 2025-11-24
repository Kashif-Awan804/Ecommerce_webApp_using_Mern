const express = require('express');
const router = express.Router();
const { createProduct, getAllProducts , getProductById} = require('../controller/products');
const { authenticateToken, authorizeRoles } = require('../middleware/user');

// Add product → admin only
router.post('/add', authenticateToken, authorizeRoles('admin'), createProduct);

// List products → public
router.get('/list', getAllProducts);
// Get product by Id → public
router.get('/:id', getProductById);


module.exports = router;
