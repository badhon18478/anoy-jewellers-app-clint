import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { GoldLine, Btn } from '../components/UI';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const catEmoji = {
  Rings: '💍',
  Necklaces: '📿',
  Earrings: '✨',
  Bracelets: '💎',
  Bangles: '🌙',
  'Wedding Jewellery': '👑',
  Other: '💫',
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/products/${id}`)
      .then(r => setProduct(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  if (!product)
    return (
      <div style={{ textAlign: 'center', padding: '120px 32px' }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '28px',
            color: '#7A7D8A',
            marginBottom: '20px',
          }}
        >
          Piece not found
        </p>
        <Btn onClick={() => navigate('/products')}>Back to Collections</Btn>
      </div>
    );

  const stockColor =
    product.stock === 0 ? '#4A4D5A' : product.stock < 5 ? '#C9A84C' : '#4CAF7A';
  const stockLabel =
    product.stock === 0
      ? 'Sold Out'
      : product.stock < 5
        ? `Only ${product.stock} Remaining`
        : 'In Stock';

  return (
    <div>
      {/* Breadcrumb */}
      <div
        style={{
          background: '#0E1118',
          borderBottom: '1px solid #252B3B',
          padding: '14px clamp(20px, 6vw, 80px)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        {[
          ['Home', '/'],
          ['Collections', '/products'],
          [product.category, `/products?category=${product.category}`],
        ].map(([label, to], i, arr) => (
          <span
            key={label}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Link
              to={to}
              style={{ color: '#7A7D8A', transition: 'color .2s' }}
              onMouseEnter={e => (e.target.style.color = '#C9A84C')}
              onMouseLeave={e => (e.target.style.color = '#7A7D8A')}
            >
              {label}
            </Link>
            {i < arr.length - 1 && <span style={{ color: '#4A4D5A' }}>·</span>}
          </span>
        ))}
        <span style={{ color: '#4A4D5A' }}>·</span>
        <span style={{ color: '#E2C97E' }}>{product.name}</span>
      </div>

      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: 'clamp(32px, 6vw, 64px) clamp(20px, 5vw, 60px)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '60px',
          }}
        >
          {/* Image */}
          <div>
            <div
              style={{
                background: '#0E1118',
                border: '1px solid #252B3B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '440px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {product.image ? (
                <img
                  src={`${API}${product.image}`}
                  alt={product.name}
                  style={{ width: '100%', height: '440px', objectFit: 'cover' }}
                />
              ) : (
                <span style={{ fontSize: '100px', opacity: 0.2 }}>
                  {catEmoji[product.category] || '💎'}
                </span>
              )}
              {!product.isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(214,69,69,0.9)',
                    padding: '4px 12px',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                  }}
                >
                  Unavailable
                </div>
              )}
            </div>
            {/* Cert badges */}
            <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
              {['BIS Hallmarked', 'Certified', 'Authentic'].map(badge => (
                <div
                  key={badge}
                  style={{
                    flex: 1,
                    background: '#0E1118',
                    border: '1px solid #252B3B',
                    padding: '10px',
                    textAlign: 'center',
                    fontSize: '10px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#C9A84C',
                  }}
                >
                  ✦ {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p
              style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                marginBottom: '12px',
              }}
            >
              {product.category}
            </p>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(28px, 5vw, 44px)',
                fontWeight: 600,
                color: '#EDE8DD',
                lineHeight: 1.15,
                marginBottom: '16px',
              }}
            >
              {product.name}
            </h1>
            <GoldLine width={50} center={false} />

            {/* Price */}
            <div
              style={{
                margin: '24px 0',
                display: 'flex',
                alignItems: 'baseline',
                gap: '12px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(32px, 5vw, 44px)',
                  fontWeight: 600,
                  color: '#E2C97E',
                }}
              >
                ৳{Number(product.price).toLocaleString()}
              </span>
            </div>

            {/* Stock */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 16px',
                border: `1px solid ${stockColor}`,
                marginBottom: '28px',
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: stockColor,
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: stockColor,
                }}
              >
                {stockLabel}
              </span>
            </div>

            <p
              style={{
                fontSize: '15px',
                color: '#7A7D8A',
                lineHeight: 1.9,
                marginBottom: '32px',
                fontWeight: 300,
              }}
            >
              {product.description}
            </p>

            {/* Details table */}
            <div style={{ border: '1px solid #252B3B', marginBottom: '32px' }}>
              {[
                ['Category', product.category],
                ['Stock', product.stock],
                ['Metal Type', 'Gold'],
                ['Purity', '22 Karat'],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    padding: '12px 16px',
                    borderBottom: i < 3 ? '1px solid #252B3B' : 'none',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#7A7D8A',
                      minWidth: '120px',
                    }}
                  >
                    {k}
                  </span>
                  <span style={{ fontSize: '13px', color: '#EDE8DD' }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Btn
                disabled={product.stock === 0}
                style={{ flex: 1, padding: '14px', fontSize: '11px' }}
              >
                {product.stock === 0 ? 'Sold Out' : '◈ Add to Cart'}
              </Btn>
              <Btn
                variant="outline"
                style={{ flex: 1, padding: '14px', fontSize: '11px' }}
              >
                ♡ Wishlist
              </Btn>
            </div>
            <button
              onClick={() => navigate('/products')}
              style={{
                marginTop: '14px',
                background: 'none',
                border: 'none',
                color: '#7A7D8A',
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
              onMouseLeave={e => (e.currentTarget.style.color = '#7A7D8A')}
            >
              ← Back to Collections
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
