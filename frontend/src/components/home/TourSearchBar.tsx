'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Compass, Plane, Calendar } from 'lucide-react';

const TOUR_TABS = [
  { id: 'all', label: 'All Tours', icon: Compass },
  { id: 'transit-8', label: '8+ Hrs Transit', icon: Plane },
  { id: 'transit-12', label: '12+ Hrs Transit', icon: Plane },
  { id: 'stopover', label: 'Stopover', icon: Calendar },
];

export default function TourSearchBar() {
  const router = useRouter();
  const [searchType, setSearchType] = useState('all');
  const [searchText, setSearchText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchType !== 'all') params.set('type', searchType);
    if (searchText.trim()) params.set('search', searchText.trim());
    const qs = params.toString();
    router.push(qs ? `/packages?${qs}` : '/packages');
  };

  return (
    <section
      aria-label="Find Doha tours"
      style={{ background: '#FAF8F5', borderBottom: '1px solid #E5E0D8' }}
      className="py-6 sm:py-7"
    >
      <div className="container">
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-4xl rounded-2xl border border-[#E5E0D8] bg-white p-3 sm:p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {TOUR_TABS.map((tab) => {
                const TabIcon = tab.icon;
                const active = searchType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchType(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B3D91] text-white'
                        : 'bg-[#FAF8F5] text-[#475569] hover:bg-[#ebf0f8] hover:text-[#0B3D91]'
                    }`}
                  >
                    <TabIcon size={13} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-[#64748b]">
              Hamad Airport &amp; Doha Pickups
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] p-1.5">
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
              <Search size={17} className="text-[#0B3D91] shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search Doha city tour, desert safari, Souq Waqif..."
                className="w-full bg-transparent text-sm font-medium text-[#061A3A] placeholder:text-[#64748b] outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-[#F5A623] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#061A3A] hover:bg-[#f7ad4d] transition-colors cursor-pointer shrink-0"
            >
              Search Tours
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
