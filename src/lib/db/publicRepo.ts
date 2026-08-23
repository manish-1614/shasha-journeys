// lib/db/publicRepo.ts — Cost-blind repository for public routes (PRD v1.1 / TAD v1.1)

export type ClusterInfo = {
  id: string;
  name: string;
  baseCity: string;
  description: string;
  tag?: string;
};export type PublicPackage = {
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
  status: 'published' | 'upcoming' | 'recce_blocked' | 'draft';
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

// All Products across 4 Clusters per PRD v1.1 §5.3
// ONLY "Banjar Valley Circuit" and "Spiti Snow Leopard — Winter" are active published offerings.
// Rest are marked 'upcoming' for Target Season 2027.
export const MOCK_PUBLIC_PACKAGES: PublicPackage[] = [
  // 1. BANJAR VALLEY (Active Published)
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

  // 2. SPITI VALLEY (1 Active Published, 1 Upcoming)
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
    status: 'upcoming',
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

  // 3. LADAKH & ZANSKAR (Upcoming 2027)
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
    status: 'upcoming',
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
    status: 'upcoming',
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
    status: 'upcoming',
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

  // 4. KUMAON–GARHWAL (Upcoming 2027)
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
    status: 'upcoming',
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
    status: 'upcoming',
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
    status: 'upcoming',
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
   * Retrieves active published packages (Banjar Valley Circuit & Spiti Snow Leopard).
   */
  async listPackages(clusterId?: string): Promise<PublicPackage[]> {
    return MOCK_PUBLIC_PACKAGES.filter((p) => {
      if (p.status !== 'published') return false;
      if (clusterId && p.clusterId !== clusterId) return false;
      return true;
    });
  },

  /**
   * Retrieves upcoming packages scheduled for Target Season 2027.
   */
  async listUpcomingPackages(clusterId?: string): Promise<PublicPackage[]> {
    return MOCK_PUBLIC_PACKAGES.filter((p) => {
      if (p.status !== 'upcoming') return false;
      if (clusterId && p.clusterId !== clusterId) return false;
      return true;
    });
  },

  /**
   * Retrieves all non-draft public packages (published + upcoming) for audits & global views.
   */
  async listAllPublicPackages(): Promise<PublicPackage[]> {
    return MOCK_PUBLIC_PACKAGES.filter((p) => p.status === 'published' || p.status === 'upcoming');
  },

  /**
   * Retrieves all available cluster metadata
   */
  async getClusters(): Promise<ClusterInfo[]> {
    return MOCK_CLUSTERS;
  },

  /**
   * Retrieves a single public package by slug. Returns null if recce_blocked or draft.
   */
  async getPackage(slug: string): Promise<PublicPackage | null> {
    const pkg = MOCK_PUBLIC_PACKAGES.find((p) => p.slug === slug);
    if (!pkg || (pkg.status !== 'published' && pkg.status !== 'upcoming')) {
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

    if (slug === 'spiti-offbeat-loop-summer') {
      return [
        {
          dayNumber: 1,
          title: 'Chandigarh to Narkanda via Highway Corridor',
          narrative: 'Pick up in Chandigarh. Ascend into Kinnaur gateway through Solan and Shimla bypass, reaching Narkanda apple country.',
          overnightAt: 'Narkanda Orchard Retreat',
          altitudeM: 2700,
          driveHours: 6.0,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Narkanda to Sangla & Chitkul (Last Indian Village)',
          narrative: 'Drive along the carved cliffs of Sutlej river into Baspa Valley. Reach Chitkul, the last inhabited village near the Indo-Tibet border.',
          overnightAt: 'Chitkul Riverside Homestay',
          altitudeM: 3450,
          driveHours: 6.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Chitkul to Kalpa & Suicide Point Sunset',
          narrative: 'Morning stroll along Baspa River. Drive to Kalpa facing the sacred Kinnaur Kailash mountain range.',
          overnightAt: 'Kalpa Heritage Guesthouse',
          altitudeM: 2960,
          driveHours: 3.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Kalpa to Tabo via Nako Lake & Gue Mummy',
          narrative: 'Traverse into Spiti Valley at Sumdo checkpoint. Visit 500-year-old mummified monk at Gue and Nako high-altitude lake.',
          overnightAt: 'Tabo Monastery Guesthouse',
          altitudeM: 3280,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Tabo Thousand-Year Monastery & Dhankar Fort to Kaza',
          narrative: 'Morning butter tea with monks in Tabo Chos-Khor. Climb to cliffside Dhankar Monastery overlooking Spiti-Pin confluence.',
          overnightAt: 'Kaza Boutique Stay',
          altitudeM: 3800,
          driveHours: 3.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Kaza High Villages Circuit (Langza, Komic & Hikkim)',
          narrative: 'High village road trip: mail a postcard from Hikkim (highest post office), see marine fossils at Langza, visit Komic monastery.',
          overnightAt: 'Langza Homestay',
          altitudeM: 4400,
          driveHours: 4.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Key Monastery, Kibber & Chicham Suspension Bridge',
          narrative: 'Morning prayer at iconic Key Monastery perched on a hill. Cross Chicham Bridge (highest bridge in Asia) to Kibber sanctuary.',
          overnightAt: 'Kaza Boutique Stay',
          altitudeM: 4150,
          driveHours: 3.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Kaza over Kunzum Pass (4,590m) to Chandratal High Camp',
          narrative: 'Ascend over rugged Kunzum La. Hike to the moon-shaped turquoise Chandratal Lake for sunset.',
          overnightAt: 'Chandratal Luxury Eco Camp',
          altitudeM: 4300,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 9,
          title: 'Chandratal over Atal Tunnel to Chandigarh',
          narrative: 'Traverse Batal riverbed, cross Rohtang contour via Atal Tunnel into Kullu valley, arriving in Chandigarh for evening departure.',
          overnightAt: 'Departure',
          altitudeM: 350,
          driveHours: 8.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'spiti-snow-leopard-winter') {
      return [
        {
          dayNumber: 1,
          title: 'Chandigarh to Narkanda Winter Acclimatisation Drive',
          narrative: 'Winter expedition commencement. Drive up to Narkanda through pine and snow-dusted slopes for altitude adjustment.',
          overnightAt: 'Narkanda Heated Hotel',
          altitudeM: 2700,
          driveHours: 5.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Narkanda to Kalpa Sub-Zero Transit',
          narrative: 'Drive along winterized Sutlej gorge into Kalpa. Clear views of snow-blanketed Kinnaur Kailash peaks.',
          overnightAt: 'Kalpa Insulated Homestay',
          altitudeM: 2960,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Kalpa into Frozen Spiti Valley (Tabo)',
          narrative: 'Cross Sumdo checkpoint into sub-zero desert terrain. Frozen waterfalls and ice-crusted Spiti river vistas.',
          overnightAt: 'Tabo Winter Homestay',
          altitudeM: 3280,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Tabo to Kibber Expedition Base (4,200m)',
          narrative: 'Ascend to Kibber village. Meet local master spotters, assemble optics and thermal gear, and conduct safety briefing.',
          overnightAt: 'Kibber Heated Tibetan Homestay',
          altitudeM: 4200,
          driveHours: 4.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Kibber Wildlife Sanctuary Tracking — Day 1',
          narrative: 'Trek along snow ridges with tracker team monitoring Ibex herds, Blue Sheep, and ghost cat fresh tracks near Chicham gorge.',
          overnightAt: 'Kibber Heated Tibetan Homestay',
          altitudeM: 4400,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Kibber Wildlife Sanctuary Tracking — Day 2',
          narrative: 'Second deep field tracking session in Rong Nala and Tashigang upper slopes with high-power spotting scopes.',
          overnightAt: 'Kibber Heated Tibetan Homestay',
          altitudeM: 4300,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Key Monastery Winter Prayers & Kaza',
          narrative: 'Visit snow-bound Key Monastery for winter morning butter tea ceremony with resident monks. Return to Kaza.',
          overnightAt: 'Kaza Heated Lodge',
          altitudeM: 3800,
          driveHours: 2.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Kaza to Kalpa Winter Descent',
          narrative: 'Begin return journey through frozen canyon roads, halting at Kalpa for warm hospitality.',
          overnightAt: 'Kalpa Insulated Homestay',
          altitudeM: 2960,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 9,
          title: 'Kalpa to Chandigarh Final Departure',
          narrative: 'Long winter descent back to Chandigarh airport/station for evening drop-off.',
          overnightAt: 'Departure',
          altitudeM: 350,
          driveHours: 9.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'leh-circuit-short') {
      return [
        {
          dayNumber: 1,
          title: 'Leh Airport Arrival & Strict Mandatory Rest',
          narrative: 'Touch down at Kushok Bakula Rimpochee Airport (3,500m). Direct transfer to hotel for mandatory 24-hour acclimatisation.',
          overnightAt: 'Leh Heritage Hotel',
          altitudeM: 3500,
          driveHours: 0.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Sham Valley & Indus-Zanskar Sangam Confluence',
          narrative: 'Gentle acclimatisation drive along Leh-Srinagar highway. Visit Hall of Fame, Magnetic Hill, and Sangam confluence.',
          overnightAt: 'Leh Heritage Hotel',
          altitudeM: 3500,
          driveHours: 3.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Leh over Khardung La Pass (5,359m) to Hunder Sand Dunes',
          narrative: 'Cross legendary Khardung La pass into Nubra Valley. Afternoon double-humped Bactrian camel walk at Hunder sand dunes.',
          overnightAt: 'Hunder Luxury Deluxe Camp',
          altitudeM: 3150,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Hunder Dunes, Diskit Monastery & Turtuk Baltic Village',
          narrative: 'Excursion to Turtuk, India’s northernmost Balti village reclaimed in 1971. Visit Diskit Monastery giant Buddha statue.',
          overnightAt: 'Hunder Luxury Deluxe Camp',
          altitudeM: 3000,
          driveHours: 5.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Hunder to Pangong Tso via Direct Shyok River Route',
          narrative: 'Drive along rugged Shyok river canyon directly to Pangong Tso lake (4,250m). Watch colors change at sunset.',
          overnightAt: 'Pangong Spangmik Lakefront Camp',
          altitudeM: 4250,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Pangong Lake Sunrise over Chang La Pass (5,360m) to Leh',
          narrative: 'Early morning lake reflections. Cross Chang La pass with a stop at Thiksey Monastery before arriving in Leh.',
          overnightAt: 'Leh Heritage Hotel',
          altitudeM: 3500,
          driveHours: 5.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Leh Airport Departure Handoff',
          narrative: 'Early morning transfer to Leh airport for your onward flight home.',
          overnightAt: 'Departure',
          altitudeM: 3500,
          driveHours: 0.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'leh-circuit-long') {
      return [
        {
          dayNumber: 1,
          title: 'Leh Airport Arrival & Oxygen Hydration Rest',
          narrative: 'Arrival in Leh. Transfer to boutique hotel for complete physical rest to adjust to thin mountain air.',
          overnightAt: 'Leh Boutique Hotel',
          altitudeM: 3500,
          driveHours: 0.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Indus Valley Monasteries (Thiksey, Hemis & Shey Palace)',
          narrative: 'Guided day tour of 15th-century Thiksey Monastery, Hemis museum, and historical Shey Palace grounds.',
          overnightAt: 'Leh Boutique Hotel',
          altitudeM: 3500,
          driveHours: 3.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Leh over Khardung La Pass (5,359m) to Nubra Valley',
          narrative: 'Cross Khardung La pass with snow views. Descend to Hunder for evening desert dunes walk.',
          overnightAt: 'Hunder Organic Homestay',
          altitudeM: 3150,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Hunder to Turtuk & Tyakshi Border Heritage Walk',
          narrative: 'Day trip to Turtuk and Tyakshi villages. Interact with Balti elders, explore apricot orchards and wooden heritage houses.',
          overnightAt: 'Hunder Organic Homestay',
          altitudeM: 3000,
          driveHours: 4.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Nubra Valley to Pangong Tso Lake via Shyok Route',
          narrative: 'Offbeat drive through wild riverbed of Shyok river into Pangong Tso basin.',
          overnightAt: 'Pangong Eco Cottages',
          altitudeM: 4250,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Pangong Tso to Hanle via Chushul & Rezang La War Memorial',
          narrative: 'Traverse restricted border road via Chushul and pay homage at historic Rezang La War Memorial, arriving in remote Hanle plateau.',
          overnightAt: 'Hanle Stargazing Homestay',
          altitudeM: 4500,
          driveHours: 6.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Hanle Astronomical Observatory & Umling La Pass Excursion',
          narrative: 'Visit Indian Astronomical Observatory. Optional drive up to Umling La Pass (19,024ft / 5,798m), the world’s highest motorable pass.',
          overnightAt: 'Hanle Stargazing Homestay',
          altitudeM: 4500,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Hanle to Tso Moriri Lake over Tsaga La Pass',
          narrative: 'Drive across high-altitude plateau via Tsaga La border post to Korzok village on the shores of Tso Moriri Lake.',
          overnightAt: 'Korzok Tso Moriri Camp',
          altitudeM: 4525,
          driveHours: 5.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 9,
          title: 'Tso Moriri to Leh via Chumathang Sulphur Springs',
          narrative: 'Drive along Indus river gorge, halting at Chumathang natural hot springs before returning to Leh.',
          overnightAt: 'Leh Boutique Hotel',
          altitudeM: 3500,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 10,
          title: 'Leh Airport Onward Departure',
          narrative: 'Transfer to Leh airport for departure flight.',
          overnightAt: 'Departure',
          altitudeM: 3500,
          driveHours: 0.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'manali-zanskar-leh-kargil') {
      return [
        {
          dayNumber: 1,
          title: 'Arrival in Manali & Trip Orientation',
          narrative: 'Assemble in Manali. Vehicle inspection, altitude briefing, and gear check with your trip captain.',
          overnightAt: 'Manali Pine Retreat',
          altitudeM: 2050,
          driveHours: 1.0,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Manali over Atal Tunnel to Jispa (Deep Lahaul)',
          narrative: 'Cross under Rohtang pass via Atal Tunnel into Lahaul valley. Drive along Bhaga river to Jispa.',
          overnightAt: 'Jispa Riverside Camp',
          altitudeM: 3200,
          driveHours: 4.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Jispa over Shinkula Pass (5,091m) to Padum (Zanskar)',
          narrative: 'Enter Zanskar corridor over Shinkula pass. Pass sacred monolith peak Gonbo Rangjon, reaching Padum.',
          overnightAt: 'Padum Zanskar Homestay',
          altitudeM: 3658,
          driveHours: 7.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Padum Monasteries & Zangla Royal Palace Trail',
          narrative: 'Explore Karsha Monastery perched on cliffside, Stongdey Gompa, and ancient Zangla castle ruins.',
          overnightAt: 'Padum Zanskar Homestay',
          altitudeM: 3658,
          driveHours: 3.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Padum to Kargil via Penzi La Pass (4,400m) & Suru Valley',
          narrative: 'Drive past Drang-Drung Glacier over Penzi La. Descend through Suru valley with views of twin peaks Nun & Kun.',
          overnightAt: 'Kargil Heritage Hotel',
          altitudeM: 2675,
          driveHours: 8.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Kargil to Leh via Lamayuru Monastery & Moonland',
          narrative: 'Drive on Srinagar-Leh highway. Visit Lamayuru "Moonland" rock formations and Alchi heritage gompa.',
          overnightAt: 'Leh Hotel',
          altitudeM: 3500,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Leh Local Heritage & Stok Palace Museum',
          narrative: 'Relaxed day exploring Stok Palace Museum, Leh Bazaar, and Shanti Stupa sunset.',
          overnightAt: 'Leh Hotel',
          altitudeM: 3500,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Departure from Leh Airport',
          narrative: 'Transfer to Leh airport for flight.',
          overnightAt: 'Departure',
          altitudeM: 3500,
          driveHours: 0.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'adi-kailash-munsiyari') {
      return [
        {
          dayNumber: 1,
          title: 'Haldwani / Kathgodam to Pithoragarh via Jageshwar Dham',
          narrative: 'Pickup in Kathgodam. Scenic hill drive through Almora pine forests, halting at ancient Jageshwar Shiva Temple.',
          overnightAt: 'Pithoragarh Hotel',
          altitudeM: 1627,
          driveHours: 6.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Pithoragarh to Dharchula (Permit Processing & Medical)',
          narrative: 'Drive along Kali river border. Complete mandatory Police Clearance (PCC) and DM permit verification in Dharchula.',
          overnightAt: 'Dharchula Guesthouse',
          altitudeM: 940,
          driveHours: 4.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Dharchula to Gunji / Nabi Village Border Corridor',
          narrative: '4x4 traverse along high cliffside roads following Kali River through Chialekh pass into Gunji valley.',
          overnightAt: 'Nabi Traditional Bhotiya Homestay',
          altitudeM: 3200,
          driveHours: 6.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Sacred Adi Kailash & Parvati Sarovar Lake Darshan',
          narrative: 'Early morning drive to Jolingkong. Hike to holy Parvati Sarovar Lake at the base of sacred Adi Kailash peak (4,750m).',
          overnightAt: 'Nabi Traditional Bhotiya Homestay',
          altitudeM: 4750,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Om Parvat Darshan (Nabidhang) & Kuti Heritage Village',
          narrative: 'Excursion to Nabidhang viewpoint facing the natural snow formation of "OM" on Om Parvat peak.',
          overnightAt: 'Gunji Village Homestay',
          altitudeM: 4300,
          driveHours: 4.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Gunji / Nabi Descent to Dharchula',
          narrative: 'Return drive down the gorge back to Dharchula border town.',
          overnightAt: 'Dharchula Guesthouse',
          altitudeM: 940,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Dharchula to Munsiyari (Panchachuli Peaks View)',
          narrative: 'Drive up into high Kumaon hills to Munsiyari. Sunset view over the majestic 5 snow peaks of Panchachuli.',
          overnightAt: 'Munsiyari Himalayan Lodge',
          altitudeM: 2200,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Munsiyari Forest Meadows & Khaliya Top Trail',
          narrative: 'Day walk through rhododendron trails towards Khaliya Top alpine meadow with panoramic Himalayan vistas.',
          overnightAt: 'Munsiyari Himalayan Lodge',
          altitudeM: 2500,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 9,
          title: 'Munsiyari to Chaukori via Birthi Waterfall',
          narrative: 'Descend past Birthi Waterfall to tea gardens of Chaukori facing the Nanda Devi mountain range.',
          overnightAt: 'Chaukori Nature Resort',
          altitudeM: 2010,
          driveHours: 4.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 10,
          title: 'Chaukori to Kathgodam / Haldwani Onward Departure',
          narrative: 'Morning mountain sunrise. Transfer back to Kathgodam railway station for evening train.',
          overnightAt: 'Departure',
          altitudeM: 500,
          driveHours: 6.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'adi-kailash-darma-valley') {
      return [
        {
          dayNumber: 1,
          title: 'Kathgodam / Haldwani to Pithoragarh Transit',
          narrative: 'Meet captain in Kathgodam. Drive through Kumaon pine hills to Pithoragarh valley.',
          overnightAt: 'Pithoragarh Hotel',
          altitudeM: 1627,
          driveHours: 6.5,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Pithoragarh to Dharchula ILP Verification',
          narrative: 'Drive to Dharchula. Complete document clearance and medical fitness logs for border zone entry.',
          overnightAt: 'Dharchula Guesthouse',
          altitudeM: 940,
          driveHours: 4.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Dharchula to Gunji / Nabi Village Traverse',
          narrative: 'Rugged 4x4 drive along Kali River border road to high-altitude Nabi village.',
          overnightAt: 'Nabi Village Homestay',
          altitudeM: 3200,
          driveHours: 6.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Sacred Adi Kailash & Parvati Sarovar Darshan',
          narrative: 'Holy trek/drive to Parvati Sarovar Lake facing Adi Kailash peak.',
          overnightAt: 'Nabi Village Homestay',
          altitudeM: 4750,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Om Parvat Nabidhang View Point & Kuti Village',
          narrative: 'Morning visit to Nabidhang for Om Parvat snow formation. Visit ancient Kuti village.',
          overnightAt: 'Gunji Homestay',
          altitudeM: 4300,
          driveHours: 4.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Gunji into Offbeat Darma Valley (Dantu Village)',
          narrative: 'Traverse into remote Darma Valley reaching Dantu village right at the base of Panchachuli glaciers.',
          overnightAt: 'Dantu Tribal Homestay',
          altitudeM: 3400,
          driveHours: 5.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Dantu & Duktu Panchachuli Glacier Base Trail',
          narrative: 'Walk through alpine fields to Duktu and the glacier stream under Panchachuli Peaks 1 to 5.',
          overnightAt: 'Dantu Tribal Homestay',
          altitudeM: 3400,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 8,
          title: 'Darma Valley Descent to Dharchula',
          narrative: 'Scenic drive down Darma river gorge back to Dharchula.',
          overnightAt: 'Dharchula Guesthouse',
          altitudeM: 940,
          driveHours: 5.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 9,
          title: 'Dharchula to Abbott Mount / Lohaghat',
          narrative: 'Drive to quiet colonial hill settlement of Abbott Mount surrounded by deodar forest.',
          overnightAt: 'Abbott Mount Cottage',
          altitudeM: 2000,
          driveHours: 5.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 10,
          title: 'Lohaghat to Kathgodam Departure',
          narrative: 'Morning forest stroll and transfer back to Kathgodam for evening train.',
          overnightAt: 'Departure',
          altitudeM: 500,
          driveHours: 6.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    if (slug === 'niti-valley-circuit') {
      return [
        {
          dayNumber: 1,
          title: 'Rishikesh to Joshimath along Alaknanda Corridor',
          narrative: 'Pick up in Rishikesh. Drive along Panch Prayag river confluences up to Joshimath gateway.',
          overnightAt: 'Joshimath Himalayan Lodge',
          altitudeM: 1890,
          driveHours: 7.0,
          mealsIncluded: { breakfast: false, lunch: false, dinner: true },
        },
        {
          dayNumber: 2,
          title: 'Joshimath SDM Permit Formalities & Auli Excursion',
          narrative: 'Complete Inner Line Permit verification at Joshimath SDM office. Afternoon cable car trip to Auli meadows.',
          overnightAt: 'Joshimath Himalayan Lodge',
          altitudeM: 2500,
          driveHours: 2.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 3,
          title: 'Joshimath into Niti Valley (Niti Last Indian Village)',
          narrative: 'Drive along Dhauliganga gorge past Malari to Niti village, the last Indian post in Upper Garhwal.',
          overnightAt: 'Niti Heritage Homestay',
          altitudeM: 3600,
          driveHours: 4.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 4,
          title: 'Timarsain Mahadev Cave & Gamshali Heritage Walk',
          narrative: 'Hike to Timarsain Mahadev cave shrine. Explore stone architecture and wooden crafts of Gamshali village.',
          overnightAt: 'Niti Heritage Homestay',
          altitudeM: 3600,
          driveHours: 2.5,
          mealsIncluded: { breakfast: true, lunch: true, dinner: true },
        },
        {
          dayNumber: 5,
          title: 'Niti Valley to Tapovan & Lata Village Trail',
          narrative: 'Descend to Tapovan hot springs and hike up to Lata village, entry gateway to Nanda Devi Sanctuary.',
          overnightAt: 'Lata Village Homestay',
          altitudeM: 2100,
          driveHours: 3.5,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 6,
          title: 'Lata Village to Rishikesh Return Traverse',
          narrative: 'Return drive down Garhwal valley along Alaknanda river to Rishikesh.',
          overnightAt: 'Rishikesh Hotel',
          altitudeM: 340,
          driveHours: 7.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: true },
        },
        {
          dayNumber: 7,
          title: 'Rishikesh Morning Ganga Aarti & Departure',
          narrative: 'Leisurely morning by the Ganges and transfer for departure.',
          overnightAt: 'Departure',
          altitudeM: 340,
          driveHours: 1.0,
          mealsIncluded: { breakfast: true, lunch: false, dinner: false },
        },
      ];
    }

    // Default fallback for recce or unmapped packages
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
