// src/dashboard/user/UserWishlist.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const UserWishlist = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get('/api/wishlist')
      .then(r => setItems(r.data))
      .catch(() => toast.error('Failed to load wishlist'))
      .finally(() => setLoading(false));
  }, []);

  const remove = async productId => {
    try {
      await axiosSecure.delete(`/api/wishlist/${productId}`);
      setItems(prev => prev.filter(it => it.productId !== productId));
      toast.success('Removed from wishlist');
    } catch {
      toast.error('Remove failed');
    }
  };

  const moveToCart = async item => {
    try {
      await axiosSecure.post('/api/cart', {
        productId: item.productId,
        quantity: 1,
      });
      await remove(item.productId);
      toast.success('Moved to cart!');
    } catch {
      toast.error('Failed');
    }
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
          My Wishlist
        </h1>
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
      ) : items.length === 0 ? (
        <div
          style={{
            background: '#fff',
            padding: 48,
            textAlign: 'center',
            color: '#6B6B6B',
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 16 }}>♡</div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: 28,
              marginBottom: 10,
            }}
          >
            Your wishlist is empty
          </div>
          <p style={{ fontSize: 13, marginBottom: 20 }}>
            Save pieces you love and return to them anytime.
          </p>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '12px 32px',
              background: '#C9A84C',
              color: '#0D0D0D',
              border: 'none',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 2,
              cursor: 'pointer',
              fontFamily: "'Jost',sans-serif",
            }}
          >
            Browse Collections
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
            gap: 24,
          }}
        >
          {items.map(item => (
            <div
              key={item._id}
              style={{
                background: '#fff',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                overflow: 'hidden',
                transition: 'transform .4s,box-shadow .4s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)';
              }}
            >
              <div
                style={{
                  height: 200,
                  background: '#F5F2ED',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
                onClick={() => navigate(`/products/${item.productId}`)}
              >
                <img
                  src={
                    item.imageUrl ||
                    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400'
                  }
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform .6s',
                  }}
                  onMouseEnter={e => (e.target.style.transform = 'scale(1.05)')}
                  onMouseLeave={e => (e.target.style.transform = 'scale(1)')}
                />
              </div>
              <div style={{ padding: '18px 18px 22px' }}>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontSize: 18,
                    fontWeight: 500,
                    color: '#1C1C1C',
                    marginBottom: 4,
                  }}
                >
                  {item.name || 'Jewelry Piece'}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#1C1C1C',
                    marginBottom: 14,
                  }}
                >
                  ${(item.price || 0).toLocaleString()}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => moveToCart(item)}
                    style={{
                      flex: 1,
                      padding: '9px',
                      background: '#C9A84C',
                      color: '#0D0D0D',
                      border: 'none',
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 2,
                      cursor: 'pointer',
                      fontFamily: "'Jost',sans-serif",
                    }}
                  >
                    Move to Cart
                  </button>
                  <button
                    onClick={() => remove(item.productId)}
                    style={{
                      width: 36,
                      height: 36,
                      border: '1px solid #E2DDD5',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: '#B5451B',
                      fontSize: 16,
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default UserWishlist;
