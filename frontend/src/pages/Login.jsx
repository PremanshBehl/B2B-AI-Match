import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { LogIn, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'buyer', company: ''
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const { data } = await axios.post(endpoint, formData);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card" 
        style={{ maxWidth: '450px', width: '100%' }}
      >
        <h2 className="gradient-text mb-4 text-center">
          {isLogin ? 'Welcome Back' : 'Join the Network'}
        </h2>
        
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          {!isLogin && (
            <>
              <input 
                className="input-field" 
                placeholder="Full Name" 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                className="input-field" 
                placeholder="Company Name" 
                onChange={(e) => setFormData({...formData, company: e.target.value})}
              />
              <select 
                className="input-field"
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="buyer">I am a Buyer</option>
                <option value="supplier">I am a Supplier</option>
              </select>
            </>
          )}
          
          <input 
            className="input-field" 
            type="email" 
            placeholder="Email Address" 
            required
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            className="input-field" 
            type="password" 
            placeholder="Password" 
            required
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <button type="submit" className="btn-primary mt-3 w-100 justify-content-center">
            {isLogin ? <><LogIn size={20} /> Login</> : <><UserPlus size={20} /> Register</>}
          </button>
        </form>
        
        <p className="text-center mt-4" style={{ color: 'var(--text-muted)', cursor: 'pointer' }} 
           onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
