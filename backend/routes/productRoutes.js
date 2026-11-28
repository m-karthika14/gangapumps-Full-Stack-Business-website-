const express = require('express');
const router = express.Router();
const requireAdmin = require('../middleware/requireAdmin');
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

router.get('/', getProducts);                         // public
router.post('/', requireAdmin, createProduct);        // admin only
router.put('/:id', requireAdmin, updateProduct);      // admin only
router.delete('/:id', requireAdmin, deleteProduct);   // admin only

module.exports = router;
