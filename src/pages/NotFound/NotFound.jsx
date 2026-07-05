import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={`${styles.container} container animate-fade-in`}>
      <h1 className={styles.errorCode}>404</h1>
      <h2 className={styles.title}>Out of Reach</h2>
      <p className={styles.desc}>
        Oops! The page you are looking for has faded into the sunset. It might have been removed, renamed, or did not exist in the first place.
      </p>
      <Link to="/" className={`${styles.btn} btn-ripple`}>
        <FiHome /> Back to Home
      </Link>
    </div>
  );
}
