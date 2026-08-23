import Link from 'next/link';
import { ShieldCheck, Mountain, Lock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#F4EFEA] border-t border-[#2A2118]/10 text-[#57493B] pt-16 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#2A2118]/10">
        {/* Brand & Philosophy */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <Mountain className="w-6 h-6 text-[#B45309]" />
            <span className="font-serif text-lg font-bold text-[#2A2118]">ShaSha Journeys</span>
          </div>
          <p className="text-xs leading-relaxed text-[#57493B]">
            Boutique private Himalayan journeys across Zanskar, Ladakh, Kumaon, and Garhwal. Crafted exclusively for pre-formed groups of 4 to 8 travellers.
          </p>
          <div className="pt-2 space-y-2 text-xs font-mono">
            <div className="text-[#57493B]">
              <span className="font-bold block text-[#2A2118]">ShaSha Journeys HQ & Homestay:</span>
              <span>Jibhi, Banjar Valley, HP 175123</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:+918229820787"
                className="inline-flex items-center gap-1.5 text-[#B45309] font-bold hover:underline"
              >
                <span>Call: +91 8229820787</span>
              </a>
              <span className="text-[#57493B]/40">•</span>
              <a
                href="https://wa.me/918229820787"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1F5C4B] font-bold hover:underline"
              >
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="text-[11px] text-[#1F5C4B] flex items-center gap-1.5 font-medium pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C4B]" />
              <span>Asset-Light · Private Vehicle Guaranteed</span>
            </div>
          </div>
        </div>

        {/* Operating Verticals */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-[#2A2118] mb-3">Circuits</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/journeys?vertical=ladakh" className="hover:text-[#B45309] transition-colors">
                Ladakh & Zanskar Circuits
              </Link>
            </li>
            <li>
              <Link href="/journeys?vertical=kumaon" className="hover:text-[#B45309] transition-colors">
                Kumaon–Garhwal Border Routes
              </Link>
            </li>
            <li>
              <Link href="/journeys?difficulty=deep" className="hover:text-[#B45309] transition-colors">
                Deep Valley Expeditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies & Transparency */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-[#2A2118] mb-3">Operating Governance</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/pricing" className="hover:text-[#B45309] transition-colors">
                How Our Pricing Works
              </Link>
            </li>
            <li>
              <span className="text-[#57493B]">Lead Booker Contracting Model</span>
            </li>
            <li>
              <span className="text-[#57493B]">Whole-Booking Cancellation Rule</span>
            </li>
          </ul>
        </div>

        {/* DPDP Compliance Notice */}
        <div className="space-y-3">
          <h4 className="font-serif text-sm font-semibold text-[#2A2118]">Data Protection</h4>
          <div className="p-3 rounded-lg bg-white/70 border border-[#1F5C4B]/20 text-[11px] leading-snug space-y-1">
            <div className="flex items-center gap-1.5 text-[#1F5C4B] font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>DPDP Act 2023 Compliant</span>
            </div>
            <p className="text-[#57493B]/80">
              Permit identity documents are encrypted at rest and auto-purged 90 days post-departure.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#57493B]/70 font-mono">
        <p>© 2026–2027 ShaSha Journeys. All rights reserved.</p>
        <p>Pre-launch Target Season: 2027</p>
      </div>
    </footer>
  );
}
