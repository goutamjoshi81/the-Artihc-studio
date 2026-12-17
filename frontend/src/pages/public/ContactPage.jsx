import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin, MessageSquare, CheckCircle2 } from 'lucide-react';
import { studioStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import PageHeroBanner from '../../components/common/PageHeroBanner';

export default function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Book a free call or visit THE ARTIHC STUDIO in Bengaluru, Hyderabad, or Tirupati.'
  );

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialProject = searchParams.get('project') || '';
  const initialService = searchParams.get('service') || '';
  const initialLocation = searchParams.get('location') || 'Bengaluru';
  const initialArea = searchParams.get('area') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project_type: initialProject || initialService || 'Home / Villa Design',
    location: initialLocation,
    area: initialArea || '2,000 – 5,000 sq. ft.',
    budget: 'Let’s Discuss',
    message: initialProject
      ? `Hi, I would like to ask about a project like ${initialProject}.`
      : '',
    consent: true
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.consent) return;
    setIsSubmitting(true);

    setTimeout(() => {
      studioStore.submitEnquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        project_type: formData.project_type,
        location: formData.location,
        area: formData.area,
        budget: formData.budget,
        message: formData.message
      });
      setIsSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const generateWhatsAppUrl = () => {
    const text = `*New Enquiry — THE ARTIHC STUDIO*
*Name:* ${formData.name || 'Not entered'}
*Phone:* ${formData.phone || 'Not entered'}
*Email:* ${formData.email || 'Not entered'}
*Looking For:* ${formData.project_type}
*City:* ${formData.location}
*Approx. Size:* ${formData.area}
*Budget:* ${formData.budget}
*Message:* ${formData.message || 'Hi, I would like to book a call.'}`;

    return `https://wa.me/917799392012?text=${encodeURIComponent(text)}`;
  };

  return (
    <main className="w-full bg-pure text-ink">
      <PageHeroBanner
        eyebrow="Contact Us"
        title="Let’s talk about your home"
        subtitle="Send us a quick message below or chat directly on WhatsApp. Our team replies within one working day."
        image="/images/montique_gal2.jpg"
        alt="Modern kitchen and interior design consultation"
        scrollTargetId="contact-form-section"
        primaryAction={{
          label: 'Send a Message',
          onClick: () => {
            const el = document.getElementById('contact-form-section');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        secondaryAction={{
          label: 'Chat on WhatsApp',
          href: generateWhatsAppUrl(),
          external: true
        }}
      />

      <section id="contact-form-section" className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-7 rounded-3xl bg-midnight text-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Call or Email Us
              </div>
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:theartihcstudio@gmail.com"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-emeraldAccent shrink-0" />
                  <span>theartihcstudio@gmail.com</span>
                </a>
                <a
                  href="tel:+917799392012"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-emeraldAccent shrink-0" />
                  <span>+91 77993 92012</span>
                </a>
                <a
                  href="tel:+919705107683"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-emeraldAccent shrink-0" />
                  <span>+91 97051 07683</span>
                </a>
                <a
                  href="tel:+917032388422"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-emeraldAccent shrink-0" />
                  <span>+91 70323 88422</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { city: 'Bengaluru', address: 'HSR Layout & Indiranagar, Bengaluru' },
                { city: 'Hyderabad', address: 'Jubilee Hills & Kokapet, Hyderabad' },
                { city: 'Tirupati', address: 'Karakambadi Road, Tirupati' }
              ].map((hub) => (
                <div key={hub.city} className="p-5 rounded-2xl bg-studioGrey border border-studioBorder space-y-1">
                  <div className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                    <MapPin className="w-4 h-4 text-ink" />
                    <span>{hub.city}</span>
                  </div>
                  <p className="text-xs text-inkMuted">{hub.address}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-pure border border-studioBorder shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Send Us a Message
                  </h2>
                  <p className="text-xs text-inkMuted">
                    Fill in your details below and we will call you back.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="form-label">Your Name *</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">Phone / WhatsApp *</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98490 00000"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@domain.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="location" className="form-label">Your City *</label>
                    <input
                      id="location"
                      type="text"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Bengaluru / Hyderabad / Tirupati"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="project_type" className="form-label">What Do You Need?</label>
                    <select
                      id="project_type"
                      name="project_type"
                      value={formData.project_type}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="Home / Villa Design">Home / Villa Design</option>
                      <option value="Apartment Interiors">Apartment Interiors</option>
                      <option value="Designer Wardrobes & Appliances">Designer Wardrobes &amp; Appliances</option>
                      <option value="Office / Shop Design">Office / Shop Design</option>
                      <option value="Complete Home Build">Complete Home Build</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="area" className="form-label">Room / Home Size</label>
                    <input
                      id="area"
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="e.g. 2,500 sq. ft."
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="form-label">Budget (Optional)</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="Let’s Discuss">Let’s Discuss</option>
                      <option value="Under ₹15 Lakh">Under ₹15 Lakh</option>
                      <option value="₹15 Lakh – ₹50 Lakh">₹15 Lakh – ₹50 Lakh</option>
                      <option value="₹50 Lakh – ₹1.5 Cr">₹50 Lakh – ₹1.5 Cr</option>
                      <option value="₹1.5 Cr+">₹1.5 Cr+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you are looking for or when you plan to start..."
                    className="form-textarea"
                  />
                </div>

                <label className="flex items-start gap-3 text-xs text-inkMuted cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-0.5 accent-[#111111] w-4 h-4"
                  />
                  <span>
                    I allow THE ARTIHC STUDIO to contact me on phone, email, or WhatsApp for this request.
                  </span>
                </label>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-kinetic flex-1 py-4 px-6 rounded-full bg-ink text-white text-xs font-semibold hover:bg-midnight disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-kinetic py-4 px-6 rounded-full border border-studioBorder text-ink text-xs font-semibold hover:border-ink flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-6 animate-reveal">
                <div className="w-14 h-14 rounded-full bg-emeraldAccent/15 mx-auto flex items-center justify-center text-[#0D8A44]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-semibold text-ink">
                    Message Received!
                  </h2>
                  <p className="text-sm text-inkMuted max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name || 'friend'}. Our team will call or WhatsApp you shortly regarding{' '}
                    <strong className="text-ink">{formData.project_type}</strong> in{' '}
                    <strong className="text-ink">{formData.location}</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-kinetic inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:brightness-95"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-kinetic px-6 py-3.5 rounded-full border border-studioBorder text-xs font-semibold text-ink hover:border-ink"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
