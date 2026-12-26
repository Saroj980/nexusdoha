"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Building2 } from "lucide-react";
import MasterDataModal from "@/components/dashboard/MasterDataModal";

type City = {
    id: number;
    region_id?: number;
    region: { id?: number; name: string; country: { name: string } };
    name: string;
    slug: string;
    status: boolean;
};

type RegionOption = { id: number; name: string; country?: { name: string } };

export default function CitiesPage() {
    const [cities, setCities] = useState<City[]>([]);
    const [regions, setRegions] = useState<RegionOption[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<City | null>(null);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        fetchCities();
        apiFetch<{ data: { data: RegionOption[] } }>("/admin/regions")
            .then((res) => setRegions(res.data?.data || []))
            .catch(console.error);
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

    const openCreate = () => {
        setEditing(null);
        setFormError(null);
        setModalOpen(true);
    };

    const openEdit = (city: City) => {
        setEditing(city);
        setFormError(null);
        setModalOpen(true);
    };

    const handleSave = async (values: Record<string, string | boolean>) => {
        setSaving(true);
        setFormError(null);
        try {
            const payload = {
                name: String(values.name || "").trim(),
                region_id: Number(values.region_id),
                status: Boolean(values.status),
            };
            if (editing) {
                await apiFetch(`/admin/cities/${editing.id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/admin/cities", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });
            }
            setModalOpen(false);
            fetchCities();
        } catch (error: any) {
            setFormError(error?.message || "Failed to save city.");
        } finally {
            setSaving(false);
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
                <button type="button" onClick={openCreate} className="admin-btn-primary">+ Add City</button>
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
                                        <button type="button" onClick={() => openEdit(city)} className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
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

            <MasterDataModal
                open={modalOpen}
                title={editing ? "Edit City" : "Add City"}
                fields={[
                    {
                        name: "region_id",
                        label: "Region",
                        type: "select",
                        required: true,
                        placeholder: "Select Region",
                        options: regions.map((r) => ({
                            value: r.id,
                            label: r.country?.name ? `${r.name} (${r.country.name})` : r.name,
                        })),
                    },
                    { name: "name", label: "City Name", required: true, placeholder: "West Bay" },
                    { name: "status", label: "Active", type: "checkbox" },
                ]}
                initialValues={{
                    region_id: String(editing?.region_id || editing?.region?.id || ""),
                    name: editing?.name || "",
                    status: editing ? Boolean(editing.status) : true,
                }}
                saving={saving}
                error={formError}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSave}
            />
        </div>
    );
}
