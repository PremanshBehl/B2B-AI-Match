const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/b2b_marketplace');

    // Create a mock supplier
    const supplier = await User.create({
      name: 'Industrial Tech Global',
      email: 'sales@indutech.com',
      password: 'password123',
      role: 'supplier',
      company: 'InduTech Solutions'
    });

    const products = [
      {
        supplier: supplier._id,
        name: 'Precision Temperature Sensor X-100',
        description: 'High accuracy industrial grade temperature sensor with stainless steel housing.',
        category: 'electronics',
        price: 45.0
      },
      {
        supplier: supplier._id,
        name: 'Wireless Proximity Switch',
        description: 'Heavy duty proximity sensor for automated assembly lines. IP67 rated.',
        category: 'electronics',
        price: 89.0
      },
      {
        supplier: supplier._id,
        name: 'Industrial Ethernet Switch',
        description: 'Layer 2 managed switch for factory automation. 8-port gigabit.',
        category: 'electronics',
        price: 199.0
      }
    ];

    await Product.insertMany(products);
    console.log('Seed data inserted successfully!');
    process.exit();
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
