import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  return (
    <section className={`${styles.hero} container`}>
      <div className={styles.content}>
        <span className={styles.badge}>NEW ARRIVALS 2026</span>
        <h1 className={styles.title}>
          Step Into The <br />
          <span className={styles.highlight}>Elite Comfort</span>
        </h1>
        <p className={styles.desc}>
          Explore high-performance sneakers, modern tech gadgets, and daily essentials designed to keep you moving in style. Enjoy free worldwide delivery for orders over $100.
        </p>
        <Link to="/products" className={`${styles.btn} btn-ripple`}>
          Shop Collection <FiArrowRight />
        </Link>
      </div>

      {/* Premium Graphical Side Panel (Desktop only) */}
      <div className={styles.imageContainer}>
        {/* Floating details badge */}
        <div className={styles.floatingCard}>
          <div className={styles.floatingCardDot}></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'white' }}>LIVE DISCOUNTS</span>
            <span style={{ fontSize: '0.7rem', color: '#A0AEC0' }}>Up to 40% Off Footwear</span>
          </div>
        </div>

        {/* Big orange design element */}
        <div 
          style={{
            width: '320px',
            height: '320px',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, var(--primary-emerald) 0%, var(--primary-emerald-hover) 100%)',
            boxShadow: 'var(--shadow-emerald), 0 20px 50px rgba(0,0,0,0.5)',
            transform: 'rotate(-12deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          {/* Subtle logo vector outline inside the orange card */}
          <div style={{ fontSize: '4.5rem', fontWeight: 900, color: 'rgba(255,255,255,0.15)', transform: 'rotate(12deg)' }}>
            ELITEMART
          </div>
          
          {/* Extra decorative line */}
          <div 
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: '50%',
              width: '80px',
              height: '80px'
            }}
          ></div>
        </div>
      </div>
    </section>
  );
}
