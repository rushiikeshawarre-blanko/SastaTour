
import React, { useState } from 'react';
import { User, KYCData, Transaction } from '../types';

interface ProfileViewProps {
  user: User | null;
  onUpdateUser: (updatedUser: User) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateUser }) => {
  const [activeSection, setActiveSection] = useState<'details' | 'kyc' | 'history' | 'rewards'>('details');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    companyName: user?.companyName || '',
    gstNumber: user?.gstNumber || ''
  });

  const [kycForm, setKycForm] = useState<KYCData>({
    aadharNumber: user?.kyc?.aadharNumber || '',
    voterId: user?.kyc?.voterId || '',
    address: user?.kyc?.address || '',
    photoUrl: user?.kyc?.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`,
    isVerified: user?.kyc?.isVerified || false
  });

  if (!user) return <div className="p-20 text-center font-black">Please log in to view profile.</div>;

  const handleSaveDetails = () => {
    onUpdateUser({ ...user, ...formData });
    setEditMode(false);
  };

  const handleSaveKYC = () => {
    onUpdateUser({ ...user, kyc: { ...kycForm, isVerified: true } });
    alert("KYC documents submitted for verification!");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl text-center">
            <div className="relative inline-block mb-4">
              <img 
                src={user.kyc?.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} 
                className="w-32 h-32 rounded-full border-4 border-blue-600 shadow-lg object-cover"
                alt="Profile"
              />
              {user.kyc?.isVerified && (
                <div className="absolute bottom-1 right-1 bg-green-500 text-white p-1.5 rounded-full border-2 border-white shadow-sm" title="Verified Account">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                </div>
              )}
            </div>
            <h3 className="text-xl font-black text-slate-900">{user.name}</h3>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">{user.role}</p>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
               <div className="text-center">
                 <p className="text-2xl font-black text-slate-900">{user.ridesCompleted || 0}</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase">Rides</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-black text-blue-600">₹{user.rewards || 0}</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase">Credits</p>
               </div>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'details', label: 'My Profile', icon: '👤' },
              { id: 'kyc', label: 'Identity (KYC)', icon: '🛡️' },
              { id: 'history', label: 'Transactions', icon: '💳' },
              { id: 'rewards', label: 'Rewards', icon: '🎁' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as any)}
                className={`w-full text-left px-8 py-4 rounded-2xl font-black transition-all flex items-center gap-3 border ${
                  activeSection === item.id 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                  : 'bg-white text-slate-400 border-slate-50 hover:border-slate-200'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 bg-white rounded-[3.5rem] border border-slate-100 shadow-xl overflow-hidden min-h-[600px]">
          
          {/* Details Section */}
          {activeSection === 'details' && (
            <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Personal Details</h2>
                <button 
                  onClick={() => editMode ? handleSaveDetails() : setEditMode(true)}
                  className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                    editMode ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {editMode ? 'Save Changes' : 'Edit Profile'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                  <input 
                    disabled={!editMode}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold disabled:opacity-70"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
                  <input 
                    disabled={!editMode}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold disabled:opacity-70"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Phone Number</label>
                  <input 
                    disabled={true}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold opacity-60"
                    value={formData.phone}
                  />
                </div>
                {user.role === 'transporter' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Company Name</label>
                      <input 
                        disabled={!editMode}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold disabled:opacity-70"
                        value={formData.companyName}
                        onChange={e => setFormData({...formData, companyName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">GST Number</label>
                      <input 
                        disabled={!editMode}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold disabled:opacity-70"
                        value={formData.gstNumber}
                        onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* KYC Section */}
          {activeSection === 'kyc' && (
            <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Identity Verification</h2>
                {user.kyc?.isVerified && (
                  <span className="px-5 py-2 bg-green-50 text-green-600 font-black text-[10px] uppercase rounded-full border border-green-100">Verified Partner</span>
                )}
              </div>

              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex items-start gap-4">
                <span className="text-2xl">🛂</span>
                <p className="text-sm font-medium text-blue-700 leading-relaxed">
                  To ensure safety on SastaTour, we verify all our {user.role === 'transporter' ? 'operators' : 'travelers'}. Please upload your valid identification details.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Aadhar Number</label>
                  <input 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold"
                    placeholder="XXXX XXXX XXXX"
                    value={kycForm.aadharNumber}
                    onChange={e => setKycForm({...kycForm, aadharNumber: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Voter ID (Optional)</label>
                  <input 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold"
                    placeholder="EPIC Number"
                    value={kycForm.voterId}
                    onChange={e => setKycForm({...kycForm, voterId: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Residential Address</label>
                  <textarea 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold h-24"
                    placeholder="Full permanent address as per ID"
                    value={kycForm.address}
                    onChange={e => setKycForm({...kycForm, address: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={handleSaveKYC}
                className="w-full py-6 bg-slate-900 text-white font-black text-lg rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
              >
                Submit Documentation
              </button>
            </div>
          )}

          {/* Transaction History Section */}
          {activeSection === 'history' && (
            <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Payment History</h2>
              
              <div className="space-y-4">
                {(user.transactions || []).length === 0 ? (
                  <div className="py-20 text-center space-y-4">
                    <div className="text-6xl grayscale opacity-20">🧾</div>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No transactions found yet</p>
                  </div>
                ) : (
                  user.transactions.map((tx, idx) => (
                    <div key={tx.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-slate-300 transition-all">
                      <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${
                          tx.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`}>
                          {tx.type === 'credit' ? '↓' : '↑'}
                        </div>
                        <div>
                          <p className="font-black text-slate-900">{tx.description}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tx.date} • {tx.status}</p>
                        </div>
                      </div>
                      <div className={`text-xl font-black ${tx.type === 'credit' ? 'text-green-600' : 'text-slate-900'}`}>
                        {tx.type === 'credit' ? '+' : '-'} ₹{tx.amount}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Rewards Section */}
          {activeSection === 'rewards' && (
            <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Credits & Rewards</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10 text-7xl">🎉</div>
                   <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Available Balance</p>
                   <p className="text-6xl font-black mb-4">₹{user.rewards || 0}</p>
                   <p className="text-[10px] font-bold text-slate-500 italic">Redeemable on next booking</p>
                </div>

                <div className="bg-blue-600 p-10 rounded-[3rem] text-white">
                   <h4 className="text-xl font-black mb-4">Refer & Earn</h4>
                   <p className="text-sm font-medium text-blue-100 leading-relaxed mb-6">Invite your friends to SastaTour and get ₹100 in your wallet after their first completed ride.</p>
                   <button className="w-full py-4 bg-white text-blue-600 font-black rounded-2xl hover:bg-blue-50 transition-all text-xs uppercase tracking-widest">Copy Referral Code</button>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Recent Earnings</h4>
                <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 text-center italic text-slate-400 text-sm font-medium">
                  Complete rides to unlock special tier rewards!
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProfileView;
