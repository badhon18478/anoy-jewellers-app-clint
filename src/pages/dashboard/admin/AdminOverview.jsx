import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
import { StatCard, PageHeader, GoldLine } from '../../../components/Ui';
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

export default function AdminOverview() {
  const { authAxios } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const ax = await authAxios();
      try {
        const [s, p] = await Promise.all([
          ax.get('/stats'),
          ax.get('/products'),
        ]);
        setStats(s.data.data);
        setRecent(p.data.data?.slice(0, 6) || []);
      } catch {}
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <PageHeader
        title="Dashboard Overview"
        desc="Anoy Jewellers — Admin Panel"
      />

      {loading ? (
        <div
          style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}
        >
          <div className="spinner" />
        </div>
      ) : (
        <>
          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '2px',
              marginBottom: '32px',
            }}
          >
            <StatCard
              label="Total Pieces"
              value={stats?.total}
              color="#C9A84C"
              icon="◇"
            />
            <StatCard
              label="Active Listings"
              value={stats?.active}
              color="#4CAF7A"
              icon="✦"
            />
            <StatCard
              label="Out of Stock"
              value={stats?.outOfStock}
              color="#D64545"
              icon="◈"
            />
            <StatCard
              label="Categories"
              value={stats?.categories}
              color="#E2C97E"
              icon="◻"
            />
          </div>

          {/* Quick Actions */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2px',
              marginBottom: '32px',
            }}
          >
            {[
              {
                to: '/admin/products/add',
                icon: '✦',
                label: 'Add New Piece',
                desc: 'List a new jewellery item',
                color: '#C9A84C',
              },
              {
                to: '/admin/products',
                icon: '◇',
                label: 'Manage Products',
                desc: 'Edit, delete, toggle status',
                color: '#4CAF7A',
              },
              {
                to: '/admin/users',
                icon: '◻',
                label: 'Manage Users',
                desc: 'View all customers',
                color: '#E2C97E',
              },
            ].map(a => (
              <Link
                key={a.to}
                to={a.to}
                style={{
                  background: '#111520',
                  border: '1px solid #252B3B',
                  padding: '22px',
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'flex-start',
                  transition: 'all .25s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = a.color;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#252B3B';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1px solid ${a.color}30`,
                    background: `${a.color}10`,
                    fontSize: '18px',
                    color: a.color,
                    flexShrink: 0,
                  }}
                >
                  {a.icon}
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#EDE8DD',
                      marginBottom: '4px',
                    }}
                  >
                    {a.label}
                  </p>
                  <p style={{ fontSize: '12px', color: '#7A7D8A' }}>{a.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Recent Products */}
          <div style={{ background: '#111520', border: '1px solid #252B3B' }}>
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid #252B3B',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#EDE8DD',
                }}
              >
                Recent Pieces
              </p>
              <Link
                to="/admin/products"
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                }}
              >
                View All →
              </Link>
            </div>
            {recent.length === 0 ? (
              <div
                style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: '#7A7D8A',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '18px',
                }}
              >
                No pieces added yet
              </div>
            ) : (
              recent.map((p, i) => (
                <div
                  key={p._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '14px 22px',
                    borderBottom:
                      i < recent.length - 1 ? '1px solid #252B3B' : 'none',
                    transition: 'background .2s',
                  }}
                  onMouseEnter={e =>
                    (e.currentTarget.style.background = '#181D2E')
                  }
                  onMouseLeave={e =>
                    (e.currentTarget.style.background = 'transparent')
                  }
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      background: '#0E1118',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      overflow: 'hidden',
                      fontSize: '16px',
                      border: '1px solid #252B3B',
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
                  <div style={{ flex: 1, minWidth: 0 }}>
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
                    <p style={{ fontSize: '11px', color: '#7A7D8A' }}>
                      {p.category}
                    </p>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '17px',
                      fontWeight: 600,
                      color: '#E2C97E',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ৳{Number(p.price).toLocaleString()}
                  </p>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                      border: '1px solid',
                      borderColor: p.stock === 0 ? '#4A4D5A' : '#4CAF7A',
                      color: p.stock === 0 ? '#4A4D5A' : '#4CAF7A',
                    }}
                  >
                    {p.stock === 0 ? 'Sold Out' : `${p.stock}`}
                  </span>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
