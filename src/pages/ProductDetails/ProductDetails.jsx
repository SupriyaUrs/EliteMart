import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { fetchProductById, fetchProducts, clearSelectedProduct } from '../../redux/productSlice';
import { addItem } from '../../redux/cartSlice';
import { toggleWishlist } from '../../redux/wishlistSlice';
import Rating from '../../components/Rating/Rating';
import Loader from '../../components/Loader/Loader';
import ProductCard from '../../components/ProductCard/ProductCard';
import { showToast } from '../../components/Toast/Toast';
import styles from './ProductDetails.module.css';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux Selectors
  const { selectedProduct: product, detailLoading: loading, detailError: error, items: relatedProducts } = useSelector(
    (state) => state.products
  );
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = product && wishlistItems.some((item) => item.id === product.id);

  // Local state
  const [activeImg, setActiveImg] = useState('');
  const [qty, setQty] = useState(1);

  // Fetch product on component load or id change
  useEffect(() => {
    dispatch(fetchProductById(id));
    setQty(1); // Reset qty on product change
    
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  // Set default active image and fetch related products when product details load
  useEffect(() => {
    if (product) {
      setActiveImg(product.images?.[0] || product.thumbnail);
      dispatch(fetchProducts({ category: product.category, limit: 5 }));
    }
  }, [dispatch, product]);

  if (loading) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2 style={{ color: '#EF4444', marginBottom: '20px' }}>Failed to Load Product</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>{error || 'The requested product could not be found.'}</p>
        <Link 
          to="/products" 
          className="btn-ripple"
          style={{
            background: 'var(--primary-emerald)',
            color: 'white',
            padding: '14px 28px',
            borderRadius: 'var(--radius-md)',
            fontWeight: 700
          }}
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  // Mathematics for discount computations
  const discount = product.discountPercentage || 0;
  const hasDiscount = discount > 0;
  const currentPrice = hasDiscount 
    ? parseFloat((product.price * (1 - discount / 100)).toFixed(2))
    : product.price;

  const handleQtyChange = (val) => {
    const newQty = qty + val;
    if (newQty >= 1 && newQty <= product.stock) {
      setQty(newQty);
    }
  };

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, price: currentPrice, quantity: qty }));
    showToast(`Added ${qty} ${product.title} to Cart`, 'success');
  };

  const handleBuyNow = () => {
    dispatch(addItem({ ...product, price: currentPrice, quantity: qty }));
    showToast(`Added ${product.title} to Cart`, 'success');
    navigate('/cart');
  };

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(product));
    showToast(
      isWishlisted 
        ? `Removed ${product.title} from Wishlist` 
        : `Added ${product.title} to Wishlist`,
      'success'
    );
  };

  // Stock Badge determinations
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  // Filter out current product from related list and match the category
  const filteredRelated = relatedProducts
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <div className={`${styles.container} container animate-fade-in`}>
      {/* Back button link */}
      <button 
        onClick={() => navigate(-1)} 
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontWeight: 700, color: 'var(--text-secondary)' }}
      >
        <FiArrowLeft /> Back
      </button>

      {/* Detail Layout Columns */}
      <div className={styles.detailsGrid}>
        {/* Left Side: Product Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImageWrapper}>
            <img src={activeImg} alt={product.title} className={styles.mainImage} />
          </div>
          {/* Thumbnails preview list */}
          {product.images && product.images.length > 1 && (
            <div className={styles.thumbnails}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(img)}
                  className={`${styles.thumbnailWrapper} ${activeImg === img ? styles.activeThumbnail : ''}`}
                >
                  <img src={img} alt={`${product.title} thumbnail ${idx}`} className={styles.thumbnail} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details */}
        <div className={styles.infoCol}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Rating rating={product.rating} reviewsCount={product.reviews?.length || 24} />
            <span className={`${styles.stockBadge} ${isOutOfStock ? styles.outOfStock : isLowStock ? styles.lowStock : styles.inStock}`}>
              {isOutOfStock ? 'Out of Stock' : isLowStock ? `Only ${product.stock} left` : 'In Stock'}
            </span>
          </div>

          {/* Pricing Row */}
          <div className={styles.priceSection}>
            {hasDiscount ? (
              <>
                <span className={styles.oldPrice}>₹{product.price.toFixed(2)}</span>
                <span className={styles.price}>₹{currentPrice.toFixed(2)}</span>
                <span className={styles.discountBadge}>{Math.round(discount)}% OFF</span>
              </>
            ) : (
              <span className={styles.price}>₹{product.price.toFixed(2)}</span>
            )}
          </div>

          <p className={styles.desc}>{product.description}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>Brand: {product.brand || 'Sunset Premium'}</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>SKU: {product.sku || `SN-${product.id}`}</span>
          </div>

          {/* User Quantity and Actions Buttons */}
          <div className={styles.actionsRow} style={{ marginTop: '20px' }}>
            {/* Quantity Selector */}
            <div className={styles.qtySelector}>
              <button 
                onClick={() => handleQtyChange(-1)} 
                className={styles.qtyBtn}
                disabled={qty <= 1 || isOutOfStock}
                aria-label="Decrease Quantity"
              >
                -
              </button>
              <span className={styles.qtyValue}>{qty}</span>
              <button 
                onClick={() => handleQtyChange(1)} 
                className={styles.qtyBtn}
                disabled={qty >= product.stock || isOutOfStock}
                aria-label="Increase Quantity"
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className={`${styles.cartBtn} btn-ripple`}
              disabled={isOutOfStock}
            >
              <FiShoppingCart /> Add to Cart
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={handleWishlistToggle}
              className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
              aria-label="Toggle Wishlist"
            >
              <FiHeart fill={isWishlisted ? '#EF4444' : 'transparent'} />
            </button>
          </div>

          {/* Buy Now direct checkout button */}
          <button
            onClick={handleBuyNow}
            className="btn-ripple"
            disabled={isOutOfStock}
            style={{
              width: '100%',
              background: 'var(--text-primary)',
              color: 'var(--bg-secondary)',
              height: '50px',
              borderRadius: 'var(--radius-full)',
              fontWeight: 800,
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: isOutOfStock ? 'not-allowed' : 'pointer',
              opacity: isOutOfStock ? 0.5 : 1,
              transition: 'background var(--transition-fast)'
            }}
          >
            Buy Now / Checkout
          </button>
        </div>
      </div>

      {/* Bottom Row: Related Products Grid */}
      {filteredRelated.length > 0 && (
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>Related Products</h2>
          <div className={styles.relatedGrid}>
            {filteredRelated.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
