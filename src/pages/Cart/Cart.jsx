import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import { removeItem, increaseQuantity, decreaseQuantity, clearCart } from '../../redux/cartSlice';
import EmptyCart from '../../components/EmptyCart/EmptyCart';
import { showToast } from '../../components/Toast/Toast';
import styles from './Cart.module.css';

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux Cart Selectors
  const { items, totalPrice, deliveryCharges, grandTotal } = useSelector((state) => state.cart);

  // Local State
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleCheckout = () => {
    // Generate a random order ID
    const randomOrderNum = Math.floor(100000 + Math.random() * 900000);
    setOrderId(`SS-${randomOrderNum}`);
    setCheckoutSuccess(true);
    dispatch(clearCart()); // Wipe cart items on order success
    showToast('Order checkout completed successfully!', 'success');
  };

  const handleSuccessClose = () => {
    setCheckoutSuccess(false);
    navigate('/');
  };

  if (items.length === 0 && !checkoutSuccess) {
    return (
      <div className="container">
        <EmptyCart
          title="Your Shopping Cart is Empty"
          description="Looks like you haven't added anything to your cart yet. Head back to the store to find your favorite products."
          btnText="Go Shopping"
          btnLink="/products"
        />
      </div>
    );
  }

  return (
    <div className={`${styles.container} container animate-fade-in`}>
      <h1 className={styles.title}>Shopping Cart</h1>

      <div className={styles.layout}>
        {/* Left Side: Items list */}
        <div className={styles.itemsList}>
          {items.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              {/* Product Thumbnail */}
              <div className={styles.imgWrapper}>
                <img src={item.thumbnail} alt={item.title} className={styles.img} />
              </div>

              {/* Product Information */}
              <div className={styles.info}>
                <span className={styles.itemCategory}>{item.category}</span>
                <Link to={`/product/${item.id}`} className={styles.itemTitle}>
                  {item.title}
                </Link>
                <span className={styles.price}>₹{item.price.toFixed(2)}</span>
              </div>

              {/* Quantity Selector & Trash Actions */}
              <div className={styles.actions}>
                <div className={styles.qtyWrapper}>
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className={styles.qtyBtn}
                    aria-label="Decrease Quantity"
                  >
                    <FiMinus />
                  </button>
                  <span className={styles.qtyValue}>{item.quantity}</span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className={styles.qtyBtn}
                    aria-label="Increase Quantity"
                  >
                    <FiPlus />
                  </button>
                </div>

                <button
                  onClick={() => {
                    dispatch(removeItem(item.id));
                    showToast(`Removed ${item.title} from Cart`, 'success');
                  }}
                  className={styles.removeBtn}
                  aria-label="Remove Item"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}

          {/* Wipe Cart Trigger */}
          <button
            onClick={() => {
              dispatch(clearCart());
              showToast('Cleared all items from Cart', 'success');
            }}
            className={styles.clearCartBtn}
          >
            <FiTrash2 /> Clear Cart
          </button>
        </div>

        {/* Right Side: Order Summary Card */}
        <aside className={styles.summaryCard}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Delivery Fee</span>
            <span>
              {deliveryCharges === 0 
                ? <span style={{ color: '#10B981', fontWeight: 700 }}>FREE</span> 
                : `₹${deliveryCharges.toFixed(2)}`}
            </span>
          </div>

          {deliveryCharges > 0 && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
              Add <strong>₹{(7000 - totalPrice).toFixed(2)}</strong> more to unlock FREE shipping!
            </p>
          )}

          <div className={styles.divider}></div>

          <div className={styles.grandTotalRow}>
            <span>Grand Total</span>
            <span style={{ color: 'var(--primary-emerald)' }}>₹{grandTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            className={`${styles.checkoutBtn} btn-ripple`}
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>

      {/* Simulated Checkout Success Screen Modal */}
      {checkoutSuccess && (
        <div className={styles.successOverlay}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>
              <FiCheckCircle />
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Order Placed!</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Thank you for shopping with EliteMart. <br />
              Your order ID is <strong>{orderId}</strong>. We've sent a receipt details summary to your email.
            </p>
            <button
              onClick={handleSuccessClose}
              className="btn-ripple"
              style={{
                background: 'var(--primary-emerald)',
                color: 'white',
                padding: '14px 36px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 800,
                boxShadow: 'var(--shadow-emerald)',
                marginTop: '10px'
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
