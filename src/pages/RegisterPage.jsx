// src/auth/RegisterPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/auth.css';
import { useAuth } from '../contexts/AuthProvider';

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async e => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await register(form.email, form.password, form.name);
      navigate('/dashboard');
    } catch (err) {
      const map = {
        'auth/email-already-in-use':
          'An account with this email already exists.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password should be at least 6 characters.',
      };
      setError(map[err.code] || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await googleLogin();
      navigate('/dashboard');
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputVariants = {
    focused: {
      scale: 1.02,
      transition: { type: 'spring', stiffness: 300, damping: 20 },
    },
    blurred: { scale: 1 },
  };

  return (
    <div className="auth-container">
      {/* Luxury Background Section */}
      <div className="auth-bg">
        <div className="auth-bg-overlay" />
        <div className="auth-bg-particles">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${4 + Math.random() * 6}s`,
                width: `${1 + Math.random() * 3}px`,
                height: `${1 + Math.random() * 3}px`,
                opacity: 0.1 + Math.random() * 0.3,
              }}
            />
          ))}
        </div>

        <motion.div
          className="auth-bg-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="auth-brand"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="auth-logo">
              <svg viewBox="0 0 28 28" fill="none">
                <polygon
                  points="14,2 26,8 26,20 14,26 2,20 2,8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="14" r="3" fill="currentColor" />
              </svg>
            </div>
            <h2>AUREM</h2>
          </motion.div>

          <motion.h1
            className="auth-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Begin Your
            <br />
            Luxury Journey
          </motion.h1>

          <motion.p
            className="auth-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Join an exclusive community of discerning individuals
            <br />
            who appreciate the finest craftsmanship and timeless design.
          </motion.p>

          <motion.div
            className="auth-features"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {[
              { icon: '✨', text: 'Early Access' },
              { icon: '💎', text: 'Private Viewings' },
              { icon: '🎁', text: 'Concierge Service' },
              { icon: '🌟', text: 'VIP Events' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="auth-feature"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className="auth-feature-dot" />
                <span>{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Registration Form Section */}
      <div className="auth-form-section">
        <motion.div
          className="auth-form-container"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Link to="/" className="auth-logo-mobile">
            <svg viewBox="0 0 28 28" fill="none">
              <polygon
                points="14,2 26,8 26,20 14,26 2,20 2,8"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="14" cy="14" r="3" fill="currentColor" />
            </svg>
            <span>AUREM</span>
          </Link>

          <div className="auth-form-header">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Create Account
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign In
              </Link>
            </motion.p>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="auth-error"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleRegister} className="auth-form">
            {[
              {
                key: 'name',
                label: 'Full Name',
                type: 'text',
                placeholder: 'Isabelle Moreau',
                icon: '👤',
              },
              {
                key: 'email',
                label: 'Email Address',
                type: 'email',
                placeholder: 'your@email.com',
                icon: '✉️',
              },
              {
                key: 'password',
                label: 'Password',
                type: 'password',
                placeholder: '••••••••',
                icon: '🔒',
              },
              {
                key: 'confirm',
                label: 'Confirm Password',
                type: 'password',
                placeholder: '••••••••',
                icon: '🔒',
              },
            ].map(({ key, label, type, placeholder, icon }, index) => (
              <motion.div
                key={key}
                className="auth-input-wrapper"
                variants={inputVariants}
                animate={focusedField === key ? 'focused' : 'blurred'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <label htmlFor={key}>{label}</label>
                <div className="auth-input">
                  <span className="auth-input-icon">{icon}</span>
                  <input
                    id={key}
                    type={key.includes('password') && showPw ? 'text' : type}
                    value={form[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    onFocus={() => setFocusedField(key)}
                    onBlur={() => setFocusedField(null)}
                    placeholder={placeholder}
                    required
                  />
                  {key === 'password' && (
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="auth-pw-toggle"
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                    >
                      {showPw ? '👁️' : '👁️‍🗨️'}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {loading ? (
                <>
                  <div className="auth-spinner" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </motion.button>
          </form>

          <motion.div
            className="auth-divider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <span>or continue with</span>
          </motion.div>

          <motion.button
            onClick={handleGoogle}
            className="auth-google-btn"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            <svg viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </motion.button>

          <motion.p
            className="auth-terms"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            By creating an account, you agree to our{' '}
            <Link to="/terms">Terms of Service</Link> and{' '}
            <Link to="/privacy">Privacy Policy</Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
