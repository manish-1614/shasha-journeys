import Link from 'next/link';
import { Users, Car, ShieldCheck, HelpCircle, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Our Pricing Works — Private Himalayan Group Journeys | ShaSha Journeys',
  description: 'Learn how ShaSha Journeys quotes custom Himalayan travel for private groups of 2 to 8. Vehicle tiering, inclusions, payment terms, and cancellation policies.',
};

export default function PricingExplainerPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/20 text-amber-300 text-xs font-mono">
          <HelpCircle className="w-3.5 h-3.5 text-orange-400" />
          <span>Transparent Private Group Commercial Model</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-100">
          How Our Pricing Works
        </h1>
        <p className="text-base text-amber-100/70 leading-relaxed font-sans">
          Why we don’t run automated checkout buttons or public per-seat fares—and how we calculate deterministic group quotes for your private departure.
        </p>
      </div>

      {/* 3 Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-orange-950/60 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold font-mono">
            01
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Private Groups (2–8 Pax)</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            We never sell individual seats or pair you with strangers. Every vehicle, homestay arrangement, and trip captain is dedicated exclusively to your intact group.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold font-mono">
            02
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Three Vehicle Tiers</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Groups of <strong>2–3 pax get 1 Sedan</strong> (where allowed). Groups of <strong>4–6 pax get 1 4x4 SUV</strong>. Groups of <strong>7–8 pax get 2 4x4 SUVs</strong> for mountain trail safety (`FR-020`).
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl space-y-4 border border-amber-500/15">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold font-mono">
            03
          </div>
          <h3 className="font-serif text-xl font-bold text-amber-100">Lead Booker Model</h3>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Exactly one group organizer contracts and pays the 40% advance on behalf of the group (`FR-070`). Simple, transparent single-point coordination.
          </p>
        </div>
      </div>

      {/* Payment & Cancellation Policy Cards (FR-CXL-01) */}
      <div className="glass-panel p-10 rounded-3xl space-y-8 border border-amber-500/20">
        <h2 className="font-serif text-2xl font-bold text-amber-100 border-b border-amber-500/10 pb-4">
          Governed Payment Terms & Cancellation Terms (FR-CXL-01)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-amber-200 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Standard Payment Schedule</span>
            </h4>
            <ul className="space-y-2.5 text-amber-100/70 list-disc list-inside leading-relaxed font-sans">
              <li><strong>40% Advance Deposit:</strong> Payable via Razorpay Payment Link upon accepting the quote to lock departure dates and homestay reservations.</li>
              <li><strong>60% Balance Due:</strong> Payable strictly 15 days prior to trip departure.</li>
              <li><strong>5% GST Line:</strong> Added as an explicit line item on all public quotes. Internal calculations are pre-GST.</li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-amber-200 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span>Cancellation Refund Structure</span>
            </h4>
            <ul className="space-y-2.5 text-amber-100/70 list-disc list-inside leading-relaxed font-sans">
              <li><strong>30+ Days Before Departure:</strong> 90% refund of total trip cost.</li>
              <li><strong>15–30 Days Before Departure:</strong> 50% refund of total trip cost.</li>
              <li><strong>Under 15 Days:</strong> Non-refundable (covers locked permits and non-cancellable homestay prepayments).</li>
              <li><strong>Whole-Booking Cancellation:</strong> One person cancelling cancels or reschedules the entire group booking (`FR-088`).</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="text-center space-y-6 pt-4">
        <h2 className="font-serif text-3xl font-bold text-amber-100">Ready to Request a Quote for Your Group?</h2>
        <p className="text-sm text-amber-100/70 max-w-lg mx-auto">
          Share your group headcount (2–8 pax) and preferred dates. We’ll issue a custom, branded quote in under 30 minutes.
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
