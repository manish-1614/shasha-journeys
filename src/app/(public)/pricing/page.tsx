import Link from 'next/link';
import { Users, Truck, ShieldCheck, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Our Pricing Works — Private Himalayan Group Journeys | ShaSha Journeys',
  description: 'Learn how ShaSha Journeys quotes custom Himalayan travel for private groups of 4 to 8. Vehicle count models, inclusions, payment terms, and cancellation policies.',
};

export default function PricingExplainerPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/20 text-amber-300 text-xs font-mono">
          <HelpCircle className="w-3.5 h-3.5 text-orange-400" />
          <span>Transparent Private Group Model</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-100">
          How Our Pricing Works
        </h1>
        <p className="text-base text-amber-100/70 leading-relaxed">
          Why we don’t run automated checkout buttons or fixed per-seat fares—and how we calculate custom group quotes for your private departure.
        </p>
      </div>

      {/* 3 Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-orange-950/60 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold font-mono">
            01
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Private Group Only (4–8 Pax)</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            We never sell solo seats or pair you with strangers. Every vehicle and guide is dedicated exclusively to your pre-formed group.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold font-mono">
            02
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Two Vehicle Tiers</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Groups of <strong>4–5 travellers get 1 private vehicle</strong> (Innova / Scorpio). Groups of <strong>6–8 travellers get 2 vehicles</strong> for added space and safety.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold font-mono">
            03
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Lead Booker Model</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            One group organizer accepts the quote, pays the 20% advance, and contracts on behalf of the group. Simple, single-point communication.
          </p>
        </div>
      </div>

      {/* Payment & Cancellation Policy Cards */}
      <div className="glass-panel p-10 rounded-3xl space-y-8 border border-amber-500/20">
        <h2 className="font-serif text-2xl font-bold text-amber-100 border-b border-amber-500/10 pb-4">
          Payment Terms & Cancellation Policy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-amber-200 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Standard Payment Schedule</span>
            </h4>
            <ul className="space-y-2 text-amber-100/70 list-disc list-inside leading-relaxed">
              <li><strong>20% Advance Deposit:</strong> Payable upon accepting the branded quote to lock dates and homestay reservations.</li>
              <li><strong>80% Balance Due:</strong> Payable 15 days before trip departure.</li>
              <li><strong>Bookings inside 15 days:</strong> Require 100% advance payment.</li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-amber-200 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span>Cancellation & Reschedule Terms</span>
            </h4>
            <ul className="space-y-2 text-amber-100/70 list-disc list-inside leading-relaxed">
              <li><strong>20% Advance is Non-Refundable:</strong> Covers non-cancellable homestay prepayments and permit processing.</li>
              <li><strong>Cancellation 15+ Days Before:</strong> Balance returned minus 20% advance.</li>
              <li><strong>Cancellation Within 15 Days:</strong> No refund; one free reschedule offered within 12 months.</li>
              <li><strong>Whole-Booking Rule:</strong> One traveller cancelling triggers a whole-group reschedule or re-quote.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="text-center space-y-6 pt-4">
        <h2 className="font-serif text-3xl font-bold text-amber-100">Ready to Get a Quote for Your Group?</h2>
        <p className="text-sm text-amber-100/70 max-w-lg mx-auto">
          Share your headcount and preferred dates. We’ll issue a custom, branded PDF quote in under 30 minutes.
        </p>
        <Link
          href="/enquire"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium px-8 py-4 rounded-xl shadow-xl hover-lift transition-all"
        >
          <Users className="w-5 h-5" />
          <span>Submit Group Enquiry</span>
        </Link>
      </div>
    </div>
  );
}
