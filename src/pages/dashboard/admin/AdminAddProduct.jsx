import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
import {
  Btn,
  Input,
  Select,
  Textarea,
  PageHeader,
} from '../../../components/Ui';
import toast from 'react-hot-toast';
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

export default function AdminAddProduct() {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imgFile, setImgFile] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Rings',
    stock: '',
  });
  const s = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleImg = e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }
    setImgFile(file);
    const r = new FileReader();
    r.onload = ev => setPreview(ev.target.result);
    r.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price) {
      toast.error('Fill all required fields');
      return;
    }
    setLoading(true);
    const token = await getToken();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imgFile) fd.append('image', imgFile);
    try {
      const res = await fetch(`${API}/products`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Piece added successfully ✦');
        navigate('/admin/products');
      } else toast.error(data.message || 'Failed to add piece');
    } catch {
      toast.error('Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Add New Piece"
        desc="List a new jewellery item in the store"
        action={
          <Btn
            variant="ghost"
            onClick={() => navigate('/admin/products')}
            className="text-[10px]"
          >
            ← Back
          </Btn>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-px">
        {/* Form */}
        <div className="bg-ink-100 border border-ink-300 p-7">
          <form onSubmit={handleSubmit}>
            <Input
              label="Piece Name *"
              placeholder="e.g. Diamond Solitaire Ring 22K"
              value={form.name}
              onChange={e => s('name', e.target.value)}
              required
            />
            <Textarea
              label="Description *"
              placeholder="Describe the jewellery piece in detail…"
              value={form.description}
              onChange={e => s('description', e.target.value)}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price (৳) *"
                type="number"
                placeholder="0"
                min="0"
                value={form.price}
                onChange={e => s('price', e.target.value)}
                required
              />
              <Input
                label="Stock Quantity"
                type="number"
                placeholder="0"
                min="0"
                value={form.stock}
                onChange={e => s('stock', e.target.value)}
              />
            </div>
            <Select
              label="Category"
              value={form.category}
              onChange={e => s('category', e.target.value)}
            >
              {CATS.map(c => (
                <option key={c}>{c}</option>
              ))}
            </Select>
            <Btn type="submit" full disabled={loading} className="mt-3 py-4">
              {loading ? 'Uploading & Saving…' : '✦ Save Piece'}
            </Btn>
          </form>
        </div>

        {/* Image upload */}
        <div className="bg-ink-100 border border-ink-300 p-7 flex flex-col gap-5">
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-ink-700">
            Product Image
          </p>

          <label
            className={`block border-2 border-dashed transition-all duration-300 cursor-pointer
            ${preview ? 'border-gold/50 p-2' : 'border-ink-300 p-10 hover:border-gold/40'}`}
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImg}
            />
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full max-h-[260px] object-contain"
              />
            ) : (
              <div className="text-center">
                <p className="font-serif text-[34px] text-gold opacity-30 mb-3">
                  ◈
                </p>
                <p className="text-[13px] font-medium text-ink-700 mb-1">
                  Click to upload image
                </p>
                <p className="text-[11px] text-ink-600">
                  JPG · PNG · WebP — max 5MB
                </p>
                <p className="text-[10px] text-gold mt-2">
                  Uploaded to ImgBB CDN
                </p>
              </div>
            )}
          </label>

          {preview && (
            <button
              onClick={() => {
                setPreview(null);
                setImgFile(null);
              }}
              className="hoverable w-full py-2.5 text-[10px] font-semibold tracking-[0.14em] uppercase
                bg-red-950/30 border border-red-900/30 text-red-400 hover:bg-red-950/60 transition-colors"
            >
              Remove Image
            </button>
          )}

          <div className="border border-gold/10 bg-gold/[0.03] p-4 mt-auto">
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-gold mb-3">
              📸 Photo Tips
            </p>
            {[
              'White or neutral background',
              'Bright natural light',
              'Min 800 × 800 px',
              'Show all angles clearly',
            ].map(t => (
              <p key={t} className="text-[12px] text-ink-700 mb-1.5">
                ✦ {t}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
