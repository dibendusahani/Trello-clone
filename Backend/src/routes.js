const express = require('express');
const productController = require('./modules/productController');
const userController = require('./modules/userController');

const router = express.Router();

// Product routes
router.get('/status', productController.getAllProducts);


module.exports = router;
