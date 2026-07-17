'use client';
import React, { useState, useEffect, useRef } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Get In Touch</span>
          <h2 className="section-title">
            Book Your
            <span className="text-accent"> Free Consultation</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Interested in a property? Our expert team is ready to help you find the
            perfect plot or villa near Mansanpally X Road. Get a free consultation today!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 reveal">
            <div className="bg-primary rounded-lg p-8 text-white h-full">
              <h3 className="font-display font-bold text-2xl mb-2">Contact Us</h3>
              <p className="font-body text-white/70 text-sm mb-8">
                Reach out to us through any of the following channels. We\'re available
                Monday to Saturday, 9 AM to 7 PM.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-sm text-white/60 uppercase tracking-wider mb-1">Phone</div>
                    <a href="tel:+919966695266" className="font-body text-white hover:text-gold transition-colors block">+91 99666 95266 (Primary)</a>
                    <a href="tel:+919949602399" className="font-body text-white hover:text-gold transition-colors block">+91 99496 02399</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-sm text-white/60 uppercase tracking-wider mb-1">Email</div>
                    <a href="mailto:info@srivenkateshwararealestate.com" className="font-body text-white hover:text-gold transition-colors text-sm break-all">
                      info@srivenkateshwararealestate.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-sm text-white/60 uppercase tracking-wider mb-1">Office Address</div>
                    <p className="font-body text-white text-sm leading-relaxed">
                      Mansanpally X Road,<br />
                      Mansanpally, Maheshwaram Mandal,<br />
                      Ranga Reddy District, Telangana — 501359
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-sm text-white/60 uppercase tracking-wider mb-1">Working Hours</div>
                    <p className="font-body text-white text-sm">Mon – Sat: 9:00 AM – 7:00 PM</p>
                    <p className="font-body text-white/60 text-sm">Sunday: 10:00 AM – 4:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="font-heading font-semibold text-sm text-white/60 uppercase tracking-wider mb-3">Follow Us</div>
                <div className="flex gap-3">
                  {[
                    { icon: 'F', label: 'Facebook', href: '#' },
                    { icon: 'in', label: 'LinkedIn', href: '#' },
                    { icon: 'YT', label: 'YouTube', href: '#' },
                    { icon: 'IG', label: 'Instagram', href: '#' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold transition-colors duration-200"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919966695266?text=Hi%2C%20I%20am%20interested%20in%20your%20properties%20near%20Mansanpally"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-barlow font-semibold uppercase tracking-wider px-6 py-3 transition-colors duration-200 w-full"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 reveal">
            <div className="bg-secondary rounded-lg p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="font-display font-bold text-2xl text-primary mb-2">Thank You!</h3>
                  <p className="font-body text-gray-600">
                    Your enquiry has been received. Our team will contact you within 30 minutes.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', phone: '', email: '', propertyType: '', budget: '', message: '' }); }}
                    className="mt-6 btn-primary"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-bold text-2xl text-primary mb-2">Send Us a Message</h3>
                  <p className="font-body text-gray-500 text-sm mb-6">Fill in the form below and we\'ll get back to you within 30 minutes.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                          Phone Number <span className="text-accent">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="10-digit mobile number"
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="input-field"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                          Property Type
                        </label>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleChange}
                          className="input-field"
                        >
                          <option value="">Select type</option>
                          <option value="open-plots">Open Plots</option>
                          <option value="villas">Villas</option>
                          <option value="independent-houses">Independent Houses</option>
                          <option value="apartments">Apartments</option>
                          <option value="commercial">Commercial</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="input-field"
                        >
                          <option value="">Select budget</option>
                          <option value="10-25">₹10 – 25 Lakhs</option>
                          <option value="25-50">₹25 – 50 Lakhs</option>
                          <option value="50-1cr">₹50 Lakhs – 1 Cr</option>
                          <option value="1cr+">Above ₹1 Crore</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-heading text-xs font-semibold text-dark uppercase tracking-wider mb-1.5">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your requirements..."
                        className="input-field resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Get Free Consultation
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-400 text-center font-body">
                      By submitting, you agree to our privacy policy. We will contact you within 30 minutes.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
