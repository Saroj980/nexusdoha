import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Nexus Doha',
  description: 'Terms and conditions for Nexus Doha Tourism Services.',
};

export default function TermsPage() {
  return (
    <PublicStaticPage
      title="Terms & Conditions"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      sections={[
        {
          content:
            'By booking or using services from Nexus Doha Tourism Services, you agree to the following terms. Please read them carefully before confirming your reservation.',
        },
        {
          title: 'Bookings & Payments',
          list: [
            'All bookings are subject to availability and confirmation by Nexus Doha.',
            'Prices are quoted in QAR unless otherwise stated and may vary based on group size and season.',
            'A booking is confirmed only after written confirmation from our team.',
          ],
        },
        {
          title: 'Cancellations',
          list: [
            'Free cancellation is available up to 72 hours before the scheduled tour start time.',
            'Cancellations within 24–72 hours may incur a 50% charge.',
            'Cancellations within 24 hours or no-shows are non-refundable.',
          ],
        },
        {
          title: 'Liability',
          content:
            'Nexus Doha Tourism Services acts as a destination management company and coordinates tours with licensed partners. Participants are responsible for ensuring they meet health and travel requirements. We maintain comprehensive insurance for our operations as required by Qatar Tourism regulations.',
        },
        {
          title: 'Contact',
          content:
            'For questions about these terms, please contact us at concierge@nexusdoha.com or through our contact page.',
        },
      ]}
    />
  );
}
