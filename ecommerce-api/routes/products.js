const express = require('express');
const router = express.Router();

let products = [];

// GET /products - return all products
router.get('/', (req, res) => {
  res.json(products);
});

// POST /products - add a new product
router.post('/', (req, res) => {
  const newProduct = req.body;
  if (!newProduct.name || !newProduct.price) {
    return res.status(400).json({ error: 'Missing name or price' });
  }
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
