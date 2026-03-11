// src/components/shared/Carousel.jsx
import { useState, useEffect, useCallback } from 'react';
import ProductCard from './ProductCard';
import Icon from './Icon';

const Carousel = ({ products = [], onAddToCart, onAddToWishlist, visibleCount = 3 }) => {
  const [idx, setIdx]     = useState(0);
  const total             = products.length;

  const go = useCallback((dir) => {
    setIdx((prev) => (prev + dir + total) % total);
  }, [total]);

  useEffect(() => {
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [go]);

  if (!products.length) return null;

  const visible = Array.from({ length: Math.min(visibleCount, total) }, (_, i) => (idx + i) % total);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.min(visibleCount, total)}, 1fr)`,
        gap: 24,
      }}>
        {visible.map((vi, i) => (
          <div key={`${vi}-${idx}`} style={{ animation: `fadeIn 0.5s ease ${i * 0.1}s both` }}>
            <ProductCard
              product={products[vi]}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
            />
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button onClick={() => go(-1)} style={{ position: 'absolute', top: '40%', left: -24, transform: 'translateY(-50%)', width: 48, height: 48, background: 'var(--white)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-md)', zIndex: 2 }}>
        <Icon name="arrowL" size={18} stroke="var(--charcoal)" />
      </button>
      <button onClick={() => go(1)} style={{ position: 'absolute', top: '40%', right: -24, transform: 'translateY(-50%)', width: 48, height: 48, background: 'var(--white)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-md)', zIndex: 2 }}>
        <Icon name="arrow" size={18} stroke="var(--charcoal)" />
      </button>

      {/* Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
        {Array.from({ length: total }).map((_, i) => (
          <button key={i} onClick={() => setIdx(i)}
            style={{ width: i === idx ? 28 : 8, height: 8, background: i === idx ? 'var(--gold)' : 'var(--gray-light)', borderRadius: 4, border: 'none', cursor: 'pointer', transition: 'all 0.35s ease', padding: 0 }} />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
