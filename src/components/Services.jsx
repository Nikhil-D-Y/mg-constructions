import {
  Home, Building2, PaintBucket, Hammer, Sofa, ShieldCheck
} from 'lucide-react';

const SERVICES = [
  {
    icon: Home,
    title: 'Residential Construction',
    desc: 'Custom homes designed and built to match your lifestyle — from compact villas to sprawling independent houses with premium finishes.',
    accent: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Building2,
    title: 'Commercial Construction',
    desc: 'Office spaces, retail outlets, and commercial complexes crafted with structural integrity, functional layouts, and modern aesthetics.',
    accent: 'bg-amber-50 text-amber-600',
  },
  {
    icon: PaintBucket,
    title: 'Elevation Design',
    desc: 'Give your building a standout identity with contemporary elevation designs — textured facades, feature walls, and statement entrances.',
    accent: 'bg-green-50 text-green-600',
  },
  {
    icon: Hammer,
    title: 'Renovation & Remodeling',
    desc: 'Transform your existing space with smart renovations — structural modifications, cosmetic upgrades, or a complete reimagining.',
    accent: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Sofa,
    title: 'Interior Works',
    desc: 'Complete interior solutions from modular kitchens and wardrobes to flooring, false ceilings, lighting design, and furniture.',
    accent: 'bg-purple-50 text-purple-600',
  },
  {
    icon: ShieldCheck,
    title: 'Turnkey Solutions',
    desc: 'End-to-end project management — we handle design, procurement, construction, and handover so you don\'t have to worry about a thing.',
    accent: 'bg-teal-50 text-teal-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-concrete/30">
      <div className="section-wrapper">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="eyebrow">What We Do</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-brand-navy leading-tight mb-4">
            Comprehensive Construction Services
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-gray-600 text-lg mt-2">
            From the foundation to the finishing, we deliver every aspect of construction with 
            skilled craftsmanship and quality materials.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className={`service-card group reveal delay-${(i % 3) * 100 + 100}`}
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 ${svc.accent} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} />
                </div>

                <h3 className="font-display font-semibold text-xl text-brand-navy mb-3">
                  {svc.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {svc.desc}
                </p>

                {/* Hover line */}
                <div className="mt-5 w-0 group-hover:w-12 h-0.5 bg-brand-gold transition-all duration-400 rounded-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
