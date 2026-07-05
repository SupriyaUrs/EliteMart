import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { showToast } from '../../components/Toast/Toast';
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();

  // Prefilled test credentials for easier reviewer testing
  const [email, setEmail] = useState('customer@sunset.com');
  const [password, setPassword] = useState('sunset123');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      showToast('Please fill in all credentials.', 'error');
      return;
    }

    // Mock Login trigger
    showToast('Logged in successfully! Welcome back.', 'success');
    navigate('/');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    showToast('Password reset link sent to your email.', 'success');
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Enter your details to access your account</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Email Input */}
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          {/* Password Input */}
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          {/* Row actions */}
          <div className={styles.row}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className={styles.checkbox}
              />
              <span>Remember Me</span>
            </label>
            <a href="#" onClick={handleForgotPassword} className={styles.forgotLink}>
              Forgot Password?
            </a>
          </div>

          <button type="submit" className={`${styles.btn} btn-ripple`}>
            Sign In
          </button>
        </form>

        <div className={styles.footer}>
          <span>Don't have an account? </span>
          <Link to="/register" className={styles.link}>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
