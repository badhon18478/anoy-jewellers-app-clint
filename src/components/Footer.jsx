// src/components/shared/Footer.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const [email, setEmail]         = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer style={{ background: 'var(--charcoal)', color: '#fff', paddingTop: 80 }}>
      {/* Marquee strip */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '16px 0', overflow: 'hidden', marginBottom: 80 }}>
        <div className="marquee-inner" style={{ display: 'inline-flex', gap: 60, alignItems: 'center' }}>
          {['Crafted with Devotion', '18k Gold', 'Ethically Sourced', 'Free Shipping', 'Lifetime Warranty', 'GIA Certified',
            'Crafted with Devotion', '18k Gold', 'Ethically Sourced', 'Free Shipping', 'Lifetime Warranty', 'GIA Certified',
          ].map((t, i) => (
            <span key={i} style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 30 }}>
              {t} <span style={{ color: 'var(--gold)', fontSize: 18 }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 60 }}>
        {/* Brand */}
        <div>
          <div className="serif" style={{ color: 'var(--gold)', fontSize: 26, letterSpacing: 2, marginBottom: 20 }}>AUREM</div>
          <p style={{ fontSize: 13, lineHeight: 1.8, color: 'rgba(255,255,255,0.5)', maxWidth: 240, marginBottom: 28 }}>
            Fine jewellery crafted for those who understand that true luxury lies in the details.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            {[['ig', 'Instagram'], ['fb', 'Facebook'], ['tw', 'Twitter']].map(([ic, label]) => (
              <a key={ic} href="#" title={label} aria-label={label}
                style={{ width: 38, height: 38, border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.25s', textDecoration: 'none' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,168,76,0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'transparent'; }}>
                <Icon name={ic} size={15} stroke="rgba(255,255,255,0.6)" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>Quick Links</div>
          {[['Home', '/'], ['Collections', '/products'], ['About Us', '/about'], ['Contact', '/contact']].map(([label, to]) => (
            <Link key={to} to={to} style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', padding: '7px 0', cursor: 'pointer', transition: 'color 0.25s', display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
              <span style={{ color: 'var(--gold)', fontSize: 10 }}>›</span>{label}
            </Link>
          ))}
        </div>

        {/* Categories */}
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>Categories</div>
          {[['Rings', 'rings'], ['Necklaces', 'necklaces'], ['Bracelets', 'bracelets']].map(([label, cat]) => (
            <Link key={cat} to={`/products?category=${cat}`} style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', padding: '7px 0', cursor: 'pointer', transition: 'color 0.25s', display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
              <span style={{ color: 'var(--gold)', fontSize: 10 }}>›</span>{label}
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>Newsletter</div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 20 }}>
            Receive exclusive previews, invitations and jewellery stories.
          </p>
          {subscribed ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold)' }}>
              <Icon name="check" size={16} stroke="var(--gold)" />
              <span style={{ fontSize: 13 }}>Thank you for subscribing!</span>
            </div>
          ) : (
            <div style={{ display: 'flex' }}>
              <input value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRight: 'none', padding: '12px 16px', color: '#fff', fontSize: 12, fontFamily: "'Jost',sans-serif", outline: 'none' }}
              />
              <button onClick={handleSubscribe} className="btn-gold" style={{ padding: '12px 20px', fontSize: 11 }}>
                <span>›</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', marginTop: 60, padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: 1 }}>© 2025 AUREM Fine Jewellery. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy Policy', 'Terms of Service', 'Shipping & Returns'].map((t) => (
            <a key={t} href="#" style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', cursor: 'pointer', letterSpacing: 0.5, textDecoration: 'none' }}>{t}</a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
