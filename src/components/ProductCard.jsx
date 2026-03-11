// src/components/shared/ProductCard.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Stars = ({ rating }) => (
  <div style={{ display: 'flex', gap: 2 }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} width="11" height="11" viewBox="0 0 24 24"
        fill={s <= Math.round(rating) ? 'var(--gold)' : 'none'}
        stroke="var(--gold)" strokeWidth="1.5">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ))}
  </div>
);

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [hovered, setHovered] = useState(false);
  const [wished, setWished]   = useState(false);

  const handleWish = (e) => {
    e.preventDefault();
    setWished(!wished);
    onAddToWishlist?.(product);
  };

  const badgeColor = {
    Sale: '#B5451B', New: 'var(--charcoal)', Bestseller: 'var(--gold)',
  };

  return (
    <div
      className="card-hover reveal"
      style={{ background: '#fff', cursor: 'pointer' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link to={`/products/${product._id || product.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '110%' }}>
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.7s ease' }}
          />
          {/* Badge */}
          {product.badge && (
            <div style={{ position: 'absolute', top: 16, left: 16, background: badgeColor[product.badge] || 'var(--gold)', color: '#fff', fontSize: 9, letterSpacing: 2, fontWeight: 600, textTransform: 'uppercase', padding: '5px 10px' }}>
              {product.badge}
            </div>
          )}
          {/* Wishlist */}
          <button onClick={handleWish}
            style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', transition: 'transform 0.25s' }}>
            <Icon name="heart" size={16} stroke={wished ? '#B5451B' : 'var(--gray)'} fill={wished ? '#B5451B' : 'none'} />
          </button>
          {/* View overlay */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'var(--charcoal)', color: '#fff', transform: hovered ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.35s ease', textAlign: 'center', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600 }}>
            View Details
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '20px 16px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <div className="serif" style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.3, color: 'var(--charcoal)' }}>
              {product.name}
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--charcoal)' }}>
                ${product.price.toLocaleString()}
              </div>
              {product.originalPrice && (
                <div style={{ fontSize: 12, color: 'var(--gray)', textDecoration: 'line-through' }}>
                  ${product.originalPrice.toLocaleString()}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <Stars rating={product.rating} />
            <span style={{ fontSize: 11, color: 'var(--gray)' }}>({product.reviews})</span>
          </div>
          <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gray)', marginTop: 6 }}>
            {product.category}
          </div>
        </div>
      </Link>

      {/* Add to cart */}
      {onAddToCart && (
        <div style={{ padding: '0 16px 16px' }}>
          <button className="btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: 10 }}
            onClick={(e) => { e.preventDefault(); onAddToCart(product); }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="bag" size={14} stroke="var(--ink)" /> Add to Cart
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
