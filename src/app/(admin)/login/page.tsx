'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Compass, LogIn } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    // Simulate Supabase Operator Login
    router.push('/admin');
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="glass-panel p-10 rounded-3xl max-w-md w-full space-y-8 border border-[#2A2118]/10 shadow-xl bg-white/90">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#B45309] flex items-center justify-center mx-auto text-white shadow-md">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#2A2118]">Operator Sign In</h1>
          <p className="text-xs text-[#57493B] font-mono font-medium">ShaSha Journeys Internal Console</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-mono text-[#2A2118] font-semibold">Operator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="abhishek@shashajourneys.com"
              required
              className="w-full bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309] font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-[#2A2118] font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309] font-mono"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-xs py-3.5 rounded-xl shadow-md hover-lift transition-all flex items-center justify-center gap-2 pt-3"
          >
            <LogIn className="w-4 h-4" />
            <span>Authenticate Operator Session</span>
          </button>
        </form>
      </div>
    </div>
  );
}
