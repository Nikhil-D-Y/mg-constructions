import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// FRONTEND-ONLY EMAIL DELIVERY (no backend / server needed)
// Powered by Formspree (free tier: 50 submissions/month → straight to your inbox)
//
// SETUP (2 minutes):
// 1. Go to https://formspree.io and sign up free
// 2. Create a new form, set the destination to your email
//    (e.g. info@mgconstructions.in)
// 3. Copy the Form ID from the endpoint they give you
//    e.g. https://formspree.io/f/abcdwxyz  →  Form ID = "abcdwxyz"
// 4. Paste it below
// ─────────────────────────────────────────────────────────────────────────────
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnjkbbdn";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Karnataka, India',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 XXXXX XXXXX',
    href: 'tel:+91XXXXXXXXXX',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@mgconstructions.in',
    href: 'mailto:info@mgconstructions.in',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon – Sat: 9:00 AM – 7:00 PM',
  },
];

function validate({ name, contact, message }) {
  if (!contact.trim()) return 'Please enter your phone number or email.';
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRx = /^[6-9]\d{9}$/;
  const cleaned = contact.replace(/\s+/g, '');
  if (!emailRx.test(cleaned) && !phoneRx.test(cleaned))
    return 'Enter a valid 10-digit mobile number or email address.';
  return null;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate(form);
    if (err) { setErrorMsg(err); return; }

    setErrorMsg('');
    setStatus('loading');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name || 'Not provided',
          contact: form.contact,
          message: form.message || 'No additional details',
          _subject: `New Enquiry from ${form.name || form.contact} — MG Constructions`,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setStatus('success');
      setForm({ name: '', contact: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-navy overflow-hidden">
      <div className="section-wrapper">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left: info */}
          <div className="reveal-left">
            <p className="eyebrow text-brand-gold">Get In Touch</p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white leading-tight mb-5">
              Let's Build Something
              <span className="text-brand-gold"> Great</span> Together
            </h2>
            <div className="gold-rule" />
            <p className="text-white/65 text-lg leading-relaxed mb-10">
              Ready to start your project? Drop your phone number or email below and our team 
              will reach out within 24 hours for a free consultation.
            </p>

            {/* Contact info list */}
            <ul className="flex flex-col gap-5">
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wide">{label}</p>
                    {href ? (
                      <a href={href} className="text-white hover:text-brand-gold transition-colors text-sm font-medium">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <div className="reveal">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
              <h3 className="font-display font-semibold text-white text-2xl mb-1">
                Request a Callback
              </h3>
              <p className="text-white/50 text-sm mb-7">
                Enter your contact — we'll reach out and schedule a free site consultation.
              </p>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <p className="text-white font-semibold text-lg">We've received your details!</p>
                  <p className="text-white/60 text-sm max-w-xs">
                    Our team will get back to you within 24 hours. Thank you for reaching out to MG Constructions.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-brand-gold text-sm mt-2 hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

                  {/* Name */}
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 tracking-wide">
                      Your Name <span className="text-white/30">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>

                  {/* Contact – phone or email */}
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 tracking-wide">
                      Phone Number or Email <span className="text-brand-gold">*</span>
                    </label>
                    <input
                      type="text"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      placeholder="9876543210  or  you@email.com"
                      className={`w-full bg-white/10 border text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors
                        ${errorMsg ? 'border-red-400' : 'border-white/20 focus:border-brand-gold'}`}
                    />
                    {errorMsg && (
                      <p className="flex items-center gap-1.5 text-red-400 text-xs mt-1.5">
                        <AlertCircle size={12} /> {errorMsg}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 tracking-wide">
                      Project Details <span className="text-white/30">(optional)</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Brief description — type of construction, location, budget range…"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                    />
                  </div>

                  {/* Error state */}
                  {status === 'error' && (
                    <p className="flex items-center gap-1.5 text-red-400 text-xs">
                      <AlertCircle size={12} />
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary justify-center mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send My Details
                      </>
                    )}
                  </button>

                  <p className="text-white/30 text-xs text-center mt-1">
                    Your information is safe with us. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
