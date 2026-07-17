'use client';
import React, { useState, useEffect } from 'react';

interface HeroSlide {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  location: string;
  price: string;
  image: string;
  imageAlt: string;
}

const slides: HeroSlide[] = [
{
  id: 1,
  tag: 'New Launch',
  title: 'Your Dream Home Awaits in Maheshwaram',
  subtitle: 'Premium plots & villas in the heart of Telangana\'s fastest-growing corridor',
  location: 'Maheshwaram, Hyderabad',
  price: 'Starting ₹18 Lakhs',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1439b696f-1769532398115.png",
  imageAlt: 'Luxury villa with modern architecture and lush green surroundings in Maheshwaram'
},
{
  id: 2,
  tag: 'DTCP Approved',
  title: 'Invest in Hyderabad\'s Rising Real Estate',
  subtitle: 'HMDA & DTCP approved open plots near Outer Ring Road with clear titles',
  location: 'Shadnagar–Maheshwaram Belt',
  price: 'Starting ₹12 Lakhs',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_172401503-1774548188721.png",
  imageAlt: 'Aerial view of residential plotted development with wide roads and greenery near Hyderabad'
},
{
  id: 3,
  tag: 'Ready to Move',
  title: 'Luxury Villas & Independent Houses',
  subtitle: 'Vastu-compliant homes crafted for modern families in serene surroundings',
  location: 'Kothur–Maheshwaram Highway',
  price: 'Starting ₹45 Lakhs',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_13dc422ac-1772210226514.png",
  imageAlt: 'Beautiful independent villa with garden and modern interiors ready for possession in Telangana'
}];


const propertyTypes = [
{ label: 'Plots', icon: '🏞️' },
{ label: 'Villas', icon: '🏡' },
{ label: 'Apartments', icon: '🏢' },
{ label: 'Commercial', icon: '🏪' }];


export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [activeType, setActiveType] = useState('Plots');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (idx: number) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setIsAnimating(false);
    }, 300);
  };

  const slide = slides[current];

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.image}
          alt={slide.imageAlt}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
          isAnimating ? 'opacity-0' : 'opacity-100'}`
          } />
        
        <div className="absolute inset-0 bg-overlay" />
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-28 md:pt-36 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
            isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`
            }>
              <span className="badge bg-accent text-white">{slide.tag}</span>
              <span className="text-white/80 text-sm font-body flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {slide.location}
              </span>
            </div>

            {/* Title */}
            <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-shadow-lg mb-4 transition-all duration-500 ${
            isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`
            }>
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className={`font-body text-white/85 text-base md:text-lg mb-6 leading-relaxed max-w-xl transition-all duration-500 delay-100 ${
            isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`
            }>
              {slide.subtitle}
            </p>

            {/* Price + CTA */}
            <div className={`flex flex-wrap items-center gap-4 mb-8 transition-all duration-500 delay-150 ${
            isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`
            }>
              <div className="bg-white/15 backdrop-blur-sm border border-white/30 px-5 py-2.5 rounded">
                <span className="text-gold font-display font-bold text-xl">{slide.price}</span>
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary flex items-center gap-2">
                
                Enquire Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('projects');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary flex items-center gap-2">
                
                View Projects
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4 max-w-4xl transition-all duration-500 delay-200 ${
          isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`
          }>
            {/* Property Type Tabs */}
            <div className="flex gap-1 mb-4 overflow-x-auto scrollbar-hide">
              {propertyTypes.map((type) =>
              <button
                key={type.label}
                onClick={() => setActiveType(type.label)}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-heading font-medium whitespace-nowrap transition-all duration-200 ${
                activeType === type.label ?
                'bg-accent text-white' : 'bg-white/20 text-white hover:bg-white/30'}`
                }>
                
                  <span>{type.icon}</span>
                  {type.label}
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-3 bg-white px-4 py-3">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search locality, project or area near Mansanpally..."
                  className="flex-1 text-sm font-body text-dark placeholder-gray-400 outline-none bg-transparent" />
                
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('projects');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary flex items-center justify-center gap-2 px-8">
                
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search
              </button>
            </div>

            {/* Quick Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              {['Maheshwaram', 'Kothur', 'Shadnagar', 'Kandukur', 'Chevella'].map((tag) =>
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="text-xs text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors">
                
                  {tag}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="relative z-10 flex justify-center gap-2 pb-8">
        {slides.map((_, idx) =>
        <button
          key={idx}
          onClick={() => goToSlide(idx)}
          className={`hero-dot transition-all duration-300 ${idx === current ? 'active' : ''}`}
          aria-label={`Go to slide ${idx + 1}`} />

        )}
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 bg-primary/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
            { value: '500+', label: 'Happy Families' },
            { value: '15+', label: 'Years Experience' },
            { value: '50+', label: 'Projects Delivered' },
            { value: '100%', label: 'Clear Titles' }].
            map((stat) =>
            <div key={stat.label} className="text-center py-4 px-4">
                <div className="font-display font-bold text-2xl md:text-3xl text-gold">{stat.value}</div>
                <div className="font-body text-xs text-white/70 uppercase tracking-wider mt-0.5">{stat.label}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}