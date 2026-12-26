"use client";

import Link from "next/link";
import { TourPackageListItem } from "@/types/tour-package";
import {
  MapPin, Clock, DollarSign, Eye, Calendar, Star,
  MoreVertical, Edit, ExternalLink, ToggleLeft, Trash2,
} from "lucide-react";
import { useState } from "react";

interface Props {
  pkg: TourPackageListItem;
  onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TourPackageCard({ pkg, onToggleStatus, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const statusColor = pkg.visibility === 'public'
    ? 'bg-green-50 text-green-700 border-green-200'
    : pkg.visibility === 'draft'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-gray-100 text-gray-600 border-gray-200';

  return (
    <div
      className={`admin-section relative group transition-all duration-300 hover:shadow-lg ${
        menuOpen ? 'z-30' : 'hover:-translate-y-0.5'
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setMenuOpen(false); }}
    >
      {/* Cover */}
      <div className="relative h-40 bg-[var(--color-primary-50)] overflow-hidden rounded-t-[inherit]">
        {pkg.thumbnail ? (
          <img src={pkg.thumbnail} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-primary-300)]">
            <MapPin className="w-10 h-10" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {pkg.featured && (
          <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider bg-[var(--color-accent-500)] text-white px-2 py-0.5 rounded-full">
            Featured
          </span>
        )}
        <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor}`}>
          {pkg.visibility}
        </span>

        {/* Hover preview overlay */}
        {hover && (
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/30 backdrop-blur-[2px]">
            <Link href={`/admin/tour-packages/${pkg.id}/workspace`} className="admin-btn-primary text-xs py-1.5 px-3">
              Open Workspace
            </Link>
            <Link href={`/packages/${pkg.slug}`} target="_blank" className="admin-btn-secondary text-xs py-1.5 px-3 bg-white">
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/admin/tour-packages/${pkg.id}/workspace`} className="font-semibold text-[var(--color-primary-800)] hover:text-[var(--color-primary-600)] truncate block">
              {pkg.name}
            </Link>
            <p className="text-xs text-[var(--color-gray-500)] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 shrink-0" />
              {pkg.region?.name || '—'}, {pkg.country?.name || '—'}
            </p>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Package actions"
              className="admin-icon-btn p-1 cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 z-40 w-44 bg-white rounded-xl shadow-xl border border-[var(--color-gray-200)] py-1.5 text-sm">
                <Link
                  href={`/admin/tour-packages/edit/${pkg.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3.5 py-2 hover:bg-[var(--color-primary-50)] text-[var(--color-gray-800)]"
                >
                  <Edit className="w-3.5 h-3.5" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); onToggleStatus(pkg.id); }}
                  className="flex items-center gap-2 px-3.5 py-2 w-full text-left hover:bg-[var(--color-primary-50)] text-[var(--color-gray-800)] cursor-pointer"
                >
                  <ToggleLeft className="w-3.5 h-3.5" /> Toggle Status
                </button>
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); onDelete(pkg.id); }}
                  className="flex items-center gap-2 px-3.5 py-2 w-full text-left text-[var(--color-error)] hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-3 text-xs text-[var(--color-gray-600)]">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{pkg.duration} {pkg.duration_type === 'hours' ? (pkg.duration === 1 ? 'hr' : 'hrs') : (pkg.duration === 1 ? 'day' : 'days')}</span>
          <span className="flex items-center gap-1 font-semibold text-[var(--color-primary-700)]"><DollarSign className="w-3 h-3" />{Number(pkg.price).toLocaleString()}</span>
          {pkg.average_rating != null && pkg.average_rating > 0 && (
            <span className="flex items-center gap-1"><Star className="w-3 h-3 text-[var(--color-accent-500)]" />{pkg.average_rating}</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--color-gray-100)] text-[10px] text-[var(--color-gray-500)]">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{pkg.views_count ?? 0}</span>
            <span className="flex items-center gap-0.5"><Calendar className="w-3 h-3" />{pkg.bookings_count ?? 0}</span>
          </span>
          <span>Updated {new Date(pkg.updated_at).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
