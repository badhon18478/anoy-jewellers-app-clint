import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthProvider';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Collections' },
  { to: '/products?category=Rings', label: 'Rings' },
  { to: '/products?category=Necklaces', label: 'Necklaces' },
  { to: '/products?category=Wedding+Jewellery', label: 'Bridal' },
];

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success('Goodbye ✦');
    navigate('/');
    setDropOpen(false);
  };

  return (
    <>
      {/* Announcement bar */}
      <div
        className="relative z-[60] overflow-hidden h-9 flex items-center"
        style={{
          background:
            'linear-gradient(90deg,#9A7A2E,#C9A84C,#E8CC7A,#C9A84C,#9A7A2E)',
          backgroundSize: '300%',
          animation: 'shimmerMove 5s linear infinite',
        }}
      >
        <div className="flex whitespace-nowrap marquee-track">
          {Array(4)
            .fill(null)
            .map((_, k) => (
              <span key={k} className="flex gap-10">
                {[
                  '✦ Free Shipping Over ৳5,000',
                  '✦ BIS Hallmarked Gold',
                  '✦ Certified Gemstones',
                  '✦ 15-Day Easy Returns',
                  '✦ Free Gift Wrapping',
                  '✦ Lifetime Polishing',
                ].map(t => (
                  <span
                    key={t}
                    className="text-[10px] font-semibold tracking-[0.22em] uppercase text-ink pr-10"
                  >
                    {t}
                  </span>
                ))}
              </span>
            ))}
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 flex items-center justify-between
        px-[clamp(16px,5vw,64px)] h-[68px] transition-all duration-500
        ${scrolled ? 'glass-dark border-b border-gold/[0.12]' : 'bg-transparent border-b border-transparent'}`}
      >
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-none hoverable">
          <span className="font-serif text-[22px] font-bold tracking-[0.1em] text-gold-gradient">
            ANOY
          </span>
          <span className="text-[7px] font-medium tracking-[0.45em] uppercase text-ink-700 -mt-0.5">
            JEWELLERS
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-9 list-none">
          {NAV_LINKS.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-[11px] font-medium tracking-[0.18em] uppercase pb-1 transition-colors duration-200 hoverable
                   border-b relative
                   ${
                     isActive
                       ? 'text-gold-300 border-gold'
                       : 'text-ink-700 border-transparent hover:text-gold-200 hover:border-gold/40'
                   }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="hoverable flex items-center gap-2.5 px-3.5 py-2
                  border border-gold/20 bg-gold/5
                  hover:border-gold/50 transition-all duration-300"
              >
                <div
                  className="w-7 h-7 rounded-full bg-gold-gradient flex items-center justify-center
                  text-[12px] font-bold text-ink overflow-hidden border border-gold/30"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    (user.displayName?.[0] || user.email?.[0])?.toUpperCase()
                  )}
                </div>
                <span className="text-[11px] font-medium tracking-wide text-gold hidden sm:block max-w-[90px] truncate">
                  {user.displayName?.split(' ')[0] || 'Account'}
                </span>
                <span
                  className={`text-gold text-[10px] transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}
                >
                  ▾
                </span>
              </button>

              {dropOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] w-52 bg-ink-100 border border-gold/20 shadow-gold-md py-2 z-50">
                  <div className="px-4 py-3 border-b border-ink-300 mb-1">
                    <p className="text-[13px] font-medium text-cream truncate">
                      {user.displayName || 'Welcome'}
                    </p>
                    <p className="text-[11px] text-ink-700 truncate">
                      {user.email}
                    </p>
                  </div>
                  {[
                    { to: '/dashboard', icon: '◈', label: 'My Account' },
                    ...(isAdmin
                      ? [{ to: '/admin', icon: '⚡', label: 'Admin Panel' }]
                      : []),
                  ].map(item => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setDropOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[12px] font-medium
                        tracking-wide text-ink-800 hover:text-gold hover:bg-gold/5 transition-all duration-200 hoverable"
                    >
                      <span className="text-gold text-sm">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2.5 text-[12px] font-medium
                      tracking-wide text-red-400 hover:bg-red-950/30 transition-all duration-200
                      w-full text-left border-t border-ink-300 mt-1 hoverable"
                  >
                    ◫ Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-2.5">
              <Link to="/login">
                <button
                  className="hoverable text-[10px] font-medium tracking-[0.18em] uppercase
                  px-4 py-2 border border-ink-300 text-ink-700
                  hover:border-gold/50 hover:text-gold transition-all duration-200"
                >
                  Sign In
                </button>
              </Link>
              <Link to="/register">
                <button
                  className="hoverable btn-shimmer text-[10px] font-semibold tracking-[0.18em] uppercase
                  px-4 py-2 bg-gold-gradient text-ink
                  hover:shadow-gold-sm hover:-translate-y-px transition-all duration-200"
                >
                  Register
                </button>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
