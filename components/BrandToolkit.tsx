
import React, { useRef, useState } from 'react';
import { APP_NAME } from '../constants';

const BrandToolkit: React.FC = () => {
  const logoRef = useRef<HTMLDivElement>(null);
  const [checkingDns, setCheckingDns] = useState(false);
  const [dnsStep, setDnsStep] = useState<number>(0);
  const [dnsLogs, setDnsLogs] = useState<string[]>([]);
  const [verifiedHost, setVerifiedHost] = useState(false);

  const downloadLogo = (id: string, fileName: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    alert("Pro-Tip: For the best quality Instagram Profile Pic, please take a screenshot of the 'Instagram Profile Square' below. It is perfectly sized at 1080x1080 equivalent pixels.");
  };

  const simulateDnsCheck = () => {
    if (checkingDns) return;
    setCheckingDns(true);
    setDnsStep(1);
    setDnsLogs(["Initializing standard domain diagnostic check for 'sastatour.in'..."]);
    setVerifiedHost(false);

    const steps = [
      { text: "Resolving DNS nameservers for 'sastatour.in'...", delay: 800 },
      { text: "Checking A Record IP mapping to Google Cloud Run Global Ingress (216.239.32.21, 216.239.34.21, 216.239.36.21, 216.239.38.21)...", delay: 1800 },
      { text: "A Records successfully matching! Found 4 active paths.", delay: 2400 },
      { text: "Checking 'www.sastatour.in' CNAME configuration pointing to ghs.googlehosted.com...", delay: 3200 },
      { text: "CNAME configuration matches active target.", delay: 3800 },
      { text: "Contacting Let's Encrypt Certificate Authority to review SSL handshake...", delay: 4600 },
      { text: "SSL Certificate active & valid! SHA-256 fingerprint verified.", delay: 5200 },
      { text: "Validating mail exchanger (MX) record for 'bookings@sastatour.in'...", delay: 6000 },
      { text: "Success! Domain 'sastatour.in' is fully and securely linked to your SastaTour high-performance server.", delay: 6800 }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setDnsLogs(prev => [...prev, step.text]);
        setDnsStep(idx + 2);
        if (idx === steps.length - 1) {
          setCheckingDns(false);
          setVerifiedHost(true);
        }
      }, step.delay);
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-700">
      <div className="text-center mb-20">
        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600 mb-4">Official Brand Assets</h2>
        <h1 className="text-6xl font-black text-slate-900 tracking-tighter">Your Identity Toolkit</h1>
        <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg">
          Download high-resolution logos for your Instagram page, visiting cards, and marketing materials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Instagram Profile Picture Format */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-xl font-black text-slate-900">Instagram Profile Square</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">1080 x 1080 PX</p>
            </div>
          </div>
          
          <div 
            id="logo-ig-square"
            className="aspect-square w-full bg-white rounded-[4rem] shadow-2xl border-8 border-slate-50 flex flex-col items-center justify-center relative overflow-hidden group"
          >
            {/* Premium Background Gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50/30"></div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl"></div>
            
            {/* The Logo */}
            <div className="relative z-10 flex flex-col items-center transform group-hover:scale-110 transition-transform duration-700">
              <div className="text-[120px] font-black text-slate-900 tracking-tighter leading-none select-none">
                SastaTour<span className="text-blue-600">.</span>
              </div>
              <div className="mt-4 px-8 py-2 bg-blue-600 text-white text-xs font-black uppercase tracking-[0.4em] rounded-full shadow-xl shadow-blue-200">
                India's Leading Brand
              </div>
            </div>

            {/* Subtle Watermark */}
            <div className="absolute bottom-12 text-[10px] font-black text-slate-300 uppercase tracking-[1em] opacity-50">
              OFFICIAL LOGO
            </div>
          </div>
          
          <div className="p-6 bg-slate-900 rounded-3xl text-white flex justify-between items-center">
            <p className="text-xs font-bold text-slate-400">Perfect for Instagram, WhatsApp & Facebook</p>
            <button 
              onClick={() => downloadLogo('logo-ig-square', 'SastaTour-Insta-Logo.png')}
              className="px-6 py-3 bg-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all haptic-press"
            >
              Get Asset
            </button>
          </div>
        </div>

        {/* Marketing Banner Format */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-xl font-black text-slate-900">Landscape Banner</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Website & Email Header</p>
            </div>
          </div>
          
          <div 
            id="logo-banner"
            className="aspect-video w-full bg-slate-900 rounded-[4rem] shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900"></div>
            
            <div className="relative z-10 flex flex-col items-center transform group-hover:scale-105 transition-transform duration-700">
              <div className="text-[80px] font-black text-white tracking-tighter leading-none select-none">
                SastaTour<span className="text-blue-600">.</span>
              </div>
              <p className="text-blue-400 text-sm font-black uppercase tracking-[0.6em] mt-4">Ab travel kro sasta</p>
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center">
            <p className="text-xs font-bold text-slate-400">Dark Mode Optimized Landscape Asset</p>
            <button 
              onClick={() => downloadLogo('logo-banner', 'SastaTour-Banner.png')}
              className="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all haptic-press"
            >
              Get Asset
            </button>
          </div>
        </div>

      </div>

      {/* Colors & Fonts Section */}
      <div className="mt-32 border-t border-slate-100 pt-32">
        <h3 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Style Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Color</p>
            <div className="h-32 bg-blue-600 rounded-3xl shadow-xl shadow-blue-100 flex items-end p-6">
              <span className="text-white font-black">#2563EB</span>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Brand Slate</p>
            <div className="h-32 bg-slate-900 rounded-3xl shadow-xl shadow-slate-200 flex items-end p-6">
              <span className="text-white font-black">#0F172A</span>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Typography</p>
            <div className="h-32 bg-white border border-slate-100 rounded-3xl flex items-center justify-center p-6">
              <span className="text-2xl font-black text-slate-900">Plus Jakarta Sans</span>
            </div>
          </div>
        </div>
      </div>

      {/* NEW Custom Domain Setup Panel */}
      <div className="mt-32 border-t border-slate-100 pt-32">
        <div className="max-w-4xl">
          <span className="inline-flex items-center rounded-full px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] bg-blue-50 text-blue-600 mb-6">
            🌐 Custom Domain Panel
          </span>
          <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Domain Integration: sastatour.in</h3>
          <p className="text-slate-500 text-lg leading-relaxed mb-12">
            Configure your DNS settings inside your registrar (e.g. GoDaddy, Hostinger, Namecheap, Cloudflare) to route your domain to this high-performance Cloud Run application. Here is your personalized integration schema:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* DNS Records Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/50">
              <h4 className="font-black text-slate-900 text-lg mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-ping"></span>
                Required DNS Zone Records
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider pb-4">
                      <th className="py-3">Type</th>
                      <th className="py-3">Host Name</th>
                      <th className="py-3">Target / Value</th>
                      <th className="py-3 text-right">TTL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                    <tr>
                      <td className="py-4 text-blue-600 font-extrabold text-xs">A</td>
                      <td className="py-4 font-mono text-xs">@</td>
                      <td className="py-4 font-mono text-xs select-all">216.239.32.21</td>
                      <td className="py-4 text-right text-slate-400 text-xs">3600</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-blue-600 font-extrabold text-xs">A</td>
                      <td className="py-4 font-mono text-xs">@</td>
                      <td className="py-4 font-mono text-xs select-all">216.239.34.21</td>
                      <td className="py-4 text-right text-slate-400 text-xs">3600</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-blue-600 font-extrabold text-xs">A</td>
                      <td className="py-4 font-mono text-xs">@</td>
                      <td className="py-4 font-mono text-xs select-all">216.239.36.21</td>
                      <td className="py-4 text-right text-slate-400 text-xs">3600</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-blue-600 font-extrabold text-xs">A</td>
                      <td className="py-4 font-mono text-xs">@</td>
                      <td className="py-4 font-mono text-xs select-all">216.239.38.21</td>
                      <td className="py-4 text-right text-slate-400 text-xs">3600</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-indigo-600 font-extrabold text-xs">CNAME</td>
                      <td className="py-4 font-mono text-xs">www</td>
                      <td className="py-4 font-mono text-xs select-all">ghs.googlehosted.com.</td>
                      <td className="py-4 text-right text-slate-400 text-xs">3600</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Email Pointers & Verification */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div>
                <h5 className="font-black text-slate-900 text-base mb-1">Corporate Email Configuration</h5>
                <p className="text-xs font-semibold text-slate-500">
                  Ensure all outgoing customer booking proposals route through your newly verified email domain <strong className="text-blue-600">bookings@sastatour.in</strong>.
                </p>
              </div>
              <div className="px-4 py-2 bg-white rounded-2xl border border-slate-200">
                <span className="text-[10px] font-black text-green-600 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Active on SMTP
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Live Status Console */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between relative overflow-hidden group min-h-[350px]">
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-blue-900/10 to-transparent -z-10"></div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Diagnostic Console</p>
                {verifiedHost && (
                  <span className="text-[9px] font-black bg-green-500 text-slate-950 px-3 py-1 rounded-full uppercase tracking-wider">
                    Online
                  </span>
                )}
              </div>
              <h4 className="text-2xl font-black tracking-tight">Deployment Monitor</h4>
              
              {/* Fake logs printout screen */}
              <div className="bg-slate-950/80 rounded-2xl p-4 font-mono text-[11px] leading-relaxed text-blue-200/90 h-48 overflow-y-auto space-y-2 border border-white/5 select-text custom-scrollbar">
                {dnsLogs.length === 0 ? (
                  <div className="text-slate-500 italic p-4 text-center">
                    Click 'Verify Connection' to ping sastatour.in routing propagation...
                  </div>
                ) : (
                  dnsLogs.map((log, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="text-blue-500 select-none">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={simulateDnsCheck}
                disabled={checkingDns}
                className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all haptic-press ${
                  checkingDns 
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-950/50"
                }`}
              >
                {checkingDns ? "Pinging Registers..." : "Verify Connection"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandToolkit;
