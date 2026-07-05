import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { FiChevronRight, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { fetchProducts, fetchCategories } from '../../redux/productSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import Pagination from '../../components/Pagination/Pagination';
import { ProductGridSkeleton } from '../../components/Loader/Loader';
import EmptyCart from '../../components/EmptyCart/EmptyCart';
import styles from './Products.module.css';

export default function Products() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL parameters
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';

  // Redux Selectors
  const { items: products, categories, loading, error } = useSelector((state) => state.products);

  // Local Filter & Sorting States
  const [priceRange, setPriceRange] = useState(150000);
  const [minRating, setMinRating] = useState(0);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  // Trigger fetches once when the component mounts
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Reset pagination on category/search switches
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryParam, searchParam]);

  // Category change handler (Updates URL Search Parameters)
  const handleCategorySelect = (category) => {
    const params = {};
    if (category) params.category = category;
    if (searchParam) params.search = searchParam; // Maintain search term if switching
    setSearchParams(params);
  };

  // Reset Filters handler
  const handleResetFilters = () => {
    setPriceRange(150000);
    setMinRating(0);
    setOnlyInStock(false);
    setSortBy('default');
    setSearchParams({}); // Clear category and search params too
  };

  // 1. Client-side Filters
  const filteredProducts = products.filter((product) => {
    // Search Query Match (matches title, description, brand, or category)
    if (searchParam) {
      const query = searchParam.toLowerCase().trim();
      const titleMatch = product.title?.toLowerCase().includes(query);
      const descMatch = product.description?.toLowerCase().includes(query);
      const brandMatch = product.brand?.toLowerCase().includes(query);
      const catMatch = product.category?.toLowerCase().includes(query);
      
      if (!titleMatch && !descMatch && !brandMatch && !catMatch) {
        return false;
      }
    }

    // Category Match
    if (categoryParam && product.category !== categoryParam) {
      return false;
    }

    // Price range matching
    if (product.price > priceRange) return false;
    
    // Rating matching
    if (product.rating < minRating) return false;

    // Stock availability matching
    if (onlyInStock && product.stock <= 0) return false;

    return true;
  });

  // 2. Sorting Logic
  const sortedProducts = [...filteredProducts];
  if (sortBy === 'price-asc') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating-desc') {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'title-asc') {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  // 3. Client-side Pagination splits
  const itemsPerPage = 12;
  const totalItems = sortedProducts.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className={`${styles.layoutContainer} container`}>
      {/* Breadcrumb Navigation */}
      <div className={styles.breadcrumbs}>
        <Link to="/">Home</Link>
        <FiChevronRight className={styles.breadcrumbSeparator} />
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Shop</span>
        {categoryParam && (
          <>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span style={{ textTransform: 'capitalize' }}>{categoryParam.replace('-', ' ')}</span>
          </>
        )}
      </div>

      {/* Categories Horizontal Selector Row */}
      <CategoryFilter
        categories={categories}
        activeCategory={categoryParam}
        onSelectCategory={handleCategorySelect}
      />

      <div className={styles.layout}>
        {/* Left Side: Filter Sidebar */}
        <aside className={styles.sidebar}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 800 }}>
              <FiFilter /> Filters
            </h3>
            <button onClick={handleResetFilters} className={styles.clearBtn}>
              Reset All
            </button>
          </div>

          {/* Price Range Filter */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Max Price</h4>
            <input
              type="range"
              min="0"
              max="150000"
              step="1000"
              className={styles.rangeInput}
              value={priceRange}
              onChange={(e) => {
                setPriceRange(Number(e.target.value));
                setCurrentPage(1);
              }}
            />
            <div className={styles.rangeLabels}>
              <span>₹0</span>
              <span style={{ color: 'var(--primary-emerald)', fontWeight: 700 }}>₹{priceRange}</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Minimum Rating</h4>
            <ul className={styles.checkboxList}>
              {[4, 3, 2].map((stars) => (
                <li key={stars}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="radio"
                      name="ratingFilter"
                      checked={minRating === stars}
                      onChange={() => {
                        setMinRating(stars);
                        setCurrentPage(1);
                      }}
                      className={styles.checkboxInput}
                    />
                    <span>{stars}★ & Above</span>
                  </label>
                </li>
              ))}
              <li>
                <label className={styles.checkboxLabel}>
                  <input
                    type="radio"
                    name="ratingFilter"
                    checked={minRating === 0}
                    onChange={() => {
                      setMinRating(0);
                      setCurrentPage(1);
                    }}
                    className={styles.checkboxInput}
                  />
                  <span>Show All Ratings</span>
                </label>
              </li>
            </ul>
          </div>

          {/* Stock Availability Filter */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Availability</h4>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => {
                  setOnlyInStock(e.target.checked);
                  setCurrentPage(1);
                }}
                className={styles.checkboxInput}
              />
              <span>Exclude Out of Stock</span>
            </label>
          </div>
        </aside>

        {/* Right Side: Grid Catalogue Content */}
        <main className={styles.mainContent}>
          {/* Top Info and Sorting Bar */}
          <div className={styles.topBar}>
            <div className={styles.resultsCount}>
              {loading 
                ? 'Searching products...' 
                : `${totalItems} product${totalItems === 1 ? '' : 's'} found`}
              {searchParam && ` for "${searchParam}"`}
            </div>

            <div className={styles.sortWrapper}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="default">Featured / Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Customer Rating</option>
                <option value="title-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Loader, Error, or Products Grid */}
          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#EF4444' }}>
              <h3>Failed to fetch products</h3>
              <p>{error}</p>
              <button 
                onClick={() => dispatch(fetchProducts({ limit: 100, q: searchParam, category: categoryParam }))}
                style={{ marginTop: '20px', padding: '10px 20px', background: 'var(--primary-emerald)', color: 'white', borderRadius: 'var(--radius-md)' }}
              >
                Retry Request
              </button>
            </div>
          ) : totalItems === 0 ? (
            <EmptyCart
              title="No Products Found"
              description="We couldn't find any products matching your specific selection. Try resetting filters or choosing another category."
              btnText="Reset Filters"
              btnLink="/products"
            />
          ) : (
            <>
              <div className={styles.grid}>
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination controls */}
              <Pagination
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
