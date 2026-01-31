
import React, { useState } from 'react';
import { AlertCircle, ShieldAlert, MapPin, Phone, Users, CheckCircle, BellRing, Info } from 'lucide-react';

const SOSCenter: React.FC = () => {
  const [activeAlert, setActiveAlert] = useState<'sos' | 'lost' | null>(null);
  const [step, setStep] = useState(1);

  const triggerSOS = () => {
    setActiveAlert('sos');
    setStep(1);
    // Sequence logic remains for UX flow
    setTimeout(() => setStep(2), 1500);
    setTimeout(() => setStep(3), 3500);
  };

  const triggerLost = () => {
    setActiveAlert('lost');
    setStep(1);
    setTimeout(() => setStep(2), 2000);
  };

  const clearAlert = () => {
    setActiveAlert(null);
    setStep(1);
  };

  if (activeAlert) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
        <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
          <div className={`${activeAlert === 'sos' ? 'bg-red-600' : 'bg-orange-500'} p-8 text-white text-center`}>
            {activeAlert === 'sos' ? (
              <ShieldAlert className="w-20 h-20 mx-auto mb-4 animate-pulse" />
            ) : (
              <AlertCircle className="w-20 h-20 mx-auto mb-4 animate-pulse" />
            )}
            <h2 className="text-3xl font-black mb-1 uppercase tracking-tighter">
              {activeAlert === 'sos' ? 'Emergency Dispatch' : 'Assistance Requested'}
            </h2>
            <p className="opacity-90 font-medium">Safe-Travel India Secure Gateway</p>
          </div>

          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div className={`flex gap-4 items-center ${step >= 1 ? 'text-slate-800' : 'text-slate-300'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 1 ? 'border-green-500 bg-green-50 text-green-600' : 'border-slate-200'}`}>
                  {step > 1 ? <CheckCircle className="w-5 h-5" /> : '1'}
                </div>
                <div>
                  <p className="font-bold leading-tight">Location Verified</p>
                  <p className="text-xs text-slate-500">26.9124° N, 75.7873° E</p>
                </div>
              </div>

              <div className={`flex gap-4 items-center ${step >= 2 ? 'text-slate-800' : 'text-slate-300'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 2 ? 'border-green-500 bg-green-50 text-green-600' : 'border-slate-200'}`}>
                  {step > 2 ? <CheckCircle className="w-5 h-5" /> : '2'}
                </div>
                <div>
                  <p className="font-bold leading-tight">Authorities Dispatched</p>
                  <p className="text-xs text-slate-500">Regional Response Unit Acknowledged</p>
                </div>
              </div>

              <div className={`flex gap-4 items-center ${step >= 3 ? 'text-slate-800' : 'text-slate-300'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 3 ? 'border-green-500 bg-green-50 text-green-600' : 'border-slate-200'}`}>
                  3
                </div>
                <div>
                  <p className="font-bold leading-tight">Nearby Safety Partners</p>
                  <p className="text-xs text-slate-500">Verified personnel within 200m notified</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Open Direct Comms
              </button>
              <button 
                onClick={clearAlert}
                className="w-full text-slate-500 font-bold py-2 hover:text-slate-800 transition-colors"
              >
                Resolve Alert / I am Safe
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">NATIONAL EMERGENCY GATEWAY</h2>
        <p className="text-slate-500">Secure connection to local authorities and verified emergency response teams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SOS Button */}
        <button 
          onClick={triggerSOS}
          className="group relative bg-white p-8 rounded-3xl border-2 border-slate-100 shadow-sm hover:border-red-500 hover:shadow-xl hover:shadow-red-500/10 transition-all text-center space-y-4"
        >
          <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors">
            <ShieldAlert className="w-12 h-12 text-red-600 group-hover:text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900">SOS</h3>
            <p className="text-sm text-slate-500">Emergency Police & Medical Link</p>
          </div>
          <div className="absolute top-4 right-4 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">READY</div>
        </button>

        {/* Lost Button */}
        <button 
          onClick={triggerLost}
          className="group relative bg-white p-8 rounded-3xl border-2 border-slate-100 shadow-sm hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/10 transition-all text-center space-y-4"
        >
          <div className="mx-auto w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors">
            <MapPin className="w-12 h-12 text-orange-600 group-hover:text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900">NAVIGATION ASSIST</h3>
            <p className="text-sm text-slate-500">Guided help to nearest safety station</p>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 space-y-3">
          <div className="flex items-center gap-2 text-blue-800 font-bold">
            <Users className="w-5 h-5" /> Family Network
          </div>
          <p className="text-sm text-blue-700">Tracking active for <span className="font-bold">3 Members</span>. All within established safe radius.</p>
          <button className="text-xs font-bold text-blue-600 underline">Manage Network</button>
        </div>

        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 space-y-3">
          <div className="flex items-center gap-2 text-indigo-800 font-bold">
            <BellRing className="w-5 h-5" /> Automatic Verification
          </div>
          <p className="text-sm text-indigo-700">Scheduled checks active. System will alert contacts if verification fails.</p>
          <button className="text-xs font-bold text-indigo-600 underline">Configure Protocol</button>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <ShieldAlert className="w-32 h-32" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center">
          <div className="bg-slate-800 p-4 rounded-2xl">
            <Info className="w-10 h-10 text-blue-400" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-xl font-bold mb-2">Integrated Authority Operations</h4>
            <p className="text-slate-400 text-sm">Real-time telemetry and incident management system for central and local law enforcement units.</p>
          </div>
          <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap">Operational Status</button>
        </div>
      </div>
    </div>
  );
};

export default SOSCenter;
