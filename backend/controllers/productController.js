const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, category, price, specifications } = req.body;
    const product = await Product.create({
      supplier: req.user._id,
      name,
      description,
      category,
      price,
      specifications
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMarketplace = async (req, res) => {
  try {
    const products = await Product.find({}).populate('supplier', 'name company').sort('-createdAt');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ supplier: req.user._id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
