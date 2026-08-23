import { describe, it, expect } from 'vitest';
import { publicRepo } from '../publicRepo';

describe('🔴 Cost Confidentiality Audit (NFR-SEC-01 / PRD v1.1)', () => {
  it('guarantees that listPackages output contains zero cost or margin fields across all clusters', async () => {
    const packages = await publicRepo.listAllPublicPackages();
    const forbiddenKeys = [
      'cost',
      'margin',
      'computedcost',
      'computedmargin',
      'marginalcost',
      'vehicledayrate',
      'bufferpct',
      'supplierbuffer',
      'listprice',
      'dayrate',
      '_costperpax',
      '_truecostperpax',
      '_margin',
      '_truemargin',
      'staycostppnight',
      'mealscostppnight',
    ];

    expect(packages.length).toBeGreaterThanOrEqual(8);

    for (const pkg of packages) {
      const keys = Object.keys(pkg).map(k => k.toLowerCase());
      for (const forbidden of forbiddenKeys) {
        expect(keys).not.toContain(forbidden);
      }
    }
  });

  it('guarantees single getPackage query contains displayPriceFrom and no raw cost structures', async () => {
    const pkg = await publicRepo.getPackage('banjar-valley-circuit');
    expect(pkg).not.toBeNull();

    if (pkg) {
      const keys = Object.keys(pkg);
      expect(keys).toContain('displayPriceFrom');
      expect(keys).not.toContain('computedCost');
      expect(keys).not.toContain('computedMargin');
      expect(keys).not.toContain('vehicleDayRate');
      expect(keys).not.toContain('stayCostPPNight');
    }
  });

  it('guarantees that recce_blocked or draft packages return null on public getPackage route (FR-003)', async () => {
    // Singge La is marked recce_blocked
    const blockedPkg = await publicRepo.getPackage('manali-zanskar-leh-singge-la');
    expect(blockedPkg).toBeNull();
  });
});
