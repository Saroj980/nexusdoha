import { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import { MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Destinations | Nexus Doha',
  description: 'Explore our curated travel destinations across Qatar and the GCC. From the modern skyline of Doha to the serene deserts of the interior.',
};

export const dynamic = 'force-dynamic';

interface Destination {
  id: number;
  name: string;
  slug: string;
  country: string;
  description: string;
  image: string;
  package_count: number;
}

export default async function DestinationsPage() {
  let destinations: Destination[] = [];
  try {
    const res = await apiFetch<{ data: Destination[] }>('/destinations');
    destinations = res.data;
  } catch {
    // API unavailable
  }

  return (
    <>
      <PageHero
        title="Destinations"
        subtitle="Discover breathtaking locations across the Arabian Gulf"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Destinations' }]}
      />

      <section className="section-padding">
        <div className="container">
          {destinations.length > 0 ? (
            <>
              <SectionHeading
                label="Where To Go"
                title="Our Destinations"
                subtitle="Each destination offers a unique blend of culture, adventure, and luxury."
                centered
              />
              <div className="grid-auto">
                {destinations.map((dest, i) => (
                  <div key={dest.id} className={`animate-fade-in-up delay-${(i % 3 + 1) * 100}`}>
                    <Card
                      title={dest.name}
                      description={dest.description}
                      image={dest.image}
                      href={`/packages?destination=${dest.slug}`}
                      badge={`${dest.package_count} Tour${dest.package_count !== 1 ? 's' : ''}`}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><MapPin size={32} /></div>
              <h3 className="empty-state-title">No Destinations Available</h3>
              <p className="empty-state-text">Check back soon — we&apos;re adding new destinations.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
