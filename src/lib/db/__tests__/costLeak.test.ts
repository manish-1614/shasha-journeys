import { describe, it, expect } from 'vitest';
import { publicRepo } from '../publicRepo';

describe('🔴 Cost Confidentiality Audit (FR-046 / FR-047)', () => {
  it('guarantees that listPackages output contains zero cost or margin fields', async () => {
    const packages = await publicRepo.listPackages();
    const forbiddenFields = [
      'cost',
      'margin',
      'computed_cost',
      'computed_margin',
      'vehicle_day_rate',
      'buffer_pct',
      'supplier_buffer',
      'list_price',
      'day_rate',
    ];

    expect(packages.length).toBeGreaterThan(0);

    for (const pkg of packages) {
      const json = JSON.stringify(pkg).toLowerCase();
      for (const forbidden of forbiddenFields) {
        expect(json).not.toContain(forbidden);
      }
    }
  });

  it('guarantees that single getPackage query contains only displayPriceFrom and no raw cost structures', async () => {
    const pkg = await publicRepo.getPackage('manali-zanskar-manali');
    expect(pkg).not.toBeNull();
    
    if (pkg) {
      const keys = Object.keys(pkg);
      expect(keys).toContain('displayPriceFrom');
      expect(keys).not.toContain('computedCost');
      expect(keys).not.toContain('computedMargin');
      expect(keys).not.toContain('vehicleDayRate');
    }
  });

  it('guarantees that recce_blocked or draft packages return null on public getPackage route (FR-003)', async () => {
    // Singge La is marked recce_blocked
    const blockedPkg = await publicRepo.getPackage('manali-zanskar-leh-singge-la');
    expect(blockedPkg).toBeNull();
  });
});
