'use client';
import React, { useEffect, useRef } from 'react';

const galleryImages = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1439b696f-1769532398115.png",
  alt: 'Luxury villa exterior with modern architecture and landscaped garden in Maheshwaram',
  category: 'Villas',
  span: 'col-span-2 row-span-2'
},
{
  src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  alt: 'Modern living room interior with premium furnishings in Sri Venkateshwara villa',
  category: 'Interiors',
  span: ''
},
{
  src: "https://images.unsplash.com/photo-1538430989507-797d5e4ba836",
  alt: 'Spacious bedroom with natural light and elegant decor in residential villa',
  category: 'Interiors',
  span: ''
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_172401503-1774548188721.png",
  alt: 'Aerial view of plotted development with wide roads and green spaces in Maheshwaram',
  category: 'Plots',
  span: ''
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_17be10f3c-1775995539511.png",
  alt: 'Gated community entrance with security cabin and landscaping in Hyderabad',
  category: 'Community',
  span: ''
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_18b71899f-1783482539328.png",
  alt: 'Beautiful independent house with garden and modern facade in Kothur Maheshwaram',
  category: 'Villas',
  span: 'col-span-2'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c7c430be-1769586517672.png",
  alt: 'Swimming pool and clubhouse amenities in gated residential community',
  category: 'Amenities',
  span: ''
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_18107bcd6-1774548191754.png",
  alt: 'Wide internal roads with street lighting in residential layout near Hyderabad',
  category: 'Infrastructure',
  span: ''
}];


export default function GallerySection() {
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
    <section id="gallery" className="py-16 md:py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Gallery</span>
          <h2 className="section-title">
            Our Projects
            <span className="text-accent"> Gallery</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Take a visual tour of our completed and ongoing projects — from premium plots
            to luxury villas in Maheshwaram and surrounding areas.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-48 reveal">
          {galleryImages?.map((img, idx) =>
          <div
            key={idx}
            className={`relative overflow-hidden rounded-lg group cursor-pointer ${
            img?.span}`
            }
            style={{ minHeight: '200px' }}>
            
              <img
              src={img?.src}
              alt={img?.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              style={{ minHeight: '200px' }} />
            
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="badge bg-accent text-white text-xs">{img?.category}</span>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 reveal">
          <p className="font-body text-gray-500 mb-4">Want to see more? Schedule a site visit today!</p>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary inline-flex items-center gap-2">
            
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Book Site Visit
          </button>
        </div>
      </div>
    </section>);

}