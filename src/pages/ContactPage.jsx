// src/pages/ContactPage.jsx
import { useState } from 'react';
import Icon from '../components/Icon';
import useScrollReveal from '../hooks/useScrollReveal';

const ContactPage = () => {
  useScrollReveal();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1600);
  };

  const field = (key, placeholder, type = 'text', multi = false) => {
    const Tag = multi ? 'textarea' : 'input';
    return (
      <div style={{ marginBottom: 20 }}>
        <label className="lbl">{key}</label>
        <Tag
          type={type}
          placeholder={placeholder}
          value={form[key]}
          onChange={e => {
            setForm({ ...form, [key]: e.target.value });
            setErrors({ ...errors, [key]: '' });
          }}
          style={{
            width: '100%',
            padding: '13px 16px',
            border: `1px solid ${errors[key] ? 'var(--danger)' : 'var(--border)'}`,
            background: '#fff',
            fontSize: 13,
            fontFamily: "'Jost',sans-serif",
            color: 'var(--charcoal)',
            outline: 'none',
            resize: 'none',
            transition: 'border-color 0.25s',
            ...(multi ? { height: 140, lineHeight: 1.6 } : {}),
          }}
          onFocus={e =>
            !errors[key] && (e.target.style.borderColor = 'var(--gold)')
          }
          onBlur={e =>
            !errors[key] && (e.target.style.borderColor = 'var(--border)')
          }
        />
        {errors[key] && (
          <div style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>
            {errors[key]}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Header */}
      <div
        style={{
          background: 'var(--charcoal)',
          padding: '80px 40px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: 12,
          }}
          className="anim-fade-up"
        >
          We'd Love to Hear From You
        </div>
        <h1
          className="serif anim-fade-up d1"
          style={{
            fontSize: 'clamp(40px,6vw,72px)',
            color: '#fff',
            fontWeight: 300,
          }}
        >
          Get in Touch
        </h1>
        <div className="divider-gold" style={{ margin: '16px auto' }} />
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '80px 40px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: 80,
          alignItems: 'start',
        }}
      >
        {/* Info */}
        <div>
          <div className="reveal" style={{ marginBottom: 48 }}>
            <h2
              className="serif"
              style={{ fontSize: 36, fontWeight: 400, marginBottom: 20 }}
            >
              Visit Our Atelier
            </h2>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.8,
                color: 'var(--gray)',
                marginBottom: 32,
              }}
            >
              We welcome visitors to our flagship atelier by appointment. Our
              team is delighted to guide you through our collections.
            </p>
          </div>

          {[
            {
              icon: 'pin',
              label: 'Address',
              value: '12 Rue de la Paix, 75002 Paris, France',
            },
            { icon: 'phone', label: 'Phone', value: '+33 1 23 45 67 89' },
            {
              icon: 'mail',
              label: 'Email',
              value: 'hello@aurem-jewellery.com',
            },
            {
              icon: 'clock',
              label: 'Opening Hours',
              value: 'Mon–Sat: 10:00–19:00\nSun: By appointment only',
            },
          ].map(item => (
            <div
              key={item.label}
              className="reveal"
              style={{
                display: 'flex',
                gap: 20,
                marginBottom: 28,
                paddingBottom: 28,
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: 'var(--gold-pale)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon
                  name={item.icon === 'clock' ? 'check' : item.icon}
                  size={18}
                  stroke="var(--gold-dark)"
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--charcoal)',
                    lineHeight: 1.6,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {item.value}
                </div>
              </div>
            </div>
          ))}

          {/* Social */}
          <div className="reveal" style={{ marginTop: 36 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--gray)',
                marginBottom: 16,
              }}
            >
              Follow Us
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                ['ig', 'Instagram'],
                ['fb', 'Facebook'],
                ['tw', 'Twitter'],
              ].map(([ic, label]) => (
                <a
                  key={ic}
                  href="#"
                  aria-label={label}
                  style={{
                    width: 42,
                    height: 42,
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--gold)';
                    e.currentTarget.style.background = 'var(--gold-pale)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Icon name={ic} size={16} stroke="var(--charcoal)" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div
          className="reveal"
          style={{
            background: '#fff',
            padding: 48,
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {sent ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: 'var(--gold-pale)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}
              >
                <Icon name="check" size={28} stroke="var(--gold)" />
              </div>
              <h3
                className="serif"
                style={{ fontSize: 32, fontWeight: 400, marginBottom: 12 }}
              >
                Message Sent
              </h3>
              <p
                style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.7 }}
              >
                Thank you for reaching out. One of our team members will be in
                touch with you within 24 hours.
              </p>
              <button
                className="btn-outline"
                style={{ marginTop: 32 }}
                onClick={() => setSent(false)}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3
                className="serif"
                style={{ fontSize: 30, fontWeight: 400, marginBottom: 8 }}
              >
                Send a Message
              </h3>
              <p
                style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 32 }}
              >
                We respond to all enquiries within 24 hours.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0 20px',
                }}
              >
                {field('name', 'Your full name')}
                {field('email', 'your@email.com', 'email')}
              </div>
              {field('subject', 'Subject (optional)')}
              {field(
                'message',
                'Tell us about the piece you have in mind…',
                'text',
                true,
              )}
              <button
                type="submit"
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={loading}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    justifyContent: 'center',
                  }}
                >
                  {loading ? (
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
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message{' '}
                      <Icon name="arrow" size={16} stroke="var(--ink)" />
                    </>
                  )}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map embed */}
      <div style={{ height: 400, background: 'var(--gray-light)' }}>
        <iframe
          title="AUREM Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.142047173146!2d2.329965376850673!3d48.86991687133139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sRue%20de%20la%20Paix%2C%2075002%20Paris%2C%20France!5e0!3m2!1sen!2s!4v1715000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default ContactPage;
