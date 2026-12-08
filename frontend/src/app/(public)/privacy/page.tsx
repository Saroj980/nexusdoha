import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Nexus Doha',
  description: 'How Nexus Doha Tourism Services collects and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <PublicStaticPage
      title="Privacy Policy"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      sections={[
        {
          content:
            'Nexus Doha Tourism Services respects your privacy. This policy explains how we collect, use, and protect your personal information when you use our website or book our services.',
        },
        {
          title: 'Information We Collect',
          list: [
            'Contact details: name, email, phone number',
            'Booking information: travel dates, group size, preferences',
            'Communication records when you contact us',
          ],
        },
        {
          title: 'How We Use Your Information',
          list: [
            'To process bookings and deliver tour services',
            'To respond to inquiries and custom tour requests',
            'To send booking confirmations and itinerary updates',
            'To improve our services and website experience',
          ],
        },
        {
          title: 'Data Protection',
          content:
            'We implement appropriate security measures to protect your data. We do not sell your personal information to third parties. Data may be shared with service partners only as necessary to fulfill your booking.',
        },
        {
          title: 'Your Rights',
          content:
            'You may request access to, correction of, or deletion of your personal data by contacting us at concierge@nexusdoha.com.',
        },
      ]}
    />
  );
}
