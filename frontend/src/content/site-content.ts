/** Shared marketing copy — Nexus Doha Tourism Services */

export const BRAND = {
  tagline: 'Your premier gateway to discovering Doha, Qatar',
  summary:
    'Nexus Doha Tourism Services is a premier destination management company in Doha, Qatar — built on deep local expertise and a passion for exceptional hospitality.',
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
    desc: 'Turn a wait at Hamad International Airport into a mini-adventure. Swift, efficiently timed tours so you never miss your next flight.',
    href: '/packages?type=transit-8',
    icon: 'plane',
  },
  {
    title: 'Doha City Tours',
    desc: 'Explore the contrast of old and new — from Souq Waqif to West Bay skyline and The Pearl-Qatar.',
    href: '/packages?type=holidays',
    icon: 'landmark',
  },
  {
    title: 'Desert Safaris',
    desc: 'Dune bashing, camel treks, and the serene inland sea at Khor Al Adaid — an unforgettable Arabian wilderness experience.',
    href: '/packages?search=desert',
    icon: 'mountain',
  },
  {
    title: 'Stopover Packages',
    desc: '2–3 day packages combining handpicked accommodation with immersive sightseeing across Qatar.',
    href: '/packages?type=stopover',
    icon: 'calendar',
  },
  {
    title: 'Tailor-Made Holidays',
    desc: 'Your vision, our expertise. Custom itineraries crafted around your interests, budget, and pace.',
    href: '/custom-tour',
    icon: 'sparkles',
  },
];

export const DIFFERENTIATORS = [
  {
    title: 'Kids-Friendly Activities',
    desc: 'Custom family itineraries with engaging, educational stops — museums, theme parks, and interactive experiences.',
    emoji: '👶',
  },
  {
    title: 'Care for Senior Citizens',
    desc: 'Accessible routing, relaxed pace, minimal walking options, and exceptionally patient, attentive guides.',
    emoji: '👵',
  },
  {
    title: 'Seamless Transfers Included',
    desc: 'Complimentary pick-up and drop-off from the airport, port, convention centers, or your hotel in Doha.',
    emoji: '🚗',
  },
];

export const DOHA_ATTRACTIONS = [
  { name: 'Souq Waqif', desc: 'Vibrant traditional market with spices, falcons, and authentic Qatari culture.' },
  { name: 'Museum of Islamic Art', desc: 'Architectural masterpiece on the Corniche with world-class collections.' },
  { name: 'The Pearl-Qatar', desc: 'Luxury island development with Mediterranean-style marinas and dining.' },
  { name: 'West Bay Skyline', desc: 'Futuristic towers and waterfront promenades in Doha\'s business district.' },
  { name: 'Katara Cultural Village', desc: 'Arts, amphitheatre, beaches, and cultural festivals by the sea.' },
  { name: 'National Museum of Qatar', desc: 'Stunning desert rose design telling Qatar\'s story from past to present.' },
  { name: 'Corniche & Dhow Cruises', desc: 'Scenic waterfront walks and traditional wooden boat experiences.' },
  { name: 'Khor Al Adaid (Inland Sea)', desc: 'UNESCO-recognized natural reserve where desert meets the sea.' },
  { name: 'Lusail & Place Vendôme', desc: 'Modern cityscape with luxury shopping and entertainment.' },
  { name: 'Hamad International Airport', desc: 'Award-winning gateway — perfect starting point for transit tours.' },
];

export const MICE_SERVICES = [
  {
    title: 'Meetings & Conferences',
    desc: 'From intimate board meetings to large international conferences — venue sourcing, AV setup, multilingual coordination, and delegate logistics.',
  },
  {
    title: 'Incentive Travel',
    desc: 'Bespoke team-building retreats, luxury desert galas, and VIP experiences that reward top performers and build loyalty.',
  },
  {
    title: 'Exhibitions & Events',
    desc: 'Trade shows, product launches, and expos — participant registration, ground transportation, and seamless event flow.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Transit traveler, UK',
    text: 'Had an 11-hour layover and Nexus Doha made every minute count. Picked us up at Hamad Airport, showed us Souq Waqif and the Corniche, and got us back with time to spare. Flawless.',
    rating: 5,
  },
  {
    name: 'Ahmed Al-Rashid',
    role: 'Corporate client, UAE',
    text: 'Organized our entire incentive trip for 40 executives. Desert gala dinner, city tour, and seamless logistics. Our team is still talking about it months later.',
    rating: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Family traveler, Philippines',
    text: 'Traveling with elderly parents and young kids seemed daunting until Nexus Doha stepped in. Patient guides, accessible routes, and transfers included. Truly inclusive service.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Stopover guest, Singapore',
    text: 'Our 3-day stopover package was perfectly paced — museum visits, desert safari, and a wonderful hotel. Everything was pre-arranged. Highly recommend.',
    rating: 5,
  },
];

export const WHY_NEXUS_STEPS = [
  { title: 'Deep Local Expertise', desc: 'Decades of collective experience in regional travel, logistics, and tourism — we know Doha inside out.' },
  { title: 'Meticulous Planning', desc: 'Every detail handled so you can focus on your goals — whether leisure, family, or corporate.' },
  { title: 'Safety & Comfort', desc: 'Uncompromising safety standards with personalized service for every generation of traveler.' },
  { title: 'Authentic Connections', desc: 'We don\'t just show you sights — we connect you with the genuine spirit of Qatar.' },
];
