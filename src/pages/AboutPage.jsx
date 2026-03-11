// src/pages/AboutPage.jsx
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { TEAM } from '../data/product';

const AboutPage = () => {
  useScrollReveal();

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          height: 500,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=85"
          alt="About"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(8,8,8,0.55)',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 800,
            margin: '0 auto',
            padding: '0 40px',
            textAlign: 'center',
          }}
          className="anim-fade-up"
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: 16,
            }}
          >
            Est. 1998 · Paris
          </div>
          <h1
            className="serif"
            style={{
              fontSize: 'clamp(42px,6vw,80px)',
              color: '#fff',
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Our Story
          </h1>
        </div>
      </div>

      {/* Story */}
      <section
        style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 40px' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'center',
          }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: 16,
              }}
            >
              The Beginning
            </div>
            <h2
              className="serif"
              style={{
                fontSize: 'clamp(32px,4vw,52px)',
                fontWeight: 400,
                lineHeight: 1.2,
                marginBottom: 28,
              }}
            >
              Born from a passion for <em>enduring beauty</em>
            </h2>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.9,
                color: 'var(--gray)',
                marginBottom: 20,
              }}
            >
              AUREM was founded in 1998 by Isabelle Moreau in her Paris atelier,
              with a singular belief: that fine jewellery should be both
              breathtakingly beautiful and worthy of being passed down through
              generations.
            </p>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.9,
                color: 'var(--gray)',
                marginBottom: 28,
              }}
            >
              What began as a small workshop on the Rue de la Paix has grown
              into an internationally recognised house of jewellery — while
              never losing the handcrafted soul of that first atelier.
            </p>
            <Link to="/contact">
              <button className="btn-outline">Visit Our Atelier</button>
            </Link>
          </div>
          <div className="reveal img-zoom">
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=85"
              alt="Craft"
              style={{
                width: '100%',
                height: 500,
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ background: 'var(--charcoal)', padding: '100px 40px' }}>
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
          }}
        >
          {[
            {
              label: 'Our Mission',
              icon: '✦',
              text: 'To craft jewellery that transcends the moment — pieces that carry meaning, history, and beauty into the future. Every stone is chosen, every setting hand-finished, every detail obsessed over.',
            },
            {
              label: 'Our Vision',
              icon: '◆',
              text: 'A world where fine jewellery is created with total transparency, ethical sourcing, and master craftsmanship — where luxury and responsibility are in perfect harmony.',
            },
          ].map(mv => (
            <div
              key={mv.label}
              className="reveal"
              style={{ borderTop: '2px solid var(--gold)', paddingTop: 32 }}
            >
              <div
                style={{ color: 'var(--gold)', fontSize: 24, marginBottom: 16 }}
              >
                {mv.icon}
              </div>
              <h3
                className="serif"
                style={{
                  fontSize: 34,
                  color: '#fff',
                  fontWeight: 400,
                  marginBottom: 20,
                }}
              >
                {mv.label}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.9,
                  color: 'rgba(255,255,255,0.55)',
                }}
              >
                {mv.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '100px 40px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div
            className="reveal"
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: 12,
              }}
            >
              Our Pillars
            </div>
            <h2 className="serif" style={{ fontSize: 48, fontWeight: 400 }}>
              What We Stand For
            </h2>
            <div className="divider-gold" />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
              gap: 32,
            }}
          >
            {[
              {
                icon: '💎',
                title: 'Master Craft',
                desc: 'Every piece is shaped by goldsmiths with decades of hands-on experience.',
              },
              {
                icon: '🌿',
                title: 'Ethical Sourcing',
                desc: 'We trace every gemstone to its origin and partner only with responsible mines.',
              },
              {
                icon: '⚗️',
                title: 'Pure Materials',
                desc: 'Only 18k gold and platinum-grade metals, never compromised.',
              },
              {
                icon: '∞',
                title: 'Lifetime Promise',
                desc: 'Your AUREM piece is covered by our lifetime craftsmanship warranty.',
              },
            ].map(v => (
              <div
                key={v.title}
                className="reveal card-hover"
                style={{ background: '#fff', padding: 36, textAlign: 'center' }}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                <h4
                  className="serif"
                  style={{ fontSize: 22, fontWeight: 500, marginBottom: 12 }}
                >
                  {v.title}
                </h4>
                <p
                  style={{
                    fontSize: 13,
                    color: 'var(--gray)',
                    lineHeight: 1.7,
                  }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div
            className="reveal"
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: 12,
              }}
            >
              The People
            </div>
            <h2 className="serif" style={{ fontSize: 48, fontWeight: 400 }}>
              Meet the Artisans
            </h2>
            <div className="divider-gold" />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
              gap: 32,
            }}
          >
            {TEAM.map(member => (
              <div
                key={member.name}
                className="reveal card-hover"
                style={{ background: '#fff', overflow: 'hidden' }}
              >
                <div className="img-zoom" style={{ height: 280 }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      filter: 'grayscale(20%)',
                      transition: 'filter 0.4s,transform 0.6s',
                    }}
                    onMouseEnter={e =>
                      (e.target.style.filter = 'grayscale(0%)')
                    }
                    onMouseLeave={e =>
                      (e.target.style.filter = 'grayscale(20%)')
                    }
                  />
                </div>
                <div
                  style={{
                    padding: '24px 24px 28px',
                    borderTop: '2px solid var(--gold-pale)',
                  }}
                >
                  <div
                    className="serif"
                    style={{
                      fontSize: 22,
                      fontWeight: 500,
                      color: 'var(--charcoal)',
                    }}
                  >
                    {member.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      margin: '6px 0 12px',
                    }}
                  >
                    {member.role}
                  </div>
                  <p
                    style={{
                      fontSize: 12,
                      color: 'var(--gray)',
                      lineHeight: 1.7,
                    }}
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
