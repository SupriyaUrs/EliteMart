import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones, FiArrowRight } from 'react-icons/fi';
import { fetchProducts } from '../../redux/productSlice';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import ProductCard from '../../components/ProductCard/ProductCard';
import { ProductGridSkeleton } from '../../components/Loader/Loader';
import Rating from '../../components/Rating/Rating';
import styles from './Home.module.css';

export default function Home() {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector((state) => state.products);

  // Fetch trending products (limit 8) for the landing page grid
  useEffect(() => {
    dispatch(fetchProducts({ limit: 8 }));
  }, [dispatch]);

  // Featured reviews collection
  const reviews = [
    {
      id: 1,
      name: 'Alexander Wright',
      role: 'Verified Buyer',
      text: 'The Sunset sneakers exceeded my expectations. The sunset orange highlight really pops, and they are incredibly comfortable for running. Delivery took only two days!',
      rating: 5,
      initials: 'AW'
    },
    {
      id: 2,
      name: 'Jessica Miller',
      role: 'Fashion Designer',
      text: 'I love the minimalist design aesthetic of the site and the product quality. The customer service team was extremely helpful when I needed to exchange a size.',
      rating: 4.8,
      initials: 'JM'
    },
    {
      id: 3,
      name: 'Marcus Brody',
      role: 'Tech Enthusiast',
      text: 'Picked up a pair of noise-canceling headphones. The sound quality is top-notch, and the price was way lower than other retailers. 10/10 will buy again!',
      rating: 5,
      initials: 'MB'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Banner Component */}
      <HeroBanner />

      {/* Features grid section */}
      <section className={`${styles.section} container`}>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><FiTruck /></div>
            <h3 className={styles.featureTitle}>Free Shipping</h3>
            <p className={styles.featureDesc}>Enjoy free standard shipping on all orders over $100.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><FiShield /></div>
            <h3 className={styles.featureTitle}>Secure Checkout</h3>
            <p className={styles.featureDesc}>Your payments are secured using 256-bit SSL encryption.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><FiRefreshCw /></div>
            <h3 className={styles.featureTitle}>30-Day Returns</h3>
            <p className={styles.featureDesc}>Not satisfied? Return or exchange any item within 30 days.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><FiHeadphones /></div>
            <h3 className={styles.featureTitle}>24/7 Live Support</h3>
            <p className={styles.featureDesc}>Reach out to our support team anytime via live chat or email.</p>
          </div>
        </div>
      </section>

      {/* Trending Products Grid section */}
      <section className={`${styles.section} container`}>
        <div className={styles.sectionHeader}>
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-emerald)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Most Popular
            </span>
            <h2 className={styles.sectionTitle}>Trending Products</h2>
          </div>
          <Link to="/products" className={styles.viewAll}>
            View All Products <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#EF4444' }}>
            <p>Failed to load products: {error}</p>
          </div>
        ) : (
          <div className={styles.productGrid}>
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Customer Reviews testimonials section */}
      <section className={`${styles.section} container`} style={{ borderTop: '1px solid var(--border-color)', marginTop: '40px' }}>
        <div className={styles.sectionHeader} style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '45px' }}>
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-emerald)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Testimonials
            </span>
            <h2 className={styles.sectionTitle} style={{ margin: '0 auto', display: 'table' }}>Customer Reviews</h2>
          </div>
        </div>

        <div className={styles.reviewsGrid}>
          {reviews.map((rev) => (
            <div key={rev.id} className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <div className={styles.avatar}>{rev.initials}</div>
                <div>
                  <h4 className={styles.authorName}>{rev.name}</h4>
                  <span className={styles.authorTitle}>{rev.role}</span>
                </div>
              </div>
              <Rating rating={rev.rating} />
              <p className={styles.reviewText}>"{rev.text}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
