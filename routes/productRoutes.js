const express = require('express');

const router = express.Router();

const {addProduct,getAllProducts,updateProduct,deleteProduct} = require('../controllers/productController');

// add product
router.post('/', addProduct);

// get all product
router.get('/', getAllProducts);

// update product
router.put('/:id', updateProduct);

// delete product
router.delete('/:id', deleteProduct);

module.exports = router