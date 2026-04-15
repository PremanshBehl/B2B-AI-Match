import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Package, Target, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const [rfqs, setRfqs] = useState([]);
  const [selectedMatches, setSelectedMatches] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRFQs();
  }, []);

  const fetchRFQs = async () => {
    try {
      const { data } = await axios.get('/api/rfqs', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRfqs(data);
    } catch (err) {
      console.error('Failed to fetch RFQs');
    }
  };

  const showMatches = async (rfqId) => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/rfqs/${rfqId}/matches`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setSelectedMatches(data);
    } catch (err) {
      alert('AI Matching Service unavailable');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h1 className="gradient-text">Welcome, {user.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>{user.company} • {user.role.toUpperCase()}</p>
        </div>
        {user.role === 'buyer' && (
          <button className="btn-primary" onClick={() => (window.location.href = '/rfq-form')}>
            <Plus size={20} /> Post New RFQ
          </button>
        )}
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <h3 className="mb-4 d-flex align-items-center gap-2">
            <Package size={24} className="text-primary" /> 
            {user.role === 'buyer' ? 'Your Active RFQs' : 'Open Market Requirements'}
          </h3>
          <div className="d-flex flex-column gap-3">
            {rfqs.map((rfq) => (
              <motion.div 
                key={rfq._id} 
                whileHover={{ scale: 1.01 }}
                className="glass-card" 
                onClick={() => showMatches(rfq._id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex justify-content-between">
                  <h4 style={{ color: 'var(--primary)' }}>{rfq.title}</h4>
                  <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)' }}>
                    {rfq.status}
                  </span>
                </div>
                <p className="mt-2 text-muted-custom" style={{ fontSize: '0.9rem' }}>{rfq.description}</p>
                <div className="mt-3 d-flex gap-4" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span>Qty: {rfq.quantity}</span>
                  <span>Category: {rfq.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-lg-5">
          <h3 className="mb-4 d-flex align-items-center gap-2">
            <Target size={24} className="text-accent" /> AI Insights
          </h3>
          {selectedMatches ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card">
              <div className="mb-4">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Suggested Pricing</span>
                <div className="d-flex align-items-center gap-2 mt-1">
                  <DollarSign className="text-accent" size={24} />
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    ${selectedMatches.suggestedPricing.toFixed(2)}
                  </span>
                </div>
              </div>
              
              <h5 className="mb-3">Top AI Matches</h5>
              <div className="d-flex flex-column gap-2">
                {selectedMatches.matches.map((match, idx) => (
                  <div key={idx} className="p-3 rounded" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)' }}>
                    <div className="d-flex justify-content-between align-items-center">
                      <span style={{ fontWeight: 600 }}>{match.name}</span>
                      <span style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
                        {(match.similarity_score * 100).toFixed(1)}% Match
                      </span>
                    </div>
                    <div className="mt-1" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Price: ${match.price}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="glass-card text-center py-5">
              <Target size={48} className="text-muted mb-3" style={{ opacity: 0.3 }} />
              <p style={{ color: 'var(--text-muted)' }}>
                Select an RFQ to see AI-powered supplier matches and pricing insights.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
