import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { toggleWishlist } from '../../redux/wishlistSlice';
import { addItem } from '../../redux/cartSlice';
import { showToast } from '../Toast/Toast';
import Rating from '../Rating/Rating';
import styles from './ProductCard.module.css';

/**
 * Product Card Component
 * @param {Object} props
 * @param {Object} props.product - Product data object from API
 */
export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    showToast(
      isWishlisted 
        ? `Removed ${product.title} from Wishlist` 
        : `Added ${product.title} to Wishlist`,
      'success'
    );
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addItem(product));
    showToast(`Added ${product.title} to Cart`, 'success');
  };

  // Calculate discounted price if discountPercentage exists
  const discount = product.discountPercentage || 0;
  const originalPrice = product.price;
  const hasDiscount = discount > 0;
  const currentPrice = hasDiscount 
    ? parseFloat((originalPrice * (1 - discount / 100)).toFixed(2))
    : originalPrice;

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      {/* Discount Badge */}
      {hasDiscount && (
        <span className={styles.badge}>
          -{Math.round(discount)}% OFF
        </span>
      )}

      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
        aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <FiHeart fill={isWishlisted ? '#EF4444' : 'transparent'} />
      </button>

      {/* Image Container */}
      <div className={styles.imageWrapper}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.image}
          loading="lazy"
        />
      </div>

      {/* Product Information */}
      <span className={styles.category}>{product.category}</span>
      <h3 className={styles.title} title={product.title}>
        {product.title}
      </h3>

      {/* Rating */}
      <div className={styles.ratingWrapper}>
        <Rating rating={product.rating || 0} />
      </div>

      {/* Card Footer: Price and Add To Cart */}
      <div className={styles.footer}>
        <div className={styles.priceWrapper}>
          {hasDiscount ? (
            <>
              <span className={styles.oldPrice}>₹{originalPrice.toFixed(2)}</span>
              <span className={styles.price}>₹{currentPrice.toFixed(2)}</span>
            </>
          ) : (
            <span className={styles.price}>₹{originalPrice.toFixed(2)}</span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className={`${styles.cartBtn} btn-ripple`}
          aria-label="Add to Cart"
        >
          <FiShoppingCart />
        </button>
      </div>
    </Link>
  );
}
