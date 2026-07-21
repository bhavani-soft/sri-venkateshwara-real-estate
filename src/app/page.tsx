'use client';
import React, { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

// SV Projects Data
const projects = [
  {
    id: 1,
    name: 'SV Green Valley',
    type: 'Open Plots',
    location: 'Maheshwaram, Hyderabad',
    price: 'Starting ₹18 Lakhs',
    area: '100 – 300 Sq.Yds',
    plots: '120 Plots',
    status: 'Ongoing',
    progress: 65,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    features: ['DTCP Approved', 'HMDA Layout', 'Vastu Plots', '40ft Roads'],
    rera: 'P02400012345',
  },
  {
    id: 2,
    name: 'SV Sai Residency',
    type: 'Residential Villas',
    location: 'Kothur, Maheshwaram',
    price: 'Starting ₹45 Lakhs',
    area: '1,200 – 2,400 Sq.Ft',
    plots: '48 Villas',
    status: 'Ready to Move',
    progress: 100,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
    features: ['Gated Community', 'Club House', 'Park & Play Area', '24/7 Security'],
    rera: 'P02400023456',
  },
  {
    id: 3,
    name: 'SV Tirumala Heights',
    type: 'Apartment Plots',
    location: 'Shadnagar, Hyderabad',
    price: 'Starting ₹12 Lakhs',
    area: '100 – 200 Sq.Yds',
    plots: '200 Plots',
    status: 'New Launch',
    progress: 20,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
    features: ['TS RERA', 'DTCP Approved', 'Compound Wall', 'Drainage'],
    rera: 'P02400034567',
  },
  {
    id: 4,
    name: 'SV Venkateswara Enclave',
    type: 'Premium Plots',
    location: 'Kandukur, Maheshwaram',
    price: 'Starting ₹22 Lakhs',
    area: '150 – 400 Sq.Yds',
    plots: '80 Plots',
    status: 'Ongoing',
    progress: 45,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
    features: ['Gated Layout', 'Landscaping', 'Street Lights', 'Water Supply'],
    rera: 'P02400045678',
  },
  {
    id: 5,
    name: 'SV Venkateswara Nagar',
    type: 'Independent Houses',
    location: 'Chevella Road, Maheshwaram',
    price: 'Starting ₹55 Lakhs',
    area: '1,500 – 3,000 Sq.Ft',
    plots: '32 Houses',
    status: 'Ongoing',
    progress: 70,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    features: ['3 & 4 BHK', 'Modular Kitchen', 'Terrace Garden', 'Car Parking'],
    rera: 'P02400056789',
  },
  {
    id: 6,
    name: 'SV Laxmi Gardens',
    type: 'Open Plots',
    location: 'Yacharam, Maheshwaram',
    price: 'Starting ₹10 Lakhs',
    area: '100 – 200 Sq.Yds',
    plots: '150 Plots',
    status: 'Upcoming',
    progress: 10,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    features: ['DTCP Approved', 'Clear Title', 'Near ORR', 'Loan Available'],
    rera: 'Applied',
  },
];

// Testimonials Data
const testimonials = [
  {
    name: 'Ramesh Kumar Reddy',
    location: 'Hyderabad',
    review: 'I purchased a plot in SV Green Valley and the experience was outstanding. The team guided me through every step. Clear documentation and DTCP approved.',
  },
  {
    name: 'Lakshmi Devi Naidu',
    location: 'Secunderabad',
    review: 'We bought a villa in SV Sai Residency and it exceeded expectations. Vastu-compliant design, premium quality, and peaceful gated community.',
  },
  {
    name: 'Venkat Srinivas',
    location: 'Bangalore (NRI)',
    review: 'As an NRI investor, I was looking for a trustworthy developer. Sri Venkateshwara Real Estate made the entire process seamless. Highly transparent!',
  }
];

export default function MobileAppPage() {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'projects' | 'location' | 'inquiry'>('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', type: '', budget: '', msg: '' });
  const [submitted, setSubmitted] = useState(false);
  const [projectList, setProjectList] = useState<any[]>([]);

  // Load projects on client mount
  useEffect(() => {
    const saved = localStorage.getItem('sv_projects');
    if (saved) {
      setProjectList(JSON.parse(saved));
    } else {
      localStorage.setItem('sv_projects', JSON.stringify(projects));
      setProjectList(projects);
    }
  }, []);

  // Sync state if localStorage changes (e.g. from admin panel)
  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('sv_projects');
      if (saved) setProjectList(JSON.parse(saved));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Auto-rotate Hero Slides
  useEffect(() => {
    if (activeTab !== 'home') return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeTab]);

  const handleCall = (num: string) => {
    window.location.href = `tel:${num}`;
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919966695266?text=Hi%2C%20I%20am%20interested%20in%20your%20properties%20near%20Mansanpally', '_blank');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEnquiry = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      type: formData.type || 'Plots',
      budget: formData.budget || '₹10-25L',
      msg: formData.msg || '',
      date: new Date().toLocaleString('en-IN'),
      status: 'New'
    };
    const current = localStorage.getItem('sv_enquiries');
    const list = current ? JSON.parse(current) : [];
    list.unshift(newEnquiry);
    localStorage.setItem('sv_enquiries', JSON.stringify(list));
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', type: '', budget: '', msg: '' });
      setActiveTab('home');
    }, 3000);
  };

  const filteredProjects = projectList.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-secondary flex flex-col max-w-md mx-auto shadow-2xl relative pb-20 border-x border-gray-100">
      
      {/* 1. APP HEADER */}
      <header className="sticky top-0 z-40 bg-primary border-b border-accent/20 px-4 py-3 flex items-center justify-between shadow-md">
        <Logo showText={true} lightText={true} />
        <button
          onClick={() => handleCall('+919966695266')}
          className="bg-accent hover:bg-accent-dark text-primary font-bold text-xs uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all shadow-btn active:scale-95"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
          </svg>
          Call
        </button>
      </header>

      {/* 2. DYNAMIC APP TABS CONTENT */}
      <main className="flex-1">

        {/* TAB 1: OVERVIEW / HOME */}
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            {/* Visual Hero Slider */}
            <div className="relative h-60 w-full overflow-hidden bg-primary-dark">
              <img
                src={
                  currentSlide === 0
                    ? 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80'
                    : currentSlide === 1
                    ? 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80'
                    : 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80'
                }
                alt="Sri Venkateshwara plots"
                className="w-full h-full object-cover opacity-80 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block text-[9px] font-bold uppercase tracking-widest bg-accent text-primary px-2.5 py-0.5 rounded-full mb-1.5">
                  Plots & Villas
                </span>
                <h1 className="font-display text-2xl font-bold leading-tight text-shadow text-gold-light">
                  Invest In Future appreciation
                </h1>
                <p className="font-body text-xs text-white/80 mt-1">
                  Premium plots near Mansanpally X Road, Mansanpally.
                </p>
              </div>
            </div>

            {/* Quick Action Grid */}
            <div className="p-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleCall('+919966695266')}
                className="flex flex-col items-center justify-center p-4 bg-white border border-accent/10 rounded-xl shadow-card text-center group"
              >
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center text-lg mb-2 group-hover:bg-primary group-hover:text-white transition-all">
                  📞
                </div>
                <span className="font-heading font-bold text-xs text-primary">Call Primary</span>
                <span className="text-[9px] text-gray-400 mt-0.5">9966695266</span>
              </button>

              <button
                onClick={() => handleCall('+919704229996')}
                className="flex flex-col items-center justify-center p-4 bg-white border border-accent/10 rounded-xl shadow-card text-center group"
              >
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center text-lg mb-2 group-hover:bg-primary group-hover:text-white transition-all">
                  ☎️
                </div>
                <span className="font-heading font-bold text-xs text-primary">Call Secondary</span>
                <span className="text-[9px] text-gray-400 mt-0.5">9704229996</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="flex flex-col items-center justify-center p-4 bg-white border border-accent/10 rounded-xl shadow-card text-center group"
              >
                <div className="w-10 h-10 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center text-lg mb-2 group-hover:bg-green-500 group-hover:text-white transition-all">
                  💬
                </div>
                <span className="font-heading font-bold text-xs text-primary">WhatsApp Chat</span>
                <span className="text-[9px] text-gray-400 mt-0.5">Instant Reply</span>
              </button>

              <button
                onClick={() => setActiveTab('location')}
                className="flex flex-col items-center justify-center p-4 bg-white border border-accent/10 rounded-xl shadow-card text-center group"
              >
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-full flex items-center justify-center text-lg mb-2 group-hover:bg-accent group-hover:text-white transition-all">
                  📍
                </div>
                <span className="font-heading font-bold text-xs text-primary">Office Location</span>
                <span className="text-[9px] text-gray-400 mt-0.5">Mansanpally X Road</span>
              </button>
            </div>

            {/* Key Trust Stats */}
            <div className="bg-primary text-white py-5 px-4 mx-4 rounded-xl shadow-lg border border-accent/20 flex justify-around">
              <div className="text-center">
                <div className="font-display font-bold text-xl text-gold">500+</div>
                <div className="text-[9px] text-white/70 uppercase font-semibold">Customers</div>
              </div>
              <div className="text-center border-x border-white/10 px-6">
                <div className="font-display font-bold text-xl text-gold">15+ Yrs</div>
                <div className="text-[9px] text-white/70 uppercase font-semibold">Trust</div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-xl text-gold">100%</div>
                <div className="text-[9px] text-white/70 uppercase font-semibold">Clear Titles</div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="p-4">
              <h2 className="font-display text-xl font-bold text-primary mb-3">Core Location Advantages</h2>
              <div className="space-y-2.5">
                {[
                  { icon: '🌿', label: 'Vastu Compliant layout markings', desc: 'Accurate and compliant layouts.' },
                  { icon: '🛣️', label: '10 Min to Outer Ring Road (ORR)', desc: 'Unmatched highway connectivity.' },
                  { icon: '✈️', label: '20 Min to Rajiv Gandhi Airport', desc: 'Close proximity to international flights.' },
                  { icon: '🏢', label: 'Near Pharma City & IT Hubs', desc: 'High future resale value.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="font-heading font-bold text-xs text-primary">{item.label}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Slider */}
            <div className="bg-primary-dark/5 p-4 border-y border-gray-200">
              <h2 className="font-display text-lg font-bold text-primary mb-3">Happy Investors</h2>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {testimonials.map((t, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl min-w-[260px] max-w-[260px] shadow-sm border border-gray-100 flex flex-col justify-between">
                    <p className="font-body text-xs text-gray-600 italic">"{t.review}"</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-heading font-bold text-[10px] text-primary">{t.name}</span>
                      <span className="text-[9px] bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded-full">{t.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES */}
        {activeTab === 'services' && (
          <div className="p-4 animate-fade-in">
            <h2 className="font-display text-2xl font-bold text-primary mb-1">Our Services</h2>
            <p className="text-xs text-gray-500 mb-6">Expert land planning, booking, and documentation services.</p>

            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-accent mb-3">Core Services</h3>
            <div className="space-y-3 mb-6">
              {[
                { title: 'DTCP & HMDA Approved Plots', desc: 'Secure high-end open layouts with proper clearances.', icon: '🗺️' },
                { title: 'Gated Communities', desc: 'Premium gated villa layouts with parks, water, and security.', icon: '🏡' },
                { title: 'Agricultural & Farmland Plots', desc: 'Acquire high-yield farm plots with organic plantation.', icon: '🌱' },
                { title: 'Commercial Spaces', desc: 'Plots strategically located along highway zones for retail.', icon: '🏪' },
              ].map((s, idx) => (
                <div key={idx} className="flex gap-3 bg-white p-3.5 rounded-xl shadow-sm border border-gray-100">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <h4 className="font-heading font-bold text-xs text-primary">{s.title}</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-gold mb-3">⚡ Express & Fast Services</h3>
            <div className="space-y-3">
              {[
                { title: '48-Hour Registration Assistance', desc: 'Complete land registry work completed within 2 working days.', highlight: 'Express' },
                { title: 'Instant Title & Legal Check', desc: 'Immediate checking of legal documentation by verified attorneys.', highlight: '100% Verified' },
                { title: 'Spot Booking & Demarcation', desc: 'Instant boundary layout markings on plot finalization.', highlight: 'Immediate' },
                { title: 'Fast-Track Bank Loans', desc: 'Direct corporate approvals with SBI, HDFC, LIC, and ICICI.', highlight: 'Pre-Approved' },
                { title: '24/7 complimentary Site Visits', desc: 'On-demand premium pickup and drop vehicle for site tours.', highlight: 'Free Visit' },
              ].map((s, idx) => (
                <div key={idx} className="bg-primary text-white p-3.5 rounded-xl border border-accent/20 relative overflow-hidden shadow-md">
                  <div className="absolute right-0 top-0 bg-gold text-primary text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-bl-lg">
                    {s.highlight}
                  </div>
                  <h4 className="font-display font-bold text-xs text-gold-light pr-12">{s.title}</h4>
                  <p className="text-[10px] text-white/70 mt-1">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="p-4 animate-fade-in">
            <h2 className="font-display text-2xl font-bold text-primary mb-1">Our Projects</h2>
            <p className="text-xs text-gray-500 mb-4">Select projects in Mansanpally and surrounding zones.</p>

            {/* Search Input */}
            <div className="mb-4 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or location..."
                className="w-full bg-white border border-gray-200 text-xs px-4 py-2.5 rounded-lg outline-none focus:border-accent text-primary font-body"
              />
              <span className="absolute right-3 top-2.5 text-gray-400 text-sm">🔍</span>
            </div>

            {/* Project List */}
            <div className="space-y-4">
              {filteredProjects.map((p) => (
                <div key={p.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
                  <div className="relative h-44 bg-gray-100">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    <span className={`absolute top-3 left-3 text-[9px] font-bold text-white px-2.5 py-0.5 rounded-full ${
                      p.status === 'Ready to Move' ? 'bg-green-600' : p.status === 'New Launch' ? 'bg-accent' : 'bg-primary'
                    }`}>
                      {p.status}
                    </span>
                    <span className="absolute bottom-3 right-3 text-[9px] font-bold text-white bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
                      RERA: {p.rera}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-lg text-primary">{p.name}</h3>
                    <div className="text-[10px] text-gray-400 font-semibold">{p.location}</div>
                    
                    <div className="grid grid-cols-2 gap-2 my-3 py-2.5 border-y border-gray-100 text-[10px]">
                      <div>📐 <strong>Area:</strong> {p.area}</div>
                      <div>💵 <strong>Price:</strong> {p.price}</div>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                        <span>Development Progress</span>
                        <span>{p.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary h-full rounded-full" style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, msg: `I am interested in ${p.name}` }));
                        setActiveTab('inquiry');
                      }}
                      className="w-full bg-accent hover:bg-accent-dark text-primary font-bold text-xs uppercase py-2.5 rounded-lg text-center transition-all active:scale-95"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: LOCATION */}
        {activeTab === 'location' && (
          <div className="p-4 animate-fade-in">
            <h2 className="font-display text-2xl font-bold text-primary mb-1">Our Location</h2>
            <p className="text-xs text-gray-500 mb-4">Visit our office at Mansanpally X Road.</p>

            {/* Map Embed */}
            <div className="rounded-xl overflow-hidden shadow-md border border-gray-100 bg-white mb-6">
              <iframe
                src="https://maps.google.com/maps?cid=13100378036224352141&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Venkateshwara Real Estate Location"
              />
            </div>

            {/* Address Info */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
              <h3 className="font-display font-bold text-base text-primary mb-1">Office Address</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Sri Venkateshwara Real Estate<br />
                Mansanpally X Road, Mansanpally,<br />
                Maheshwaram Mandal, Ranga Reddy District,<br />
                Telangana — 501359
              </p>
            </div>

            {/* Distance Highlights */}
            <div className="bg-primary text-white p-4 rounded-xl shadow-sm border border-accent/20">
              <h3 className="font-display font-bold text-base text-gold-light mb-2">Connectivity Highlights</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span>Outer Ring Road (ORR)</span>
                  <span className="font-bold text-gold">10 Mins</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span>Pharma City Corridor</span>
                  <span className="font-bold text-gold">15 Mins</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span>Rajiv Gandhi Airport</span>
                  <span className="font-bold text-gold">20 Mins</span>
                </div>
                <div className="flex justify-between">
                  <span>Shadnagar Town</span>
                  <span className="font-bold text-gold">20 Mins</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BOOK VISIT / INQUIRY */}
        {activeTab === 'inquiry' && (
          <div className="p-4 animate-fade-in">
            <h2 className="font-display text-2xl font-bold text-primary mb-1">Free Consultation</h2>
            <p className="text-xs text-gray-500 mb-6">Schedule a free site visit or get instant project estimates.</p>

            {submitted ? (
              <div className="bg-white rounded-xl p-8 text-center border border-gray-100 shadow-sm animate-fade-in">
                <div className="text-5xl mb-3">✅</div>
                <h3 className="font-display font-bold text-xl text-primary mb-1">Request Received</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Thank you! Our site coordinator will call you back within 15 minutes to arrange your free site visit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-white border border-gray-200 text-xs px-4 py-3 rounded-lg outline-none focus:border-accent text-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-digit phone number"
                    className="w-full bg-white border border-gray-200 text-xs px-4 py-3 rounded-lg outline-none focus:border-accent text-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Property Type Interest</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Plots', 'Villas', 'Houses'].map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setFormData({ ...formData, type: t })}
                        className={`text-xs py-2 rounded-lg border transition-all ${
                          formData.type === t
                            ? 'bg-primary text-white border-primary font-bold'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Budget Range</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['₹10-25L', '₹25-50L', '₹50L+'].map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setFormData({ ...formData, budget: b })}
                        className={`text-xs py-2 rounded-lg border transition-all ${
                          formData.budget === b
                            ? 'bg-primary text-white border-primary font-bold'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Message</label>
                  <textarea
                    rows={3}
                    value={formData.msg}
                    onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                    placeholder="Describe your requirement..."
                    className="w-full bg-white border border-gray-200 text-xs px-4 py-3 rounded-lg outline-none focus:border-accent text-primary resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-primary font-bold text-xs uppercase py-3.5 rounded-lg text-center transition-all active:scale-95 shadow-btn"
                >
                  Book Free Site Visit
                </button>
              </form>
            )}
          </div>
        )}

      </main>

      {/* 3. COMPACT FOOTER */}
      <footer className="bg-dark text-white/50 text-center py-6 px-4 text-[9px] border-t border-white/5">
        <div className="font-heading font-bold text-xs text-gold-light mb-1">Sri Venkateshwara Real Estate</div>
        <p>Mansanpally X Road, Mansanpally, RR District, Telangana 501359</p>
        <p className="mt-2 text-white/30">
          &copy; 2026 Sri Venkateshwara Real Estate. All rights reserved. | Developed by{' '}
          <a
            href="https://bhavanitech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-light hover:underline font-semibold"
          >
            Bhavani Software Solutions
          </a>
        </p>
        <div className="mt-3">
          <a
            href="/admin"
            className="text-white/40 hover:text-accent font-semibold flex items-center justify-center gap-1 transition-all"
          >
            🔒 Admin Dashboard Login
          </a>
        </div>
      </footer>

      {/* 4. APP BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 bg-primary/95 backdrop-blur-md border-t border-accent/20 px-3 py-2 flex items-center justify-between shadow-[0_-5px_25px_rgba(0,0,0,0.15)] pb-safe">
        
        <button
          onClick={() => setActiveTab('home')}
          className={`flex-1 flex flex-col items-center gap-1 py-1 transition-all ${
            activeTab === 'home' ? 'text-gold' : 'text-white/60 hover:text-white/80'
          }`}
        >
          <span className="text-lg">🏠</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('services')}
          className={`flex-1 flex flex-col items-center gap-1 py-1 transition-all ${
            activeTab === 'services' ? 'text-gold' : 'text-white/60 hover:text-white/80'
          }`}
        >
          <span className="text-lg">⚡</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Services</span>
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`flex-1 flex flex-col items-center gap-1 py-1 transition-all ${
            activeTab === 'projects' ? 'text-gold' : 'text-white/60 hover:text-white/80'
          }`}
        >
          <span className="text-lg">🏗️</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Projects</span>
        </button>

        <button
          onClick={() => setActiveTab('location')}
          className={`flex-1 flex flex-col items-center gap-1 py-1 transition-all ${
            activeTab === 'location' ? 'text-gold' : 'text-white/60 hover:text-white/80'
          }`}
        >
          <span className="text-lg">📍</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Location</span>
        </button>

        <button
          onClick={() => setActiveTab('inquiry')}
          className={`flex-1 flex flex-col items-center gap-1 py-1 transition-all ${
            activeTab === 'inquiry' ? 'text-gold' : 'text-white/60 hover:text-white/80'
          }`}
        >
          <span className="text-lg">📝</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Inquire</span>
        </button>

      </nav>

    </div>
  );
}
