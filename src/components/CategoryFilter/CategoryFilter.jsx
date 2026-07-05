import React from 'react';
import styles from './CategoryFilter.module.css';

/**
 * Category Filter component
 * @param {Object} props
 * @param {Array<string>} props.categories - Array of category name strings
 * @param {string} props.activeCategory - Currently selected category
 * @param {Function} props.onSelectCategory - Handler callback triggered on click
 */
export default function CategoryFilter({
  categories = [],
  activeCategory = '',
  onSelectCategory,
}) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Browse Categories</h3>
      <ul className={styles.list}>
        {/* Default 'All' category option */}
        <li className={styles.item}>
          <button
            onClick={() => onSelectCategory('')}
            className={`${styles.btn} ${activeCategory === '' ? styles.active : ''}`}
            aria-label="All Categories"
          >
            All Products
          </button>
        </li>

        {/* Dynamic Categories */}
        {categories.map((category) => (
          <li key={category} className={styles.item}>
            <button
              onClick={() => onSelectCategory(category)}
              className={`${styles.btn} ${activeCategory === category ? styles.active : ''}`}
              aria-label={`Category ${category}`}
            >
              {category.replace('-', ' ')}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
