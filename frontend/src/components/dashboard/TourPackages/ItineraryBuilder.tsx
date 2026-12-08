"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import { 
    Plus, Trash2, ArrowUp, ArrowDown, Save, Image as ImageIcon, 
    X, Utensils, Home, Calendar, ChevronDown, ChevronUp, CheckCircle, AlertCircle
} from "lucide-react";

const itineraryLabel = "block text-xs font-bold uppercase tracking-wider text-[var(--color-primary-800)] mb-1.5";
const itineraryInput = "w-full rounded-xl border border-[var(--color-gray-300)] px-4 py-2.5 text-sm text-[var(--color-primary-900)] bg-white focus:border-[var(--color-primary-600)] focus:ring-2 focus:ring-[var(--color-primary-600)]/10 outline-none transition";

interface ItineraryDay {
    id: number;
    tour_package_id: number;
    day_number: number;
    title: string;
    time?: string | null;
    description: string | null;
    location?: string | null;
    meals: string[] | null;
    accommodation: string | null;
    notes?: string | null;
    gallery: { id: number; url: string }[];
}

export default function ItineraryBuilder({ packageId, durationType }: { packageId: number; durationType?: string }) {
    const [days, setDays] = useState<ItineraryDay[]>([]);
    const [loading, setLoading] = useState(true);
    const [savingDayId, setSavingDayId] = useState<number | null>(null);
    const [expandedDayId, setExpandedDayId] = useState<number | null>(null);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    // Track local form state for expanded day to edit
    const [editForm, setEditForm] = useState<{
        title: string;
        time: string;
        description: string;
        location: string;
        accommodation: string;
        notes: string;
        meals: { breakfast: boolean; lunch: boolean; dinner: boolean };
        galleryFiles: File[];
    }>({
        title: "",
        time: "",
        description: "",
        location: "",
        accommodation: "",
        notes: "",
        meals: { breakfast: false, lunch: false, dinner: false },
        galleryFiles: [],
    });

    const fetchItinerary = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<any>(`/admin/tour-packages/${packageId}/itinerary`);
            const fetchedDays = res.data || [];
            setDays(fetchedDays);
            if (fetchedDays.length > 0 && expandedDayId === null) {
                // Expand first day by default
                handleExpand(fetchedDays[0]);
            }
        } catch (error) {
            console.error("Failed to load itinerary", error);
            showFeedback("error", "Failed to load itinerary days");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItinerary();
    }, [packageId]);

    const showFeedback = (type: "success" | "error", text: string) => {
        setMessage({ type, text });
        setTimeout(() => setMessage(null), 4000);
    };

    const handleExpand = (day: ItineraryDay) => {
        setExpandedDayId(day.id);
        const mealsList = day.meals || [];
        setEditForm({
            title: day.title || "",
            time: day.time || "",
            description: day.description || "",
            location: day.location || "",
            accommodation: day.accommodation || "",
            notes: day.notes || "",
            meals: {
                breakfast: mealsList.includes("Breakfast"),
                lunch: mealsList.includes("Lunch"),
                dinner: mealsList.includes("Dinner"),
            },
            galleryFiles: [],
        });
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    const handleMealCheckbox = (meal: "breakfast" | "lunch" | "dinner") => {
        setEditForm(prev => ({
            ...prev,
            meals: { ...prev.meals, [meal]: !prev.meals[meal] }
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setEditForm(prev => ({
                ...prev,
                galleryFiles: [...prev.galleryFiles, ...Array.from(e.target.files || [])]
            }));
        }
    };

    const removeNewFile = (index: number) => {
        setEditForm(prev => ({
            ...prev,
            galleryFiles: prev.galleryFiles.filter((_, idx) => idx !== index)
        }));
    };

    const handleAddDay = async () => {
        try {
            setLoading(true);
            const nextDayNumber = days.length + 1;
            const newDayData = {
                tour_package_id: packageId,
                day_number: nextDayNumber,
                title: `Day ${nextDayNumber}: New Itinerary Day`,
                description: "",
                meals: ["Breakfast"],
                accommodation: "",
            };

            const res = await apiFetch<any>(`/admin/tour-packages/${packageId}/itinerary`, {
                method: "POST",
                body: JSON.stringify(newDayData)
            });

            if (res.success) {
                showFeedback("success", `Day ${nextDayNumber} added successfully`);
                const addedDay = res.data;
                await fetchItinerary();
                handleExpand(addedDay);
            }
        } catch (error) {
            console.error(error);
            showFeedback("error", "Failed to add itinerary day");
            setLoading(false);
        }
    };

    const handleDeleteDay = async (dayId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm("Are you sure you want to delete this day?")) return;
        try {
            setLoading(true);
            await apiFetch(`/admin/tour-packages/${packageId}/itinerary/${dayId}`, {
                method: "DELETE"
            });
            showFeedback("success", "Day deleted successfully");
            
            // Clean active expand state if deleted
            if (expandedDayId === dayId) {
                setExpandedDayId(null);
            }
            
            // Auto re-sequence the remaining days in DB
            const remainingDays = days.filter(d => d.id !== dayId);
            if (remainingDays.length > 0) {
                const orderedIds = remainingDays.map(d => d.id);
                await apiFetch(`/admin/tour-packages/${packageId}/itinerary/reorder`, {
                    method: "POST",
                    body: JSON.stringify({ ordered_ids: orderedIds })
                });
            }

            await fetchItinerary();
        } catch (error) {
            console.error(error);
            showFeedback("error", "Failed to delete itinerary day");
            setLoading(false);
        }
    };

    const handleSaveDay = async (dayId: number) => {
        setSavingDayId(dayId);
        try {
            const selectedMeals: string[] = [];
            if (editForm.meals.breakfast) selectedMeals.push("Breakfast");
            if (editForm.meals.lunch) selectedMeals.push("Lunch");
            if (editForm.meals.dinner) selectedMeals.push("Dinner");

            const data = new FormData();
            data.append("tour_package_id", packageId.toString());
            const activeDay = days.find(d => d.id === dayId);
            data.append("day_number", (activeDay?.day_number || 1).toString());
            data.append("title", editForm.title);
            data.append("time", editForm.time);
            data.append("description", editForm.description);
            data.append("location", editForm.location);
            data.append("accommodation", editForm.accommodation);
            data.append("notes", editForm.notes);
            
            selectedMeals.forEach((meal, idx) => {
                data.append(`meals[${idx}]`, meal);
            });

            editForm.galleryFiles.forEach((file, idx) => {
                data.append(`gallery[${idx}]`, file);
            });

            // Laravel PUT support for multipart/form-data requires POST + _method=PUT
            data.append("_method", "PUT");

            const res = await apiFetch<any>(`/admin/tour-packages/${packageId}/itinerary/${dayId}`, {
                method: "POST",
                body: data
            });

            if (res.success) {
                showFeedback("success", "Day saved successfully");
                await fetchItinerary();
            }
        } catch (error) {
            console.error(error);
            showFeedback("error", "Failed to save itinerary details");
        } finally {
            setSavingDayId(null);
        }
    };

    const handleRemoveExistingImage = async (dayId: number, mediaId: number) => {
        if (!confirm("Are you sure you want to remove this image?")) return;
        try {
            await apiFetch(`/admin/tour-packages/${packageId}/itinerary/${dayId}/gallery/${mediaId}`, {
                method: "DELETE"
            });
            showFeedback("success", "Gallery image removed");
            // Local state update to avoid complete list refetch
            setDays(prev => prev.map(d => {
                if (d.id === dayId) {
                    return { ...d, gallery: d.gallery.filter(g => g.id !== mediaId) };
                }
                return d;
            }));
        } catch (error) {
            console.error(error);
            showFeedback("error", "Failed to remove gallery image");
        }
    };

    const handleReorder = async (currentIndex: number, direction: "up" | "down") => {
        const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
        if (targetIndex < 0 || targetIndex >= days.length) return;

        const reorderedDays = [...days];
        const temp = reorderedDays[currentIndex];
        reorderedDays[currentIndex] = reorderedDays[targetIndex];
        reorderedDays[targetIndex] = temp;

        setDays(reorderedDays);
        setLoading(true);

        try {
            const orderedIds = reorderedDays.map(d => d.id);
            await apiFetch(`/admin/tour-packages/${packageId}/itinerary/reorder`, {
                method: "POST",
                body: JSON.stringify({ ordered_ids: orderedIds })
            });
            showFeedback("success", "Itinerary reordered successfully");
            await fetchItinerary();
        } catch (error) {
            console.error(error);
            showFeedback("error", "Failed to reorder itinerary days");
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Notifications */}
            {message && (
                <div className={`p-4 rounded-xl flex items-center gap-3 border transition-all ${
                    message.type === "success"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-rose-50 text-rose-800 border-rose-200"
                }`}>
                    {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    <span className="text-sm font-medium">{message.text}</span>
                </div>
            )}

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-bold text-[var(--color-primary-900)]">Package Itinerary</h3>
                    <p className="text-xs text-[var(--color-primary-700)]">Add, edit, reorder or delete days of this tour itinerary.</p>
                </div>
                <button type="button" onClick={handleAddDay} disabled={loading} className="admin-btn-primary disabled:opacity-50">
                    <Plus className="w-4 h-4" /> Add Itinerary Day
                </button>
            </div>

            {loading && days.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-[var(--color-gray-200)]">
                    <div className="w-8 h-8 rounded-full border-2 border-[var(--color-primary-600)] border-t-transparent animate-spin mx-auto mb-3"></div>
                    <span className="text-sm font-medium text-[var(--color-primary-700)]">Loading itinerary...</span>
                </div>
            ) : days.length === 0 ? (
                <div className="p-16 text-center bg-[var(--color-primary-50)]/40 rounded-2xl border border-dashed border-[var(--color-primary-200)] flex flex-col items-center justify-center gap-3">
                    <Calendar className="w-12 h-12 text-[var(--color-primary-400)]" />
                    <div className="text-base font-bold text-[var(--color-primary-900)]">No Itinerary Days Defined</div>
                    <div className="text-xs text-[var(--color-primary-700)] max-w-sm">Click &ldquo;Add Itinerary Day&rdquo; above to start building the itinerary.</div>
                </div>
            ) : (
                <div className="space-y-4">
                    {days.map((day, idx) => {
                        const isExpanded = expandedDayId === day.id;
                        return (
                            <div 
                                key={day.id} 
                                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                                    isExpanded 
                                        ? "border-[var(--color-primary-400)] shadow-md" 
                                        : "border-[var(--color-gray-200)] hover:border-[var(--color-primary-300)]"
                                }`}
                            >
                                {/* Accordion Header */}
                                <div 
                                    onClick={() => isExpanded ? setExpandedDayId(null) : handleExpand(day)}
                                    className={`p-4 flex items-center justify-between cursor-pointer select-none transition-colors ${
                                        isExpanded ? "bg-[var(--color-primary-50)]/40" : "hover:bg-slate-50/50"
                                    }`}
                                >
                                    <div className="flex items-center gap-4 min-w-0 flex-1">
                                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-all ${
                                            isExpanded 
                                                ? "bg-[var(--color-primary-600)] text-white shadow-sm" 
                                                : "bg-[var(--color-primary-50)] text-[var(--color-primary-700)]"
                                        }`}>
                                            {day.day_number}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="font-bold text-sm text-[var(--color-primary-900)] truncate">
                                                {day.title || `Day ${day.day_number}: Untitled Day`}
                                            </div>
                                            <div className="text-[11px] text-[var(--color-primary-600)] font-medium truncate flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                                                {day.time && <span className="flex items-center gap-1 shrink-0">🕒 {day.time}</span>}
                                                {day.location && <span className="flex items-center gap-1 shrink-0">📍 {day.location}</span>}
                                                {durationType !== "hours" && day.accommodation && <span className="flex items-center gap-1 shrink-0">🏢 {day.accommodation}</span>}
                                                {day.meals && day.meals.length > 0 && (
                                                    <span className="flex items-center gap-1 shrink-0">🍴 {day.meals.join(", ")}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0 ml-4">
                                        {/* Move Up/Down Controls */}
                                        <div className="flex items-center gap-1 border-r border-[var(--color-gray-200)] pr-2 mr-2">
                                            <button 
                                                type="button" 
                                                disabled={idx === 0 || loading}
                                                onClick={(e) => { e.stopPropagation(); handleReorder(idx, "up"); }}
                                                title="Move Day Up"
                                                className="p-1.5 hover:bg-[var(--color-primary-100)] rounded-lg text-[var(--color-primary-600)] disabled:opacity-30 transition"
                                            >
                                                <ArrowUp className="w-4 h-4" />
                                            </button>
                                            <button 
                                                type="button" 
                                                disabled={idx === days.length - 1 || loading}
                                                onClick={(e) => { e.stopPropagation(); handleReorder(idx, "down"); }}
                                                title="Move Day Down"
                                                className="p-1.5 hover:bg-[var(--color-primary-100)] rounded-lg text-[var(--color-primary-600)] disabled:opacity-30 transition"
                                            >
                                                <ArrowDown className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Delete Day Control */}
                                        <button 
                                            type="button" 
                                            disabled={loading}
                                            onClick={(e) => handleDeleteDay(day.id, e)}
                                            title="Delete Day"
                                            className="p-1.5 hover:bg-rose-50 rounded-lg text-[var(--color-primary-500)] hover:text-rose-600 transition mr-2"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>

                                        {/* Chevron Expand Indicator */}
                                        <div className={`p-1 text-[var(--color-primary-600)] transition-transform duration-200 ${
                                            isExpanded ? "rotate-180" : ""
                                        }`}>
                                            <ChevronDown className="w-4.5 h-4.5" />
                                        </div>
                                    </div>
                                </div>

                                {/* Accordion Body Form */}
                                {isExpanded && (
                                    <div className="p-6 border-t border-[var(--color-gray-100)] bg-white space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {/* Day Title */}
                                            <div className="md:col-span-2 space-y-1.5">
                                                <label className={itineraryLabel}>Day Title</label>
                                                <input required name="title" value={editForm.title} onChange={handleFormChange} className={itineraryInput} />
                                            </div>

                                            {/* Time & Location */}
                                            <div className="space-y-1.5">
                                                <label className={itineraryLabel}>Time / Schedule</label>
                                                <input name="time" placeholder="e.g. 09:00 AM or Morning" value={editForm.time} onChange={handleFormChange} className={itineraryInput} />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className={itineraryLabel}>Location</label>
                                                <input name="location" placeholder="e.g. Souq Waqif, Doha" value={editForm.location} onChange={handleFormChange} className={itineraryInput} />
                                            </div>

                                            {/* Description */}
                                            <div className="md:col-span-2 space-y-1.5">
                                                <label className={itineraryLabel}>Day Description & Activities</label>
                                                <textarea name="description" rows={5} value={editForm.description} onChange={handleFormChange} className={`${itineraryInput} resize-y`} />
                                            </div>

                                            {/* Accommodation */}
                                            {durationType !== "hours" && (
                                                <div className="space-y-1.5">
                                                    <label className={`${itineraryLabel} flex items-center gap-1.5`}>
                                                        <Home className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Accommodation
                                                    </label>
                                                    <input name="accommodation" placeholder="e.g. Mondrian Doha or Luxury Villa" value={editForm.accommodation} onChange={handleFormChange} className={itineraryInput} />
                                                </div>
                                            )}

                                            {/* Provided Meals */}
                                            <div className="space-y-1.5">
                                                <label className={`${itineraryLabel} flex items-center gap-1.5`}>
                                                    <Utensils className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Provided Meals
                                                </label>
                                                <div className="flex gap-4 p-2.5 bg-[var(--color-primary-50)]/50 rounded-xl border border-[var(--color-primary-100)] h-[44px] items-center">
                                                    {(["breakfast", "lunch", "dinner"] as const).map(meal => (
                                                        <label key={meal} className="flex items-center text-xs text-[var(--color-primary-800)] cursor-pointer capitalize font-semibold select-none">
                                                            <input 
                                                                type="checkbox" 
                                                                checked={editForm.meals[meal]}
                                                                onChange={() => handleMealCheckbox(meal)}
                                                                className="w-4 h-4 rounded accent-[var(--color-primary-600)] mr-2" 
                                                            />
                                                            {meal}
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Notes */}
                                            <div className="md:col-span-2 space-y-1.5">
                                                <label className={itineraryLabel}>Special Notes for this day</label>
                                                <textarea name="notes" rows={2} value={editForm.notes} onChange={handleFormChange} className={`${itineraryInput} resize-y`} />
                                            </div>

                                            {/* Day Gallery */}
                                            <div className="md:col-span-2 space-y-3 border-t border-[var(--color-gray-100)] pt-5">
                                                <label className={`${itineraryLabel} flex items-center gap-1.5`}>
                                                    <ImageIcon className="w-3.5 h-3.5 text-[var(--color-primary-600)]" /> Day Gallery Images
                                                </label>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {/* Upload Area */}
                                                    <div className="border-2 border-dashed border-[var(--color-primary-200)] rounded-xl p-4 flex flex-col items-center justify-center bg-[var(--color-primary-50)]/30 hover:bg-[var(--color-primary-50)]/60 hover:border-[var(--color-primary-400)] transition cursor-pointer relative h-28">
                                                        <ImageIcon className="w-7 h-7 text-[var(--color-primary-500)] mb-1" />
                                                        <span className="text-xs font-bold text-[var(--color-primary-800)]">Drop images or click to upload</span>
                                                        <span className="text-[10px] text-[var(--color-primary-600)] mt-0.5">JPEG, PNG up to 2MB</span>
                                                        <input type="file" multiple accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                                                    </div>

                                                    {/* Existing Images */}
                                                    <div className="space-y-2">
                                                        <div className="text-[10px] uppercase font-bold text-[var(--color-primary-800)] tracking-wider">Active Day Images</div>
                                                        {day.gallery.length === 0 ? (
                                                            <div className="text-xs text-[var(--color-primary-600)] italic p-4 bg-[var(--color-primary-50)]/30 rounded-xl border border-[var(--color-primary-100)] text-center">
                                                                No photos added to this day yet.
                                                            </div>
                                                        ) : (
                                                            <div className="grid grid-cols-4 gap-2 p-2 bg-[var(--color-primary-50)]/30 rounded-xl border border-[var(--color-primary-100)] max-h-24 overflow-y-auto">
                                                                {day.gallery.map(img => (
                                                                    <div key={img.id} className="relative group rounded-lg overflow-hidden h-14 border border-[var(--color-primary-200)] shadow-sm">
                                                                        <img src={img.url} className="w-full h-full object-cover" alt="" />
                                                                        <button 
                                                                            type="button" 
                                                                            onClick={() => handleRemoveExistingImage(day.id, img.id)}
                                                                            className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                                                        >
                                                                            <X className="w-4 h-4 text-white" />
                                                                        </button>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Selected Files to Upload */}
                                                {editForm.galleryFiles.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 p-2 bg-[var(--color-primary-50)] border border-[var(--color-primary-100)] rounded-xl">
                                                        {editForm.galleryFiles.map((file, idx) => (
                                                            <div key={idx} className="bg-white border border-[var(--color-gray-200)] rounded-lg px-3 py-1 text-xs text-[var(--color-primary-800)] flex items-center gap-1.5 shadow-sm">
                                                                <span className="truncate max-w-[150px] font-semibold">{file.name}</span>
                                                                <button type="button" onClick={() => removeNewFile(idx)} className="text-[var(--color-primary-500)] hover:text-rose-600 transition">
                                                                    <X className="w-3.5 h-3.5" />
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Bottom Action Row */}
                                        <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-gray-100)]">
                                            <button 
                                                type="button" 
                                                onClick={() => setExpandedDayId(null)}
                                                className="px-4 py-2 border border-[var(--color-primary-200)] rounded-xl text-xs font-bold text-[var(--color-primary-800)] hover:bg-slate-50 transition"
                                            >
                                                Collapse Day
                                            </button>
                                            <button 
                                                type="button" 
                                                disabled={savingDayId !== null}
                                                onClick={() => handleSaveDay(day.id)}
                                                className="admin-btn-primary text-xs disabled:opacity-50 flex items-center gap-1.5"
                                            >
                                                <Save className="w-3.5 h-3.5" />
                                                {savingDayId === day.id ? "Saving..." : "Save Day Details"}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
