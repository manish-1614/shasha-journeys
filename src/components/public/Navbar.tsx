'use client';

import Link from 'next/link';
import { Compass, Users, PhoneCall } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-amber-500/20 px-6 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 text-amber-100" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-wide text-amber-100 group-hover:text-amber-400 transition-colors">
              ShaSha Journeys
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-amber-400/80 font-mono">
              Himalayan Private Circuits
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-amber-100/80">
          <Link href="/journeys" className="hover:text-amber-400 transition-colors">
            Circuits & Routes
          </Link>
          <Link href="/pricing" className="hover:text-amber-400 transition-colors">
            How Pricing Works
          </Link>
          <Link href="/about" className="hover:text-amber-400 transition-colors">
            Our Philosophy
          </Link>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-amber-300/80 bg-amber-950/40 px-3 py-1.5 rounded-full border border-amber-500/20">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>4–8 Pax Groups Only</span>
          </div>
          
          <Link
            href="/enquire"
            className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg hover-lift transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Plan Group Journey</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
