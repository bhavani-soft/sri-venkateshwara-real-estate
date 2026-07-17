'use client';
import React, { useState, useEffect, useRef } from 'react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  project: string;
  avatar: string;
  avatarAlt: string;
  date: string;
}

const testimonials: Testimonial[] = [
{
  id: 1,
  name: 'Ramesh Kumar Reddy',
  location: 'Hyderabad',
  rating: 5,
  review: 'I purchased a plot in SV Green Valley and the experience was outstanding. The team at Sri Venkateshwara Real Estate guided me through every step. Clear documentation, DTCP approved, and the location is excellent. Highly recommended!',
  project: 'SV Green Valley',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f05fea7b-1772302005270.png",
  avatarAlt: 'Ramesh Kumar Reddy, satisfied customer from Hyderabad',
  date: '2 months ago'
},
{
  id: 2,
  name: 'Lakshmi Devi Naidu',
  location: 'Secunderabad',
  rating: 5,
  review: 'We bought a villa in SV Sai Residency and it exceeded all our expectations. Vastu-compliant design, premium construction quality, and the gated community is so peaceful. The staff was very helpful and transparent throughout.',
  project: 'SV Sai Residency',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1911e85c1-1783482539257.png",
  avatarAlt: 'Lakshmi Devi Naidu, happy villa owner from Secunderabad',
  date: '3 months ago'
},
{
  id: 3,
  name: 'Venkat Srinivas',
  location: 'Bangalore (NRI)',
  rating: 5,
  review: 'As an NRI investor, I was looking for a trustworthy developer in Hyderabad. Sri Venkateshwara Real Estate made the entire process seamless. The RERA registration and clear title gave me complete confidence. Great investment!',
  project: 'SV Venkateswara Enclave',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_17d612949-1783482539211.png",
  avatarAlt: 'Venkat Srinivas, NRI investor from Bangalore who bought property in Maheshwaram',
  date: '1 month ago'
},
{
  id: 4,
  name: 'Padmavathi Rao',
  location: 'Maheshwaram',
  rating: 5,
  review: 'The plots in SV Tirumala Heights are perfectly located near the ORR. The roads are wide, drainage is excellent, and the price was very reasonable. Sri Venkateshwara team is honest and professional. Will definitely refer to friends!',
  project: 'SV Tirumala Heights',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1aeffc6dc-1783482539993.png",
  avatarAlt: 'Padmavathi Rao, local resident who purchased plot in Maheshwaram',
  date: '4 months ago'
},
{
  id: 5,
  name: 'Suresh Babu Goud',
  location: 'Shadnagar',
  rating: 5,
  review: 'Excellent service and very transparent dealings. I compared many developers before choosing Sri Venkateshwara Real Estate. Their plots are DTCP approved, prices are fair, and the team is always available to answer queries. 5 stars!',
  project: 'SV Laxmi Gardens',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1581f62fb-1783482539349.png",
  avatarAlt: 'Suresh Babu Goud, satisfied customer from Shadnagar who bought plot',
  date: '5 months ago'
},
{
  id: 6,
  name: 'Anitha Krishnamurthy',
  location: 'Hyderabad',
  rating: 5,
  review: 'My family has been looking for a home in Maheshwaram for years. Sri Venkateshwara Real Estate helped us find the perfect independent house within our budget. The construction quality is superb and the location is ideal. Thank you!',
  project: 'SV Venkateswara Nagar',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a7261f46-1783482539292.png",
  avatarAlt: 'Anitha Krishnamurthy, happy homeowner from Hyderabad who bought independent house',
  date: '6 months ago'
}];


function StarRating({ rating }: {rating: number;}) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) =>
      <svg
        key={star}
        className={`w-4 h-4 ${
        star <= rating ? 'text-yellow-400' : 'text-gray-300'}`
        }
        fill="currentColor"
        viewBox="0 0 20 20">
        
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
    </div>);

}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsPerView = 3;
  const maxIndex = Math.ceil(testimonials.length / itemsPerView) - 1;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => prev >= maxIndex ? 0 : prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, maxIndex]);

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

  const visibleTestimonials = testimonials.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-section-gradient" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="badge bg-white/20 text-white mb-3">Testimonials</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
            What Our Customers
            <span className="text-gold"> Say About Us</span>
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 mb-4 rounded" />
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Over 500 happy families have trusted Sri Venkateshwara Real Estate for their
            dream homes and investment properties near Mansanpally and Maheshwaram.
          </p>
        </div>

        {/* Google Rating Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 reveal">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 flex items-center gap-4">
            <div className="text-4xl font-display font-bold text-gold">4.9</div>
            <div>
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((s) =>
                <svg key={s} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </div>
              <div className="text-white/80 text-sm">Google Rating</div>
              <div className="text-white/60 text-xs">Based on 200+ reviews</div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-center">
            <div className="text-3xl font-display font-bold text-gold">500+</div>
            <div className="text-white/80 text-sm">Happy Families</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-center">
            <div className="text-3xl font-display font-bold text-gold">15+</div>
            <div className="text-white/80 text-sm">Years of Trust</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {visibleTestimonials.map((t, idx) =>
          <div
            key={t.id}
            className="testimonial-card reveal"
            style={{ transitionDelay: `${idx * 100}ms` }}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}>
            
              {/* Quote icon */}
              <div className="text-accent text-4xl font-serif leading-none mb-3">&ldquo;</div>
              <p className="font-body text-gray-600 text-sm leading-relaxed mb-4">{t.review}</p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <img
                src={t.avatar}
                alt={t.avatarAlt}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
              
                <div className="flex-1 min-w-0">
                  <div className="font-heading font-semibold text-primary text-sm truncate">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.location} &bull; {t.date}</div>
                  <StarRating rating={t.rating} />
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs text-accent font-medium">{t.project}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) =>
          <button
            key={idx}
            onClick={() => {setCurrent(idx);setIsAutoPlaying(false);}}
            className={`hero-dot transition-all duration-300 ${idx === current ? 'active' : ''}`}
            aria-label={`Go to testimonial page ${idx + 1}`} />

          )}
        </div>
      </div>
    </section>);

}