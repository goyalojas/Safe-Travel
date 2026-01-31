
import React, { useState } from 'react';
import { AppState, TripPlan, Friend, User as UserType } from './types';
import TripPlanner from './components/TripPlanner';
import LiveMap from './components/LiveMap';
import SOSCenter from './components/SOSCenter';
import Roadmap from './components/Roadmap';
import FriendsGroup from './components/FriendsGroup';
import Auth from './components/Auth';
import { Compass, Navigation, ShieldAlert, Rocket, Menu, X, ShieldCheck, Users, AlertCircle, LogOut } from 'lucide-react';

const INITIAL_FRIENDS: Friend[] = [
  { id: '1', name: 'Rahul S.', phone: '+91-98XXX-12345', status: 'Safe', lastSeen: '2 mins ago', coords: { lat: 26.9124, lng: 75.7873 } },
  { id: '2', name: 'Priya K.', phone: '+91-97XXX-67890', status: 'Delayed', lastSeen: '15 mins ago', coords: { lat: 26.9150, lng: 75.7900 } },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState<AppState>(AppState.PLANNER);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTrip, setCurrentTrip] = useState<TripPlan | null>(null);
  const [friends, setFriends] = useState<Friend[]>(INITIAL_FRIENDS);

  const addFriend = (name: string, phone: string) => {
    const newFriend: Friend = {
      id: Date.now().toString(),
      name,
      phone,
      status: 'Safe',
      lastSeen: 'Just now',
      coords: currentTrip?.cityCoords || { lat: 28.6139, lng: 77.2090 }
    };
    setFriends([...friends, newFriend]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentTrip(null);
    setActiveTab(AppState.PLANNER);
  };

  const navItems = [
    { id: AppState.PLANNER, label: 'Smart Planner', icon: Compass },
    { id: AppState.MAP, label: 'Live Safety Map', icon: Navigation },
    { id: AppState.FRIENDS, label: 'Friends & Group', icon: Users },
    { id: AppState.SOS, label: 'SOS & Safety', icon: ShieldAlert },
    { id: AppState.ROADMAP, label: 'Future Vision', icon: Rocket },
  ];

  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <aside className={`
        fixed md:static inset-y-0 left-0 z-40 w-72 bg-white border-r transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-full flex flex-col p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-xl shadow-orange-500/20">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="font-black text-xl text-slate-900 leading-none tracking-tight">SAFE-TRAVEL</h1>
              <p className="text-[10px] font-black text-orange-600 tracking-[0.2em] mt-1 uppercase">National Platform</p>
            </div>
          </div>

          <nav className="flex-1 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black transition-all text-sm
                  ${activeTab === item.id 
                    ? 'bg-slate-900 text-white shadow-2xl' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-800'}
                `}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto p-5 bg-slate-50 rounded-[2rem] border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Session</p>
              <button 
                onClick={handleLogout}
                className="text-[9px] font-black text-red-500 hover:underline uppercase tracking-widest flex items-center gap-1"
              >
                <LogOut className="w-2.5 h-2.5" /> Sign Out
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-orange-600 border border-orange-200">
                {currentUser.avatar}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-slate-900 truncate">{currentUser.name}</p>
                <p className="text-[9px] font-bold text-slate-400 truncate">{currentUser.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b px-8 py-5 flex items-center justify-between">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden lg:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm">
               <ShieldCheck className="w-3 h-3" />
               <span className="text-[10px] font-black uppercase tracking-widest">System Online</span>
             </div>
             <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
               <span className="text-[10px] font-black text-slate-500 uppercase">Current City:</span>
               <span className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">{currentTrip?.city || 'Select Destination'}</span>
             </div>
             <div className="w-[1px] h-6 bg-slate-200"></div>
             <button className="relative">
                <ShieldAlert className="w-6 h-6 text-slate-400 hover:text-red-500 transition-colors" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
             </button>
          </div>
        </header>

        <section className="p-6 md:p-12 flex-1">
          {activeTab === AppState.PLANNER && <TripPlanner onPlanGenerated={setCurrentTrip} />}
          {activeTab === AppState.MAP && <LiveMap tripPlan={currentTrip} friends={friends} />}
          {activeTab === AppState.FRIENDS && <FriendsGroup friends={friends} onAddFriend={addFriend} onShareLocation={() => console.log('Location Shared')} />}
          {activeTab === AppState.SOS && <SOSCenter />}
          {activeTab === AppState.ROADMAP && <Roadmap />}
        </section>

        <footer className="bg-white border-t p-6 flex flex-wrap gap-8 justify-between items-center text-[10px] text-slate-400 font-black uppercase tracking-[0.1em]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> AI: GEMINI-3-FLASH</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> NETWORK: SECURE-001</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="opacity-70">© 2025 SAFE-TRAVEL INDIA • NATIONAL SAFETY INFRASTRUCTURE</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
