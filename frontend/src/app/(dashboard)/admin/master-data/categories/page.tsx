"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Tags } from "lucide-react";
import MasterDataModal from "@/components/dashboard/MasterDataModal";

type Category = {
    id: number;
    name: string;
    slug: string;
    parent_id?: number | null;
    parent?: { name: string };
    status: boolean;
};

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Category | null>(null);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<{ data: { data: Category[] } }>("/admin/categories");
            setCategories(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (id: number) => {
        try {
            await apiFetch(`/admin/categories/${id}/toggle-status`, { method: "PATCH" });
            fetchCategories();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteCategory = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await apiFetch(`/admin/categories/${id}`, { method: "DELETE" });
            fetchCategories();
        } catch (error) {
            console.error(error);
        }
    };

    const openCreate = () => {
        setEditing(null);
        setFormError(null);
        setModalOpen(true);
    };

    const openEdit = (cat: Category) => {
        setEditing(cat);
        setFormError(null);
        setModalOpen(true);
    };

    const handleSave = async (values: Record<string, string | boolean>) => {
        setSaving(true);
        setFormError(null);
        try {
            const payload = {
                name: String(values.name || "").trim(),
                parent_id: values.parent_id ? Number(values.parent_id) : null,
                status: Boolean(values.status),
            };
            if (editing) {
                await apiFetch(`/admin/categories/${editing.id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/admin/categories", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });
            }
            setModalOpen(false);
            fetchCategories();
        } catch (error: any) {
            setFormError(error?.message || "Failed to save category.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <Tags className="w-8 h-8 shrink-0 text-[var(--color-primary-600)]" />
                        <h1 className="admin-page-title">Categories</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage system categories.</p>
                </div>
                <button type="button" onClick={openCreate} className="admin-btn-primary">+ Add Category</button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Parent</th>
                            <th>Slug</th>
                            <th className="whitespace-nowrap">Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    <div className="animate-pulse">Loading categories...</div>
                                </td>
                            </tr>
                        ) : categories.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-[var(--color-gray-600)]">
                                    No categories found.
                                </td>
                            </tr>
                        ) : (
                            categories.map((cat) => (
                                <tr key={cat.id}>
                                    <td className="font-medium">{cat.name}</td>
                                    <td>{cat.parent?.name || "Root"}</td>
                                    <td className="text-[var(--color-gray-600)]">{cat.slug}</td>
                                    <td>
                                        <button
                                            onClick={() => toggleStatus(cat.id)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors ${cat.status
                                                ? "bg-green-50 text-green-700 border border-green-200"
                                                : "bg-red-50 text-red-600 border border-red-200"
                                                }`}
                                        >
                                            {cat.status ? "Active" : "Inactive"}
                                        </button>
                                    </td>
                                    <td className="text-right">
                                        <button type="button" onClick={() => openEdit(cat)} className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] mr-4 transition-colors font-medium">Edit</button>
                                        <button onClick={() => deleteCategory(cat.id)} className="text-[var(--color-error)] hover:opacity-80 transition-colors font-medium">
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
                title={editing ? "Edit Category" : "Add Category"}
                fields={[
                    { name: "name", label: "Category Name", required: true, placeholder: "Adventure Tours" },
                    {
                        name: "parent_id",
                        label: "Parent Category",
                        type: "select",
                        placeholder: "None (Root Category)",
                        options: categories
                            .filter((c) => !editing || c.id !== editing.id)
                            .map((c) => ({ value: c.id, label: c.name })),
                    },
                    { name: "status", label: "Active", type: "checkbox" },
                ]}
                initialValues={{
                    name: editing?.name || "",
                    parent_id: editing?.parent_id ? String(editing.parent_id) : "",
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
