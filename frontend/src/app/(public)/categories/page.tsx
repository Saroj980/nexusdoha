import { Metadata } from 'next';
import { apiFetch } from '@/lib/api';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { Layers, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tour Categories | Nexus Doha',
  description: 'Browse our tour categories — Desert Safaris, City Tours, Cultural Experiences, Luxury Cruises, and more. Find the perfect adventure in Qatar.',
};

export const dynamic = 'force-dynamic';

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  package_count: number;
}

export default async function CategoriesPage() {
  let categories: Category[] = [];
  try {
    const res = await apiFetch<{ data: Category[] }>('/categories');
    categories = res.data;
  } catch {
    // API unavailable
  }

  return (
    <>
      <PageHero
        title="Tour Categories"
        subtitle="Find the perfect experience tailored to your interests"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Categories' }]}
      />

      <section className="section-padding">
        <div className="container">
          {categories.length > 0 ? (
            <>
              <SectionHeading
                label="Browse By Type"
                title="Explore Our Categories"
                subtitle="From thrilling desert adventures to serene cultural journeys — something for everyone."
                centered
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-6)' }}>
                {categories.map((cat, i) => (
                  <Link
                    key={cat.id}
                    href={`/packages?category=${cat.slug}`}
                    className={`feature-card animate-fade-in-up delay-${(i % 3 + 1) * 100}`}
                    style={{ textDecoration: 'none', textAlign: 'left', cursor: 'pointer' }}
                  >
                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      marginBottom: 'var(--spacing-4)',
                    }}>
                      <div className="feature-icon" style={{ marginBottom: 0 }}>
                        <Layers size={24} />
                      </div>
                      <span style={{
                        background: 'var(--color-accent-50)', color: 'var(--color-accent-700)',
                        padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)',
                        fontSize: 'var(--font-size-xs)', fontWeight: 600,
                      }}>
                        {cat.package_count} Package{cat.package_count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <h3 className="feature-title" style={{ textAlign: 'left' }}>{cat.name}</h3>
                    <p className="feature-text" style={{ textAlign: 'left' }}>{cat.description}</p>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      marginTop: 'var(--spacing-4)', color: 'var(--color-primary-600)',
                      fontSize: 'var(--font-size-sm)', fontWeight: 600,
                    }}>
                      View Packages <ArrowRight size={16} />
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Layers size={32} /></div>
              <h3 className="empty-state-title">No Categories Available</h3>
              <p className="empty-state-text">Check back soon — categories are being curated.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
