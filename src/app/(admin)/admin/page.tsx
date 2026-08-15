'use client';

import { useState } from 'react';
import { computePrice, evaluateMargin, CostComponents, PricingConfig, VehicleTier, FullPricing } from '@/modules/pricing/engine';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Calculator,
  Users,
  Truck,
  Inbox,
  FileText,
  Home,
  Compass,
  DollarSign,
  Car,
  ShieldCheck,
  RefreshCw,
  Plus,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'calculator' | 'vendors' | 'recce' | 'homestays' | 'enquiries'>('calculator');

  // --- TOOL 1: COSTING CALCULATOR STATE ---
  const [selectedCluster, setSelectedCluster] = useState<string>('banjar');
  const [groupSize, setGroupSize] = useState<number>(4);
  const [days, setDays] = useState<number>(5);
  const [marginBasis, setMarginBasis] = useState<'on_cost' | 'on_sell'>('on_cost');
  const [marginRate, setMarginRate] = useState<number>(0.25);
  const [homestayOwned, setHomestayOwned] = useState<boolean>(true); // Jibhi default
  const [homestayMarginalCost, setHomestayMarginalCost] = useState<number>(700);

  // Sample cost models per cluster
  const costModels: Record<string, CostComponents> = {
    banjar: {
      vehicleDayRate: 3500, // Sedan / Innova mix
      stayCostPPNight: 1600,
      mealsCostPPNight: 800,
      permitCostPP: 0,
      guideCostFlat: 5000,
      miscCostFlat: 2000,
      activityCostPP: 600,
      homestayOwned: homestayOwned,
      homestayMarginalCostPPNight: homestayMarginalCost,
    },
    spiti: {
      vehicleDayRate: 4800,
      stayCostPPNight: 1800,
      mealsCostPPNight: 900,
      permitCostPP: 400,
      guideCostFlat: 7500,
      miscCostFlat: 3000,
      activityCostPP: 1200,
      homestayOwned: false,
    },
    ladakh: {
      vehicleDayRate: 5200,
      stayCostPPNight: 2200,
      mealsCostPPNight: 1000,
      permitCostPP: 600,
      guideCostFlat: 9000,
      miscCostFlat: 4000,
      activityCostPP: 1500,
      homestayOwned: false,
    },
    kumaon: {
      vehicleDayRate: 4200,
      stayCostPPNight: 1500,
      mealsCostPPNight: 800,
      permitCostPP: 800,
      guideCostFlat: 8000,
      miscCostFlat: 3500,
      activityCostPP: 1000,
      homestayOwned: false,
    },
  };

  const currentCostModel = {
    ...costModels[selectedCluster],
    homestayOwned: selectedCluster === 'banjar' ? homestayOwned : false,
    homestayMarginalCostPPNight: homestayMarginalCost,
  };

  const pricingConfig: PricingConfig = {
    marginBasis,
    marginRate,
    gstRate: 0.05,
    marginFloorWarn: 15.0,
    marginFloorBlock: 12.0,
    advancePct: 0.40,
  };

  const fullPricing: FullPricing = computePrice({
    cost: currentCostModel,
    config: pricingConfig,
    days,
    groupSize,
  });

  const marginEval = evaluateMargin(fullPricing.totalWithGst / groupSize, fullPricing._costPerPax, pricingConfig);

  // --- TOOL 2: VENDOR & VEHICLE TRACKER DATA ---
  const vendors = [
    { id: 'v-1', name: 'Manali Taxi Union / Rakesh Sharma', type: 'Driver-Owner', region: 'Ladakh/Zanskar', seatingCapacity: 6, contact: '+91 98160 12345', lastVerified: '2026-08-01' },
    { id: 'v-2', name: 'Dharchula Local Handlers / Vikram Chand', type: 'Ground Handler', region: 'Kumaon (Adi Kailash)', seatingCapacity: 7, contact: '+91 94120 67890', lastVerified: '2026-07-20' },
    { id: 'v-3', name: 'Aut Transport Cooperative', type: 'Driver-Owner', region: 'Banjar Valley', seatingCapacity: 4, contact: '+91 98050 34567', lastVerified: '2026-08-10' },
  ];

  const permits = [
    { id: 'p-1', journey: 'Manali–Zanskar–Leh', type: 'Ladakh ILP + PAP', authority: 'Leh DC Office / Kargil SDM', costPP: 600, lastVerified: '2026-05-15', isStale: true },
    { id: 'p-2', journey: 'Adi Kailash & Om Parvat', type: 'Pithoragarh DM Inner Line', authority: 'Pithoragarh DM Office', costPP: 800, lastVerified: '2026-07-01', isStale: false },
    { id: 'p-3', journey: 'Niti Valley Circuit', type: 'Joshimath SDM Permit', authority: 'Joshimath SDM Office', costPP: 500, lastVerified: '2026-07-10', isStale: false },
  ];

  // --- TOOL 3: RECCE BUDGET TRACKER DATA ---
  const recceBudgets = [
    { region: 'Ladakh & Zanskar Recce', status: 'Pending Recce', minBudget: 180000, maxBudget: 250000, actual: 0, notes: 'Ground truth rate locking for CB1 cost sheet' },
    { region: 'Adi Kailash & Darma Valley Recce', status: 'In Progress', minBudget: 140000, maxBudget: 200000, actual: 85000, notes: 'Homestay contract verification in Gunji & Nabidhang' },
    { region: 'Niti Valley Recce', status: 'Completed', minBudget: 100000, maxBudget: 180000, actual: 125000, notes: 'Verified SDM permit turnaround & homestay alternates' },
  ];

  // --- TOOL 4: HOMESTAY ALTERNATES REGISTER DATA ---
  const homestayAlternates = [
    { village: 'Photoksar (Zanskar)', primary: 'Dolma Homestay (Capacity 6)', alternate: 'Stanzin Guesthouse (Capacity 4)', status: 'Verified' },
    { village: 'Lingshed (Zanskar)', primary: 'Lingshed Monastery Homestay (Capacity 8)', alternate: 'Tashi Village House (Capacity 5)', status: 'Verified' },
    { village: 'Gunji (Adi Kailash)', primary: 'Kumaon Mandal Vikas Nigam / Homestay A', alternate: 'Border Homestay B (Capacity 6)', status: 'Capacity Tight' },
    { village: 'Shangarh (Banjar)', primary: 'Shangarh Meadow Homestay', alternate: 'Sainj Forest Lodge', status: 'ShaSha Network' },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <Compass className="w-4 h-4 text-orange-500" />
            <span>ShaSha Operator Console · Abhishek Saha</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-amber-100 mt-1">Internal Operating Tools</h1>
        </div>

        <div className="flex items-center gap-3">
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
            <span>Permit Staleness Alert (&gt;90 Days — FR-DOC-04)</span>
          </div>
          <p className="text-amber-200/70 leading-relaxed">
            Zanskar Protected Area Permits (PAP) rules require re-verification before quoting foreign national groups.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-orange-950/40 border border-orange-500/30 text-orange-200 text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold text-orange-400">
            <ShieldAlert className="w-4 h-4 text-orange-400" />
            <span>Single-Homestay Capacity Check (FR-TLS-04)</span>
          </div>
          <p className="text-orange-200/70 leading-relaxed">
            Photoksar & Lingshed villages have 1 primary homestay each. Check homestay alternates register before confirming departure.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-amber-500/10 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
            activeTab === 'calculator'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
              : 'glass-panel text-amber-200 hover:bg-slate-900 border-amber-500/20'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>1. Quoting Calculator (FR-TLS-01)</span>
        </button>

        <button
          onClick={() => setActiveTab('vendors')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
            activeTab === 'vendors'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
              : 'glass-panel text-amber-200 hover:bg-slate-900 border-amber-500/20'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>2. Vendors & Seating Capacity (V1)</span>
        </button>

        <button
          onClick={() => setActiveTab('recce')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
            activeTab === 'recce'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
              : 'glass-panel text-amber-200 hover:bg-slate-900 border-amber-500/20'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>3. Recce Budget Tracker (FR-TLS-03)</span>
        </button>

        <button
          onClick={() => setActiveTab('homestays')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
            activeTab === 'homestays'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
              : 'glass-panel text-amber-200 hover:bg-slate-900 border-amber-500/20'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>4. Homestay Alternates (FR-TLS-04)</span>
        </button>
      </div>

      {/* TAB 1: UNIFIED COSTING CALCULATOR */}
      {activeTab === 'calculator' && (
        <div className="glass-panel p-8 rounded-3xl space-y-8 border border-amber-500/20 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-amber-500/10 pb-4 gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-orange-400" />
              <h2 className="font-serif text-xl font-bold text-amber-100">Live Quoting & Margin Engine (TAD v1.1)</h2>
            </div>
            <span className="text-xs font-mono text-amber-400 bg-amber-950 px-3 py-1 rounded border border-amber-500/20">
              FR-PRC-08: Pure Deterministic Model
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="space-y-6 lg:col-span-1">
              <div className="space-y-2">
                <label className="text-xs font-mono text-amber-200 font-bold block">
                  Select Regional Cluster / Product:
                </label>
                <select
                  value={selectedCluster}
                  onChange={(e) => setSelectedCluster(e.target.value)}
                  className="w-full bg-slate-900 border border-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-amber-100 focus:outline-none"
                >
                  <option value="banjar">Banjar Valley (Jibhi Base — Launch First)</option>
                  <option value="spiti">Spiti Valley (Chandigarh Base)</option>
                  <option value="ladakh">Ladakh & Zanskar (Manali/Leh Base)</option>
                  <option value="kumaon">Kumaon–Garhwal (Haldwani Base)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-amber-200 font-bold block">
                  Group Size (2–8 Pax):
                </label>
                <div className="grid grid-cols-7 gap-1.5">
                  {[2, 3, 4, 5, 6, 7, 8].map((size) => (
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
                  Margin Basis & Rate:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => { setMarginBasis('on_cost'); setMarginRate(0.25); }}
                    className={`py-2 rounded-lg font-mono text-xs border ${
                      marginBasis === 'on_cost'
                        ? 'bg-amber-700 text-white border-amber-400 font-bold'
                        : 'bg-slate-900 text-amber-200 border-amber-500/20'
                    }`}
                  >
                    25% On Cost
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMarginBasis('on_sell'); setMarginRate(0.20); }}
                    className={`py-2 rounded-lg font-mono text-xs border ${
                      marginBasis === 'on_sell'
                        ? 'bg-amber-700 text-white border-amber-400 font-bold'
                        : 'bg-slate-900 text-amber-200 border-amber-500/20'
                    }`}
                  >
                    20% On Sell
                  </button>
                </div>
              </div>

              {selectedCluster === 'banjar' && (
                <div className="p-4 rounded-xl bg-orange-950/40 border border-orange-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-orange-300">ShaSha Owned Jibhi Property (FR-PRC-04)</span>
                    <input
                      type="checkbox"
                      checked={homestayOwned}
                      onChange={(e) => setHomestayOwned(e.target.checked)}
                      className="rounded bg-slate-950 text-orange-500"
                    />
                  </div>
                  {homestayOwned && (
                    <div className="space-y-1">
                      <label className="text-[11px] text-amber-200/70 font-mono block">Marginal Bed Cost / PP / Night (₹):</label>
                      <input
                        type="number"
                        value={homestayMarginalCost}
                        onChange={(e) => setHomestayMarginalCost(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-amber-500/30 rounded-lg px-3 py-1.5 font-mono text-xs text-amber-100"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-4 lg:col-span-1 glass-panel p-6 rounded-2xl border border-amber-500/15 text-xs font-mono">
              <h3 className="font-bold text-amber-200 border-b border-amber-500/10 pb-2">Cost & Vehicle Breakdown</h3>

              <div className="flex justify-between py-1">
                <span className="text-amber-200/60">Vehicle Tier / Count:</span>
                <span className="font-bold text-amber-100">{fullPricing.vehicleTier.toUpperCase()} ({fullPricing.vehicleCount} Veh)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-amber-200/60">Nominal Cost / Pax:</span>
                <span>₹{fullPricing._costPerPax.toLocaleString('en-IN')}</span>
              </div>
              {homestayOwned && selectedCluster === 'banjar' && (
                <div className="flex justify-between py-1 text-emerald-400 font-bold">
                  <span>True Cost / Pax (Marginal):</span>
                  <span>₹{fullPricing._trueCostPerPax.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-t border-amber-500/10 text-amber-100">
                <span>Base Sell Price / Pax:</span>
                <span className="font-bold">₹{fullPricing.perPersonSell.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-amber-200/80">
                <span>+ 5% GST / Group:</span>
                <span>₹{fullPricing.gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2 border-t border-amber-500/10 text-amber-100 font-bold text-sm">
                <span>Total Group With GST:</span>
                <span className="text-orange-400">₹{fullPricing.totalWithGst.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-amber-300">
                <span>40% Advance Due:</span>
                <span className="font-bold">₹{fullPricing.advanceDue.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Margin Status Indicator & Action */}
            <div className="space-y-6 lg:col-span-1 flex flex-col justify-between glass-panel p-6 rounded-2xl border border-amber-500/20 bg-slate-900/60">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-mono text-amber-400">Derived Gross Margin</span>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-4xl font-bold font-mono text-amber-50">{fullPricing._margin}%</span>
                    {homestayOwned && selectedCluster === 'banjar' && (
                      <span className="block text-xs font-mono text-emerald-400 font-bold">True GM: {fullPricing._trueMargin}%</span>
                    )}
                  </div>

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
                    ? 'FR-034 Enforcement: Hard-blocked because derived margin is below the 12% floor.'
                    : marginEval.hasWarning
                    ? 'FR-033 Warning: Derived margin is below 15%. Exercise caution.'
                    : 'Margin is healthy and satisfies commercial guidelines.'}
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
                <span>Generate Client Quote PDF (Sell Only)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VENDORS & SEATING CAPACITY (V1) */}
      {activeTab === 'vendors' && (
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 space-y-4">
            <h2 className="font-serif text-xl font-bold text-amber-100">Partner Drivers & Vehicle Seating Capacity (V1)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {vendors.map((v) => (
                <div key={v.id} className="p-4 rounded-xl bg-slate-900 border border-amber-500/15 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-100">{v.name}</span>
                    <span className="text-[10px] text-orange-400 bg-amber-950 px-2 py-0.5 rounded">{v.type}</span>
                  </div>
                  <div className="text-amber-200/60">Region: {v.region}</div>
                  <div className="text-amber-300 font-bold">Registered Capacity: {v.seatingCapacity} Seats</div>
                  <div className="text-amber-200/50">Contact: {v.contact}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 space-y-4">
            <h2 className="font-serif text-xl font-bold text-amber-100">Permits & Freshness Register (FR-DOC-04)</h2>
            <div className="space-y-3">
              {permits.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-slate-900 border border-amber-500/15 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="font-bold text-amber-100 block">{p.journey}</span>
                    <span className="text-amber-200/60">{p.type} · Authority: {p.authority}</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-amber-300">₹{p.costPP} / pax</span>
                    <span className={`text-[10px] ${p.isStale ? 'text-red-400 font-bold' : 'text-emerald-400'}`}>
                      {p.isStale ? '⚠️ Stale (>90 Days)' : `Verified: ${p.lastVerified}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RECCE BUDGET TRACKER */}
      {activeTab === 'recce' && (
        <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 space-y-6">
          <h2 className="font-serif text-xl font-bold text-amber-100">Recce Budget Tracker (FR-TLS-03)</h2>
          <div className="space-y-4">
            {recceBudgets.map((b, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-900 border border-amber-500/15 space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-100 text-sm">{b.region}</span>
                  <span className="px-2.5 py-1 rounded bg-amber-950 text-amber-400 font-bold text-[10px]">{b.status}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-amber-500/10 pt-2">
                  <div>Planned Budget: ₹{(b.minBudget / 1000).toFixed(0)}k – ₹{(b.maxBudget / 1000).toFixed(0)}k</div>
                  <div>Actual Spend: ₹{b.actual.toLocaleString('en-IN')}</div>
                  <div className="text-amber-200/70">{b.notes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: HOMESTAY ALTERNATES REGISTER */}
      {activeTab === 'homestays' && (
        <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 space-y-6">
          <h2 className="font-serif text-xl font-bold text-amber-100">Single-Homestay Village Alternates Register (FR-TLS-04)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {homestayAlternates.map((h, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-900 border border-amber-500/15 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-orange-400">{h.village}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">{h.status}</span>
                </div>
                <div className="text-amber-100">Primary: <strong>{h.primary}</strong></div>
                <div className="text-amber-200/70">Alternate: <strong>{h.alternate}</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
