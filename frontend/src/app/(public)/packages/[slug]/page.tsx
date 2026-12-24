import { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import { PublicTourPackage } from '@/types/tour-package';
import TourDetailView from '@/components/tour/TourDetailView';

interface RelatedPackage {
  id: number; name: string; slug: string; price: string;
  duration: number; duration_type?: string; thumbnail: string; category: string;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await apiFetch<{ data: PublicTourPackage }>(`/packages/${slug}`);
    const pkg = res.data;
    return {
      title: pkg.seo_title || `${pkg.name} | Nexus Doha`,
      description: pkg.seo_description || pkg.short_description?.substring(0, 160),
      keywords: pkg.seo_keywords || undefined,
      openGraph: {
        title: pkg.seo_title || pkg.name,
        description: pkg.seo_description || pkg.short_description,
        images: pkg.og_image ? [{ url: pkg.og_image }] : undefined,
      },
    };
  } catch {
    return { title: 'Package Not Found | Nexus Doha' };
  }
}

export const dynamic = 'force-dynamic';

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let pkg: PublicTourPackage | null = null;
  let related: RelatedPackage[] = [];

  try {
    const res = await apiFetch<{ data: PublicTourPackage; related: RelatedPackage[] }>(`/packages/${slug}`);
    pkg = res.data;
    related = res.related;
  } catch {
    // 404
  }

  if (!pkg) {
    return (
      <section className="section-padding">
        <div className="container empty-state">
          <h3 className="empty-state-title">This package could not be found.</h3>
          <a href="/packages" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Browse All Packages</a>
        </div>
      </section>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.name,
    description: pkg.seo_description || pkg.short_description,
    touristType: pkg.tour_type,
    offers: {
      '@type': 'Offer',
      price: pkg.effective_price || pkg.price,
      priceCurrency: pkg.currency || 'QAR',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TourDetailView pkg={pkg} related={related} />
    </>
  );
}
