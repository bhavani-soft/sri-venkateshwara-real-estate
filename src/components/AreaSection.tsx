'use client';
import React, { useEffect, useRef } from 'react';

const areas = [
  { name: 'Maheshwaram', count: '35+ Projects', highlight: true },
  { name: 'Kothur', count: '12+ Projects', highlight: false },
  { name: 'Shadnagar', count: '18+ Projects', highlight: false },
  { name: 'Kandukur', count: '8+ Projects', highlight: false },
  { name: 'Chevella', count: '6+ Projects', highlight: false },
  { name: 'Yacharam', count: '10+ Projects', highlight: false },
  { name: 'Ibrahimpatnam', count: '5+ Projects', highlight: false },
  { name: 'Rajendranagar', count: '7+ Projects', highlight: false },
];

const approvals = [
  { name: 'RERA', desc: 'Telangana RERA Registered', icon: '🏛️' },
  { name: 'DTCP', desc: 'Directorate of Town & Country Planning', icon: '📜' },
  { name: 'HMDA', desc: 'Hyderabad Metropolitan Dev. Authority', icon: '🏙️' },
  { name: 'TS RERA', desc: 'Telangana State RERA Approved', icon: '✅' },
];

export default function AreasSection() {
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
    const elements = sectionRef?.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Areas We Serve */}
        <div className="mb-16">
          <div className="text-center mb-10 reveal">
            <span className="badge bg-accent/10 text-accent mb-3">Service Areas</span>
            <h2 className="section-title">
              Areas We
              <span className="text-accent"> Serve</span>
            </h2>
            <div className="section-divider mx-auto mt-4 mb-4" />
            <p className="section-subtitle max-w-2xl mx-auto">
              We operate across Maheshwaram and surrounding areas in Hyderabad,
              covering all major growth corridors in Ranga Reddy District.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 reveal">
            {areas?.map((area, idx) => (
              <div
                key={area?.name}
                className={`rounded-lg p-5 text-center transition-all duration-300 hover:-translate-y-1 cursor-default ${
                  area?.highlight
                    ? 'bg-primary text-white shadow-card-hover'
                    : 'bg-secondary text-dark hover:bg-primary hover:text-white shadow-card'
                }`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className={`font-display font-bold text-lg mb-1 ${
                  area?.highlight ? 'text-gold' : ''
                }`}>
                  {area?.name}
                </div>
                <div className={`font-body text-xs ${
                  area?.highlight ? 'text-white/70' : 'text-gray-500'
                }`}>
                  {area?.count}
                </div>
                {area?.highlight && (
                  <span className="inline-block mt-2 text-xs bg-accent text-white px-2 py-0.5 rounded-full">HQ</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Approvals & Certifications */}
        <div className="reveal">
          <div className="text-center mb-8">
            <h3 className="font-display font-bold text-2xl text-primary">
              Approved & Certified by
              <span className="text-accent"> Authorities</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {approvals?.map((approval) => (
              <div
                key={approval?.name}
                className="bg-secondary rounded-lg p-6 text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{approval?.icon}</div>
                <div className="font-display font-bold text-xl text-primary mb-1">{approval?.name}</div>
                <div className="font-body text-xs text-gray-500 leading-tight">{approval?.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment CTA Banner */}
        <div className="mt-16 reveal">
          <div className="bg-section-gradient rounded-lg p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")',
            }} />
            <div className="relative z-10">
              <span className="badge bg-white/20 text-white mb-4">Investment Opportunity</span>
              <h3 className="font-display font-bold text-2xl md:text-4xl text-white mb-3">
                Maheshwaram — Hyderabad\'s
                <span className="text-gold"> Next Growth Hub</span>
              </h3>
              <p className="font-body text-white/80 max-w-2xl mx-auto mb-6 text-sm md:text-base">
                With Pharma City, IT parks, and ORR connectivity driving growth, property values
                in Maheshwaram have appreciated by 40%+ in the last 3 years. Invest now for
                maximum returns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-gold inline-flex items-center justify-center gap-2"
                >
                  Start Investing Today
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </button>
                <a
                  href="tel:+919876543210"
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary inline-flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  Call: +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
