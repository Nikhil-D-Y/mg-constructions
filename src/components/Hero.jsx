import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Phone } from 'lucide-react';

// Unsplash construction images (Indian construction sites / workers)
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80';

const STATS = [
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 12,  suffix: '+', label: 'Years Experience'  },
  { value: 500, suffix: '+', label: 'Happy Families'    },
  { value: 100, suffix: '%', label: 'On-Time Delivery'  },
];

function CountUp({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const step = Math.ceil(target / (duration / 16));
        const timer = setInterval(() => {
          setCount(prev => {
            if (prev + step >= target) { clearInterval(timer); return target; }
            return prev + step;
          });
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-3xl font-display font-bold text-white">
      {count}{suffix}
    </span>
  );
}

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Decorative gold bar – left edge */}
      <div className="absolute left-0 top-1/4 w-1 h-40 bg-brand-gold rounded-r-full opacity-80" />

      {/* Content */}
      <div className="section-wrapper relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <p className="eyebrow text-brand-gold animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}>
            Karnataka's Trusted Builders
          </p>

          {/* Headline */}
          <h1
            className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-6 animate-fade-up"
            style={{ animationDelay: '0.25s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Build Your Dream
            <br />
            With{' '}
            <span className="relative">
              <span className="text-brand-gold">Quality</span>
              <span className="absolute -bottom-1 left-0 right-0 h-[3px] shimmer-bar rounded-full" />
            </span>
            {' '}& Trust
          </h1>

          {/* Sub */}
          <p
            className="text-white/75 text-lg sm:text-xl max-w-xl leading-relaxed mb-10 animate-fade-up"
            style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Modern construction solutions for residential &amp; commercial projects —
            innovative designs, durable materials, and on-time delivery across Karnataka.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: '0.55s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <button onClick={scrollToContact} className="btn-primary">
              <Phone size={18} />
              Get Free Consultation
            </button>
            <button onClick={scrollToAbout} className="btn-outline">
              Explore Our Work
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20 animate-fade-up"
          style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
        >
          {STATS.map(stat => (
            <div key={stat.label} className="stat-card">
              <CountUp target={stat.value} suffix={stat.suffix} />
              <p className="text-white/70 text-xs mt-1 font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50 hover:text-white transition-colors animate-pulse2"
      >
        <span className="text-[11px] tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </button>

      {/* Bottom diagonal clip */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-brand-offwhite clip-diagonal-reverse" />
    </section>
  );
}
