import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiSearch, FiShoppingCart, FiHeart, FiUser, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.css';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const cartQty = useSelector(state => state.cart.totalQuantity);
  const wishlistCount = useSelector(state => state.wishlist.items.length);
  
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('elitemart_theme') || 'light';
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('elitemart_theme', theme);
  }, [theme]);

  // Handle scroll listener to apply glassmorphism on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            ELITE<span className={styles.logoDot}>MART</span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className={styles.navLinks}>
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/products" 
                className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
              >
                Shop Products
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/wishlist" 
                className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
              >
                Wishlist
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/cart" 
                className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
              >
                Cart
              </NavLink>
            </li>
          </ul>

          {/* Actions: Search, Wishlist, Cart, Login, Theme, Hamburger */}
          <div className={styles.actions}>
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className={styles.searchContainer}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search products..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme} 
              className={styles.iconBtn} 
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>

            {/* Wishlist Link */}
            <Link to="/wishlist" className={styles.iconBtn} aria-label="View Wishlist">
              <FiHeart />
              {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </Link>

            {/* Cart Link */}
            <Link to="/cart" className={styles.iconBtn} aria-label="View Shopping Cart">
              <FiShoppingCart />
              {cartQty > 0 && <span className={styles.badge}>{cartQty}</span>}
            </Link>

            {/* Login Link */}
            <Link to="/login" className={styles.iconBtn} aria-label="User Login">
              <FiUser />
            </Link>

            {/* Hamburger Button (Mobile Only) */}
            <button 
              onClick={() => setMobileOpen(true)} 
              className={styles.hamburger}
              aria-label="Open Mobile Menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      {mobileOpen && <div className={styles.backdrop} onClick={() => setMobileOpen(false)} />}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <button 
          onClick={() => setMobileOpen(false)} 
          className={styles.mobileMenuClose}
          aria-label="Close Mobile Menu"
        >
          <FiX />
        </button>
        
        {/* Mobile Search */}
        <form onSubmit={handleSearchSubmit} style={{ position: 'relative' }}>
          <FiSearch style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search products..."
            style={{
              width: '100%',
              padding: '10px 16px 10px 38px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)'
            }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <ul className={styles.mobileNavLinks}>
          <li>
            <Link to="/" className={styles.navLink}>Home</Link>
          </li>
          <li>
            <Link to="/products" className={styles.navLink}>Shop Products</Link>
          </li>
          <li>
            <Link to="/wishlist" className={styles.navLink}>Wishlist ({wishlistCount})</Link>
          </li>
          <li>
            <Link to="/cart" className={styles.navLink}>Cart ({cartQty})</Link>
          </li>
          <li>
            <Link to="/login" className={styles.navLink}>My Account / Login</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
