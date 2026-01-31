
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Navigation, Play, Pause, MapPin, User, ChevronRight, 
  Shield, ShieldCheck, Building2, Crosshair, Utensils, Bed, Car, ShoppingBag, 
  Map as MapIcon, Moon, Sun, AlertTriangle, Phone, EyeOff, Target
} from 'lucide-react';
import { TripPlan, Friend, Coordinates, Transport, Essential, Market } from '../types';

// Use the global L from index.html script tag
declare const L: any;

interface Props {
  tripPlan: TripPlan | null;
  friends: Friend[];
}

const DAY_COLORS = ['#3b82f6', '#a855f7', '#f59e0b', '#10b981', '#ef4444'];

const LiveMap: React.FC<Props> = ({ tripPlan, friends }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const layersRef = useRef<{ [key: string]: any }>({});
  const userMarkerRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const [isActive, setIsActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showLayers, setShowLayers] = useState({
    police: true,
    hospitals: true,
    transport: false,
    markets: false,
    friends: true
  });
  const [selectedDay, setSelectedDay] = useState<number | 'All'>('All');

  // 1. Map Initialization
  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    const initialCenter: [number, number] = tripPlan 
      ? [tripPlan.cityCoords.lat, tripPlan.cityCoords.lng] 
      : [20.5937, 78.9629];
    const initialZoom = tripPlan ? 13 : 5;

    leafletMap.current = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
    }).setView(initialCenter, initialZoom);

    // Create persistent layer groups
    layersRef.current = {
      base: L.layerGroup().addTo(leafletMap.current),
      pois: L.layerGroup().addTo(leafletMap.current),
      restaurants: L.layerGroup().addTo(leafletMap.current),
      hotels: L.layerGroup().addTo(leafletMap.current),
      transport: L.layerGroup().addTo(leafletMap.current),
      essentials: L.layerGroup().addTo(leafletMap.current),
      friends: L.layerGroup().addTo(leafletMap.current),
      routes: L.layerGroup().addTo(leafletMap.current)
    };

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // 2. Base Tile Management (Theme)
  useEffect(() => {
    if (!leafletMap.current || !layersRef.current.base) return;
    layersRef.current.base.clearLayers();
    
    const tileUrl = theme === 'dark' 
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

    L.tileLayer(tileUrl).addTo(layersRef.current.base);
  }, [theme]);

  // 3. Core Content Management
  useEffect(() => {
    if (!leafletMap.current || !tripPlan) return;

    const map = leafletMap.current;
    map.flyTo([tripPlan.cityCoords.lat, tripPlan.cityCoords.lng], 13);

    // Clear existing transient layers
    const layerNames = ['pois', 'restaurants', 'hotels', 'transport', 'essentials', 'routes'];
    layerNames.forEach(name => {
      if (layersRef.current[name]) layersRef.current[name].clearLayers();
    });

    // Hotels
    tripPlan.suggestedHotels.forEach(hotel => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="bg-blue-600 p-2 rounded-xl text-white shadow-xl border-2 border-white transform transition hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/></svg></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([hotel.coords.lat, hotel.coords.lng], { icon })
        .bindPopup(`<div class="font-black text-slate-900">${hotel.name}</div><div class="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">${hotel.category} Stay</div>`)
        .addTo(layersRef.current.hotels);
    });

    // Itinerary
    tripPlan.itinerary.forEach((day, dIdx) => {
      const color = DAY_COLORS[dIdx % DAY_COLORS.length];
      const routePoints: [number, number][] = [];
      const isActiveDay = selectedDay === 'All' || selectedDay === day.day;

      day.locations.forEach(loc => {
        routePoints.push([loc.coords.lat, loc.coords.lng]);
        
        if (isActiveDay) {
          const icon = L.divIcon({
            className: '',
            html: `<div style="background-color: ${color}" class="p-2 rounded-full text-white shadow-lg border-2 border-white transform transition hover:scale-125"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
          });
          L.marker([loc.coords.lat, loc.coords.lng], { icon })
            .bindPopup(`<div class="font-black">${loc.placeName}</div><div class="text-[10px] uppercase font-bold text-slate-400">${loc.activity}</div>`)
            .addTo(layersRef.current.pois);
        }
      });

      if (routePoints.length > 1 && isActiveDay) {
        L.polyline(routePoints, {
          color: color,
          weight: 4,
          opacity: 0.6,
          dashArray: '8, 8'
        }).addTo(layersRef.current.routes);
      }

      day.suggestedRestaurants.forEach(rest => {
        if (isActiveDay) {
          const icon = L.divIcon({
            className: '',
            html: `<div class="bg-orange-500 p-1.5 rounded-lg text-white shadow-md border-2 border-white transform hover:scale-110 transition"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          });
          L.marker([rest.coords.lat, rest.coords.lng], { icon })
            .bindPopup(`<div class="font-black">${rest.name}</div><div class="text-[10px] uppercase font-bold text-orange-600">${rest.cuisine}</div>`)
            .addTo(layersRef.current.restaurants);
        }
      });
    });

    // Essentials
    const center = tripPlan.cityCoords;
    const essentials: Essential[] = [
      { type: 'Police', name: `${tripPlan.city} Police HQ`, status: '24/7', coords: { lat: center.lat + 0.006, lng: center.lng + 0.003 } },
      { type: 'Hospital', name: 'Emergency Care Center', status: '24/7', coords: { lat: center.lat - 0.004, lng: center.lng - 0.005 } },
    ];
    essentials.forEach(e => {
      const isVisible = (e.type === 'Police' && showLayers.police) || (e.type === 'Hospital' && showLayers.hospitals);
      if (isVisible) {
        const icon = L.divIcon({
          className: '',
          html: `<div class="${e.type === 'Police' ? 'bg-indigo-900' : 'bg-rose-600'} p-2 rounded-xl text-white shadow-lg border-2 border-white"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${e.type === 'Police' ? '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>' : '<path d="M19 14c1.66 0 3-1.34 3-3s-1.34-3-3-3H5c-1.66 0-3 1.34-3 3s1.34 3 3 3h14Z"/><path d="M12 11V7"/><path d="M12 17v-4"/>'}</svg></div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        });
        L.marker([e.coords.lat, e.coords.lng], { icon })
          .bindPopup(`<div class="font-black text-slate-900">${e.name}</div>`)
          .addTo(layersRef.current.essentials);
      }
    });

  }, [tripPlan, selectedDay, showLayers.police, showLayers.hospitals]);

  // 4. Friends Tracking
  useEffect(() => {
    if (!leafletMap.current || !layersRef.current.friends) return;
    layersRef.current.friends.clearLayers();
    if (!showLayers.friends) return;

    friends.forEach(f => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="w-9 h-9 rounded-full border-2 border-white shadow-2xl flex items-center justify-center text-[10px] font-black text-white ${f.status === 'Safe' ? 'bg-indigo-600' : 'bg-rose-500 animate-pulse'}">
                ${f.name[0]}
                <div class="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });
      L.marker([f.coords.lat, f.coords.lng], { icon })
        .bindPopup(`<div class="font-black">${f.name}</div><div class="text-[10px] uppercase font-black text-slate-400">${f.status}</div>`)
        .addTo(layersRef.current.friends);
    });
  }, [friends, showLayers.friends]);

  // 5. Movement Simulation
  useEffect(() => {
    if (isActive && progress < 100) {
      timerRef.current = setInterval(() => setProgress(p => Math.min(p + 0.2, 100)), 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive, progress]);

  // 6. User Marker Update
  useEffect(() => {
    if (!leafletMap.current || !tripPlan) return;
    const currentDay = selectedDay === 'All' ? 1 : selectedDay;
    const dayPlan = tripPlan.itinerary.find(d => d.day === currentDay);
    if (!dayPlan || dayPlan.locations.length < 2) return;

    const points = dayPlan.locations.map(l => l.coords);
    const totalSegments = points.length - 1;
    const scaledProgress = (progress / 100) * totalSegments;
    const index = Math.min(Math.floor(scaledProgress), totalSegments - 1);
    const subProgress = scaledProgress % 1;

    const start = points[index];
    const end = points[index + 1];
    const lat = start.lat + (end.lat - start.lat) * subProgress;
    const lng = start.lng + (end.lng - start.lng) * subProgress;

    if (!userMarkerRef.current) {
      const icon = L.divIcon({
        className: '',
        html: `<div class="relative w-12 h-12 flex items-center justify-center">
                <div class="pulse-ring"></div>
                <div class="bg-slate-900 p-2.5 rounded-full border-2 border-white shadow-2xl relative z-10 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
              </div>`,
        iconSize: [48, 48],
        iconAnchor: [24, 24],
      });
      userMarkerRef.current = L.marker([lat, lng], { icon, zIndexOffset: 1000 }).addTo(leafletMap.current);
    } else {
      userMarkerRef.current.setLatLng([lat, lng]);
    }

    if (isActive && Math.floor(progress) % 10 === 0) {
      leafletMap.current.panTo([lat, lng], { animate: true });
    }
  }, [progress, tripPlan, selectedDay, isActive]);

  const toggleLayer = (key: keyof typeof showLayers) => {
    setShowLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const currentCrowd = useMemo(() => {
    if (!tripPlan) return 'Low';
    if (selectedDay === 'All') return tripPlan.itinerary[0].crowdStatus;
    return tripPlan.itinerary.find(d => d.day === selectedDay)?.crowdStatus || 'Low';
  }, [selectedDay, tripPlan]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Controls Bar */}
      <div className={`${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border p-5 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl`}>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-pulse border border-orange-200">
            <AlertTriangle className="w-3.5 h-3.5" /> Safety Corridor Active
          </div>
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button onClick={() => setTheme('light')} className={`p-2.5 rounded-xl transition-all ${theme === 'light' ? 'bg-white text-orange-500 shadow-lg' : 'text-slate-400'}`} title="Light Mode"><Sun className="w-5 h-5" /></button>
            <button onClick={() => setTheme('dark')} className={`p-2.5 rounded-xl transition-all ${theme === 'dark' ? 'bg-slate-800 text-blue-400 shadow-lg' : 'text-slate-400'}`} title="Dark Mode"><Moon className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-[1.5rem] border border-slate-200">
           <button onClick={() => setSelectedDay('All')} className={`px-6 py-2.5 rounded-2xl text-[11px] font-black transition-all ${selectedDay === 'All' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Overview</button>
           {tripPlan?.itinerary.map(d => (
             <button key={d.day} onClick={() => setSelectedDay(d.day)} className={`px-6 py-2.5 rounded-2xl text-[11px] font-black transition-all ${selectedDay === d.day ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Day {d.day}</button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className={`relative rounded-[3rem] border-8 ${theme === 'dark' ? 'border-slate-900' : 'border-white'} aspect-[16/9] md:aspect-[16/8] overflow-hidden shadow-2xl`}>
            <div ref={mapRef} className={`absolute inset-0 w-full h-full ${theme === 'dark' ? 'dark-map' : ''}`} />

            <div className="absolute top-8 left-8 z-[1000] bg-white/95 backdrop-blur-xl px-5 py-3 rounded-3xl shadow-2xl border border-white flex items-center gap-4">
              <div className="bg-orange-500 p-3 rounded-2xl text-white shadow-lg"><MapIcon className="w-5 h-5" /></div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-1">Live Tracking</p>
                <p className="text-base font-black text-slate-900 tracking-tight">{tripPlan?.city || 'India'}</p>
              </div>
            </div>

            <div className="absolute top-8 right-8 z-[1000] flex flex-col gap-3">
               <button onClick={() => leafletMap.current?.zoomIn()} className="bg-white/95 backdrop-blur-xl p-3.5 rounded-2xl shadow-xl hover:bg-white text-slate-700 border border-white transition"><Target className="w-5 h-5" /></button>
            </div>

            <div className="absolute bottom-8 left-8 right-8 z-[1000] flex justify-between items-end gap-6 pointer-events-none">
              <div className="hidden md:flex bg-slate-900/90 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 text-white gap-8 pointer-events-auto shadow-2xl">
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div> POI</div>
                  <div className="flex items-center gap-2 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div> Food</div>
                  <div className="flex items-center gap-2 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div> Help</div>
                </div>
              </div>

              <div className="flex-1 max-w-sm pointer-events-auto">
                 <div className="bg-white p-3 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-slate-100">
                    <button 
                      onClick={() => { if(progress >= 100) setProgress(0); setIsActive(!isActive); }}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-lg ${isActive ? 'bg-rose-100 text-rose-600' : 'bg-blue-600 text-white'}`}
                    >
                      {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                    </button>
                    <div className="flex-1 pr-4">
                       <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-2">Sim Progress</p>
                       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-5 rounded-[2rem] border flex items-center gap-4 ${currentCrowd === 'High' ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
              <div className={`p-3 rounded-2xl ${currentCrowd === 'High' ? 'bg-rose-600' : 'bg-emerald-600'} text-white`}><Shield className="w-5 h-5" /></div>
              <div className="text-left">
                <p className="text-[9px] font-black uppercase leading-none opacity-50 mb-1">Safety</p>
                <p className="text-sm font-black text-slate-800">{currentCrowd}</p>
              </div>
            </div>
            <button onClick={() => toggleLayer('transport')} className={`p-5 rounded-[2rem] border transition-all flex items-center gap-4 ${showLayers.transport ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-100'}`}>
              <div className={`p-3 rounded-2xl ${showLayers.transport ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-400'}`}><Car className="w-5 h-5" /></div>
              <div className="text-left">
                <p className="text-[9px] font-black uppercase text-slate-400 leading-none mb-1">Taxi</p>
                <p className="text-sm font-black text-slate-800">Cabs</p>
              </div>
            </button>
            <button onClick={() => toggleLayer('friends')} className={`p-5 rounded-[2rem] border transition-all flex items-center gap-4 ${showLayers.friends ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-100'}`}>
              <div className={`p-3 rounded-2xl ${showLayers.friends ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}><User className="w-5 h-5" /></div>
              <div className="text-left">
                <p className="text-[9px] font-black uppercase text-slate-400 leading-none mb-1">Social</p>
                <p className="text-sm font-black text-slate-800">Friends</p>
              </div>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-6">
            <h3 className="font-black text-slate-900 text-lg flex items-center gap-2"><Target className="w-6 h-6 text-blue-600" /> Radar Info</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Map Status</p>
                <p className="text-sm font-black text-slate-800">Live Tiles Synchronized</p>
              </div>
              <div className="p-4 bg-slate-900 rounded-2xl text-white">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-2">AI Insights</p>
                <p className="text-xs font-bold leading-relaxed">Safety corridor path optimized for current weather and light conditions.</p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-2xl">
            <h4 className="text-xl font-black mb-2 flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-blue-400" /> SOS Hub</h4>
            <p className="text-indigo-200 text-sm leading-relaxed mb-6">Immediate authorities connection enabled for {tripPlan?.city || 'Local Area'}.</p>
            <button className="w-full bg-white text-indigo-900 py-4 rounded-2xl font-black text-xs hover:bg-indigo-50 transition">TEST SYSTEM</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
