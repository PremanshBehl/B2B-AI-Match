import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch products');
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h1 className="gradient-text">Global Marketplace</h1>
        <div className="position-relative" style={{ width: '300px' }}>
          <Search className="position-absolute" size={18} style={{ left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            className="input-field" 
            style={{ paddingLeft: '40px' }}
            placeholder="Search products..." 
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.map((product) => (
          <div key={product._id} className="col-md-4">
            <motion.div whileHover={{ y: -5 }} className="glass-card h-100">
              <div className="d-flex justify-content-between mb-2">
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{product.category.toUpperCase()}</span>
                <span style={{ fontWeight: 700 }}>${product.price}</span>
              </div>
              <h4>{product.name}</h4>
              <p className="mt-2" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{product.description}</p>
              <div className="mt-4 pt-3 border-top" style={{ borderColor: 'var(--border-color) !important' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supplier:</span>
                <div style={{ fontWeight: 500 }}>{product.supplier?.company || 'InduTech Solutions'}</div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
