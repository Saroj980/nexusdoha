export type DurationType = 'days' | 'hours';
export type TourType = 'group' | 'private' | 'semi_private' | 'self_guided';
export type Difficulty = 'easy' | 'moderate' | 'challenging';
export type Visibility = 'public' | 'private' | 'draft' | 'archived';

export interface TourPackageFaq {
  id?: number;
  question: string;
  answer: string;
  sort_order?: number;
}

export interface ItineraryDay {
  id?: number;
  day_number: number;
  sort_order?: number;
  title: string;
  time?: string;
  description?: string;
  location?: string;
  meals?: string[];
  accommodation?: string;
  notes?: string;
  gallery?: Array<{ id: number; url: string }>;
}

export interface TourPackageFormData {
  name: string;
  slug: string;
  country_id: string;
  region_id: string;
  category_id: string;
  duration: string;
  duration_type: DurationType;
  tour_type: TourType;
  status: boolean;
  visibility: Visibility;
  featured: boolean;
  short_description: string;
  long_description: string;
  overview: string;
  highlights: string;
  best_time: string;
  difficulty: Difficulty;
  languages: string;
  price: string;
  child_price: string;
  private_tour_price: string;
  discount_type: '' | 'percent' | 'fixed';
  discount_value: string;
  currency: string;
  group_size_min: string;
  group_size_max: string;
  pickup_location: string;
  cancellation_policy: string;
  perfect_for: string;
  inclusions: string;
  exclusions: string;
  faqs: TourPackageFaq[];
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  og_image: string;
  map_lat: string;
  map_lng: string;
  average_rating: string;
}

export interface TourPackageListItem {
  id: number;
  name: string;
  slug: string;
  price: number;
  duration: number;
  duration_type?: DurationType;
  status: boolean;
  visibility: Visibility;
  featured: boolean;
  views_count?: number;
  bookings_count?: number;
  average_rating?: number;
  updated_at: string;
  thumbnail?: string;
  country?: { name: string };
  region?: { name: string };
  category?: { name: string };
}

export interface TourPackageAnalytics {
  views: number;
  booking_requests: number;
  confirmed_bookings: number;
  conversion_rate: number;
  revenue: number;
  average_rating: number;
  popular_travel_month: string;
}

export interface PublicTourPackage {
  id: number;
  name: string;
  slug: string;
  overview: string;
  short_description?: string;
  long_description?: string;
  price: string;
  effective_price?: string;
  child_price?: string | null;
  private_tour_price?: string | null;
  discount_type?: string | null;
  discount_value?: string | null;
  currency?: string;
  duration: number;
  duration_type?: DurationType;
  tour_type?: TourType;
  best_time?: string;
  difficulty?: Difficulty;
  languages?: string[];
  group_size_min?: number;
  group_size_max?: number;
  pickup_location?: string;
  cancellation_policy?: string;
  perfect_for?: string[];
  average_rating?: number;
  featured: boolean;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  faqs?: TourPackageFaq[];
  category: string;
  destination: string;
  country: string;
  map_lat?: number;
  map_lng?: number;
  map_route?: Array<{ lat: number; lng: number; label?: string }>;
  thumbnail: string;
  gallery: Array<{ id: number; url: string; name?: string; alt?: string }>;
  itinerary: ItineraryDay[];
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  og_image?: string;
}

export const WIZARD_STEPS = [
  { id: 1, key: 'basic', label: 'Basic Info', icon: 'Info' },
  { id: 2, key: 'overview', label: 'Overview', icon: 'FileText' },
  { id: 3, key: 'pricing', label: 'Pricing', icon: 'DollarSign' },
  { id: 4, key: 'itinerary', label: 'Itinerary', icon: 'Route' },
  { id: 5, key: 'gallery', label: 'Gallery', icon: 'Images' },
  { id: 6, key: 'inclusions', label: "Inclusions & Exclusions", icon: 'ListChecks' },
  { id: 7, key: 'faqs', label: 'FAQs', icon: 'HelpCircle' },
  { id: 8, key: 'seo', label: 'SEO', icon: 'Search' },
  { id: 9, key: 'publish', label: 'Preview', icon: 'Eye' },
] as const;

export function defaultFormData(initial?: Partial<TourPackageFormData>): TourPackageFormData {
  return {
    name: '',
    slug: '',
    country_id: '',
    region_id: '',
    category_id: '',
    duration: '1',
    duration_type: 'days',
    tour_type: 'group',
    status: true,
    visibility: 'draft',
    featured: false,
    short_description: '',
    long_description: '',
    overview: '',
    highlights: '',
    best_time: '',
    difficulty: 'easy',
    languages: 'English, Arabic',
    price: '',
    child_price: '',
    private_tour_price: '',
    discount_type: '',
    discount_value: '',
    currency: 'QAR',
    group_size_min: '2',
    group_size_max: '15',
    pickup_location: '',
    cancellation_policy: '',
    perfect_for: '',
    inclusions: '',
    exclusions: '',
    faqs: [],
    seo_title: '',
    seo_description: '',
    seo_keywords: '',
    og_image: '',
    map_lat: '',
    map_lng: '',
    average_rating: '4.5',
    ...initial,
  };
}

export function packageToFormData(pkg: Record<string, unknown>): TourPackageFormData {
  return defaultFormData({
    name: (pkg.name as string) || '',
    slug: (pkg.slug as string) || '',
    country_id: pkg.country_id?.toString() || '',
    region_id: pkg.region_id?.toString() || '',
    category_id: pkg.category_id?.toString() || '',
    duration: pkg.duration?.toString() || '1',
    duration_type: (pkg.duration_type as DurationType) || 'days',
    tour_type: (pkg.tour_type as TourType) || 'group',
    status: Boolean(pkg.status),
    visibility: (pkg.visibility as Visibility) || 'draft',
    featured: Boolean(pkg.featured),
    short_description: (pkg.short_description as string) || '',
    long_description: (pkg.long_description as string) || '',
    overview: (pkg.overview as string) || '',
    highlights: Array.isArray(pkg.highlights) ? (pkg.highlights as string[]).join('\n') : '',
    best_time: (pkg.best_time as string) || '',
    difficulty: (pkg.difficulty as Difficulty) || 'easy',
    languages: Array.isArray(pkg.languages) ? (pkg.languages as string[]).join(', ') : 'English',
    price: pkg.price?.toString() || '',
    child_price: pkg.child_price?.toString() || '',
    private_tour_price: pkg.private_tour_price?.toString() || '',
    discount_type: (pkg.discount_type as '' | 'percent' | 'fixed') || '',
    discount_value: pkg.discount_value?.toString() || '',
    currency: (pkg.currency as string) || 'QAR',
    group_size_min: pkg.group_size_min?.toString() || '',
    group_size_max: pkg.group_size_max?.toString() || '',
    pickup_location: (pkg.pickup_location as string) || '',
    cancellation_policy: (pkg.cancellation_policy as string) || '',
    perfect_for: Array.isArray(pkg.perfect_for) ? (pkg.perfect_for as string[]).join('\n') : '',
    inclusions: Array.isArray(pkg.inclusions) ? (pkg.inclusions as string[]).join('\n') : '',
    exclusions: Array.isArray(pkg.exclusions) ? (pkg.exclusions as string[]).join('\n') : '',
    faqs: Array.isArray(pkg.faqs) ? (pkg.faqs as TourPackageFaq[]) : [],
    seo_title: (pkg.seo_title as string) || '',
    seo_description: (pkg.seo_description as string) || '',
    seo_keywords: (pkg.seo_keywords as string) || '',
    og_image: (pkg.og_image as string) || '',
    map_lat: pkg.map_lat?.toString() || '',
    map_lng: pkg.map_lng?.toString() || '',
    average_rating: pkg.average_rating?.toString() || '4.5',
  });
}

export function formDataToPayload(form: TourPackageFormData) {
  const lines = (text: string) => text.split('\n').map(l => l.trim()).filter(Boolean);
  const langs = form.languages.split(',').map(l => l.trim()).filter(Boolean);

  return {
    name: form.name,
    slug: form.slug,
    country_id: parseInt(form.country_id, 10),
    region_id: parseInt(form.region_id, 10),
    category_id: parseInt(form.category_id, 10),
    duration: parseInt(form.duration, 10),
    duration_type: form.duration_type,
    tour_type: form.tour_type,
    status: form.status,
    visibility: form.visibility,
    featured: form.featured,
    short_description: form.short_description,
    long_description: form.long_description,
    overview: form.overview || form.short_description,
    highlights: lines(form.highlights),
    best_time: form.best_time,
    difficulty: form.difficulty,
    languages: langs,
    price: parseFloat(form.price) || 0,
    child_price: form.child_price ? parseFloat(form.child_price) : null,
    private_tour_price: form.private_tour_price ? parseFloat(form.private_tour_price) : null,
    discount_type: form.discount_type || null,
    discount_value: form.discount_value ? parseFloat(form.discount_value) : null,
    currency: form.currency,
    group_size_min: form.group_size_min ? parseInt(form.group_size_min, 10) : null,
    group_size_max: form.group_size_max ? parseInt(form.group_size_max, 10) : null,
    pickup_location: form.pickup_location,
    cancellation_policy: form.cancellation_policy,
    perfect_for: lines(form.perfect_for),
    inclusions: lines(form.inclusions),
    exclusions: lines(form.exclusions),
    faqs: form.faqs,
    seo_title: form.seo_title,
    seo_description: form.seo_description,
    seo_keywords: form.seo_keywords,
    og_image: form.og_image,
    map_lat: form.map_lat ? parseFloat(form.map_lat) : null,
    map_lng: form.map_lng ? parseFloat(form.map_lng) : null,
    average_rating: form.average_rating ? parseFloat(form.average_rating) : null,
  };
}
