import Link from 'next/link';
import { publicRepo } from '@/lib/db/publicRepo';
import { MapPin, Calendar, Compass, ArrowRight } from 'lucide-react';

export const revalidate = 86400; // 24 hours ISR

interface PageProps {
  searchParams: Promise<{ vertical?: string; difficulty?: string }>;
}

export default async function JourneysIndexPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const allPackages = await publicRepo.listPackages();

  const filteredPackages = allPackages.filter((pkg) => {
    if (params.vertical) {
      const v = params.vertical.toLowerCase();
      if (v === 'ladakh' && !pkg.vertical.toLowerCase().includes('ladakh')) return false;
      if (v === 'kumaon' && !pkg.vertical.toLowerCase().includes('kumaon')) return false;
    }
    if (params.difficulty && pkg.difficulty !== params.difficulty) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/20 text-amber-300 text-xs font-mono">
          <Compass className="w-3.5 h-3.5 text-orange-400" />
          <span>ShaSha Private Catalogue</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-100">
          Private Himalayan Circuits
        </h1>
        <p className="text-sm text-amber-100/70 leading-relaxed font-sans">
          Offbeat itineraries designed for pre-formed groups of 4 to 8 travellers. Dedicated vehicles, homestay-first stays, and unhurried mountain pace.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 py-4 border-y border-amber-500/10 text-xs font-mono">
        <span className="text-amber-400/70 mr-2">Vertical:</span>
        <Link
          href="/journeys"
          className={`px-4 py-2 rounded-lg border transition-colors ${
            !params.vertical
              ? 'bg-orange-600 border-orange-500 text-white font-bold'
              : 'glass-panel border-amber-500/20 text-amber-200 hover:bg-slate-900'
          }`}
        >
          All Verticals
        </Link>
        <Link
          href="/journeys?vertical=ladakh"
          className={`px-4 py-2 rounded-lg border transition-colors ${
            params.vertical === 'ladakh'
              ? 'bg-orange-600 border-orange-500 text-white font-bold'
              : 'glass-panel border-amber-500/20 text-amber-200 hover:bg-slate-900'
          }`}
        >
          Ladakh & Zanskar
        </Link>
        <Link
          href="/journeys?vertical=kumaon"
          className={`px-4 py-2 rounded-lg border transition-colors ${
            params.vertical === 'kumaon'
              ? 'bg-orange-600 border-orange-500 text-white font-bold'
              : 'glass-panel border-amber-500/20 text-amber-200 hover:bg-slate-900'
          }`}
        >
          Kumaon–Garhwal
        </Link>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPackages.map((pkg) => (
          <div
            key={pkg.id}
            className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover-lift border border-amber-500/15 space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded border border-amber-500/20">
                  {pkg.vertical}
                </span>
                <span className={`text-[11px] px-2.5 py-1 rounded font-mono uppercase font-semibold badge-${pkg.difficulty}`}>
                  {pkg.difficulty}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-amber-100">{pkg.name}</h2>

              <p className="text-xs text-amber-100/70 leading-relaxed line-clamp-3">
                {pkg.summary}
              </p>

              <div className="space-y-2 pt-2 border-t border-amber-500/10 text-xs font-mono text-amber-200/70">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-orange-400" />
                  <span>Route: {pkg.baseCity} → {pkg.endCity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Operating Months: {pkg.operatingMonths}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-amber-500/10 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-mono uppercase text-amber-400/80">From (per person)</span>
                <span className="text-xl font-bold font-mono text-amber-100">
                  ₹{pkg.displayPriceFrom.toLocaleString('en-IN')}
                </span>
              </div>

              <Link
                href={`/journeys/${pkg.slug}`}
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow transition-all"
              >
                <span>Details & Itinerary</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
