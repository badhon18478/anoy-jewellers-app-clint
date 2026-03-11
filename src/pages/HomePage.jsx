import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ProductCard,
  GoldLine,
  SectionLabel,
  SectionHeading,
  useReveal,
} from '../components/Ui';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const categories = [
  { name: 'Rings', emoji: '💍', sub: 'Solitaire · Band · Cocktail' },
  { name: 'Necklaces', emoji: '📿', sub: 'Chains · Pendants · Chokers' },
  { name: 'Earrings', emoji: '✨', sub: 'Studs · Drops · Hoops' },
  { name: 'Bracelets', emoji: '💎', sub: 'Tennis · Charm · Chain' },
  { name: 'Bangles', emoji: '🌙', sub: 'Gold · Diamond · Stone' },
  { name: 'Wedding Jewellery', emoji: '👑', sub: 'Sets · Groom · Custom' },
];

const promises = [
  {
    icon: '♦',
    title: 'BIS Hallmarked',
    desc: 'Every gold piece carries the official BIS hallmark, guaranteeing purity you can trust.',
  },
  {
    icon: '◈',
    title: 'Expert Craftsmanship',
    desc: 'Handcrafted by artisans with over 25 years of experience in fine jewellery making.',
  },
  {
    icon: '⟳',
    title: '15-Day Easy Returns',
    desc: 'Not satisfied? Return within 15 days, no questions asked. Your happiness matters.',
  },
  {
    icon: '✧',
    title: 'Certified Gemstones',
    desc: 'Every gemstone comes with an independent laboratory certificate of authenticity.',
  },
];

const testimonials = [
  {
    name: 'Riya Chowdhury',
    loc: 'Gulshan, Dhaka',
    initial: 'R',
    text: '"The bridal set exceeded every expectation. The craftsmanship is extraordinary and the gold quality impeccable."',
  },
  {
    name: 'Arif Hossain',
    loc: 'Dhanmondi, Dhaka',
    initial: 'A',
    text: '"The diamond ring left my wife speechless. BIS certification gave me full confidence in the purchase."',
  },
  {
    name: 'Nusrat Jahan',
    loc: 'Chittagong',
    initial: 'N',
    text: '"The pearl drop earrings are absolutely stunning. I wear them to every occasion without fail."',
  },
];

// Count up hook
function useCountUp(target, started) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let v = 0;
    const step = target / 60;
    const t = setInterval(() => {
      v = Math.min(v + step, target);
      setVal(Math.round(v));
      if (v >= target) clearInterval(t);
    }, 22);
    return () => clearInterval(t);
  }, [target, started]);
  return val;
}

function StatBlock({ count, suffix = '+', label, started }) {
  const val = useCountUp(count, started);
  const display = val >= 1000 ? `${Math.round(val / 1000)}K` : val;
  return (
    <div className="text-center px-[clamp(16px,3.5vw,44px)] border-r border-gold/[0.12] last:border-r-0">
      <p className="font-serif text-[clamp(28px,3.5vw,40px)] font-semibold text-gold-gradient leading-none">
        {display}
        {suffix}
      </p>
      <p className="text-[9px] font-semibold tracking-[0.25em] uppercase text-ink-700 mt-2">
        {label}
      </p>
    </div>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statsReady, setStatsReady] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useReveal();

  useEffect(() => {
    // Hero animation
    const t1 = setTimeout(() => setHeroVisible(true), 100);
    // Stats counter trigger
    const t2 = setTimeout(() => setStatsReady(true), 1200);
    // Fetch real products
    axios
      .get(`${API}/products?active=true`)
      .then(r => setProducts(r.data.data?.slice(0, 6) || []))
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="bg-ink">
      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section
        className="relative min-h-[92vh] flex flex-col items-center justify-center text-center
        px-[clamp(20px,6vw,80px)] pt-10 pb-24 overflow-hidden"
      >
        {/* BG radials */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(201,168,76,0.07), transparent 60%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 40% 40% at 15% 20%, rgba(201,168,76,0.04), transparent 55%)',
            }}
          />
        </div>

        {/* Rotating rings */}
        <div
          className="ring-ornament absolute w-[min(600px,80vw)] h-[min(600px,80vw)]
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div
          className="ring-ornament ring-ornament-2 absolute w-[min(440px,60vw)] h-[min(440px,60vw)]
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-gold/[0.04]"
        />
        <div
          className="ring-ornament ring-ornament-3 absolute w-[min(280px,40vw)] h-[min(280px,40vw)]
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-gold/[0.08]"
        />

        {/* Decorative corners */}
        {[
          'top-[18%] left-[6%] border-t border-l',
          'top-[18%] right-[6%] border-t border-r',
          'bottom-[18%] left-[6%] border-b border-l',
          'bottom-[18%] right-[6%] border-b border-r',
        ].map((cls, i) => (
          <div
            key={i}
            className={`absolute w-12 h-12 border-gold/20 ${cls}
            transition-all duration-1000 ${heroVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
            style={{ transitionDelay: `${200 + i * 100}ms` }}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 max-w-[740px]">
          <div
            className={`inline-block text-[10px] font-semibold tracking-[0.35em] uppercase
            text-gold border border-gold/25 bg-gold/5 px-5 py-2 mb-8
            transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '300ms' }}
          >
            Est. 1998 · Dhaka, Bangladesh
          </div>

          <h1
            className={`font-serif text-[clamp(52px,10vw,108px)] font-light leading-[0.95]
            text-cream transition-all duration-900 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '500ms' }}
          >
            Timeless
          </h1>
          <h1
            className={`font-serif text-[clamp(52px,10vw,108px)] font-bold italic leading-[0.95]
            text-gold-shimmer transition-all duration-900 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '650ms' }}
          >
            Elegance
          </h1>

          {/* Gold line */}
          <div
            className={`w-20 h-px mx-auto mt-7 mb-7 divider-gold
            transition-all duration-700 ${heroVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}
            style={{ transitionDelay: '850ms' }}
          />

          <p
            className={`text-[clamp(14px,1.6vw,17px)] text-ink-700 font-light leading-[1.9]
            max-w-[460px] mx-auto mb-10
            transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '950ms' }}
          >
            Exquisite gold and diamond jewellery, handcrafted by master artisans
            for life's most precious moments.
          </p>

          <div
            className={`flex gap-4 justify-center flex-wrap
            transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '1100ms' }}
          >
            <Link to="/products">
              <button
                className="hoverable btn-shimmer text-[10px] font-semibold tracking-[0.22em] uppercase
                px-9 py-4 bg-gold-gradient text-ink
                hover:-translate-y-1 hover:shadow-gold-md transition-all duration-300"
              >
                Explore Collections
              </button>
            </Link>
            <Link to="/products?category=Wedding+Jewellery">
              <button
                className="hoverable text-[10px] font-medium tracking-[0.22em] uppercase
                px-9 py-4 border border-gold/40 text-gold bg-transparent
                hover:border-gold hover:bg-gold/5 hover:-translate-y-1 transition-all duration-300"
              >
                Bridal Collection
              </button>
            </Link>
          </div>

          {/* Stats row */}
          <div
            className={`flex flex-wrap justify-center mt-16 pt-8 border-t border-gold/[0.1]
            transition-all duration-700 ${heroVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDelay: '1300ms' }}
          >
            <StatBlock
              count={25}
              suffix="+"
              label="Years of Craft"
              started={statsReady}
            />
            <StatBlock
              count={10000}
              suffix="+"
              label="Happy Clients"
              started={statsReady}
            />
            <StatBlock
              count={5000}
              suffix="+"
              label="Designs"
              started={statsReady}
            />
            <StatBlock
              count={100}
              suffix="%"
              label="Certified Gold"
              started={statsReady}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2
          flex flex-col items-center gap-2
          transition-all duration-700 ${heroVisible ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: '1600ms' }}
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-ink-600">
            Scroll
          </span>
          <div className="w-px h-12 overflow-hidden relative bg-gold/10">
            <div
              className="absolute w-full h-full animate-scroll-line"
              style={{
                background: 'linear-gradient(to bottom, #C9A84C, transparent)',
              }}
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          MARQUEE STRIP
      ════════════════════════════════════════ */}
      <div className="bg-ink-50 border-y border-ink-300 py-4 overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track-2">
          {Array(4)
            .fill(null)
            .map((_, k) => (
              <div key={k} className="flex">
                {[
                  'BIS Hallmarked',
                  'Certified Diamonds',
                  'Master Craftsmen',
                  '25 Years Legacy',
                  'Free Shipping',
                  'Easy Returns',
                ].map(t => (
                  <div
                    key={t}
                    className="flex items-center gap-7 px-12 border-r border-ink-300"
                  >
                    <span className="text-gold text-base">♦</span>
                    <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-ink-700">
                      {t}
                    </span>
                  </div>
                ))}
              </div>
            ))}
        </div>
      </div>

      {/* ════════════════════════════════════════
          CATEGORIES
      ════════════════════════════════════════ */}
      <section className="py-[clamp(56px,8vw,96px)] px-[clamp(20px,6vw,80px)] bg-ink-50">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading label="Our Collections" center className="reveal">
            Shop by Category
          </SectionHeading>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px">
            {categories.map((cat, i) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.name}`}
                className={`reveal hoverable block group bg-ink-100 border border-ink-300 p-7 text-center
                  transition-all duration-400
                  hover:-translate-y-2 hover:border-gold/50 hover:shadow-gold-sm`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="block text-[38px] mb-3 transition-transform duration-400 group-hover:scale-115 group-hover:animate-float">
                  {cat.emoji}
                </span>
                <p className="font-serif text-[16px] font-semibold text-cream mb-1 group-hover:text-gold-300 transition-colors">
                  {cat.name}
                </p>
                <p className="text-ink-700 text-[11px] leading-snug">
                  {cat.sub}
                </p>
                <div className="w-0 h-px mx-auto mt-3 divider-gold transition-all duration-400 group-hover:w-8" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FEATURED PRODUCTS (real backend data)
      ════════════════════════════════════════ */}
      <section className="py-[clamp(56px,8vw,96px)] px-[clamp(20px,6vw,80px)] bg-ink">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12 reveal">
            <SectionHeading label="Handpicked" className="mb-0">
              Featured{' '}
              <em className="font-serif italic text-gold-300">Pieces</em>
            </SectionHeading>
            <Link
              to="/products"
              className="hoverable text-[11px] font-medium tracking-[0.2em] uppercase text-gold
                pb-0.5 border-b border-gold/40 hover:border-gold transition-colors duration-200"
            >
              View All Collections →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-24">
              <div className="w-10 h-10 rounded-full border-2 border-ink-400 border-t-gold animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <div className="border border-ink-300 py-24 text-center">
              <p className="font-serif text-xl text-ink-700">
                No pieces available yet
              </p>
              <p className="text-ink-600 text-sm mt-2">
                Check back soon for our latest collection
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
              {products.map((p, i) => (
                <ProductCard key={p._id} product={p} delay={i * 80} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════
          GOLD MARQUEE BANNER
      ════════════════════════════════════════ */}
      <div
        className="py-3.5 overflow-hidden"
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
              <span key={k} className="flex gap-12">
                {[
                  '✦ BIS Hallmarked Gold',
                  '✦ Certified Diamonds',
                  '✦ Free Shipping',
                  '✦ 15-Day Returns',
                  '✦ Lifetime Polishing',
                  '✦ Gift Wrapping',
                ].map(t => (
                  <span
                    key={t}
                    className="text-[10px] font-bold tracking-[0.25em] uppercase text-ink pr-12"
                  >
                    {t}
                  </span>
                ))}
              </span>
            ))}
        </div>
      </div>

      {/* ════════════════════════════════════════
          THE ANOY PROMISE
      ════════════════════════════════════════ */}
      <section className="py-[clamp(56px,8vw,96px)] px-[clamp(20px,6vw,80px)] bg-ink-50">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading label="Why Choose Us" center className="reveal">
            The Anoy{' '}
            <em className="font-serif italic text-gold-300">Promise</em>
          </SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
            {promises.map((p, i) => (
              <div
                key={p.title}
                className="reveal hoverable group bg-ink-100 border border-ink-300 p-9
                  relative overflow-hidden transition-all duration-400
                  hover:-translate-y-1 hover:border-gold/30"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent
                  scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                />
                <p
                  className="font-serif text-[30px] text-gold opacity-60 mb-5 group-hover:opacity-100 group-hover:scale-110
                  transition-all duration-400 inline-block"
                >
                  {p.icon}
                </p>
                <h3 className="font-serif text-[20px] font-semibold text-cream mb-3">
                  {p.title}
                </h3>
                <p className="text-ink-700 text-[13px] leading-[1.85]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════ */}
      <section
        className="py-[clamp(56px,8vw,96px)] px-[clamp(20px,6vw,80px)] bg-ink"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.04), transparent 70%), #080A0E',
        }}
      >
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading label="Client Stories" center className="reveal">
            What They <em className="font-serif italic text-gold-300">Say</em>
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="reveal hoverable group bg-ink-100 border-t-2 border-t-ink-300 border-x border-b border-ink-300 p-8
                  transition-all duration-400 hover:border-t-gold hover:-translate-y-1"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <p className="text-gold tracking-[3px] text-sm mb-5">★★★★★</p>
                <p className="font-serif text-[17px] italic font-light text-cream leading-[1.65] mb-7">
                  {t.text}
                </p>
                <div className="flex items-center gap-3 pt-5 border-t border-ink-300">
                  <div
                    className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center
                    text-[14px] font-bold text-ink border-2 border-gold/20"
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-cream">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-ink-700">{t.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CTA + NEWSLETTER
      ════════════════════════════════════════ */}
      <section className="py-[clamp(72px,10vw,120px)] px-[clamp(20px,6vw,80px)] bg-ink-50 relative overflow-hidden">
        {/* Floating ornaments */}
        {[
          'top-[10%] left-[4%]',
          'top-[15%] right-[6%]',
          'bottom-[12%] left-[8%]',
          'bottom-[18%] right-[4%]',
        ].map((pos, i) => (
          <span
            key={i}
            className={`absolute font-serif text-[60px] text-gold/[0.06] select-none pointer-events-none animate-float ${pos}`}
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            {['◆', '◇', '◈', '♦'][i]}
          </span>
        ))}

        <div className="relative z-10 max-w-[560px] mx-auto text-center reveal">
          <SectionLabel center>Exclusive Access</SectionLabel>
          <h2 className="font-serif text-[clamp(34px,6vw,60px)] font-semibold text-cream leading-[1.08] mb-4">
            Find Your <em className="italic text-gold-300">Perfect Piece</em>
          </h2>
          <GoldLine className="w-12 mx-auto mb-6" />
          <p className="text-ink-700 text-[15px] leading-[1.85] mb-8">
            Subscribe for exclusive new arrivals, member-only offers and expert
            care tips for your precious jewellery.
          </p>
          <div className="flex max-w-[400px] mx-auto">
            <input
              type="email"
              placeholder="Your email address…"
              className="flex-1 bg-ink-200 border border-ink-300 border-r-0 px-4 py-3.5 text-sm
                text-cream outline-none placeholder:text-ink-600
                focus:border-gold transition-colors duration-200"
            />
            <button
              className="hoverable btn-shimmer text-[10px] font-semibold tracking-[0.2em] uppercase
              bg-gold-gradient text-ink px-6 border-0 whitespace-nowrap
              hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </div>
          <p className="text-ink-600 text-[11px] mt-3">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
