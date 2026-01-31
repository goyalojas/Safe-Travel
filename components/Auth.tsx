
import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import { User as UserType } from '../types';

interface Props {
  onLogin: (user: UserType) => void;
}

const Auth: React.FC<Props> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: 'traveler@safetravel.gov.in',
    password: 'password123'
  });

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2) || 'TR';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Determine the name to use
    const finalName = isLogin ? (formData.email === 'traveler@safetravel.gov.in' ? 'Arjun Sharma' : formData.email.split('@')[0]) : formData.name;
    
    // Simulate secure auth logic
    onLogin({
      name: finalName || 'Guest User',
      email: formData.email,
      isVerified: true,
      avatar: getInitials(finalName || 'Guest User')
    });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4 md:p-8">
      <div className="w-full max-w-5xl h-[600px] bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white">
        
        {/* Branding Side */}
        <div className="hidden md:flex md:w-1/2 bg-slate-900 p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="font-black text-2xl text-white leading-none tracking-tight">SAFE-TRAVEL</h1>
              <p className="text-[10px] font-black text-orange-500 tracking-[0.2em] mt-1 uppercase">National Platform</p>
            </div>
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-black text-white leading-tight">Your Digital Safety Companion Across India.</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <p>AI-Optimized Secure Routes</p>
              </div>
              <div className="flex items-center gap-4 text-slate-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <p>Real-time Authority Integration</p>
              </div>
              <div className="flex items-center gap-4 text-slate-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <p>SOS Emergency Gateway</p>
              </div>
            </div>
          </div>

          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            Version 1.0.4 • Secure Professional Edition
          </p>
        </div>

        {/* Form Side */}
        <div className="flex-1 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h3 className="text-3xl font-black text-slate-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Get Started'}
            </h3>
            <p className="text-slate-500 font-medium">
              {isLogin ? 'Sign in to access your secure trip dashboard.' : 'Join the mission for safer tourism in India.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="relative animate-in slide-in-from-top-2 duration-300">
                <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700 transition-all" 
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700 transition-all" 
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="password" 
                placeholder="Password"
                required
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-700 transition-all" 
              />
            </div>

            <button type="submit" className="w-full bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-xl">
              {isLogin ? 'Secure Sign In' : 'Create Secure Account'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-slate-100"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">or continue with</span>
            <div className="h-[1px] flex-1 bg-slate-100"></div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors font-bold text-sm">
              <Chrome className="w-4 h-4 text-orange-500" /> Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors font-bold text-sm">
              <Github className="w-4 h-4" /> Github
            </button>
          </div>

          <p className="mt-10 text-center text-sm font-bold text-slate-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-orange-600 hover:underline underline-offset-4 font-black"
            >
              {isLogin ? 'Sign up here' : 'Sign in here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
