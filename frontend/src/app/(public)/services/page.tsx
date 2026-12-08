import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';
import { CORE_SERVICES } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Our Services | Nexus Doha Tourism Services',
  description: 'Transit tours, Doha city tours, desert safaris, stopover packages, and tailor-made holidays in Qatar.',
};

export default function ServicesPage() {
  return (
    <PublicStaticPage
      title="Our Core Services"
      subtitle="Carefully curated experiences for every traveler's schedule and style"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Services' }]}
      sections={[
        {
          content:
            'Nexus Doha Tourism Services offers a diverse portfolio of experiences designed to fit every traveler\'s schedule — from a few hours between flights to multi-day holidays and corporate events.',
        },
        ...CORE_SERVICES.map((s) => ({
          title: s.title,
          content: s.desc,
        })),
        {
          title: 'Complimentary Transfers',
          content:
            'All our tours and corporate packages include complimentary pick-up and drop-off from Hamad International Airport, the port, convention centers, or your hotel in Doha — for your complete peace of mind.',
        },
      ]}
      cta={{ label: 'Browse Tour Packages', href: '/packages' }}
    />
  );
}
