import { MessageSquare, PencilRuler, HardHat, KeyRound } from 'lucide-react';

const STEPS = [
  {
    icon: MessageSquare,
    title: 'Consultation',
    desc: 'We begin by listening. Our team meets with you to deeply understand your vision, requirements, site conditions, and budget.',
    color: 'bg-blue-500',
  },
  {
    icon: PencilRuler,
    title: 'Planning & Design',
    desc: 'Our architects and designers create detailed construction plans, 3D concepts, and cost estimates — all tailored to your goals.',
    color: 'bg-amber-500',
  },
  {
    icon: HardHat,
    title: 'Construction',
    desc: 'Skilled site engineers and crews execute the approved plan using quality-certified materials, with strict quality checks at every stage.',
    color: 'bg-green-500',
  },
  {
    icon: KeyRound,
    title: 'Project Handover',
    desc: 'We walk you through the completed project, ensure every detail meets your approval, and hand over the keys — on time, every time.',
    color: 'bg-rose-500',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-brand-concrete/25">
      <div className="section-wrapper">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 reveal">
          <p className="eyebrow">How We Work</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-brand-navy leading-tight mb-4">
            Our Simple 4-Step Process
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-gray-600 text-lg mt-2">
            A clear, transparent journey from first meeting to final handover — no surprises, just results.
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:flex items-start gap-0">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === STEPS.length - 1;
            return (
              <div
                key={step.title}
                className={`flex-1 relative reveal delay-${i * 100 + 100}`}
              >
                {/* Connector line */}
                {!isLast && (
                  <div className="absolute top-6 left-1/2 w-full h-0.5 bg-brand-concrete z-0" />
                )}

                {/* Step circle */}
                <div className="relative z-10 flex flex-col items-center text-center px-5">
                  <div className={`w-12 h-12 rounded-full ${step.color} flex items-center justify-center shadow-lg mb-1`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-xs font-bold text-brand-gold mt-1 mb-3 tracking-widest">
                    STEP 0{i + 1}
                  </span>
                  <h3 className="font-display font-semibold text-brand-navy text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden flex flex-col gap-0">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === STEPS.length - 1;
            return (
              <div key={step.title} className={`flex gap-5 reveal delay-${i * 100 + 100}`}>
                {/* Left: icon + connector */}
                <div className="flex flex-col items-center">
                  <div className={`w-11 h-11 rounded-full ${step.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  {!isLast && <div className="w-0.5 flex-1 bg-brand-concrete my-2 min-h-[40px]" />}
                </div>

                {/* Right: content */}
                <div className={`pb-8 ${isLast ? '' : ''}`}>
                  <span className="text-xs font-bold text-brand-gold tracking-widest">STEP 0{i + 1}</span>
                  <h3 className="font-display font-semibold text-brand-navy text-lg mt-0.5 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
