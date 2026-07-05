import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

/**
 * Rating component
 * @param {Object} props
 * @param {number} props.rating - Product rating value (e.g., 4.5)
 * @param {number} [props.reviewsCount] - Total reviews count
 */
export default function Rating({ rating = 0, reviewsCount }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<FaStar key={i} style={{ color: '#FFB800', fontSize: '0.9rem' }} />);
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(<FaStarHalfAlt key={i} style={{ color: '#FFB800', fontSize: '0.9rem' }} />);
    } else {
      stars.push(<FaRegStar key={i} style={{ color: '#CBD5E0', fontSize: '0.9rem' }} />);
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
        {stars}
      </div>
      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
        {rating.toFixed(1)}
      </span>
      {reviewsCount !== undefined && (
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          ({reviewsCount})
        </span>
      )}
    </div>
  );
}
