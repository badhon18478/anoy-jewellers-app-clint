// src/dashboard/admin/AdminOrders.jsx
import { useState } from 'react';
import Icon from '../../../components/Icon';

const DEMO_ORDERS = [
  {
    _id: 'ORD-001',
    userEmail: 'sophia@example.com',
    userName: 'Sophia Laurent',
    items: [{ name: 'Lumière Diamond Ring', qty: 1, price: 4200 }],
    totalAmount: 4200,
    status: 'delivered',
    createdAt: '2025-04-12T10:30:00Z',
  },
  {
    _id: 'ORD-002',
    userEmail: 'marc@example.com',
    userName: 'Marc Albrecht',
    items: [{ name: 'Céleste Pearl Necklace', qty: 1, price: 1850 }],
    totalAmount: 1850,
    status: 'shipped',
    createdAt: '2025-04-14T14:00:00Z',
  },
  {
    _id: 'ORD-003',
    userEmail: 'amara@example.com',
    userName: 'Amara Singh',
    items: [{ name: 'Aura Gold Bracelet', qty: 2, price: 980 }],
    totalAmount: 1960,
    status: 'processing',
    createdAt: '2025-04-16T09:15:00Z',
  },
  {
    _id: 'ORD-004',
    userEmail: 'clara@example.com',
    userName: 'Clara Voss',
    items: [{ name: 'Iris Emerald Ring', qty: 1, price: 5100 }],
    totalAmount: 5100,
    status: 'pending',
    createdAt: '2025-04-18T16:45:00Z',
  },
  {
    _id: 'ORD-005',
    userEmail: 'yuki@example.com',
    userName: 'Yuki Tanaka',
    items: [{ name: 'Velvet Ruby Choker', qty: 1, price: 3200 }],
    totalAmount: 3200,
    status: 'cancelled',
    createdAt: '2025-04-10T11:00:00Z',
  },
];

const STATUS_COLORS = {
  pending: 'pill-gold',
  processing: 'pill-gray',
  shipped: 'pill-dark',
  delivered: 'pill-green',
  cancelled: 'pill-red',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState(null);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    await new Promise(r => setTimeout(r, 600)); // simulate API
    setOrders(prev =>
      prev.map(o => (o._id === orderId ? { ...o, status: newStatus } : o)),
    );
    setUpdating(null);
  };

  const filtered = orders.filter(o => {
    const matchStatus = filter === 'all' || o.status === filter;
    const matchSearch =
      o._id.toLowerCase().includes(search.toLowerCase()) ||
      o.userName.toLowerCase().includes(search.toLowerCase()) ||
      o.userEmail.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statuses = [
    'all',
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
  ];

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
          Store Management
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 40,
            fontWeight: 400,
            color: 'var(--charcoal)',
          }}
        >
          Orders
        </h1>
      </div>

      {/* Filters */}
      <div
        style={{
          background: '#fff',
          padding: '20px 24px',
          marginBottom: 20,
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{
                padding: '8px 16px',
                fontSize: 10,
                letterSpacing: 1.5,
                textTransform: 'capitalize',
                fontWeight: 600,
                background: filter === s ? 'var(--charcoal)' : 'transparent',
                color: filter === s ? '#fff' : 'var(--gray)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: "'Jost',sans-serif",
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '1px solid var(--border)',
            background: 'var(--cream)',
            padding: '9px 14px',
          }}
        >
          <Icon name="search" size={14} stroke="var(--gray)" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search orders…"
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: 12,
              fontFamily: "'Jost',sans-serif",
              width: 180,
              outline: 'none',
              color: 'var(--charcoal)',
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div
        style={{
          background: '#fff',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          overflowX: 'auto',
        }}
      >
        <table className="dash-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    textAlign: 'center',
                    padding: 40,
                    color: 'var(--gray)',
                  }}
                >
                  No orders found
                </td>
              </tr>
            ) : (
              filtered.map(order => (
                <tr key={order._id}>
                  <td>
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: 12,
                        fontFamily: 'monospace',
                        color: 'var(--gold-dark)',
                      }}
                    >
                      {order._id}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {order.userName}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--gray)' }}>
                      {order.userEmail}
                    </div>
                  </td>
                  <td>
                    {order.items.map((item, i) => (
                      <div
                        key={i}
                        style={{ fontSize: 12, color: 'var(--charcoal)' }}
                      >
                        {item.name} × {item.qty}
                      </div>
                    ))}
                  </td>
                  <td>
                    <span style={{ fontWeight: 700 }}>
                      ${order.totalAmount.toLocaleString()}
                    </span>
                  </td>
                  <td style={{ fontSize: 11, color: 'var(--gray)' }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <span className={`pill ${STATUS_COLORS[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {updating === order._id ? (
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          border: '2px solid var(--gold-pale)',
                          borderTop: '2px solid var(--gold)',
                          borderRadius: '50%',
                          animation: 'spin 0.7s linear infinite',
                        }}
                      />
                    ) : (
                      <select
                        value={order.status}
                        onChange={e =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        style={{
                          fontSize: 11,
                          border: '1px solid var(--border)',
                          padding: '6px 10px',
                          fontFamily: "'Jost',sans-serif",
                          cursor: 'pointer',
                          background: '#fff',
                          outline: 'none',
                          color: 'var(--charcoal)',
                        }}
                      >
                        {[
                          'pending',
                          'processing',
                          'shipped',
                          'delivered',
                          'cancelled',
                        ].map(s => (
                          <option
                            key={s}
                            value={s}
                            style={{ textTransform: 'capitalize' }}
                          >
                            {s}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 16, fontSize: 12, color: 'var(--gray)' }}>
        Showing {filtered.length} of {orders.length} orders
      </div>
    </div>
  );
};

export default AdminOrders;
