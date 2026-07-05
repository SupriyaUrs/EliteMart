import React from 'react';
import styles from './Loader.module.css';

/**
 * Standard spinner loader
 */
export default function Loader() {
  return (
    <div className={styles.spinnerContainer}>
      <div className={styles.spinner}></div>
    </div>
  );
}

/**
 * Single skeleton card representation
 */
export function ProductSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonImage}></div>
      <div className={styles.skeletonTitle}></div>
      <div className={styles.skeletonText}></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div className={styles.skeletonPrice}></div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--border-color)', animation: 'pulse 1.5s infinite ease-in-out' }}></div>
      </div>
    </div>
  );
}

/**
 * Grid layout of skeleton cards
 * @param {Object} props
 * @param {number} [props.count=8] - Number of skeleton cards to render
 */
export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className={styles.skeletonGrid}>
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </div>
  );
}
