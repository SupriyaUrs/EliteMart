import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Pagination.module.css';

/**
 * Pagination component
 * @param {Object} props
 * @param {number} props.totalItems - Total count of catalog items
 * @param {number} props.itemsPerPage - Page size limit
 * @param {number} props.currentPage - Current active page number (1-indexed)
 * @param {Function} props.onPageChange - Handler callback triggered on page switch
 */
export default function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Generate page numbers array
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    // Only show direct pages to keep layout clean (e.g., if there are 20 pages, cap visible ones)
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 2 && i <= currentPage + 2)
    ) {
      pageNumbers.push(i);
    } else if (
      (i === currentPage - 3 && currentPage > 4) ||
      (i === currentPage + 3 && currentPage < totalPages - 3)
    ) {
      pageNumbers.push('...');
    }
  }

  // Remove duplicates from dot insertions
  const uniquePages = pageNumbers.filter((item, index) => pageNumbers.indexOf(item) === index);

  return (
    <div className={styles.pagination}>
      {/* Prev Button */}
      <button
        onClick={handlePrev}
        className={`${styles.btn} ${styles.textBtn} ${currentPage === 1 ? styles.disabled : ''}`}
        disabled={currentPage === 1}
        aria-label="Previous Page"
      >
        <FiChevronLeft style={{ marginRight: '4px' }} /> Prev
      </button>

      {/* Pages Button list */}
      {uniquePages.map((page, idx) => {
        if (page === '...') {
          return (
            <span key={`dots-${idx}`} style={{ padding: '0 8px', color: 'var(--text-muted)' }}>
              ...
            </span>
          );
        }

        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`${styles.btn} ${currentPage === page ? styles.active : ''}`}
            aria-label={`Go to page ${page}`}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        onClick={handleNext}
        className={`${styles.btn} ${styles.textBtn} ${currentPage === totalPages ? styles.disabled : ''}`}
        disabled={currentPage === totalPages}
        aria-label="Next Page"
      >
        Next <FiChevronRight style={{ marginLeft: '4px' }} />
      </button>
    </div>
  );
}
