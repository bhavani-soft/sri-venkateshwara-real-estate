'use client';
import React, { useEffect, useRef } from 'react';

const propertyTypes = [
{
  icon: '🏞️',
  title: 'Open Plots',
  description: 'DTCP & HMDA approved open plots in prime locations across Maheshwaram and surrounding areas.',
  count: '200+ Plots',
  image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
  imageAlt: 'Open plots with clear roads and green surroundings in Maheshwaram Hyderabad',
  color: 'from-green-600 to-green-800'
},
{
  icon: '🏡',
  title: 'Luxury Villas',
  description: 'Premium gated community villas with world-class amenities and Vastu-compliant designs.',
  count: '80+ Villas',
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
  imageAlt: 'Luxury villa with modern architecture and garden in gated community near Hyderabad',
  color: 'from-blue-600 to-blue-800'
},
{
  icon: '🏠',
  title: 'Independent Houses',
  description: '3 & 4 BHK independent houses with private gardens, parking, and premium finishes.',
  count: '50+ Houses',
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
  imageAlt: 'Independent house with modern design and garden in residential area near Maheshwaram',
  color: 'from-orange-600 to-orange-800'
},
{
  icon: '🏢',
  title: 'Apartments',
  description: 'Modern 2 & 3 BHK apartments in well-connected locations with all amenities.',
  count: '120+ Flats',
  image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
  imageAlt: 'Modern apartment building with balconies and parking in Hyderabad residential area',
  color: 'from-purple-600 to-purple-800'
}];


export default function PropertyTypesSection() {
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
    <section className="py-16 md:py-20 bg-secondary" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Property Types</span>
          <h2 className="section-title">
            Explore by
            <span className="text-accent"> Property Type</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            From open plots to luxury villas, we have the perfect property for every
            budget and lifestyle in Maheshwaram and Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {propertyTypes?.map((type, idx) =>
          <div
            key={type?.title}
            className="reveal group cursor-pointer"
            style={{ transitionDelay: `${idx * 80}ms` }}
            onClick={() => {
              const el = document.getElementById('projects');
              if (el) el?.scrollIntoView({ behavior: 'smooth' });
            }}>
            
              <div className="relative rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                  src={type?.image}
                  alt={type?.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                
                  <div className={`absolute inset-0 bg-gradient-to-t ${type?.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-5xl mb-2">{type?.icon}</span>
                    <h3 className="font-display font-bold text-xl text-shadow">{type?.title}</h3>
                    <span className="badge bg-white/20 text-white text-xs mt-2">{type?.count}</span>
                  </div>
                </div>
                {/* Content */}
                <div className="bg-white p-4">
                  <p className="font-body text-gray-500 text-sm leading-relaxed">{type?.description}</p>
                  <div className="mt-3 flex items-center text-accent text-sm font-heading font-semibold group-hover:gap-2 transition-all">
                    View Properties
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}