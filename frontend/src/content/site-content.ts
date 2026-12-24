/** Shared copy — Nexus Doha Tourism Services */

export const BRAND = {
  tagline: 'Doha transit tours, stopovers, and corporate travel in Qatar',
  summary:
    'Nexus Doha Tourism Services is a Doha-based destination management company focused on airport layover tours, multi-day stopovers, desert excursions, and corporate group logistics.',
};

export const TOUR_PACKAGE_FILTERS = [
  { id: 'all', label: 'All Packages', href: '/packages' },
  { id: 'transit-8', label: '8+ Hours Transit', href: '/packages?type=transit-8' },
  { id: 'transit-12', label: '12+ Hours Transit', href: '/packages?type=transit-12' },
  { id: 'stopover', label: 'Stopover in Doha', href: '/packages?type=stopover' },
  { id: 'holidays', label: 'Holidays in Doha', href: '/packages?type=holidays' },
] as const;

export const CORE_SERVICES = [
  {
    title: 'Transit & Layover Tours',
    desc: 'Timed directly around your Hamad International Airport arrival and boarding window so you see Doha and return with time to spare.',
    href: '/packages?type=transit-8',
    icon: 'plane',
  },
  {
    title: 'Doha City Tours',
    desc: 'Guided routes linking Souq Waqif, the Corniche, West Bay, and The Pearl-Qatar in private air-conditioned vehicles.',
    href: '/packages?type=holidays',
    icon: 'landmark',
  },
  {
    title: 'Desert Safaris',
    desc: '4x4 dune drives, camel stops, and coastal views at Khor Al Adaid—where desert dunes meet the Persian Gulf.',
    href: '/packages?search=desert',
    icon: 'mountain',
  },
  {
    title: 'Stopover Packages',
    desc: '2-to-4 day Doha itineraries pairing central hotel stays with scheduled city and desert sightseeing.',
    href: '/packages?type=stopover',
    icon: 'calendar',
  },
  {
    title: 'Custom Private Itineraries',
    desc: 'Private schedules built around your flight times, group size, pace, and budget—arranged end to end by our Doha desk.',
    href: '/custom-tour',
    icon: 'sparkles',
  },
];

export const DIFFERENTIATORS = [
  {
    title: 'Family & Kids Routing',
    desc: 'Paced family itineraries with stops at interactive museums, parks, and waterfront promenades.',
    emoji: 'family',
  },
  {
    title: 'Senior-Friendly Pacing',
    desc: 'Minimal-walking routes, comfortable vehicle access, and patient local guides who adjust to your pace.',
    emoji: 'senior',
  },
  {
    title: 'Door-to-Door Transfers Included',
    desc: 'Direct pick-up and drop-off at Hamad International Airport, Doha Port, convention venues, or your hotel.',
    emoji: 'transfer',
  },
];

export const DOHA_ATTRACTIONS = [
  { name: 'Souq Waqif', desc: 'Traditional open-air market known for spice stalls, falconry shops, and Qatari dining.' },
  { name: 'Museum of Islamic Art', desc: 'Waterfront museum designed by I. M. Pei on the Doha Corniche.' },
  { name: 'The Pearl-Qatar', desc: 'Man-made island district with marinas, cafes, and waterfront walkways.' },
  { name: 'West Bay Skyline', desc: 'Doha’s commercial waterfront district and Corniche promenade.' },
  { name: 'Katara Cultural Village', desc: 'Coastal arts complex with an amphitheatre, galleries, and public beach.' },
  { name: 'National Museum of Qatar', desc: 'Jean Nouvel’s desert-rose building tracing Qatar’s history and coastal heritage.' },
  { name: 'Corniche & Dhow Cruises', desc: 'Evening waterfront walks and traditional wooden dhow boat rides across Doha Bay.' },
  { name: 'Khor Al Adaid (Inland Sea)', desc: 'Protected tidal inlet in southern Qatar surrounded by high sand dunes.' },
  { name: 'Lusail & Place Vendôme', desc: 'Modern northern district with waterfront boulevards and shopping.' },
  { name: 'Hamad International Airport', desc: 'Main arrival hub—starting point for our 8-hour and 12-hour transit tours.' },
];

export const MICE_SERVICES = [
  {
    title: 'Meetings & Conferences',
    desc: 'Venue sourcing, AV coordination, multilingual hospitality desks, and delegate transport across Doha.',
  },
  {
    title: 'Incentive Travel',
    desc: 'Private desert dinners, dhow charters, and group excursions organized for visiting executive teams.',
  },
  {
    title: 'Exhibitions & Events',
    desc: 'Participant coordination, hotel blocks, and scheduled airport-to-venue shuttles for trade expos.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Transit traveler, UK',
    text: 'Had an 11-hour layover and Nexus Doha made every minute count. Picked us up at Hamad Airport, showed us Souq Waqif and the Corniche, and got us back with time to spare.',
    rating: 5,
  },
  {
    name: 'Ahmed Al-Rashid',
    role: 'Corporate client, UAE',
    text: 'Organized our entire incentive trip for 40 executives. Desert gala dinner, city tour, and smooth logistics from airport arrival to departure.',
    rating: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Family traveler, Philippines',
    text: 'Traveling with elderly parents and young kids felt easy with Nexus Doha. Patient guides, accessible routes, and all transfers included.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Stopover guest, Singapore',
    text: 'Our 3-day stopover package was well paced—museum visits, desert safari, and a great hotel. Everything was arranged before we landed.',
    rating: 5,
  },
];

export const WHY_NEXUS_STEPS = [
  {
    title: 'Flight-Timed Pickups',
    desc: 'Every transit tour is scheduled around your exact arrival and boarding gates at Hamad International Airport.',
  },
  {
    title: 'Local Doha Guides',
    desc: 'Licensed drivers and guides who know Doha’s neighborhoods, museum hours, and desert tracks firsthand.',
  },
  {
    title: 'Clear, Upfront Pricing',
    desc: 'All-inclusive quotes covering vehicle, fuel, guide, and airport transfers with no surprise add-ons.',
  },
  {
    title: 'Direct Support Desk',
    desc: 'Reach our Doha operations team directly before and during your trip if your flight schedule shifts.',
  },
];
