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
      <div className="glass-panel p-10 rounded-3xl max-w-md w-full space-y-8 border border-amber-500/20 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center mx-auto text-white shadow-lg">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-amber-100">Operator Sign In</h1>
          <p className="text-xs text-amber-200/60 font-mono">ShaSha Journeys Internal Console</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-mono text-amber-200">Operator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="abhishek@shashajourneys.com"
              required
              className="w-full bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-amber-200">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg hover-lift transition-all flex items-center justify-center gap-2 pt-3"
          >
            <LogIn className="w-4 h-4" />
            <span>Authenticate Operator Session</span>
          </button>
        </form>
      </div>
    </div>
  );
}
