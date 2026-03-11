// src/dashboard/user/UserReviews.jsx
import { useState, useEffect, useContext } from 'react';
// import useAuth from '../../hooks/useAuth';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import { AuthContext } from '../../../AuthContext';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useAuth } from '../../../contexts/AuthProvider';

const Stars = ({ n }) => (
  <div style={{ display: 'flex', gap: 2 }}>
    {[1, 2, 3, 4, 5].map(s => (
      <svg
        key={s}
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill={s <= n ? '#C9A84C' : 'none'}
        stroke="#C9A84C"
        strokeWidth="1.5"
      >
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ))}
  </div>
);

const UserReviews = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all reviews by user's email — filtered client-side
    setLoading(false);
    setReviews([]);
  }, []);

  return (
    <div style={{ fontFamily: "'Jost',sans-serif" }}>
      <style>
        {
          "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap')"
        }
      </style>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#C9A84C',
            marginBottom: 8,
          }}
        >
          Account
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 'clamp(28px,4vw,44px)',
            fontWeight: 400,
          }}
        >
          My Reviews
        </h1>
      </div>
      <div
        style={{
          background: '#fff',
          padding: 40,
          textAlign: 'center',
          color: '#6B6B6B',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>★</div>
        <div
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 26,
            marginBottom: 10,
          }}
        >
          No reviews yet
        </div>
        <p style={{ fontSize: 13 }}>
          Your submitted reviews will appear here. After receiving your order,
          share your experience on the product page.
        </p>
      </div>
    </div>
  );
};
export default UserReviews;
