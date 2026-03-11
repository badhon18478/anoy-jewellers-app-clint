import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
import { Btn, EmptyState, PageHeader } from '../../../components/Ui';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthProvider';
// import { AuthContext } from '../../../AuthContext';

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

export default function AdminProducts() {
  const { authAxios } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState('');

  const load = async () => {
    setLoading(true);
    const ax = await authAxios();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category !== 'All') params.set('category', category);
    try {
      const res = await ax.get(`/products?${params}`);
      setProducts(res.data.data || []);
    } catch {
      toast.error('Failed to load');
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [category]);

  const handleToggle = async id => {
    const ax = await authAxios();
    try {
      const r = await ax.patch(`/products/${id}/toggle`);
      toast.success(r.data.message);
      load();
    } catch {
      toast.error('Toggle failed');
    }
  };

  const handleDelete = async () => {
    const ax = await authAxios();
    try {
      await ax.delete(`/products/${deleteId}`);
      toast.success('Piece deleted');
      setDeleteId(null);
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <PageHeader
        title="Products"
        desc={`${products.length} jewellery pieces`}
        action={
          <Link to="/admin/products/add">
            <Btn>✦ Add New Piece</Btn>
          </Link>
        }
      />

      {/* Toolbar */}
      <div
        style={{
          display: 'flex',
          gap: '2px',
          marginBottom: '20px',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: '200px',
            display: 'flex',
            border: '1px solid #252B3B',
            background: '#111520',
          }}
        >
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && load()}
            placeholder="Search pieces..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              padding: '11px 16px',
              fontSize: '13px',
              color: '#EDE8DD',
              outline: 'none',
            }}
          />
          <button
            onClick={load}
            style={{
              background: 'rgba(201,168,76,0.08)',
              border: 'none',
              padding: '0 18px',
              color: '#C9A84C',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '0.1em',
            }}
          >
            Search
          </button>
        </div>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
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
          {CATS.map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <Btn
          variant="ghost"
          onClick={load}
          style={{ padding: '11px 18px', fontSize: '11px' }}
        >
          ⟳ Refresh
        </Btn>
      </div>

      {loading ? (
        <div
          style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}
        >
          <div className="spinner" />
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          icon="💎"
          title="No pieces found"
          desc="Add your first jewellery piece!"
        />
      ) : (
        <div style={{ background: '#111520', border: '1px solid #252B3B' }}>
          {/* Table header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 70px 110px 1fr',
              gap: '12px',
              padding: '12px 20px',
              borderBottom: '1px solid #252B3B',
              fontSize: '9px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: '#7A7D8A',
            }}
          >
            <span>Piece</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {products.map((p, i) => (
            <div
              key={p._id}
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 70px 110px 1fr',
                gap: '12px',
                padding: '14px 20px',
                borderBottom:
                  i < products.length - 1 ? '1px solid #252B3B' : 'none',
                alignItems: 'center',
                transition: 'background .2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#181D2E')}
              onMouseLeave={e =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    background: '#0E1118',
                    border: '1px solid #252B3B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    overflow: 'hidden',
                    fontSize: '14px',
                  }}
                >
                  {p.image ? (
                    <img
                      src={`${API}${p.image}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    catEmoji[p.category] || '💎'
                  )}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#EDE8DD',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {p.name}
                  </p>
                  <p style={{ fontSize: '10px', color: '#7A7D8A' }}>
                    {p._id.slice(-8)}
                  </p>
                </div>
              </div>

              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '3px 8px',
                  border: '1px solid rgba(201,168,76,0.2)',
                  color: '#C9A84C',
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                }}
              >
                {p.category}
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#E2C97E',
                }}
              >
                ৳{Number(p.price).toLocaleString()}
              </span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color:
                    p.stock === 0
                      ? '#D64545'
                      : p.stock < 5
                        ? '#C9A84C'
                        : '#4CAF7A',
                }}
              >
                {p.stock}
              </span>

              <button
                onClick={() => handleToggle(p._id)}
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '5px 10px',
                  border: '1px solid',
                  cursor: 'pointer',
                  background: 'transparent',
                  borderColor: p.isActive
                    ? 'rgba(76,175,122,0.3)'
                    : 'rgba(74,77,90,0.5)',
                  color: p.isActive ? '#4CAF7A' : '#7A7D8A',
                  whiteSpace: 'nowrap',
                  transition: 'all .2s',
                }}
              >
                {p.isActive ? '✦ Active' : '○ Hidden'}
              </button>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => navigate(`/admin/products/edit/${p._id}`)}
                  style={{
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: 'transparent',
                    border: '1px solid #252B3B',
                    color: '#7A7D8A',
                    cursor: 'pointer',
                    transition: 'all .2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#C9A84C';
                    e.currentTarget.style.color = '#C9A84C';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#252B3B';
                    e.currentTarget.style.color = '#7A7D8A';
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setDeleteId(p._id);
                    setDeleteName(p.name);
                  }}
                  style={{
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 500,
                    background: 'rgba(214,69,69,0.06)',
                    border: '1px solid rgba(214,69,69,0.2)',
                    color: '#D64545',
                    cursor: 'pointer',
                  }}
                >
                  Del
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(6px)',
            zIndex: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              background: '#111520',
              border: '1px solid rgba(201,168,76,0.2)',
              padding: '40px',
              maxWidth: '360px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#D64545',
                marginBottom: '16px',
              }}
            >
              Delete Piece
            </p>
            <div
              style={{
                width: '1px',
                height: '24px',
                background: 'linear-gradient(to bottom, #D64545, transparent)',
                margin: '0 auto 16px',
              }}
            />
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '22px',
                fontWeight: 600,
                color: '#EDE8DD',
                marginBottom: '10px',
              }}
            >
              {deleteName}
            </p>
            <p
              style={{
                fontSize: '13px',
                color: '#7A7D8A',
                marginBottom: '28px',
                lineHeight: 1.7,
              }}
            >
              This action is permanent and cannot be undone.
            </p>
            <div
              style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}
            >
              <Btn
                variant="ghost"
                onClick={() => setDeleteId(null)}
                style={{ fontSize: '11px' }}
              >
                Cancel
              </Btn>
              <Btn
                variant="danger"
                onClick={handleDelete}
                style={{ fontSize: '11px' }}
              >
                Delete
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
