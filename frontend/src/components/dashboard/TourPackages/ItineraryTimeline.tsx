"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import { 
    Calendar, Utensils, Home, ChevronRight, ChevronLeft, MapPin, 
    X, Sparkles, Image as ImageIcon, Check
} from "lucide-react";

interface ItineraryDay {
    id: number;
    tour_package_id: number;
    day_number: number;
    title: string;
    description: string | null;
    meals: string[] | null;
    accommodation: string | null;
    gallery: { id: number; url: string }[];
}

export default function ItineraryTimeline({ packageId }: { packageId: number }) {
    const [days, setDays] = useState<ItineraryDay[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeLightBox, setActiveLightBox] = useState<{ url: string; title: string } | null>(null);

    // Track active photo index per day to build local micro-carousels
    const [carouselIndices, setCarouselIndices] = useState<Record<number, number>>({});

    const fetchItinerary = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<any>(`/admin/tour-packages/${packageId}/itinerary`);
            setDays(res.data || []);
        } catch (error) {
            console.error("Failed to load itinerary preview", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItinerary();
    }, [packageId]);

    const handlePrevPhoto = (dayId: number, maxCount: number) => {
        setCarouselIndices(prev => {
            const current = prev[dayId] || 0;
            const nextIdx = current === 0 ? maxCount - 1 : current - 1;
            return { ...prev, [dayId]: nextIdx };
        });
    };

    const handleNextPhoto = (dayId: number, maxCount: number) => {
        setCarouselIndices(prev => {
            const current = prev[dayId] || 0;
            const nextIdx = current === maxCount - 1 ? 0 : current + 1;
            return { ...prev, [dayId]: nextIdx };
        });
    };

    if (loading) {
        return (
            <div className="p-12 text-center bg-[var(--color-primary-50)]/40 rounded-2xl border border-[var(--color-primary-100)] flex flex-col items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-[var(--color-primary-600)] border-t-transparent animate-spin mb-3"></div>
                <span className="text-sm font-semibold text-[var(--color-primary-700)]">Generating timeline preview...</span>
            </div>
        );
    }

    if (days.length === 0) {
        return (
            <div className="p-16 text-center bg-[var(--color-primary-50)]/40 rounded-2xl border border-dashed border-[var(--color-primary-200)] flex flex-col items-center justify-center gap-3">
                <Calendar className="w-12 h-12 text-[var(--color-primary-400)]" />
                <div className="text-base font-bold text-[var(--color-primary-900)]">No Itinerary Created Yet</div>
                <div className="text-xs text-[var(--color-primary-700)] max-w-sm">Add days in the itinerary builder to see the timeline preview here.</div>
            </div>
        );
    }

    return (
        <div className="relative w-full max-w-4xl mx-auto py-4">
            {/* Header intro */}
            <div className="flex items-center gap-2 mb-10 bg-[var(--color-primary-50)] p-4 rounded-xl border border-[var(--color-primary-100)]">
                <Sparkles className="w-5 h-5 text-[var(--color-accent-600)] shrink-0" />
                <div className="text-xs text-[var(--color-primary-800)] font-medium">Interactive timeline preview — how your customer sees the package.</div>
            </div>

            <div className="absolute left-6 md:left-1/2 top-20 bottom-10 w-0.5 bg-gradient-to-b from-[var(--color-primary-600)] via-[var(--color-accent-500)] to-[var(--color-primary-200)] -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-6 top-20 bottom-10 w-0.5 bg-gradient-to-b from-[var(--color-primary-600)] via-[var(--color-accent-500)] to-[var(--color-primary-200)] md:hidden"></div>

            {/* Timeline Days */}
            <div className="space-y-12">
                {days.map((day, idx) => {
                    const isEven = idx % 2 === 0;
                    const galleryCount = day.gallery?.length || 0;
                    const activePhotoIdx = carouselIndices[day.id] || 0;
                    const activePhoto = galleryCount > 0 ? day.gallery[activePhotoIdx] : null;

                    return (
                        <div 
                            key={day.id}
                            className={`flex flex-col md:flex-row items-stretch gap-6 md:gap-12 relative w-full ${
                                isEven ? "md:flex-row-reverse" : ""
                            }`}
                        >
                            {/* Central timeline marker */}
                            <div className="absolute left-6 md:left-1/2 top-4 w-6 h-6 rounded-full bg-white border-2 border-[var(--color-accent-500)] flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_12px_rgba(245,166,35,0.35)]">
                                <span className="text-[9px] font-bold text-[var(--color-primary-800)]">{day.day_number}</span>
                            </div>

                            {/* Left/Right content container (aligned based on even/odd indexes) */}
                            <div className="w-full md:w-[calc(50%-1.5rem)] ml-12 md:ml-0">
                                <div className="bg-white p-6 rounded-2xl border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] transition-all duration-300 shadow-sm space-y-4 group">
                                    <div className="flex flex-col gap-1">
                                        <div className="text-[10px] text-[var(--color-accent-700)] font-bold uppercase tracking-widest flex items-center gap-1.5">
                                            <span>•</span> Day {day.day_number} Plan
                                        </div>
                                        <h4 className="text-lg font-bold text-[var(--color-primary-900)] group-hover:text-[var(--color-primary-700)] transition-colors">
                                            {day.title}
                                        </h4>
                                    </div>
                                    {day.description ? (
                                        <p className="text-xs text-[var(--color-primary-800)] leading-relaxed font-medium">
                                            {day.description}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-[var(--color-primary-600)] italic">
                                            No detailed description provided for this day.
                                        </p>
                                    )}

                                    {/* Details Grid (Meals & Accommodation) */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-gray-200/40">
                                        {/* Accommodation */}
                                        <div className="flex items-center gap-2 text-xs">
                                            <div className="w-7 h-7 rounded-lg bg-gray-50/60 border border-gray-200 flex items-center justify-center shrink-0">
                                                <Home className="w-3.5 h-3.5 text-gray-500" />
                                            </div>
                                            <div className="overflow-hidden">
                                                <div className="text-[9px] uppercase tracking-wider text-gray-500 font-medium">Accommodation</div>
                                                <div className="text-gray-700 font-semibold truncate text-[11px]">
                                                    {day.accommodation || "Not Scheduled"}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Meals */}
                                        <div className="flex items-center gap-2 text-xs">
                                            <div className="w-7 h-7 rounded-lg bg-gray-50/60 border border-gray-200 flex items-center justify-center shrink-0">
                                                <Utensils className="w-3.5 h-3.5 text-gray-500" />
                                            </div>
                                            <div className="overflow-hidden">
                                                <div className="text-[9px] uppercase tracking-wider text-gray-500 font-medium">Meals Provided</div>
                                                <div className="text-gray-700 font-semibold truncate text-[11px]">
                                                    {day.meals && day.meals.length > 0 
                                                        ? day.meals.join(", ") 
                                                        : "Not Included"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Day-specific Gallery Mini-Carousel */}
                                    {galleryCount > 0 && activePhoto && (
                                        <div className="relative rounded-xl overflow-hidden mt-4 group/carousel h-44 border border-gray-200 bg-gray-50/50 shadow-inner">
                                            <img 
                                                src={activePhoto.url} 
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                                                alt={`Day ${day.day_number} activity`}
                                                onClick={() => setActiveLightBox({ url: activePhoto.url, title: day.title })}
                                            />
                                            
                                            {/* Photo counter overlay */}
                                            <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-bold text-gray-700 tracking-wider">
                                                {activePhotoIdx + 1} / {galleryCount}
                                            </div>

                                            {/* Carousel controls */}
                                            {galleryCount > 1 && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => handlePrevPhoto(day.id, galleryCount)}
                                                        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 hover:bg-black/85 text-gray-900 flex items-center justify-center transition-all opacity-0 group-hover/carousel:opacity-100"
                                                    >
                                                        <ChevronLeft className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleNextPhoto(day.id, galleryCount)}
                                                        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 hover:bg-black/85 text-gray-900 flex items-center justify-center transition-all opacity-0 group-hover/carousel:opacity-100"
                                                    >
                                                        <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}

                                            {/* Expand action hint */}
                                            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] text-gray-700 font-bold tracking-wide opacity-0 group-hover/carousel:opacity-100 transition-opacity flex items-center gap-1">
                                                <ImageIcon className="w-3 h-3 text-teal-400" /> Click to Expand
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Spacing placeholder for desktop layout balancing */}
                            <div className="hidden md:block w-[calc(50%-1.5rem)]"></div>
                        </div>
                    );
                })}
            </div>

            {/* Lightbox Popups */}
            {activeLightBox && (
                <div 
                    onClick={() => setActiveLightBox(null)}
                    className="fixed inset-0 bg-black/95 z-[9999] flex flex-col items-center justify-center p-6 animate-fadeIn"
                >
                    <button 
                        onClick={() => setActiveLightBox(null)}
                        className="absolute top-6 right-6 text-gray-500 hover:text-gray-900 p-2 rounded-full bg-gray-50 border border-neutral-800"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    
                    <div 
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl relative"
                    >
                        <img 
                            src={activeLightBox.url} 
                            className="max-w-full max-h-[75vh] object-contain mx-auto" 
                            alt="Expanded View" 
                        />
                        <div className="bg-gray-50/90 p-4 border-t border-neutral-800 text-center">
                            <span className="text-sm font-semibold text-gray-800">{activeLightBox.title}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
