import React, { useState, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';

interface SearchProps {
    onSearch: (value: string) => void;
    placeholder?: string;
    debounceTime?: number;
}

export function Search({ onSearch, placeholder = "Search...", debounceTime = 300 }: SearchProps) {
    const [query, setQuery] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(query);
        }, debounceTime);

        return () => clearTimeout(timer);
    }, [query, onSearch, debounceTime]);

    return (
        <div className="relative rounded-xl shadow-sm max-w-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="h-5 w-5 admin-input-icon" aria-hidden="true" />
            </div>
            <input
                type="text"
                className="admin-input block w-full rounded-xl border border-[var(--color-gray-300)] py-2 pl-10 pr-3 text-[var(--color-gray-900)] placeholder:text-[var(--color-gray-500)] sm:text-sm"
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    );
}
