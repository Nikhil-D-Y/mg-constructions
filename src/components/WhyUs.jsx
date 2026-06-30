import { Award, Lightbulb, Users, Eye, Clock, Heart } from "lucide-react";

const REASONS = [
  {
    icon: Award,
    title: "Quality Workmanship",
    desc: "We never cut corners. Premium-grade materials and skilled labour ensure structures that last generations.",
  },
  {
    icon: Lightbulb,
    title: "Modern Designs",
    desc: "Our architects stay ahead of trends — clean lines, smart layouts, and timeless aesthetics.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Over a decade of field experience across 200+ projects in residential and commercial segments.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    desc: "Clear contracts, regular progress updates, and zero hidden costs — you're always in the loop.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    desc: "We respect your time. Detailed scheduling and disciplined execution mean we meet every deadline.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    desc: "Our relationship doesn't end at handover. Post-construction support and warranty coverage included.",
  },
];

const BG_IMAGE =
  "https://images.unsplash.com/photo-1590644365607-f4e6c8d77e72?auto=format&fit=crop&w=1920&q=70";

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-28 overflow-hidden">
      {/* Dark construction bg */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-brand-navy/88" />

      <div className="section-wrapper relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="eyebrow text-brand-gold">Why MG Constructions</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight mb-4">
            Built Different, By Design
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-black/65 text-lg mt-2">
            We combine technical expertise with genuine care for every client to
            deliver something truly exceptional.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`group p-7 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm
                            hover:bg-white/10 hover:border-brand-gold/40 transition-all duration-300
                            reveal delay-${(i % 3) * 100 + 100}`}
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center mb-5 group-hover:bg-brand-gold/25 transition-colors">
                  <Icon size={20} className="text-brand-gold" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {reason.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
