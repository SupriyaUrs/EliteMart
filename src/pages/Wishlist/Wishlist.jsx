import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiHeart, FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { removeFromWishlist } from '../../redux/wishlistSlice';
import { addItem } from '../../redux/cartSlice';
import EmptyCart from '../../components/EmptyCart/EmptyCart';
import { showToast } from '../../components/Toast/Toast';
import styles from './Wishlist.module.css';

export default function Wishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const handleMoveToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Add item to cart and remove it from wishlist
    dispatch(addItem(item));
    dispatch(removeFromWishlist(item.id));
    showToast(`Moved ${item.title} to Shopping Cart`, 'success');
  };

  const handleRemove = (e, id, title) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(removeFromWishlist(id));
    showToast(`Removed ${title} from Wishlist`, 'success');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="container">
        <EmptyCart
          title="Your Wishlist is Empty"
          description="Keep track of products you want to buy. Touch the heart icon on any product to save it here."
          icon={FiHeart}
          btnText="Explore Shop"
          btnLink="/products"
        />
      </div>
    );
  }

  return (
    <div className={`${styles.container} container animate-fade-in`}>
      <h1 className={styles.title}>My Wishlist</h1>

      <div className={styles.grid}>
        {wishlistItems.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`} className={styles.card}>
            {/* Trash Remove Button */}
            <button
              onClick={(e) => handleRemove(e, item.id, item.title)}
              className={styles.removeBtn}
              aria-label="Remove from Wishlist"
            >
              <FiTrash2 />
            </button>

            {/* Thumbnail */}
            <div className={styles.imgWrapper}>
              <img src={item.thumbnail} alt={item.title} className={styles.img} />
            </div>

            {/* Title & Price */}
            <h3 className={styles.itemTitle} title={item.title}>
              {item.title}
            </h3>
            <span className={styles.price}>₹{item.price.toFixed(2)}</span>

            {/* Bottom Move to Cart Action */}
            <div className={styles.actions}>
              <button
                onClick={(e) => handleMoveToCart(e, item)}
                className={`${styles.moveBtn} btn-ripple`}
              >
                <FiShoppingCart /> Move to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
