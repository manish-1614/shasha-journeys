'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MOCK_PUBLIC_PACKAGES, PublicPackage } from '@/lib/db/publicRepo';
import { MapPin, Calendar, Compass, ArrowRight } from 'lucide-react';

export default function JourneysIndexPage() {
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'banjar' | 'spiti' | 'ladakh' | 'kumaon'>('all');

  const publishedPackages = MOCK_PUBLIC_PACKAGES.filter((p) => p.status === 'published');
  const upcomingPackages = MOCK_PUBLIC_PACKAGES.filter((p) => p.status === 'upcoming');

  const filterFn = (pkg: PublicPackage) => {
    if (verticalFilter === 'banjar' && !pkg.vertical.toLowerCase().includes('banjar')) return false;
    if (verticalFilter === 'spiti' && !pkg.vertical.toLowerCase().includes('spiti')) return false;
    if (verticalFilter === 'ladakh' && !pkg.vertical.toLowerCase().includes('ladakh')) return false;
    if (verticalFilter === 'kumaon' && !pkg.vertical.toLowerCase().includes('kumaon')) return false;
    return true;
  };

  const filteredActive = publishedPackages.filter(filterFn);
  const filteredUpcoming = upcomingPackages.filter(filterFn);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1F5C4B]/10 border border-[#1F5C4B]/20 text-[#1F5C4B] text-xs font-mono font-medium">
          <Compass className="w-3.5 h-3.5 text-[#1F5C4B]" />
          <span>ShaSha Private Catalogue</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2A2118]">
          Himalayan Private Circuits
        </h1>
        <p className="text-sm text-[#57493B] leading-relaxed font-sans">
          Offbeat itineraries designed for pre-formed groups of 4 to 8 travellers. Dedicated vehicles, homestay-first stays, and unhurried mountain pace.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 py-4 border-y border-[#2A2118]/10 text-xs font-mono">
        <span className="text-[#57493B] font-medium mr-2">Region Filter:</span>
        <button
          type="button"
          onClick={() => setVerticalFilter('all')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            verticalFilter === 'all'
              ? 'bg-[#B45309] border-[#B45309] text-white font-bold'
              : 'bg-white/80 border-[#2A2118]/15 text-[#57493B] hover:bg-[#F4EFEA]'
          }`}
        >
          All Regions
        </button>
        <button
          type="button"
          onClick={() => setVerticalFilter('banjar')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            verticalFilter === 'banjar'
              ? 'bg-[#B45309] border-[#B45309] text-white font-bold'
              : 'bg-white/80 border-[#2A2118]/15 text-[#57493B] hover:bg-[#F4EFEA]'
          }`}
        >
          Banjar Valley
        </button>
        <button
          type="button"
          onClick={() => setVerticalFilter('spiti')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            verticalFilter === 'spiti'
              ? 'bg-[#B45309] border-[#B45309] text-white font-bold'
              : 'bg-white/80 border-[#2A2118]/15 text-[#57493B] hover:bg-[#F4EFEA]'
          }`}
        >
          Spiti Valley
        </button>
        <button
          type="button"
          onClick={() => setVerticalFilter('ladakh')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            verticalFilter === 'ladakh'
              ? 'bg-[#B45309] border-[#B45309] text-white font-bold'
              : 'bg-white/80 border-[#2A2118]/15 text-[#57493B] hover:bg-[#F4EFEA]'
          }`}
        >
          Ladakh & Zanskar
        </button>
        <button
          type="button"
          onClick={() => setVerticalFilter('kumaon')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            verticalFilter === 'kumaon'
              ? 'bg-[#B45309] border-[#B45309] text-white font-bold'
              : 'bg-white/80 border-[#2A2118]/15 text-[#57493B] hover:bg-[#F4EFEA]'
          }`}
        >
          Kumaon–Garhwal
        </button>
      </div>

      {/* SECTION 1: ACTIVE BOOKABLE CIRCUITS */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#2A2118]/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#2A2118]">Active Bookable Departures</h2>
            <p className="text-xs font-mono text-[#B45309] font-medium">Ready for immediate private group booking</p>
          </div>
          <span className="text-xs font-mono bg-[#B45309]/10 text-[#B45309] px-3 py-1 rounded-full border border-[#B45309]/20 font-bold">
            {filteredActive.length} Active
          </span>
        </div>

        {filteredActive.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredActive.map((pkg) => (
              <div
                key={pkg.id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover-lift border border-[#B45309]/30 bg-white space-y-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#B45309] bg-[#B45309]/10 px-2.5 py-1 rounded border border-[#B45309]/20 font-medium">
                      {pkg.vertical}
                    </span>
                    <span className={`text-[11px] px-2.5 py-1 rounded font-mono uppercase font-semibold badge-${pkg.difficulty}`}>
                      {pkg.difficulty}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#2A2118]">{pkg.name}</h3>

                  <p className="text-xs text-[#57493B] leading-relaxed line-clamp-3">
                    {pkg.summary}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-[#2A2118]/10 text-xs font-mono text-[#57493B]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
                      <span>Route: {pkg.baseCity} → {pkg.endCity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#1F5C4B]" />
                      <span>Operating Months: {pkg.operatingMonths}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2A2118]/10 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-[#57493B]">From (per person)</span>
                    <span className="text-xl font-bold font-mono text-[#2A2118]">
                      ₹{pkg.displayPriceFrom.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <Link
                    href={`/journeys/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-sm transition-all"
                  >
                    <span>Book Circuit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs font-mono text-[#57493B]">No active departures found for this region filter.</p>
        )}
      </div>

      {/* SECTION 2: UPCOMING CIRCUITS (TARGET SEASON 2027) */}
      <div className="space-y-6 pt-8 border-t border-[#2A2118]/10">
        <div className="flex items-center justify-between border-b border-[#2A2118]/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#2A2118]">Upcoming Himalayan Circuits</h2>
            <p className="text-xs font-mono text-[#1F5C4B] font-medium">Target Season 2027 · Recce & partner driver onboardings in progress</p>
          </div>
          <span className="text-xs font-mono bg-[#1F5C4B]/10 text-[#1F5C4B] px-3 py-1 rounded-full border border-[#1F5C4B]/20 font-bold">
            {filteredUpcoming.length} Upcoming
          </span>
        </div>

        {filteredUpcoming.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredUpcoming.map((pkg) => (
              <div
                key={pkg.id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover-lift border border-[#2A2118]/10 bg-white/70 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#1F5C4B] bg-[#1F5C4B]/10 px-2 py-0.5 rounded font-bold">
                      {pkg.vertical}
                    </span>
                    <span className="text-[10px] font-mono text-[#B45309] bg-[#B45309]/10 px-2 py-0.5 rounded font-semibold">
                      Upcoming 2027
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#2A2118]">{pkg.name}</h3>

                  <p className="text-xs text-[#57493B] leading-relaxed line-clamp-3">
                    {pkg.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2A2118]/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#57493B]">{pkg.days}D / {pkg.nights}N</span>

                  <Link
                    href={`/journeys/${pkg.slug}`}
                    className="inline-flex items-center gap-1 text-[#B45309] font-bold hover:underline"
                  >
                    <span>Preview Route</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs font-mono text-[#57493B]">No upcoming circuits found for this region filter.</p>
        )}
      </div>
    </div>
  );
}
