// src/dashboard/admin/AdminGoldPrice.jsx
import { useState, useEffect, useContext } from 'react';
import Icon from '../../../components/Icon';
// import useAuth from '../../hooks/useAuth';
import axios from 'axios';
// import { AuthContext } from '../../../AuthContext';
import { useAuth } from '../../../contexts/AuthProvider';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Demo history data
const DEMO_HISTORY = Array.from({ length: 14 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (13 - i));
  const base = 2420 + Math.sin(i * 0.5) * 60 + (Math.random() - 0.5) * 40;
  return {
    _id: `demo-${i}`,
    pricePerOz: parseFloat(base.toFixed(2)),
    pricePerGram: parseFloat((base / 31.1035).toFixed(2)),
    currency: 'USD',
    date: date.toISOString(),
    updatedBy: 'admin@aurem.com',
    note: i === 13 ? 'Market open' : '',
  };
});

const AdminGoldPrice = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    pricePerOz: '',
    pricePerGram: '',
    currency: 'USD',
    note: '',
  });

  useEffect(() => {
    fetchHistory();
  }, []);

  // Auto-calculate per gram when oz changes
  const handleOzChange = val => {
    const oz = parseFloat(val);
    setForm(f => ({
      ...f,
      pricePerOz: val,
      pricePerGram: oz ? (oz / 31.1035).toFixed(2) : '',
    }));
  };
  const handleGramChange = val => {
    const g = parseFloat(val);
    setForm(f => ({
      ...f,
      pricePerGram: val,
      pricePerOz: g ? (g * 31.1035).toFixed(2) : '',
    }));
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await axios.get(`${BASE}/api/gold-price/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data.length ? res.data : DEMO_HISTORY);
    } catch {
      setHistory(DEMO_HISTORY);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.pricePerOz || !form.pricePerGram) {
      setError('Please enter both prices.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const token = await user.getIdToken();
      await axios.post(
        `${BASE}/api/gold-price`,
        {
          pricePerOz: parseFloat(form.pricePerOz),
          pricePerGram: parseFloat(form.pricePerGram),
          currency: form.currency,
          note: form.note,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setSaved(true);
      setForm({ pricePerOz: '', pricePerGram: '', currency: 'USD', note: '' });
      fetchHistory();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // Demo mode — add to local history
      const entry = {
        _id: Date.now().toString(),
        pricePerOz: parseFloat(form.pricePerOz),
        pricePerGram: parseFloat(form.pricePerGram),
        currency: form.currency,
        note: form.note,
        date: new Date().toISOString(),
        updatedBy: user.email,
      };
      setHistory(prev => [entry, ...prev]);
      setSaved(true);
      setForm({ pricePerOz: '', pricePerGram: '', currency: 'USD', note: '' });
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const latest = history[0];

  // Simple sparkline SVG from history data
  const SparkLine = ({ data }) => {
    if (!data.length) return null;
    const vals = data.map(d => d.pricePerOz).reverse();
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min || 1;
    const W = 280,
      H = 60;
    const pts = vals
      .map(
        (v, i) =>
          `${(i / (vals.length - 1)) * W},${H - ((v - min) / range) * H}`,
      )
      .join(' ');
    const trend = vals[vals.length - 1] > vals[0];
    return (
      <svg width={W} height={H} style={{ display: 'block' }}>
        <polyline
          points={pts}
          fill="none"
          stroke={trend ? '#2D7A4F' : '#B5451B'}
          strokeWidth="2"
        />
        {vals.map((v, i) => (
          <circle
            key={i}
            cx={(i / (vals.length - 1)) * W}
            cy={H - ((v - min) / range) * H}
            r="2.5"
            fill={trend ? '#2D7A4F' : '#B5451B'}
          />
        ))}
      </svg>
    );
  };

  return (
    <div>
      <div style={{ marginBottom: 36 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: 8,
          }}
        >
          Market Data
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 40,
            fontWeight: 400,
            color: 'var(--charcoal)',
          }}
        >
          Gold Price Management
        </h1>
        <p style={{ fontSize: 13, color: 'var(--gray)', marginTop: 6 }}>
          Update daily gold prices. These are used for product pricing
          calculations.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: 28,
          marginBottom: 36,
        }}
      >
        {/* Current price card */}
        <div style={{ background: 'var(--charcoal)', padding: 32 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: 20,
            }}
          >
            Current Gold Price
          </div>
          {latest ? (
            <>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: 52,
                  color: 'var(--gold)',
                  fontWeight: 600,
                  lineHeight: 1,
                }}
              >
                ${latest.pricePerOz.toFixed(2)}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.5)',
                  marginTop: 8,
                }}
              >
                per troy ounce · {latest.currency}
              </div>
              <div
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  marginTop: 20,
                  paddingTop: 20,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: 1,
                    }}
                  >
                    Per Gram
                  </span>
                  <span
                    style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}
                  >
                    ${latest.pricePerGram.toFixed(2)}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: 1,
                    }}
                  >
                    Last Updated
                  </span>
                  <span
                    style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}
                  >
                    {new Date(latest.date).toLocaleDateString()}
                  </span>
                </div>
                {latest.note && (
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--gold)',
                      background: 'rgba(201,168,76,0.1)',
                      padding: '6px 10px',
                      marginTop: 10,
                    }}
                  >
                    Note: {latest.note}
                  </div>
                )}
              </div>
              <div style={{ marginTop: 24 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    color: 'rgba(255,255,255,0.3)',
                    marginBottom: 12,
                  }}
                >
                  14-DAY TREND
                </div>
                <SparkLine data={history.slice(0, 14)} />
              </div>
            </>
          ) : (
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
              No price set yet.
            </div>
          )}
        </div>

        {/* Update form */}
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
              marginBottom: 8,
            }}
          >
            Update Gold Price
          </h3>
          <p style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 28 }}>
            Enter today's gold market price. Per gram is auto-calculated from
            per oz.
          </p>

          {saved && (
            <div
              style={{
                background: '#D4EAD9',
                border: '1px solid #2D7A4F',
                color: '#2D7A4F',
                padding: '12px 16px',
                fontSize: 13,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Icon name="check" size={16} stroke="#2D7A4F" /> Gold price
              updated successfully!
            </div>
          )}
          {error && (
            <div
              style={{
                background: '#FDE8E2',
                color: 'var(--danger)',
                padding: '12px 16px',
                fontSize: 13,
                marginBottom: 20,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
                marginBottom: 16,
              }}
            >
              <div>
                <label className="lbl">Price per Troy Oz (USD)</label>
                <div style={{ position: 'relative' }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: 14,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: 13,
                      color: 'var(--gray)',
                    }}
                  >
                    $
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.pricePerOz}
                    onChange={e => handleOzChange(e.target.value)}
                    placeholder="2439.50"
                    required
                    style={{
                      width: '100%',
                      padding: '13px 16px 13px 28px',
                      border: '1px solid var(--border)',
                      background: 'var(--cream)',
                      fontSize: 13,
                      fontFamily: "'Jost',sans-serif",
                      outline: 'none',
                      transition: 'border-color 0.25s',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                  />
                </div>
              </div>
              <div>
                <label className="lbl">Price per Gram (USD)</label>
                <div style={{ position: 'relative' }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: 14,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: 13,
                      color: 'var(--gray)',
                    }}
                  >
                    $
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.pricePerGram}
                    onChange={e => handleGramChange(e.target.value)}
                    placeholder="78.42"
                    required
                    style={{
                      width: '100%',
                      padding: '13px 16px 13px 28px',
                      border: '1px solid var(--border)',
                      background: 'var(--cream)',
                      fontSize: 13,
                      fontFamily: "'Jost',sans-serif",
                      outline: 'none',
                      transition: 'border-color 0.25s',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label className="lbl">Currency</label>
              <select
                value={form.currency}
                onChange={e => setForm({ ...form, currency: e.target.value })}
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1px solid var(--border)',
                  background: 'var(--cream)',
                  fontSize: 13,
                  fontFamily: "'Jost',sans-serif",
                  outline: 'none',
                  cursor: 'pointer',
                  color: 'var(--charcoal)',
                }}
              >
                <option value="USD">USD – US Dollar</option>
                <option value="EUR">EUR – Euro</option>
                <option value="GBP">GBP – British Pound</option>
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label className="lbl">Note (optional)</label>
              <input
                type="text"
                value={form.note}
                onChange={e => setForm({ ...form, note: e.target.value })}
                placeholder="e.g. Market adjusted after Fed announcement"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1px solid var(--border)',
                  background: 'var(--cream)',
                  fontSize: 13,
                  fontFamily: "'Jost',sans-serif",
                  outline: 'none',
                  transition: 'border-color 0.25s',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={saving}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  justifyContent: 'center',
                }}
              >
                {saving ? (
                  <>
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        border: '2px solid var(--ink)',
                        borderTopColor: 'transparent',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                      }}
                    />{' '}
                    Saving…
                  </>
                ) : (
                  <>
                    <Icon name="gold" size={16} stroke="var(--ink)" /> Update
                    Gold Price
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </div>

      {/* History table */}
      <div
        style={{
          background: '#fff',
          padding: 28,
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
          Price History
        </h3>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div
              style={{
                width: 32,
                height: 32,
                border: '2px solid var(--gold-pale)',
                borderTop: '2px solid var(--gold)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
                margin: '0 auto',
              }}
            />
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Per Troy Oz</th>
                  <th>Per Gram</th>
                  <th>Currency</th>
                  <th>Updated By</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={h._id || i}>
                    <td style={{ fontSize: 12 }}>
                      {new Date(h.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td>
                      <span style={{ fontWeight: 600 }}>
                        ${h.pricePerOz.toFixed(2)}
                      </span>
                    </td>
                    <td>${h.pricePerGram.toFixed(2)}</td>
                    <td>
                      <span className="pill pill-gold">{h.currency}</span>
                    </td>
                    <td style={{ fontSize: 11, color: 'var(--gray)' }}>
                      {h.updatedBy}
                    </td>
                    <td
                      style={{
                        fontSize: 11,
                        color: 'var(--gray)',
                        fontStyle: h.note ? 'italic' : 'normal',
                      }}
                    >
                      {h.note || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminGoldPrice;
