/** Client/server helpers for tour package type filters */

export type TourFilterType = 'transit-8' | 'transit-12' | 'stopover' | 'holidays';

export const TOUR_FILTER_LABELS: Record<TourFilterType, string> = {
  'transit-8': '8+ Hours Transit / Layover',
  'transit-12': '12+ Hours Transit / Layover',
  stopover: 'Stopover in Doha (2–3 Days)',
  holidays: 'Holidays in Doha',
};

export function matchesTourFilter(
  pkg: { duration: number; duration_type?: string; name?: string; category?: string; overview?: string },
  type: TourFilterType
): boolean {
  const dt = pkg.duration_type || 'days';
  const name = `${pkg.name || ''} ${pkg.category || ''} ${pkg.overview || ''}`.toLowerCase();

  switch (type) {
    case 'transit-8':
      return (dt === 'hours' && pkg.duration >= 8) || name.includes('transit') || name.includes('layover');
    case 'transit-12':
      return (dt === 'hours' && pkg.duration >= 12) || name.includes('12 hour') || name.includes('12-hour');
    case 'stopover':
      return (dt === 'days' && pkg.duration >= 2 && pkg.duration <= 3) || name.includes('stopover');
    case 'holidays':
      return (dt === 'days' && pkg.duration >= 4) || name.includes('holiday') || name.includes('multi-day');
    default:
      return true;
  }
}
