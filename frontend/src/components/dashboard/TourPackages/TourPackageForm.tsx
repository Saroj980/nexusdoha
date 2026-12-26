"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Save, ArrowLeft, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import ItineraryBuilder from "./ItineraryBuilder";
import ItineraryTimeline from "./ItineraryTimeline";

export default function TourPackageForm({ initialData }: { initialData?: any }) {
    const router = useRouter();
    const isEdit = !!initialData;

    const [activeTab, setActiveTab] = useState<"general" | "builder" | "preview">("general");
    const [loading, setLoading] = useState(false);
    const [countries, setCountries] = useState<any[]>([]);
    const [regions, setRegions] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        slug: initialData?.slug || "",
        price: initialData?.price || "",
        duration: initialData?.duration || "",
        duration_type: initialData?.duration_type || "days",
        country_id: initialData?.country_id || "",
        region_id: initialData?.region_id || "",
        category_id: initialData?.category_id || "",
        overview: initialData?.overview || "",
        highlights: initialData?.highlights ? initialData.highlights.join("\n") : "",
        inclusions: initialData?.inclusions ? initialData.inclusions.join("\n") : "",
        exclusions: initialData?.exclusions ? initialData.exclusions.join("\n") : "",
        featured: initialData?.featured || false,
        status: initialData?.status ?? true,
        visibility: initialData?.visibility || "public",
        customer_name: initialData?.tour_proposal?.customer_name || "",
        customer_email: initialData?.tour_proposal?.customer_email || "",
        customer_phone: initialData?.tour_proposal?.customer_phone || "",
        valid_until: initialData?.tour_proposal?.valid_until ? initialData.tour_proposal.valid_until.substring(0, 10) : "",
        notes: initialData?.tour_proposal?.notes || "",
        proposal_status: initialData?.tour_proposal?.status || "draft",
        booking_date: initialData?.tour_proposal?.booking_date ? initialData.tour_proposal.booking_date.substring(0, 10) : "",
        accommodation_type: initialData?.tour_proposal?.accommodation_type || "Standard",
        number_of_travellers: initialData?.tour_proposal?.number_of_travellers || 1,
        seo_title: initialData?.seo_title || "",
        seo_description: initialData?.seo_description || "",
        seo_keywords: initialData?.seo_keywords || "",
    });

    const [image, setImage] = useState<File | null>(null);
    const [gallery, setGallery] = useState<File[]>([]);
    const [existingGallery, setExistingGallery] = useState<any[]>(initialData?.gallery || []);

    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const [cRes, rRes, catRes] = await Promise.all([
                    apiFetch<any>("/admin/countries"),
                    apiFetch<any>("/admin/regions"),
                    apiFetch<any>("/admin/categories")
                ]);
                const loadedCountries = cRes.data.data || [];
                const loadedRegions = rRes.data.data || [];
                const loadedCategories = catRes.data.data || [];

                setCountries(loadedCountries);
                setRegions(loadedRegions);
                setCategories(loadedCategories);

                if (!isEdit) {
                    // Default to country Doha or Qatar
                    const defaultCountry = loadedCountries.find((c: any) =>
                        c.name.toLowerCase() === "doha" || c.name.toLowerCase() === "qatar"
                    );
                    // Default to region Doha
                    const defaultRegion = loadedRegions.find((r: any) =>
                        r.name.toLowerCase() === "doha"
                    );

                    setFormData(prev => ({
                        ...prev,
                        country_id: defaultCountry ? defaultCountry.id : prev.country_id,
                        region_id: defaultRegion ? defaultRegion.id : prev.region_id,
                    }));
                }
            } catch (error) {
                console.error("Failed to fetch dependencies", error);
            }
        };
        fetchDependencies();
    }, [isEdit]);

    useEffect(() => {
        if (!isEdit && typeof window !== "undefined") {
            const searchParams = new URLSearchParams(window.location.search);
            const visibilityParam = searchParams.get("visibility");
            if (visibilityParam === "private" || visibilityParam === "public") {
                setFormData(prev => ({
                    ...prev,
                    visibility: visibilityParam
                }));
            }
        }
    }, [isEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        setFormData(prev => {
            const newData = {
                ...prev,
                [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
            };
            if (name === 'name' && !isEdit) {
                newData.slug = value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            }
            return newData;
        });
    };

    const handleCreateCountry = async () => {
        const name = window.prompt("Enter new Country name:");
        if (!name) return;
        const code = window.prompt("Enter 2-letter Country code (e.g., NP, IN, QA):", name.substring(0, 2).toUpperCase());
        if (!code) return;
        try {
            const res = await apiFetch<any>("/admin/countries", {
                method: "POST",
                body: JSON.stringify({ name, code, status: true }),
                headers: { "Content-Type": "application/json" }
            });
            const newCountry = res.data.data || res.data;
            setCountries(prev => [...prev, newCountry]);
            setFormData(prev => ({ ...prev, country_id: newCountry.id }));
        } catch (error) {
            alert("Failed to create country.");
            console.error(error);
        }
    };

    const handleCreateRegion = async () => {
        if (!formData.country_id) {
            return alert("Please select a Country first before adding a Region.");
        }
        const name = window.prompt("Enter new Region name:");
        if (!name) return;
        try {
            const res = await apiFetch<any>("/admin/regions", {
                method: "POST",
                body: JSON.stringify({ name, country_id: formData.country_id, status: true }),
                headers: { "Content-Type": "application/json" }
            });
            const newRegion = res.data.data || res.data;
            setRegions(prev => [...prev, newRegion]);
            setFormData(prev => ({ ...prev, region_id: newRegion.id }));
        } catch (error) {
            alert("Failed to create region.");
            console.error(error);
        }
    };

    const handleCreateCategory = async () => {
        const name = window.prompt("Enter new Category name:");
        if (!name) return;
        try {
            const res = await apiFetch<any>("/admin/categories", {
                method: "POST",
                body: JSON.stringify({ name, status: true }),
                headers: { "Content-Type": "application/json" }
            });
            const newCategory = res.data.data || res.data;
            setCategories(prev => [...prev, newCategory]);
            setFormData(prev => ({ ...prev, category_id: newCategory.id }));
        } catch (error) {
            alert("Failed to create category.");
            console.error(error);
        }
    };

    const handleGalleryRemove = async (mediaId: number) => {
        if (!isEdit) return;
        if (!confirm("Remove this image?")) return;
        try {
            await apiFetch(`/admin/tour-packages/${initialData.id}/gallery/${mediaId}`, { method: 'DELETE' });
            setExistingGallery(prev => prev.filter(img => img.id !== mediaId));
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                if (['highlights', 'inclusions', 'exclusions'].includes(key)) {
                    // Split by new line, remove empty lines
                    const arr = (value as string).split("\n").filter(i => i.trim());
                    arr.forEach((item, index) => data.append(`${key}[${index}]`, item));
                } else if (typeof value === "boolean") {
                    data.append(key, value ? "1" : "0");
                } else {
                    data.append(key, value as string);
                }
            });

            if (image) data.append("image", image);
            gallery.forEach((file, index) => {
                data.append(`gallery[${index}]`, file);
            });

            if (isEdit) {
                data.append("_method", "PUT");
                await apiFetch(`/admin/tour-packages/${initialData.id}`, {
                    method: "POST", // Laravel accepts POST with _method=PUT for FormData
                    body: data
                });
            } else {
                await apiFetch("/admin/tour-packages", {
                    method: "POST",
                    body: data
                });
            }

            router.push("/admin/tour-packages");
        } catch (error) {
            console.error(error);
            alert("Error saving package");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <Link href="/admin/tour-packages" className="text-gray-500 hover:text-gray-900 flex items-center mb-6 w-fit transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Packages
            </Link>

            {/* Tab Selectors */}
            <div className="flex border-b border-gray-200 mb-8 gap-6">
                <button
                    type="button"
                    onClick={() => setActiveTab("general")}
                    className={`pb-4 text-sm font-semibold border-b-2 transition-all outline-none ${
                        activeTab === "general"
                            ? "border-[#0B3D91] text-[#0B3D91]"
                            : "border-transparent text-gray-500 hover:text-gray-900"
                    }`}
                >
                    General Details
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("builder")}
                    className={`pb-4 text-sm font-semibold border-b-2 transition-all outline-none ${
                        activeTab === "builder"
                            ? "border-[#0B3D91] text-[#0B3D91]"
                            : "border-transparent text-gray-500 hover:text-gray-900"
                    }`}
                >
                    Edit Itinerary
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("preview")}
                    className={`pb-4 text-sm font-semibold border-b-2 transition-all outline-none ${
                        activeTab === "preview"
                            ? "border-[#0B3D91] text-[#0B3D91]"
                            : "border-transparent text-gray-500 hover:text-gray-900"
                    }`}
                >
                    Preview Itinerary
                </button>
            </div>

            {activeTab === "general" && (
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {/* Left Column */}
                        <div className="xl:col-span-2 space-y-8">
                            {/* Basic Info */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[#F5A623] text-white flex items-center justify-center">1</span>
                                    Basic Information
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Name</label>
                                        <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Slug (Optional)</label>
                                        <input name="slug" value={formData.slug} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Price ($)</label>
                                        <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Duration</label>
                                        <div className="flex gap-2">
                                            <input required type="number" name="duration" value={formData.duration} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                            <select name="duration_type" value={formData.duration_type} onChange={handleChange} className="bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                                <option value="days">Days</option>
                                                <option value="hours">Hours</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-900">Overview</label>
                                        <textarea name="overview" rows={4} value={formData.overview} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                </div>
                            </div>

                            {/* List Formatting */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[#F5A623] text-white flex items-center justify-center">2</span>
                                    Itinerary Details (One per line)
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Highlights</label>
                                        <textarea name="highlights" rows={6} value={formData.highlights} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" placeholder="City Tour...&#10;Museum Visit..." />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Inclusions</label>
                                        <textarea name="inclusions" rows={6} value={formData.inclusions} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Exclusions</label>
                                        <textarea name="exclusions" rows={6} value={formData.exclusions} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none transition-all" />
                                    </div>
                                </div>
                            </div>

                            {/* Images */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[#F5A623] text-white flex items-center justify-center">3</span>
                                    Media & Images
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Cover Image (max 5 MB)</label>
                                        <div className="border border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <ImageIcon className="w-10 h-10 text-gray-400 mb-4" />
                                            <input type="file" accept="image/*" onChange={(e) => { setImage(e.target.files?.[0] || null); e.target.value = ""; }} className="block w-full text-sm text-slate-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#0B3D91]/10 file:text-[#0B3D91] hover:file:bg-[#0B3D91]/20 cursor-pointer" />
                                            {image && (
                                                <div className="mt-3 flex items-center justify-between gap-2 w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs">
                                                    <span className="truncate text-slate-800 font-medium">
                                                        {image.name} ({(image.size / (1024 * 1024)).toFixed(1)} MB{image.size > 5 * 1024 * 1024 ? " — Max 5 MB" : ""})
                                                    </span>
                                                    <button type="button" onClick={() => setImage(null)} aria-label="Remove selected cover image" className="text-red-500 hover:text-red-700 font-bold px-1">×</button>
                                                </div>
                                            )}
                                            {initialData?.thumbnail && !image && (
                                                <div className="mt-4 w-full h-24 rounded overflow-hidden">
                                                    <img src={initialData.thumbnail} className="w-full h-full object-cover" alt="Cover" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900">Gallery (Multiple, max 5 MB each)</label>
                                        <div className="border border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <ImageIcon className="w-10 h-10 text-gray-400 mb-4" />
                                            <input type="file" multiple accept="image/*" onChange={(e) => { const picked = Array.from(e.target.files || []); if (picked.length) setGallery(prev => [...prev, ...picked]); e.target.value = ""; }} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#0B3D91]/10 file:text-[#0B3D91] hover:file:bg-[#0B3D91]/20 cursor-pointer" />

                                            {gallery.length > 0 && (
                                                <div className="mt-3 space-y-1.5 w-full">
                                                    {gallery.map((f, idx) => (
                                                        <div key={`${f.name}-${idx}`} className={`flex items-center justify-between gap-2 px-2.5 py-1 rounded border text-xs ${f.size > 5 * 1024 * 1024 ? "bg-red-50 border-red-300 text-red-700" : "bg-white border-slate-200 text-slate-700"}`}>
                                                            <span className="truncate">{f.name} ({(f.size / (1024 * 1024)).toFixed(1)} MB)</span>
                                                            <button type="button" onClick={() => setGallery(prev => prev.filter((_, i) => i !== idx))} aria-label={`Remove ${f.name}`} className="text-red-500 hover:text-red-700 font-bold px-1">×</button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {existingGallery.length > 0 && (
                                                <div className="mt-4 grid grid-cols-3 gap-2 w-full">
                                                    {existingGallery.map(img => (
                                                        <div key={img.id} className="relative group rounded overflow-hidden h-16">
                                                            <img src={img.url} className="w-full h-full object-cover" alt="Gallery" />
                                                            <button type="button" onClick={() => handleGalleryRemove(img.id)} aria-label="Remove uploaded image" className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center shadow">
                                                                <X className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8">
                            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-6">
                                <h2 className="text-lg font-semibold flex items-center gap-2">
                                    Classification
                                </h2>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-sm font-medium text-slate-900">Country</label>
                                        <button type="button" onClick={handleCreateCountry} className="text-xs text-[#0B3D91] hover:text-[#082d6b] font-semibold">+ Add New</button>
                                    </div>
                                    <select required name="country_id" value={formData.country_id} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                        <option value="">Select Country</option>
                                        {countries.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-sm font-medium text-slate-900">Region</label>
                                        <button type="button" onClick={handleCreateRegion} className="text-xs text-[#0B3D91] hover:text-[#082d6b] font-semibold">+ Add New</button>
                                    </div>
                                    <select required name="region_id" value={formData.region_id} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                        <option value="">Select Region</option>
                                        {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-sm font-medium text-slate-900">Category</label>
                                        <button type="button" onClick={handleCreateCategory} className="text-xs text-[#0B3D91] hover:text-[#082d6b] font-semibold">+ Add New</button>
                                    </div>
                                    <select required name="category_id" value={formData.category_id} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                                    </select>
                                </div>
                            </div>

                             <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-6">
                                <h2 className="text-lg font-semibold text-slate-900">Settings</h2>
                                
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-900">Visibility</label>
                                    <select name="visibility" value={formData.visibility} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                        <option value="public">Public</option>
                                        <option value="private">Private (Proposal Only)</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                </div>

                                <label className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                                    <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="w-5 h-5 rounded text-[#F5A623] bg-white border-gray-300 focus:ring-[#F5A623]" />
                                    <span className="ml-3 text-sm font-medium text-[#F5A623]">Featured Package</span>
                                </label>
                                <label className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                                    <input type="checkbox" name="status" checked={formData.status} onChange={handleChange} className="w-5 h-5 rounded text-[#0B3D91] bg-white border-gray-300 focus:ring-[#0B3D91]" />
                                    <span className="ml-3 text-sm font-medium text-[#0B3D91]">Active Status</span>
                                </label>
                            </div>

                            {formData.visibility === "private" && (
                                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-4 animate-in fade-in duration-300">
                                    <h2 className="text-lg font-semibold text-slate-900">Proposal Information</h2>
                                    
                                    {initialData?.tour_proposal?.secure_token && (
                                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs text-slate-800">
                                            <div className="font-semibold text-slate-900">Shareable Proposal URL:</div>
                                            <div className="flex items-center gap-2">
                                                <input 
                                                    readOnly 
                                                    value={`${typeof window !== 'undefined' ? window.location.origin : ''}/proposal/${initialData.tour_proposal.secure_token}`} 
                                                    className="w-full bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900 select-all outline-none"
                                                />
                                                <button 
                                                    type="button" 
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(`${window.location.origin}/proposal/${initialData.tour_proposal.secure_token}`);
                                                        alert("Link copied!");
                                                    }}
                                                    className="px-3 py-1 bg-[#0B3D91] text-white font-semibold rounded hover:bg-[#093275]"
                                                >
                                                    Copy
                                                </button>
                                            </div>
                                            <div className="text-[10px] text-slate-500 mt-1">
                                                This link is private and secure. Share it directly with your client.
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Client Name *</label>
                                        <input required={formData.visibility === "private"} name="customer_name" value={formData.customer_name} onChange={handleChange} placeholder="e.g. John Doe" className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Client Email *</label>
                                        <input required={formData.visibility === "private"} type="email" name="customer_email" value={formData.customer_email} onChange={handleChange} placeholder="e.g. john@example.com" className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Client Phone (Optional)</label>
                                        <input name="customer_phone" value={formData.customer_phone} onChange={handleChange} placeholder="e.g. +974 5555 5555" className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Valid Until (Expiration Date)</label>
                                        <input type="date" name="valid_until" value={formData.valid_until} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Initial Tour Date (Booking Date)</label>
                                        <input type="date" name="booking_date" value={formData.booking_date} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Initial Accommodation Tier</label>
                                        <select name="accommodation_type" value={formData.accommodation_type} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                            <option value="Standard">Standard Luxury</option>
                                            <option value="Premium">Premium Stay (4★ Upgrade)</option>
                                            <option value="Luxury">Exclusive 5★ Palace Upgrade</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Initial Travellers Count</label>
                                        <input type="number" min={1} max={10} name="number_of_travellers" value={formData.number_of_travellers} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Proposal Status</label>
                                        <select name="proposal_status" value={formData.proposal_status} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none">
                                            <option value="draft">Draft</option>
                                            <option value="sent">Sent</option>
                                            <option value="viewed">Viewed</option>
                                            <option value="negotiation">Negotiation</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="booked">Booked</option>
                                            <option value="expired">Expired</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-900">Consultant Notes</label>
                                        <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Custom notes or comments for the client..." rows={3} className="w-full bg-white border border-slate-400 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none text-xs" />
                                    </div>
                                </div>
                            )}

                            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-4">
                                <h2 className="text-lg font-semibold text-slate-900">SEO</h2>
                                <input name="seo_title" placeholder="Meta Title" value={formData.seo_title} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                                <textarea name="seo_description" placeholder="Meta Description" value={formData.seo_description} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none text-sm" />
                                <input name="seo_keywords" placeholder="Keywords (comma separated)" value={formData.seo_keywords} onChange={handleChange} className="w-full bg-white border border-slate-400 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none" />
                            </div>

                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-gray-200">
                        <button disabled={loading} type="submit" className="bg-[#0B3D91] hover:bg-[#093275] disabled:opacity-50 transition-all text-white px-8 py-3 rounded-xl shadow-[0_4px_20px_rgba(11,61,145,0.25)] flex items-center gap-2 font-medium">
                            <Save className="w-5 h-5" />
                            {loading ? "Saving..." : (isEdit ? "Update Package" : "Create Package")}
                        </button>
                    </div>
                </form>
            )}

            {activeTab === "builder" && (
                !isEdit ? (
                    <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center space-y-3">
                        <div className="text-amber-400 text-lg font-semibold">Itinerary Builder Disabled</div>
                        <p className="text-sm text-gray-500 max-w-sm mx-auto">
                            Please save the initial details of this package first. Once the package is created, you can return here to build and manage its itinerary.
                        </p>
                    </div>
                ) : (
                    <ItineraryBuilder packageId={initialData.id} />
                )
            )}

            {activeTab === "preview" && (
                !isEdit ? (
                    <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center space-y-3">
                        <div className="text-amber-400 text-lg font-semibold">Itinerary Preview Disabled</div>
                        <p className="text-sm text-gray-500 max-w-sm mx-auto">
                            Please save the initial details of this package first. Once the package is created, you can view the timeline preview here.
                        </p>
                    </div>
                ) : (
                    <ItineraryTimeline packageId={initialData.id} />
                )
            )}
        </div>
    );
}
