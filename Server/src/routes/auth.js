const express = require('express');
const router = express.Router();
const { SignUp, Login } = require('../controller/auth');
const {authenticateToken }= require('../middleware/user');

// Route for user signup
router.post('/signup', SignUp);

// Route for user login
router.post('/login', Login);

module.exports = router;