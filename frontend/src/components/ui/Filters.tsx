import React from 'react';
import { Filter } from 'lucide-react';

interface FiltersProps {
    children: React.ReactNode;
}

export function Filters({ children }: FiltersProps) {
    return (
        <div className="admin-section mb-6">
            <div className="admin-section-header">
                <Filter className="w-4 h-4" />
                Filters
            </div>
            <div className="admin-section-body flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 flex flex-wrap gap-4 w-full">
                    {children}
                </div>
            </div>
        </div>
    );
}
