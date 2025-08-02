import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          BlogSpace
        </Link>
        
        <nav className="nav">
          <Link to="/" className={isActive('/')}>
            Home
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={isActive('/dashboard')}>
                My Blogs
              </Link>
              <Link to="/write" className={isActive('/write')}>
                Write
              </Link>
              <div className="user-menu">
                <span className="user-info">
                  Welcome, {user?.name}
                </span>
                <button 
                  onClick={handleLogout}
                  className="btn btn-secondary btn-small ml-2"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive('/login')}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-small">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;