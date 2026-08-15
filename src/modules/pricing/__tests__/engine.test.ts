import { describe, it, expect } from 'vitest';
import {
  resolveVehicleTier,
  computePrice,
  toPublicQuote,
  evaluateMargin,
  GroupSizeError,
  CostComponents,
  PricingConfig,
} from '../engine';

describe('Pricing Engine — Vehicle Tier Resolution (PRD v1.1 / TAD v1.1)', () => {
  it('assigns Sedan (1 vehicle) for group sizes 2 and 3', () => {
    expect(resolveVehicleTier(2)).toEqual({ vehicleTier: 'sedan', vehicleCount: 1 });
    expect(resolveVehicleTier(3)).toEqual({ vehicleTier: 'sedan', vehicleCount: 1 });
  });

  it('assigns Single SUV (1 vehicle) for group sizes 4, 5, and 6', () => {
    expect(resolveVehicleTier(4)).toEqual({ vehicleTier: 'suv_single', vehicleCount: 1 });
    expect(resolveVehicleTier(5)).toEqual({ vehicleTier: 'suv_single', vehicleCount: 1 });
    expect(resolveVehicleTier(6)).toEqual({ vehicleTier: 'suv_single', vehicleCount: 1 });
  });

  it('assigns Double SUV (2 vehicles) for group sizes 7 and 8', () => {
    expect(resolveVehicleTier(7)).toEqual({ vehicleTier: 'suv_double', vehicleCount: 2 });
    expect(resolveVehicleTier(8)).toEqual({ vehicleTier: 'suv_double', vehicleCount: 2 });
  });

  it('rejects group sizes under 2 or over 8 with GroupSizeError', () => {
    expect(() => resolveVehicleTier(1)).toThrow(GroupSizeError);
    expect(() => resolveVehicleTier(9)).toThrow(GroupSizeError);
    expect(() => resolveVehicleTier(0)).toThrow(GroupSizeError);
  });
});

describe('Pricing Engine — Full Pricing & Margin Basis Computation', () => {
  const sampleCost: CostComponents = {
    vehicleDayRate: 4000,
    stayCostPPNight: 1500,
    mealsCostPPNight: 800,
    permitCostPP: 500,
    guideCostFlat: 6000,
    miscCostFlat: 2000,
    activityCostPP: 1000,
    homestayOwned: false,
  };

  const sampleConfigOnCost: PricingConfig = {
    marginBasis: 'on_cost',
    marginRate: 0.25,
    gstRate: 0.05,
    marginFloorWarn: 15.0,
    marginFloorBlock: 12.0,
    advancePct: 0.40,
  };

  const sampleConfigOnSell: PricingConfig = {
    marginBasis: 'on_sell',
    marginRate: 0.20,
    gstRate: 0.05,
    marginFloorWarn: 15.0,
    marginFloorBlock: 12.0,
    advancePct: 0.40,
  };

  it('computes deterministic pricing with on_cost margin', () => {
    const res = computePrice({
      cost: sampleCost,
      config: sampleConfigOnCost,
      days: 5,
      groupSize: 4,
    });

    expect(res.vehicleTier).toBe('suv_single');
    expect(res.vehicleCount).toBe(1);
    expect(res._costPerPax).toBeGreaterThan(0);
    expect(res.perPersonSell).toBeGreaterThan(res._costPerPax);
    expect(res.gstAmount).toBe(Math.round(res.groupTotalSell * 0.05));
    expect(res.advanceDue).toBe(Math.round(res.totalWithGst * 0.40));
    expect(res.tierTable.length).toBe(4);
  });

  it('computes pricing with on_sell margin convention', () => {
    const res = computePrice({
      cost: sampleCost,
      config: sampleConfigOnSell,
      days: 5,
      groupSize: 4,
    });

    expect(res.perPersonSell).toBe(Math.round(res._costPerPax / 0.80));
  });

  it('handles owned homestay marginal economics (Jibhi FR-PRC-04)', () => {
    const ownedCost: CostComponents = {
      ...sampleCost,
      homestayOwned: true,
      homestayMarginalCostPPNight: 700, // True cost is 700 vs 1500 market stay rate
    };

    const res = computePrice({
      cost: ownedCost,
      config: sampleConfigOnCost,
      days: 5,
      groupSize: 4,
    });

    expect(res._trueCostPerPax).toBeLessThan(res._costPerPax);
    expect(res._trueMargin).toBeGreaterThan(res._margin);
  });

  it('strips all confidential _ fields when converting to public quote (NFR-SEC-01)', () => {
    const full = computePrice({
      cost: sampleCost,
      config: sampleConfigOnCost,
      days: 5,
      groupSize: 4,
    });

    const pub = toPublicQuote(full);
    const keys = Object.keys(pub);

    expect(keys).not.toContain('_costPerPax');
    expect(keys).not.toContain('_trueCostPerPax');
    expect(keys).not.toContain('_costTotal');
    expect(keys).not.toContain('_margin');
    expect(keys).not.toContain('_trueMargin');

    const json = JSON.stringify(pub);
    expect(json).not.toContain('_cost');
    expect(json).not.toContain('_margin');
  });
});

describe('Pricing Engine — Margin Floor Evaluation', () => {
  const cfg: PricingConfig = {
    marginBasis: 'on_cost',
    marginRate: 0.25,
    gstRate: 0.05,
    marginFloorWarn: 15.0,
    marginFloorBlock: 12.0,
    advancePct: 0.40,
  };

  it('approves (OK) list prices yielding >= 15% margin', () => {
    const res = evaluateMargin(40000, 28000, cfg);
    expect(res.status).toBe('OK');
    expect(res.isBlocked).toBe(false);
  });

  it('warns (WARN) when margin is between 12% and 15%', () => {
    const res = evaluateMargin(33000, 27000, cfg);
    expect(res.status).toBe('WARN');
    expect(res.hasWarning).toBe(true);
    expect(res.isBlocked).toBe(false);
  });

  it('hard-blocks (BLOCKED) when margin drops below 12%', () => {
    const res = evaluateMargin(29050, 26000, cfg);
    expect(res.status).toBe('BLOCKED');
    expect(res.isBlocked).toBe(true);
  });
});
