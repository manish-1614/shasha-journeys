// lib/db/publicRepo.ts — Cost-blind repository for public routes (PRD v1.1 / TAD v1.1)

export type ClusterInfo = {
  id: string;
  name: string;
  baseCity: string;
  description: string;
  tag?: string;
};

export type PublicPackage = {
  id: string;
  name: string;
  slug: string;
  clusterId: string;
  vertical: 'Banjar Valley' | 'Spiti Valley' | 'Ladakh & Zanskar' | 'Kumaon–Garhwal';
  nights: number;
  days: number;
  baseCity: string;
  endCity: string;
  difficulty: 'comfort' | 'explorer' | 'deep';
  status: 'published' | 'recce_blocked' | 'draft';
  displayPriceFrom: number; // GST-inclusive per-person indicative sell price
  summary: string;
  seoTitle: string;
  seoDescription: string;
  operatingMonths: string;
  minPax: number;
  maxPax: number;
  permitType?: string;
  permitLastVerified?: string;
  heroMedia?: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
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

export const MOCK_CLUSTERS: ClusterInfo[] = [
  {
    id: 'cluster-banjar',
    name: 'Banjar Valley',
    baseCity: 'Aut / Jibhi',
    description: 'ShaSha home turf. Owned Jibhi property,Shanghar meadows, Tirthan river sanctuaries.',
    tag: 'Launch First',
  },
  {
    id: 'cluster-spiti',
    name: 'Spiti Valley',
    baseCity: 'Chandigarh',
    description: 'High-altitude desert loops, ancient monasteries, snow leopard winter tracking.',
  },
  {
    id: 'cluster-ladakh',
    name: 'Ladakh & Zanskar',
    baseCity: 'Manali / Leh',
    description: 'Offbeat trans-Himalayan traverses over Shinkula, Singge La, and high altitude lakes.',
  },
  {
    id: 'cluster-kumaon',
    name: 'Kumaon–Garhwal',
    baseCity: 'Haldwani / Rishikesh',
    description: 'Sacred borderlands, Adi Kailash, Om Parvat, Panchachuli, and deep Niti Valley.',
  },
];

// All 13 Products across 4 Clusters per PRD v1.1 §5.3
export const MOCK_PUBLIC_PACKAGES: PublicPackage[] = [
  // 1. BANJAR VALLEY (Launch First)
  {
    id: 'pkg-banjar-1',
    name: 'Banjar Valley Circuit (Jibhi–Shangarh–Tirthan)',
    slug: 'banjar-valley-circuit',
    clusterId: 'cluster-banjar',
    vertical: 'Banjar Valley',
    nights: 4,
    days: 5,
    baseCity: 'Aut',
    endCity: 'Aut',
    difficulty: 'comfort',
    status: 'published',
    displayPriceFrom: 18500,
    summary: 'ShaSha anchor circuit. Owned Jibhi homestay base, Shangarh forest meadows, and Tirthan valley heritage.',
    seoTitle: 'Banjar Valley Tour Package — Jibhi & Shangarh Private Trip | ShaSha Journeys',
    seoDescription: '5-day boutique private journey through Jibhi, Shangarh, and Tirthan. Sedan or Innova option for 2–8 pax.',
    operatingMonths: 'All Year Round',
    minPax: 2,
    maxPax: 8,
    permitType: 'No Permit Required',
    permitLastVerified: '2026-08-01',
    heroMedia: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200',
    highlights: ['Stay at ShaSha Jibhi Homestay', 'Shangarh GHNP Forest Meadow Walk', 'Choie Waterfall Trail in Tirthan', 'Jalori Pass & Serolsar Lake Walk'],
    inclusions: ['Private vehicle (Sedan/SUV per group size)', 'ShaSha Homestay stays with breakfast & dinner', 'Local trip captain & entry permits', 'GST 5% included'],
    exclusions: ['Transit to/from Aut', 'Lunches & personal cafes', 'Insurance & personal expenses'],
  },

  // 2. SPITI VALLEY
  {
    id: 'pkg-spiti-1',
    name: 'Spiti Offbeat Loop — Summer',
    slug: 'spiti-offbeat-loop-summer',
    clusterId: 'cluster-spiti',
    vertical: 'Spiti Valley',
    nights: 8,
    days: 9,
    baseCity: 'Chandigarh',
    endCity: 'Chandigarh',
    difficulty: 'explorer',
    status: 'published',
    displayPriceFrom: 34500,
    summary: 'Complete high pass loop via Shimla, Kinnaur, Tabo, Kaza, Langza, and Kunzum Pass to Manali.',
    seoTitle: 'Spiti Valley Summer Circuit 9 Days | ShaSha Journeys',
    seoDescription: '9-day private Himalayan circuit through Spiti Valley. High villages, Key Monastery, Chandratal Lake.',
    operatingMonths: 'June – October',
    minPax: 2,
    maxPax: 8,
    permitType: 'Inner Line Permit (Foreign Nationals)',
    permitLastVerified: '2026-07-15',
    heroMedia: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=1200',
    highlights: ['Chandratal Lake High Camp', 'Key Monastery Monks Evening Prayer', 'Langza Fossil Village & Hikkim Post Office', 'Kunzum Pass Crossing'],
    inclusions: ['Private Innova/Scorpio or Sedan', 'Traditional homestays & boutique camps', 'Breakfast & dinner throughout', 'Inner Line Permits'],
    exclusions: ['Travel to Chandigarh', 'Lunch & drinks', 'Personal tips'],
  },
  {
    id: 'pkg-spiti-2',
    name: 'Spiti Snow Leopard — Winter',
    slug: 'spiti-snow-leopard-winter',
    clusterId: 'cluster-spiti',
    vertical: 'Spiti Valley',
    nights: 8,
    days: 9,
    baseCity: 'Chandigarh',
    endCity: 'Chandigarh',
    difficulty: 'deep',
    status: 'published',
    displayPriceFrom: 42000,
    summary: 'Winter expedition into Kibber Wildlife Sanctuary for ghost cat tracking with local spotters.',
    seoTitle: 'Spiti Winter Snow Leopard Expedition | ShaSha Journeys',
    seoDescription: '9-day winter wildlife tracking journey in Spiti Valley. Scorpio-N support with heated homestays.',
    operatingMonths: 'January – March',
    minPax: 2,
    maxPax: 8,
    permitType: 'Wildlife Sanctuary Permit',
    permitLastVerified: '2026-07-15',
    heroMedia: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=1200',
    highlights: ['Snow Leopard Wildlife Tracking in Kibber', 'Frozen Spiti River Walks', 'Heated Tibetan Homestay Experience', 'Ibex & Blue Sheep Sighting'],
    inclusions: ['4x4 Heated SUV (Scorpio-N)', 'Local master wildlife spotters & guides', 'Sub-zero thermal bedding & insulated stay', 'All meals included'],
    exclusions: ['Personal extreme cold gear', 'Airfare to Chandigarh', 'Emergency evacuation coverage'],
  },

  // 3. LADAKH & ZANSKAR
  {
    id: 'pkg-ladakh-1',
    name: 'Leh Circuit — Short',
    slug: 'leh-circuit-short',
    clusterId: 'cluster-ladakh',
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
    minPax: 4,
    maxPax: 8,
    permitType: 'Ladakh Inner Line Permit (ILP)',
    permitLastVerified: '2026-06-20',
    heroMedia: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=1200',
    highlights: ['Pangong Tso Sunrise at Spangmik', 'Khardung La Pass Crossing', 'Diskit Monastery Double-Humped Camel Dunes', 'Hemis & Thiksey Monasteries'],
    inclusions: ['Private Innova vehicle with oxygen cylinder', 'Boutique hotels & luxury camps', 'Breakfast & dinner', 'Permits & environmental fees'],
    exclusions: ['Airfare to Leh', 'Lunch', 'Monument entrance fees'],
  },
  {
    id: 'pkg-ladakh-2',
    name: 'Leh Circuit — Long',
    slug: 'leh-circuit-long',
    clusterId: 'cluster-ladakh',
    vertical: 'Ladakh & Zanskar',
    nights: 9,
    days: 10,
    baseCity: 'Leh',
    endCity: 'Leh',
    difficulty: 'explorer',
    status: 'published',
    displayPriceFrom: 45900,
    summary: 'Deep Ladakh circuit adding Hanle Dark Sky Reserve, Tso Moriri lake, and Umling La pass option.',
    seoTitle: 'Leh Circuit Long with Hanle & Tso Moriri | ShaSha Journeys',
    seoDescription: '10-day comprehensive Ladakh expedition for private groups. Nubra, Pangong, Hanle stargazing, Tso Moriri.',
    operatingMonths: 'May – October',
    minPax: 4,
    maxPax: 8,
    permitType: 'Ladakh ILP + Hanle Border Permit',
    permitLastVerified: '2026-06-20',
    heroMedia: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200',
    highlights: ['Hanle Indian Astronomical Observatory Stargazing', 'Tso Moriri High Lake', 'Chushul & Rezang La War Memorial Route', 'Pangong to Hanle Direct Border Road'],
    inclusions: ['Private Innova/Scorpio support', 'Homestays in Hanle & camps at Tso Moriri', 'Breakfast & dinner', 'Border permits'],
    exclusions: ['Airfare to Leh', 'Lunch', 'Personal tips'],
  },
  {
    id: 'pkg-ladakh-3',
    name: 'Manali–Zanskar–Leh (via Kargil)',
    slug: 'manali-zanskar-leh-kargil',
    clusterId: 'cluster-ladakh',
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
    minPax: 4,
    maxPax: 8,
    permitType: 'Ladakh ILP + Zanskar Permit',
    permitLastVerified: '2026-06-20',
    heroMedia: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200',
    highlights: ['Shinkula Pass & Gonbo Rangjon sacred peak', 'Padum Valley Villages & Bardan Monastery', 'Suru Valley & Nun-Kun Peak Views', 'Kargil to Leh Monastery Corridor'],
    inclusions: ['Private 4x4 SUV', 'Village homestays in Zanskar', 'Breakfast & dinner', 'Permits'],
    exclusions: ['Transit to Manali / return from Leh', 'Lunch'],
  },
  {
    id: 'pkg-ladakh-4',
    name: 'Manali–Zanskar–Leh (Singge La)',
    slug: 'manali-zanskar-leh-singge-la',
    clusterId: 'cluster-ladakh',
    vertical: 'Ladakh & Zanskar',
    nights: 7,
    days: 8,
    baseCity: 'Manali',
    endCity: 'Leh',
    difficulty: 'deep',
    status: 'recce_blocked', // FR-003: Must return null publicly
    displayPriceFrom: 38900,
    summary: 'High pass traverse over Singge La and Tso Marpo.',
    seoTitle: 'Singge La Zanskar Route | ShaSha Journeys',
    seoDescription: 'Recce blocked route.',
    operatingMonths: 'July – September',
    minPax: 4,
    maxPax: 8,
    highlights: ['Singge La Pass'],
    inclusions: [],
    exclusions: [],
  },

  // 4. KUMAON–GARHWAL
  {
    id: 'pkg-kumaon-1',
    name: 'Adi Kailash & Om Parvat — Munsiyari',
    slug: 'adi-kailash-munsiyari',
    clusterId: 'cluster-kumaon',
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
    minPax: 4,
    maxPax: 8,
    permitType: 'Pithoragarh DM Inner Line Permit',
    permitLastVerified: '2026-07-01',
    heroMedia: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200',
    highlights: ['Adi Kailash & Parvati Sarovar', 'Natural Om Snow Formation on Om Parvat', 'Panchachuli Peaks from Munsiyari', 'Joljibi & Dharchula Border Heritage'],
    inclusions: ['4x4 Bolero/Innova support', 'Homestays in Gunji & Nabidhang camps', 'Medical fitness verification assistance', 'All permits & Police Clearance support'],
    exclusions: ['Travel to Haldwani', 'Personal pony/porter costs'],
  },
  {
    id: 'pkg-kumaon-2',
    name: 'Adi Kailash & Om Parvat — Darma Valley',
    slug: 'adi-kailash-darma-valley',
    clusterId: 'cluster-kumaon',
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
    seoDescription: 'Off-grid 10-day trip through Kumaon Darma Valley, Panchachuli view points, and sacred peaks.',
    operatingMonths: 'May – June, Sept – Oct',
    minPax: 4,
    maxPax: 8,
    permitType: 'Pithoragarh DM Permit',
    permitLastVerified: '2026-07-01',
    heroMedia: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200',
    highlights: ['Darma Valley Tribal Homestays', 'Panchachuli Glacier Base Walk', 'Adi Kailash Darshan', 'Trekking through alpine meadows'],
    inclusions: ['4x4 Vehicle', 'Darma homestays with local meals', 'Guide & permits'],
    exclusions: ['Travel to Haldwani', 'Personal items'],
  },
  {
    id: 'pkg-kumaon-3',
    name: 'Niti Valley Circuit',
    slug: 'niti-valley-circuit',
    clusterId: 'cluster-kumaon',
    vertical: 'Kumaon–Garhwal',
    nights: 6,
    days: 7,
    baseCity: 'Rishikesh',
    endCity: 'Rishikesh',
    difficulty: 'explorer',
    status: 'published',
    displayPriceFrom: 29500,
    summary: 'Border valley exploration of Niti, Gamshali, and Timarsain Mahadev in Upper Garhwal.',
    seoTitle: 'Niti Valley Garhwal Tour Package | ShaSha Journeys',
    seoDescription: '7-day private border valley journey to Niti Valley from Rishikesh. Custom 4–8 pax groups.',
    operatingMonths: 'May – October',
    minPax: 4,
    maxPax: 8,
    permitType: 'Joshimath SDM Inner Line Permit',
    permitLastVerified: '2026-07-10',
    heroMedia: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200',
    highlights: ['Niti Village Last Indian Post', 'Timarsain Cave Shrine', 'Joshimath & Dhauliganga Gorge', 'Bhotiya Cultural Heritage'],
    inclusions: ['Private Innova/Scorpio', 'Garhwali homestay & guesthouse stays', 'Permits & trip captain'],
    exclusions: ['Travel to Rishikesh', 'Lunch'],
  },
];

export const publicRepo = {
  /**
   * Retrieves all published packages. Recce-blocked and draft status are filtered out.
   */
  async listPackages(clusterId?: string): Promise<PublicPackage[]> {
    return MOCK_PUBLIC_PACKAGES.filter((p) => {
      if (p.status !== 'published') return false;
      if (clusterId && p.clusterId !== clusterId) return false;
      return true;
    });
  },

  /**
   * Retrieves all available cluster metadata
   */
  async getClusters(): Promise<ClusterInfo[]> {
    return MOCK_CLUSTERS;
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
    const pkg = await this.getPackage(slug);
    if (!pkg) return [];

    if (slug === 'banjar-valley-circuit') {
      return [
        {
          dayNumber: 1,
          title: 'Arrival at Aut & Transfer to ShaSha Jibhi Homestay',
          narrative: 'Meet your trip captain at Aut tunnel. Scenic drive along Tirthan River up to our owned Jibhi property. Welcome tea & bonfire evening.',
          overnightAt: 'ShaSha Jibhi Homestay',
          altitudeM: 1600,
          driveHours: 1.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Jalori Pass & Serolsar Lake Alpine Walk',
          narrative: 'Morning drive up to Jalori Pass (3,120m). Gentle 5km alpine trail through oak & rhododendron forest to Serolsar Lake.',
          overnightAt: 'ShaSha Jibhi Homestay',
          altitudeM: 3120,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Shangarh Meadows & Great Himalayan National Park Rim',
          narrative: 'Traverse to Shangarh village. Spend the afternoon sitting on the vast deodar-ringed forest meadow and visiting Shangchul Mahadev temple.',
          overnightAt: 'Shangarh Forest Homestay',
          altitudeM: 2100,
          driveHours: 2.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Tirthan Valley River Walk & Choie Waterfall Trail',
          narrative: 'Descend to Gushaini in Tirthan Valley. Walk along the crystal clear river and hike to Choie Waterfall. Fresh trout dinner option.',
          overnightAt: 'Tirthan Riverside Lodge',
          altitudeM: 1500,
          driveHours: 1.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Morning Pottery / Craft & Departure to Aut',
          narrative: 'Leisurely local breakfast, souvenir pick up, and transfer back to Aut for your onward volvo/driver handoff.',
          overnightAt: 'Departure',
          altitudeM: 1000,
          driveHours: 1.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    // Default fallback itinerary structure
    return [
      {
        dayNumber: 1,
        title: 'Arrival & Acclimatisation',
        narrative: 'Arrival at base city, vehicle handoff, and briefing on route pacing and altitude safety.',
        overnightAt: 'Base Hotel / Homestay',
        altitudeM: 2000,
        driveHours: 2.0,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
      {
        dayNumber: 2,
        title: 'High Mountain Pass & Valley Crossing',
        narrative: 'Scenic drive across high passes into remote mountain homestays.',
        overnightAt: 'Traditional Homestay',
        altitudeM: 3500,
        driveHours: 5.5,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
      {
        dayNumber: 3,
        title: 'Deep Heritage & Alpine Circuit',
        narrative: 'Exploration of ancient monasteries, local hosts, and remote mountain viewpoints.',
        overnightAt: 'Village Homestay',
        altitudeM: 3800,
        driveHours: 4.0,
        mealsIncluded: { breakfast: true, lunch: false, dinner: true },
      },
    ];
  },
};
