// src/dashboard/user/UserProfile.jsx
import { useContext, useState } from 'react';
// import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';
// import { AuthContext } from '../../../AuthContext';
import { useAuth } from '../../../contexts/AuthProvider';

const UserProfile = () => {
  const { user, updateUserProfile, resetPassword } = useAuth();
  const [form, setForm] = useState({
    name: user?.displayName || '',
    photoURL: user?.photoURL || '',
  });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUserProfile(form.name, form.photoURL);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    try {
      await resetPassword(user.email);
      toast.success('Password reset email sent!');
    } catch {
      toast.error('Failed to send reset email');
    }
  };

  return (
    <div style={{ fontFamily: "'Jost',sans-serif" }}>
      <style>
        {
          "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600;700&display=swap')\n.pi:focus{border-color:#C9A84C!important;outline:none}"
        }
      </style>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#C9A84C',
            marginBottom: 8,
          }}
        >
          Account
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 'clamp(28px,4vw,44px)',
            fontWeight: 400,
          }}
        >
          My Profile
        </h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: 28,
          alignItems: 'start',
        }}
      >
        {/* Avatar card */}
        <div
          style={{
            background: '#fff',
            padding: 32,
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
            textAlign: 'center',
          }}
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                border: '3px solid #C9A84C',
                objectFit: 'cover',
                margin: '0 auto 16px',
              }}
            />
          ) : (
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#C9A84C,#9A7020)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
                fontWeight: 700,
                color: '#0D0D0D',
                margin: '0 auto 16px',
              }}
            >
              {(user?.displayName || user?.email || 'U')[0].toUpperCase()}
            </div>
          )}
          <div
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: 22,
              fontWeight: 500,
            }}
          >
            {user?.displayName || 'Client'}
          </div>
          <div style={{ fontSize: 12, color: '#6B6B6B', marginTop: 4 }}>
            {user?.email}
          </div>
          <div
            style={{
              display: 'inline-block',
              padding: '4px 14px',
              background: '#F5EED4',
              color: '#9A7020',
              fontSize: 9,
              letterSpacing: 2,
              textTransform: 'uppercase',
              fontWeight: 600,
              marginTop: 12,
            }}
          >
            Member
          </div>
          <div
            style={{
              borderTop: '1px solid #E2DDD5',
              marginTop: 20,
              paddingTop: 20,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: 1,
                color: '#6B6B6B',
                marginBottom: 4,
              }}
            >
              Member since
            </div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>
              {user?.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString(
                    'en-US',
                    { month: 'long', year: 'numeric' },
                  )
                : '—'}
            </div>
          </div>
        </div>

        {/* Edit form */}
        <div
          style={{
            background: '#fff',
            padding: 32,
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          }}
        >
          <h3
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: 26,
              fontWeight: 400,
              marginBottom: 24,
            }}
          >
            Edit Profile
          </h3>
          <form onSubmit={handleUpdate}>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                Display Name
              </label>
              <input
                className="pi"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1px solid #E2DDD5',
                  background: '#FAF8F3',
                  fontSize: 13,
                  fontFamily: "'Jost',sans-serif",
                  color: '#1C1C1C',
                }}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                Photo URL
              </label>
              <input
                className="pi"
                value={form.photoURL}
                onChange={e =>
                  setForm(f => ({ ...f, photoURL: e.target.value }))
                }
                placeholder="https://…"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1px solid #E2DDD5',
                  background: '#FAF8F3',
                  fontSize: 13,
                  fontFamily: "'Jost',sans-serif",
                  color: '#1C1C1C',
                }}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                Email
              </label>
              <input
                value={user?.email || ''}
                disabled
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1px solid #E2DDD5',
                  background: '#f5f5f5',
                  fontSize: 13,
                  fontFamily: "'Jost',sans-serif",
                  color: '#aaa',
                }}
              />
              <div style={{ fontSize: 11, color: '#aaa', marginTop: 5 }}>
                Email cannot be changed here.
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '13px 32px',
                background: '#C9A84C',
                color: '#0D0D0D',
                border: 'none',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2.5,
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
              }}
            >
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
          </form>

          <div
            style={{
              borderTop: '1px solid #E2DDD5',
              marginTop: 32,
              paddingTop: 28,
            }}
          >
            <h4
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: 22,
                fontWeight: 400,
                marginBottom: 8,
              }}
            >
              Password & Security
            </h4>
            <p style={{ fontSize: 13, color: '#6B6B6B', marginBottom: 16 }}>
              Send a password reset link to your email address.
            </p>
            <button
              onClick={handleResetPassword}
              style={{
                padding: '11px 28px',
                background: 'transparent',
                color: '#1C1C1C',
                border: '1px solid #1C1C1C',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 2,
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
              }}
            >
              Reset Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserProfile;
