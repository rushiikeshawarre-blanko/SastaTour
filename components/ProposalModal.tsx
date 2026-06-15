
import React from 'react';
import { BookingRequest, TripType } from '../types';
import { APP_NAME, SUPPORT_PHONE } from '../constants';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: Partial<BookingRequest>;
  quote: any;
}

const ProposalModal: React.FC<ProposalModalProps> = ({ isOpen, onClose, request, quote }) => {
  if (!isOpen || !quote) return null;

  const calculateDuration = () => {
    if (!request.date || !request.returnDate) return 1;
    const start = new Date(request.date);
    const end = new Date(request.returnDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl flex flex-col max-h-[90vh] print:max-h-none print:shadow-none print:rounded-none">
        {/* Modal Header (Hidden on Print) */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center print:hidden">
          <div>
            <h3 className="text-xl font-black text-slate-900">Proposal Preview</h3>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Formal Trip Quotation</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handlePrint}
              className="px-6 py-2.5 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
            >
              Print / Save PDF
            </button>
            <button onClick={onClose} className="p-2.5 text-slate-400 hover:text-slate-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div id="proposal-document" className="p-12 overflow-y-auto custom-scrollbar bg-white print:overflow-visible print:p-8">
          {/* Document Header */}
          <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8">
            <div>
              <div className="text-4xl font-black text-slate-900 tracking-tighter mb-1">
                {APP_NAME}<span className="text-blue-600">.</span>
              </div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">India's Leading Travel Network</p>
              <div className="mt-4 text-xs font-medium text-slate-500 space-y-1">
                <p>Support: +91 {SUPPORT_PHONE}</p>
                <p>Email: bookings@sastatour.in</p>
                <p>GSTIN: 19BBBBB0000B1Z5 (Partner)</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl inline-block mb-4">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Proposal ID</p>
                <p className="text-sm font-black tracking-widest">ST-{Math.floor(100000 + Math.random() * 900000)}</p>
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date Issued</p>
              <p className="text-sm font-black text-slate-900">{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>

          {/* Trip Summary */}
          <div className="mt-12">
            <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
              Trip Itinerary Details
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">From</p>
                <p className="text-sm font-black text-slate-900">{request.from}</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">To</p>
                <p className="text-sm font-black text-slate-900">{request.to}</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Departure</p>
                <p className="text-sm font-black text-slate-900">{request.date} at {request.time}</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Duration</p>
                <p className="text-sm font-black text-slate-900">
                  {request.tripType === TripType.PACKAGE ? `${calculateDuration()} Days Tour` : request.tripType}
                </p>
              </div>
            </div>
          </div>

          {/* Vehicle & Pricing Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Vehicle Specification</h4>
              <div className="flex items-center gap-6 p-6 border-2 border-slate-100 rounded-[2rem]">
                 <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl">🚐</div>
                 <div>
                    <p className="text-lg font-black text-slate-900">{quote.vehicleModel}</p>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{request.seaters} Config</p>
                 </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator Details</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-black">
                    {quote.transporterName[0]}
                  </div>
                  <p className="font-black text-slate-900">{quote.transporterName}</p>
                  <span className="text-amber-500 font-black text-xs">★ {quote.rating}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Cost Estimation</h4>
              <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                <div className="flex justify-between items-end">
                   <div>
                     <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Inclusive Price</p>
                     <p className="text-5xl font-black tracking-tighter">₹{quote.price.toLocaleString()}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Taxes & Fees</p>
                     <p className="text-xs font-bold text-green-400">Included</p>
                   </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Extra KM</p>
                    <p className="font-black">₹{quote.extraKmCharge}/km</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Extra Hour</p>
                    <p className="font-black">₹{quote.extraHrCharge}/hr</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inclusions / Exclusions */}
          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Terms & Inclusions</h4>
                <div className="grid grid-cols-1 gap-2">
                  {quote.inclusions.map((inc: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                      <span className="text-green-500">✓</span> {inc}
                    </div>
                  ))}
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <span className="text-green-500">✓</span> 24/7 Verified Support
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Payment Terms</h4>
                <ul className="text-sm font-medium text-slate-600 space-y-3">
                  <li className="flex gap-3">
                    <span className="text-slate-400">•</span> 20% Advance to confirm booking.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-slate-400">•</span> Balance payment via UPI/QR or Cash to driver.
                  </li>
                  <li className="flex gap-3 text-red-500 font-bold">
                    <span className="text-red-400">•</span> Tolls, Parking, & State Taxes as per actuals (unless specified).
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Disclaimer */}
          <div className="mt-16 pt-8 border-t border-slate-100 text-center">
             <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
               This proposal is generated by {APP_NAME} AI Bidding Engine and is valid for 24 hours.
             </p>
             <div className="mt-8 flex justify-center gap-12 grayscale opacity-30">
                <div className="text-[8px] font-black uppercase tracking-widest">ISO 9001:2015</div>
                <div className="text-[8px] font-black uppercase tracking-widest">Verified Partner Network</div>
                <div className="text-[8px] font-black uppercase tracking-widest">Secure Payments</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalModal;
