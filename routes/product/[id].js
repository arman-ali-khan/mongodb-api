const express = require('express');
const router = express.Router({ mergeParams: true });
const { getProductById } = require('../../controllers/productController');

router.get('/', getProductById); // Handles /:id

module.exports = router;
