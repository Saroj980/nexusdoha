import { Metadata } from 'next';
import PublicStaticPage from '@/components/ui/PublicStaticPage';

export const metadata: Metadata = {
  title: 'Refund Policy | Nexus Doha',
  description: 'Cancellation and refund policy for Nexus Doha tour packages.',
};

export default function RefundPolicyPage() {
  return (
    <PublicStaticPage
      title="Refund Policy"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Refund Policy' }]}
      sections={[
        {
          content:
            'We understand plans can change. Nexus Doha Tourism Services offers flexible cancellation options for most tour packages.',
        },
        {
          title: 'Standard Tours',
          list: [
            'More than 72 hours before tour: Full refund',
            '24–72 hours before tour: 50% refund',
            'Less than 24 hours or no-show: No refund',
          ],
        },
        {
          title: 'Transit & Layover Tours',
          content:
            'Due to tight scheduling around flight connections, transit tour cancellations within 12 hours of pickup may not be eligible for a refund. Please contact us immediately if your flight schedule changes.',
        },
        {
          title: 'Custom & Corporate Bookings',
          content:
            'Refund terms for tailor-made packages and MICE events are outlined in your proposal or contract. Please refer to your booking confirmation for specific terms.',
        },
        {
          title: 'How to Cancel',
          content:
            'Contact us via phone, email, or your booking confirmation link. Refunds are processed within 5–10 business days to the original payment method.',
        },
      ]}
      cta={{ label: 'Contact Us', href: '/contact' }}
    />
  );
}
