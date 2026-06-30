import { ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Modern Villa, Bengaluru',
    category: 'Residential Construction',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Duplex Elevation, Mysuru',
    category: 'Elevation Design',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Commercial Complex, Hubli',
    category: 'Commercial Construction',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Luxury Interior, Bengaluru',
    category: 'Interior Works',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Home Renovation, Mangaluru',
    category: 'Renovation & Remodeling',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Terrace & Balcony Design',
    category: 'Terrace Design',
    image: 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-brand-offwhite">
      <div className="section-wrapper">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="eyebrow">Our Portfolio</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-brand-navy leading-tight mb-4">
            Projects We're Proud Of
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-gray-600 text-lg mt-2">
            Every project is a story of trust, precision, and pride. Here's a glimpse of what we've built.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              className={`group relative rounded-2xl overflow-hidden shadow-md card-lift reveal delay-${(i % 3) * 100 + 100} ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              style={{ aspectRatio: i === 0 ? '16/9' : '4/3' }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-400" />

              {/* Category badge – always visible */}
              <span className="absolute top-4 left-4 bg-brand-gold text-white text-xs font-semibold px-3 py-1 rounded-full">
                {project.category}
              </span>

              {/* Title on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                <h3 className="font-display font-semibold text-white text-xl">
                  {project.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-brand-gold text-sm mt-1">
                  View Details <ExternalLink size={13} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
