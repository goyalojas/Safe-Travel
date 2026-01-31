
import React from 'react';
import { Layers, Zap, Globe, ShieldCheck, Users, Database } from 'lucide-react';

const Roadmap: React.FC = () => {
  const points = [
    { title: "Blockchain ID", desc: "Digital verifiable tourist credentials integrated with identity systems for seamless entry.", icon: Database, color: "text-blue-500" },
    { title: "Offline AI Sync", desc: "Near-protocol for itinerary access and emergency signal even with 0 internet.", icon: Zap, color: "text-orange-500" },
    { title: "Women Safety Mode", desc: "AI-monitored walking paths with higher street lighting and community patrol.", icon: ShieldCheck, color: "text-pink-500" },
    { title: "Vernacular Support", desc: "Real-time AI voice translation in multiple regional languages for local interaction.", icon: Globe, color: "text-green-500" },
    { title: "Senior Citizen AI", desc: "Health vitals monitoring via wearable integration and low-energy walking paths.", icon: Users, color: "text-indigo-500" },
    { title: "Authority Dashboard", desc: "A unified incident management system for central and local law enforcement.", icon: Layers, color: "text-slate-900" }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-8 px-4">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">NATIONAL VISION: SAFE-TRAVEL</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">Scaling the platform into a nationwide digital safety infrastructure for every traveler.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {points.map((p, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm hover:border-blue-500 transition-all flex flex-col items-center text-center space-y-4">
            <div className={`p-4 rounded-2xl bg-slate-50 ${p.color}`}>
              <p.icon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-orange-600 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-orange-500/20">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-400/20 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <h4 className="text-3xl font-black leading-tight">"A safer India for tourists is a stronger nation for tourism."</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black">1</div>
                <p className="font-medium">Unified SOS response within minutes across major tourist hubs.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black">2</div>
                <p className="font-medium">Reduced incident rate via AI-Path optimization and visibility analytics.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black">3</div>
                <p className="font-medium">Integrated digital verification for thousands of local guides and stays.</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 p-2 rounded-3xl backdrop-blur-md">
            <div className="bg-white text-orange-600 p-8 rounded-2xl text-center space-y-2">
              <p className="text-4xl font-black italic">SAFE-TRAVEL</p>
              <p className="text-sm font-bold tracking-[0.2em] uppercase">Future Roadmap</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
