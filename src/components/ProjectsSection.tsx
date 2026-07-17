'use client';
import React, { useState, useEffect, useRef } from 'react';

interface Project {
  id: number;
  name: string;
  type: string;
  location: string;
  price: string;
  pricePerSqft: string;
  area: string;
  plots: string;
  status: string;
  statusColor: string;
  progress: number;
  image: string;
  imageAlt: string;
  features: string[];
  badge?: string;
  rera?: string;
}

const projects: Project[] = [
{
  id: 1,
  name: 'SV Green Valley',
  type: 'Open Plots',
  location: 'Maheshwaram, Hyderabad',
  price: '₹18 – 35 Lakhs',
  pricePerSqft: '₹1,800/Sq.Yd',
  area: '100 – 300 Sq.Yds',
  plots: '120 Plots',
  status: 'Ongoing',
  statusColor: 'bg-green-500',
  progress: 65,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_102959893-1765293731915.png",
  imageAlt: 'Green valley open plots with wide roads and trees in Maheshwaram Hyderabad',
  features: ['DTCP Approved', 'HMDA Layout', 'Vastu Plots', '40ft Roads'],
  badge: 'Best Seller',
  rera: 'P02400012345'
},
{
  id: 2,
  name: 'SV Sai Residency',
  type: 'Residential Villas',
  location: 'Kothur, Maheshwaram',
  price: '₹45 – 85 Lakhs',
  pricePerSqft: '₹2,800/Sq.Ft',
  area: '1,200 – 2,400 Sq.Ft',
  plots: '48 Villas',
  status: 'Ready to Move',
  statusColor: 'bg-blue-500',
  progress: 100,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bee15adf-1774548188319.png",
  imageAlt: 'Modern residential villa with garden and parking in Kothur near Maheshwaram',
  features: ['Gated Community', 'Club House', 'Park & Play Area', '24/7 Security'],
  badge: 'Ready to Move',
  rera: 'P02400023456'
},
{
  id: 3,
  name: 'SV Tirumala Heights',
  type: 'Apartment Plots',
  location: 'Shadnagar, Hyderabad',
  price: '₹12 – 22 Lakhs',
  pricePerSqft: '₹1,200/Sq.Yd',
  area: '100 – 200 Sq.Yds',
  plots: '200 Plots',
  status: 'New Launch',
  statusColor: 'bg-accent',
  progress: 20,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d111d67b-1778138821602.png",
  imageAlt: 'New residential layout with wide roads and corner plots in Shadnagar near Hyderabad',
  features: ['TS RERA', 'DTCP Approved', 'Compound Wall', 'Underground Drainage'],
  badge: 'New Launch',
  rera: 'P02400034567'
},
{
  id: 4,
  name: 'SV Venkateswara Enclave',
  type: 'Premium Plots',
  location: 'Kandukur, Maheshwaram',
  price: '₹22 – 48 Lakhs',
  pricePerSqft: '₹2,200/Sq.Yd',
  area: '150 – 400 Sq.Yds',
  plots: '80 Plots',
  status: 'Ongoing',
  statusColor: 'bg-green-500',
  progress: 45,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18107bcd6-1774548191754.png",
  imageAlt: 'Premium gated community plots with landscaping and wide roads in Kandukur Maheshwaram',
  features: ['Gated Layout', 'Landscaping', 'Street Lights', 'Water Supply'],
  rera: 'P02400045678'
},
{
  id: 5,
  name: 'SV Venkateswara Nagar',
  type: 'Independent Houses',
  location: 'Chevella Road, Maheshwaram',
  price: '₹55 – 1.2 Cr',
  pricePerSqft: '₹3,200/Sq.Ft',
  area: '1,500 – 3,000 Sq.Ft',
  plots: '32 Houses',
  status: 'Ongoing',
  statusColor: 'bg-green-500',
  progress: 70,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1662083f9-1783482538548.png",
  imageAlt: 'Independent house with modern design and garden in Chevella Road Maheshwaram',
  features: ['3 & 4 BHK', 'Modular Kitchen', 'Terrace Garden', 'Car Parking'],
  badge: 'Premium',
  rera: 'P02400056789'
},
{
  id: 6,
  name: 'SV Laxmi Gardens',
  type: 'Open Plots',
  location: 'Yacharam, Maheshwaram',
  price: '₹10 – 18 Lakhs',
  pricePerSqft: '₹1,000/Sq.Yd',
  area: '100 – 200 Sq.Yds',
  plots: '150 Plots',
  status: 'Upcoming',
  statusColor: 'bg-purple-500',
  progress: 10,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b553c5ba-1783482537623.png",
  imageAlt: 'Open plots with lush green surroundings and clear title in Yacharam near Maheshwaram',
  features: ['DTCP Approved', 'Clear Title', 'Near ORR', 'Loan Available'],
  badge: 'Upcoming',
  rera: 'Applied'
}];


const filters = ['All', 'Open Plots', 'Villas', 'Independent Houses', 'Apartments'];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState(projects);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeFilter === 'All') {
      setVisibleProjects(projects);
    } else {
      setVisibleProjects(
        projects.filter((p) =>
        p.type.toLowerCase().includes(activeFilter.toLowerCase()) ||
        activeFilter.toLowerCase().includes(p.type.toLowerCase().split(' ')[0].toLowerCase())
        )
      );
    }
  }, [activeFilter]);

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
    <section id="projects" className="py-16 md:py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 reveal">
          <span className="badge bg-accent/10 text-accent mb-3">Our Projects</span>
          <h2 className="section-title">
            Explore Our
            <span className="text-accent"> Properties</span>
          </h2>
          <div className="section-divider mx-auto mt-4 mb-4" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Discover premium plots, villas, and residential properties across Maheshwaram
            and surrounding Hyderabad areas — all RERA approved with clear titles.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal">
          {filters.map((filter) =>
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2.5 text-sm font-heading font-medium uppercase tracking-wider transition-all duration-200 ${
            activeFilter === filter ?
            'bg-primary text-white shadow-md' :
            'bg-secondary text-dark hover:bg-primary hover:text-white'}`
            }>
            
              {filter}
            </button>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) =>
          <div
            key={project.id}
            className="property-card reveal group"
            style={{ transitionDelay: `${idx * 80}ms` }}>
            
              {/* Image */}
              <div className="property-img-wrap relative h-52">
                <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-full object-cover" />
              
                <div className="absolute inset-0 bg-card-gradient" />
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {project.badge &&
                <span className="badge bg-accent text-white text-xs">{project.badge}</span>
                }
                  <span className={`badge text-white text-xs ${project.statusColor}`}>{project.status}</span>
                </div>
                {/* Type */}
                <div className="absolute top-3 right-3">
                  <span className="badge bg-primary/80 text-white text-xs">{project.type}</span>
                </div>
                {/* Bottom info */}
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-display font-bold text-lg leading-tight">{project.name}</div>
                  <div className="text-white/80 text-xs flex items-center gap-1 mt-0.5">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {project.location}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Price */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-display font-bold text-xl text-primary">{project.price}</div>
                    <div className="text-xs text-gray-400 font-body">{project.pricePerSqft}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-heading font-semibold text-dark">{project.plots}</div>
                    <div className="text-xs text-gray-400">{project.area}</div>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Construction Progress</span>
                    <span className="font-semibold text-primary">{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.features.map((f) =>
                <span key={f} className="amenity-tag text-xs">{f}</span>
                )}
                </div>

                {/* RERA */}
                {project.rera &&
              <div className="text-xs text-gray-400 mb-4 font-body">
                    RERA: <span className="text-primary font-medium">{project.rera}</span>
                  </div>
              }

                {/* CTA */}
                <div className="flex gap-2">
                  <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 btn-primary text-sm py-2.5">
                  
                    Enquire Now
                  </button>
                  <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center w-11 h-11 bg-secondary hover:bg-primary hover:text-white text-primary transition-colors duration-200"
                  aria-label="Call us">
                  
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10 reveal">
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary inline-flex items-center gap-2">
            
            View All Projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>);

}