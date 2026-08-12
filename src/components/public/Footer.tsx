import Link from 'next/link';
import { ShieldCheck, Mountain, Lock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-amber-500/10 text-amber-100/70 pt-16 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-amber-500/10">
        {/* Brand & Philosophy */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <Mountain className="w-6 h-6 text-amber-500" />
            <span className="font-serif text-lg font-bold text-amber-100">ShaSha Journeys</span>
          </div>
          <p className="text-xs leading-relaxed text-amber-200/60">
            Boutique private Himalayan journeys across Zanskar, Ladakh, Kumaon, and Garhwal. Crafted exclusively for pre-formed groups of 4 to 8 travellers.
          </p>
          <div className="pt-2 text-[11px] font-mono text-amber-400/80 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Asset-Light · Private Vehicle Guaranteed</span>
          </div>
        </div>

        {/* Operating Verticals */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-amber-200 mb-3">Circuits</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/journeys?vertical=ladakh" className="hover:text-amber-400 transition-colors">
                Ladakh & Zanskar Circuits
              </Link>
            </li>
            <li>
              <Link href="/journeys?vertical=kumaon" className="hover:text-amber-400 transition-colors">
                Kumaon–Garhwal Border Routes
              </Link>
            </li>
            <li>
              <Link href="/journeys?difficulty=deep" className="hover:text-amber-400 transition-colors">
                Deep Valley Expeditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies & Transparency */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-amber-200 mb-3">Operating Governance</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/pricing" className="hover:text-amber-400 transition-colors">
                How Our Pricing Works
              </Link>
            </li>
            <li>
              <span className="text-amber-300/80">Lead Booker Contracting Model</span>
            </li>
            <li>
              <span className="text-amber-300/80">Whole-Booking Cancellation Rule</span>
            </li>
          </ul>
        </div>

        {/* DPDP Compliance Notice */}
        <div className="space-y-3">
          <h4 className="font-serif text-sm font-semibold text-amber-200">Data Protection</h4>
          <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/10 text-[11px] leading-snug space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>DPDP Act 2023 Compliant</span>
            </div>
            <p className="text-amber-200/50">
              Permit identity documents are encrypted at rest and auto-purged 90 days post-departure.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-200/40 font-mono">
        <p>© 2026–2027 ShaSha Journeys. All rights reserved.</p>
        <p>Pre-launch Target Season: 2027</p>
      </div>
    </footer>
  );
}
