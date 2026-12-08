"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Globe } from "lucide-react";

type Country = {
    id: number;
    name: string;
    code: string;
    slug: string;
    status: boolean;
};

export default function CountriesPage() {
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCountries();
    }, []);

    const fetchCountries = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<{ data: { data: Country[] } }>("/admin/countries");
            setCountries(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (id: number) => {
        try {
            await apiFetch(`/admin/countries/${id}/toggle-status`, { method: "PATCH" });
            fetchCountries();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteCountry = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await apiFetch(`/admin/countries/${id}`, { method: "DELETE" });
            fetchCountries();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <Globe className="w-8 h-8 shrink-0 text-[var(--color-primary-600)]" />
                        <h1 className="admin-page-title">Countries</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage platform countries.</p>
                </div>
                <button className="admin-btn-primary">+ Add Country</button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Code</th>
                            <th>Slug</th>
                            <th className="whitespace-nowrap">Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    <div className="animate-pulse">Loading countries...</div>
                                </td>
                            </tr>
                        ) : countries.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    No countries found.
                                </td>
                            </tr>
                        ) : (
                            countries.map((country) => (
                                <tr key={country.id}>
                                    <td className="font-medium">{country.name}</td>
                                    <td>{country.code}</td>
                                    <td className="text-[var(--color-gray-600)]">{country.slug}</td>
                                    <td>
                                        <button
                                            onClick={() => toggleStatus(country.id)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors ${country.status
                                                ? "bg-green-50 text-green-700 border border-green-200"
                                                : "bg-red-50 text-red-600 border border-red-200"
                                                }`}
                                        >
                                            {country.status ? "Active" : "Inactive"}
                                        </button>
                                    </td>
                                    <td className="text-right">
                                        <button className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
                                        <button onClick={() => deleteCountry(country.id)} className="text-[var(--color-error)] hover:opacity-80 transition-colors font-medium">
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
