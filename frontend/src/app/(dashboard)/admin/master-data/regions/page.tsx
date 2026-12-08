"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Map } from "lucide-react";

type Region = {
    id: number;
    country: { name: string };
    name: string;
    slug: string;
    status: boolean;
};

export default function RegionsPage() {
    const [regions, setRegions] = useState<Region[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRegions();
    }, []);

    const fetchRegions = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<{ data: { data: Region[] } }>("/admin/regions");
            setRegions(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (id: number) => {
        try {
            await apiFetch(`/admin/regions/${id}/toggle-status`, { method: "PATCH" });
            fetchRegions();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteRegion = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await apiFetch(`/admin/regions/${id}`, { method: "DELETE" });
            fetchRegions();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <Map className="w-8 h-8 shrink-0 text-[var(--color-primary-600)]" />
                        <h1 className="admin-page-title">Regions</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage geographic regions.</p>
                </div>
                <button className="admin-btn-primary">+ Add Region</button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Country</th>
                            <th>Slug</th>
                            <th className="whitespace-nowrap">Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    <div className="animate-pulse">Loading regions...</div>
                                </td>
                            </tr>
                        ) : regions.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    No regions found.
                                </td>
                            </tr>
                        ) : (
                            regions.map((region) => (
                                <tr key={region.id}>
                                    <td className="font-medium">{region.name}</td>
                                    <td>{region.country?.name || "-"}</td>
                                    <td className="text-[var(--color-gray-600)]">{region.slug}</td>
                                    <td>
                                        <button
                                            onClick={() => toggleStatus(region.id)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors ${region.status
                                                ? "bg-green-50 text-green-700 border border-green-200"
                                                : "bg-red-50 text-red-600 border border-red-200"
                                                }`}
                                        >
                                            {region.status ? "Active" : "Inactive"}
                                        </button>
                                    </td>
                                    <td className="text-right">
                                        <button className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
                                        <button onClick={() => deleteRegion(region.id)} className="text-[var(--color-error)] hover:opacity-80 transition-colors font-medium">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
