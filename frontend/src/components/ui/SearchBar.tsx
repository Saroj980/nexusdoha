'use client';

import { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface SearchResult {
  packages: Array<{ id: number; name: string; slug: string; price: number; type: string }>;
  destinations: Array<{ id: number; name: string; slug: string; type: string }>;
  categories: Array<{ id: number; name: string; slug: string; type: string }>;
}

export default function SearchBar({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (query.length < 2) {
      setResults(null);
      setIsOpen(false);
      return;
    }

    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
          setIsOpen(true);
        }
      } catch {
        // Silently fail
      }
    }, 350);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query]);

  const totalResults = results
    ? results.packages.length + results.destinations.length + results.categories.length
    : 0;

  return (
    <div className="search-input-wrapper" style={{ position: 'relative' }}>
      <SearchIcon size={20} className="search-icon" />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search packages, destinations, categories..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query.length >= 2 && setIsOpen(true)}
      />
      {query && (
        <button
          onClick={() => { setQuery(''); setIsOpen(false); }}
          style={{
            position: 'absolute', right: '1rem', top: '50%',
            transform: 'translateY(-50%)', background: 'transparent',
            border: 'none', color: 'var(--color-gray-400)', cursor: 'pointer',
            padding: '0.25rem',
          }}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}

      {isOpen && results && (
        <div
          className="animate-fade-in"
          style={{
            position: 'absolute', top: 'calc(100% + 0.5rem)',
            left: 0, right: 0, background: '#fff',
            borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--color-gray-100)', overflow: 'hidden',
            maxHeight: '400px', overflowY: 'auto', zIndex: 100,
          }}
        >
          {totalResults === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-gray-500)' }}>
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <>
              {results.packages.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.5rem 1rem', fontSize: 'var(--font-size-xs)',
                    fontWeight: 600, color: 'var(--color-gray-400)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                  }}>
                    Packages
                  </div>
                  {results.packages.map(item => (
                    <Link
                      key={item.id} href={`/packages/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', padding: '0.75rem 1rem',
                        transition: 'background 0.15s',
                        color: 'var(--color-gray-800)',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-gray-50)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <span>{item.name}</span>
                      {item.price && (
                        <span style={{ fontWeight: 600, color: 'var(--color-primary-700)' }}>
                          ${Number(item.price).toLocaleString()}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
              {results.destinations.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.5rem 1rem', fontSize: 'var(--font-size-xs)',
                    fontWeight: 600, color: 'var(--color-gray-400)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    borderTop: '1px solid var(--color-gray-100)',
                  }}>
                    Destinations
                  </div>
                  {results.destinations.map(item => (
                    <Link
                      key={item.id} href={`/destinations?region=${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display: 'block', padding: '0.75rem 1rem',
                        color: 'var(--color-gray-800)',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-gray-50)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
              {results.categories.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.5rem 1rem', fontSize: 'var(--font-size-xs)',
                    fontWeight: 600, color: 'var(--color-gray-400)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    borderTop: '1px solid var(--color-gray-100)',
                  }}>
                    Categories
                  </div>
                  {results.categories.map(item => (
                    <Link
                      key={item.id} href={`/packages?category=${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display: 'block', padding: '0.75rem 1rem',
                        color: 'var(--color-gray-800)',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-gray-50)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
