
import React, { useState } from 'react';

interface SupportChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAQS = [
  { q: "How do I get multiple quotes?", a: "Once you enter your trip details, our system notifies nearby transporters. You'll receive up to 10 quotes in your dashboard." },
  { q: "What is the OTP for?", a: "The OTP is for your safety. Share it with the driver only when you are boarding to start the official tracked trip." },
  { q: "Can I cancel a booking?", a: "Yes, you can cancel before the trip starts from your dashboard. Cancellation charges may apply based on transporter rules." },
  { q: "How to pay for my ride?", a: "We support UPI, Cards, Cash, and QR codes at the end of the journey." },
  { q: "Are drivers verified?", a: "Yes! Every driver on SastaTour must provide Aadhar and Voter ID. You can see these details once your booking is confirmed." },
  { q: "What if I need extra KMs?", a: "Standard rates for extra KMs and Hours are mentioned in each quote. These are paid directly to the transporter or through the app." },
  { q: "Can I book for multi-day tours?", a: "Absolutely. Choose 'Full Package' and enter your itinerary. Our partners provide all-inclusive bids for long trips." },
  { q: "How do I contact my driver?", a: "Once a transporter wins the bid and assigns a driver, a 'Chat & Call' button will appear in your active booking." }
];

const SupportChat: React.FC<SupportChatProps> = ({ isOpen, onClose }) => {
  const [view, setView] = useState<'main' | 'faq' | 'callback'>('main');
  const [requested, setRequested] = useState(false);

  if (!isOpen) return null;

  const handleCallbackRequest = () => {
    setRequested(true);
    setView('callback');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-end p-4 pointer-events-none">
      <div className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden pointer-events-auto mt-20 animate-in slide-in-from-top-4 duration-300">
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-xl animate-pulse">💬</div>
            <div>
              <h4 className="font-black text-sm tracking-tight">SastaTour Support</h4>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Always Online</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="p-6 max-h-[450px] overflow-y-auto custom-scrollbar">
          {view === 'main' && (
            <div className="space-y-4">
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Namaste! How can India's leading travel network help you today?
              </p>
              <div className="grid gap-2">
                <button 
                  onClick={() => setView('faq')}
                  className="w-full text-left p-4 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-2xl border border-slate-100 transition-all font-black text-xs uppercase tracking-widest flex justify-between items-center"
                >
                  Frequent Questions
                  <span>→</span>
                </button>
                <button 
                  onClick={handleCallbackRequest}
                  className="w-full text-left p-4 bg-blue-600 text-white hover:bg-blue-700 rounded-2xl transition-all font-black text-xs uppercase tracking-widest flex justify-between items-center shadow-lg shadow-blue-100"
                >
                  Request Call Back
                  <span className="text-lg">📞</span>
                </button>
              </div>
            </div>
          )}

          {view === 'faq' && (
            <div className="space-y-4 animate-in fade-in">
              <button onClick={() => setView('main')} className="text-blue-600 font-black text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                ← Back to Menu
              </button>
              {FAQS.map((faq, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-100">
                  <p className="font-black text-slate-900 text-xs">{faq.q}</p>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          )}

          {view === 'callback' && (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto">✓</div>
              <div className="space-y-2">
                <h5 className="text-xl font-black text-slate-900">Request Received!</h5>
                <p className="text-slate-500 text-sm font-medium leading-relaxed bg-green-50 p-4 rounded-2xl border border-green-100">
                  "App support will contact you as soon as possible. Our average response time is under 5 minutes."
                </p>
              </div>
              <button 
                onClick={() => setView('main')}
                className="text-slate-400 font-black text-[10px] uppercase tracking-widest border-b border-transparent hover:border-slate-400"
              >
                Close Menu
              </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-slate-50/50 text-center">
          <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em]">Official SastaTour Support Channel</span>
        </div>
      </div>
    </div>
  );
};

export default SupportChat;
