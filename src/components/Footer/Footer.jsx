import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiArrowRight } from 'react-icons/fi';
import { showToast } from '../Toast/Toast';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Thank you for subscribing to our newsletter!', 'success');
      setEmail('');
    } else {
      showToast('Please enter a valid email address.', 'error');
    }
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        {/* Footer Top Grid */}
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              ELITE<span className={styles.logoDot}>MART</span>
            </div>
            <p className={styles.desc}>
              Premium, modern E-Commerce experience designed for footwear, electronics, and daily essentials. Redefining style with Emerald Green aesthetics.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon} aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className={styles.socialIcon} aria-label="Youtube"><FiYoutube /></a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className={styles.title}>Shop</h4>
            <ul className={styles.links}>
              <li><Link to="/products" className={styles.link}>All Products</Link></li>
              <li><Link to="/products?category=beauty" className={styles.link}>Beauty & Cosmetics</Link></li>
              <li><Link to="/products?category=laptops" className={styles.link}>Laptops & Tech</Link></li>
              <li><Link to="/products?category=fragrances" className={styles.link}>Fragrances</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className={styles.title}>Support</h4>
            <ul className={styles.links}>
              <li><Link to="/login" className={styles.link}>My Account</Link></li>
              <li><a href="#" className={styles.link}>Order Status</a></li>
              <li><a href="#" className={styles.link}>Shipping Info</a></li>
              <li><a href="#" className={styles.link}>Returns & Exchanges</a></li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.title}>Newsletter</h4>
            <p className={styles.desc}>
              Subscribe to get notified about special product drops, sales, and modern design trends.
            </p>
            <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className={`${styles.btn} btn-ripple`}>
                <FiArrowRight />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom copyright */}
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} EliteMart. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" className={styles.link}>Privacy Policy</a>
            <a href="#" className={styles.link}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
