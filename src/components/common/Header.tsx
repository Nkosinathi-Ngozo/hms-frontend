import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/img/logo.png';
import '../../styles/components/header.css';
import logger from '../../utils/logger';
import {User, Lock} from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    logger.debug('Route changed', { path: location.pathname }, 'Header');
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="header-logo">
          <img src={logo} alt="MedicWay Logo" />
        </Link>

        <nav className="header-nav">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link to="/search" className={isActive('/search') ? 'active' : ''}>Doctors</Link>
        </nav>

        <div className="header-auth-actions">
          <Link to="/auth" className="btn-register">
            <User size={13}/>
              Register
          </Link>
          <Link to="/auth" className="btn-login">
            <Lock size={13}/>
              Login
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
        <Link to="/search" className={isActive('/search') ? 'active' : ''}>Doctors</Link>
      </nav>
    </header>
  );
};

export default Header;