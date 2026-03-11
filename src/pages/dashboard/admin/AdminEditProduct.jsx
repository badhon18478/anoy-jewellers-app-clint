import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
import {
  Btn,
  FormInput,
  FormSelect,
  FormTextarea,
  PageHeader,
} from '../../../components/Ui';
import toast from 'react-hot-toast';
// import { AuthContext } from '../../../AuthContext';
import { useAuth } from '../../../contexts/AuthProvider';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CATS = [
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bangles',
  'Wedding Jewellery',
  'Other',
];

export default function AdminEditProduct() {
  const { id } = useParams();
  const { getToken, authAxios } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Rings',
    stock: '',
    isActive: true,
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    (async () => {
      const ax = await authAxios();
      try {
        const r = await ax.get(`/products/${id}`);
        const p = r.data.data;
        setForm({
          name: p.name,
          description: p.description,
          price: p.price,
          category: p.category,
          stock: p.stock,
          isActive: p.isActive,
        });
        if (p.image) setPreview(`${API}${p.image}`);
      } catch {
        toast.error('Failed to load');
      }
      setFetching(false);
    })();
  }, [id]);

  const handleImage = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price)
      return toast.error('Fill required fields');
    setLoading(true);
    const token = await getToken();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imageFile) fd.append('image', imageFile);
    try {
      const res = await fetch(`${API}/products/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Piece updated ✦');
        navigate('/admin/products');
      } else toast.error(data.message || 'Update failed');
    } catch {
      toast.error('Something went wrong');
    }
    setLoading(false);
  };

  if (fetching)
    return (
      <div
        style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}
      >
        <div className="spinner" />
      </div>
    );

  return (
    <div>
      <PageHeader
        title="Edit Piece"
        desc={form.name}
        action={
          <Btn
            variant="ghost"
            onClick={() => navigate('/admin/products')}
            style={{ fontSize: '11px' }}
          >
            ← Back
          </Btn>
        }
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2px',
        }}
      >
        <div
          style={{
            background: '#111520',
            border: '1px solid #252B3B',
            padding: '28px',
          }}
        >
          <form onSubmit={handleSubmit}>
            <FormInput
              label="Piece Name *"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              required
            />
            <FormTextarea
              label="Description *"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              required
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              <FormInput
                label="Price (৳) *"
                type="number"
                min="0"
                value={form.price}
                onChange={e => set('price', e.target.value)}
                required
              />
              <FormInput
                label="Stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={e => set('stock', e.target.value)}
              />
            </div>
            <FormSelect
              label="Category"
              value={form.category}
              onChange={e => set('category', e.target.value)}
            >
              {CATS.map(c => (
                <option key={c}>{c}</option>
              ))}
            </FormSelect>

            {/* Active toggle */}
            <div
              style={{
                marginBottom: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 16px',
                background: '#181D2E',
                border: '1px solid #252B3B',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: '#EDE8DD',
                    marginBottom: '2px',
                  }}
                >
                  Listing Status
                </p>
                <p style={{ fontSize: '11px', color: '#7A7D8A' }}>
                  Visible on storefront
                </p>
              </div>
              <button
                type="button"
                onClick={() => set('isActive', !form.isActive)}
                style={{
                  width: '44px',
                  height: '22px',
                  borderRadius: '11px',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  background: form.isActive ? '#C9A84C' : '#252B3B',
                  transition: 'background .3s',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '3px',
                    left: form.isActive ? '25px' : '3px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#fff',
                    transition: 'left .3s',
                  }}
                />
              </button>
            </div>

            <Btn
              type="submit"
              full
              disabled={loading}
              style={{ fontSize: '11px', letterSpacing: '0.18em' }}
            >
              {loading ? 'Updating...' : '✦ Update Piece'}
            </Btn>
          </form>
        </div>

        <div
          style={{
            background: '#111520',
            border: '1px solid #252B3B',
            padding: '28px',
          }}
        >
          <p
            style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#7A7D8A',
              marginBottom: '16px',
            }}
          >
            Product Image
          </p>
          <label
            style={{
              display: 'block',
              border: `2px dashed ${preview ? '#C9A84C' : '#252B3B'}`,
              padding: preview ? '8px' : '40px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all .2s',
            }}
          >
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleImage}
            />
            {preview ? (
              <img
                src={preview}
                alt="preview"
                style={{
                  width: '100%',
                  maxHeight: '260px',
                  objectFit: 'contain',
                }}
              />
            ) : (
              <>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '36px',
                    color: '#C9A84C',
                    opacity: 0.4,
                    marginBottom: '12px',
                  }}
                >
                  ◈
                </div>
                <p style={{ fontSize: '13px', color: '#7A7D8A' }}>
                  Click to change image
                </p>
              </>
            )}
          </label>
          {imageFile && (
            <button
              onClick={() => {
                setPreview(null);
                setImageFile(null);
              }}
              style={{
                marginTop: '10px',
                width: '100%',
                padding: '9px',
                border: '1px solid rgba(214,69,69,0.25)',
                background: 'rgba(214,69,69,0.06)',
                color: '#D64545',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Remove New Image
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
