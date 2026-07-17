'use client';
import React, { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

// Static default projects to fall back to if localStorage is empty
const defaultProjects = [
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
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<'enquiries' | 'projects'>('enquiries');
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [projectsList, setProjectsList] = useState<any[]>([]);

  // Project editor state
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    type: 'Open Plots',
    location: '',
    price: '',
    area: '',
    plots: '',
    status: 'Ongoing',
    progress: 50,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    features: '',
    rera: '',
  });

  // Verify session on mount
  useEffect(() => {
    const session = sessionStorage.getItem('admin_logged_in');
    if (session === 'true') {
      setIsLoggedIn(true);
    }
    loadData();
  }, []);

  const loadData = () => {
    // Load enquiries
    const savedEnquiries = localStorage.getItem('sv_enquiries');
    if (savedEnquiries) {
      setEnquiries(JSON.parse(savedEnquiries));
    }
    // Load projects
    const savedProjects = localStorage.getItem('sv_projects');
    if (savedProjects) {
      setProjectsList(JSON.parse(savedProjects));
    } else {
      localStorage.setItem('sv_projects', JSON.stringify(defaultProjects));
      setProjectsList(defaultProjects);
    }
  };

  const handleLogin = () => {
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (trimmedUser === 'admin' && trimmedPass === 'admin123') {
      setIsLoggedIn(true);
      try {
        sessionStorage.setItem('admin_logged_in', 'true');
      } catch (err) {
        console.warn('sessionStorage is not accessible:', err);
      }
      setLoginError('');
      loadData();
    } else {
      setLoginError('Invalid Username or Password');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('admin_logged_in');
  };

  // ENQUIRY ACTIONS
  const handleMarkContacted = (id: number) => {
    const updated = enquiries.map((enq) =>
      enq.id === id ? { ...enq, status: 'Contacted' } : enq
    );
    setEnquiries(updated);
    localStorage.setItem('sv_enquiries', JSON.stringify(updated));
  };

  const handleDeleteEnquiry = (id: number) => {
    if (window.confirm('Are you sure you want to delete this enquiry?')) {
      const updated = enquiries.filter((enq) => enq.id !== id);
      setEnquiries(updated);
      localStorage.setItem('sv_enquiries', JSON.stringify(updated));
    }
  };

  // PROJECT ACTIONS
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (editingProject) {
      updated = projectsList.map((p) =>
        p.id === editingProject.id ? editingProject : p
      );
      setEditingProject(null);
    } else if (isAddingProject) {
      const created = {
        ...newProject,
        id: Date.now(),
        progress: Number(newProject.progress),
        features: newProject.features.split(',').map((f) => f.trim()),
      };
      updated = [...projectsList, created];
      setIsAddingProject(false);
      setNewProject({
        name: '',
        type: 'Open Plots',
        location: '',
        price: '',
        area: '',
        plots: '',
        status: 'Ongoing',
        progress: 50,
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
        features: '',
        rera: '',
      });
    } else {
      return;
    }
    setProjectsList(updated);
    localStorage.setItem('sv_projects', JSON.stringify(updated));
    // Trigger custom storage event for sync
    window.dispatchEvent(new Event('storage'));
  };

  const handleDeleteProject = (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updated = projectsList.filter((p) => p.id !== id);
      setProjectsList(updated);
      localStorage.setItem('sv_projects', JSON.stringify(updated));
      window.dispatchEvent(new Event('storage'));
    }
  };

  // RENDER LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-secondary flex flex-col justify-center max-w-md mx-auto shadow-2xl relative border-x border-gray-100 p-4">
        <div className="w-full bg-primary rounded-2xl border border-accent/20 p-6 shadow-xl text-center overflow-hidden">
          <div className="flex justify-center mb-3">
            {/* Centered vector emblem only (no text) to prevent side-stretching on mobile screens */}
            <Logo showText={false} className="h-14 w-14" />
          </div>
          <h1 className="font-display text-xl font-bold text-gold-light uppercase tracking-wide leading-none">
            Venkateshwara
          </h1>
          <span className="font-heading text-[9px] font-bold tracking-[0.2em] text-accent uppercase block mt-1.5 mb-6">
            ADMIN PORTAL
          </span>

          <div className="space-y-4 text-left">
            {loginError && (
              <div className="bg-red-500/10 text-red-400 text-xs py-2 px-3 rounded-lg border border-red-500/20 font-semibold text-center animate-pulse">
                ❌ {loginError}
              </div>
            )}

            <div>
              <label className="block text-[9px] font-bold uppercase tracking-wider text-white/70 mb-1.5">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter username"
                className="w-full bg-[#0a1411] border border-white/10 text-xs px-4 py-3 rounded-lg outline-none focus:border-accent text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] font-bold uppercase tracking-wider text-white/70 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter password"
                className="w-full bg-[#0a1411] border border-white/10 text-xs px-4 py-3 rounded-lg outline-none focus:border-accent text-white"
              />
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-accent hover:bg-accent-dark text-primary font-bold text-xs uppercase py-3.5 rounded-lg text-center transition-all active:scale-95 shadow-btn mt-6"
            >
              Sign In
            </button>
            <p className="text-[8px] text-white/30 text-center font-body mt-4">
              Protected administration interface. Unauthorized access is restricted.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // RENDER MAIN ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-secondary flex flex-col max-w-md mx-auto shadow-2xl relative border-x border-gray-100">
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-primary border-b border-accent/20 px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <Logo showText={false} className="h-8 w-8" />
          <span className="font-display font-bold text-sm text-gold-light tracking-wide uppercase leading-none">Admin Panel</span>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold text-[9px] uppercase px-3 py-1.5 rounded-full transition-all active:scale-95"
        >
          Logout
        </button>
      </header>

      {/* Tabs Selector */}
      <div className="bg-white border-b border-gray-200 flex text-center">
        <button
          onClick={() => { setActiveTab('enquiries'); setEditingProject(null); setIsAddingProject(false); }}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'enquiries' ? 'border-primary text-primary' : 'border-transparent text-gray-400'
          }`}
        >
          📥 Enquiries ({enquiries.length})
        </button>
        <button
          onClick={() => { setActiveTab('projects'); setEditingProject(null); setIsAddingProject(false); }}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'projects' ? 'border-primary text-primary' : 'border-transparent text-gray-400'
          }`}
        >
          🏗️ Projects ({projectsList.length})
        </button>
      </div>

      {/* Tab Contents */}
      <main className="flex-1 p-4 overflow-y-auto pb-10">

        {/* VIEW 1: ENQUIRIES LISTING */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold text-primary">Customer Enquiries</h2>
              <span className="text-[10px] font-semibold text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded-full">
                Live Feed
              </span>
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center border border-gray-100">
                <span className="text-4xl">📭</span>
                <h3 className="font-heading font-bold text-sm text-gray-400 mt-2">No enquiries logged yet</h3>
                <p className="text-[10px] text-gray-400 mt-1">Submit the book visit form on the homepage to log entries here.</p>
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 relative group">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading font-bold text-sm text-primary">{enq.name}</h3>
                      <a href={`tel:${enq.phone}`} className="text-xs text-accent font-semibold hover:underline block mt-0.5">
                        📞 {enq.phone}
                      </a>
                    </div>
                    <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      enq.status === 'Contacted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {enq.status || 'New'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-2.5 py-2 border-y border-gray-100 text-[10px]">
                    <div>🗺️ <strong>Type:</strong> {enq.type}</div>
                    <div>💵 <strong>Budget:</strong> {enq.budget}</div>
                  </div>

                  {enq.msg && (
                    <p className="text-[10px] bg-secondary p-2 rounded-lg text-gray-600 font-body leading-relaxed mb-3">
                      💬 "{enq.msg}"
                    </p>
                  )}

                  <div className="flex justify-between items-center text-[9px]">
                    <span className="text-gray-400">📅 {enq.date}</span>
                    <div className="flex gap-2">
                      {enq.status !== 'Contacted' && (
                        <button
                          onClick={() => handleMarkContacted(enq.id)}
                          className="bg-green-600 hover:bg-green-700 text-white font-bold px-2 py-1 rounded transition-all"
                        >
                          Mark Contacted
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-600 font-bold px-2 py-1 rounded transition-all"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* VIEW 2: PROJECTS MANAGEMENT */}
        {activeTab === 'projects' && (
          <div className="space-y-4 animate-fade-in">
            
            {/* List and Actions Toggle */}
            {!editingProject && !isAddingProject ? (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="font-display text-xl font-bold text-primary">Manage Projects</h2>
                  <button
                    onClick={() => setIsAddingProject(true)}
                    className="bg-primary hover:bg-primary-dark text-white font-bold text-[10px] uppercase px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all active:scale-95 shadow-md"
                  >
                    ➕ Add Project
                  </button>
                </div>

                <div className="space-y-3">
                  {projectsList.map((p) => (
                    <div key={p.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex gap-3 relative items-center justify-between">
                      <div className="flex gap-3 items-center">
                        <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div>
                          <h4 className="font-heading font-bold text-xs text-primary">{p.name}</h4>
                          <span className="text-[9px] text-gray-400">{p.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setEditingProject(p)}
                          className="bg-accent text-primary font-bold text-[9px] uppercase px-2.5 py-1 rounded transition-all"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="bg-red-100 text-red-600 font-bold text-[9px] uppercase px-2.5 py-1 rounded transition-all"
                        >
                          Del
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              // Add / Edit Project Form
              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm animate-fade-in">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  {editingProject ? `Edit: ${editingProject.name}` : 'Add New Project'}
                </h3>
                
                <form onSubmit={handleSaveProject} className="space-y-3.5">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Project Name</label>
                    <input
                      type="text"
                      required
                      value={editingProject ? editingProject.name : newProject.name}
                      onChange={(e) =>
                        editingProject
                          ? setEditingProject({ ...editingProject, name: e.target.value })
                          : setNewProject({ ...newProject, name: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Type</label>
                      <select
                        value={editingProject ? editingProject.type : newProject.type}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, type: e.target.value })
                            : setNewProject({ ...newProject, type: e.target.value })
                        }
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      >
                        <option value="Open Plots">Open Plots</option>
                        <option value="Residential Villas">Residential Villas</option>
                        <option value="Independent Houses">Independent Houses</option>
                        <option value="Apartment Plots">Apartment Plots</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Status</label>
                      <select
                        value={editingProject ? editingProject.status : newProject.status}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, status: e.target.value })
                            : setNewProject({ ...newProject, status: e.target.value })
                        }
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      >
                        <option value="New Launch">New Launch</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Ready to Move">Ready to Move</option>
                        <option value="Upcoming">Upcoming</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Location</label>
                    <input
                      type="text"
                      required
                      value={editingProject ? editingProject.location : newProject.location}
                      onChange={(e) =>
                        editingProject
                          ? setEditingProject({ ...editingProject, location: e.target.value })
                          : setNewProject({ ...newProject, location: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Price Info</label>
                      <input
                        type="text"
                        required
                        value={editingProject ? editingProject.price : newProject.price}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, price: e.target.value })
                            : setNewProject({ ...newProject, price: e.target.value })
                        }
                        placeholder="e.g. ₹18 – 35 Lakhs"
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Area Range</label>
                      <input
                        type="text"
                        required
                        value={editingProject ? editingProject.area : newProject.area}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, area: e.target.value })
                            : setNewProject({ ...newProject, area: e.target.value })
                        }
                        placeholder="e.g. 100 – 300 Sq.Yds"
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Progress (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        required
                        value={editingProject ? editingProject.progress : newProject.progress}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, progress: Number(e.target.value) })
                            : setNewProject({ ...newProject, progress: Number(e.target.value) })
                        }
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">TS RERA Number</label>
                      <input
                        type="text"
                        required
                        value={editingProject ? editingProject.rera : newProject.rera}
                        onChange={(e) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, rera: e.target.value })
                            : setNewProject({ ...newProject, rera: e.target.value })
                        }
                        placeholder="e.g. P02400012345"
                        className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Features (comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. DTCP Approved, Vastu Plots, 40ft Roads"
                      value={
                        editingProject
                          ? Array.isArray(editingProject.features)
                            ? editingProject.features.join(', ')
                            : editingProject.features
                          : newProject.features
                      }
                      onChange={(e) =>
                        editingProject
                          ? setEditingProject({ ...editingProject, features: e.target.value.split(',').map((s) => s.trim()) })
                          : setNewProject({ ...newProject, features: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-primary mb-1">Image URL</label>
                    <input
                      type="text"
                      required
                      value={editingProject ? editingProject.image : newProject.image}
                      onChange={(e) =>
                        editingProject
                          ? setEditingProject({ ...editingProject, image: e.target.value })
                          : setNewProject({ ...newProject, image: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-accent text-primary"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 bg-accent text-primary font-bold text-xs uppercase py-3 rounded-lg text-center transition-all active:scale-95 shadow-btn"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => { setEditingProject(null); setIsAddingProject(false); }}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold text-xs uppercase py-3 rounded-lg text-center transition-all active:scale-95"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

      </main>

    </div>
  );
}
