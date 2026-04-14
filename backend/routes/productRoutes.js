const express = require('express');
const router = express.Router();
const { createProduct, getMarketplace, getMyProducts } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createProduct)
  .get(getMarketplace);

router.get('/myproducts', protect, getMyProducts);

module.exports = router;
