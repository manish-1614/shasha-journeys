import { notFound } from 'next/navigation';
import Link from 'next/link';
import { publicRepo } from '@/lib/db/publicRepo';
import { Mountain, MapPin, Calendar, CheckCircle2, XCircle, ShieldAlert, PhoneCall, ArrowLeft, Users } from 'lucide-react';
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
    `Hello ShaSha Journeys, I am interested in booking a private group trip for "${pkg.name}". We have a group of 4-8 pax.`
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
            <span>Pre-Formed 4–8 Pax Groups Only</span>
          </div>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-50">{pkg.name}</h1>
        <p className="text-base text-amber-100/80 leading-relaxed">{pkg.summary}</p>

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
            <span className="block text-amber-400/60 text-[10px] uppercase">Season</span>
            <span className="font-bold text-sm text-amber-100">{pkg.operatingMonths}</span>
          </div>
          <div>
            <span className="block text-amber-400/60 text-[10px] uppercase">Starting From</span>
            <span className="font-bold text-sm text-amber-100">₹{pkg.displayPriceFrom.toLocaleString('en-IN')} / pax</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left 2 Cols: Day-by-Day Itinerary */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-orange-400">Day-by-Day Schedule</span>
            <h2 className="font-serif text-2xl font-bold text-amber-100">Route Breakdown & High Passes</h2>
          </div>

          <div className="space-y-6">
            {itineraryDays.map((day) => (
              <div key={day.dayNumber} className="glass-panel p-6 rounded-2xl space-y-3 border border-amber-500/15">
                <div className="flex items-center justify-between border-b border-amber-500/10 pb-3">
                  <span className="text-xs font-mono font-bold text-orange-400 bg-orange-950/40 px-2.5 py-1 rounded">
                    Day {day.dayNumber}
                  </span>
                  <div className="flex items-center gap-4 text-xs font-mono text-amber-300/70">
                    <span>{day.altitudeM}m Altitude</span>
                    <span>·</span>
                    <span>~{day.driveHours}h Drive</span>
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-amber-100">{day.title}</h3>
                <p className="text-xs text-amber-100/70 leading-relaxed">{day.narrative}</p>

                <div className="pt-2 text-[11px] font-mono text-amber-200/60 flex items-center justify-between">
                  <span>Overnight: <strong className="text-amber-100">{day.overnightAt}</strong></span>
                  <span>
                    Meals: {day.mealsIncluded.breakfast ? 'B ' : ''}
                    {day.mealsIncluded.lunch ? 'L ' : ''}
                    {day.mealsIncluded.dinner ? 'D' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Inclusions & Direct Enquiry Card */}
        <div className="space-y-8">
          {/* Booking & Enquire Box */}
          <div className="glass-panel p-6 rounded-2xl space-y-6 border border-amber-500/30 bg-gradient-to-b from-amber-950/30 to-slate-900 shadow-xl sticky top-24">
            <div>
              <span className="block text-[10px] font-mono uppercase text-amber-400">Qualifying Starting Price</span>
              <span className="text-3xl font-bold font-mono text-amber-100">
                ₹{pkg.displayPriceFrom.toLocaleString('en-IN')}
              </span>
              <span className="block text-[11px] text-amber-200/50 mt-1">
                GST-inclusive base rate. Exact price quoted per group size (4–8 pax).
              </span>
            </div>

            <div className="space-y-3">
              <Link
                href={`/enquire?package=${pkg.slug}`}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium text-sm py-3.5 rounded-xl shadow-lg hover-lift transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Enquire for Your Group</span>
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

            {/* Terms Summary */}
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/10 space-y-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <ShieldAlert className="w-4 h-4 text-orange-400" />
                <span>Important Group Policy</span>
              </div>
              <p className="text-amber-200/60 leading-snug">
                Exactly one lead booker contracts for the group. <strong>One person cancelling cancels or reschedules the entire group booking</strong> (FR-088).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
