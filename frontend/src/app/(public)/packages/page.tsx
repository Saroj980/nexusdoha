import { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import PageHero from '@/components/ui/PageHero';
import PackageCard from '@/components/ui/PackageCard';
import { Package } from 'lucide-react';
import { matchesTourFilter, TOUR_FILTER_LABELS, TourFilterType } from '@/lib/tour-filters';
import Link from 'next/link';
import { TOUR_PACKAGE_FILTERS } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Tour Packages | Nexus Doha',
  description: 'Transit and layover tours, stopover packages, desert safaris, and holidays in Doha, Qatar.',
};

export const dynamic = 'force-dynamic';

interface PackageItem {
  id: number;
  name: string;
  slug: string;
  overview: string;
  price: string;
  duration: number;
  duration_type?: string;
  category: string;
  category_slug: string;
  destination: string;
  destination_slug: string;
  thumbnail: string;
}

interface PaginatedResponse {
  data: PackageItem[];
  current_page: number;
  last_page: number;
  total: number;
}

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const queryParts: string[] = [];
  if (params.category) queryParts.push(`category=${params.category}`);
  if (params.destination) queryParts.push(`destination=${params.destination}`);
  if (params.page) queryParts.push(`page=${params.page}`);
  if (params.search) queryParts.push(`search=${params.search}`);

  const queryStr = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  let result: PaginatedResponse = { data: [], current_page: 1, last_page: 1, total: 0 };
  try {
    result = await apiFetch<PaginatedResponse>(`/packages${queryStr}`);
  } catch {
    // API unavailable
  }

  const tourType = params.type as TourFilterType | undefined;
  const filteredData = tourType
    ? result.data.filter((pkg) => matchesTourFilter(pkg, tourType))
    : result.data;

  const currentFilters = [
    tourType && TOUR_FILTER_LABELS[tourType],
    params.category && `Category: ${params.category}`,
    params.destination && `Destination: ${params.destination}`,
    params.search && `Search: ${params.search}`,
  ].filter(Boolean);

  const pageTitle = tourType ? TOUR_FILTER_LABELS[tourType] : 'Tour Packages';

  return (
    <>
      <PageHero
        title={pageTitle}
        subtitle={`${filteredData.length} experience${filteredData.length !== 1 ? 's' : ''} in Doha, Qatar`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Packages' }]}
      />

      <section className="section-padding">
        <div className="container">
          {/* Tour type quick filters */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {TOUR_PACKAGE_FILTERS.map((f) => (
              <Link
                key={f.id}
                href={f.href}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '99px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  background: (f.id === 'all' && !tourType) || tourType === f.id ? 'var(--color-primary-600)' : 'var(--color-gray-100)',
                  color: (f.id === 'all' && !tourType) || tourType === f.id ? '#fff' : 'var(--color-gray-700)',
                }}
              >
                {f.label}
              </Link>
            ))}
          </div>

          {currentFilters.length > 0 && (
            <div style={{
              display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap',
              marginBottom: 'var(--spacing-8)',
            }}>
              {currentFilters.map((f, i) => (
                <span key={i} style={{
                  padding: '0.375rem 1rem', background: 'var(--color-primary-50)',
                  color: 'var(--color-primary-700)', borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-sm)', fontWeight: 500,
                }}>
                  {f}
                </span>
              ))}
              <a href="/packages" style={{
                padding: '0.375rem 1rem', background: 'var(--color-gray-100)',
                color: 'var(--color-gray-600)', borderRadius: 'var(--radius-full)',
                fontSize: 'var(--font-size-sm)', fontWeight: 500,
              }}>
                Clear Filters
              </a>
            </div>
          )}

          {filteredData.length > 0 ? (
            <>
              <div className="grid-auto">
                {filteredData.map((pkg, i) => (
                  <div key={pkg.id} className={`animate-fade-in-up delay-${(i % 3 + 1) * 100}`}>
                    <PackageCard
                      name={pkg.name}
                      slug={pkg.slug}
                      thumbnail={pkg.thumbnail}
                      price={pkg.price}
                      duration={pkg.duration}
                      duration_type={pkg.duration_type}
                      category={pkg.category}
                      destination={pkg.destination}
                      overview={pkg.overview}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination — only when not using client type filter */}
              {!tourType && result.last_page > 1 && (
                <div style={{
                  display: 'flex', justifyContent: 'center', gap: 'var(--spacing-2)',
                  marginTop: 'var(--spacing-12)',
                }}>
                  {Array.from({ length: result.last_page }, (_, i) => i + 1).map(page => {
                    const newParams = new URLSearchParams();
                    if (params.category) newParams.set('category', params.category);
                    if (params.destination) newParams.set('destination', params.destination);
                    newParams.set('page', String(page));
                    return (
                      <a
                        key={page}
                        href={`/packages?${newParams.toString()}`}
                        className={page === result.current_page ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
                      >
                        {page}
                      </a>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Package size={32} /></div>
              <h3 className="empty-state-title">No Packages Found</h3>
              <p className="empty-state-text">
                {currentFilters.length > 0
                  ? 'Try adjusting your filters to find more packages.'
                  : 'Check back soon — new packages are being designed.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
