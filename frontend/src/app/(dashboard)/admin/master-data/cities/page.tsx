"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Building2 } from "lucide-react";

type City = {
    id: number;
    region: { name: string; country: { name: string } };
    name: string;
    slug: string;
    status: boolean;
};

export default function CitiesPage() {
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCities();
    }, []);

    const fetchCities = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<{ data: { data: City[] } }>("/admin/cities");
            setCities(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (id: number) => {
        try {
            await apiFetch(`/admin/cities/${id}/toggle-status`, { method: "PATCH" });
            fetchCities();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteCity = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await apiFetch(`/admin/cities/${id}`, { method: "DELETE" });
            fetchCities();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <Building2 className="w-8 h-8 shrink-0 text-[var(--color-primary-600)]" />
                        <h1 className="admin-page-title">Cities</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage global cities.</p>
                </div>
                <button className="admin-btn-primary">+ Add City</button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Region & Country</th>
                            <th>Slug</th>
                            <th className="whitespace-nowrap">Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    <div className="animate-pulse">Loading cities...</div>
                                </td>
                            </tr>
                        ) : cities.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    No cities found.
                                </td>
                            </tr>
                        ) : (
                            cities.map((city) => (
                                <tr key={city.id}>
                                    <td className="font-medium">{city.name}</td>
                                    <td>
                                        {city.region?.name}, {city.region?.country?.name}
                                    </td>
                                    <td className="text-[var(--color-gray-600)]">{city.slug}</td>
                                    <td>
                                        <button
                                            onClick={() => toggleStatus(city.id)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors ${city.status
                                                ? "bg-green-50 text-green-700 border border-green-200"
                                                : "bg-red-50 text-red-600 border border-red-200"
                                                }`}
                                        >
                                            {city.status ? "Active" : "Inactive"}
                                        </button>
                                    </td>
                                    <td className="text-right">
                                        <button className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
                                        <button onClick={() => deleteCity(city.id)} className="text-[var(--color-error)] hover:opacity-80 transition-colors font-medium">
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
