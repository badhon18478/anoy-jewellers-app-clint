// src/dashboard/user/UserOverview.jsx
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
// import useAuth from '../../hooks/useAuth';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import { AuthContext } from '../../../AuthContext';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useAuth } from '../../../contexts/AuthProvider';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const Stat = ({ label, value, icon, sub }) => (
  <div
    style={{
      background: '#fff',
      padding: 24,
      borderTop: '2px solid #C9A84C',
      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
    }}
  >
    <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
    <div
      style={{
        fontFamily: "'Cormorant Garamond',serif",
        fontSize: 36,
        fontWeight: 600,
        color: '#1C1C1C',
        lineHeight: 1,
      }}
    >
      {value}
    </div>
    <div
      style={{
        fontSize: 11,
        color: '#6B6B6B',
        marginTop: 6,
        letterSpacing: 0.5,
      }}
    >
      {label}
    </div>
    {sub && (
      <div
        style={{
          fontSize: 10,
          color: '#C9A84C',
          marginTop: 4,
          letterSpacing: 1,
        }}
      >
        {sub}
      </div>
    )}
  </div>
);

const UserOverview = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axiosSecure.get('/api/orders/my'),
      axiosSecure.get('/api/wishlist'),
    ])
      .then(([o, w]) => {
        setOrders(o.data);
        setWishlist(w.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalSpent = orders
    .filter(o => o.status === 'delivered')
    .reduce((s, o) => s + (o.totalAmount || 0), 0);

  return (
    <div style={{ fontFamily: "'Jost',sans-serif" }}>
      <style>
        {
          "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap')"
        }
      </style>

      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#C9A84C',
            marginBottom: 8,
          }}
        >
          Welcome back
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 'clamp(28px,4vw,44px)',
            fontWeight: 400,
            color: '#1C1C1C',
          }}
        >
          {user?.displayName || 'Dear Client'}
        </h1>
        <p style={{ fontSize: 13, color: '#6B6B6B', marginTop: 6 }}>
          Here's an overview of your AUREM account.
        </p>
      </div>

      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: '#6B6B6B' }}>
          Loading…
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
              gap: 20,
              marginBottom: 36,
            }}
          >
            <Stat
              label="Total Orders"
              value={orders.length}
              icon="📦"
              sub={`${orders.filter(o => o.status === 'pending').length} pending`}
            />
            <Stat label="Wishlist Items" value={wishlist.length} icon="♥" />
            <Stat
              label="Total Spent"
              value={`$${totalSpent.toLocaleString()}`}
              icon="💎"
              sub="Delivered orders"
            />
            <Stat
              label="Member Since"
              value={
                user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).getFullYear()
                  : '—'
              }
              icon="✦"
            />
          </div>

          {/* Recent orders */}
          <div
            style={{
              background: '#fff',
              padding: 28,
              boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: 24,
                  fontWeight: 400,
                }}
              >
                Recent Orders
              </h3>
              <Link
                to="/dashboard/orders"
                style={{
                  fontSize: 11,
                  color: '#C9A84C',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                View All →
              </Link>
            </div>
            {orders.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '32px 0',
                  color: '#6B6B6B',
                  fontSize: 13,
                }}
              >
                No orders yet.{' '}
                <Link
                  to="/products"
                  style={{ color: '#C9A84C', fontWeight: 600 }}
                >
                  Browse our collections
                </Link>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2DDD5' }}>
                    {['Order ID', 'Date', 'Amount', 'Status'].map(h => (
                      <th
                        key={h}
                        style={{
                          padding: '10px 12px',
                          fontSize: 10,
                          letterSpacing: 2,
                          textTransform: 'uppercase',
                          color: '#6B6B6B',
                          fontWeight: 600,
                          textAlign: 'left',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(o => (
                    <tr
                      key={o._id}
                      style={{ borderBottom: '1px solid #f0ece4' }}
                    >
                      <td
                        style={{
                          padding: '12px',
                          fontSize: 12,
                          color: '#6B6B6B',
                          fontFamily: 'monospace',
                        }}
                      >
                        #{o._id?.slice(-8).toUpperCase()}
                      </td>
                      <td
                        style={{
                          padding: '12px',
                          fontSize: 12,
                          color: '#6B6B6B',
                        }}
                      >
                        {new Date(o.createdAt).toLocaleDateString()}
                      </td>
                      <td
                        style={{
                          padding: '12px',
                          fontSize: 13,
                          fontWeight: 600,
                          color: '#1C1C1C',
                        }}
                      >
                        ${(o.totalAmount || 0).toLocaleString()}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '3px 10px',
                            fontSize: 10,
                            fontWeight: 600,
                            letterSpacing: 1,
                            textTransform: 'uppercase',
                            background:
                              o.status === 'delivered'
                                ? '#D4EAD9'
                                : o.status === 'shipped'
                                  ? '#D4E5F5'
                                  : o.status === 'cancelled'
                                    ? '#FDE8E2'
                                    : '#F5EED4',
                            color:
                              o.status === 'delivered'
                                ? '#2D7A4F'
                                : o.status === 'shipped'
                                  ? '#1A5DAD'
                                  : o.status === 'cancelled'
                                    ? '#B5451B'
                                    : '#9A7020',
                          }}
                        >
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
};
export default UserOverview;
