const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

export const getImageUrl = (path: string | null | undefined): string => {
  if (!path) return '/images/placeholder.jpg';
  // Already absolute or local frontend assets
  if (
    path.startsWith('http://') || 
    path.startsWith('https://') || 
    path.startsWith('/hero-') || 
    path.startsWith('/herobanner')
  ) {
    return path;
  }
  const base = BACKEND_URL.replace(/\/$/, '');
  const cleanedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanedPath}`;
};
