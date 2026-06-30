import { HardHat, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const FOOTER_LINKS = {
  Services: [
    'Residential Construction',
    'Commercial Construction',
    'Elevation Design',
    'Renovation & Remodeling',
    'Interior Works',
    'Turnkey Solutions',
  ],
  Company: ['About Us', 'Our Projects', 'Working Process', 'Testimonials', 'Contact Us'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-6">
      <div className="section-wrapper">

        {/* Top grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-brand-gold">
                <HardHat size={20} className="text-white" />
              </span>
              <span className="font-display font-bold text-white text-lg">
                MG <span className="text-brand-gold">Constructions</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Karnataka's trusted partner for modern residential & commercial construction, elevation design, and interior works.
            </p>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li className="flex items-center gap-2 text-white/60">
                <MapPin size={14} className="text-brand-gold flex-shrink-0" />
                Karnataka, India
              </li>
              <li>
                <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                  <Phone size={14} className="text-brand-gold flex-shrink-0" />
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li>
                <a href="mailto:info@mgconstructions.in" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                  <Mail size={14} className="text-brand-gold flex-shrink-0" />
                  info@mgconstructions.in
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map(link => (
                  <li key={link}>
                    <button className="text-white/50 text-sm hover:text-brand-gold transition-colors text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Working hours */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Business Hours
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-white/50">
              <li>Monday – Saturday</li>
              <li className="text-brand-gold font-medium">9:00 AM – 7:00 PM</li>
              <li className="mt-2">Sunday: Closed</li>
            </ul>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary mt-6 !text-sm !py-2.5 !px-5"
            >
              Get a Free Quote
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-white/35 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} MG Constructions & Builders. All rights reserved. | Karnataka, India
          </p>
          <button
            onClick={scrollTop}
            className="flex items-center gap-1.5 text-white/40 hover:text-brand-gold text-xs transition-colors group"
          >
            Back to top
            <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
