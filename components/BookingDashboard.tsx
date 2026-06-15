
import React, { useState, useEffect } from 'react';
import { User, VehicleCategory, SeaterOption, BookingRequest, TripType, EmergencyContact, Driver } from '../types';
import { VEHICLE_OPTIONS, PACKAGE_OPTIONS, VEHICLE_GRAPHICS, APP_NAME } from '../constants';
import { getMockQuotes, getLocationSuggestions, Suggestion } from '../services/geminiService';
import SafetyCenter from './SafetyCenter';
import ChatInterface from './ChatInterface';
import ProposalModal from './ProposalModal';

interface BookingDashboardProps {
  user: User | null;
  onUpdateUser: (user: User) => void;
}

const MOCK_DRIVER: Driver = {
  id: 'dr1',
  name: 'Rajesh Kumar Singh',
  photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=driver_rajesh',
  aadharNumber: 'XXXX-XXXX-8821',
  voterId: 'WB/01/021/0082',
  phone: '9830012345',
  rating: 4.9
};

const BookingDashboard: React.FC<BookingDashboardProps> = ({ user, onUpdateUser }) => {
  const [request, setRequest] = useState<Partial<BookingRequest>>({
    from: '',
    to: '',
    category: VehicleCategory.HATCHBACK,
    seaters: SeaterOption.HB_4,
    tripType: TripType.DROPOFF,
    packageType: 'Local 8/80',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    returnDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    returnTime: '20:00',
    itinerary: '',
    status: 'pending'
  });

  const [quotes, setQuotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeBooking, setActiveBooking] = useState<any>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggType, setShowSuggType] = useState<'from' | 'to' | null>(null);
  const [selectedQuoteForProposal, setSelectedQuoteForProposal] = useState<any>(null);

  const fetchSuggestions = async (query: string, type: 'from' | 'to') => {
    setShowSuggType(type);
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }
    const results = await getLocationSuggestions(query);
    setSuggestions(results);
  };

  const calculateDuration = () => {
    if (!request.date || !request.returnDate) return 1;
    const start = new Date(request.date);
    const end = new Date(request.returnDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const handleRequest = async () => {
    if (!request.from || !request.to) {
      alert("Please enter both pickup and destination locations.");
      return;
    }
    setLoading(true);
    setQuotes([]);
    
    const tripDetails = request.tripType === TripType.PACKAGE 
      ? `Full Package: ${request.packageType}, Duration: ${calculateDuration()} Days, Destination: ${request.to}, Itinerary: ${request.itinerary}` 
      : `${request.tripType} trip to ${request.to}`;

    const fetchedQuotes = await getMockQuotes(
      request.from!, 
      request.to!, 
      request.seaters!, 
      tripDetails, 
      request.itinerary
    );
    setQuotes(fetchedQuotes);
    setLoading(false);
  };

  const handleBook = (quote: any) => {
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setActiveBooking({ ...request, quote, otp: generatedOtp, status: 'confirmed', driver: MOCK_DRIVER });
    setQuotes([]);
  };

  const handleDownloadTicket = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 print:block">
      {isChatOpen && activeBooking?.driver && (
        <ChatInterface 
          recipientName={activeBooking.driver.name} 
          recipientPhoto={activeBooking.driver.photo} 
          user={user}
          onClose={() => setIsChatOpen(false)}
        />
      )}

      {selectedQuoteForProposal && (
        <ProposalModal 
          isOpen={!!selectedQuoteForProposal}
          onClose={() => setSelectedQuoteForProposal(null)}
          request={request}
          quote={selectedQuoteForProposal}
        />
      )}

      {/* Sidebar - Advanced Planner Form */}
      <div className="lg:col-span-4 space-y-8 no-print">
        {activeBooking ? (
          <div className="space-y-6 animate-in slide-in-from-left-6 duration-700">
            {/* Digital Travel Pass / Boarding Pass Style Card */}
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden relative group">
               <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
               <div className="p-8 pb-4 border-b border-dashed border-slate-200">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">Trip Confirmation</span>
                    <span className="bg-slate-900 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">#{activeBooking.otp}</span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-2">{activeBooking.from}</h3>
                  <div className="flex items-center gap-3 my-4">
                     <div className="h-px bg-slate-200 flex-grow"></div>
                     <span className="text-xl">🚕</span>
                     <div className="h-px bg-slate-200 flex-grow"></div>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none">{activeBooking.to}</h3>
               </div>

               <div className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Departure</p>
                        <p className="text-sm font-black text-slate-900">{activeBooking.date} • {activeBooking.time}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Vehicle</p>
                        <p className="text-sm font-black text-slate-900">{activeBooking.quote.vehicleModel}</p>
                     </div>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
                     <img src={activeBooking.driver.photo} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="Driver" />
                     <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Assigned Driver</p>
                        <p className="text-sm font-black text-slate-900">{activeBooking.driver.name}</p>
                     </div>
                     <button onClick={() => setIsChatOpen(true)} className="ml-auto w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 hover:text-blue-600">💬</button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={handleDownloadTicket}
                      className="w-full py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 haptic-press"
                    >
                      Save Ticket to Phone
                    </button>
                    <button 
                      onClick={() => setActiveBooking(null)}
                      className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-red-500 py-2"
                    >
                      Cancel Trip
                    </button>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-[3rem] shadow-[0_24px_80px_rgba(0,0,0,0.06)] border border-slate-100 ring-1 ring-slate-900/[0.02] relative overflow-hidden group/card">
            {/* Haptic Journey Roadmap Overlay */}
            <div className="absolute right-6 top-24 bottom-24 w-px bg-slate-100 z-0">
               <div className={`absolute w-3 h-3 rounded-full bg-blue-600 shadow-lg shadow-blue-200 animate-bounce-dot transition-all duration-1000 -left-[5px]`} 
                    style={{ top: request.to ? '100%' : request.from ? '50%' : '0%' }}>
                  <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping"></div>
               </div>
            </div>

            <div className="mb-10 relative z-10">
              <h3 className="text-3xl font-black text-slate-900 tracking-tight shimmer-text">Travel Planner</h3>
              <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full pulse-ring relative"></span>
                Verified Fleet Network
              </p>
            </div>
            
            <div className="space-y-7 relative z-10">
              <div className="flex p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
                {[TripType.DROPOFF, TripType.ROUNDTRIP, TripType.PACKAGE].map(t => (
                  <button 
                    key={t}
                    onClick={() => setRequest({...request, tripType: t})}
                    className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all haptic-press ${request.tripType === t ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {t === TripType.DROPOFF ? 'One Way' : t === TripType.ROUNDTRIP ? 'Round' : 'Package'}
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                <div className="relative group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pickup City</label>
                  <div className="relative mt-1.5">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg transform group-hover:scale-125 transition-transform duration-300">📍</span>
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-slate-100 border-2 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition font-bold text-slate-900 shadow-sm focus:shadow-blue-50"
                      value={request.from}
                      placeholder="Enter source..."
                      onFocus={() => setShowSuggType('from')}
                      onChange={e => { setRequest({...request, from: e.target.value}); fetchSuggestions(e.target.value, 'from'); }}
                    />
                  </div>
                  {showSuggType === 'from' && suggestions.length > 0 && (
                    <div className="absolute z-50 left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                      {suggestions.map((s, i) => (
                        <button key={i} onClick={() => { setRequest({...request, from: s.name}); setShowSuggType(null); }} className="w-full text-left px-5 py-4 border-b border-slate-50 text-sm font-black hover:bg-blue-50 transition-colors flex justify-between haptic-press">
                          {s.name} <span className="text-[8px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-widest">{s.type}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Final Destination</label>
                  <div className="relative mt-1.5">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg transform group-hover:scale-125 transition-transform duration-300">🏁</span>
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-slate-100 border-2 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition font-bold text-slate-900 shadow-sm focus:shadow-blue-50"
                      value={request.to}
                      placeholder="Where are you going?"
                      onFocus={() => setShowSuggType('to')}
                      onChange={e => { setRequest({...request, to: e.target.value}); fetchSuggestions(e.target.value, 'to'); }}
                    />
                  </div>
                  {showSuggType === 'to' && suggestions.length > 0 && (
                    <div className="absolute z-50 left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                      {suggestions.map((s, i) => (
                        <button key={i} onClick={() => { setRequest({...request, to: s.name}); setShowSuggType(null); }} className="w-full text-left px-5 py-4 border-b border-slate-50 text-sm font-black hover:bg-blue-50 transition-colors flex justify-between haptic-press">
                          {s.name} <span className="text-[8px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-widest">{s.type}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {request.tripType === TripType.PACKAGE && (
                <div className="p-6 bg-blue-600 rounded-[2.5rem] text-white space-y-6 shadow-xl shadow-blue-200 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                  <div className="flex justify-between items-center relative z-10">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Package Timeline</span>
                    <span className="bg-white text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase shadow-lg shadow-blue-900/20">{calculateDuration()} Days</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div className="space-y-2">
                       <label className="text-[9px] font-black uppercase text-blue-100 tracking-widest block ml-1">Starts On</label>
                       <input 
                        type="date"
                        className="w-full p-3 bg-blue-700/50 border border-blue-400 rounded-xl outline-none font-bold text-xs text-white transition-all focus:bg-blue-800/60"
                        value={request.date}
                        onChange={e => setRequest({...request, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[9px] font-black uppercase text-blue-100 tracking-widest block ml-1">Ends On</label>
                       <input 
                        type="date"
                        className="w-full p-3 bg-blue-700/50 border border-blue-400 rounded-xl outline-none font-bold text-xs text-white transition-all focus:bg-blue-800/60"
                        value={request.returnDate}
                        min={request.date}
                        onChange={e => setRequest({...request, returnDate: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Vehicle Category</label>
                <div className="grid grid-cols-2 gap-4">
                  {VEHICLE_OPTIONS.map(opt => (
                    <button
                      key={opt.category}
                      onClick={() => setRequest({...request, category: opt.category, seaters: opt.seaters[0]})}
                      className={`p-5 rounded-[2.5rem] border-2 transition-all flex flex-col items-center gap-3 relative overflow-hidden group haptic-press ${request.category === opt.category ? 'border-blue-600 bg-blue-50 shadow-xl shadow-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                    >
                      <img src={opt.image} className={`h-12 w-12 object-contain relative z-10 transition-transform duration-500 ${request.category === opt.category ? 'animate-car-float' : 'group-hover:scale-110'}`} alt={opt.label} />
                      <span className="text-[10px] font-black uppercase tracking-tight text-center leading-tight text-slate-900 relative z-10">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleRequest}
                disabled={loading}
                className="w-full py-6 bg-slate-900 text-white font-black text-xl rounded-2xl shadow-2xl hover:bg-blue-600 transition-all disabled:opacity-50 haptic-press active:scale-95 mt-4 group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                {loading ? 'Analyzing Market Rates...' : 'Get Best Price'}
              </button>
            </div>
          </div>
        )}

        <SafetyCenter user={user} onUpdateContacts={() => {}} onSOS={() => alert("SOS Signal Transmitted!")} />
      </div>

      {/* Results Area */}
      <div className="lg:col-span-8 space-y-8 no-print">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-48 bg-white rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
               <div className="h-full bg-blue-600 animate-[loading_2s_infinite]"></div>
            </div>
            <div className="w-32 h-32 flex items-center justify-center mb-10">
               <img src={VEHICLE_GRAPHICS[request.category as VehicleCategory]} className="w-full h-full object-contain animate-car-float" alt="Loading" />
            </div>
            <h4 className="text-4xl font-black text-slate-900 tracking-tight">Requesting Bids</h4>
            <p className="text-slate-400 text-xs font-black uppercase tracking-[0.4em] mt-6">Connecting to {request.category} Fleet</p>
          </div>
        ) : quotes.length > 0 ? (
          <div className="space-y-6 animate-in fade-in duration-500 perspective-1000">
            {quotes.map((q, idx) => (
              <div key={idx} className="bg-white rounded-[3.5rem] border border-slate-100 shadow-[0_12px_48px_rgba(0,0,0,0.03)] hover:shadow-[0_48px_120px_rgba(37,99,235,0.1)] hover:border-blue-600/30 transition-all flex flex-col md:flex-row overflow-hidden group hover:-translate-y-2 duration-500">
                <div className="md:w-72 h-52 md:h-auto bg-slate-50/60 p-10 flex flex-col items-center justify-center shrink-0 border-r border-slate-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img src={VEHICLE_GRAPHICS[request.category as VehicleCategory]} className="w-24 h-24 object-contain relative z-10 group-hover:translate-x-2 group-hover:scale-110 transition-transform duration-700" alt="Vehicle" />
                  <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">{q.vehicleModel}</p>
                </div>

                <div className="flex-grow p-10 md:p-12 flex flex-col md:flex-row justify-between items-center gap-10">
                  <div className="space-y-5 w-full text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-4 py-1.5 rounded-full border border-amber-100 shadow-sm transition-transform group-hover:scale-105">
                        <span className="text-lg">★</span>
                        <span className="text-sm font-black">{q.rating.toFixed(1)}</span>
                      </div>
                      <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-full uppercase tracking-widest border border-blue-100 pulse-ring relative">Recommended</span>
                    </div>
                    <div>
                      <h4 className="text-4xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">{q.transporterName}</h4>
                      
                      <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-2">
                        {q.inclusions?.map((inc: string) => (
                          <span key={inc} className={`text-[9px] font-black px-4 py-2.5 rounded-2xl border transition-all ${inc.includes('A/C') ? 'bg-blue-50 text-blue-600 border-blue-100 shadow-blue-50 shadow-inner' : 'bg-slate-50 text-slate-600 border-slate-100 group-hover:bg-green-50 group-hover:text-green-600 group-hover:border-green-100'}`}>
                            <span className="mr-1">{inc.includes('A/C') ? '❄️' : '✓'}</span>{inc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center md:items-end gap-4 min-w-[280px] border-t md:border-t-0 md:border-l border-slate-100 pt-10 md:pt-0 md:pl-12">
                     <div className="text-right">
                        <div className="text-6xl font-black text-slate-900 tracking-tighter leading-none group-hover:scale-105 transition-transform duration-500 origin-right">₹{q.price.toLocaleString()}</div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">All-Inclusive Bid</p>
                     </div>
                     
                     <div className="w-full space-y-3 mt-6">
                        <div className="grid grid-cols-2 gap-3">
                          <button onClick={() => setSelectedQuoteForProposal(q)} className="py-4 bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-widest rounded-[1.5rem] hover:bg-slate-200 transition-all haptic-press">
                            Quotation
                          </button>
                          <button onClick={() => handleBook(q)} className="py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-[1.5rem] hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 haptic-press">
                            Book Now
                          </button>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-52 flex flex-col items-center justify-center text-center bg-white rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 to-white/50 group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="relative z-10 px-10">
              <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center text-8xl mb-12 mx-auto shadow-2xl border-8 border-slate-50 ring-1 ring-slate-100 animate-car-float">
                🗺️
              </div>
              <h4 className="text-5xl font-black text-slate-900 tracking-tight">Ready for your journey?</h4>
              <p className="text-slate-500 font-medium mt-8 max-w-lg mx-auto leading-relaxed text-lg">
                Your destination is just a bid away. Enter details to see live quotes from our 10,000+ verified fleet partners.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Print View for Mobile Download (Ticket) */}
      {activeBooking && (
        <div className="hidden print:block fixed inset-0 bg-white p-12 z-[500] text-slate-900">
           <div className="border-2 border-slate-900 p-8 rounded-[2rem]">
              <h1 className="text-4xl font-black text-slate-900 mb-8">{APP_NAME} <span className="text-blue-600">Travel Ticket</span></h1>
              <div className="space-y-6">
                 <div className="grid grid-cols-2 gap-12">
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-1">From</p>
                       <p className="text-xl font-black">{activeBooking.from}</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-1">To</p>
                       <p className="text-xl font-black">{activeBooking.to}</p>
                    </div>
                 </div>
                 <div className="bg-slate-50 p-8 rounded-3xl">
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Verification Code (Boarding OTP)</p>
                    <p className="text-6xl font-black tracking-[0.5em] text-blue-600">{activeBooking.otp}</p>
                    <p className="text-xs font-bold text-slate-500 mt-4 uppercase">Show this to the driver at the time of boarding.</p>
                 </div>
                 <div className="grid grid-cols-2 gap-12 pt-8 border-t border-slate-100">
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Vehicle</p>
                       <p className="font-black text-lg">{activeBooking.quote.vehicleModel}</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Total Fare</p>
                       <p className="font-black text-lg">₹{activeBooking.quote.price.toLocaleString()}</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default BookingDashboard;
