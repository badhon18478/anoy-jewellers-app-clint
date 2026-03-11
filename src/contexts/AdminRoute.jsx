// src/routes/AdminRoute.jsx
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
// import useAuth from '../hooks/useAuth';

const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useContext(AuthContext);

  if (loading)
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--charcoal)',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 40,
              height: 40,
              border: '2px solid rgba(201,168,76,0.3)',
              borderTop: '2px solid var(--gold)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto 16px',
            }}
          />
          <div className="serif" style={{ fontSize: 20, color: 'var(--gold)' }}>
            AUREM
          </div>
        </div>
      </div>
    );

  if (!user || !isAdmin) return <Navigate to="/" replace />;
  return children;
};

export default AdminRoute;
