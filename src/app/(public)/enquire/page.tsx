'use client';

import { useState } from 'react';
import { Users, Calendar, MapPin, CheckCircle2, ShieldAlert, PhoneCall, Send, Lock, ShieldCheck } from 'lucide-react';

export default function EnquiryPage() {
  const [groupSize, setGroupSize] = useState<number>(4);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const getVehicleHint = (size: number) => {
    if (size <= 3) return 'Sedan (Dzire / Etios)';
    if (size <= 6) return '1 SUV (Innova / Scorpio-N)';
    return '2 SUVs (2x Innova)';
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const honeypot = formData.get('website_url_hp') as string;
    const consent = formData.get('dpdpConsent');

    // Honeypot spam protection (FR-057)
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!consent) {
      setErrorMsg('Please confirm DPDP consent for contact and permit handling to proceed.');
      return;
    }

    if (groupSize < 2 || groupSize > 8) {
      setErrorMsg('ShaSha Journeys exclusively operates for pre-formed private groups of 2 to 8 travellers.');
      return;
    }

    // Simulate Server Action submission
    setSubmitted(true);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/20 text-amber-300 text-xs font-mono">
          <Users className="w-3.5 h-3.5 text-orange-400" />
          <span>Organiser-First Qualification</span>
        </div>
        <h1 className="font-serif text-4xl font-bold text-amber-100">
          Tell Us About Your Private Group
        </h1>
        <p className="text-sm text-amber-100/70 leading-relaxed font-sans">
          ShaSha Journeys is built for pre-formed private groups of 2 to 8. Share your headcount and dates, and founder Abhishek Saha will issue a custom quote with full inclusion breakdowns.
        </p>
      </div>

      {submitted ? (
        <div className="glass-panel p-10 rounded-3xl text-center space-y-6 border border-emerald-500/30 bg-emerald-950/20">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-amber-100">Enquiry Received!</h2>
          <p className="text-sm text-amber-100/80 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out. We have logged your group request for <strong>{groupSize} travellers</strong> ({getVehicleHint(groupSize)}). Founder Abhishek Saha will review your route details and issue a branded quote PDF to your email shortly.
          </p>
          <div className="pt-4">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Hello ShaSha Journeys, I just submitted an enquiry for a group of ${groupSize} pax.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-6 py-3 rounded-xl transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Continue on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-panel p-8 sm:p-12 rounded-3xl space-y-8 border border-amber-500/20 shadow-2xl">
          {/* Honeypot Spam Protection Field */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" />
          </div>

          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-950/50 border border-red-500/30 text-red-200 text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* FIELD 1: Group Size (MUST BE FIRST - FR-050) */}
          <div className="space-y-3 p-6 rounded-2xl bg-amber-950/30 border border-amber-500/20">
            <div className="flex items-center justify-between">
              <label className="font-serif text-base font-bold text-amber-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-400" />
                <span>1. How many travellers in your private group? *</span>
              </label>
              <span className="text-xs font-mono text-amber-400 font-bold bg-amber-950 px-3 py-1 rounded border border-amber-500/30">
                {groupSize} Pax ({getVehicleHint(groupSize)})
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 pt-2">
              {[2, 3, 4, 5, 6, 7, 8].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setGroupSize(size)}
                  className={`py-3 rounded-xl font-mono text-sm font-bold border transition-all ${
                    groupSize === size
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-orange-400 shadow-lg scale-105'
                      : 'glass-panel text-amber-200 hover:bg-slate-900 border-amber-500/20'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-amber-200/50 font-mono">
              Vehicle assignment: 2–3 pax (Sedan), 4–6 pax (1 SUV), 7–8 pax (2 SUVs). Pax &lt; 2 or &gt; 8 rejected by policy.
            </p>
          </div>

          {/* FIELD 2: Preferred Circuit / Package */}
          <div className="space-y-2">
            <label className="font-serif text-sm font-bold text-amber-100">
              2. Which Himalayan circuit are you interested in?
            </label>
            <select
              name="packageSlug"
              className="w-full bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400 font-sans"
            >
              <optgroup label="Banjar Valley Cluster (Launch First)">
                <option value="banjar-valley-circuit">Banjar Valley Circuit (Jibhi–Shangarh–Tirthan, 4N/5D)</option>
              </optgroup>
              <optgroup label="Spiti Valley Cluster">
                <option value="spiti-offbeat-loop-summer">Spiti Offbeat Loop — Summer (8N/9D)</option>
                <option value="spiti-snow-leopard-winter">Spiti Snow Leopard — Winter (8N/9D)</option>
              </optgroup>
              <optgroup label="Ladakh & Zanskar Cluster">
                <option value="leh-circuit-short">Leh Circuit — Short (6N/7D)</option>
                <option value="leh-circuit-long">Leh Circuit — Long (9N/10D)</option>
                <option value="manali-zanskar-leh-kargil">Manali–Zanskar–Leh via Kargil (7N/8D)</option>
              </optgroup>
              <optgroup label="Kumaon–Garhwal Cluster">
                <option value="adi-kailash-munsiyari">Adi Kailash & Om Parvat — Munsiyari (9N/10D)</option>
                <option value="adi-kailash-darma-valley">Adi Kailash & Om Parvat — Darma Valley (9N/10D)</option>
                <option value="niti-valley-circuit">Niti Valley Circuit (6N/7D)</option>
              </optgroup>
            </select>
          </div>

          {/* FIELD 3 & 4: Preferred Month & Base City */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-serif text-sm font-bold text-amber-100 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>3. Preferred Month / Travel Window</span>
              </label>
              <input
                type="text"
                name="preferredDates"
                placeholder="e.g. June 2027 / Late October"
                required
                className="w-full bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="space-y-2">
              <label className="font-serif text-sm font-bold text-amber-100 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span>4. Group Origin City</span>
              </label>
              <input
                type="text"
                name="baseCity"
                placeholder="e.g. New Delhi / Bengaluru / Mumbai / Pune"
                required
                className="w-full bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* FIELD 5: Lead Booker Contact Info */}
          <div className="space-y-4 pt-4 border-t border-amber-500/10">
            <h3 className="font-serif text-base font-bold text-amber-100">
              5. Lead Booker Information (The Group Organiser)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                name="leadName"
                placeholder="Full Name *"
                required
                className="bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
              <input
                type="tel"
                name="leadPhone"
                placeholder="WhatsApp Phone Number *"
                required
                className="bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
              <input
                type="email"
                name="leadEmail"
                placeholder="Email Address *"
                required
                className="bg-slate-900 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* DPDP Act 2023 Consent Checkbox (FR-DOC-03) */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/80 border border-amber-500/15">
            <input
              type="checkbox"
              id="dpdpConsent"
              name="dpdpConsent"
              required
              className="mt-1 rounded bg-slate-950 border-amber-500/30 text-orange-500 focus:ring-0"
            />
            <label htmlFor="dpdpConsent" className="text-xs text-amber-200/80 cursor-pointer leading-relaxed">
              <strong className="text-amber-100 flex items-center gap-1">
                <Lock className="w-3 h-3 text-orange-400" /> DPDP Act 2023 Consent:
              </strong>{' '}
              I consent to ShaSha Journeys collecting my contact and group travel details strictly for issuing customized quotes and processing required mountain inner-line permits (`FR-095`).
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-sm py-4 rounded-xl shadow-xl hover-lift transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Submit Group Request for Custom Quote</span>
          </button>
        </form>
      )}
    </div>
  );
}
