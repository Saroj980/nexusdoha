import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Help Center | Nexus Doha',
  description: 'Get help with bookings, transit tours, and travel planning in Doha, Qatar.',
};

export default function HelpCenterPage() {
  return (
    <>
      <PublicStaticPage
        title="Help Center"
        subtitle="Quick answers and support for your Doha travel plans"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Help Center' }]}
        sections={[
          {
            title: 'Transit & Layover Tours',
            content:
              'If you have a layover at Hamad International Airport, we can pick you up directly from the terminal and return you in time for your connecting flight. Most 8-hour and 12-hour tours include Souq Waqif, the Corniche, and key city highlights.',
          },
          {
            title: 'Booking & Payments',
            list: [
              'No payment is required at the time of online reservation for most tours',
              'You will receive a confirmation email within 24 hours',
              'Payment can be arranged via bank transfer, card, or cash on arrival',
            ],
          },
          {
            title: 'Transfers',
            content:
              'Complimentary pick-up and drop-off from the airport, your hotel, port, or convention center in Doha is included with all our standard tour packages.',
          },
          {
            title: 'Need More Help?',
            content:
              'Browse our FAQ page for more answers, or contact our team directly. We are available Saturday through Thursday, 8 AM – 8 PM, with emergency support for active bookings.',
          },
        ]}
      />
      <section style={{ paddingBottom: '4rem', textAlign: 'center' }}>
        <Link href="/faq" className="btn btn-outline" style={{ marginRight: '1rem' }}>View FAQ</Link>
        <Link href="/contact" className="btn btn-primary">Contact Support</Link>
      </section>
    </>
  );
}
