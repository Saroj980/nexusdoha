"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type MasterField = {
    name: string;
    label: string;
    type?: "text" | "select" | "checkbox";
    required?: boolean;
    placeholder?: string;
    autoUppercase?: boolean;
    maxLength?: number;
    options?: Array<{ value: string | number; label: string }>;
};

interface MasterDataModalProps {
    open: boolean;
    title: string;
    fields: MasterField[];
    initialValues: Record<string, string | boolean>;
    saving: boolean;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: Record<string, string | boolean>) => Promise<void>;
}

export default function MasterDataModal({
    open,
    title,
    fields,
    initialValues,
    saving,
    error,
    onClose,
    onSubmit,
}: MasterDataModalProps) {
    const [values, setValues] = useState<Record<string, string | boolean>>(initialValues);

    useEffect(() => {
        if (open) {
            setValues(initialValues);
        }
    }, [open, initialValues]);

    if (!open) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(values);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-2xl bg-white border border-[var(--color-gray-200)] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-gray-200)]">
                    <h2 className="text-base font-bold text-[var(--color-gray-900)]">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="p-1.5 rounded-lg text-[var(--color-gray-500)] hover:bg-[var(--color-gray-100)]"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700 font-medium">
                            {error}
                        </div>
                    )}

                    {fields.map((field) => {
                        if (field.type === "checkbox") {
                            return (
                                <label key={field.name} className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-gray-800)] cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(values[field.name])}
                                        onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.checked }))}
                                        className="h-4 w-4 rounded border-gray-300 text-[var(--color-primary-600)]"
                                    />
                                    {field.label}
                                </label>
                            );
                        }

                        if (field.type === "select") {
                            return (
                                <div key={field.name} className="space-y-1.5">
                                    <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-gray-700)]">
                                        {field.label}{field.required ? " *" : ""}
                                    </label>
                                    <select
                                        required={field.required}
                                        value={String(values[field.name] ?? "")}
                                        onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                                        className="w-full rounded-xl border border-[var(--color-gray-300)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-gray-900)] outline-none focus:border-[var(--color-primary-600)]"
                                    >
                                        <option value="">{field.placeholder || `Select ${field.label}`}</option>
                                        {(field.options || []).map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            );
                        }

                        return (
                            <div key={field.name} className="space-y-1.5">
                                <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-gray-700)]">
                                    {field.label}{field.required ? " *" : ""}
                                </label>
                                <input
                                    type="text"
                                    required={field.required}
                                    maxLength={field.maxLength}
                                    placeholder={field.placeholder}
                                    value={String(values[field.name] ?? "")}
                                    onChange={(e) => {
                                        const raw = e.target.value;
                                        setValues((v) => ({
                                            ...v,
                                            [field.name]: field.autoUppercase ? raw.toUpperCase() : raw,
                                        }));
                                    }}
                                    className="w-full rounded-xl border border-[var(--color-gray-300)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-gray-900)] outline-none focus:border-[var(--color-primary-600)]"
                                />
                            </div>
                        );
                    })}

                    <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={onClose} className="admin-btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" disabled={saving} className="admin-btn-primary">
                            {saving ? "Saving..." : "Save"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
