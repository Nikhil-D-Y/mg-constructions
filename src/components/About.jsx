import { CheckCircle2 } from 'lucide-react';

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&w=900&q=80';

const PILLARS = [
  'Quality Construction with premium materials',
  'Transparent Communication at every stage',
  'On-Time Project Delivery, always',
  'Modern Architectural Designs',
  'Cost-Effective Solutions without compromise',
  'End-to-end turnkey building solutions',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-offwhite overflow-hidden">
      <div className="section-wrapper">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image column */}
          <div className="reveal-left relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={ABOUT_IMAGE}
                alt="Architectural house plan and design blueprint"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gold frame accent */}
              <div className="absolute inset-0 border-[3px] border-brand-gold/30 rounded-3xl pointer-events-none" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-brand-navy text-white rounded-2xl px-6 py-4 shadow-xl">
              <p className="font-display font-bold text-3xl text-brand-gold">12+</p>
              <p className="text-xs text-white/70 mt-0.5 uppercase tracking-wide">Years of Excellence</p>
            </div>

            {/* Decorative square */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-brand-gold/40 rounded-2xl -z-10" />
          </div>

          {/* Text column */}
          <div className="reveal">
            <p className="eyebrow">Who We Are</p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-brand-navy leading-tight mb-5">
              Your Trusted Partner in Modern Construction
            </h2>
            <div className="gold-rule" />
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Welcome to <span className="font-semibold text-brand-navy">MG Constructions &amp; Builders</span>, 
              a Karnataka-based construction company built on a foundation of integrity, craftsmanship, 
              and relentless commitment to quality.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From the first brick to the final finish, we manage every phase of your project — residential 
              homes, commercial spaces, modern elevations, and full interior works — with precision and care. 
              Our team of experienced architects, engineers, and builders brings your vision to life, on time 
              and within budget.
            </p>

            {/* Pillars grid */}
            <ul className="grid sm:grid-cols-2 gap-3">
              {PILLARS.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-2.5 text-sm text-gray-700 reveal delay-${(i % 4 + 1) * 100}`}
                >
                  <CheckCircle2 size={17} className="text-brand-gold mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary mt-10"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
