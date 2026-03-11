// src/dashboard/admin/AdminLayout.jsx
import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../../components/Icon';
import { useAuth } from '../../../contexts/AuthProvider';
// import useAuth from '../../../contexts';

const NAV = [
  { label: 'Overview', path: '/admin', icon: 'dashboard' },
  { label: 'Products', path: '/admin/products', icon: 'box' },
  { label: 'Orders', path: '/admin/orders', icon: 'orders' },
  { label: 'Users', path: '/admin/users', icon: 'users' },
  { label: 'Gold Price', path: '/admin/gold-price', icon: 'gold' },
  { label: 'Reviews', path: '/admin/reviews', icon: 'review' },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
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
      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div
          style={{
            padding: '28px 24px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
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
                fontWeight: 600,
                color: 'var(--gold)',
                letterSpacing: 1,
              }}
            >
              AUREM
            </span>
          </Link>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)',
              marginTop: 6,
            }}
          >
            Admin Panel
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '20px 12px', overflowY: 'auto' }}>
          {NAV.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  marginBottom: 4,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  background: active ? 'rgba(201,168,76,0.15)' : 'transparent',
                  borderLeft: active
                    ? '3px solid var(--gold)'
                    : '3px solid transparent',
                  color: active ? 'var(--gold)' : 'rgba(255,255,255,0.55)',
                  borderRadius: '0 4px 4px 0',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.color = '#fff';
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                  }
                }}
              >
                <Icon name={item.icon} size={17} stroke="currentColor" />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: active ? 600 : 400,
                    letterSpacing: 0.5,
                  }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* User info + logout */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <img
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${user?.displayName}&background=C9A84C&color=fff`
              }
              alt="avatar"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--gold)',
              }}
            />
            <div>
              <div style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>
                {user?.displayName || 'Admin'}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: 'rgba(255,255,255,0.4)',
                  letterSpacing: 0.5,
                }}
              >
                Administrator
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.4)',
              fontSize: 11,
              letterSpacing: 1,
              cursor: 'pointer',
              transition: 'color 0.2s',
              padding: 0,
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#B5451B')}
            onMouseLeave={e =>
              (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')
            }
          >
            <Icon name="logout" size={15} stroke="currentColor" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="dash-content" style={{ flex: 1 }}>
        {/* Top bar */}
        <div
          style={{
            height: 64,
            background: '#fff',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            position: 'sticky',
            top: 0,
            zIndex: 50,
          }}
        >
          <button
            className="show-mob"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--charcoal)',
              padding: 0,
            }}
          >
            <Icon name="menu" size={22} />
          </button>
          <div style={{ fontSize: 12, color: 'var(--gray)', letterSpacing: 1 }}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <Link
            to="/"
            style={{
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: 'var(--gold)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Icon
              name="arrow"
              size={14}
              stroke="var(--gold)"
              style={{ transform: 'rotate(180deg)' }}
            />{' '}
            Back to Site
          </Link>
        </div>

        {/* Page content */}
        <div style={{ padding: 32 }}>
          <Outlet />
        </div>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99,
          }}
        />
      )}
    </div>
  );
};

export default AdminLayout;
