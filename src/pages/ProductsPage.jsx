import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ProductCard, EmptyState, GoldLine } from '../components/Ui';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CATS = [
  'All',
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bangles',
  'Wedding Jewellery',
  'Other',
];
const SORTS = [
  { value: '', label: 'Latest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name A–Z' },
];

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(
    searchParams.get('category') || 'All',
  );
  const [sort, setSort] = useState('');

  const fetch = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category !== 'All') params.set('category', category);
    if (sort) params.set('sort', sort);
    params.set('active', 'true');
    try {
      const res = await axios.get(`${API}/products?${params}`);
      setProducts(res.data.data || []);
    } catch {
      setProducts([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetch();
  }, [category, sort]);
  useEffect(() => {
    const c = searchParams.get('category');
    if (c) setCategory(c);
  }, []);

  return (
    <div>
      {/* Page Hero */}
      <div
        style={{
          background: 'linear-gradient(to bottom, #0E1118, #080A0E)',
          borderBottom: '1px solid rgba(201,168,76,0.1)',
          padding: 'clamp(40px, 7vw, 70px) clamp(20px, 6vw, 80px)',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontWeight: 500,
            fontSize: '11px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#C9A84C',
            marginBottom: '10px',
          }}
        >
          Anoy Jewellers
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px, 7vw, 64px)',
            fontWeight: 600,
            color: '#EDE8DD',
            lineHeight: 1.1,
            marginBottom: '16px',
          }}
        >
          Our Collections
        </h1>
        <GoldLine width={60} />
        <p
          style={{
            marginTop: '16px',
            fontSize: '14px',
            color: '#7A7D8A',
            maxWidth: '400px',
            margin: '16px auto 0',
          }}
        >
          {loading ? 'Loading...' : `${products.length} pieces available`}
        </p>
      </div>

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: 'clamp(24px, 5vw, 48px) clamp(20px, 5vw, 60px)',
        }}
      >
        {/* Filters */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '28px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          {/* Search */}
          <form
            onSubmit={e => {
              e.preventDefault();
              fetch();
            }}
            style={{
              flex: 1,
              minWidth: '220px',
              display: 'flex',
              gap: '0',
              border: '1px solid #252B3B',
            }}
          >
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search jewellery..."
              style={{
                flex: 1,
                background: '#111520',
                border: 'none',
                padding: '11px 16px',
                fontSize: '13px',
                color: '#EDE8DD',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                background: 'rgba(201,168,76,0.1)',
                border: 'none',
                padding: '11px 18px',
                cursor: 'pointer',
                color: '#C9A84C',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              Search
            </button>
          </form>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              background: '#111520',
              border: '1px solid #252B3B',
              padding: '11px 16px',
              fontSize: '13px',
              color: '#EDE8DD',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {SORTS.map(s => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Category tabs */}
        <div
          style={{
            display: 'flex',
            gap: '2px',
            flexWrap: 'wrap',
            marginBottom: '36px',
            borderBottom: '1px solid #252B3B',
            paddingBottom: '0',
          }}
        >
          {CATS.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '10px 18px',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                border: 'none',
                transition: 'all .2s',
                background: 'transparent',
                color: category === cat ? '#C9A84C' : '#7A7D8A',
                borderBottom:
                  category === cat
                    ? '2px solid #C9A84C'
                    : '2px solid transparent',
                marginBottom: '-1px',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '100px',
            }}
          >
            <div className="spinner" />
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            icon="💎"
            title="No pieces found"
            desc="Try a different category or search term"
          />
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '2px',
            }}
          >
            {products.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
