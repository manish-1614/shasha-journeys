import { notFound } from 'next/navigation';
import Link from 'next/link';
import { publicRepo } from '@/lib/db/publicRepo';
import { Mountain, MapPin, Calendar, CheckCircle2, XCircle, ShieldAlert, PhoneCall, ArrowLeft, Users, Car, Clock, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const revalidate = 86400; // 24 hours ISR

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const packages = await publicRepo.listPackages();
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await publicRepo.getPackage(slug);
  if (!pkg) return { title: 'Package Not Found | ShaSha Journeys' };

  return {
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    openGraph: {
      title: pkg.seoTitle,
      description: pkg.seoDescription,
    },
  };
}

export default async function JourneyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = await publicRepo.getPackage(slug);

  // FR-003: Recce blocked or draft packages return HTTP 404 publicly
  if (!pkg) {
    notFound();
  }

  const itineraryDays = await publicRepo.getItineraryDays(slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.name,
    description: pkg.summary,
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: pkg.days,
    },
    offers: {
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: pkg.displayPriceFrom,
        priceCurrency: 'INR',
        valueAddedTaxIncluded: true,
      },
    },
  };

  const whatsappMessage = encodeURIComponent(
    `Hello ShaSha Journeys, I am interested in booking a private group trip for "${pkg.name}". We have a group of ${pkg.minPax}–${pkg.maxPax} travellers.`
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      {/* Structured JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Back Link */}
      <div>
        <Link
          href="/journeys"
          className="inline-flex items-center gap-2 text-xs font-mono text-amber-400/80 hover:text-amber-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Circuits</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl space-y-6 relative overflow-hidden border border-amber-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-500/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-500/20">
              {pkg.vertical}
            </span>
            <span className={`text-xs px-3 py-1 rounded font-mono uppercase font-semibold badge-${pkg.difficulty}`}>
              {pkg.difficulty} Tier
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
            <Users className="w-4 h-4 text-orange-400" />
            <span>Pre-Formed {pkg.minPax}–{pkg.maxPax} Pax Groups Only</span>
          </div>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-50">{pkg.name}</h1>
        <p className="text-base text-amber-100/80 leading-relaxed max-w-4xl">{pkg.summary}</p>

        {/* Route Details Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs font-mono text-amber-200/80 border-t border-amber-500/10">
          <div>
            <span className="block text-amber-400/60 text-[10px] uppercase">Duration</span>
            <span className="font-bold text-sm text-amber-100">{pkg.days} Days / {pkg.nights} Nights</span>
          </div>
          <div>
            <span className="block text-amber-400/60 text-[10px] uppercase">Base → End City</span>
            <span className="font-bold text-sm text-amber-100">{pkg.baseCity} → {pkg.endCity}</span>
          </div>
          <div>
            <span className="block text-amber-400/60 text-[10px] uppercase">Operating Season</span>
            <span className="font-bold text-sm text-amber-100">{pkg.operatingMonths}</span>
          </div>
          <div>
            <span className="block text-amber-400/60 text-[10px] uppercase">Indicative Price (+5% GST)</span>
            <span className="font-bold text-sm text-amber-100">₹{pkg.displayPriceFrom.toLocaleString('en-IN')} / pax</span>
          </div>
        </div>

        {/* Permit & Freshness Banner (FR-DOC-04) */}
        {pkg.permitType && (
          <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/20 text-xs font-mono text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-300">
              <ShieldCheck className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span>Permit Category: <strong>{pkg.permitType}</strong></span>
            </div>
            {pkg.permitLastVerified && (
              <span className="text-[11px] text-amber-400/70">
                Verified Fresh: {pkg.permitLastVerified}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left 2 Cols: Highlights & Day-by-Day Itinerary */}
        <div className="lg:col-span-2 space-y-10">
          {/* Highlights */}
          {pkg.highlights && pkg.highlights.length > 0 && (
            <div className="glass-panel p-6 rounded-2xl space-y-4 border border-amber-500/15">
              <h2 className="font-serif text-xl font-bold text-amber-100">Circuit Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-amber-100/80">
                {pkg.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Day-by-Day Schedule */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-amber-500/15 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-orange-400">Day-by-Day Pacing</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">Detailed Route Breakdown</h2>
              </div>

              {itineraryDays.length > 0 && (
                <div className="flex items-center gap-3 text-xs font-mono text-amber-300/80 bg-amber-950/40 px-3.5 py-2 rounded-xl border border-amber-500/20">
                  <div>
                    <span className="text-amber-400/60 block text-[10px] uppercase">Peak Elevation</span>
                    <span className="font-bold text-amber-100">
                      {Math.max(...itineraryDays.map((d) => d.altitudeM)).toLocaleString()}m
                    </span>
                  </div>
                  <span className="text-amber-500/40">|</span>
                  <div>
                    <span className="text-amber-400/60 block text-[10px] uppercase">Total Transit Drive</span>
                    <span className="font-bold text-amber-100">
                      ~{itineraryDays.reduce((sum, d) => sum + d.driveHours, 0)}h
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {itineraryDays.map((day) => (
                <div key={day.dayNumber} className="glass-panel p-6 rounded-2xl space-y-4 border border-amber-500/15 hover:border-amber-500/30 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-orange-400 bg-orange-950/60 px-3 py-1 rounded border border-orange-500/30">
                        Day {day.dayNumber < 10 ? `0${day.dayNumber}` : day.dayNumber}
                      </span>
                      <span className="text-xs font-mono text-amber-300/90 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-orange-400" />
                        <span>~{day.driveHours}h drive</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-amber-200/90 bg-slate-900/60 px-2.5 py-1 rounded border border-amber-500/10">
                      <Mountain className="w-3.5 h-3.5 text-amber-400" />
                      <span>{day.altitudeM.toLocaleString()}m Altitude</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-100">{day.title}</h3>
                  <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">{day.narrative}</p>

                  <div className="pt-3 border-t border-amber-500/10 text-xs font-mono text-amber-200/70 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                      <span>Overnight: <strong className="text-amber-100">{day.overnightAt}</strong></span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="text-amber-400/60 mr-1">Meals:</span>
                      <span className={`px-2 py-0.5 rounded border ${day.mealsIncluded.breakfast ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300' : 'bg-slate-900/40 border-amber-500/10 text-amber-500/40'}`}>
                        B
                      </span>
                      <span className={`px-2 py-0.5 rounded border ${day.mealsIncluded.lunch ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300' : 'bg-slate-900/40 border-amber-500/10 text-amber-500/40'}`}>
                        L
                      </span>
                      <span className={`px-2 py-0.5 rounded border ${day.mealsIncluded.dinner ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300' : 'bg-slate-900/40 border-amber-500/10 text-amber-500/40'}`}>
                        D
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl space-y-3 border border-emerald-500/20 bg-emerald-950/10">
              <h3 className="font-serif text-base font-bold text-emerald-300">What’s Included</h3>
              <ul className="space-y-2 text-xs text-emerald-100/80">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-3 border border-red-500/20 bg-red-950/10">
              <h3 className="font-serif text-base font-bold text-red-300">What’s Excluded</h3>
              <ul className="space-y-2 text-xs text-red-100/80">
                {pkg.exclusions.map((exc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Booking & Enquire Box */}
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl space-y-6 border border-amber-500/30 bg-gradient-to-b from-amber-950/30 to-slate-900 shadow-xl sticky top-24">
            <div>
              <span className="block text-[10px] font-mono uppercase text-amber-400">Indicative Group Rate</span>
              <span className="text-3xl font-bold font-mono text-amber-100">
                ₹{pkg.displayPriceFrom.toLocaleString('en-IN')}
              </span>
              <span className="block text-[11px] text-amber-200/50 mt-1">
                Per person base sell rate (+5% GST explicit). Vehicle tiering automatically computed based on headcount ({pkg.minPax}–{pkg.maxPax} pax).
              </span>
            </div>

            <div className="space-y-3">
              <Link
                href={`/enquire?journey=${pkg.slug}`}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium text-sm py-3.5 rounded-xl shadow-lg hover-lift transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Enquire For Your Group</span>
              </Link>

              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full glass-panel hover:bg-emerald-950/50 text-emerald-300 font-medium text-xs py-3 rounded-xl border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant WhatsApp Query</span>
              </a>
            </div>

            {/* Vehicle Tiering Policy Note */}
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/10 space-y-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <Car className="w-4 h-4 text-orange-400" />
                <span>Vehicle Tiering Rule</span>
              </div>
              <p className="text-amber-200/60 leading-snug">
                2–3 pax travel in Sedan (where applicable). 4–6 pax travel in 1 SUV. 7–8 pax travel in 2 SUVs (`FR-020`).
              </p>
            </div>

            {/* Whole Group Cancellation Terms Summary (FR-088 / FR-CXL-01) */}
            <div className="p-3.5 rounded-xl bg-orange-950/30 border border-orange-500/20 space-y-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-orange-300 font-medium">
                <ShieldAlert className="w-4 h-4 text-orange-400" />
                <span>Lead Booker Policy (FR-070/088)</span>
              </div>
              <p className="text-orange-200/60 leading-snug">
                One lead booker contracts and pays 40% advance. Single individual cancellation cancels or reschedules the entire intact group booking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
