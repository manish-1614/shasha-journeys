'use client';

import { useState } from 'react';
import { Users, Calendar, MapPin, CheckCircle2, ShieldAlert, PhoneCall, Send, Lock, ShieldCheck } from 'lucide-react';

export default function EnquiryPage() {
  const [groupSize, setGroupSize] = useState<number>(4);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [waMessageUrl, setWaMessageUrl] = useState<string>('');
  const [summary, setSummary] = useState<{
    leadName: string;
    leadPhone: string;
    leadEmail: string;
    baseCity: string;
    packageSlug: string;
    preferredDates: string;
    vehicleHint: string;
  } | null>(null);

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

    const leadName = (formData.get('leadName') as string) || '';
    const leadPhone = (formData.get('leadPhone') as string) || '';
    const leadEmail = (formData.get('leadEmail') as string) || '';
    const baseCity = (formData.get('baseCity') as string) || '';
    const packageSlug = (formData.get('packageSlug') as string) || '';
    const preferredDates = (formData.get('preferredDates') as string) || '';
    const vehicleHint = getVehicleHint(groupSize);

    const formattedMsg = [
      '🏔 *ShaSha Journeys — Group Journey Enquiry*',
      '----------------------------------------',
      `👤 *Lead Booker:* ${leadName}`,
      `📱 *Phone:* ${leadPhone}`,
      `📧 *Email:* ${leadEmail}`,
      `📍 *Origin City:* ${baseCity}`,
      '',
      `🗺 *Selected Circuit:* ${packageSlug}`,
      `👥 *Group Size:* ${groupSize} Pax (${vehicleHint})`,
      `📅 *Travel Window:* ${preferredDates}`,
      '----------------------------------------',
      '✅ *DPDP Act 2023 Consent:* Confirmed'
    ].join('\n');

    const url = `https://wa.me/918229820787?text=${encodeURIComponent(formattedMsg)}`;
    setWaMessageUrl(url);
    setSummary({
      leadName,
      leadPhone,
      leadEmail,
      baseCity,
      packageSlug,
      preferredDates,
      vehicleHint,
    });
    setSubmitted(true);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1F5C4B]/10 border border-[#1F5C4B]/20 text-[#1F5C4B] text-xs font-mono font-medium">
          <Users className="w-3.5 h-3.5 text-[#1F5C4B]" />
          <span>Organiser-First Qualification</span>
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#2A2118]">
          Tell Us About Your Private Group
        </h1>
        <p className="text-sm text-[#57493B] leading-relaxed font-sans">
          ShaSha Journeys is built for pre-formed private groups of 2 to 8. Share your headcount and dates, and founder Abhishek Saha will issue a custom quote with full inclusion breakdowns.
        </p>
      </div>

      {submitted ? (
        <div className="glass-panel p-10 rounded-3xl text-center space-y-6 border border-[#1F5C4B]/30 bg-[#1F5C4B]/5">
          <div className="w-16 h-16 rounded-full bg-[#1F5C4B]/10 border border-[#1F5C4B]/30 flex items-center justify-center mx-auto text-[#1F5C4B]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#2A2118]">Enquiry Submitted Successfully!</h2>
          <p className="text-sm text-[#57493B] max-w-lg mx-auto leading-relaxed">
            Thank you, <strong>{summary?.leadName}</strong>. We have logged your group request for <strong>{groupSize} travellers</strong> ({summary?.vehicleHint}) from <strong>{summary?.baseCity}</strong>.
          </p>

          {summary && (
            <div className="max-w-md mx-auto p-4 rounded-2xl bg-white border border-[#2A2118]/10 text-left text-xs font-mono text-[#57493B] space-y-2 shadow-sm">
              <div className="font-bold text-[#2A2118] border-b border-[#2A2118]/10 pb-1">Enquiry Summary</div>
              <div>Lead Booker: <strong className="text-[#2A2118]">{summary.leadName}</strong> ({summary.leadPhone})</div>
              <div>Selected Circuit: <strong className="text-[#B45309]">{summary.packageSlug}</strong></div>
              <div>Travel Window: <strong>{summary.preferredDates}</strong></div>
              <div>Vehicle Allocation: <strong>{summary.vehicleHint}</strong></div>
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={waMessageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1F5C4B] hover:bg-[#164337] text-white font-bold text-xs px-8 py-4 rounded-xl transition-all shadow-md font-mono"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Send Consolidated Enquiry on WhatsApp (+91 8229820787)</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-panel p-8 sm:p-12 rounded-3xl space-y-8 border border-[#2A2118]/10 shadow-xl bg-white/90">
          {/* Honeypot Spam Protection Field */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" />
          </div>

          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-800 text-xs flex items-center gap-2 font-medium">
              <ShieldAlert className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* FIELD 1: Group Size (MUST BE FIRST - FR-050) */}
          <div className="space-y-3 p-6 rounded-2xl bg-[#F4EFEA] border border-[#2A2118]/10">
            <div className="flex items-center justify-between">
              <label className="font-serif text-base font-bold text-[#2A2118] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#B45309]" />
                <span>1. How many travellers in your private group? *</span>
              </label>
              <span className="text-xs font-mono text-[#B45309] font-bold bg-white px-3 py-1 rounded border border-[#B45309]/30">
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
                      ? 'bg-[#B45309] text-white border-[#B45309] shadow-md scale-105'
                      : 'bg-white text-[#2A2118] hover:bg-[#F4EFEA] border-[#2A2118]/15'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#57493B] font-mono">
              Vehicle assignment: 2–3 pax (Sedan), 4–6 pax (1 SUV), 7–8 pax (2 SUVs). Pax &lt; 2 or &gt; 8 rejected by policy.
            </p>
          </div>

          {/* FIELD 2: Preferred Circuit / Package */}
          <div className="space-y-2">
            <label className="font-serif text-sm font-bold text-[#2A2118]">
              2. Which Himalayan circuit are you interested in?
            </label>
            <select
              name="packageSlug"
              className="w-full bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309] font-sans font-medium"
            >
              <optgroup label="Active 2027 Bookable Departures">
                <option value="banjar-valley-circuit">Banjar Valley Circuit (Jibhi–Shangarh–Tirthan, 4N/5D)</option>
                <option value="spiti-snow-leopard-winter">Spiti Snow Leopard — Winter (8N/9D)</option>
              </optgroup>
              <optgroup label="Upcoming 2027 Circuits (Target Season 2027)">
                <option value="spiti-offbeat-loop-summer">Spiti Offbeat Loop — Summer (8N/9D) [Upcoming]</option>
                <option value="leh-circuit-short">Leh Circuit — Short (6N/7D) [Upcoming]</option>
                <option value="leh-circuit-long">Leh Circuit — Long (9N/10D) [Upcoming]</option>
                <option value="manali-zanskar-leh-kargil">Manali–Zanskar–Leh via Kargil (7N/8D) [Upcoming]</option>
                <option value="adi-kailash-munsiyari">Adi Kailash & Om Parvat — Munsiyari (9N/10D) [Upcoming]</option>
                <option value="adi-kailash-darma-valley">Adi Kailash & Om Parvat — Darma Valley (9N/10D) [Upcoming]</option>
                <option value="niti-valley-circuit">Niti Valley Circuit (6N/7D) [Upcoming]</option>
              </optgroup>
            </select>
          </div>

          {/* FIELD 3 & 4: Preferred Month & Base City */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-serif text-sm font-bold text-[#2A2118] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#B45309]" />
                <span>3. Preferred Month / Travel Window</span>
              </label>
              <input
                type="text"
                name="preferredDates"
                placeholder="e.g. June 2027 / Late October"
                required
                className="w-full bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309]"
              />
            </div>

            <div className="space-y-2">
              <label className="font-serif text-sm font-bold text-[#2A2118] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#B45309]" />
                <span>4. Group Origin City</span>
              </label>
              <input
                type="text"
                name="baseCity"
                placeholder="e.g. New Delhi / Bengaluru / Mumbai / Pune"
                required
                className="w-full bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309]"
              />
            </div>
          </div>

          {/* FIELD 5: Lead Booker Contact Info */}
          <div className="space-y-4 pt-4 border-t border-[#2A2118]/10">
            <h3 className="font-serif text-base font-bold text-[#2A2118]">
              5. Lead Booker Information (The Group Organiser)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                name="leadName"
                placeholder="Full Name *"
                required
                className="bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309]"
              />
              <input
                type="tel"
                name="leadPhone"
                placeholder="WhatsApp Phone Number *"
                required
                className="bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309]"
              />
              <input
                type="email"
                name="leadEmail"
                placeholder="Email Address *"
                required
                className="bg-white border border-[#2A2118]/20 rounded-xl px-4 py-3 text-xs text-[#2A2118] focus:outline-none focus:border-[#B45309]"
              />
            </div>
          </div>

          {/* DPDP Act 2023 Consent Checkbox (FR-DOC-03) */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F4EFEA] border border-[#1F5C4B]/20">
            <input
              type="checkbox"
              id="dpdpConsent"
              name="dpdpConsent"
              required
              className="mt-1 rounded bg-white border-[#2A2118]/30 text-[#1F5C4B] focus:ring-0"
            />
            <label htmlFor="dpdpConsent" className="text-xs text-[#57493B] cursor-pointer leading-relaxed">
              <strong className="text-[#2A2118] flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#1F5C4B]" /> DPDP Act 2023 Consent:
              </strong>{' '}
              I consent to ShaSha Journeys collecting my contact and group travel details strictly for issuing customized quotes and processing required mountain inner-line permits (`FR-095`).
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm py-4 rounded-xl shadow-md hover-lift transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Submit Group Request for Custom Quote</span>
          </button>
        </form>
      )}
    </div>
  );
}
