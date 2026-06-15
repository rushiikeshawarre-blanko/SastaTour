
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, User } from '../types';

interface ChatInterfaceProps {
  recipientName: string;
  recipientPhoto: string;
  user: User | null;
  onClose: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ recipientName, recipientPhoto, user, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    setMessages([
      {
        id: '1',
        senderId: 'driver',
        senderName: recipientName,
        text: `Namaste! I am your SastaTour driver. I'm on my way.`,
        timestamp: new Date()
      }
    ]);
  }, [recipientName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim() || !user) return;
    const msg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'user',
      senderName: user.name,
      text: inputText,
      timestamp: new Date()
    };
    setMessages([...messages, msg]);
    setInputText('');

    // Simulated reply
    setTimeout(() => {
      const reply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: 'driver',
        senderName: recipientName,
        text: 'Sure, noted.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  const handleCall = () => {
    setIsCalling(true);
    setTimeout(() => setIsCalling(false), 5000);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col h-[600px] animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-slate-900 p-6 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={recipientPhoto} alt={recipientName} className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
            </div>
            <div>
              <h4 className="font-black text-sm">{recipientName}</h4>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Active Driver</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleCall}
              className="p-3 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/40"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </button>
            <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        {/* Call Overlay */}
        {isCalling && (
          <div className="absolute inset-0 z-10 bg-blue-600 flex flex-col items-center justify-center text-white space-y-8 animate-in fade-in duration-300">
            <img src={recipientPhoto} alt={recipientName} className="w-32 h-32 rounded-full border-4 border-white shadow-2xl animate-pulse" />
            <div className="text-center">
              <h5 className="text-3xl font-black mb-2 tracking-tight">Calling {recipientName}...</h5>
              <p className="text-blue-200 font-bold uppercase tracking-widest text-xs">SastaTour In-App Call</p>
            </div>
            <button onClick={() => setIsCalling(false)} className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all">
              <svg className="w-8 h-8 rotate-[135deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </button>
          </div>
        )}

        {/* Message Area */}
        <div ref={scrollRef} className="flex-grow p-8 space-y-4 overflow-y-auto bg-slate-50 scroll-smooth">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.senderId === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                msg.senderId === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
              }`}>
                <p className="text-sm font-medium">{msg.text}</p>
                <p className={`text-[8px] font-bold mt-2 uppercase tracking-widest opacity-60 text-right`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-6 bg-white border-t shrink-0">
          <div className="flex gap-4">
            <input 
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-grow bg-slate-100 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm transition-all"
            />
            <button 
              onClick={handleSend}
              className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all active:scale-95"
            >
              <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
