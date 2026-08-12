// lib/db/publicRepo.ts — Cost-blind repository for public routes

export type PublicPackage = {
  id: string;
  name: string;
  slug: string;
  vertical: 'Ladakh & Zanskar' | 'Kumaon–Garhwal';
  nights: number;
  days: number;
  baseCity: string;
  endCity: string;
  difficulty: 'comfort' | 'explorer' | 'deep';
  status: 'published' | 'recce_blocked' | 'draft';
  displayPriceFrom: number; // GST-inclusive
  summary: string;
  seoTitle: string;
  seoDescription: string;
  operatingMonths: string;
};

export type ItineraryDay = {
  dayNumber: number;
  title: string;
  narrative: string;
  overnightAt: string;
  altitudeM: number;
  driveHours: number;
  mealsIncluded: { breakfast: boolean; lunch: boolean; dinner: boolean };
};

// Standard product line as per PRD Appendix B
export const MOCK_PUBLIC_PACKAGES: PublicPackage[] = [
  {
    id: 'pkg-1',
    name: 'Manali–Zanskar–Manali',
    slug: 'manali-zanskar-manali',
    vertical: 'Ladakh & Zanskar',
    nights: 5,
    days: 6,
    baseCity: 'Manali',
    endCity: 'Manali',
    difficulty: 'comfort',
    status: 'published',
    displayPriceFrom: 32500,
    summary: 'Offbeat Zanskar expedition crossing Shinkula Pass to Padum and back.',
    seoTitle: 'Manali Zanskar Tour Package — Private Small Group | ShaSha Journeys',
    seoDescription: '6-day private Himalayan journey across Shinkula Pass to Zanskar Valley. Custom departures for 4–8 pax in private Innovas.',
    operatingMonths: 'June – October',
  },
  {
    id: 'pkg-2',
    name: 'Manali–Zanskar–Leh (via Kargil)',
    slug: 'manali-zanskar-leh-kargil',
    vertical: 'Ladakh & Zanskar',
    nights: 7,
    days: 8,
    baseCity: 'Manali',
    endCity: 'Leh',
    difficulty: 'explorer',
    status: 'published',
    displayPriceFrom: 35200,
    summary: 'Traverse the entire Zanskar corridor from Manali to Padum, Kargil, and Leh.',
    seoTitle: 'Manali to Zanskar & Leh Expedition | ShaSha Journeys',
    seoDescription: '8-day transverse journey from Manali through Zanskar Valley to Leh via Kargil.',
    operatingMonths: 'June – October',
  },
  {
    id: 'pkg-6',
    name: 'Leh Circuit — Short',
    slug: 'leh-circuit-short',
    vertical: 'Ladakh & Zanskar',
    nights: 6,
    days: 7,
    baseCity: 'Leh',
    endCity: 'Leh',
    difficulty: 'comfort',
    status: 'published',
    displayPriceFrom: 30500,
    summary: 'Acclimatised Leh exploration covering Nubra Valley, Pangong Tso, and Hemis Monastery.',
    seoTitle: 'Leh Circuit Short 7 Days — Private Group Trip | ShaSha Journeys',
    seoDescription: 'Essential Ladakh highlights for private groups of 4–8. Nubra Valley, Pangong, and high Himalayan passes.',
    operatingMonths: 'May – October',
  },
  {
    id: 'pkg-8',
    name: 'Adi Kailash — Munsiyari Circuit',
    slug: 'adi-kailash-munsiyari',
    vertical: 'Kumaon–Garhwal',
    nights: 9,
    days: 10,
    baseCity: 'Haldwani',
    endCity: 'Haldwani',
    difficulty: 'explorer',
    status: 'published',
    displayPriceFrom: 55250,
    summary: 'Sacred Kumaon pilgrimage to Adi Kailash, Om Parvat, and the high meadows of Munsiyari.',
    seoTitle: 'Adi Kailash & Munsiyari Tour Package | ShaSha Journeys',
    seoDescription: '10-day Kumaon expedition to Holy Adi Kailash and Om Parvat with private vehicle support.',
    operatingMonths: 'May – June, Sept – Nov',
  },
  {
    id: 'pkg-9',
    name: 'Adi Kailash — Darma Valley',
    slug: 'adi-kailash-darma-valley',
    vertical: 'Kumaon–Garhwal',
    nights: 9,
    days: 10,
    baseCity: 'Haldwani',
    endCity: 'Haldwani',
    difficulty: 'deep',
    status: 'published',
    displayPriceFrom: 53750,
    summary: 'Deep valley trek and road trip into Darma Valley, Panchachuli base, and Adi Kailash.',
    seoTitle: 'Adi Kailash & Darma Valley Journey | ShaSha Journeys',
    seoDescription: 'Off-grid 10-day trip through Kumaons Darma Valley, Panchachuli view points, and sacred peaks.',
    operatingMonths: 'May – June, Sept – Oct',
  },
  {
    id: 'pkg-3',
    name: 'Manali–Zanskar–Leh (Singge La)',
    slug: 'manali-zanskar-leh-singge-la',
    vertical: 'Ladakh & Zanskar',
    nights: 7,
    days: 8,
    baseCity: 'Manali',
    endCity: 'Leh',
    difficulty: 'deep',
    status: 'recce_blocked', // FR-003: Must return 404 publicly
    displayPriceFrom: 38900,
    summary: 'High pass traverse over Singge La and Tso Marpo.',
    seoTitle: 'Singge La Zanskar Route | ShaSha Journeys',
    seoDescription: 'Recce blocked route.',
    operatingMonths: 'July – September',
  }
];

export const publicRepo = {
  /**
   * Retrieves all published packages. Recce-blocked and draft status are filtered out.
   */
  async listPackages(): Promise<PublicPackage[]> {
    return MOCK_PUBLIC_PACKAGES.filter((p) => p.status === 'published');
  },

  /**
   * Retrieves a single published package by slug. Returns null if recce_blocked or draft.
   */
  async getPackage(slug: string): Promise<PublicPackage | null> {
    const pkg = MOCK_PUBLIC_PACKAGES.find((p) => p.slug === slug);
    if (!pkg || pkg.status !== 'published') {
      return null;
    }
    return pkg;
  },

  /**
   * Retrieves itinerary day breakdowns for a published package.
   */
  async getItineraryDays(slug: string): Promise<ItineraryDay[]> {
    return [
      {
        dayNumber: 1,
        title: 'Arrival & Acclimatisation in Base City',
        narrative: 'Rest day to adjust to mountain elevation. Briefing on trip safety and route protocol.',
        overnightAt: 'Hotel / Homestay',
        altitudeM: 2000,
        driveHours: 2.0,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
      {
        dayNumber: 2,
        title: 'High Pass Crossings & Remote Valleys',
        narrative: 'Scenic drive across high Himalayan passes into quiet village homestays.',
        overnightAt: 'Village Homestay',
        altitudeM: 3800,
        driveHours: 5.5,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
      {
        dayNumber: 3,
        title: 'Deep Mountain Circuit & Local Culture',
        narrative: 'Exploration of ancient monasteries, local hosts, and remote mountain viewpoints.',
        overnightAt: 'Traditional Homestay',
        altitudeM: 3500,
        driveHours: 4.0,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
    ];
  },
};
