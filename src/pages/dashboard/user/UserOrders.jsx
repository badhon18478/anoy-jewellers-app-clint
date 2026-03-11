// src/dashboard/user/UserOrders.jsx
import { useState, useEffect } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAxiosSecure from '../../hooks/useAxiosSecure';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];

const UserOrders = () => {
  const axiosSecure = useAxiosSecure();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    axiosSecure
      .get('/api/orders/my')
      .then(r => setOrders(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const pillStyle = status => {
    const map = {
      pending: { bg: '#F5EED4', c: '#9A7020' },
      processing: { bg: '#D4E5F5', c: '#1A5DAD' },
      shipped: { bg: '#E8F4FD', c: '#0E74C3' },
      delivered: { bg: '#D4EAD9', c: '#2D7A4F' },
      cancelled: { bg: '#FDE8E2', c: '#B5451B' },
    };
    return map[status] || { bg: '#eee', c: '#555' };
  };

  return (
    <div style={{ fontFamily: "'Jost',sans-serif" }}>
      <style>
        {
          "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap')\n@keyframes spin{to{transform:rotate(360deg)}}"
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
          My Orders
        </h1>
      </div>

      {/* Filter tabs */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          marginBottom: 28,
          background: '#fff',
          padding: 3,
          width: 'fit-content',
          border: '1px solid #E2DDD5',
        }}
      >
        {[
          'all',
          'pending',
          'processing',
          'shipped',
          'delivered',
          'cancelled',
        ].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '8px 18px',
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Jost',sans-serif",
              transition: 'all .2s',
              background: filter === s ? '#1C1C1C' : 'transparent',
              color: filter === s ? '#fff' : '#6B6B6B',
            }}
          >
            {s === 'all' ? 'All' : s}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div
            style={{
              width: 32,
              height: 32,
              border: '3px solid #E2DDD5',
              borderTop: '3px solid #C9A84C',
              borderRadius: '50%',
              animation: 'spin .8s linear infinite',
              margin: '0 auto',
            }}
          />
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            background: '#fff',
            padding: 48,
            textAlign: 'center',
            color: '#6B6B6B',
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: 28,
              marginBottom: 10,
            }}
          >
            No orders found
          </div>
          <p style={{ fontSize: 13 }}>
            Try a different filter or browse our collections.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {filtered.map(order => {
            const pill = pillStyle(order.status);
            const step = STATUS_STEPS.indexOf(order.status);
            return (
              <div
                key={order._id}
                style={{
                  background: '#fff',
                  padding: 28,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 20,
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: '#6B6B6B',
                        letterSpacing: 1,
                      }}
                    >
                      Order #{order._id?.slice(-8).toUpperCase()}
                    </div>
                    <div
                      style={{ fontSize: 13, color: '#6B6B6B', marginTop: 4 }}
                    >
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        padding: '4px 12px',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        background: pill.bg,
                        color: pill.c,
                      }}
                    >
                      {order.status}
                    </span>
                    <div
                      style={{ fontSize: 17, fontWeight: 700, marginTop: 6 }}
                    >
                      ${(order.totalAmount || 0).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                {order.status !== 'cancelled' && (
                  <div style={{ marginBottom: 20 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                      }}
                    >
                      {STATUS_STEPS.map((s, i) => (
                        <div
                          key={s}
                          style={{
                            fontSize: 9,
                            letterSpacing: 1,
                            textTransform: 'uppercase',
                            color: i <= step ? '#C9A84C' : '#aaa',
                            fontWeight: i <= step ? 700 : 400,
                          }}
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                    <div
                      style={{
                        height: 3,
                        background: '#E2DDD5',
                        borderRadius: 2,
                        position: 'relative',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          height: '100%',
                          background: '#C9A84C',
                          borderRadius: 2,
                          width: `${Math.max(0, step / (STATUS_STEPS.length - 1)) * 100}%`,
                          transition: 'width .5s',
                        }}
                      />
                    </div>
                  </div>
                )}

                {order.items?.length > 0 && (
                  <div
                    style={{
                      borderTop: '1px solid #f0ece4',
                      paddingTop: 16,
                      fontSize: 13,
                      color: '#6B6B6B',
                    }}
                  >
                    {order.items.map((it, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '4px 0',
                        }}
                      >
                        <span>
                          {it.name} × {it.quantity}
                        </span>
                        <span style={{ fontWeight: 600, color: '#1C1C1C' }}>
                          ${(it.price * it.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default UserOrders;
