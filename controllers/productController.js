const Products = require('../models/Products');
const mongoose = require('mongoose');

// GET /product - Fetch all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Products.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({
      error: 'Failed to fetch products',
      details: err.message
    });
  }
};

// POST /product - Create a new product
exports.createProduct = async (req, res) => {
  try {
    const product = await Products.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({
      error: 'Failed to create product',
      details: err.message
    });
  }
};

// GET /product/:id - Fetch product by ID
exports.getProductById = async (req, res) => {
    try {
       
      const id = req.params.id;
      // Validate ObjectId
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid product ID format' });
      }
  
      // Convert string to ObjectId and query using find()
      const objectId = new mongoose.Types.ObjectId(id);
      const product = await Products.find({ _id: objectId });
  
      if (!product || product.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }
  
      res.json(product[0]); // Return the first (and only) match
    } catch (err) {
      res.status(500).json({ error: 'Error retrieving product', details: err.message });
    }
  };
  
