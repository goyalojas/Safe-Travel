
import React, { useState } from 'react';
import { Search, MapPin, Calendar, Compass, ShieldCheck, Loader2, AlertCircle, Utensils, Bed, ArrowRight, Filter, Star } from 'lucide-react';
import { generateTripPlan } from '../services/geminiService';
import { TripPlan } from '../types';

interface Props {
  onPlanGenerated: (plan: TripPlan) => void;
}

const TripPlanner: React.FC<Props> = ({ onPlanGenerated }) => {
  const [city, setCity] = useState('Jaipur');
  const [days, setDays] = useState(2);
  const [prefs, setPrefs] = useState('Cultural sites, safe for solo travelers');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [filter, setFilter] = useState<'All' | 'Veg' | 'Budget'>('All');

  const handlePlan = async () => {
    if (!city.trim()) {
      alert("Please enter a destination city.");
      return;
    }
    const safeDays = isNaN(days) || days < 1 ? 1 : Math.min(days, 7);
    
    setLoading(true);
    try {
      const result = await generateTripPlan(city, safeDays, prefs);
      setPlan(result);
      onPlanGenerated(result);
    } catch (err) {
      alert("Error generating plan: " + err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Search Section */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16"></div>
        <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
          <Compass className="text-orange-600 w-10 h-10" /> 
          Safe-Travel Smart Planner
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="md:col-span-1 space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Destination</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-orange-400" />
              <input value={city} onChange={e => setCity(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700" placeholder="City" />
            </div>
          </div>
          <div className="md:col-span-1 space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Days</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-orange-400" />
              <input 
                type="number" 
                value={days || ''} 
                onChange={e => setDays(parseInt(e.target.value) || 0)} 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700" 
                min="1" 
                max="7" 
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Travel Context</label>
            <input value={prefs} onChange={e => setPrefs(e.target.value)} className="w-full px-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700" placeholder="Solo, Family, Group..." />
          </div>
        </div>
        <button onClick={handlePlan} disabled={loading} className="w-full bg-slate-900 hover:bg-black text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-2xl disabled:opacity-50">
          {loading ? <Loader2 className="animate-spin" /> : <Search className="w-5 h-5" />}
          Generate Secure End-to-End Trip
        </button>
      </div>

      {plan && (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-12 duration-700">
          
          {/* Global Suggested Hotels */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
              <Bed className="text-blue-600" /> Suggested Stays for Your Trip
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plan.suggestedHotels.map((hotel, idx) => (
                <div key={idx} className="bg-slate-50 p-5 rounded-3xl border border-slate-100 group hover:border-blue-500 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black uppercase px-2 py-1 bg-blue-100 text-blue-700 rounded-lg">{hotel.category}</span>
                    <span className="text-[10px] font-black uppercase px-2 py-1 bg-green-100 text-green-700 rounded-lg">🛡️ {hotel.safetyTag}</span>
                  </div>
                  <h4 className="font-black text-slate-900 text-lg mb-1">{hotel.name}</h4>
                  <p className="text-xs text-slate-500 font-medium mb-3">{hotel.distanceToCenter} from city center</p>
                  <p className="text-blue-600 font-black text-sm">{hotel.priceRange} / night</p>
                </div>
              ))}
            </div>
          </div>

          {/* Preferences Filter */}
          <div className="flex items-center gap-4 px-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest mr-2">
              <Filter className="w-4 h-4" /> Filter By:
            </div>
            {['All', 'Veg', 'Budget'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f as any)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-all border ${filter === f ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
              >
                {f === 'Veg' ? '🥦 Veg Only' : f === 'Budget' ? '💰 Budget Friendly' : 'All Options'}
              </button>
            ))}
          </div>

          {/* Daily Itinerary with Roadmap */}
          <div className="grid gap-12">
            {plan.itinerary.map((dayPlan) => (
              <div key={dayPlan.day} className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="bg-orange-600 text-white w-16 h-16 rounded-3xl flex items-center justify-center text-2xl font-black shadow-xl shadow-orange-500/20 shrink-0">
                    D{dayPlan.day}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Trip Roadmap</h4>
                    <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
                      {dayPlan.roadmapSummary.split(' -> ').map((step, i, arr) => (
                        <React.Fragment key={i}>
                          <span className={`${step.toLowerCase().includes('lunch') || step.toLowerCase().includes('dinner') ? 'text-orange-600 font-black' : ''}`}>{step}</span>
                          {i < arr.length - 1 && <ArrowRight className="w-3 h-3 text-slate-300" />}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* POIs */}
                  <div className="lg:col-span-2 space-y-6">
                    {dayPlan.locations.map((loc, i) => (
                      <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex gap-6">
                        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black shrink-0">{i+1}</div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h5 className="text-lg font-black text-slate-900">{loc.placeName}</h5>
                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${loc.safetyScore === 'High' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                              Safety: {loc.safetyScore}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500 font-medium mb-3">{loc.activity}</p>
                          <div className="flex gap-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">🕒 {loc.bestTime}</span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">⏳ {loc.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Restaurants */}
                  <div className="lg:col-span-1 space-y-4">
                    <h5 className="font-black text-slate-900 flex items-center gap-2 px-2 uppercase tracking-widest text-xs">
                      <Utensils className="w-4 h-4 text-orange-600" /> Dining Suggestions
                    </h5>
                    {dayPlan.suggestedRestaurants
                      .filter(r => filter === 'All' || (filter === 'Veg' && r.type === 'Veg') || (filter === 'Budget' && r.priceCategory === 'Budget'))
                      .map((rest, i) => (
                        <div key={i} className="bg-orange-50/50 p-5 rounded-3xl border border-orange-100 group hover:bg-orange-600 transition-all">
                          <div className="flex justify-between items-center mb-1">
                            <h6 className="font-black text-slate-900 group-hover:text-white transition-colors">{rest.name}</h6>
                            {rest.verified && <ShieldCheck className="w-3 h-3 text-green-600 group-hover:text-orange-200" />}
                          </div>
                          <p className="text-[10px] font-bold text-orange-600 group-hover:text-orange-100 uppercase mb-2">{rest.cuisine} • {rest.priceCategory}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-medium text-slate-400 group-hover:text-orange-200">📍 {rest.distance}</span>
                            <div className="flex items-center gap-1 text-[10px] font-black text-slate-900 group-hover:text-white">
                              <Star className="w-3 h-3 fill-current" /> {rest.rating}
                            </div>
                          </div>
                        </div>
                      ))}
                    {dayPlan.suggestedRestaurants.length === 0 && <p className="text-center text-slate-400 text-xs py-4">No results for this filter</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-slate-900 p-8 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-2xl font-black mb-1">Trip Finalized?</h4>
              <p className="text-slate-400 text-sm">Transfer this roadmap to the Live Map for navigation.</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6 py-2 border border-white/10 rounded-2xl">
                <span className="text-[10px] font-black text-slate-500 uppercase block">Total Distance</span>
                <span className="text-xl font-black">~42 KM</span>
              </div>
              <div className="text-center px-6 py-2 border border-white/10 rounded-2xl">
                <span className="text-[10px] font-black text-slate-500 uppercase block">Est. Safe Time</span>
                <span className="text-xl font-black">26 HRS</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripPlanner;
