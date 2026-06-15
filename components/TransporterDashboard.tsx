
import React, { useState, useEffect } from 'react';
import { User, TripType, TransporterStats } from '../types';
import ChatInterface from './ChatInterface';

interface BidEntry {
  id: number;
  from: string;
  to: string;
  seater: string;
  date: string;
  time: string;
  tripType: TripType;
  itinerary?: string;
  status: 'pending' | 'sent' | 'missed' | 'won' | 'active' | 'completed';
  userQuote?: number;
  winningPrice?: number;
}

interface TransporterDashboardProps {
  user: User | null;
}

const TransporterDashboard: React.FC<TransporterDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'active' | 'analytics' | 'history'>('requests');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [quoteInputs, setQuoteInputs] = useState<Record<number, string>>({});
  
  const stats: TransporterStats = {
    totalEarnings: 84500,
    totalCommissionPaid: 4200,
    kmsDriven: 12450,
    vehiclePerformance: [
      { model: 'Tempo Traveller 17S', bookings: 24, revenue: 45000 },
      { model: 'Innova Crysta 7S', bookings: 18, revenue: 28000 }
    ],
    topDestinations: [
      { name: 'Digha, WB', count: 12 },
      { name: 'Kolkata Airport', count: 10 }
    ]
  };

  const [bids, setBids] = useState<BidEntry[]>([]);

  useEffect(() => {
    const today = new Date();
    const formatDate = (date: Date) => date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    setBids([
      { id: 1, from: 'Behala', to: 'Salt Lake', seater: '4 Seater HB', date: formatDate(today), time: '10:00 AM', tripType: TripType.DROPOFF, status: 'pending' },
      { id: 2, from: 'Howrah', to: 'Custom Tour', seater: '17 Seater TT', date: formatDate(today), time: '06:00 AM', tripType: TripType.PACKAGE, itinerary: 'Kolkata -> Gangasagar -> Kolkata (2 Days)', status: 'pending' },
      { id: 3, from: 'Airport', to: 'Digha', seater: '7 Seater SUV', date: formatDate(today), time: '09:00 PM', tripType: TripType.DROPOFF, status: 'pending' },
    ]);
  }, []);

  const handleSendQuote = (id: number) => {
    const quote = Number(quoteInputs[id]);
    if (!quote || quote <= 0) return;
    setBids(prev => prev.map(b => b.id === id ? { ...b, status: 'sent', userQuote: quote } : b));
    setQuoteInputs(prev => ({ ...prev, [id]: '' }));
    setTimeout(() => {
      setBids(prev => prev.map(b => b.id === id ? { ...b, status: 'won', winningPrice: quote } : b));
    }, 2000);
  };

  const startTrip = (id: number) => {
    if (enteredOtp.length !== 4) return alert('Enter valid 4-digit OTP from customer');
    setBids(prev => prev.map(b => b.id === id ? { ...b, status: 'active' } : b));
    setActiveTab('active');
  };

  const activeTrips = bids.filter(b => b.status === 'active');

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 bg-white min-h-screen">
      {isChatOpen && (
        <ChatInterface 
          recipientName="Guest Traveler" 
          recipientPhoto="https://api.dicebear.com/7.x/avataaars/svg?seed=customer_guest" 
          user={user}
          onClose={() => setIsChatOpen(false)}
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Partner Panel</h1>
          <p className="text-gray-500 mt-1 font-medium">Verified Operator: {user?.name}</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-900 px-6 py-4 rounded-2xl border-b-4 border-blue-600 shadow-xl">
            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Commission Slab</div>
            <div className="text-xl font-black text-white italic">20% or Max ₹500</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 space-y-3">
          {[
            { id: 'requests', label: 'Market Bids', icon: '⚡' },
            { id: 'active', label: 'On Journey', icon: '📍' },
            { id: 'analytics', label: 'Fleet Analytics', icon: '📊' },
            { id: 'history', label: 'Ledger', icon: '🏦' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full text-left px-8 py-5 rounded-3xl font-black transition-all flex items-center gap-3 border ${
                activeTab === tab.id 
                ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-100' 
                : 'text-gray-400 bg-white border-gray-100 hover:border-blue-300'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              {tab.label}
              {tab.id === 'active' && activeTrips.length > 0 && (
                <span className="ml-auto bg-white text-blue-600 px-2.5 py-1 rounded-full text-[10px]">{activeTrips.length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="lg:col-span-9 space-y-8">
          {activeTab === 'requests' && bids.map(req => (
            <div key={req.id} className={`p-10 border rounded-[3rem] transition-all relative overflow-hidden ${
              req.status === 'won' ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100 shadow-sm'
            }`}>
              <div className="flex flex-col lg:flex-row justify-between gap-10">
                <div className="flex-grow space-y-6">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${req.tripType === TripType.PACKAGE ? 'bg-amber-100 text-amber-700' : 'bg-slate-900 text-white'}`}>
                      {req.tripType}
                    </span>
                    <span className="text-gray-400 font-bold text-xs uppercase">{req.seater} • {req.date}</span>
                  </div>
                  <div className="space-y-2">
                     <h3 className="text-3xl font-black text-gray-900">{req.from} → {req.to}</h3>
                     {req.itinerary && <p className="text-blue-600 font-bold bg-white p-4 rounded-2xl border border-blue-100 text-sm">Tour: {req.itinerary}</p>}
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-4 lg:border-l lg:pl-10 border-gray-100 min-w-[240px]">
                  {req.status === 'pending' ? (
                    <>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-400">₹</span>
                        <input
                          type="number"
                          min="1"
                          inputMode="numeric"
                          value={quoteInputs[req.id] ?? ''}
                          onChange={(event) => setQuoteInputs(prev => ({ ...prev, [req.id]: event.target.value }))}
                          placeholder="All-In Bid"
                          className="w-full pl-10 pr-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 font-black text-xl outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <button onClick={() => handleSendQuote(req.id)} className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl shadow-lg hover:bg-blue-700">Submit Bid</button>
                    </>
                  ) : req.status === 'sent' ? (
                    <div className="text-center py-6">
                       <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                       <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Pending Review</p>
                    </div>
                  ) : req.status === 'won' ? (
                    <div className="space-y-4">
                       <input maxLength={4} placeholder="BOARDING OTP" className="w-full text-center text-3xl font-mono font-black border-2 border-blue-600 rounded-2xl py-4" value={enteredOtp} onChange={e => setEnteredOtp(e.target.value)} />
                       <button onClick={() => startTrip(req.id)} className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl">Verify & Start</button>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'active' && activeTrips.map(trip => (
            <div key={trip.id} className="bg-slate-900 rounded-[4rem] p-12 text-white space-y-10 relative overflow-hidden shadow-2xl animate-in slide-in-from-right-4">
              <div className="absolute top-0 right-0 p-12 opacity-5 text-9xl">🚐</div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-10">
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <span className="bg-blue-600 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">On Journey</span>
                      <button onClick={() => setIsChatOpen(true)} className="bg-white/10 hover:bg-white/20 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-white/20 transition-all">
                        💬 Chat with Guest
                      </button>
                   </div>
                   <h3 className="text-5xl font-black tracking-tight">{trip.from} to {trip.to}</h3>
                   <p className="text-blue-400 font-bold text-lg">{trip.itinerary || 'Direct Point-to-Point'}</p>
                </div>
                <div className="text-right p-8 bg-white/5 rounded-[2.5rem] border border-white/10 min-w-[200px]">
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Trip Revenue</p>
                   <p className="text-5xl font-black">₹{trip.userQuote}</p>
                   <p className="text-[10px] font-black text-green-400 mt-4 uppercase">Verified Payment Locked</p>
                </div>
              </div>
              <div className="bg-white/5 rounded-3xl p-10 border border-white/10 text-center space-y-6">
                 <div className="flex items-center justify-center gap-3">
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                    <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Live GPS Transmission Active</p>
                 </div>
                 <button className="px-16 py-6 bg-white text-slate-900 font-black rounded-[2rem] hover:bg-blue-50 transition-all shadow-xl">Complete Journey & Request Payment</button>
              </div>
            </div>
          ))}

          {activeTab === 'analytics' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm group hover:border-blue-600 transition-all">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Total Revenue</p>
                  <p className="text-5xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">₹{stats.totalEarnings.toLocaleString()}</p>
                </div>
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Commission Paid</p>
                  <p className="text-5xl font-black text-red-500">₹{stats.totalCommissionPaid.toLocaleString()}</p>
                </div>
                <div className="bg-blue-600 p-10 rounded-[3rem] shadow-xl shadow-blue-100 text-white">
                  <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-4">Net Payout</p>
                  <p className="text-5xl font-black">₹{(stats.totalEarnings - stats.totalCommissionPaid).toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                  <h4 className="text-xl font-black text-slate-900 mb-8">Vehicle Usage</h4>
                  <div className="space-y-8">
                    {stats.vehiclePerformance.map(v => (
                      <div key={v.model} className="space-y-4">
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-sm font-black text-slate-900">{v.model}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">₹{v.revenue.toLocaleString()}</p>
                          </div>
                          <p className="text-sm font-black text-blue-600">{v.bookings} Trips</p>
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                          <div 
                            className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
                            style={{ width: `${(v.bookings / 30) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                  <h4 className="text-xl font-black text-slate-900 mb-8">Top Destinations</h4>
                  <div className="space-y-4">
                    {stats.topDestinations.map((dest, i) => (
                      <div key={dest.name} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-blue-50 hover:border-blue-100 transition-all">
                        <div className="flex items-center gap-4">
                          <span className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-xs font-black text-slate-400 group-hover:text-blue-600 shadow-sm">{i + 1}</span>
                          <span className="font-black text-slate-700">{dest.name}</span>
                        </div>
                        <span className="text-xs font-black text-blue-600 bg-white px-5 py-2 rounded-full shadow-sm">{dest.count} Trips</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransporterDashboard;
