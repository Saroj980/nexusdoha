"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import TourPackageCard from "@/components/dashboard/TourPackages/TourPackageCard";
import { TourPackageListItem } from "@/types/tour-package";
import { 
    Map, Plus, Search, SlidersHorizontal, RefreshCw, 
    ChevronLeft, ChevronRight, LayoutGrid, List,
} from "lucide-react";

export default function TourPackagesPage() {
    const [packages, setPackages] = useState<TourPackageListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

    // Dynamic Filter lists
    const [countries, setCountries] = useState<any[]>([]);
    const [regions, setRegions] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);

    // Filter local & API states
    const [search, setSearch] = useState("");
    const [countryId, setCountryId] = useState("");
    const [regionId, setRegionId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [status, setStatus] = useState("");
    const [featured, setFeatured] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [minDuration, setMinDuration] = useState("");
    const [maxDuration, setMaxDuration] = useState("");

    // Sorting states
    const [orderBy, setOrderBy] = useState("id");
    const [sortBy, setSortBy] = useState("desc");

    // Pagination states
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(12);
    const [total, setTotal] = useState(0);
    const [lastPage, setLastPage] = useState(1);

    // Toggle advanced filters panel
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const [cRes, rRes, catRes] = await Promise.all([
                    apiFetch<any>("/admin/countries"),
                    apiFetch<any>("/admin/regions"),
                    apiFetch<any>("/admin/categories")
                ]);
                setCountries(cRes.data.data);
                setRegions(rRes.data.data);
                setCategories(catRes.data.data);
            } catch (error) {
                console.error("Failed to fetch dropdown filters", error);
            }
        };
        fetchFilters();
    }, []);

    const fetchPackages = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams({
                page: page.toString(),
                per_page: perPage.toString(),
                order_by: orderBy,
                sort_by: sortBy,
            });

            if (search) queryParams.append("search", search);
            if (countryId) queryParams.append("country_id", countryId);
            if (regionId) queryParams.append("region_id", regionId);
            if (categoryId) queryParams.append("category_id", categoryId);
            if (status !== "") queryParams.append("status", status);
            if (featured !== "") queryParams.append("featured", featured);
            if (minPrice) queryParams.append("min_price", minPrice);
            if (maxPrice) queryParams.append("max_price", maxPrice);
            if (minDuration) queryParams.append("min_duration", minDuration);
            if (maxDuration) queryParams.append("max_duration", maxDuration);

            const res = await apiFetch<any>(`/admin/tour-packages?${queryParams.toString()}`);
            setPackages(res.data.data);
            setTotal(res.data.total);
            setLastPage(res.data.last_page);
        } catch (error) {
            console.error("Failed to load tour packages", error);
        } finally {
            setLoading(false);
        }
    };

    // Load data when paging/sorting/dropdown filters change
    useEffect(() => {
        fetchPackages();
    }, [page, perPage, orderBy, sortBy, countryId, regionId, categoryId, status, featured]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        fetchPackages();
    };

    const resetFilters = () => {
        setSearch("");
        setCountryId("");
        setRegionId("");
        setCategoryId("");
        setStatus("");
        setFeatured("");
        setMinPrice("");
        setMaxPrice("");
        setMinDuration("");
        setMaxDuration("");
        setOrderBy("id");
        setSortBy("desc");
        setPage(1);
    };

    const handleSort = (column: string) => {
        if (orderBy === column) {
            setSortBy(sortBy === "asc" ? "desc" : "asc");
        } else {
            setOrderBy(column);
            setSortBy("asc");
        }
        setPage(1);
    };

    const toggleStatus = async (id: number) => {
        try {
            await apiFetch(`/admin/tour-packages/${id}/toggle-status`, { method: "PATCH" });
            fetchPackages();
        } catch (error) {
            console.error(error);
        }
    };

    const deletePackage = async (id: number) => {
        if (!confirm("Are you sure you want to delete this package?")) return;
        try {
            await apiFetch(`/admin/tour-packages/${id}`, { method: "DELETE" });
            fetchPackages();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="admin-page">
            {/* Header section */}
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <Map className="w-8 h-8 text-[var(--color-primary-600)] shrink-0" />
                        <h1 className="admin-page-title">Tour Packages</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage tour packages, pricing, durations, and destinations.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex rounded-lg border border-[var(--color-gray-300)] overflow-hidden">
                        <button onClick={() => setViewMode('cards')} className={`p-2 ${viewMode === 'cards' ? 'bg-[var(--color-primary-600)] text-white' : 'bg-white text-[var(--color-gray-600)]'}`}>
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button onClick={() => setViewMode('table')} className={`p-2 ${viewMode === 'table' ? 'bg-[var(--color-primary-600)] text-white' : 'bg-white text-[var(--color-gray-600)]'}`}>
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                    <Link href="/admin/tour-packages/create">
                        <button className="admin-btn-primary">
                            <Plus className="w-5 h-5" /> Add Package
                        </button>
                    </Link>
                </div>
            </div>

            {/* Search and Filters Controls */}
            <div className="admin-section mb-6">
                <div className="admin-section-body">
                <form onSubmit={handleSearchSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col xl:flex-row gap-3 xl:items-center justify-between">
                        {/* Search Input */}
                        <div className="relative w-full xl:w-72 shrink-0">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 admin-input-icon" />
                            </span>
                            <input
                                type="text"
                                placeholder="Search by name or description..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none text-gray-900 transition-all"
                            />
                        </div>

                        {/* Dropdowns */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full xl:flex-1">
                            <select
                                value={countryId}
                                onChange={(e) => { setCountryId(e.target.value); setPage(1); }}
                                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 focus:ring-2 focus:ring-[#0B3D91] outline-none cursor-pointer"
                            >
                                <option value="">All Countries</option>
                                {countries.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>

                            <select
                                value={regionId}
                                onChange={(e) => { setRegionId(e.target.value); setPage(1); }}
                                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 focus:ring-2 focus:ring-[#0B3D91] outline-none cursor-pointer"
                            >
                                <option value="">All Regions</option>
                                {regions.map((r) => (
                                    <option key={r.id} value={r.id}>{r.name}</option>
                                ))}
                            </select>

                            <select
                                value={categoryId}
                                onChange={(e) => { setCategoryId(e.target.value); setPage(1); }}
                                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 focus:ring-2 focus:ring-[#0B3D91] outline-none cursor-pointer"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>

                            <select
                                value={status}
                                onChange={(e) => { setStatus(e.target.value); setPage(1); }}
                                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 focus:ring-2 focus:ring-[#0B3D91] outline-none cursor-pointer col-span-2 sm:col-span-1"
                            >
                                <option value="">All Statuses</option>
                                <option value="true">Active Only</option>
                                <option value="false">Inactive Only</option>
                            </select>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-2 w-full sm:w-auto justify-end">
                            <button
                                type="button"
                                onClick={() => setShowFilters(!showFilters)}
                                className={`px-4 py-2.5 rounded-xl border text-sm flex items-center gap-2 font-medium transition-colors ${
                                    showFilters
                                        ? "bg-[#0B3D91]/10 border-[#0B3D91]/30 text-[#0B3D91]"
                                        : "bg-gray-50 border-gray-200 hover:bg-white text-gray-700"
                                }`}
                            >
                                <SlidersHorizontal className="w-4 h-4" /> Filters
                            </button>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 hover:bg-white text-sm flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
                            >
                                <RefreshCw className="w-4 h-4" /> Reset
                            </button>
                        </div>
                    </div>

                    {/* Advanced filter toggled panel */}
                    {showFilters && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 mt-2 bg-gray-50/50 rounded-xl border border-gray-200 animate-in fade-in duration-200">
                            {/* Featured status */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-500 font-medium">Featured Package</label>
                                <select
                                    value={featured}
                                    onChange={(e) => { setFeatured(e.target.value); setPage(1); }}
                                    className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 outline-none"
                                >
                                    <option value="">All</option>
                                    <option value="true">Featured Only</option>
                                    <option value="false">Standard Only</option>
                                </select>
                            </div>

                            {/* Price range */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-500 font-medium">Price Range ($)</label>
                                <div className="flex gap-2 items-center">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-900 outline-none"
                                    />
                                    <span className="text-gray-500 text-xs">to</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-900 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Duration range */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-500 font-medium">Duration (Days)</label>
                                <div className="flex gap-2 items-center">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={minDuration}
                                        onChange={(e) => setMinDuration(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-900 outline-none"
                                    />
                                    <span className="text-gray-500 text-xs">to</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={maxDuration}
                                        onChange={(e) => setMaxDuration(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-900 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Apply Button */}
                            <div className="flex items-end justify-end">
                                <button
                                    type="submit"
                                    className="w-full bg-[#0B3D91] hover:bg-[#093275] transition-colors text-white py-2 rounded-lg text-xs font-semibold"
                                >
                                    Apply Advanced Filters
                                </button>
                            </div>
                        </div>
                    )}
                </form>
                </div>
            </div>

            {/* Package grid / table */}
            {viewMode === 'cards' ? (
                loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-8 h-8 rounded-full border-2 border-[var(--color-primary-600)] border-t-transparent animate-spin" />
                    </div>
                ) : packages.length === 0 ? (
                    <div className="admin-section p-16 text-center text-[var(--color-gray-500)]">
                        <Map className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p className="font-semibold">No packages found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {packages.map(pkg => (
                            <TourPackageCard key={pkg.id} pkg={pkg} onToggleStatus={toggleStatus} onDelete={deletePackage} />
                        ))}
                    </div>
                )
            ) : (
            <div className="admin-table-wrap mb-6">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th className="cursor-pointer" onClick={() => handleSort("name")}>Package Name</th>
                            <th>Category</th>
                            <th>Destination</th>
                            <th className="cursor-pointer" onClick={() => handleSort("price")}>Price</th>
                            <th className="cursor-pointer" onClick={() => handleSort("duration")}>Duration</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} className="text-center py-12">Loading...</td></tr>
                        ) : packages.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-12">No packages found</td></tr>
                        ) : (
                            packages.map((pkg) => (
                                <tr key={pkg.id}>
                                    <td className="font-semibold">
                                        <Link href={`/admin/tour-packages/${pkg.id}/workspace`} className="hover:text-[var(--color-primary-600)]">{pkg.name}</Link>
                                    </td>
                                    <td>{pkg.category?.name}</td>
                                    <td>{pkg.region?.name}</td>
                                    <td>{Number(pkg.price).toLocaleString()}</td>
                                    <td>{pkg.duration} {pkg.duration_type === 'hours' ? 'hrs' : 'days'}</td>
                                    <td><span className="text-xs capitalize">{pkg.visibility || (pkg.status ? 'active' : 'inactive')}</span></td>
                                    <td className="text-right space-x-2">
                                        <Link href={`/admin/tour-packages/edit/${pkg.id}`} className="text-[var(--color-primary-600)] text-sm">Edit</Link>
                                        <button onClick={() => deletePackage(pkg.id)} className="text-[var(--color-error)] text-sm">Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            )}

            {/* Pagination Controls Footer */}
            {total > 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-4 border border-gray-200 shadow-md">
                    {/* Showing counter */}
                    <div className="text-sm text-gray-500">
                        Showing <span className="font-semibold text-gray-800">{packages.length > 0 ? (page - 1) * perPage + 1 : 0}</span> to{" "}
                        <span className="font-semibold text-gray-800">
                            {Math.min(page * perPage, total)}
                        </span>{" "}
                        of <span className="font-semibold text-gray-800">{total}</span> packages
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4">
                        {/* Per page limit selector */}
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Per page:</span>
                            <select
                                value={perPage}
                                onChange={(e) => {
                                    setPerPage(parseInt(e.target.value));
                                    setPage(1);
                                }}
                                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-700 outline-none cursor-pointer"
                            >
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={12}>12</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                            </select>
                        </div>

                        {/* Page navigation */}
                        <div className="flex items-center gap-1.5">
                            <button
                                onClick={() => setPage(Math.max(1, page - 1))}
                                disabled={page === 1 || loading}
                                className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-white disabled:opacity-30 disabled:hover:bg-gray-50 transition-colors text-gray-700"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            
                            <span className="text-xs text-gray-700 px-2.5">
                                Page <span className="font-semibold text-gray-900">{page}</span> of <span className="font-semibold text-gray-900">{lastPage}</span>
                            </span>

                            <button
                                onClick={() => setPage(Math.min(lastPage, page + 1))}
                                disabled={page === lastPage || loading}
                                className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-white disabled:opacity-30 disabled:hover:bg-gray-50 transition-colors text-gray-700"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
