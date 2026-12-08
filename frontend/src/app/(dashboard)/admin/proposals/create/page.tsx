"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import InlineEntityField, { type EntityOption } from "@/components/dashboard/TourPackages/wizard/InlineEntityField";
import {
  ArrowLeft, Save, User, Mail, Phone, MapPin, Calendar,
  DollarSign, Sparkles, ChevronRight,
} from "lucide-react";

const PRIORITIES = [
  { value: "low", label: "Low", desc: "Standard queue" },
  { value: "medium", label: "Medium", desc: "Normal priority" },
  { value: "high", label: "High", desc: "Urgent / VIP" },
] as const;

const ACCOMMODATION = [
  { value: "Standard", label: "Standard", desc: "3–4 Star" },
  { value: "Premium", label: "Premium", desc: "5 Star" },
  { value: "Luxury", label: "Luxury", desc: "Resort & Palace" },
] as const;

export default function CreateCustomizeBookingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [countries, setCountries] = useState<EntityOption[]>([]);
  const [regions, setRegions] = useState<Array<EntityOption & { country_id?: number }>>([]);
  const [categories, setCategories] = useState<EntityOption[]>([]);

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    destination: "",
    country_id: "",
    region_id: "",
    category_id: "",
    duration: "5",
    duration_type: "days",
    budget: "5000",
    priority: "medium",
    valid_until: "",
    booking_date: "",
    accommodation_type: "Standard",
    number_of_travellers: "1",
    notes: "",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const setField = (name: string, value: string) =>
    setForm(prev => ({ ...prev, [name]: value }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setField(name, value);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, rRes, catRes] = await Promise.all([
          apiFetch<any>("/admin/countries"),
          apiFetch<any>("/admin/regions"),
          apiFetch<any>("/admin/categories"),
        ]);
        const loadedCountries = cRes.data?.data || [];
        const loadedRegions = rRes.data?.data || [];
        const loadedCategories = catRes.data?.data || [];
        setCountries(loadedCountries);
        setRegions(loadedRegions);
        setCategories(loadedCategories);

        const defaultCountry = loadedCountries.find((c: EntityOption) =>
          c.name.toLowerCase() === "qatar"
        ) || loadedCountries[0];
        const defaultRegion = loadedRegions.find((r: EntityOption & { country_id?: number }) =>
          r.name.toLowerCase() === "doha"
        ) || loadedRegions[0];

        setForm(prev => ({
          ...prev,
          country_id: defaultCountry ? String(defaultCountry.id) : "",
          region_id: defaultRegion ? String(defaultRegion.id) : "",
          category_id: loadedCategories[0] ? String(loadedCategories[0].id) : "",
        }));
      } catch {
        showToast("Failed to load dropdown options.");
      }
    };
    load();
  }, []);

  const createCountry = async (values: Record<string, string>): Promise<EntityOption | null> => {
    const res = await apiFetch<any>("/admin/countries", {
      method: "POST",
      body: JSON.stringify({ name: values.name.trim(), code: values.code.trim(), status: true }),
    });
    const created = res.data;
    if (created) {
      setCountries(prev => [...prev, created]);
      return created;
    }
    return null;
  };

  const createRegion = async (values: Record<string, string>): Promise<EntityOption | null> => {
    if (!form.country_id) return null;
    const res = await apiFetch<any>("/admin/regions", {
      method: "POST",
      body: JSON.stringify({ name: values.name.trim(), country_id: parseInt(form.country_id, 10), status: true }),
    });
    const created = res.data;
    if (created) {
      setRegions(prev => [...prev, { ...created, country_id: parseInt(form.country_id, 10) }]);
      return created;
    }
    return null;
  };

  const createCategory = async (values: Record<string, string>): Promise<EntityOption | null> => {
    const res = await apiFetch<any>("/admin/categories", {
      method: "POST",
      body: JSON.stringify({ name: values.name.trim(), status: true }),
    });
    const created = res.data;
    if (created) {
      setCategories(prev => [...prev, created]);
      return created;
    }
    return null;
  };

  const filteredRegions = regions.filter(
    r => !form.country_id || r.country_id?.toString() === form.country_id
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: `Custom Tour for ${form.customer_name}`,
        slug: `custom-${form.customer_name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
        country_id: parseInt(form.country_id, 10),
        region_id: parseInt(form.region_id, 10),
        category_id: parseInt(form.category_id, 10),
        duration: parseInt(form.duration, 10),
        duration_type: form.duration_type,
        price: parseFloat(form.budget),
        visibility: "private",
        status: true,
        featured: false,
        overview: `Private custom itinerary designed for ${form.customer_name}.`,
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        customer_phone: form.customer_phone,
        notes: form.notes,
        valid_until: form.valid_until || null,
        booking_date: form.booking_date || null,
        accommodation_type: form.accommodation_type,
        number_of_travellers: parseInt(form.number_of_travellers, 10),
        budget: parseFloat(form.budget),
        priority: form.priority,
        destination: form.destination || countries.find(c => String(c.id) === form.country_id)?.name || "",
      };

      const res = await apiFetch<any>("/admin/tour-packages", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const newProposalId = res.data?.tour_proposal?.id;
      if (newProposalId) {
        router.push(`/admin/proposals/workspace/${newProposalId}`);
      } else {
        router.push("/admin/proposals");
      }
    } catch {
      showToast("Failed to initialize. Please check details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl bg-[var(--color-primary-900)] text-white px-5 py-3 text-sm shadow-lg">
          {toast}
        </div>
      )}

      <div className="admin-page-header">
        <div className="flex items-start gap-4">
          <Link href="/admin/proposals" className="admin-btn-back shrink-0 mt-1">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="admin-page-title">Initialize Customize Booking</h1>
            <p className="admin-page-subtitle">
              Create a private luxury travel record and open the planning workspace for your customer.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/50 px-4 py-3 text-sm text-[var(--color-primary-800)]">
        <Sparkles className="w-4 h-4 inline mr-2 text-[var(--color-accent-600)]" />
        This creates a <strong>private package</strong> linked to a customize booking proposal. You can build the full itinerary in the workspace after saving.
      </div>

      <form onSubmit={handleSubmit} className="admin-section overflow-hidden">
        <div className="admin-section-header">
          <User className="w-4 h-4" />
          Customize Booking Form
        </div>

        <div className="admin-section-body space-y-8">
          {/* Customer */}
          <section className="space-y-4">
            <h2 className="customize-section-title">
              <span className="customize-section-title__bar customize-section-title__bar--blue" />
              Customer Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="customize-label customize-label--inline">
                  <User className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Customer Name *
                </label>
                <input required name="customer_name" value={form.customer_name} onChange={handleChange}
                  placeholder="e.g. Eleanor Vance" className="customize-field" />
              </div>
              <div>
                <label className="customize-label customize-label--inline">
                  <Mail className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Customer Email *
                </label>
                <input required type="email" name="customer_email" value={form.customer_email} onChange={handleChange}
                  placeholder="eleanor@example.com" className="customize-field" />
              </div>
              <div>
                <label className="customize-label customize-label--inline">
                  <Phone className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Customer Phone
                </label>
                <input type="tel" name="customer_phone" value={form.customer_phone} onChange={handleChange}
                  placeholder="+974 5555 1234" className="customize-field" />
              </div>
            </div>
          </section>

          <div className="h-px bg-[var(--color-primary-100)]" />

          {/* Destination */}
          <section className="space-y-4">
            <h2 className="customize-section-title">
              <span className="customize-section-title__bar customize-section-title__bar--gold" />
              Destination & Travel Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="customize-label customize-label--inline">
                  <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-600)]" /> Custom Destination / Area
                </label>
                <input name="destination" value={form.destination} onChange={handleChange}
                  placeholder="e.g. Banana Island Resort, Doha" className="customize-field" />
              </div>
              <InlineEntityField
                label="Country"
                required
                value={form.country_id}
                options={countries}
                onSelect={v => { setField("country_id", v); setField("region_id", ""); }}
                placeholder="Select country"
                createLabel="Add country"
                createFields={[
                  { name: "name", label: "Country name", required: true, placeholder: "Qatar" },
                  { name: "code", label: "Code", required: true, placeholder: "QA", maxLength: 10, autoUppercase: true },
                ]}
                onCreate={createCountry}
              />
              <InlineEntityField
                label="Region"
                required
                value={form.region_id}
                options={filteredRegions}
                onSelect={v => setField("region_id", v)}
                placeholder="Select region"
                disabled={!form.country_id}
                disabledHint="Select a country first."
                createLabel="Add region"
                createFields={[{ name: "name", label: "Region name", required: true, placeholder: "Doha" }]}
                onCreate={createRegion}
              />
              <InlineEntityField
                label="Travel Style / Category"
                required
                value={form.category_id}
                options={categories}
                onSelect={v => setField("category_id", v)}
                placeholder="Select category"
                createLabel="Add category"
                createFields={[{ name: "name", label: "Category name", required: true, placeholder: "Luxury Tours" }]}
                onCreate={createCategory}
              />
              <div>
                <label className="customize-label customize-label--inline">
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-accent-600)]" /> Proposed Start Date
                </label>
                <input type="date" name="booking_date" value={form.booking_date} onChange={handleChange} className="customize-field" />
              </div>
              <div>
                <label className="customize-label">Duration *</label>
                <div className="flex gap-2 items-center">
                  <button type="button" onClick={() => setField("duration", String(Math.max(1, parseInt(form.duration || "1", 10) - 1)))}
                    className="w-10 h-10 rounded-xl border border-[var(--color-primary-200)] text-[var(--color-primary-800)] font-bold hover:bg-[var(--color-primary-50)]">−</button>
                  <input required type="number" min={1} name="duration" value={form.duration} onChange={handleChange}
                    className="customize-field text-center" />
                  <button type="button" onClick={() => setField("duration", String(parseInt(form.duration || "1", 10) + 1))}
                    className="w-10 h-10 rounded-xl border border-[var(--color-primary-200)] text-[var(--color-primary-800)] font-bold hover:bg-[var(--color-primary-50)]">+</button>
                  <select name="duration_type" value={form.duration_type} onChange={handleChange}
                    className="customize-field w-28">
                    <option value="days">Days</option>
                    <option value="hours">Hours</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="customize-label">Number of Travellers</label>
                <input type="number" min={1} name="number_of_travellers" value={form.number_of_travellers} onChange={handleChange} className="customize-field" />
              </div>
            </div>
          </section>

          <div className="h-px bg-[var(--color-primary-100)]" />

          {/* Budget & CRM */}
          <section className="space-y-5">
            <h2 className="customize-section-title">
              <span className="customize-section-title__bar customize-section-title__bar--green" />
              Budget & CRM Options
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="customize-label customize-label--inline">
                  <DollarSign className="w-3.5 h-3.5 text-[var(--color-accent-600)]" /> Estimated Budget (QAR) *
                </label>
                <input required type="number" min={0} name="budget" value={form.budget} onChange={handleChange}
                  className="customize-field font-bold text-lg" />
              </div>
              <div>
                <label className="customize-label">Proposal Valid Until</label>
                <input type="date" name="valid_until" value={form.valid_until} onChange={handleChange} className="customize-field" />
              </div>
            </div>

            <div>
              <label className="customize-label">Priority Status</label>
              <div className="grid grid-cols-3 gap-2 mt-1">
                {PRIORITIES.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setField("priority", p.value)}
                    className={`customize-priority-btn text-left px-3 py-2.5 ${
                      form.priority === p.value
                        ? p.value === "high" ? "is-active is-active--red"
                          : p.value === "medium" ? "is-active is-active--gold"
                          : "is-active"
                        : ""
                    }`}
                  >
                    <span className="block">{p.label}</span>
                    <span className="block text-[10px] font-medium opacity-80 mt-0.5">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="customize-label">Accommodation Class</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-1">
                {ACCOMMODATION.map(a => (
                  <button
                    key={a.value}
                    type="button"
                    onClick={() => setField("accommodation_type", a.value)}
                    className={`customize-priority-btn text-left px-3 py-2.5 ${
                      form.accommodation_type === a.value ? "is-active" : ""
                    }`}
                  >
                    <span className="block">{a.label}</span>
                    <span className="block text-[10px] font-medium opacity-80 mt-0.5">{a.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="customize-label">Consultant Notes & Requirements</label>
              <textarea name="notes" rows={4} value={form.notes} onChange={handleChange}
                placeholder="Passenger requests, flight details, specific itinerary conditions..."
                className="customize-field resize-y min-h-[100px]" />
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-t border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/30">
          <Link href="/admin/proposals" className="admin-btn-back">
            <ArrowLeft className="w-4 h-4" /> Cancel
          </Link>
          <button type="submit" disabled={loading} className="admin-btn-primary">
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Initializing...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Create & Open Workspace <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
