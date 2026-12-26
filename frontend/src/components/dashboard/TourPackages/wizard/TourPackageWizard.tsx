"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import {
  WIZARD_STEPS,
  defaultFormData,
  packageToFormData,
  formDataToPayload,
  TourPackageFormData,
} from "@/types/tour-package";
import ItineraryBuilder from "../ItineraryBuilder";
import ItineraryTimeline from "../ItineraryTimeline";
import {
  StepBasicInfo, StepOverview, StepPricing, StepInclusionsExclusions,
  StepFaqs, StepSeo, StepGalleryUpload, StepPreview,
} from "./WizardSteps";
import type { EntityOption } from "./InlineEntityField";
import {
  ChevronLeft, ChevronRight, Save, Eye, Rocket, Archive,
  Info, FileText, DollarSign, Route, Images, ListChecks, HelpCircle, Search,
} from "lucide-react";

const STEP_ICONS: Record<string, React.ElementType> = {
  Info, FileText, DollarSign, Route, Images, ListChecks, HelpCircle, Search, Eye,
};

interface Props {
  packageId?: number;
  initialData?: Record<string, unknown>;
}

export default function TourPackageWizard({ packageId: initialId, initialData }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [packageId, setPackageId] = useState<number | undefined>(initialId);
  const [form, setForm] = useState<TourPackageFormData>(() =>
    initialData ? packageToFormData(initialData) : defaultFormData()
  );
  const [saving, setSaving] = useState(false);
  const [countries, setCountries] = useState<any[]>([]);
  const [regions, setRegions] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);
  const [existingThumbnail, setExistingThumbnail] = useState<string | null>(
    (initialData?.thumbnail as string) || null
  );
  const [existingGallery, setExistingGallery] = useState<Array<{ id: number; url: string }>>(
    (initialData?.gallery as Array<{ id: number; url: string }>) || []
  );

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const unwrapEntity = (res: { data?: { id?: number; name?: string } }): EntityOption => {
    const item = res.data;
    if (!item?.id || !item?.name) throw new Error("Invalid response from server.");
    return { id: item.id, name: item.name };
  };

  const setFormField = (name: keyof TourPackageFormData, value: string | boolean) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const createCategory = async (values: Record<string, string>) => {
    const res = await apiFetch<any>("/admin/categories", {
      method: "POST",
      body: JSON.stringify({ name: values.name.trim(), status: true }),
    });
    const entity = unwrapEntity(res);
    setCategories(prev => [...prev, entity]);
    return entity;
  };

  const createCountry = async (values: Record<string, string>) => {
    const res = await apiFetch<any>("/admin/countries", {
      method: "POST",
      body: JSON.stringify({ name: values.name.trim(), code: values.code.trim(), status: true }),
    });
    const entity = unwrapEntity(res);
    setCountries(prev => [...prev, entity]);
    return entity;
  };

  const createRegion = async (values: Record<string, string>) => {
    if (!form.country_id) throw new Error("Select a country first.");
    const res = await apiFetch<any>("/admin/regions", {
      method: "POST",
      body: JSON.stringify({
        name: values.name.trim(),
        country_id: parseInt(form.country_id, 10),
        status: true,
      }),
    });
    const item = res.data;
    const entity: EntityOption & { country_id?: number } = {
      id: item.id,
      name: item.name,
      country_id: parseInt(form.country_id, 10),
    };
    setRegions(prev => [...prev, entity]);
    return entity;
  };

  useEffect(() => {
    Promise.all([
      apiFetch<any>("/admin/countries"),
      apiFetch<any>("/admin/regions"),
      apiFetch<any>("/admin/categories"),
    ]).then(([c, r, cat]) => {
      setCountries(c.data?.data || []);
      setRegions(r.data?.data || []);
      setCategories(cat.data?.data || []);
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm(prev => {
      const next = { ...prev, [name]: type === 'checkbox' ? checked : value };
      if (name === 'name' && !packageId) {
        next.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      return next;
    });
  };

  const savePackage = async (): Promise<number | undefined> => {
    setSaving(true);
    try {
      const payload = formDataToPayload(form);
      const isNew = !packageId;

      if (isNew) {
        const res = await apiFetch<any>("/admin/tour-packages", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        const id = res.data?.id;
        setPackageId(id);
        await uploadMedia(id, payload);
        return id;
      }

      await apiFetch(`/admin/tour-packages/${packageId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      await uploadMedia(packageId, payload);
      return packageId;
    } catch (e) {
      console.error(e);
      const msg = e instanceof Error ? e.message : "Failed to save.";
      alert(msg.includes("Unknown column") || msg.includes("doesn't exist")
        ? "Database update required. Run: cd backend && php artisan migrate"
        : `Failed to save: ${msg}`);
      return undefined;
    } finally {
      setSaving(false);
    }
  };

  const compressImageIfNeeded = async (file: File): Promise<File> => {
    // cPanel PHP default upload_max_filesize is often 2 MB; keep each upload safely under 1.8 MB.
    if (file.size <= 1.8 * 1024 * 1024 || !file.type.startsWith("image/")) return file;
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const maxDim = 1920;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(file);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) return resolve(file);
            const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
            resolve(new File([blob], name, { type: "image/jpeg" }));
          },
          "image/jpeg",
          0.85
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    });
  };

  const uploadMedia = async (id: number, payload: Record<string, any>) => {
    if (!image && gallery.length === 0) return;

    const appendRequiredFields = (fd: FormData) => {
      fd.append("_method", "PUT");
      fd.append("name", String(payload.name ?? ""));
      fd.append("country_id", String(payload.country_id ?? ""));
      fd.append("region_id", String(payload.region_id ?? ""));
      fd.append("category_id", String(payload.category_id ?? ""));
      fd.append("duration", String(payload.duration ?? 1));
      fd.append("price", String(payload.price ?? 0));
    };

    let lastRes: any = null;

    if (image) {
      const fd = new FormData();
      appendRequiredFields(fd);
      fd.append("image", await compressImageIfNeeded(image));
      lastRes = await apiFetch<any>(`/admin/tour-packages/${id}`, { method: "POST", body: fd });
    }

    for (const file of gallery) {
      const fd = new FormData();
      appendRequiredFields(fd);
      fd.append("gallery[]", await compressImageIfNeeded(file));
      lastRes = await apiFetch<any>(`/admin/tour-packages/${id}`, { method: "POST", body: fd });
    }

    if (typeof lastRes?.data?.thumbnail === "string") {
      setExistingThumbnail(lastRes.data.thumbnail);
    }
    if (Array.isArray(lastRes?.data?.gallery)) {
      setExistingGallery(lastRes.data.gallery);
    }
    setImage(null);
    setGallery([]);
  };

  const validateCurrentStep = (): boolean => {
    if (step === 1) {
      if (!form.name.trim() || !form.country_id || !form.region_id || !form.category_id) {
        showToast("Please fill in Package Name, Category, Country, and Destination.");
        return false;
      }
      const dur = parseInt(form.duration, 10);
      if (!form.duration || Number.isNaN(dur) || dur < 1) {
        showToast("Please enter a valid Duration (at least 1).");
        return false;
      }
    }
    if (step === 3) {
      const price = parseFloat(form.price);
      if (form.price === "" || Number.isNaN(price) || price < 0) {
        showToast("Please enter a valid Adult Price (0 or greater).");
        return false;
      }
    }
    if (step === 5) {
      const maxBytes = 5 * 1024 * 1024;
      if (image && image.size > maxBytes) {
        showToast(`Cover image "${image.name}" exceeds 5 MB. Please remove it or choose a smaller file.`);
        return false;
      }
      const oversized = gallery.find(f => f.size > maxBytes);
      if (oversized) {
        showToast(`Gallery image "${oversized.name}" exceeds 5 MB. Please remove it or choose a smaller file.`);
        return false;
      }
    }
    if (step === 7) {
      const incompleteFaq = form.faqs.find(f => !f.question.trim() || !f.answer.trim());
      if (incompleteFaq) {
        showToast("Please fill in both Question and Answer for all FAQs (or remove empty ones).");
        return false;
      }
    }
    return true;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) return;

    if (step <= 3 || step >= 5) {
      const id = await savePackage();
      if (!id) return;
    }
    if (step === 4 && !packageId) {
      const id = await savePackage();
      if (!id) return;
    }
    setStep(s => Math.min(s + 1, WIZARD_STEPS.length));
  };

  const handlePublish = async () => {
    const id = packageId || (await savePackage());
    if (!id) return;
    await apiFetch(`/admin/tour-packages/${id}/publish`, { method: "PATCH" });
    router.push(`/admin/tour-packages/${id}/workspace`);
  };

  const handleArchive = async () => {
    if (!packageId) return;
    await apiFetch(`/admin/tour-packages/${packageId}/archive`, { method: "PATCH" });
    router.push("/admin/tour-packages");
  };

  const removeGalleryImage = async (mediaId: number) => {
    if (!packageId) return;
    await apiFetch(`/admin/tour-packages/${packageId}/gallery/${mediaId}`, { method: "DELETE" });
    setExistingGallery(g => g.filter(i => i.id !== mediaId));
  };

  const currentStep = WIZARD_STEPS[step - 1];
  const StepIcon = STEP_ICONS[currentStep.icon] || Info;

  const progressPct = Math.round(((step - 1) / (WIZARD_STEPS.length - 1)) * 100);

  return (
    <div className="admin-page">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl bg-[var(--color-primary-900)] text-white px-5 py-3 text-sm shadow-lg animate-in fade-in slide-in-from-bottom-2">
          {toast}
        </div>
      )}

      {/* Wizard header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">{packageId ? 'Edit Tour Package' : 'Create Tour Package'}</h1>
          <p className="admin-page-subtitle">Step {step} of {WIZARD_STEPS.length} — {currentStep.label}</p>
          <div className="mt-3 h-1.5 w-full max-w-md rounded-full bg-[var(--color-gray-200)] overflow-hidden">
            <div className="h-full bg-[var(--color-primary-600)] transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
        {packageId && (
          <Link href={`/admin/tour-packages/${packageId}/workspace`} className="admin-btn-secondary">
            Open Workspace
          </Link>
        )}
      </div>

      {/* Step indicator */}
      <div className="admin-section overflow-x-auto">
        <div className="flex gap-1 p-3 min-w-max">
          {WIZARD_STEPS.map(s => {
            const Icon = STEP_ICONS[s.icon] || Info;
            const active = s.id === step;
            const done = s.id < step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => (s.id <= step || Boolean(packageId)) && setStep(s.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                  active ? 'bg-[var(--color-primary-600)] text-white shadow-sm'
                    : done ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-800)]'
                    : 'text-[var(--color-primary-700)] hover:bg-[var(--color-primary-50)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="admin-section">
        <div className="admin-section-header">
          <StepIcon className="w-4 h-4" />
          {currentStep.label}
        </div>
        <div className="admin-section-body">
          {step === 1 && (
            <StepBasicInfo
              form={form}
              onChange={handleChange}
              setFormField={setFormField}
              countries={countries}
              regions={regions}
              categories={categories}
              onCreateCategory={createCategory}
              onCreateCountry={createCountry}
              onCreateRegion={createRegion}
            />
          )}
          {step === 2 && <StepOverview form={form} onChange={handleChange} setForm={setForm} />}
          {step === 3 && <StepPricing form={form} onChange={handleChange} />}
          {step === 4 && packageId && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ItineraryBuilder packageId={packageId} />
              <div className="hidden xl:block">
                <p className="text-xs font-semibold text-[var(--color-accent-700)] mb-3 uppercase tracking-wide">Timeline Preview</p>
                <ItineraryTimeline packageId={packageId} />
              </div>
            </div>
          )}
          {step === 4 && !packageId && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
              Complete <strong>Basic Info</strong> and click <strong>Next</strong> once to unlock the itinerary builder.
            </div>
          )}
          {step === 5 && (
            <StepGalleryUpload
              image={image} setImage={setImage}
              gallery={gallery} setGallery={setGallery}
              existingThumbnail={existingThumbnail}
              existingGallery={existingGallery}
              onRemoveExisting={removeGalleryImage}
            />
          )}
          {step === 6 && <StepInclusionsExclusions form={form} setForm={setForm} />}
          {step === 7 && <StepFaqs form={form} setForm={setForm} />}
          {step === 8 && <StepSeo form={form} onChange={handleChange} />}
          {step === 9 && (
            <StepPreview
              form={form}
              countries={countries}
              regions={regions}
              categories={categories}
              thumbnailUrl={image ? URL.createObjectURL(image) : existingThumbnail}
              galleryUrls={[
                ...existingGallery.map(g => g.url),
                ...gallery.map(f => URL.createObjectURL(f)),
              ]}
            />
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep(s => s - 1)}
          className="admin-btn-back"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex gap-2">
          <button type="button" onClick={savePackage} disabled={saving} className="admin-btn-secondary">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Draft'}
          </button>

          {step < WIZARD_STEPS.length ? (
            <button type="button" onClick={handleNext} disabled={saving} className="admin-btn-primary">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <>
              <button type="button" onClick={handlePublish} disabled={saving} className="admin-btn-primary">
                <Rocket className="w-4 h-4" /> Publish
              </button>
              {packageId && (
                <button type="button" onClick={handleArchive} className="admin-btn-secondary text-[var(--color-error)]">
                  <Archive className="w-4 h-4" /> Archive
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
