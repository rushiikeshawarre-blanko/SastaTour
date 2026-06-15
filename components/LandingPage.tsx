
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, VehicleCategory } from '../types';
import { TAGLINE, SLOGAN, VEHICLE_GRAPHICS, VEHICLE_OPTIONS } from '../constants';

interface LandingPageProps {
  user: User | null;
  onOpenLogin: (role: 'customer' | 'transporter') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ user, onOpenLogin }) => {
  const navigate = useNavigate();

  const handleAction = (role: 'customer' | 'transporter') => {
    if (user) {
      navigate(user.role === 'customer' ? '/customer-dashboard' : '/transporter-dashboard');
    } else {
      onOpenLogin(role);
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-white">
      {/* Premium Professional Background System */}
      <div className="absolute top-0 left-0 w-full h-[1000px] -z-10 pointer-events-none overflow-hidden">
        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
        
        {/* Professional Multi-layered Mesh Gradients */}
        <div className="absolute top-[-15%] left-[-10%] w-[80%] h-[70%] bg-blue-100/30 rounded-full blur-[160px] animate-pulse duration-[12000ms]"></div>
        <div className="absolute top-[10%] right-[-15%] w-[60%] h-[60%] bg-indigo-50/40 rounded-full blur-[140px]"></div>
        <div className="absolute top-[30%] left-[10%] w-[50%] h-[40%] bg-sky-50/60 rounded-full blur-[120px] mix-blend-multiply"></div>
        
        {/* Connectivity Network Pattern (Subtle Watermark) */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-darken" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='2' fill='%232563eb'/%3E%3Cpath d='M2 2 L98 98' stroke='%232563eb' stroke-width='0.5'/%3E%3C/svg%3E")` }}></div>

        {/* Bottom Fade Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-white via-white/90 to-transparent"></div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-4 pb-24 sm:pt-14">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content Section */}
          <div className="text-left relative z-10">
            <div className="relative inline-block p-1">
               {/* Advanced Glass Pedestal - Multi-toned background to remove "Plain White" feel */}
              <div className="absolute -inset-x-16 -inset-y-12 bg-gradient-to-br from-white via-blue-50/40 to-white/90 backdrop-blur-2xl rounded-[5rem] border border-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] -z-10 ring-1 ring-slate-900/[0.03]">
                {/* Subtle Inner Glow */}
                <div className="absolute inset-8 bg-blue-100/10 blur-[40px] rounded-full -z-10"></div>
              </div>
              
              <div className="mb-10 flex flex-wrap items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-1000">
                <span className="inline-flex items-center rounded-full px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] bg-blue-600 text-white shadow-2xl shadow-blue-200 ring-4 ring-blue-50/50">
                  📍 Kolkata • West Bengal • Pan India
                </span>
                <a 
                  href="https://sastatour.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] bg-white text-slate-800 border border-slate-200 shadow-xl shadow-slate-100 ring-4 ring-slate-100/50 hover:border-blue-600 transition-colors cursor-pointer group"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 group-hover:scale-125 transition-transform duration-300"></span>
                  🌐 sastatour.in live
                </a>
              </div>
              
              <div className="relative">
                <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl leading-[1.05] drop-shadow-sm">
                  {TAGLINE}<span className="text-blue-600">.</span>
                </h1>
                {/* Decorative underline for the brand title area */}
                <div className="absolute -bottom-4 left-0 w-32 h-1.5 bg-blue-600 rounded-full shadow-sm"></div>
              </div>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] transform -rotate-1 shadow-2xl shadow-slate-300 ring-4 ring-white relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <span className="text-2xl font-black tracking-tight italic relative z-10">
                    {SLOGAN}
                  </span>
                </div>
              </div>

              <p className="mt-12 text-xl leading-relaxed text-slate-500 font-medium max-w-xl">
                Reliable fleet for your travel demand. From <span className="text-slate-900 font-extrabold uppercase decoration-blue-500/30 decoration-4 underline underline-offset-8">4 seater hatchback</span> to <span className="text-slate-900 font-extrabold uppercase decoration-blue-500/30 decoration-4 underline underline-offset-8">60 seater bus</span>. 
              </p>

              <div className="mt-16 flex flex-col sm:flex-row gap-6">
                <button
                  onClick={() => handleAction('customer')}
                  className="rounded-[2.5rem] bg-blue-600 px-12 py-6 text-xl font-black text-white shadow-[0_12px_0_rgb(29,78,216)] hover:shadow-[0_8px_0_rgb(29,78,216)] hover:translate-y-[4px] active:shadow-none active:translate-y-[12px] transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {user?.role === 'customer' ? 'Go to Dashboard' : 'Book Your Ride'}
                  <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </button>
                <button
                  onClick={() => handleAction('transporter')}
                  className="rounded-[2.5rem] bg-white px-12 py-6 text-xl font-black text-slate-900 ring-2 ring-slate-100 shadow-[0_12px_0_rgb(226,232,240)] hover:shadow-[0_8px_0_rgb(226,232,240)] hover:translate-y-[4px] active:shadow-none active:translate-y-[12px] transition-all flex items-center justify-center hover:bg-slate-50"
                >
                  Partner Panel
                </button>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            {/* Hero Main Graphic Stage - Upgraded for more visual "Weight" */}
            <div className="relative group bg-white/70 backdrop-blur-xl rounded-[5.5rem] p-16 border-[12px] border-white shadow-[0_64px_128px_-32px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden transition-all hover:bg-white/90 ring-1 ring-slate-200/50">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white/10 to-indigo-50/40 opacity-70"></div>
               {/* Refined Stage Light Effect */}
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-40 bg-blue-100/50 blur-[70px] rounded-full"></div>
               
               <img 
                src={VEHICLE_GRAPHICS[VehicleCategory.TEMPO_TRAVELLER]} 
                alt="3D Traveller Icon"
                className="w-full max-w-[380px] h-auto object-contain relative z-10 drop-shadow-[0_45px_45px_rgba(0,0,0,0.15)] group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-1000"
              />
              
              <div className="absolute bottom-12 left-12 right-12 z-20">
                 <div className="bg-white/95 backdrop-blur-2xl p-8 rounded-[3.5rem] border border-white shadow-2xl shadow-blue-900/10 ring-1 ring-slate-900/5 transition-transform hover:scale-[1.02]">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Starting Price</p>
                        <p className="text-4xl font-black text-slate-900 tracking-tighter">₹499</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Verified Network</p>
                        <p className="text-xl font-black text-slate-900 leading-tight italic">Safe &<br/>Reliable</p>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fleet Showcase Section */}
        <div className="mt-40">
          <div className="text-center mb-20 relative">
            <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-200 to-transparent -z-10 opacity-60"></div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-blue-600 mb-4 bg-white inline-block px-12 relative">
              <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
              India's Largest Fleet
              <span className="absolute -right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
            </h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight">Best Market Rates</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {VEHICLE_OPTIONS.map((opt) => (
              <div key={opt.category} className="group flex flex-col items-center bg-white rounded-[4.5rem] p-12 shadow-[0_12px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_56px_120px_rgba(37,99,235,0.12)] hover:-translate-y-4 transition-all duration-700 border border-slate-50 relative overflow-hidden ring-1 ring-slate-100/50">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-50/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="h-36 w-full flex items-center justify-center mb-10 relative">
                   <div className="absolute inset-0 bg-blue-50/60 rounded-full scale-90 group-hover:scale-125 transition-transform duration-700 blur-2xl opacity-40"></div>
                   <img src={opt.image} className="h-28 object-contain relative z-10 group-hover:scale-110 transition-transform drop-shadow-[0_20px_20px_rgba(0,0,0,0.1)]" alt={opt.label} />
                </div>
                
                <div className="text-center w-full space-y-5 relative z-10">
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{opt.label}</h4>
                  <div className="flex flex-col items-center pt-8 border-t border-slate-50">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1.5">Starting From</span>
                    <span className="text-4xl font-black text-slate-900 tracking-tighter">
                      {opt.category === VehicleCategory.HATCHBACK ? '₹499' : 
                       opt.category === VehicleCategory.SUV ? '₹799' : 
                       opt.category === VehicleCategory.TEMPO_TRAVELLER ? '₹1,999' : '₹3,999'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
