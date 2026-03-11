// src/layouts/DashboardLayout.jsx
import { useContext, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import useAuth from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { AuthContext } from '../AuthContext';
import { useAuth } from '../contexts/AuthProvider';

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: '⊞' },
  { to: '/dashboard/orders', label: 'My Orders', icon: '📦' },
  { to: '/dashboard/wishlist', label: 'Wishlist', icon: '♥' },
  { to: '/dashboard/reviews', label: 'My Reviews', icon: '★' },
  { to: '/dashboard/profile', label: 'Profile', icon: '◎' },
];

const DashboardLayout = () => {
  const { user, logOut, isAdmin } = useAuth();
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
        .dash-nav-link { display:flex;align-items:center;gap:12px;padding:12px 20px;font-size:12px;letter-spacing:1px;color:rgba(255,255,255,0.5);text-decoration:none;transition:all .25s;border-left:2px solid transparent;margin:2px 0; }
        .dash-nav-link:hover { color:#fff;background:rgba(255,255,255,0.05);border-left-color:rgba(201,168,76,0.4); }
        .dash-nav-link.active { color:#C9A84C;background:rgba(201,168,76,0.08);border-left-color:#C9A84C;font-weight:600; }
        @keyframes fadeIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
        .dash-card{background:#fff;padding:28px;box-shadow:0 2px 12px rgba(0,0,0,0.06);}
        @media(max-width:900px){.dash-sidebar-wrap{position:fixed;inset:0;z-index:999;transform:translateX(-100%);transition:transform .35s}.dash-sidebar-wrap.open{transform:translateX(0)}}
      `}</style>

      {/* Sidebar */}
      <div
        className={`dash-sidebar-wrap ${open ? 'open' : ''}`}
        style={{
          width: 256,
          background: '#1C1C1C',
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
            padding: '28px 20px 20px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <div
            onClick={() => navigate('/')}
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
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
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)',
              marginTop: 6,
              paddingLeft: 32,
            }}
          >
            My Account
          </div>
        </div>

        {/* User info */}
        <div
          style={{
            padding: '20px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '2px solid #C9A84C',
                objectFit: 'cover',
              }}
            />
          ) : (
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: '#C9A84C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                fontWeight: 700,
                color: '#0D0D0D',
              }}
            >
              {(user?.displayName || user?.email || 'U')[0].toUpperCase()}
            </div>
          )}
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontSize: 13,
                color: '#fff',
                fontWeight: 600,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user?.displayName || 'User'}
            </div>
            <div
              style={{
                fontSize: 10,
                color: 'rgba(255,255,255,0.35)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user?.email}
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: '12px 0' }}>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.2)',
              padding: '8px 20px',
              marginBottom: 4,
            }}
          >
            Navigation
          </div>
          {NAV.map(n => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/dashboard'}
              className="dash-nav-link"
            >
              <span style={{ fontSize: 14 }}>{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}

          {isAdmin && (
            <>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.2)',
                  padding: '16px 20px 8px',
                  marginTop: 8,
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                Admin
              </div>
              <NavLink to="/admin" className="dash-nav-link">
                <span style={{ fontSize: 14 }}>⚡</span>
                <span>Admin Panel</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* Bottom */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <NavLink to="/" className="dash-nav-link" style={{ marginBottom: 4 }}>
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
              letterSpacing: 1,
              fontFamily: "'Jost',sans-serif",
              borderLeft: '2px solid transparent',
              transition: 'all .25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(181,69,27,0.08)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'none';
            }}
          >
            <span>⏻</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          flex: 1,
          background: '#F4F2EE',
          minHeight: '100vh',
          overflowX: 'hidden',
        }}
      >
        {/* Mobile topbar */}
        <div
          style={{
            display: 'none',
            padding: '14px 20px',
            background: '#1C1C1C',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
          className="mob-topbar"
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              color: '#C9A84C',
              fontSize: 20,
              letterSpacing: 2,
            }}
          >
            AUREM
          </span>
          <button
            onClick={() => setOpen(o => !o)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              fontSize: 22,
            }}
          >
            ☰
          </button>
        </div>
        <style>{`@media(max-width:900px){.mob-topbar{display:flex!important}}`}</style>

        <div style={{ padding: '36px 32px', maxWidth: 1200, margin: '0 auto' }}>
          <Outlet />
        </div>
      </div>

      {/* Mobile overlay */}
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

export default DashboardLayout;
