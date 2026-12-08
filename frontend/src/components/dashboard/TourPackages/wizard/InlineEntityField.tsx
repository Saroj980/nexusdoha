"use client";

import React, { useState } from "react";
import { Plus, ChevronDown, Loader2, Check, X } from "lucide-react";

export interface EntityOption {
  id: number;
  name: string;
}

interface CreateField {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  autoUppercase?: boolean;
}

interface InlineEntityFieldProps {
  label: string;
  value: string;
  options: EntityOption[];
  onSelect: (id: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  disabledHint?: string;
  createLabel?: string;
  createFields: CreateField[];
  onCreate: (values: Record<string, string>) => Promise<EntityOption | null>;
}

const selectClass =
  "w-full rounded-xl border border-[var(--color-gray-300)] px-4 py-2.5 text-sm text-[var(--color-primary-900)] bg-white focus:border-[var(--color-primary-600)] focus:ring-2 focus:ring-[var(--color-primary-600)]/10 outline-none transition";
const inputClass =
  "w-full rounded-xl border border-[var(--color-gray-300)] px-3 py-2 text-sm text-[var(--color-primary-900)] bg-white focus:border-[var(--color-primary-600)] focus:ring-2 focus:ring-[var(--color-primary-600)]/10 outline-none transition";

export default function InlineEntityField({
  label,
  value,
  options,
  onSelect,
  placeholder = "Select…",
  required,
  disabled,
  disabledHint,
  createLabel = "Add new",
  createFields,
  onCreate,
}: InlineEntityFieldProps) {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(createFields.map(f => [f.name, ""]))
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetDraft = () => {
    setDraft(Object.fromEntries(createFields.map(f => [f.name, ""])));
    setError(null);
  };

  const handleCreate = async () => {
    setError(null);
    setSuccess(null);
    for (const field of createFields) {
      if (field.required && !draft[field.name]?.trim()) {
        setError(`${field.label} is required.`);
        return;
      }
    }
    setSaving(true);
    try {
      const created = await onCreate(draft);
      if (created) {
        onSelect(String(created.id));
        setSuccess(`${created.name} added and selected.`);
        resetDraft();
        setExpanded(false);
        setTimeout(() => setSuccess(null), 3000);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-sm font-semibold text-[var(--color-primary-800)]">
          {label}{required && " *"}
        </label>
        {!disabled && (
          <button
            type="button"
            onClick={() => {
              setExpanded(v => !v);
              setError(null);
            }}
            className={`inline-flex items-center gap-1 text-xs font-semibold transition ${
              expanded
                ? "text-[var(--color-primary-800)]"
                : "text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)]"
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            {expanded ? "Cancel" : createLabel}
          </button>
        )}
      </div>

      <div className="relative">
        <select
          required={required}
          disabled={disabled}
          value={value}
          onChange={e => onSelect(e.target.value)}
          className={`${selectClass} ${disabled ? "opacity-60 cursor-not-allowed" : ""} appearance-none pr-10`}
        >
          <option value="">{placeholder}</option>
          {options.map(o => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-primary-600)]" />
      </div>

      {disabled && disabledHint && (
        <p className="text-xs text-amber-600">{disabledHint}</p>
      )}

      {success && (
        <p className="text-xs text-emerald-600 flex items-center gap-1">
          <Check className="w-3.5 h-3.5" /> {success}
        </p>
      )}

      {expanded && !disabled && (
        <div className="rounded-xl border border-[var(--color-primary-200)] bg-[var(--color-primary-50)]/60 p-4 space-y-3 animate-in fade-in duration-200">
          <p className="text-xs font-semibold text-[var(--color-primary-800)] uppercase tracking-wide">
            Quick add — saved instantly
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {createFields.map(field => (
              <div key={field.name} className={createFields.length === 1 ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-semibold text-[var(--color-primary-700)] mb-1">
                  {field.label}{field.required && " *"}
                </label>
                <input
                  value={draft[field.name] || ""}
                  maxLength={field.maxLength}
                  placeholder={field.placeholder}
                  onChange={e => {
                    const v = field.autoUppercase ? e.target.value.toUpperCase() : e.target.value;
                    setDraft(prev => ({ ...prev, [field.name]: v }));
                  }}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), handleCreate())}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
          {error && (
            <p className="text-xs text-[var(--color-error)] flex items-center gap-1">
              <X className="w-3.5 h-3.5" /> {error}
            </p>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] text-white text-sm font-medium px-4 py-2 transition disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            {saving ? "Saving…" : "Save & select"}
          </button>
        </div>
      )}
    </div>
  );
}
