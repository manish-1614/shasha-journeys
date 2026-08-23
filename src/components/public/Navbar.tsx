'use client';

import Link from 'next/link';
import { Compass, Users, PhoneCall } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#FBF8F3]/90 backdrop-blur-md border-b border-[#2A2118]/10 px-6 py-4 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-wide text-[#2A2118] group-hover:text-[#B45309] transition-colors">
              ShaSha Journeys
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-[#B45309] font-mono font-medium">
              Himalayan Private Circuits
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#57493B]">
          <Link href="/journeys" className="hover:text-[#B45309] transition-colors">
            Circuits & Routes
          </Link>
          <Link href="/pricing" className="hover:text-[#B45309] transition-colors">
            How Pricing Works
          </Link>
          <Link href="/about" className="hover:text-[#B45309] transition-colors">
            Our Philosophy
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#1F5C4B] bg-[#1F5C4B]/10 px-3 py-1.5 rounded-full border border-[#1F5C4B]/20 font-medium">
            <Users className="w-3.5 h-3.5 text-[#1F5C4B]" />
            <span>4–8 Pax Groups Only</span>
          </div>
          
          <Link
            href="/enquire"
            className="flex items-center gap-2 bg-[#B45309] hover:bg-[#92400E] text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-md hover-lift transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Plan Group Journey</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
