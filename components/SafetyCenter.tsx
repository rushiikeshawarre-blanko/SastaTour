
import React, { useState } from 'react';
import { User, EmergencyContact } from '../types';

interface SafetyCenterProps {
  user: User | null;
  onUpdateContacts: (contacts: EmergencyContact[]) => void;
  onSOS: () => void;
}

const SafetyCenter: React.FC<SafetyCenterProps> = ({ user, onUpdateContacts, onSOS }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState<EmergencyContact>({ name: '', phone: '', relation: '' });

  const handleAdd = () => {
    if (!newContact.name || !newContact.phone) return;
    const updated = [...(user?.emergencyContacts || []), newContact];
    onUpdateContacts(updated);
    setNewContact({ name: '', phone: '', relation: '' });
    setShowAdd(false);
  };

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black text-gray-900">Safety Center</h3>
        <button onClick={onSOS} className="px-6 py-2 bg-red-600 text-white font-black text-xs uppercase tracking-widest rounded-full shadow-lg shadow-red-100 hover:bg-red-700 active:scale-95 transition-all">
          Trigger SOS
        </button>
      </div>

      <div className="space-y-4">
        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Emergency Contacts</div>
        {user?.emergencyContacts?.length === 0 ? (
          <p className="text-sm text-gray-400 font-medium italic">No contacts added yet.</p>
        ) : (
          <div className="grid gap-3">
            {user?.emergencyContacts?.map((c, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div>
                  <div className="font-bold text-gray-900">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.relation} • {c.phone}</div>
                </div>
                <div className="text-green-500">🛡️</div>
              </div>
            ))}
          </div>
        )}

        {showAdd ? (
          <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 space-y-4 animate-in slide-in-from-top-2">
            <input 
              placeholder="Name" 
              className="w-full p-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              value={newContact.name}
              onChange={e => setNewContact({...newContact, name: e.target.value})}
            />
            <input 
              placeholder="Relation" 
              className="w-full p-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              value={newContact.relation}
              onChange={e => setNewContact({...newContact, relation: e.target.value})}
            />
            <input 
              placeholder="Phone Number" 
              className="w-full p-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              value={newContact.phone}
              onChange={e => setNewContact({...newContact, phone: e.target.value})}
            />
            <div className="flex gap-2 pt-2">
              <button onClick={handleAdd} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm">Save Contact</button>
              <button onClick={() => setShowAdd(false)} className="px-4 py-3 text-gray-500 font-bold">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowAdd(true)} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-black text-xs uppercase tracking-widest hover:border-blue-400 hover:text-blue-500 transition-all">
            + Add Contact
          </button>
        )}
      </div>
    </div>
  );
};

export default SafetyCenter;
