import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';
import { MICE_SERVICES } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Corporate & MICE Travel | Nexus Doha',
  description: 'End-to-end MICE management in Doha, Qatar — meetings, incentive travel, conferences, and exhibitions.',
};

export default function CorporateMicePage() {
  return (
    <PublicStaticPage
      title="Corporate & MICE Travel in Qatar"
      subtitle="Flawless execution for meetings, incentives, conferences, and exhibitions"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Corporate & MICE' }]}
      sections={[
        {
          content:
            'As a modern hub for global trade and innovation, Doha is one of the world\'s leading destinations for business events. Nexus Doha Tourism Services delivers end-to-end MICE (Meetings, Incentives, Conferences, and Exhibitions) management for corporate clients.',
        },
        ...MICE_SERVICES.map((s) => ({
          title: s.title,
          content: s.desc,
        })),
        {
          title: 'Why Nexus for Corporate Events',
          content:
            'Our experienced management team brings decades of regional logistics expertise. We handle venue sourcing, delegate coordination, ground transportation, and on-the-ground support — so your event runs seamlessly from arrival to departure.',
        },
      ]}
      cta={{ label: 'Request a Corporate Quote', href: '/contact?subject=corporate' }}
    />
  );
}
