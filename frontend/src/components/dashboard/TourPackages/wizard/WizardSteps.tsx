"use client";

import React, { useState } from "react";
import {
  CheckCircle2, XCircle, Plus, Trash2, ShieldCheck, Star, Users, MapPin,
  ImageIcon, Upload, HelpCircle, ChevronRight, Clock, DollarSign,
} from "lucide-react";
import InlineEntityField, { type EntityOption } from "./InlineEntityField";
import { TourPackageFormData, TourPackageFaq } from "@/types/tour-package";

const fieldClass =
  "w-full rounded-xl border border-[var(--color-gray-300)] px-4 py-2.5 text-sm text-[var(--color-primary-900)] bg-white focus:border-[var(--color-primary-600)] focus:ring-2 focus:ring-[var(--color-primary-600)]/10 outline-none transition";
const labelClass = "block text-sm font-semibold text-[var(--color-primary-800)] mb-1.5";
const hintClass = "text-xs text-[var(--color-primary-700)]";
const mutedClass = "text-sm text-[var(--color-primary-700)]";
const emptyClass = "text-xs text-[var(--color-primary-600)] italic";
const metaLabelClass = "text-[var(--color-accent-700)] block text-xs font-semibold uppercase tracking-wide";

interface StepProps {
  form: TourPackageFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setFormField?: (name: keyof TourPackageFormData, value: string | boolean) => void;
  countries: EntityOption[];
  regions: Array<EntityOption & { country_id?: number }>;
  categories: EntityOption[];
  onCreateCategory?: (values: Record<string, string>) => Promise<EntityOption | null>;
  onCreateCountry?: (values: Record<string, string>) => Promise<EntityOption | null>;
  onCreateRegion?: (values: Record<string, string>) => Promise<EntityOption | null>;
}

function ChipListEditor({
  label,
  hint,
  items,
  onChange,
  placeholder,
  suggestions = [],
  accent = "primary",
}: {
  label: string;
  hint?: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  accent?: "primary" | "accent";
}) {
  const [draft, setDraft] = useState("");
  const chipBg = accent === "accent" ? "bg-[var(--color-accent-50)] border-[var(--color-accent-200)] text-[var(--color-accent-800)]" : "bg-[var(--color-primary-50)] border-[var(--color-primary-200)] text-[var(--color-primary-800)]";

  const add = (raw: string) => {
    const v = raw.trim();
    if (!v || items.some(i => i.toLowerCase() === v.toLowerCase())) return;
    onChange([...items, v]);
    setDraft("");
  };

  const available = suggestions.filter(s => !items.some(i => i.toLowerCase() === s.toLowerCase()));

  return (
    <div className="space-y-2">
      <label className={labelClass}>{label}</label>
      {hint && <p className={`${hintClass} -mt-1`}>{hint}</p>}
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), add(draft))}
          placeholder={placeholder}
          className={fieldClass}
        />
        <button type="button" onClick={() => add(draft)} disabled={!draft.trim()} className="admin-btn-primary shrink-0 px-4">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      {available.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {available.map(s => (
            <button key={s} type="button" onClick={() => add(s)} className={`text-xs rounded-full border px-2.5 py-1 transition inline-flex items-center gap-1 ${chipBg}`}>
              <Plus className="w-3 h-3" /> {s}
            </button>
          ))}
        </div>
      )}
      {items.length > 0 ? (
        <ul className="flex flex-wrap gap-2 pt-1">
          {items.map((item, i) => (
            <li key={i} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm ${chipBg}`}>
              <span>{item}</span>
              <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="text-[var(--color-primary-600)] hover:text-[var(--color-error)] transition">
                <XCircle className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={emptyClass}>No items yet — type above or pick a suggestion.</p>
      )}
    </div>
  );
}

const TOUR_TYPES = [
  { value: "group", label: "Group Tour", desc: "Shared experience", icon: Users },
  { value: "private", label: "Private Tour", desc: "Exclusive for your party", icon: ShieldCheck },
  { value: "semi_private", label: "Semi-Private", desc: "Small group luxury", icon: Users },
  { value: "self_guided", label: "Self-Guided", desc: "Explore at your pace", icon: MapPin },
] as const;

function ToggleRow({
  label,
  hint,
  checked,
  disabled,
  onChange,
  accent = "primary",
}: {
  label: string;
  hint?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  accent?: "primary" | "accent";
}) {
  const trackOn = accent === "accent" ? "bg-[var(--color-accent-500)]" : "bg-[var(--color-primary-600)]";
  const trackOff = disabled ? "bg-[var(--color-primary-100)]" : "bg-[var(--color-primary-200)]";

  return (
    <div
      className={`flex items-center justify-between gap-4 p-4 rounded-xl border ${
        disabled
          ? "border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/40 opacity-70"
          : "border-[var(--color-primary-200)] bg-white"
      }`}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[var(--color-primary-800)]">{label}</p>
        {hint && <p className={`${hintClass} mt-0.5`}>{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative shrink-0 w-11 h-6 rounded-full transition-colors ${checked ? trackOn : trackOff} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

export function StepBasicInfo({
  form, onChange, setFormField, countries, regions, categories,
  onCreateCategory, onCreateCountry, onCreateRegion,
}: StepProps) {
  const filteredRegions = regions.filter(r => !form.country_id || r.country_id?.toString() === form.country_id);
  const select = (name: keyof TourPackageFormData, value: string) => {
    if (setFormField) setFormField(name, value);
    else {
      const synthetic = { target: { name, value, type: "text" } } as React.ChangeEvent<HTMLInputElement>;
      onChange(synthetic);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/50 px-4 py-3 text-sm text-[var(--color-primary-800)]">
        Start with the essentials. Missing a category, country, or region? Use <strong>+ Add new</strong> beside each dropdown — it saves instantly and selects it for you.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className={labelClass}>Package Name *</label>
          <input required name="name" value={form.name} onChange={onChange} className={fieldClass} placeholder="Desert Safari Adventure" />
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input name="slug" value={form.slug} onChange={onChange} className={fieldClass} placeholder="desert-safari-adventure" />
          <p className={`${hintClass} mt-1`}>Auto-generated from name if left blank on create.</p>
        </div>
        <div>
          {onCreateCategory ? (
            <InlineEntityField
              label="Category"
              required
              value={form.category_id}
              options={categories}
              onSelect={v => select("category_id", v)}
              placeholder="Select category"
              createLabel="Add category"
              createFields={[{ name: "name", label: "Category name", required: true, placeholder: "Adventure Tours" }]}
              onCreate={onCreateCategory}
            />
          ) : (
            <>
              <label className={labelClass}>Category *</label>
              <select required name="category_id" value={form.category_id} onChange={onChange} className={fieldClass}>
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </>
          )}
        </div>
        <div>
          {onCreateCountry ? (
            <InlineEntityField
              label="Country"
              required
              value={form.country_id}
              options={countries}
              onSelect={v => {
                select("country_id", v);
                select("region_id", "");
              }}
              placeholder="Select country"
              createLabel="Add country"
              createFields={[
                { name: "name", label: "Country name", required: true, placeholder: "Qatar" },
                { name: "code", label: "Country code", required: true, placeholder: "QA", maxLength: 10, autoUppercase: true },
              ]}
              onCreate={onCreateCountry}
            />
          ) : (
            <>
              <label className={labelClass}>Country *</label>
              <select required name="country_id" value={form.country_id} onChange={onChange} className={fieldClass}>
                <option value="">Select country</option>
                {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </>
          )}
        </div>
        <div>
          {onCreateRegion ? (
            <InlineEntityField
              label="Destination (Region)"
              required
              value={form.region_id}
              options={filteredRegions}
              onSelect={v => select("region_id", v)}
              placeholder="Select region"
              disabled={!form.country_id}
              disabledHint="Select a country first to add a region."
              createLabel="Add region"
              createFields={[{ name: "name", label: "Region name", required: true, placeholder: "Doha" }]}
              onCreate={onCreateRegion}
            />
          ) : (
            <>
              <label className={labelClass}>Destination (Region) *</label>
              <select required name="region_id" value={form.region_id} onChange={onChange} className={fieldClass} disabled={!form.country_id}>
                <option value="">Select region</option>
                {filteredRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </>
          )}
        </div>
        <div>
          <label className={labelClass}>Duration *</label>
          <div className="flex gap-2 items-center">
            <button type="button" onClick={() => select("duration", String(Math.max(1, parseInt(form.duration || "1", 10) - 1)))} className="w-10 h-10 rounded-xl border border-[var(--color-primary-200)] text-[var(--color-primary-800)] font-bold hover:bg-[var(--color-primary-50)]">−</button>
            <input required type="number" min={1} name="duration" value={form.duration} onChange={onChange} className={`${fieldClass} text-center`} />
            <button type="button" onClick={() => select("duration", String(parseInt(form.duration || "1", 10) + 1))} className="w-10 h-10 rounded-xl border border-[var(--color-primary-200)] text-[var(--color-primary-800)] font-bold hover:bg-[var(--color-primary-50)]">+</button>
            <select name="duration_type" value={form.duration_type} onChange={onChange} className={`${fieldClass} w-28`}>
              <option value="days">Days</option>
              <option value="hours">Hours</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass}>Tour Type</label>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-1">
          {TOUR_TYPES.map(t => {
            const Icon = t.icon;
            const active = form.tour_type === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => select("tour_type", t.value)}
                className={`text-left rounded-xl border p-3 transition ${
                  active
                    ? "border-[var(--color-primary-600)] bg-[var(--color-primary-50)] ring-2 ring-[var(--color-primary-600)]/20"
                    : "border-[var(--color-gray-200)] hover:border-[var(--color-primary-300)] bg-white"
                }`}
              >
                <Icon className={`w-5 h-5 mb-2 ${active ? "text-[var(--color-primary-600)]" : "text-[var(--color-primary-400)]"}`} />
                <p className="text-sm font-semibold text-[var(--color-primary-900)]">{t.label}</p>
                <p className={`${hintClass} mt-0.5`}>{t.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className={labelClass}>Visibility</label>
          <p className={`${hintClass} mb-2`}>Where this package sits in your catalog — choose one.</p>
          <div
            className="inline-flex w-full max-w-md rounded-xl border border-[var(--color-primary-200)] p-1 bg-[var(--color-primary-50)]"
            role="radiogroup"
            aria-label="Package visibility"
          >
            {(["draft", "public", "archived"] as const).map(v => {
              const active = form.visibility === v;
              const labels: Record<typeof v, string> = {
                draft: "Draft",
                public: "Published",
                archived: "Archived",
              };
              return (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    select("visibility", v);
                    if (v === "archived" && setFormField) setFormField("status", false);
                    if (v === "public" && setFormField && !form.status) setFormField("status", true);
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--color-primary-600)] text-white shadow-sm"
                      : "text-[var(--color-primary-700)] hover:bg-white/80"
                  }`}
                >
                  {labels[v]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[var(--color-primary-100)] pt-5">
          <label className={labelClass}>Package Options</label>
          <p className={`${hintClass} mb-3`}>Separate from visibility — toggle each on or off.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
            <ToggleRow
              label="Featured on homepage"
              hint="Show in featured tours on the homepage"
              checked={form.featured}
              onChange={checked => setFormField?.("featured", checked)}
              accent="accent"
            />
            <ToggleRow
              label="Active (bookable)"
              hint={form.visibility !== "public" ? "Only applies when visibility is Published" : "Customers can book this package"}
              checked={form.status}
              disabled={form.visibility !== "public"}
              onChange={checked => setFormField?.("status", checked)}
              accent="primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function StepOverview({ form, onChange, setForm }: Pick<StepProps, 'form' | 'onChange'> & { setForm?: React.Dispatch<React.SetStateAction<TourPackageFormData>> }) {
  const lines = (text: string) => text.split("\n").map(l => l.trim()).filter(Boolean);
  const setLines = (field: "highlights" | "perfect_for", items: string[]) => {
    if (setForm) setForm(f => ({ ...f, [field]: items.join("\n") }));
  };

  const HIGHLIGHT_SUGGESTIONS = ["Sunset dune bashing", "Traditional Bedouin camp", "Camel ride", "BBQ dinner", "Stargazing"];
  const PERFECT_FOR_SUGGESTIONS = ["Families", "Adventure seekers", "Couples", "First-time visitors", "Photography lovers"];

  return (
    <div className="space-y-6">
      <div>
        <label className={labelClass}>Short Description</label>
        <textarea name="short_description" rows={2} value={form.short_description} onChange={onChange} className={fieldClass} placeholder="A compelling one-liner for cards and hero..." />
        <p className={`${hintClass} mt-1`}><span className="text-[var(--color-accent-700)] font-medium">{form.short_description.length}</span> characters</p>
      </div>
      <div>
        <label className={labelClass}>Long Description</label>
        <textarea name="long_description" rows={5} value={form.long_description} onChange={onChange} className={fieldClass} placeholder="Full storytelling description for the tour detail page..." />
      </div>
      {setForm ? (
        <>
          <ChipListEditor
            label="Tour Highlights"
            hint="Shown as bullet points on the public tour page."
            items={lines(form.highlights)}
            onChange={items => setLines("highlights", items)}
            placeholder="e.g. Sunset dune bashing"
            suggestions={HIGHLIGHT_SUGGESTIONS}
            accent="accent"
          />
          <ChipListEditor
            label="Perfect For"
            hint="Who is this tour ideal for?"
            items={lines(form.perfect_for)}
            onChange={items => setLines("perfect_for", items)}
            placeholder="e.g. Families"
            suggestions={PERFECT_FOR_SUGGESTIONS}
          />
        </>
      ) : (
        <>
          <div>
            <label className={labelClass}>Tour Highlights (one per line)</label>
            <textarea name="highlights" rows={4} value={form.highlights} onChange={onChange} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass}>Perfect For (one per line)</label>
            <textarea name="perfect_for" rows={3} value={form.perfect_for} onChange={onChange} className={fieldClass} />
          </div>
        </>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className={labelClass}>Best Time to Visit</label>
          <input name="best_time" value={form.best_time} onChange={onChange} className={fieldClass} placeholder="Oct – Mar" />
        </div>
        <div>
          <label className={labelClass}>Difficulty</label>
          <div className="flex gap-2 mt-1">
            {(["easy", "moderate", "challenging"] as const).map(d => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  const e = { target: { name: "difficulty", value: d, type: "text" } } as any as React.ChangeEvent<HTMLSelectElement>;
                  onChange(e);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize border transition ${
                  form.difficulty === d
                    ? "border-[var(--color-primary-600)] bg-[var(--color-primary-50)] text-[var(--color-primary-800)]"
                    : "border-[var(--color-gray-200)] text-[var(--color-primary-700)] hover:border-[var(--color-primary-200)] hover:bg-[var(--color-primary-50)]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass}>Languages</label>
          <input name="languages" value={form.languages} onChange={onChange} className={fieldClass} placeholder="English, Arabic" />
        </div>
      </div>
    </div>
  );
}

export function StepPricing({ form, onChange }: Pick<StepProps, 'form' | 'onChange'>) {
  const base = parseFloat(form.price) || 0;
  const discount = form.discount_type === "percent"
    ? base * (parseFloat(form.discount_value) || 0) / 100
    : form.discount_type === "fixed" ? (parseFloat(form.discount_value) || 0) : 0;
  const effective = Math.max(0, base - discount);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Adult Price *</label>
          <input required type="number" step="0.01" name="price" value={form.price} onChange={onChange} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Child Price</label>
          <input type="number" step="0.01" name="child_price" value={form.child_price} onChange={onChange} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Private Tour Price</label>
          <input type="number" step="0.01" name="private_tour_price" value={form.private_tour_price} onChange={onChange} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Currency</label>
          <div className="flex gap-2">
            {(["QAR", "USD", "EUR"] as const).map(c => (
              <button
                key={c}
                type="button"
                onClick={() => onChange({ target: { name: "currency", value: c, type: "text" } } as any as React.ChangeEvent<HTMLSelectElement>)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition ${
                  form.currency === c ? "border-[var(--color-primary-600)] bg-[var(--color-primary-50)] text-[var(--color-primary-800)]" : "border-[var(--color-gray-200)] text-[var(--color-primary-700)] hover:border-[var(--color-primary-200)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass}>Discount Type</label>
          <select name="discount_type" value={form.discount_type} onChange={onChange} className={fieldClass}>
            <option value="">None</option>
            <option value="percent">Percentage</option>
            <option value="fixed">Fixed Amount</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Discount Value</label>
          <input type="number" step="0.01" name="discount_value" value={form.discount_value} onChange={onChange} className={fieldClass} disabled={!form.discount_type} />
        </div>
        <div>
          <label className={labelClass}>Min Group Size</label>
          <input type="number" name="group_size_min" value={form.group_size_min} onChange={onChange} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Max Group Size</label>
          <input type="number" name="group_size_max" value={form.group_size_max} onChange={onChange} className={fieldClass} />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Pickup Location</label>
          <input name="pickup_location" value={form.pickup_location} onChange={onChange} className={fieldClass} placeholder="Hotel pickup across Doha" />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Cancellation Policy</label>
          <textarea name="cancellation_policy" rows={3} value={form.cancellation_policy} onChange={onChange} className={fieldClass} placeholder="Free cancellation up to 24 hours before..." />
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-primary-200)] bg-gradient-to-br from-[var(--color-primary-900)] to-[var(--color-primary-700)] text-white p-6 h-fit sticky top-24">
        <p className="text-xs uppercase tracking-widest text-[var(--color-accent-200)] mb-4">Live price preview</p>
        <p className="text-3xl font-bold text-[var(--color-accent-400)]">
          {effective.toLocaleString(undefined, { minimumFractionDigits: 2 })} <span className="text-lg">{form.currency}</span>
        </p>
        {discount > 0 && (
          <p className="text-sm line-through text-white/70 mt-1">{base.toLocaleString()} {form.currency}</p>
        )}
        <div className="mt-6 space-y-2 text-sm border-t border-white/10 pt-4">
          {form.child_price && <p><span className="text-[var(--color-accent-200)]">Child:</span> {parseFloat(form.child_price).toLocaleString()} {form.currency}</p>}
          {form.private_tour_price && <p><span className="text-[var(--color-accent-200)]">Private:</span> {parseFloat(form.private_tour_price).toLocaleString()} {form.currency}</p>}
          {(form.group_size_min || form.group_size_max) && (
            <p><span className="text-[var(--color-accent-200)]">Group:</span> {form.group_size_min || "?"} – {form.group_size_max || "?"} guests</p>
          )}
        </div>
      </div>
    </div>
  );
}

const INCLUSION_SUGGESTIONS = [
  'Hotel pickup & drop-off',
  'Professional guide',
  'Bottled water',
  'All entrance fees',
  'Lunch',
  'Air-conditioned transport',
];
const EXCLUSION_SUGGESTIONS = [
  'Gratuities / tips',
  'Personal expenses',
  'Travel insurance',
  'Flights',
  'Visa fees',
  'Alcoholic beverages',
];

function ChecklistPanel({
  variant,
  items,
  onAdd,
  onRemove,
  onEdit,
  suggestions,
}: {
  variant: 'included' | 'excluded';
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  onEdit: (index: number, value: string) => void;
  suggestions: string[];
}) {
  const [draft, setDraft] = React.useState('');
  const included = variant === 'included';

  const accent = included
    ? { text: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', ring: 'focus:ring-emerald-500/20 focus:border-emerald-500', chip: 'bg-emerald-500', btn: 'bg-emerald-600 hover:bg-emerald-700' }
    : { text: 'text-rose-700', bg: 'bg-rose-50', border: 'border-rose-200', ring: 'focus:ring-rose-500/20 focus:border-rose-500', chip: 'bg-rose-500', btn: 'bg-rose-600 hover:bg-rose-700' };

  const commitDraft = () => {
    const parts = draft.split('\n').map(p => p.trim()).filter(Boolean);
    parts.forEach(onAdd);
    setDraft('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitDraft();
    }
  };

  const availableSuggestions = suggestions.filter(
    s => !items.some(i => i.toLowerCase() === s.toLowerCase())
  );

  const Icon = included ? CheckCircle2 : XCircle;

  return (
    <div className={`rounded-2xl border ${accent.border} bg-white overflow-hidden flex flex-col`}>
      <div className={`flex items-center justify-between px-4 py-3 ${accent.bg} border-b ${accent.border}`}>
        <div className={`flex items-center gap-2 font-semibold text-sm ${accent.text}`}>
          <Icon className="w-4 h-4" />
          {included ? "What's Included" : "What's Excluded"}
        </div>
        <span className={`text-xs font-semibold text-white ${accent.chip} rounded-full px-2 py-0.5`}>
          {items.length}
        </span>
      </div>

      <div className="p-4 space-y-3 flex-1">
        {/* Add row */}
        <div className="flex gap-2">
          <input
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={included ? 'e.g. Hotel pickup & drop-off' : 'e.g. Gratuities / tips'}
            className={`flex-1 rounded-xl border border-[var(--color-gray-300)] px-3 py-2 text-sm text-[var(--color-primary-900)] bg-white outline-none transition ${accent.ring}`}
          />
          <button
            type="button"
            onClick={commitDraft}
            disabled={!draft.trim()}
            className={`shrink-0 inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-white transition disabled:opacity-40 ${accent.btn}`}
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        {/* Quick suggestions */}
        {availableSuggestions.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {availableSuggestions.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => onAdd(s)}
                className={`text-xs rounded-full border ${accent.border} ${accent.text} px-2.5 py-1 hover:${accent.bg} transition inline-flex items-center gap-1`}
              >
                <Plus className="w-3 h-3" /> {s}
              </button>
            ))}
          </div>
        )}

        {/* Items */}
        {items.length === 0 ? (
          <div className={`rounded-xl border border-dashed ${accent.border} px-4 py-8 text-center text-sm text-[var(--color-primary-700)]`}>
            No items yet. Type above or tap a suggestion.
          </div>
        ) : (
          <ul className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className={`group flex items-center gap-2 rounded-xl border ${accent.border} ${accent.bg} px-3 py-2`}>
                <Icon className={`w-4 h-4 shrink-0 ${accent.text}`} />
                <input
                  value={item}
                  onChange={e => onEdit(i, e.target.value)}
                  className={`flex-1 bg-transparent text-sm text-[var(--color-primary-900)] outline-none`}
                />
                <button
                  type="button"
                  onClick={() => onRemove(i)}
                  className="shrink-0 text-[var(--color-primary-500)] hover:text-[var(--color-error)] transition group-hover:text-[var(--color-error)]"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function StepInclusionsExclusions({
  form,
  setForm,
}: {
  form: TourPackageFormData;
  setForm: React.Dispatch<React.SetStateAction<TourPackageFormData>>;
}) {
  const toItems = (text: string) => text.split('\n').map(l => l.trim()).filter(Boolean);
  const inclusions = toItems(form.inclusions);
  const exclusions = toItems(form.exclusions);

  const setField = (field: 'inclusions' | 'exclusions', items: string[]) =>
    setForm(f => ({ ...f, [field]: items.join('\n') }));

  const makeHandlers = (field: 'inclusions' | 'exclusions', items: string[]) => ({
    onAdd: (value: string) => {
      const v = value.trim();
      if (!v || items.some(i => i.toLowerCase() === v.toLowerCase())) return;
      setField(field, [...items, v]);
    },
    onRemove: (index: number) => setField(field, items.filter((_, i) => i !== index)),
    onEdit: (index: number, value: string) =>
      setField(field, items.map((it, i) => (i === index ? value : it))),
  });

  const incHandlers = makeHandlers('inclusions', inclusions);
  const excHandlers = makeHandlers('exclusions', exclusions);

  return (
    <div className="space-y-4">
      <p className={mutedClass}>
        Manage what travellers get — and what they don't — side by side. Each item becomes a checklist row on the public tour page.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChecklistPanel
          variant="included"
          items={inclusions}
          suggestions={INCLUSION_SUGGESTIONS}
          {...incHandlers}
        />
        <ChecklistPanel
          variant="excluded"
          items={exclusions}
          suggestions={EXCLUSION_SUGGESTIONS}
          {...excHandlers}
        />
      </div>
    </div>
  );
}

export function StepFaqs({ form, setForm }: { form: TourPackageFormData; setForm: React.Dispatch<React.SetStateAction<TourPackageFormData>> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(form.faqs.length > 0 ? 0 : null);

  const addFaq = () => {
    setForm(f => {
      const faqs = [...f.faqs, { question: "", answer: "", sort_order: f.faqs.length }];
      setOpenIndex(faqs.length - 1);
      return { ...f, faqs };
    });
  };
  const updateFaq = (i: number, key: keyof TourPackageFaq, val: string) => {
    setForm(f => {
      const faqs = [...f.faqs];
      faqs[i] = { ...faqs[i], [key]: val };
      return { ...f, faqs };
    });
  };
  const removeFaq = (i: number) => {
    setForm(f => ({ ...f, faqs: f.faqs.filter((_, idx) => idx !== i) }));
    setOpenIndex(null);
  };

  const FAQ_STARTERS = [
    { q: "What should I wear?", a: "Comfortable clothing and closed shoes are recommended." },
    { q: "Is hotel pickup included?", a: "Yes, pickup and drop-off from Doha hotels is included." },
    { q: "What is the cancellation policy?", a: "Free cancellation up to 24 hours before the tour." },
  ];

  return (
    <div className="space-y-4">
      <p className={mutedClass}>Build FAQs travellers see on the tour page. Start from a template or write your own.</p>

      {form.faqs.length === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {FAQ_STARTERS.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setForm(f => ({ ...f, faqs: [{ question: s.q, answer: s.a, sort_order: 0 }] }))}
              className="text-left rounded-xl border border-[var(--color-gray-200)] p-4 hover:border-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)]/50 transition"
            >
              <HelpCircle className="w-4 h-4 text-[var(--color-primary-600)] mb-2" />
              <p className="text-sm font-semibold text-[var(--color-primary-900)]">{s.q}</p>
              <p className={`${hintClass} mt-1 line-clamp-2`}>{s.a}</p>
            </button>
          ))}
        </div>
      )}

      {form.faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={i} className="rounded-xl border border-[var(--color-gray-200)] overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--color-gray-50)]"
            >
              <span className="text-sm font-semibold text-[var(--color-primary-800)]">
                FAQ #{i + 1}{faq.question ? `: ${faq.question.slice(0, 50)}${faq.question.length > 50 ? "…" : ""}` : ""}
              </span>
              <ChevronRight className={`w-4 h-4 text-[var(--color-primary-600)] transition ${open ? "rotate-90" : ""}`} />
            </button>
            {open && (
              <div className="px-4 pb-4 space-y-3 border-t border-[var(--color-gray-100)] pt-3">
                <input value={faq.question} onChange={e => updateFaq(i, "question", e.target.value)} className={fieldClass} placeholder="Question" />
                <textarea value={faq.answer} onChange={e => updateFaq(i, "answer", e.target.value)} rows={3} className={fieldClass} placeholder="Answer" />
                <button type="button" onClick={() => removeFaq(i)} className="text-xs text-[var(--color-error)] font-medium">Remove FAQ</button>
              </div>
            )}
          </div>
        );
      })}
      <button type="button" onClick={addFaq} className="admin-btn-secondary w-full">
        <Plus className="w-4 h-4" /> Add FAQ
      </button>
    </div>
  );
}

export function StepSeo({ form, onChange }: Pick<StepProps, 'form' | 'onChange'>) {
  return (
    <div className="space-y-5">
      <div>
        <label className={labelClass}>Meta Title</label>
        <input name="seo_title" value={form.seo_title} onChange={onChange} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>Meta Description</label>
        <textarea name="seo_description" rows={3} value={form.seo_description} onChange={onChange} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>Keywords</label>
        <input name="seo_keywords" value={form.seo_keywords} onChange={onChange} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>OG Image URL</label>
        <input name="og_image" value={form.og_image} onChange={onChange} className={fieldClass} placeholder="https://..." />
      </div>
      <div className="admin-section p-4 bg-[var(--color-primary-50)]">
        <p className="text-xs font-semibold text-[var(--color-primary-800)] mb-2">Schema Preview</p>
        <pre className="text-xs text-[var(--color-primary-800)] whitespace-pre-wrap">{JSON.stringify({
          '@type': 'TouristTrip',
          name: form.name || 'Tour Package',
          description: form.seo_description || form.short_description,
          offers: { price: form.price, priceCurrency: form.currency },
        }, null, 2)}</pre>
      </div>
    </div>
  );
}

export function StepGalleryUpload({
  image, setImage, gallery, setGallery, existingThumbnail, existingGallery, onRemoveExisting,
}: {
  image: File | null;
  setImage: (f: File | null) => void;
  gallery: File[];
  setGallery: (f: File[]) => void;
  existingThumbnail?: string | null;
  existingGallery: Array<{ id: number; url: string }>;
  onRemoveExisting: (id: number) => void;
}) {
  const [dragOver, setDragOver] = useState<"cover" | "gallery" | null>(null);

  const onDrop = (e: React.DragEvent, kind: "cover" | "gallery") => {
    e.preventDefault();
    setDragOver(null);
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith("image/"));
    if (kind === "cover" && files[0]) setImage(files[0]);
    if (kind === "gallery" && files.length) setGallery([...gallery, ...files]);
  };

  const DropZone = ({
    kind, label, hint, multiple, files,
  }: { kind: "cover" | "gallery"; label: string; hint: string; multiple?: boolean; files: File[] }) => (
    <div
      onDragOver={e => { e.preventDefault(); setDragOver(kind); }}
      onDragLeave={() => setDragOver(null)}
      onDrop={e => onDrop(e, kind)}
      className={`relative rounded-2xl border-2 border-dashed p-8 text-center transition ${
        dragOver === kind ? "border-[var(--color-primary-500)] bg-[var(--color-primary-50)]" : "border-[var(--color-gray-300)] bg-[var(--color-gray-50)] hover:border-[var(--color-primary-300)]"
      }`}
    >
      <ImageIcon className="w-10 h-10 mx-auto text-[var(--color-primary-500)] mb-3" />
      <p className="text-sm font-semibold text-[var(--color-primary-800)]">{label}</p>
      <p className={`${hintClass} mt-1`}>{hint}</p>
      <label className="inline-flex items-center gap-2 mt-4 admin-btn-primary cursor-pointer">
        <Upload className="w-4 h-4" /> Browse
        <input type="file" accept="image/*" multiple={multiple} className="sr-only" onChange={e => {
          const picked = Array.from(e.target.files || []);
          if (kind === "cover" && picked[0]) setImage(picked[0]);
          if (kind === "gallery") setGallery([...gallery, ...picked]);
          e.target.value = "";
        }} />
      </label>
      {kind === "cover" && image && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <div className="relative w-32 h-24 rounded-xl overflow-hidden border border-[var(--color-primary-200)] bg-white shadow-sm">
            <img src={URL.createObjectURL(image)} alt={image.name} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => setImage(null)}
              aria-label="Remove selected cover image"
              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center text-xs shadow"
            >
              ×
            </button>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[var(--color-primary-200)] text-xs text-[var(--color-primary-800)] font-medium">
            <span className="truncate max-w-[200px]">{image.name}</span>
            <span className={image.size > 5 * 1024 * 1024 ? "text-red-600 font-semibold" : "text-slate-500"}>
              ({(image.size / (1024 * 1024)).toFixed(1)} MB{image.size > 5 * 1024 * 1024 ? " — too large, max 5 MB" : ""})
            </span>
          </div>
        </div>
      )}
      {kind === "cover" && !image && existingThumbnail && (
        <div className="mt-4 flex flex-col items-center gap-1.5">
          <div className="relative w-36 h-24 rounded-xl overflow-hidden border border-[var(--color-gray-200)] bg-white shadow-sm">
            <img src={existingThumbnail} alt="Current cover" className="w-full h-full object-cover" />
            <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded bg-black/65 text-white text-[10px] font-medium">
              Current Cover
            </span>
          </div>
          <p className="text-[11px] text-slate-500">Upload a new file above to replace this cover image</p>
        </div>
      )}
      {kind === "gallery" && files.length > 0 && (
        <p className="text-xs text-[var(--color-primary-700)] mt-3">{files.length} new file(s) selected</p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <DropZone kind="cover" label="Cover Image" hint="Drag & drop or browse — hero image for listings (max 5 MB)" files={image ? [image] : []} />
      <DropZone kind="gallery" label="Gallery Images" hint="Multiple images — drag & drop or browse (max 5 MB each)" multiple files={gallery} />

      {(gallery.length > 0 || existingGallery.length > 0) && (
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {existingGallery.map(img => (
            <div key={`ex-${img.id}`} className="relative group rounded-xl overflow-hidden border border-[var(--color-gray-200)] aspect-square">
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <button type="button" onClick={() => onRemoveExisting(img.id)} aria-label="Remove uploaded image" className="absolute top-1.5 right-1.5 bg-red-500 hover:bg-red-600 text-white text-xs w-6 h-6 rounded-full shadow flex items-center justify-center">×</button>
            </div>
          ))}
          {gallery.map((f, i) => {
            const tooLarge = f.size > 5 * 1024 * 1024;
            return (
              <div key={`new-${i}-${f.name}`} className={`relative rounded-xl overflow-hidden border aspect-square flex flex-col justify-end ${tooLarge ? "border-red-400 bg-red-50" : "border-[var(--color-primary-200)] bg-[var(--color-primary-50)]"}`}>
                <img src={URL.createObjectURL(f)} alt={f.name} className="absolute inset-0 w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setGallery(gallery.filter((_, idx) => idx !== i))}
                  aria-label={`Remove ${f.name}`}
                  className="absolute top-1.5 right-1.5 z-10 bg-red-500 hover:bg-red-600 text-white text-xs w-6 h-6 rounded-full shadow flex items-center justify-center"
                >
                  ×
                </button>
                <div className={`relative z-10 px-2 py-1 backdrop-blur-sm ${tooLarge ? "bg-red-900/85 text-white" : "bg-black/65 text-white"}`}>
                  <p className="text-[10px] truncate w-full font-medium">{f.name}</p>
                  <p className="text-[9px] opacity-90">
                    {(f.size / (1024 * 1024)).toFixed(1)} MB{tooLarge ? " (Max 5 MB)" : ""}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function StepPreview({ form, countries, regions, categories, thumbnailUrl, galleryUrls = [] }: {
  form: TourPackageFormData;
  countries?: EntityOption[];
  regions?: EntityOption[];
  categories?: EntityOption[];
  thumbnailUrl?: string | null;
  galleryUrls?: string[];
}) {
  const country = countries?.find(c => String(c.id) === form.country_id)?.name;
  const region = regions?.find(r => String(r.id) === form.region_id)?.name;
  const highlights = form.highlights.split("\n").filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="group rounded-3xl border border-slate-200/80 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(11,61,145,0.08)] hover:-translate-y-1 transition-all duration-500 bg-white relative">
        {/* Banner with layered glassmorphism background shapes */}
        <div className="bg-gradient-to-br from-[var(--color-primary-800)] via-[var(--color-primary-600)] to-[var(--color-accent-500)] p-8 text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-110"></div>
          <div className="absolute -left-12 -bottom-12 w-40 h-40 rounded-full bg-amber-500/10 blur-xl transition-transform duration-500 group-hover:scale-110"></div>
          
          <div className="relative space-y-3">
            {region || country ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest border border-white/10 shadow-sm" style={{ color: '#fef3c7' }}>
                <MapPin size={10} className="text-amber-300" /> {region}{region && country ? ", " : ""}{country}
              </span>
            ) : null}
            <h3 className="text-3xl font-black tracking-tight mt-1 text-white" style={{ color: '#ffffff' }}>{form.name || "Untitled Package"}</h3>
            <p className="text-sm text-slate-100 max-w-xl font-medium leading-relaxed mt-2 line-clamp-2" style={{ color: '#f1f5f9' }}>
              {form.short_description || "No short description defined for this package."}
            </p>
          </div>
        </div>
        <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm bg-white">
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 hover:border-slate-250 transition duration-300 shadow-sm">
            <div className="p-2 bg-[var(--color-primary-50)] text-[var(--color-primary-600)] rounded-xl"><Clock size={16} /></div>
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Duration</span>
              <p className="font-extrabold text-slate-900 text-sm mt-0.5">{form.duration} {form.duration_type}</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 hover:border-slate-250 transition duration-300 shadow-sm">
            <div className="p-2 bg-amber-50 text-[var(--color-accent-600)] rounded-xl"><DollarSign size={16} /></div>
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Price</span>
              <p className="font-extrabold text-[#d18815] text-sm mt-0.5">{form.price || "0"} {form.currency}</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 hover:border-slate-250 transition duration-300 shadow-sm">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Users size={16} /></div>
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Type</span>
              <p className="font-extrabold text-slate-900 text-sm mt-0.5 capitalize">{form.tour_type.replace("_", " ")}</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 hover:border-slate-250 transition duration-300 shadow-sm">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><CheckCircle2 size={16} /></div>
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Status</span>
              <p className="font-extrabold text-slate-900 text-sm mt-0.5 capitalize">{form.visibility === "public" ? "Published" : form.visibility}</p>
            </div>
          </div>
        </div>

        {/* Highlights Section */}
        {highlights.length > 0 && (
          <div className="px-8 pb-6 bg-white border-t border-slate-100/60 pt-6">
            <p className="text-[var(--color-accent-800)] text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-1.5">
              <Star size={12} className="text-[var(--color-accent-500)]" /> Key Tour Highlights
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {highlights.map((h, i) => (
                <li key={i} className="text-xs font-bold bg-[var(--color-accent-50)] text-[var(--color-accent-800)] px-3.5 py-1.5 rounded-xl border border-[var(--color-accent-200)]/30 hover:scale-105 hover:bg-[var(--color-accent-100)] transition duration-200 select-none shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-500)]"></span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Uploaded Media Preview */}
        {(thumbnailUrl || galleryUrls.length > 0) && (
          <div className="px-8 pb-8 bg-white border-t border-slate-100/60 pt-6 space-y-3">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Uploaded Media</p>
            <div className="flex flex-wrap gap-3">
              {thumbnailUrl && (
                <div className="relative w-28 h-20 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                  <img src={thumbnailUrl} alt="Cover" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-white text-[9px] font-semibold">Cover</span>
                </div>
              )}
              {galleryUrls.map((url, idx) => (
                <div key={idx} className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                  <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <p className={mutedClass}>Everything looks good? Hit <strong className="text-[var(--color-primary-800)]">Publish</strong> to make this package live, or save as draft to finish later.</p>
    </div>
  );
}
