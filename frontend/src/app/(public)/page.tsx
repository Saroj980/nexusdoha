import { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import HeroSlider, { Slide } from '@/components/ui/HeroSlider';
import TourSearchBar from '@/components/home/TourSearchBar';
import FeaturedCards from '@/components/home/FeaturedCards';
import DestinationExplorer from '@/components/home/DestinationExplorer';
import PackageCarousel from '@/components/home/PackageCarousel';
import WorldMap from '@/components/home/WorldMap';
import Storytelling from '@/components/home/Storytelling';
import TravelCategories from '@/components/home/TravelCategories';
import NexusDifference from '@/components/home/NexusDifference';
import Testimonials from '@/components/home/Testimonials';
import InspirationCTA from '@/components/home/InspirationCTA';

export const metadata: Metadata = {
  title: 'Nexus Doha | Doha Transit Tours, Stopovers & MICE Travel',
  description: 'Premier destination management in Doha, Qatar. Transit and layover tours from Hamad Airport, stopover packages, desert safaris, holidays, and corporate MICE travel.',
};

interface HomeData {
  hero: { title: string; subtitle: string; image: string; ctaText: string; ctaLink: string };
  featuredDestinations: Array<{ id: number; name: string; slug: string; image: string; description: string }>;
  featuredPackages: Array<{
    id: number; name: string; slug: string; image: string;
    price: string; duration: number; overview: string; category: string;
  }>;
}

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let data: HomeData | null = null;
  try {
    data = await apiFetch<HomeData>('/home', { cache: 'no-store' });
  } catch {
    // API unavailable — render static fallback
  }

  const defaultSlides: Slide[] = [
    {
      id: 1,
      type: 'image',
      src: '/hero-banner1.jpeg',
      title: data?.hero.title || 'See Doha Between Flights or Stay Longer',
      subtitle: data?.hero.subtitle || 'Airport-timed transit tours, multi-day stopovers, desert drives, and corporate group logistics in Qatar.',
      ctaText: data?.hero.ctaText || 'Explore Tour Packages',
      ctaLink: data?.hero.ctaLink || '/packages',
    },
    {
      id: 2,
      type: 'image',
      src: '/herobanner2.jpeg',
      title: 'Transit & Layover Tours',
      subtitle: 'Step out of Hamad International Airport and explore Doha on a schedule built around your boarding time.',
      ctaText: 'View Transit Tours',
      ctaLink: '/packages?type=transit-8',
    },
    {
      id: 3,
      type: 'image',
      src: '/hero-banner3.jpeg',
      title: 'Corporate & MICE Travel',
      subtitle: 'End-to-end meetings, incentives, conferences, and exhibitions in Doha.',
      ctaText: 'Corporate Services',
      ctaLink: '/corporate-mice',
    },
  ];

  return (
    <>
      {/* ── Hero Slider ── */}
      <HeroSlider slides={defaultSlides} autoPlayInterval={6000} />

      {/* ── Permanent Tour Search Bar ── */}
      <TourSearchBar />

      {/* ── Featured Cards (FeedForge Layout) ── */}
      <FeaturedCards slides={defaultSlides} />

      {/* ── Featured Packages (Smart Package Explorer) ── */}
      <PackageCarousel packages={data?.featuredPackages || []} />

      {/* ── Featured Destinations (Premium Explorer) ── */}
      <DestinationExplorer destinations={data?.featuredDestinations || []} />

      {/* ── Interactive World Map ── */}
      <WorldMap />

      {/* ── Why Choose Nexus (Premium Storytelling) ── */}
      <Storytelling />

      {/* ── Travel Categories (Core Services) ── */}
      <TravelCategories />

      {/* ── Nexus Difference (Kids, Seniors, Transfers) ── */}
      <NexusDifference />

      {/* ── Traveler Reviews ── */}
      <Testimonials />

      {/* ── Request Custom Tour CTA ── */}
      <InspirationCTA />
    </>
  );
}
