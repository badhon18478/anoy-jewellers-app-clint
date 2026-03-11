import { useState, useEffect, useContext } from 'react';
// import { useAuth } from '../../context/AuthContext';
import { EmptyState, PageHeader, GoldLine } from '../../../components/Ui';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthProvider';
// import { AuthContext } from '../../../AuthContext';

export default function AdminUsers() {
  const { authAxios } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const ax = await authAxios();
      try {
        const r = await ax.get('/users');
        setUsers(r.data.data || []);
      } catch {
        setUsers([]);
        toast('Add GET /users route (admin only) in server.js', { icon: '⚠️' });
      }
      setLoading(false);
    })();
  }, []);

  const roleStyle = {
    admin: {
      bg: 'rgba(201,168,76,0.1)',
      color: '#C9A84C',
      border: 'rgba(201,168,76,0.2)',
    },
    customer: {
      bg: 'rgba(76,175,122,0.08)',
      color: '#4CAF7A',
      border: 'rgba(76,175,122,0.2)',
    },
  };

  return (
    <div>
      <PageHeader title="Users" desc={`${users.length} registered customers`} />

      {/* Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '2px',
          marginBottom: '24px',
        }}
      >
        {[
          ['Total', users.length, '#C9A84C'],
          ['Admins', users.filter(u => u.role === 'admin').length, '#E2C97E'],
          [
            'Customers',
            users.filter(u => u.role !== 'admin').length,
            '#4CAF7A',
          ],
        ].map(([label, val, color]) => (
          <div
            key={label}
            style={{
              background: '#111520',
              border: '1px solid #252B3B',
              padding: '20px 22px',
              display: 'flex',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: '3px',
                height: '36px',
                background: `linear-gradient(to bottom, ${color}, transparent)`,
              }}
            />
            <div>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '30px',
                  fontWeight: 600,
                  color,
                  lineHeight: 1,
                }}
              >
                {val}
              </p>
              <p
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#7A7D8A',
                  marginTop: '4px',
                }}
              >
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {loading ? (
        <div
          style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}
        >
          <div className="spinner" />
        </div>
      ) : users.length === 0 ? (
        <div>
          <EmptyState
            icon="◻"
            title="No users yet"
            desc="Customers will appear after they register"
          />
          <div
            style={{
              margin: '0 auto',
              maxWidth: '460px',
              padding: '14px 20px',
              border: '1px solid rgba(201,168,76,0.15)',
              background: 'rgba(201,168,76,0.04)',
              fontSize: '12px',
              color: '#C9A84C',
              textAlign: 'center',
            }}
          >
            Add{' '}
            <code style={{ background: 'rgba(0,0,0,.3)', padding: '2px 6px' }}>
              GET /users
            </code>{' '}
            (admin only) route in server.js to list users here.
          </div>
        </div>
      ) : (
        <div style={{ background: '#111520', border: '1px solid #252B3B' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr',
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
            <span>Customer</span>
            <span>Role</span>
            <span>Joined</span>
            <span>Provider</span>
          </div>
          {users.map((u, i) => {
            const rs = roleStyle[u.role === 'admin' ? 'admin' : 'customer'];
            return (
              <div
                key={u._id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr 1fr',
                  gap: '12px',
                  padding: '14px 20px',
                  borderBottom:
                    i < users.length - 1 ? '1px solid #252B3B' : 'none',
                  alignItems: 'center',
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #C9A84C, #9A7A2E)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#080A0E',
                      flexShrink: 0,
                      overflow: 'hidden',
                      border: '2px solid rgba(201,168,76,0.2)',
                    }}
                  >
                    {u.photo ? (
                      <img
                        src={u.photo}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    ) : (
                      (u.name?.[0] || u.email?.[0])?.toUpperCase()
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
                      {u.name || 'Anonymous'}
                    </p>
                    <p
                      style={{
                        fontSize: '11px',
                        color: '#7A7D8A',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {u.email}
                    </p>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    background: rs.bg,
                    color: rs.color,
                    border: `1px solid ${rs.border}`,
                    display: 'inline-block',
                  }}
                >
                  {u.role || 'customer'}
                </span>
                <span style={{ fontSize: '12px', color: '#7A7D8A' }}>
                  {u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString('en-BD')
                    : '—'}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    color: '#7A7D8A',
                    letterSpacing: '0.08em',
                  }}
                >
                  Email
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
