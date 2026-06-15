
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface TransporterRegistrationProps { setUser: (user: User) => void; }

const TransporterRegistration: React.FC<TransporterRegistrationProps> = ({ setUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    phone: '',
    gstNumber: '',
    fleetSize: 2,
    address: '',
    ownerType: 'fleet' as 'single' | 'fleet'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fleetSize < 2) {
      alert("Eligibility: You must have at least 2 cars registered under your company to be eligible for this platform.");
      return;
    }
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.companyName,
      phone: formData.phone,
      role: 'transporter',
      companyName: formData.companyName,
      gstNumber: formData.gstNumber,
      ridesCompleted: 0,
      transactions: [],
      rewards: 0,
      kyc: {
        aadharNumber: '',
        address: formData.address,
        isVerified: false,
        photoUrl: ''
      }
    };
    setUser(newUser);
    navigate('/transporter-dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-gray-900 tracking-tight">Join India's Largest Network</h2>
        <p className="text-gray-500 mt-2 font-medium">Empowering transporters with 2+ vehicles to scale their business.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex border-b bg-gray-50">
          <button 
            type="button"
            className="flex-1 py-6 font-black text-xs uppercase tracking-widest bg-white border-b-2 border-blue-600 text-gray-900"
          >
            Verified Transporter Registration
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Company Name</label>
              <input 
                required 
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium bg-gray-50/50"
                value={formData.companyName}
                onChange={e => setFormData({...formData, companyName: e.target.value})}
                placeholder="e.g. Kolkata Tours & Travels"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">WhatsApp Number</label>
              <input 
                required 
                type="tel"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium bg-gray-50/50"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                placeholder="10-digit mobile"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">GST Registration Number</label>
              <input 
                required 
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium bg-gray-50/50"
                value={formData.gstNumber}
                onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                placeholder="Required for commercial bids"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Total Fleet Size (Min 2)</label>
              <input 
                required 
                type="number"
                min="2"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-lg bg-gray-50/50"
                value={formData.fleetSize || ''}
                onChange={e => setFormData({...formData, fleetSize: parseInt(e.target.value)})}
                placeholder="Cars registered under company"
              />
            </div>
          </div>

          <div>
             <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Business Office Address</label>
             <textarea 
                required 
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium bg-gray-50/50 h-24"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
                placeholder="Registered business address"
              />
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex items-start gap-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">🎁</div>
            <span className="text-3xl">🛡️</span>
            <div className="text-sm">
              <h4 className="font-black text-blue-900 uppercase tracking-widest text-xs mb-1">Zero Commission Launch</h4>
              <p className="text-blue-700 leading-relaxed font-medium">
                New operators get their <span className="font-bold">first 5 rides 100% commission-free</span>. 
                After that, a low flat rate of 20% or max ₹500 per ride applies—whichever is lesser.
              </p>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-6 bg-blue-600 text-white font-black text-xl rounded-2xl shadow-2xl hover:bg-blue-700 transition-all hover:scale-[1.01] active:scale-95 shadow-blue-200"
          >
            Register Company
          </button>
          
          <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest">
            By registering, you agree to provide vehicle documentation on confirmation.
          </p>
        </form>
      </div>
    </div>
  );
};

export default TransporterRegistration;
