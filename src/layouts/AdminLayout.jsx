// src/layouts/AdminLayout.jsx
import { useContext, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import useAuth from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { AuthContext } from '../AuthContext';

const NAV = [
  { to: '/admin', label: 'Overview', icon: '▦', end: true },
  { to: '/admin/products', label: 'Products', icon: '💎' },
  { to: '/admin/orders', label: 'Orders', icon: '📦' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/gold-price', label: 'Gold Price', icon: '🪙' },
  { to: '/admin/reviews', label: 'Reviews', icon: '★' },
];

const AdminLayout = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logOut();
    toast.success('Signed out');
    navigate('/');
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        fontFamily: "'Jost',sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap');
        .ad-link { display:flex;align-items:center;gap:12px;padding:12px 20px;font-size:12px;letter-spacing:.8px;color:rgba(255,255,255,0.45);text-decoration:none;transition:all .25s;border-left:2px solid transparent;margin:2px 0; }
        .ad-link:hover { color:#fff;background:rgba(201,168,76,0.06);border-left-color:rgba(201,168,76,0.4); }
        .ad-link.active { color:#C9A84C;background:rgba(201,168,76,0.1);border-left-color:#C9A84C;font-weight:600; }
        .ad-card{background:#fff;padding:24px;box-shadow:0 2px 12px rgba(0,0,0,0.06);}
        @media(max-width:900px){.ad-sb{position:fixed;inset:0;z-index:999;transform:translateX(-100%);transition:transform .35s}.ad-sb.open{transform:translateX(0)}}
      `}</style>

      {/* Sidebar */}
      <div
        className={`ad-sb ${open ? 'open' : ''}`}
        style={{
          width: 256,
          background: '#0D0D0D',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: '24px 20px 18px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
            }}
            onClick={() => navigate('/')}
          >
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <polygon
                points="14,2 26,8 26,20 14,26 2,20 2,8"
                stroke="#C9A84C"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="14" cy="14" r="3" fill="#C9A84C" />
            </svg>
            <span
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: 20,
                color: '#C9A84C',
                letterSpacing: 2,
                fontWeight: 600,
              }}
            >
              AUREM
            </span>
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'rgba(201,168,76,0.5)',
              marginTop: 5,
              paddingLeft: 32,
            }}
          >
            Admin Panel
          </div>
        </div>

        {/* Admin badge */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg,#C9A84C,#9A7020)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
              color: '#0D0D0D',
              flexShrink: 0,
            }}
          >
            {(user?.displayName || user?.email || 'A')[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>
              {user?.displayName || 'Admin'}
            </div>
            <div
              style={{
                fontSize: 9,
                color: '#C9A84C',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                marginTop: 2,
              }}
            >
              Administrator
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 0' }}>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.18)',
              padding: '6px 20px',
              marginBottom: 6,
            }}
          >
            Management
          </div>
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} end={n.end} className="ad-link">
              <span style={{ fontSize: 15, width: 20, textAlign: 'center' }}>
                {n.icon}
              </span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div
          style={{
            padding: '14px 0',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <NavLink to="/dashboard" className="ad-link">
            <span>◎</span>
            <span>User Dashboard</span>
          </NavLink>
          <NavLink to="/" className="ad-link">
            <span>←</span>
            <span>Back to Store</span>
          </NavLink>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 20px',
              fontSize: 12,
              color: '#B5451B',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              letterSpacing: '.8px',
              fontFamily: "'Jost',sans-serif",
            }}
            onMouseEnter={e =>
              (e.currentTarget.style.background = 'rgba(181,69,27,0.1)')
            }
            onMouseLeave={e => (e.currentTarget.style.background = 'none')}
          >
            <span>⏻</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          background: '#F0EDE8',
          minHeight: '100vh',
          overflowX: 'hidden',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            background: '#fff',
            borderBottom: '1px solid #E2DDD5',
            padding: '0 32px',
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
          }}
        >
          <button
            onClick={() => setOpen(o => !o)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 20,
              color: '#1C1C1C',
              display: 'none',
            }}
            className="ad-menu-btn"
          >
            ☰
          </button>
          <div style={{ fontSize: 13, color: '#6B6B6B', fontWeight: 500 }}>
            Welcome back,{' '}
            <span style={{ color: '#1C1C1C', fontWeight: 600 }}>
              {user?.displayName || 'Admin'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ fontSize: 11, color: '#6B6B6B', letterSpacing: 0.5 }}>
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#2D7A4F',
              }}
              title="API Online"
            />
          </div>
        </div>
        <style>{`@media(max-width:900px){.ad-menu-btn{display:block!important}}`}</style>

        <div style={{ padding: '32px', maxWidth: 1300, margin: '0 auto' }}>
          <Outlet />
        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
          }}
        />
      )}
    </div>
  );
};

export default AdminLayout;
