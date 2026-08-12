import { describe, it, expect } from 'vitest';
import { resolveTier, computeCost, evaluateMargin, GroupSizeError } from '../engine';

describe('Pricing Engine — Tier Resolution & Vehicle Rules', () => {
  it('assigns 1 vehicle (Tier A) for group sizes 4 and 5', () => {
    expect(resolveTier(4)).toEqual({ tier: 'A', vehicleCount: 1 });
    expect(resolveTier(5)).toEqual({ tier: 'A', vehicleCount: 1 });
  });

  it('assigns 2 vehicles (Tier B) for group sizes 6, 7, and 8', () => {
    expect(resolveTier(6)).toEqual({ tier: 'B', vehicleCount: 2 });
    expect(resolveTier(7)).toEqual({ tier: 'B', vehicleCount: 2 });
    expect(resolveTier(8)).toEqual({ tier: 'B', vehicleCount: 2 });
  });

  it('rejects group sizes under 4 or over 8 with GroupSizeError', () => {
    expect(() => resolveTier(3)).toThrow(GroupSizeError);
    expect(() => resolveTier(9)).toThrow(GroupSizeError);
    expect(() => resolveTier(1)).toThrow(GroupSizeError);
  });
});

describe('Pricing Engine — Margin Floor Evaluation', () => {
  const cfg = { gstRate: 5, marginFloorWarn: 15, marginFloorBlock: 12 };

  it('approves (OK) list prices yielding >= 15% margin', () => {
    const res = evaluateMargin(40000, 28000, cfg);
    expect(res.status).toBe('OK');
    expect(res.isBlocked).toBe(false);
  });

  it('warns (WARN) when margin is between 12% and 15%', () => {
    // basePrice = 33000 / 1.05 = 31428.57; cost = 27000; margin ~ 14.0%
    const res = evaluateMargin(33000, 27000, cfg);
    expect(res.status).toBe('WARN');
    expect(res.hasWarning).toBe(true);
    expect(res.isBlocked).toBe(false);
  });

  it('hard-blocks (BLOCKED) when margin drops below 12%', () => {
    // basePrice = 29050 / 1.05 = 27666.67; cost = 26000; margin ~ 6%
    const res = evaluateMargin(29050, 26000, cfg);
    expect(res.status).toBe('BLOCKED');
    expect(res.isBlocked).toBe(true);
  });
});
