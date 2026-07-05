import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import styles from './EmptyCart.module.css';

/**
 * EmptyState / EmptyCart Component
 * @param {Object} props
 * @param {string} [props.title="Your Cart is Empty"]
 * @param {string} [props.description="Looks like you haven't added anything to your cart yet. Go ahead and explore our top categories."]
 * @param {React.Component} [props.icon] - Icon component override
 * @param {string} [props.btnText="Shop Now"]
 * @param {string} [props.btnLink="/products"]
 */
export default function EmptyCart({
  title = 'Your Cart is Empty',
  description = "Looks like you haven't added anything to your cart yet. Go ahead and explore our top categories.",
  icon: Icon = FiShoppingBag,
  btnText = 'Start Shopping',
  btnLink = '/products'
}) {
  return (
    <div className={styles.container}>
      <div className={styles.iconContainer}>
        <Icon />
      </div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.desc}>{description}</p>
      <Link to={btnLink} className={`${styles.btn} btn-ripple`}>
        {btnText}
      </Link>
    </div>
  );
}
