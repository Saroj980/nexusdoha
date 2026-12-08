import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';

export const metadata: Metadata = {
  title: 'Our Partners | Nexus Doha',
  description: 'Partners and collaborators of Nexus Doha Tourism Services in Qatar.',
};

export default function PartnersPage() {
  return (
    <PublicStaticPage
      title="Our Partners"
      subtitle="Working with Qatar's finest hotels, venues, and experience providers"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Partners' }]}
      sections={[
        {
          content:
            'Nexus Doha Tourism Services collaborates with trusted partners across Qatar\'s hospitality, transport, and entertainment sectors to deliver seamless, world-class experiences for our guests and corporate clients.',
        },
        {
          title: 'Partner Categories',
          list: [
            'Luxury hotels and resorts in Doha and beyond',
            'Licensed desert safari and adventure operators',
            'Hamad International Airport transfer providers',
            'Conference venues and exhibition centers',
            'Cultural institutions and museums',
            'Dining and entertainment venues',
          ],
        },
        {
          title: 'Become a Partner',
          content:
            'We welcome partnerships with hotels, DMCs, travel agencies, and experience providers who share our commitment to quality and guest satisfaction. Contact us to explore collaboration opportunities.',
        },
      ]}
      cta={{ label: 'Become a Partner', href: '/contact?subject=partnership' }}
    />
  );
}
