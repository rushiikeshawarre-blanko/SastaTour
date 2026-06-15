
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { User } from './types';
import { APP_NAME, SUPPORT_PHONE, TAGLINE, SLOGAN } from './constants';
import LandingPage from './components/LandingPage';
import TransporterRegistration from './components/TransporterRegistration';
import BookingDashboard from './components/BookingDashboard';
import TransporterDashboard from './components/TransporterDashboard';
import LoginModal from './components/LoginModal';
import SupportChat from './components/SupportChat';
import ProfileView from './components/ProfileView';
import InstallPrompt from './components/InstallPrompt';
import BrandToolkit from './components/BrandToolkit';

interface ProtectedRouteProps {
  user: User | null;
  children?: React.ReactNode;
  allowedRole?: 'customer' | 'transporter';
}

const ProtectedRoute = ({ user, children, allowedRole }: ProtectedRouteProps) => {
  const location = useLocation();
  if (!user) {
    return <Navigate to="/" state={{ from: location, openLogin: true }} replace />;
  }
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'customer' ? '/customer-dashboard' : '/transporter-dashboard'} replace />;
  }
  return <>{children}</>;
};

const AppContent = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [intendedRole, setIntendedRole] = useState<'customer' | 'transporter'>('customer');
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('sastatour_user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser) as User;
        if (parsedUser?.id && parsedUser?.role) {
          setUser(parsedUser);
          if (location.pathname === '/') {
            navigate(parsedUser.role === 'customer' ? '/customer-dashboard' : '/transporter-dashboard');
          }
        } else {
          localStorage.removeItem('sastatour_user');
        }
      }
    } catch (error) {
      console.error('Unable to restore saved user session:', error);
      localStorage.removeItem('sastatour_user');
    }
    if ((location.state as any)?.openLogin) {
      setIsLoginOpen(true);
    }
  }, [location.pathname, location.state, navigate]);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('sastatour_user', JSON.stringify(u));
    setIsLoginOpen(false);
    if (u.role === 'customer') navigate('/customer-dashboard');
    else navigate('/transporter-dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('sastatour_user');
    navigate('/');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('sastatour_user', JSON.stringify(updatedUser));
  };

  const openLoginWithRole = (role: 'customer' | 'transporter') => {
    setIntendedRole(role);
    setIsLoginOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-blue-100 selection:text-blue-900">
      <InstallPrompt />
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin}
        intendedRole={intendedRole}
      />

      <SupportChat
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
      
      <nav className="bg-white/95 backdrop-blur-xl border-b sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-24 items-center">
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex flex-col">
                <span className="text-4xl font-black text-gray-900 tracking-tighter leading-none">
                  {APP_NAME}<span className="text-blue-600">.</span>
                </span>
                <span className="text-[8px] font-black text-blue-600 uppercase tracking-[0.2em] mt-1">India's Leading Brand</span>
              </Link>
            </div>

            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setIsSupportOpen(!isSupportOpen)}
                className="hidden sm:inline-flex items-center text-gray-900 text-sm font-black hover:text-blue-600 transition-colors uppercase tracking-widest bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 hover:shadow-lg active:scale-95 transition-all"
              >
                Support Help
              </button>

              {user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-black border-2 border-white shadow-md group-hover:scale-110 transition-transform">
                      {user.kyc?.photoUrl ? <img src={user.kyc.photoUrl} className="w-full h-full rounded-full object-cover" /> : user.name[0]}
                    </div>
                  </Link>
                  <button onClick={handleLogout} className="text-xs font-black text-gray-400 hover:text-red-600 transition-colors uppercase tracking-widest">Logout</button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button onClick={() => openLoginWithRole('customer')} className="text-xs font-black text-gray-700 hover:text-blue-600 px-4 uppercase tracking-widest">Login</button>
                  <button onClick={() => openLoginWithRole('transporter')} className="text-xs font-black text-white bg-blue-600 px-8 py-4 hover:bg-blue-700 rounded-2xl transition shadow-xl shadow-blue-200 uppercase tracking-widest">Partner Portal</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage user={user} onOpenLogin={openLoginWithRole} />} />
          <Route path="/register-transporter" element={<TransporterRegistration setUser={handleLogin} />} />
          <Route path="/customer-dashboard" element={<ProtectedRoute user={user} allowedRole="customer"><BookingDashboard user={user} onUpdateUser={handleUpdateUser} /></ProtectedRoute>} />
          <Route path="/transporter-dashboard" element={<ProtectedRoute user={user} allowedRole="transporter"><TransporterDashboard user={user} /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute user={user}><ProfileView user={user} onUpdateUser={handleUpdateUser} /></ProtectedRoute>} />
          <Route path="/brand" element={<BrandToolkit />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="bg-slate-50 border-t border-gray-100 py-24 px-4 overflow-hidden relative no-print">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16">
            <div className="max-w-sm">
              <div className="text-4xl font-black text-gray-900 tracking-tighter mb-4 leading-none">
                {APP_NAME}<span className="text-blue-600">.</span>
              </div>
              <p className="text-base text-gray-500 font-medium leading-relaxed mb-8">
                {TAGLINE}. Connecting travelers with verified fleet owners across Bharat.
              </p>
              
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-600 transition-all group">
                   <svg className="w-5 h-5 text-slate-900 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-600 transition-all group">
                   <svg className="w-5 h-5 text-slate-900 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-600 transition-all group">
                   <svg className="w-5 h-5 text-slate-900 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4.162 4.162 0 110-8.324 4.162 4.162 0 010 8.324zM18.406 4.406a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <div className="flex flex-col space-y-4">
                <span className="font-black text-gray-900 uppercase text-[10px] tracking-[0.3em]">Quick Links</span>
                <Link to="/brand" className="text-blue-600 hover:underline text-sm font-black">Brand Assets (Logo)</Link>
                <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-medium">Hatchback Rental</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-medium">SUV Booking</a>
              </div>
              <div className="flex flex-col space-y-4">
                <span className="font-black text-gray-900 uppercase text-[10px] tracking-[0.3em]">Support</span>
                <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-medium">Safety Center</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-medium">Help Desk</a>
              </div>
              <div className="flex flex-col space-y-4">
                <span className="font-black text-gray-900 uppercase text-[10px] tracking-[0.3em]">Head Office</span>
                <div className="text-gray-500 text-sm font-medium">Kolkata, West Bengal<br/>700001</div>
                <button onClick={() => setIsSupportOpen(true)} className="text-blue-600 font-black text-left hover:underline transition-all">Connect Support</button>
              </div>
            </div>
          </div>
          <div className="mt-24 pt-12 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-gray-400 font-black uppercase tracking-widest">
            <div>&copy; {new Date().getFullYear()} {APP_NAME} - Kolkata's Best Transport Brand</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
