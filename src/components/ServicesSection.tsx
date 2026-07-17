'use client';
import React, { useEffect, useRef } from 'react';

const coreServices = [
  {
    icon: '🗺️',
    title: 'DTCP & HMDA Plots',
    description: 'Fully approved, clear title open plots with premium infrastructure ready for construction.',
  },
  {
    icon: '🏡',
    title: 'Gated Communities',
    description: 'High-end residential projects equipped with blacktop roads, drainage, water, and parks.',
  },
  {
    icon: '🌱',
    title: 'Agricultural Land',
    description: 'Premium farmland plots and farm villas in high-growth zones for high investment returns.',
  },
  {
    icon: '🏪',
    title: 'Commercial Space',
    description: 'Strategically located retail and office spaces along main highways for high business visibility.',
  }
];

const fastServices = [
  {
    icon: '⚡',
    title: '48-Hour Registration',
    description: 'Immediate completion of registration process within 2 days of booking confirmation.',
    highlight: 'Fastest in Market'
  },
  {
    icon: '📜',
    title: 'Instant Legal Check',
    description: 'Transparent title-deeds checking and full legal opinion report provided in minutes.',
    highlight: '100% Secure'
  },
  {
    icon: '📍',
    title: 'Immediate Spot Booking',
    description: 'Select your choice plot and get instant boundary demarcation and booking papers.',
    highlight: 'Instant Confirmation'
  },
  {
    icon: '💰',
    title: 'Fast Home Loan Approvals',
    description: 'Direct tie-ups with SBI, HDFC, LIC, and ICICI for swift property loan sanctions.',
    highlight: 'Zero Hassle'
  },
  {
    icon: '🚗',
    title: 'On-Demand Site Visits',
    description: 'Complimentary pick-up and drop service in premium vehicles for site tours 24/7.',
    highlight: 'Free Pickup'
  }
];

export default function ServicesSection() {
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

  return (
    <section id="services" className="py-16 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Our Offerings</span>
          <h2 className="section-title">
            Our Core
            <span className="text-accent"> Services</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Sri Venkateshwara Real Estate offers premium land solutions, rapid documentation, 
            and customized investment advisory for maximum appreciation.
          </p>
        </div>

        {/* Core Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {coreServices.map((service, idx) => (
            <div
              key={service.title}
              className="reveal bg-secondary rounded-xl p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-primary mb-2 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fast Services Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-gold/10 text-gold mb-3">Express Assistance</span>
          <h2 className="section-title">
            Express & 
            <span className="text-gold"> Fast Services</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            We value your time. That is why we provide instant solutions to ensure your property buying journey is smooth and quick.
          </p>
        </div>

        {/* Fast Services List/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fastServices.map((service, idx) => (
            <div
              key={service.title}
              className="reveal bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Decorative Accent Background Circle */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
              
              <div className="flex justify-between items-start mb-4">
                <div className="text-3xl bg-white/10 p-2 rounded-lg text-gold-light group-hover:rotate-12 transition-transform duration-300">
                  {service.icon}
                </div>
                <span className="text-[10px] font-heading font-semibold uppercase tracking-wider bg-gold text-white px-2 py-0.5 rounded-full">
                  {service.highlight}
                </span>
              </div>
              
              <h3 className="font-display font-bold text-lg text-gold-light mb-2">
                {service.title}
              </h3>
              <p className="font-body text-white/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
