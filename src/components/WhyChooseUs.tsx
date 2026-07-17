'use client';
import React, { useEffect, useRef } from 'react';

const features = [
{
  icon: '🏛️',
  title: 'RERA & DTCP Approved',
  description: 'All our projects are fully approved by RERA, DTCP, and HMDA ensuring complete legal compliance and peace of mind.',
  color: 'bg-blue-50',
  iconBg: 'bg-primary'
},
{
  icon: '📜',
  title: 'Clear Title Guarantee',
  description: 'Every property comes with verified, encumbrance-free titles. Our legal team ensures 100% transparent documentation.',
  color: 'bg-orange-50',
  iconBg: 'bg-accent'
},
{
  icon: '🌿',
  title: 'Vastu Compliant Plots',
  description: 'Our plots and villas are designed following Vastu Shastra principles for harmony, prosperity, and well-being.',
  color: 'bg-green-50',
  iconBg: 'bg-green-600'
},
{
  icon: '🛣️',
  title: 'Prime Connectivity',
  description: 'Located near Outer Ring Road, Pharma City, and IT hubs — ensuring excellent connectivity and future appreciation.',
  color: 'bg-purple-50',
  iconBg: 'bg-purple-600'
},
{
  icon: '💰',
  title: 'Best Investment Value',
  description: 'Maheshwaram is Hyderabad\'s fastest-growing corridor. Invest now and watch your property value multiply.',
  color: 'bg-yellow-50',
  iconBg: 'bg-gold'
},
{
  icon: '🤝',
  title: 'Trusted Partner',
  description: 'Over 15 years of excellence in real estate. 500+ satisfied families trust Sri Venkateshwara Real Estate.',
  color: 'bg-red-50',
  iconBg: 'bg-red-600'
}];


export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Why Choose Us</span>
          <h2 className="section-title">
            Why Sri Venkateshwara
            <span className="block text-accent">Real Estate?</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            With over 15 years of trusted service in Maheshwaram and surrounding Hyderabad areas,
            we bring you the best real estate opportunities with complete transparency.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features?.map((feature, idx) =>
          <div
            key={feature?.title}
            className={`reveal bg-white rounded-lg p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group`}
            style={{ transitionDelay: `${idx * 80}ms` }}>
            
              <div className={`feature-icon ${feature?.iconBg} text-white w-14 h-14`}>
                <span className="text-2xl">{feature?.icon}</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary mb-2 group-hover:text-accent transition-colors">
                {feature?.title}
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed">
                {feature?.description}
              </p>
            </div>
          )}
        </div>

        {/* About Content */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <span className="badge bg-primary/10 text-primary mb-3">About Us</span>
            <h2 className="section-title mb-4">
              Building Dreams near
              <span className="text-accent"> Mansanpally</span>
            </h2>
            <div className="section-divider mb-6" />
            <p className="font-body text-gray-600 leading-relaxed mb-4">
              Sri Venkateshwara Real Estate is a premier real estate agency based at
              Mansanpally X Road, Mansanpally, Telangana. We are a trusted name for plots,
              villas, and residential properties in and around Southern Hyderabad.
            </p>
            <p className="font-body text-gray-600 leading-relaxed mb-6">
              We specialize in the Maheshwaram–Shadnagar–Kothur belt — one of Hyderabad's fastest
              growing real estate corridors, driven by Pharma City, IT parks, and excellent ORR
              connectivity. Our mission is to help families and investors find their perfect property
              with complete transparency and legal clarity.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
              { label: 'Established', value: '2009' },
              { label: 'Projects Completed', value: '50+' },
              { label: 'Happy Customers', value: '500+' },
              { label: 'Acres Developed', value: '200+' }]?.
              map((item) =>
              <div key={item?.label} className="bg-secondary rounded-lg p-4 text-center">
                  <div className="font-display font-bold text-2xl text-primary">{item?.value}</div>
                  <div className="font-body text-xs text-gray-500 uppercase tracking-wider mt-1">{item?.label}</div>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary">
              
              Get Free Consultation
            </button>
          </div>

          <div className="reveal relative">
            <div className="relative rounded-lg overflow-hidden shadow-card-hover">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="Sri Venkateshwara Real Estate team at their Mansanpally office with property documents"
                className="w-full h-80 md:h-96 object-cover" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                      🏆
                    </div>
                    <div>
                      <div className="font-heading font-bold text-primary text-sm">Award Winning Developer</div>
                      <div className="font-body text-gray-500 text-xs">Best Real Estate Company — Telangana 2023</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-accent text-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-btn animate-float">
              <span className="font-display font-bold text-xl leading-none">15+</span>
              <span className="font-body text-xs">Years</span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}