
import React, { useState } from 'react';
import { Users, UserPlus, Phone, MapPin, Share2, ShieldCheck, Clock } from 'lucide-react';
import { Friend } from '../types';

interface Props {
  friends: Friend[];
  onAddFriend: (name: string, phone: string) => void;
  onShareLocation: () => void;
}

const FriendsGroup: React.FC<Props> = ({ friends, onAddFriend, onShareLocation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSharing, setIsSharing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      onAddFriend(name, phone);
      setName('');
      setPhone('');
    }
  };

  const handleShare = () => {
    setIsSharing(true);
    onShareLocation();
    setTimeout(() => setIsSharing(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Users className="text-blue-600" /> Group Safety Hub
          </h2>
          <p className="text-slate-500">Track and share encrypted live location with your travel group.</p>
        </div>
        <button 
          onClick={handleShare}
          disabled={isSharing}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${isSharing ? 'bg-green-100 text-green-600' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20'}`}
        >
          {isSharing ? <ShieldCheck /> : <Share2 className="w-4 h-4" />}
          {isSharing ? 'Location Shared!' : 'Share Live Location'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-3xl border border-slate-100 h-fit">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Add Group Member
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input 
              placeholder="Phone Number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <button className="w-full bg-slate-900 text-white py-2 rounded-lg font-bold">Add Member</button>
          </form>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2 px-2">
            Active Group Members ({friends.length})
          </h3>
          {friends.map(friend => (
            <div key={friend.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                  friend.status === 'Safe' ? 'bg-green-500' : friend.status === 'Delayed' ? 'bg-amber-500' : 'bg-red-500'
                }`}>
                  {friend.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{friend.name}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {friend.phone}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Seen {friend.lastSeen}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                  friend.status === 'Safe' ? 'bg-green-100 text-green-700' : friend.status === 'Delayed' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                }`}>
                  {friend.status}
                </span>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center justify-end gap-1">
                  <MapPin className="w-2 h-2" /> {friend.coords.lat.toFixed(4)}, {friend.coords.lng.toFixed(4)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FriendsGroup;
