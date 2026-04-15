import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, ShoppingBag, Box } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <nav className="py-3 px-4 mb-4 border-bottom" style={{ borderColor: 'var(--border-color) !important' }}>
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/dashboard" className="text-decoration-none d-flex align-items-center gap-2">
          <Box className="text-primary" size={28} />
          <span className="fw-bold fs-4 gradient-text">B2B AI Match</span>
        </Link>

        <div className="d-flex align-items-center gap-4">
          <Link to="/dashboard" className="d-flex align-items-center gap-2 text-decoration-none" style={{ color: 'var(--text-muted)' }}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link to="/marketplace" className="d-flex align-items-center gap-2 text-decoration-none" style={{ color: 'var(--text-muted)' }}>
            <ShoppingBag size={18} /> Marketplace
          </Link>
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="btn-link d-flex align-items-center gap-2" 
            style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer' }}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
