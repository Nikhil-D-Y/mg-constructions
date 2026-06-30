import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'MG Constructions brought our dream home to life — flawless finishing, stunning elevation, and delivered on the promised date. We couldn\'t be happier.',
    author: 'Ramesh K.',
    location: 'Bengaluru',
    project: 'Residential Villa',
    rating: 5,
  },
  {
    quote:
      'The team was professional and transparent from day one. They handled everything without any hassle and kept us updated throughout. Truly a trustworthy builder.',
    author: 'Priya & Suresh M.',
    location: 'Mysuru',
    project: 'Duplex Construction',
    rating: 5,
  },
  {
    quote:
      'Their modern elevation design transformed our home completely. Neighbors ask about it every day! MG Constructions has a real eye for design.',
    author: 'Anand T.',
    location: 'Hubli',
    project: 'Elevation Redesign',
    rating: 5,
  },
];

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-brand-offwhite">
      <div className="section-wrapper">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="eyebrow">Client Stories</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-brand-navy leading-tight mb-4">
            What Our Clients Say
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-gray-600 text-lg mt-2">
            Nothing speaks louder than the words of the families and businesses we've built for.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-7 shadow-md border border-brand-concrete/50 hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col reveal delay-${i * 150 + 100}`}
            >
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center mb-5">
                <Quote size={18} className="text-brand-gold" />
              </div>

              <Stars count={t.rating} />

              <p className="text-gray-700 text-sm leading-relaxed mt-4 flex-1 italic">
                "{t.quote}"
              </p>

              <div className="mt-6 pt-4 border-t border-brand-concrete/40 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-brand-navy text-sm">{t.author}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
                <span className="text-xs bg-brand-gold/10 text-brand-gold font-medium px-3 py-1 rounded-full">
                  {t.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
