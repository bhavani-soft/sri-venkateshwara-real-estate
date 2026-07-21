'use client';
import React, { useEffect, useRef } from 'react';

const amenities = [
  { icon: '🛣️', label: '40ft & 60ft Roads', category: 'Infrastructure' },
  { icon: '💧', label: 'Underground Drainage', category: 'Infrastructure' },
  { icon: '💡', label: 'Street Lighting', category: 'Infrastructure' },
  { icon: '🚰', label: 'Footpaths', category: 'Infrastructure' },
  { icon: '🌳', label: 'Landscaped Parks', category: 'Green' },
  { icon: '🌱', label: 'Avenue Plantation', category: 'Green' },
  { icon: '🏡', label: 'Club House', category: 'Lifestyle' },
  { icon: '🏊', label: 'Swimming Pool', category: 'Lifestyle' },
  { icon: '🏋️', label: 'Gym & Fitness', category: 'Lifestyle' },
  { icon: '👶', label: "Children\'s Play Area", category: 'Lifestyle' },
  { icon: '🔒', label: '24/7 Security', category: 'Safety' },
  { icon: '📹', label: 'CCTV Surveillance', category: 'Safety' },
  { icon: '🚗', label: 'Ample Parking', category: 'Safety' },
  { icon: '📶', label: 'High-Speed Internet', category: 'Connectivity' },
  { icon: '📞', label: 'Intercom Facility', category: 'Connectivity' },
  { icon: '🏛️', label: 'Community Hall', category: 'Lifestyle' },
  { icon: '🛕', label: 'Temple / Prayer Hall', category: 'Lifestyle' },
  { icon: '🚌', label: 'Bus Stop Nearby', category: 'Connectivity' },
];

const locationHighlights = [
  { distance: '5 min', place: 'Maheshwaram Town', icon: '🏙️' },
  { distance: '10 min', place: 'Outer Ring Road (ORR)', icon: '🛣️' },
  { distance: '15 min', place: 'Pharma City', icon: '🏥' },
  { distance: '20 min', place: 'Rajiv Gandhi International Airport', icon: '✈️' },
  { distance: '25 min', place: 'HITEC City / Cyberabad', icon: '💻' },
  { distance: '30 min', place: 'Shamshabad', icon: '🏘️' },
  { distance: '15 min', place: 'Kothur Industrial Area', icon: '🏭' },
  { distance: '20 min', place: 'Shadnagar Town', icon: '🏢' },
];

export default function AmenitiesSection() {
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
    <section id="amenities" className="py-16 md:py-24 bg-secondary" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">World-Class Amenities</span>
          <h2 className="section-title">
            Everything You Need
            <span className="text-accent"> In One Place</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Our gated communities come equipped with premium amenities designed for
            modern living — from lush parks to state-of-the-art clubhouses.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-16 reveal">
          {amenities?.map((amenity, idx) => (
            <div
              key={amenity?.label}
              className="bg-white rounded-lg p-4 text-center shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group cursor-default"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {amenity?.icon}
              </div>
              <div className="font-body text-xs font-medium text-dark leading-tight">{amenity?.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{amenity?.category}</div>
            </div>
          ))}
        </div>

        {/* Location Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Location Highlights */}
          <div className="reveal">
            <span className="badge bg-primary/10 text-primary mb-3">Prime Location</span>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-primary mb-2">
              Strategically Located in
              <span className="text-accent"> Mansanpally</span>
            </h3>
            <div className="section-divider mb-6" />
            <p className="font-body text-gray-600 text-sm leading-relaxed mb-6">
              Mansanpally (near Maheshwaram corridor) is one of Hyderabad\'s most rapidly growing 
              real estate hubs, offering direct access to the Outer Ring Road, Srisailam Highway, 
              Pharma City, and the International Airport.
            </p>
            <div className="space-y-3">
              {locationHighlights?.map((item) => (
                <div
                  key={item?.place}
                  className="flex items-center gap-4 bg-white rounded-lg p-3.5 shadow-card hover:shadow-card-hover transition-all duration-200 hover:-translate-x-1 group"
                >
                  <span className="text-2xl flex-shrink-0">{item?.icon}</span>
                  <div className="flex-1">
                    <div className="font-heading font-semibold text-sm text-dark">{item?.place}</div>
                  </div>
                  <div className="bg-accent text-white text-xs font-barlow font-semibold px-3 py-1 rounded-full flex-shrink-0">
                    {item?.distance}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="reveal">
            <span className="badge bg-primary/10 text-primary mb-3">Find Us</span>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-primary mb-2">
              Visit Our
              <span className="text-accent"> Office</span>
            </h3>
            <div className="section-divider mb-6" />
            <div className="map-container shadow-card-hover">
              <iframe
                src="https://maps.google.com/maps?cid=13100378036224352141&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Venkateshwara Real Estate location on Google Maps"
                className="rounded-lg"
              />
            </div>
            <div className="mt-4 bg-white rounded-lg p-4 shadow-card">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <div className="font-heading font-semibold text-primary text-sm font-bold">Sri Venkateshwara Real Estate</div>
                  <div className="font-body text-gray-500 text-xs mt-0.5 leading-relaxed">
                    Mansanpally X Road, Mansanpally, Maheshwaram Mandal,<br />
                    Ranga Reddy District, Telangana — 501359
                  </div>
                  <div className="flex flex-col sm:flex-row gap-x-3 gap-y-1 mt-2">
                    <a href="tel:+919966695266" className="text-xs text-accent font-semibold hover:underline">📞 +91 99666 95266 (Primary)</a>
                    <a href="tel:+919704229996" className="text-xs text-accent font-semibold hover:underline">📞 +91 97042 29996</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
