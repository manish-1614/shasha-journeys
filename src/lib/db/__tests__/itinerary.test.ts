import { describe, it, expect } from 'vitest';
import { publicRepo } from '../publicRepo';

describe('Detailed Itinerary Coverage & Validation Audit', () => {
  it('guarantees every published package returns a complete detailed itinerary matching its specified days count', async () => {
    const packages = await publicRepo.listAllPublicPackages();
    expect(packages.length).toBeGreaterThanOrEqual(8);

    for (const pkg of packages) {
      const days = await publicRepo.getItineraryDays(pkg.slug);
      
      // Check non-empty
      expect(days.length).toBeGreaterThan(0);
      
      // Check 100% day count match
      expect(days.length).toBe(pkg.days);

      // Verify sequential day numbers from 1 to pkg.days
      days.forEach((day, index) => {
        expect(day.dayNumber).toBe(index + 1);
        expect(day.title).toBeTruthy();
        expect(day.title.length).toBeGreaterThan(5);
        expect(day.narrative).toBeTruthy();
        expect(day.narrative.length).toBeGreaterThan(15);
        expect(day.overnightAt).toBeTruthy();
        expect(day.altitudeM).toBeGreaterThan(0);
        expect(day.driveHours).toBeGreaterThanOrEqual(0);
        expect(day.mealsIncluded).toBeDefined();
        expect(typeof day.mealsIncluded.breakfast).toBe('boolean');
        expect(typeof day.mealsIncluded.lunch).toBe('boolean');
        expect(typeof day.mealsIncluded.dinner).toBe('boolean');
      });
    }
  });

  it('guarantees no package returns generic 3-day fallback placeholder data', async () => {
    const packages = await publicRepo.listAllPublicPackages();

    for (const pkg of packages) {
      const days = await publicRepo.getItineraryDays(pkg.slug);
      
      // None of the published packages should have generic placeholder title "High Mountain Pass & Valley Crossing"
      const titles = days.map(d => d.title);
      expect(titles).not.toContain('High Mountain Pass & Valley Crossing');
    }
  });

  it('guarantees zero cost/margin fields exist within itinerary responses', async () => {
    const packages = await publicRepo.listAllPublicPackages();

    for (const pkg of packages) {
      const days = await publicRepo.getItineraryDays(pkg.slug);
      for (const day of days) {
        const keys = Object.keys(day).map(k => k.toLowerCase());
        expect(keys).not.toContain('cost');
        expect(keys).not.toContain('margin');
        expect(keys).not.toContain('price');
        expect(keys).not.toContain('dayrate');
      }
    }
  });
});
