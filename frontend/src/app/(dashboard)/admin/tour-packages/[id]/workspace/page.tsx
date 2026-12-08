"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { TourPackageAnalytics } from "@/types/tour-package";
import ItineraryBuilder from "@/components/dashboard/TourPackages/ItineraryBuilder";
import ItineraryTimeline from "@/components/dashboard/TourPackages/ItineraryTimeline";
import {
  LayoutDashboard, DollarSign, Route, Images, Calendar, Star,
  BarChart3, Search, Activity, Edit, ExternalLink, Eye,
} from "lucide-react";

type Tab = 'overview' | 'pricing' | 'itinerary' | 'gallery' | 'bookings' | 'reviews' | 'analytics' | 'seo' | 'activity';

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'pricing', label: 'Pricing', icon: DollarSign },
  { key: 'itinerary', label: 'Itinerary', icon: Route },
  { key: 'gallery', label: 'Gallery', icon: Images },
  { key: 'bookings', label: 'Bookings', icon: Calendar },
  { key: 'reviews', label: 'Reviews', icon: Star },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'seo', label: 'SEO', icon: Search },
  { key: 'activity', label: 'Activity', icon: Activity },
];

export default function TourPackageWorkspacePage() {
  const { id } = useParams();
  const [pkg, setPkg] = useState<any>(null);
  const [analytics, setAnalytics] = useState<TourPackageAnalytics | null>(null);
  const [activity, setActivity] = useState<any[]>([]);
  const [tab, setTab] = useState<Tab>('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      apiFetch<any>(`/admin/tour-packages/${id}/workspace`),
      apiFetch<any>(`/admin/tour-packages/${id}/analytics`),
      apiFetch<any>(`/admin/tour-packages/${id}/activity`),
    ]).then(([w, a, act]) => {
      setPkg(w.data);
      setAnalytics(a.data);
      setActivity(act.data || []);
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary-600)] border-t-transparent" />
      </div>
    );
  }

  if (!pkg) return <div className="text-center py-20">Package not found</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div className="flex items-start gap-4">
          {pkg.thumbnail && (
            <img src={pkg.thumbnail} alt="" className="w-20 h-20 rounded-xl object-cover border border-[var(--color-gray-200)]" />
          )}
          <div>
            <h1 className="admin-page-title">{pkg.name}</h1>
            <p className="admin-page-subtitle">
              {pkg.region?.name}, {pkg.country?.name} · {pkg.duration} {pkg.duration_type}
            </p>
            <div className="flex gap-2 mt-2">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${pkg.visibility === 'public' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                {pkg.visibility}
              </span>
              {pkg.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-accent-50)] text-[var(--color-accent-700)]">Featured</span>}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/admin/tour-packages/edit/${id}`} className="admin-btn-secondary">
            <Edit className="w-4 h-4" /> Edit Wizard
          </Link>
          {pkg.visibility === 'public' && (
            <Link href={`/packages/${pkg.slug}`} target="_blank" className="admin-btn-primary">
              <ExternalLink className="w-4 h-4" /> View Live
            </Link>
          )}
        </div>
      </div>

      {/* Analytics strip */}
      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Views', value: analytics.views, icon: Eye },
            { label: 'Requests', value: analytics.booking_requests, icon: Calendar },
            { label: 'Confirmed', value: analytics.confirmed_bookings, icon: Calendar },
            { label: 'Conversion', value: `${analytics.conversion_rate}%`, icon: BarChart3 },
            { label: 'Revenue', value: `${analytics.revenue.toLocaleString()} QAR`, icon: DollarSign },
          ].map(item => (
            <div key={item.label} className="admin-section p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--color-gray-500)]">
                <item.icon className="w-3.5 h-3.5" /> {item.label}
              </div>
              <p className="text-lg font-bold text-[var(--color-primary-800)] mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="admin-section overflow-hidden">
        <div className="flex overflow-x-auto border-b border-[var(--color-gray-200)] bg-[var(--color-gray-50)]">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                tab === t.key
                  ? 'border-[var(--color-primary-600)] text-[var(--color-primary-800)] bg-white'
                  : 'border-transparent text-[var(--color-gray-600)] hover:text-[var(--color-primary-700)]'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-3">
                <h3 className="font-semibold text-[var(--color-primary-800)]">Description</h3>
                <p className="text-[var(--color-gray-700)]">{pkg.short_description || pkg.overview || '—'}</p>
                <p className="text-[var(--color-gray-600)]">{pkg.long_description || '—'}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-[var(--color-primary-800)]">Details</h3>
                <p><span className="text-[var(--color-gray-500)]">Type:</span> {pkg.tour_type}</p>
                <p><span className="text-[var(--color-gray-500)]">Difficulty:</span> {pkg.difficulty}</p>
                <p><span className="text-[var(--color-gray-500)]">Best time:</span> {pkg.best_time || '—'}</p>
                <p><span className="text-[var(--color-gray-500)]">Languages:</span> {(pkg.languages || []).join(', ')}</p>
                <p><span className="text-[var(--color-gray-500)]">Rating:</span> {pkg.average_rating} ★</p>
              </div>
            </div>
          )}

          {tab === 'pricing' && (
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="admin-section p-4"><p className="text-[var(--color-gray-500)]">Adult</p><p className="text-xl font-bold">{pkg.price} {pkg.currency}</p></div>
              <div className="admin-section p-4"><p className="text-[var(--color-gray-500)]">Child</p><p className="text-xl font-bold">{pkg.child_price || '—'} {pkg.currency}</p></div>
              <div className="admin-section p-4"><p className="text-[var(--color-gray-500)]">Private</p><p className="text-xl font-bold">{pkg.private_tour_price || '—'} {pkg.currency}</p></div>
            </div>
          )}

          {tab === 'itinerary' && (
            <div className="grid xl:grid-cols-2 gap-6">
              <ItineraryBuilder packageId={Number(id)} />
              <ItineraryTimeline packageId={Number(id)} />
            </div>
          )}

          {tab === 'gallery' && (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {(pkg.gallery || []).map((img: { id: number; url: string }) => (
                <img key={img.id} src={img.url} alt="" className="rounded-xl w-full h-28 object-cover border" />
              ))}
              {(!pkg.gallery || pkg.gallery.length === 0) && <p className="text-[var(--color-gray-500)]">No gallery images yet.</p>}
            </div>
          )}

          {tab === 'analytics' && analytics && (
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="admin-section p-4"><p className="text-[var(--color-gray-500)]">Popular Travel Month</p><p className="font-bold text-lg">{analytics.popular_travel_month}</p></div>
              <div className="admin-section p-4"><p className="text-[var(--color-gray-500)]">Average Rating</p><p className="font-bold text-lg">{analytics.average_rating} ★</p></div>
            </div>
          )}

          {tab === 'seo' && (
            <div className="space-y-3 text-sm">
              <p><span className="font-medium">Title:</span> {pkg.seo_title || '—'}</p>
              <p><span className="font-medium">Description:</span> {pkg.seo_description || '—'}</p>
              <p><span className="font-medium">Keywords:</span> {pkg.seo_keywords || '—'}</p>
            </div>
          )}

          {tab === 'activity' && (
            <div className="space-y-3">
              {activity.length === 0 && <p className="text-[var(--color-gray-500)]">No activity yet.</p>}
              {activity.map((log: any) => (
                <div key={log.id} className="flex gap-3 items-start border-l-2 border-[var(--color-primary-200)] pl-4 py-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent-500)] mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{log.description}</p>
                    <p className="text-xs text-[var(--color-gray-500)]">{log.action} · {new Date(log.created_at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {(tab === 'bookings' || tab === 'reviews') && (
            <p className="text-[var(--color-gray-500)] text-sm">View bookings in the <Link href="/admin/bookings" className="text-[var(--color-primary-600)] underline">Bookings module</Link>.</p>
          )}
        </div>
      </div>
    </div>
  );
}
