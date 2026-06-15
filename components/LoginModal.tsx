
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { sendOtpToPhone, verifyOtpWithBackend } from '../services/authService';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
  intendedRole?: 'customer' | 'transporter';
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin, intendedRole = 'customer' }) => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');

  useEffect(() => {
    let interval: any;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep('phone');
      setError('');
      setOtp(['', '', '', '']);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) return setError('Enter valid 10-digit number');
    
    setLoading(true);
    setError('');
    
    const result = await sendOtpToPhone(phone);
    setLoading(false);
    
    if (result.success) {
      setStep('otp');
      setTimer(30);
    } else {
      setError(result.message);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otp.join('');
    if (fullOtp.length < 4) return setError('Enter complete 4-digit code');

    setLoading(true);
    setError('');

    const result = await verifyOtpWithBackend(phone, fullOtp);
    setLoading(false);

    if (result.success && result.user) {
      // Force the intended role if it's a new mock user
      const userWithRole = { ...result.user, role: intendedRole };
      onLogin(userWithRole);
    } else {
      setError(result.message || 'Verification failed');
    }
  };

  const handleOtpChange = (val: string, index: number) => {
    if (isNaN(Number(val))) return;
    const newOtp = [...otp];
    newOtp[index] = val.slice(-1);
    setOtp(newOtp);
    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <div className="p-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                {step === 'phone' ? 'Namaste' : 'Verify Code'}
              </h3>
              <p className="text-gray-500 font-medium mt-1">
                {intendedRole === 'transporter' ? 'Operator Login' : 'Traveler Login'} • +91 {phone}
              </p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold text-center animate-in slide-in-from-top-2">
              {error}
            </div>
          )}

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-black">+91</span>
                <input
                  autoFocus
                  required
                  type="tel"
                  maxLength={10}
                  className="w-full pl-14 pr-5 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition-all font-black text-xl tracking-widest"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <button
                disabled={loading}
                className="w-full py-5 bg-blue-600 text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Requesting Code...' : 'Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-4">
                <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest text-center">
                  ⚠️ Demo Mode: Enter any 4 digits
                </p>
              </div>
              <div className="flex justify-between gap-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    required
                    type="text"
                    maxLength={1}
                    className="w-full h-16 text-center text-3xl font-black bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                  />
                ))}
              </div>
              <button
                disabled={loading}
                className="w-full py-5 bg-slate-900 text-white font-black text-lg rounded-2xl shadow-xl shadow-slate-100 hover:bg-blue-600 transition-all disabled:opacity-50"
              >
                {loading ? 'Securing Session...' : 'Verify & Continue'}
              </button>
              
              <div className="flex justify-between items-center px-2">
                <button 
                  type="button" 
                  onClick={() => setStep('phone')} 
                  className="text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors"
                >
                  Change Number
                </button>
                {timer > 0 ? (
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resend in {timer}s</span>
                ) : (
                  <button type="button" onClick={handleSendOtp} className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Resend Now</button>
                )}
              </div>
            </form>
          )}
        </div>
        <div className="bg-gray-50 p-6 text-center">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
            India's Leading and Growing Travel Network
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
