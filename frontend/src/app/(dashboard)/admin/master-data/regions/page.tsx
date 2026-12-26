"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Map } from "lucide-react";
import MasterDataModal from "@/components/dashboard/MasterDataModal";

type Region = {
    id: number;
    country_id?: number;
    country: { id?: number; name: string };
    name: string;
    slug: string;
    status: boolean;
};

type CountryOption = { id: number; name: string };

export default function RegionsPage() {
    const [regions, setRegions] = useState<Region[]>([]);
    const [countries, setCountries] = useState<CountryOption[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Region | null>(null);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        fetchRegions();
        apiFetch<{ data: { data: CountryOption[] } }>("/admin/countries")
            .then((res) => setCountries(res.data?.data || []))
            .catch(console.error);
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

    const openCreate = () => {
        setEditing(null);
        setFormError(null);
        setModalOpen(true);
    };

    const openEdit = (region: Region) => {
        setEditing(region);
        setFormError(null);
        setModalOpen(true);
    };

    const handleSave = async (values: Record<string, string | boolean>) => {
        setSaving(true);
        setFormError(null);
        try {
            const payload = {
                name: String(values.name || "").trim(),
                country_id: Number(values.country_id),
                status: Boolean(values.status),
            };
            if (editing) {
                await apiFetch(`/admin/regions/${editing.id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/admin/regions", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });
            }
            setModalOpen(false);
            fetchRegions();
        } catch (error: any) {
            setFormError(error?.message || "Failed to save region.");
        } finally {
            setSaving(false);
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
                <button type="button" onClick={openCreate} className="admin-btn-primary">+ Add Region</button>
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
                                        <button type="button" onClick={() => openEdit(region)} className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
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

            <MasterDataModal
                open={modalOpen}
                title={editing ? "Edit Region" : "Add Region"}
                fields={[
                    {
                        name: "country_id",
                        label: "Country",
                        type: "select",
                        required: true,
                        placeholder: "Select Country",
                        options: countries.map((c) => ({ value: c.id, label: c.name })),
                    },
                    { name: "name", label: "Region Name", required: true, placeholder: "Doha" },
                    { name: "status", label: "Active", type: "checkbox" },
                ]}
                initialValues={{
                    country_id: String(editing?.country_id || editing?.country?.id || ""),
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
