import Link from 'next/link';
import { publicRepo } from '@/lib/db/publicRepo';
import { Mountain, Users, ShieldCheck, ArrowRight, Compass, MapPin, CheckCircle2, Car, Sparkles } from 'lucide-react';

export const revalidate = 86400; // 24 hours ISR

export default async function HomePage() {
  const publishedPackages = await publicRepo.listPackages();
  const clusters = await publicRepo.getClusters();

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-amber-500/10">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d35422_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs font-mono">
            <Compass className="w-4 h-4 text-orange-500" />
            <span>Target Season 2027 · Private Small Group Himalayan Expeditions</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-amber-50 leading-[1.1]">
            Come Where The <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-amber-500">
              Convoys Don’t Go
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-amber-100/70 leading-relaxed font-sans">
            ShaSha Journeys crafts boutique, custom Himalayan departures across Banjar Valley, Spiti Valley, Ladakh & Zanskar, and Kumaon–Garhwal. Sold exclusively to pre-formed private groups of 2 to 8 travellers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/journeys"
              className="w-full sm:w-auto bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium text-base px-8 py-4 rounded-xl shadow-xl hover-lift transition-all flex items-center justify-center gap-3"
            >
              <span>Explore All 13 Circuits</span>
              <ArrowRight className="w-5 h-5 text-amber-200" />
            </Link>

            <Link
              href="/pricing"
              className="w-full sm:w-auto glass-panel hover:bg-slate-900 text-amber-200 font-medium text-base px-8 py-4 rounded-xl transition-all border border-amber-500/20 flex items-center justify-center gap-2"
            >
              <span>2–8 Pax Group Pricing</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Regional Clusters Selector Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-orange-400 font-mono">Four Himalayan Regions</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100">Explore By Cluster</h2>
          <p className="text-sm text-amber-200/60 font-mono">From home-turf Banjar Valley to high-altitude border passes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clusters.map((cluster) => (
            <div
              key={cluster.id}
              className={`glass-panel p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-4 hover-lift ${
                cluster.tag === 'Launch First'
                  ? 'border-orange-500/50 bg-gradient-to-b from-orange-950/30 to-slate-950'
                  : 'border-amber-500/20 bg-slate-900/60'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">{cluster.baseCity} Base</span>
                  {cluster.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-600 text-white flex items-center gap-1 shadow">
                      <Sparkles className="w-3 h-3" />
                      {cluster.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-amber-100">{cluster.name}</h3>
                <p className="text-xs text-amber-100/70 leading-relaxed">{cluster.description}</p>
              </div>

              <div className="pt-2 border-t border-amber-500/10">
                <Link
                  href={`/journeys?cluster=${cluster.id}`}
                  className="text-xs font-mono text-amber-300 hover:text-white flex items-center gap-1.5 font-bold group"
                >
                  <span>Explore Region</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-orange-400" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Differentiation Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-serif text-3xl font-bold text-amber-100">Why ShaSha Journeys Is Built Differently</h2>
          <p className="text-sm text-amber-200/60 font-mono">No fixed departures · No seat inventory · No crowded mini-buses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl space-y-4 hover-lift">
            <div className="w-12 h-12 rounded-xl bg-orange-950/60 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-amber-100">2–8 Pax Private Groups</h3>
            <p className="text-sm text-amber-100/70 leading-relaxed">
              We never mix strangers. Every journey is booked for your intact private party of 2 to 8 travellers, giving you complete autonomy over daily schedule and photo stops.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl space-y-4 hover-lift">
            <div className="w-12 h-12 rounded-xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-amber-100">Sedan & SUV Tiering</h3>
            <p className="text-sm text-amber-100/70 leading-relaxed">
              Groups of 2–3 travel in comfortable Sedans (Banjar & Spiti). Groups of 4–6 travel in single 4x4 SUVs. Groups of 7–8 travel in 2 vehicles for trail safety.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl space-y-4 hover-lift">
            <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-amber-100">Homestay-First Economics</h3>
            <p className="text-sm text-amber-100/70 leading-relaxed">
              From our owned ShaSha Jibhi Homestay to high-altitude family stays in Photoksar, Lingshed, and Darma, your journey directly sustains local mountain households.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Published Circuits */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-orange-400 font-mono">Curated Routes</span>
            <h2 className="font-serif text-3xl font-bold text-amber-100 mt-1">Featured Private Journeys</h2>
          </div>
          <Link
            href="/journeys"
            className="text-sm font-medium text-amber-400 hover:text-amber-300 flex items-center gap-1.5 group"
          >
            <span>View All Circuits</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedPackages.slice(0, 3).map((pkg) => (
            <div key={pkg.id} className="glass-panel rounded-2xl overflow-hidden hover-lift flex flex-col justify-between p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400/90 bg-amber-950/60 px-2.5 py-1 rounded-md border border-amber-500/20">
                    {pkg.vertical}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-md font-mono uppercase font-semibold badge-${pkg.difficulty}`}>
                    {pkg.difficulty}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-amber-50 group-hover:text-amber-300 transition-colors">
                  {pkg.name}
                </h3>

                <p className="text-xs text-amber-100/70 leading-relaxed line-clamp-3">
                  {pkg.summary}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-amber-200/60 pt-2 border-t border-amber-500/10">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    {pkg.baseCity} → {pkg.endCity}
                  </span>
                  <span>·</span>
                  <span>{pkg.days}D / {pkg.nights}N</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-amber-500/10">
                <div>
                  <span className="block text-[10px] uppercase font-mono text-amber-400/80">Indicative Sell / Pax (+5% GST)</span>
                  <span className="text-xl font-bold font-mono text-amber-100">₹{pkg.displayPriceFrom.toLocaleString('en-IN')}</span>
                </div>

                <Link
                  href={`/journeys/${pkg.slug}`}
                  className="bg-amber-950/80 hover:bg-orange-600 text-amber-100 hover:text-white text-xs font-medium px-4 py-2.5 rounded-lg border border-amber-500/30 transition-colors"
                >
                  View Circuit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="glass-panel p-10 sm:p-14 rounded-3xl text-center space-y-6 relative overflow-hidden bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 shadow-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100">Ready to Plan Your Custom Group Departure?</h2>
          <p className="max-w-xl mx-auto text-sm text-amber-100/70">
            Enquire with your headcount (2–8 pax) and preferred dates. We calculate a governed, on-brand quote with full inclusion breakdowns.
          </p>
          <div className="pt-2">
            <Link
              href="/enquire"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium px-8 py-4 rounded-xl shadow-xl hover-lift transition-all"
            >
              <Users className="w-5 h-5" />
              <span>Submit Group Enquiry</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
