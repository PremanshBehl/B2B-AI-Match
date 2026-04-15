import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { ArrowLeft, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const RFQForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', quantity: 1, budget: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/rfqs', formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to post RFQ');
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: '800px' }}>
      <button className="btn-link d-flex align-items-center gap-2 mb-4" onClick={() => navigate('/dashboard')} 
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card">
        <h2 className="gradient-text mb-4">Post New Requirement</h2>
        
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
          <div>
            <label className="d-block mb-2" style={{ color: 'var(--text-muted)' }}>Project Title</label>
            <input 
              className="input-field" 
              placeholder="e.g. 500 Industrial Grade Sensors" 
              required
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="d-block mb-2" style={{ color: 'var(--text-muted)' }}>Detailed Description</label>
            <textarea 
              className="input-field" 
              rows="4"
              placeholder="Specify technical requirements, standards, and expectations..." 
              required
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="d-block mb-2" style={{ color: 'var(--text-muted)' }}>Category</label>
              <select className="input-field" required onChange={(e) => setFormData({...formData, category: e.target.value})}>
                <option value="">Select Category</option>
                <option value="electronics">Electronics</option>
                <option value="machinery">Machinery</option>
                <option value="raw_materials">Raw Materials</option>
                <option value="logistics">Logistics</option>
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <label className="d-block mb-2" style={{ color: 'var(--text-muted)' }}>Quantity</label>
              <input 
                type="number"
                className="input-field" 
                required
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              />
            </div>
            <div className="col-md-3 mb-3">
              <label className="d-block mb-2" style={{ color: 'var(--text-muted)' }}>Budget ($)</label>
              <input 
                type="number"
                className="input-field" 
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-100 justify-content-center py-3">
            <Send size={20} /> Submit RFQ for AI Analysis
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default RFQForm;
