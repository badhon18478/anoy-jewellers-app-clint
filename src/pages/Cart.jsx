// src/pages/Cart.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAxiosSecure from '../hooks/useAxiosSecure';
import axios from 'axios';
import toast from 'react-hot-toast';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Cart = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [goldPrice, setGoldPrice] = useState(null);

  useEffect(() => {
    fetchCart();
    axios
      .get(`${BASE}/api/gold-price`)
      .then(r => setGoldPrice(r.data))
      .catch(() => {});
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const r = await axiosSecure.get('/api/cart');
      setItems(r.data);
    } catch {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQty = async (id, qty) => {
    try {
      await axiosSecure.patch(`/api/cart/${id}`, { quantity: qty });
      setItems(prev =>
        prev.map(it => (it._id === id ? { ...it, quantity: qty } : it)),
      );
    } catch {
      toast.error('Update failed');
    }
  };

  const removeItem = async id => {
    try {
      await axiosSecure.delete(`/api/cart/${id}`);
      setItems(prev => prev.filter(it => it._id !== id));
      toast.success('Item removed');
    } catch {
      toast.error('Remove failed');
    }
  };

  const clearCart = async () => {
    try {
      await axiosSecure.delete('/api/cart');
      setItems([]);
      toast.success('Cart cleared');
    } catch {
      toast.error('Clear failed');
    }
  };

  const subtotal = items.reduce(
    (s, it) => s + (it.price || 0) * (it.quantity || 1),
    0,
  );
  const shipping = subtotal >= 500 ? 0 : 45;
  const total = subtotal + shipping;

  if (loading)
    return (
      <div
        style={{
          paddingTop: 140,
          textAlign: 'center',
          fontFamily: "'Jost',sans-serif",
        }}
      >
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
        <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
      </div>
    );

  return (
    <div
      style={{
        paddingTop: 72,
        minHeight: '100vh',
        background: '#FAF8F3',
        fontFamily: "'Jost',sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 40px' }}>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 'clamp(36px,5vw,60px)',
            fontWeight: 300,
            marginBottom: 8,
          }}
        >
          Shopping Cart
        </h1>
        <div
          style={{
            width: 48,
            height: 2,
            background: '#C9A84C',
            marginBottom: 40,
          }}
        />

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🛍️</div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: 32,
                marginBottom: 12,
              }}
            >
              Your cart is empty
            </h2>
            <p style={{ fontSize: 14, color: '#6B6B6B', marginBottom: 28 }}>
              Discover our collections and find your perfect piece.
            </p>
            <button
              onClick={() => navigate('/products')}
              style={{
                padding: '13px 36px',
                background: '#C9A84C',
                color: '#0D0D0D',
                border: 'none',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2.5,
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
              }}
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 340px',
              gap: 40,
              alignItems: 'start',
            }}
          >
            {/* Items */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                }}
              >
                <span style={{ fontSize: 13, color: '#6B6B6B' }}>
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
                <button
                  onClick={clearCart}
                  style={{
                    fontSize: 11,
                    color: '#B5451B',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    letterSpacing: 1,
                    fontFamily: "'Jost',sans-serif",
                  }}
                >
                  Clear All
                </button>
              </div>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                {items.map(item => (
                  <div
                    key={item._id}
                    style={{
                      background: '#fff',
                      padding: 20,
                      display: 'flex',
                      gap: 20,
                      alignItems: 'center',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                    }}
                  >
                    <div
                      style={{
                        width: 90,
                        height: 90,
                        flexShrink: 0,
                        overflow: 'hidden',
                        background: '#F5F2ED',
                      }}
                    >
                      <img
                        src={
                          item.imageUrl ||
                          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=200'
                        }
                        alt={item.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond',serif",
                          fontSize: 20,
                          fontWeight: 500,
                          color: '#1C1C1C',
                        }}
                      >
                        {item.name || 'Jewelry Item'}
                      </div>
                      {item.size && (
                        <div
                          style={{
                            fontSize: 11,
                            color: '#6B6B6B',
                            marginTop: 3,
                          }}
                        >
                          Size: {item.size}
                        </div>
                      )}
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: '#1C1C1C',
                          marginTop: 6,
                        }}
                      >
                        ${(item.price || 0).toLocaleString()}
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid #E2DDD5',
                      }}
                    >
                      <button
                        onClick={() =>
                          updateQty(
                            item._id,
                            Math.max(1, (item.quantity || 1) - 1),
                          )
                        }
                        style={{
                          width: 36,
                          height: 36,
                          border: 'none',
                          background: 'transparent',
                          fontSize: 16,
                          cursor: 'pointer',
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          width: 36,
                          textAlign: 'center',
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                      >
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          updateQty(item._id, (item.quantity || 1) + 1)
                        }
                        style={{
                          width: 36,
                          height: 36,
                          border: 'none',
                          background: 'transparent',
                          fontSize: 16,
                          cursor: 'pointer',
                        }}
                      >
                        +
                      </button>
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 16,
                        minWidth: 80,
                        textAlign: 'right',
                      }}
                    >
                      $
                      {(
                        (item.price || 0) * (item.quantity || 1)
                      ).toLocaleString()}
                    </div>
                    <button
                      onClick={() => removeItem(item._id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#aaa',
                        fontSize: 18,
                        padding: 4,
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div
              style={{
                background: '#fff',
                padding: 28,
                boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                position: 'sticky',
                top: 100,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: 26,
                  fontWeight: 400,
                  marginBottom: 20,
                }}
              >
                Order Summary
              </h3>
              {goldPrice?.pricePerGram > 0 && (
                <div
                  style={{
                    background: '#FAF8F3',
                    padding: '10px 14px',
                    marginBottom: 20,
                    borderLeft: '2px solid #C9A84C',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: '#6B6B6B' }}>Live Gold</span>
                  <span style={{ fontWeight: 600, color: '#C9A84C' }}>
                    ${goldPrice.pricePerGram?.toFixed(2)}/g
                  </span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 20,
                  borderBottom: '1px solid #E2DDD5',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    color: '#6B6B6B',
                  }}
                >
                  <span>Subtotal</span>
                  <span style={{ fontWeight: 600, color: '#1C1C1C' }}>
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    color: '#6B6B6B',
                  }}
                >
                  <span>Shipping</span>
                  <span
                    style={{
                      fontWeight: 600,
                      color: shipping === 0 ? '#2D7A4F' : '#1C1C1C',
                    }}
                  >
                    {shipping === 0 ? 'Free' : `$${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <div
                    style={{
                      fontSize: 11,
                      color: '#C9A84C',
                      textAlign: 'right',
                    }}
                  >
                    Free shipping on orders over $500
                  </div>
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 24,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontSize: 22,
                    fontWeight: 500,
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  ${total.toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => toast.success('Checkout coming soon!')}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: '#C9A84C',
                  color: '#0D0D0D',
                  border: 'none',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2.5,
                  cursor: 'pointer',
                  fontFamily: "'Jost',sans-serif",
                  marginBottom: 12,
                }}
              >
                Proceed to Checkout
              </button>
              <button
                onClick={() => navigate('/products')}
                style={{
                  width: '100%',
                  padding: '13px',
                  background: 'transparent',
                  color: '#1C1C1C',
                  border: '1px solid #1C1C1C',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 2,
                  cursor: 'pointer',
                  fontFamily: "'Jost',sans-serif",
                }}
              >
                Continue Shopping
              </button>
              <div
                style={{
                  marginTop: 20,
                  display: 'flex',
                  gap: 6,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {['VISA', 'MC', 'AMEX', 'PayPal'].map(c => (
                  <div
                    key={c}
                    style={{
                      padding: '3px 8px',
                      border: '1px solid #E2DDD5',
                      fontSize: 9,
                      color: '#aaa',
                      letterSpacing: 0.5,
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Cart;
