import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';

// ── Scroll reveal hook ────────────────────────────────────────
export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll('.reveal,.reveal-left,.reveal-right')
      .forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Gold divider ──────────────────────────────────────────────
export function GoldLine({ className = 'w-14' }) {
  return <div className={`${className} divider-gold`} />;
}

// ── Section label ─────────────────────────────────────────────
export function SectionLabel({ children, center }) {
  return (
    <p
      className={`text-gold text-[10px] font-semibold tracking-[0.3em] uppercase mb-3 ${center ? 'text-center' : ''}`}
    >
      {children}
    </p>
  );
}

// ── Section heading ───────────────────────────────────────────
export function SectionHeading({ label, children, center, className = '' }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''} ${className}`}>
      {label && <SectionLabel center={center}>{label}</SectionLabel>}
      <h2 className="font-serif text-[clamp(30px,5vw,54px)] font-semibold text-cream leading-[1.08] mb-4">
        {children}
      </h2>
      <GoldLine className={`w-12 h-px ${center ? 'mx-auto' : ''}`} />
    </div>
  );
}

// ── Product Card ──────────────────────────────────────────────
const catIcon = {
  Rings: '💍',
  Necklaces: '📿',
  Earrings: '✨',
  Bracelets: '💎',
  Bangles: '🌙',
  'Wedding Jewellery': '👑',
  Other: '💫',
};

export function ProductCard({ product, delay = 0 }) {
  const { _id, name, description, price, category, stock, image } = product;
  const sold = stock === 0;
  const low = stock > 0 && stock < 5;

  return (
    <Link
      to={`/products/${_id}`}
      className="block group reveal hoverable"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="bg-ink-100 border border-ink-300 overflow-hidden transition-all duration-500
        group-hover:-translate-y-2 group-hover:border-gold/40 group-hover:shadow-gold-md"
      >
        {/* Image */}
        <div className="relative h-60 bg-ink-50 flex items-center justify-center overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={e =>
                (e.currentTarget.parentElement.querySelector(
                  '.fallback',
                ).style.display = 'flex')
              }
            />
          ) : null}
          <div
            className={`fallback absolute inset-0 flex items-center justify-center text-6xl opacity-20 ${image ? 'hidden' : 'flex'}`}
          >
            {catIcon[category] || '💎'}
          </div>
          {/* Shimmer */}
          <div
            className="absolute inset-0 bg-gold-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500
            [background-size:400px] animate-shimmer pointer-events-none"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-100/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Badges */}
          {sold && (
            <div className="absolute inset-0 bg-ink/75 flex items-center justify-center">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase border border-ink-600 text-ink-700 px-4 py-2">
                Sold Out
              </span>
            </div>
          )}
          {!sold && low && (
            <span className="absolute top-3 right-3 text-[9px] font-bold tracking-[0.15em] uppercase bg-gold text-ink px-2 py-1">
              Last {stock}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5">
          <p className="text-gold text-[9px] font-bold tracking-[0.22em] uppercase mb-2">
            {category}
          </p>
          <h3
            className="font-serif text-[19px] font-semibold text-cream leading-tight mb-2 line-clamp-1
            group-hover:text-gold-200 transition-colors duration-300"
          >
            {name}
          </h3>
          <p className="text-ink-700 text-[13px] leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-ink-300">
            <span className="font-serif text-[22px] font-semibold text-gold-300">
              ৳{Number(price).toLocaleString('en-BD')}
            </span>
            <span
              className={`text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 border ${
                sold
                  ? 'border-ink-500 text-ink-600'
                  : low
                    ? 'border-gold/30 text-gold'
                    : 'border-emerald-800/50 text-emerald-400'
              }`}
            >
              {sold ? 'Sold Out' : low ? `Only ${stock} left` : 'In Stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── Button ────────────────────────────────────────────────────
export function Btn({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled,
  full,
  className = '',
}) {
  const base = `btn-shimmer font-sans text-[10px] font-semibold tracking-[0.22em] uppercase
    inline-flex items-center justify-center gap-2 transition-all duration-300 hoverable
    disabled:opacity-40 disabled:pointer-events-none ${full ? 'w-full' : ''}`;
  const v = {
    primary:
      'bg-gold-gradient text-ink px-7 py-3 hover:-translate-y-0.5 hover:shadow-gold-sm active:translate-y-0',
    outline:
      'border border-gold/50 text-gold px-7 py-3 hover:border-gold hover:bg-gold/5 hover:-translate-y-0.5',
    ghost:
      'border border-ink-300 text-ink-700 px-7 py-3 hover:border-ink-400 hover:text-cream',
    danger:
      'bg-red-950/40 border border-red-900/40 text-red-400 px-7 py-3 hover:bg-red-950/70',
    icon: 'border border-ink-300 text-ink-700 p-3 hover:border-gold hover:text-gold',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${v[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// ── Form field ────────────────────────────────────────────────
export function Field({ label, error, children }) {
  return (
    <div className="mb-5">
      {label && (
        <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-700 mb-2">
          {label}
        </label>
      )}
      {children}
      {error && <p className="text-red-400 text-[12px] mt-1.5">{error}</p>}
    </div>
  );
}

const inputBase = `w-full bg-ink-200 border border-ink-300 text-cream text-sm px-4 py-3 outline-none
  transition-colors duration-200 placeholder:text-ink-600
  focus:border-gold hover:border-ink-400`;

export function Input({ label, error, ...props }) {
  return (
    <Field label={label} error={error}>
      <input className={inputBase} {...props} />
    </Field>
  );
}
export function Select({ label, children, ...props }) {
  return (
    <Field label={label}>
      <select className={`${inputBase} cursor-pointer`} {...props}>
        {children}
      </select>
    </Field>
  );
}
export function Textarea({ label, ...props }) {
  return (
    <Field label={label}>
      <textarea className={`${inputBase} resize-y min-h-[110px]`} {...props} />
    </Field>
  );
}

// ── Stat card ─────────────────────────────────────────────────
export function StatCard({ label, value, icon, color = '#C9A84C' }) {
  return (
    <div className="bg-ink-100 border border-ink-300 p-6 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 w-0.5 h-full"
        style={{
          background: `linear-gradient(to bottom, ${color}, transparent)`,
        }}
      />
      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-700 mb-3 pl-1">
        {label}
      </p>
      <div className="flex items-center gap-3 pl-1">
        {icon && <span className="text-xl opacity-60">{icon}</span>}
        <span className="font-serif text-4xl font-semibold" style={{ color }}>
          {value ?? '—'}
        </span>
      </div>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────
export function EmptyState({ icon = '💎', title, desc }) {
  return (
    <div className="text-center py-24">
      <span className="block text-5xl mb-5 opacity-20">{icon}</span>
      <GoldLine className="w-10 mx-auto" />
      <h3 className="font-serif text-2xl font-semibold text-cream mt-4 mb-2">
        {title}
      </h3>
      {desc && <p className="text-ink-700 text-sm">{desc}</p>}
    </div>
  );
}

// ── Page header ───────────────────────────────────────────────
export function PageHeader({ title, desc, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8 pb-6 border-b border-ink-300 flex-wrap">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-cream mb-1">
          {title}
        </h1>
        {desc && <p className="text-ink-700 text-sm tracking-wide">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

// ── Spinner ───────────────────────────────────────────────────
export function Spinner({ full }) {
  const el = (
    <div className="flex justify-center items-center p-16">
      <div className="w-9 h-9 rounded-full border-2 border-ink-400 border-t-gold animate-spin" />
    </div>
  );
  if (full)
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        {el}
      </div>
    );
  return el;
}
