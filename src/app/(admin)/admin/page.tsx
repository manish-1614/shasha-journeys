'use client';

import { useState } from 'react';
import { evaluateMargin, computeCost, CostModel } from '@/modules/pricing/engine';
import { ShieldAlert, AlertTriangle, CheckCircle2, Lock, Calculator, Users, Truck, Inbox, FileText } from 'lucide-react';

export default function AdminDashboardPage() {
  const [groupSize, setGroupSize] = useState<number>(6);
  const [listPrice, setListPrice] = useState<number>(43700);
  const [days, setDays] = useState<number>(7);

  // Mock cost model for Niti Valley / Leh Circuit Short
  const sampleModel: CostModel = {
    vehicleDayRate: 4500,
    bufferPct: 17.5,
    components: [
      { label: 'Accommodation & Meals', basis: 'per_pax', amount: 1800, perDay: true },
      { label: 'Inner Line Permits', basis: 'per_pax', amount: 800, perDay: false },
      { label: 'Trip Lead Fee', basis: 'group_fixed', amount: 1200, perDay: true },
      { label: 'Medical Oxygen', basis: 'group_fixed', amount: 2500, perDay: false },
    ],
  };

  const costBreakdown = computeCost(sampleModel, days, groupSize);
  const marginEval = evaluateMargin(listPrice, costBreakdown.costPerPax);

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/10 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-amber-100">Operator Dashboard</h1>
          <p className="text-xs text-amber-200/60 font-mono">Quoting Calculator · Margin Controls · Operational Risk Monitoring</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono bg-amber-950 px-3 py-1.5 rounded border border-amber-500/20 text-amber-300">
            Target Season: 2027
          </span>
        </div>
      </div>

      {/* Operational Risk Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Permit Staleness Alert (&gt;90 Days)</span>
          </div>
          <p className="text-amber-200/70 leading-relaxed">
            Zanskar Protected Area Permits (PAP) rules require re-verification before quoting foreign national groups.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-orange-950/40 border border-orange-500/30 text-orange-200 text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold text-orange-400">
            <ShieldAlert className="w-4 h-4 text-orange-400" />
            <span>Single-Homestay Capacity Check (FR-126)</span>
          </div>
          <p className="text-orange-200/70 leading-relaxed">
            Photoksar & Lingshed villages have 1 primary homestay each. Check homestay alternates register before confirming departure.
          </p>
        </div>
      </div>

      {/* Interactive Quoting Calculator & Margin Gate */}
      <div className="glass-panel p-8 rounded-3xl space-y-8 border border-amber-500/20 shadow-2xl">
        <div className="flex items-center justify-between border-b border-amber-500/10 pb-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-orange-400" />
            <h2 className="font-serif text-xl font-bold text-amber-100">Live Quoting & Margin Engine</h2>
          </div>
          <span className="text-xs font-mono text-amber-400 bg-amber-950 px-3 py-1 rounded border border-amber-500/20">
            FR-030: Manual List Price Authoritative
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Form */}
          <div className="space-y-6 lg:col-span-1">
            <div className="space-y-2">
              <label className="text-xs font-mono text-amber-200 font-bold block">
                Group Size (Pax):
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[4, 5, 6, 7, 8].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setGroupSize(size)}
                    className={`py-2 rounded-lg font-mono text-xs font-bold border ${
                      groupSize === size
                        ? 'bg-orange-600 border-orange-400 text-white'
                        : 'bg-slate-900 border-amber-500/20 text-amber-200 hover:bg-slate-800'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-amber-200 font-bold block">
                Manual List Price / Pax (₹):
              </label>
              <input
                type="number"
                value={listPrice}
                onChange={(e) => setListPrice(Number(e.target.value))}
                className="w-full bg-slate-900 border border-amber-500/30 rounded-xl px-4 py-2.5 font-mono text-base font-bold text-amber-100 focus:outline-none focus:border-amber-400"
              />
              <p className="text-[10px] text-amber-200/50 font-mono">
                At 20% target GM: ₹{marginEval.costPlusSuggestion.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Breakdown & Engine Calculations */}
          <div className="space-y-4 lg:col-span-1 glass-panel p-6 rounded-2xl border border-amber-500/15 text-xs font-mono">
            <h3 className="font-bold text-amber-200 border-b border-amber-500/10 pb-2">Cost Model Breakdown</h3>
            <div className="flex justify-between py-1">
              <span className="text-amber-200/60">Tier / Vehicles:</span>
              <span className="font-bold text-amber-100">Tier {costBreakdown.tier} ({costBreakdown.vehicleCount} Vehicle{costBreakdown.vehicleCount > 1 ? 's' : ''})</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-amber-200/60">Per-Pax Components:</span>
              <span>₹{costBreakdown.perPaxTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-amber-200/60">Group-Fixed / Pax:</span>
              <span>₹{Math.round(costBreakdown.groupFixedTotal / groupSize).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-2 border-t border-amber-500/10 text-amber-100 font-bold">
              <span>Computed Cost / Pax:</span>
              <span>₹{Math.round(costBreakdown.costPerPax).toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Margin Status Indicator & Action */}
          <div className="space-y-6 lg:col-span-1 flex flex-col justify-between glass-panel p-6 rounded-2xl border border-amber-500/20 bg-slate-900/60">
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono text-amber-400">Derived Gross Margin</span>
              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold font-mono text-amber-50">{marginEval.margin}%</span>
                
                {/* Margin Badge */}
                {marginEval.status === 'OK' && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                    ✅ OK (&ge;15%)
                  </span>
                )}
                {marginEval.status === 'WARN' && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-amber-950 text-amber-400 border border-amber-500/30">
                    ⚠️ WARN (&lt;15%)
                  </span>
                )}
                {marginEval.status === 'BLOCKED' && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-red-950 text-red-400 border border-red-500/30">
                    🔴 BLOCKED (&lt;12%)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-amber-200/60 leading-snug">
                {marginEval.isBlocked
                  ? 'FR-034 Enforcement: Quote issuance is hard-blocked because derived margin is below the 12% stop-loss floor.'
                  : marginEval.hasWarning
                  ? 'FR-033 Warning: Derived margin is below 15%. Exercise caution before issuing quote.'
                  : 'Margin is healthy and satisfies gross margin guidelines.'}
              </p>
            </div>

            <button
              disabled={marginEval.isBlocked}
              className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 ${
                marginEval.isBlocked
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{marginEval.isBlocked ? 'Quote Issuance Blocked' : 'Generate & Issue Quote PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
