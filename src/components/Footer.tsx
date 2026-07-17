'use client';
import React from 'react';
import Logo from './Logo';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-white">
      {/* CTA Banner */}
      <div className="bg-accent py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Ready to Find Your Dream Property?</h3>
            <p className="font-body text-white/80 text-sm mt-1">Call us now or visit our office at Mansanpally X Road, Telangana</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:+919966695266"
              className="flex items-center justify-center gap-2 bg-white text-accent font-barlow font-bold uppercase tracking-wider px-6 py-3 hover:bg-secondary transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              +91 99666 95266
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="flex items-center justify-center gap-2 bg-primary text-white font-barlow font-bold uppercase tracking-wider px-6 py-3 hover:bg-primary-light transition-colors"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <Logo lightText={true} />
              </div>
              <p className="font-body text-gray-400 text-sm leading-relaxed mb-4">
                Your trusted real estate partner in Mansanpally and Maheshwaram, Telangana.
                Specializing in RERA-approved plots, villas, and residential properties
                across Hyderabad\'s fastest-growing corridor.
              </p>
              <div className="flex gap-3">
                {[
                  { label: 'Facebook', icon: 'F' },
                  { label: 'Instagram', icon: 'IG' },
                  { label: 'YouTube', icon: 'YT' },
                  { label: 'LinkedIn', icon: 'in' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold transition-colors duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-sm mb-4 pb-2 border-b border-white/10">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Our Projects', id: 'projects' },
                  { label: 'Amenities', id: 'amenities' },
                  { label: 'Gallery', id: 'gallery' },
                  { label: 'Testimonials', id: 'testimonials' },
                  { label: 'Contact Us', id: 'contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className="font-body text-gray-400 hover:text-accent text-sm transition-colors flex items-center gap-2 group"
                    >
                      <svg className="w-3 h-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                      </svg>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div>
              <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-sm mb-4 pb-2 border-b border-white/10">
                Our Projects
              </h4>
              <ul className="space-y-2">
                {[
                  'SV Green Valley',
                  'SV Sai Residency',
                  'SV Tirumala Heights',
                  'SV Venkateswara Enclave',
                  'SV Venkateswara Nagar',
                  'SV Laxmi Gardens',
                ].map((project) => (
                  <li key={project}>
                    <button
                      onClick={() => scrollTo('projects')}
                      className="font-body text-gray-400 hover:text-accent text-sm transition-colors flex items-center gap-2 group"
                    >
                      <svg className="w-3 h-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                      </svg>
                      {project}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-sm mb-4 pb-2 border-b border-white/10">
                Contact Info
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <p className="font-body text-gray-400 text-sm leading-relaxed">
                    Mansanpally X Road, Mansanpally,<br />
                    Maheshwaram Mandal, RR Dist., Telangana 501359
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  <div>
                    <a href="tel:+919966695266" className="font-body text-gray-400 hover:text-accent text-sm transition-colors block">+91 99666 95266</a>
                    <a href="tel:+919949602399" className="font-body text-gray-400 hover:text-accent text-sm transition-colors block">+91 99496 02399</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  <a href="mailto:info@srivenkateshwararealestate.com" className="font-body text-gray-400 hover:text-accent text-sm transition-colors break-all">
                    info@srivenkateshwararealestate.com
                  </a>
                </div>

                {/* Certifications */}
                <div className="pt-2">
                  <div className="font-heading text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Certifications</div>
                  <div className="flex flex-wrap gap-2">
                    {['RERA', 'DTCP', 'HMDA', 'TS RERA'].map((cert) => (
                      <span key={cert} className="badge bg-white/10 text-white text-xs">{cert}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-gray-500 text-xs text-center sm:text-left">
            &copy; 2026 Sri Venkateshwara Real Estate. All rights reserved. | Mansanpally, Telangana
          </p>
          <div className="flex gap-4">
            <button className="font-body text-gray-500 hover:text-accent text-xs transition-colors">Privacy Policy</button>
            <button className="font-body text-gray-500 hover:text-accent text-xs transition-colors">Terms of Use</button>
            <button className="font-body text-gray-500 hover:text-accent text-xs transition-colors">Disclaimer</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

