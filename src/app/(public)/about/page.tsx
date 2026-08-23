import Link from 'next/link';
import { Mountain, Compass, Users, ShieldCheck, HeartHandshake, MapPin, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Philosophy — Boutique Private Himalayan Journeys | ShaSha Journeys',
  description: 'Learn about ShaSha Journeys philosophy of depth over coverage across Zanskar, Ladakh, Kumaon, and Garhwal. Founded by Abhishek Saha for private groups of 4 to 8.',
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1F5C4B]/10 border border-[#1F5C4B]/20 text-[#1F5C4B] text-xs font-mono font-medium">
          <Compass className="w-3.5 h-3.5 text-[#1F5C4B]" />
          <span>Our Brand Philosophy</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2A2118]">
          Depth Over Coverage
        </h1>
        <p className="text-base text-[#57493B] leading-relaxed font-sans">
          ShaSha Journeys was built for experienced travellers who have already done the standard tourist loops and seek authentic, unhurried Himalayan exploration.
        </p>
      </div>

      {/* Founder Story Card */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl space-y-6 border border-[#2A2118]/10 bg-gradient-to-br from-[#F4EFEA] via-white to-[#F4EFEA] shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#2A2118]/10 pb-4">
          <div className="w-10 h-10 rounded-full bg-[#B45309] flex items-center justify-center font-bold text-white font-serif shadow-sm">
            AS
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-[#2A2118]">Abhishek Saha</h3>
            <span className="text-xs font-mono text-[#B45309] font-medium">Founder & Lead Operator</span>
          </div>
        </div>

        <div className="space-y-4 text-sm text-[#57493B] leading-relaxed font-sans">
          <p>
            Standard mass-tourism itineraries rush travellers through 600 kilometers of high-altitude roads in a few days, treating Himalayan valleys as mere photo stops. We built ShaSha Journeys to offer a radical alternative.
          </p>
          <p>
            We focus deeply on two specific mountain verticals: the high-transverse corridors of <strong>Ladakh & Zanskar</strong> (accessed via Manali and Leh) and the quiet, sacred border circuits of <strong>Kumaon–Garhwal</strong> (accessed via Haldwani and Rishikesh).
          </p>
          <p>
            By restricting departures exclusively to pre-formed private groups of 4 to 8 travellers, we eliminate stranger friction, maintain vehicle comfort, and stay in small village homestays that larger commercial groups simply cannot access.
          </p>
        </div>
      </div>

      {/* Core Operational Principles */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#2A2118]">Our Core Principles</h2>
          <p className="text-xs text-[#57493B] font-mono">Uncompromising quality for remote high-altitude journeys</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-6 rounded-2xl space-y-3 border border-[#2A2118]/10">
            <div className="flex items-center gap-2 text-[#B45309] font-serif font-bold text-lg">
              <Users className="w-5 h-5" />
              <h3 className="text-[#2A2118]">Strict 4–8 Pax Group Cap</h3>
            </div>
            <p className="text-xs text-[#57493B] leading-relaxed">
              We never mix solo travellers or pair unacquainted groups. You travel with your chosen family or friends, ensuring shared expectations and an agreeable daily pace.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-3 border border-[#2A2118]/10">
            <div className="flex items-center gap-2 text-[#1F5C4B] font-serif font-bold text-lg">
              <Mountain className="w-5 h-5" />
              <h3 className="text-[#2A2118]">Homestay-First Micro-Economy</h3>
            </div>
            <p className="text-xs text-[#57493B] leading-relaxed">
              In villages like Photoksar, Lingshed, and Darma Valley, we stay with local family hosts. Your journey directly supports indigenous high-altitude mountain communities.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-3 border border-[#2A2118]/10">
            <div className="flex items-center gap-2 text-[#2A2118] font-serif font-bold text-lg">
              <HeartHandshake className="w-5 h-5" />
              <h3 className="text-[#2A2118]">Lead-Booker Transparency</h3>
            </div>
            <p className="text-xs text-[#57493B] leading-relaxed">
              Single-point coordination through one group organiser. We provide clear base rates, explicit inclusion/exclusion lists, and upfront payment milestones.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-3 border border-[#2A2118]/10">
            <div className="flex items-center gap-2 text-[#1F5C4B] font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-[#2A2118]">Data Privacy & Safety First</h3>
            </div>
            <p className="text-xs text-[#57493B] leading-relaxed">
              Identity documents required for Inner Line Permits are encrypted at rest under DPDP Act 2023 compliance and automatically deleted 90 days after departure.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="text-center space-y-6 pt-6">
        <h2 className="font-serif text-3xl font-bold text-[#2A2118]">Explore Our Published Circuits</h2>
        <p className="text-sm text-[#57493B] max-w-lg mx-auto">
          Discover our published itineraries across Zanskar, Ladakh, Kumaon, and Garhwal for the 2027 season.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/journeys"
            className="w-full sm:w-auto bg-[#B45309] hover:bg-[#92400E] text-white font-medium text-sm px-8 py-3.5 rounded-xl shadow-md hover-lift transition-all flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Browse Private Circuits</span>
          </Link>
          <Link
            href="/enquire"
            className="w-full sm:w-auto bg-white/80 hover:bg-[#F4EFEA] text-[#2A2118] text-sm font-medium px-8 py-3.5 rounded-xl border border-[#2A2118]/15 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Plan Your Group Trip</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
