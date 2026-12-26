"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { 
    Calendar, 
    Clock, 
    DollarSign, 
    Mail, 
    Phone, 
    User, 
    Check, 
    X, 
    Shield, 
    FileText, 
    Compass, 
    MapPin, 
    ArrowRight, 
    Download,
    MessageSquare,
    AlertCircle,
    Star,
    Award,
    ChevronRight,
    HelpCircle,
    Info,
    Send,
    Briefcase,
    CalendarCheck,
    CheckCircle2,
    GitBranch,
    Hotel
} from "lucide-react";
import Link from "next/link";

export default function ProposalDetailPage() {
    const params = useParams();
    const router = useRouter();
    const token = params.token as string;

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [proposal, setProposal] = useState<any>(null);
    const [activeDay, setActiveDay] = useState<number>(1);

    // Modal Control for Requesting Changes
    const [changesModalOpen, setChangesModalOpen] = useState(false);
    const [changeNotes, setChangeNotes] = useState("");
    const [submittingChanges, setSubmittingChanges] = useState(false);

    // Approval Modal Control
    const [approvalModalOpen, setApprovalModalOpen] = useState(false);
    const [submittingApproval, setSubmittingApproval] = useState(false);

    const fetchProposal = async () => {
        try {
            const res = await apiFetch<any>(`/proposals/${token}`);
            if (res.data) {
                setProposal(res.data);
            } else {
                setError("Proposal not found");
            }
        } catch (err: any) {
            setError(err.message || "Failed to retrieve proposal. Please check the link or contact your consultant.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchProposal();
        }
    }, [token]);

    const handleTrackDownload = async () => {
        try {
            await apiFetch(`/proposals/${token}/track`, {
                method: "POST",
                body: JSON.stringify({ event_type: "pdf_download" }),
                headers: { "Content-Type": "application/json" }
            });
            window.print();
        } catch (e) {
            console.error("Failed to track pdf download", e);
            window.print();
        }
    };

    const handleBookNow = async () => {
        try {
            await apiFetch(`/proposals/${token}/track`, {
                method: "POST",
                body: JSON.stringify({ event_type: "booking_started" }),
                headers: { "Content-Type": "application/json" }
            });
        } catch (e) {
            console.error("Failed to track booking start", e);
        }
        
        const dateParam = proposal.booking_date ? `&date=${proposal.booking_date.substring(0, 10)}` : '';
        const accParam = proposal.accommodation_type ? `&accommodation=${proposal.accommodation_type}` : '';
        const travellersParam = proposal.number_of_travellers ? `&travellers=${proposal.number_of_travellers}` : '';
        
        router.push(`/packages/${proposal.tour_package.slug}/book?proposal=${token}${dateParam}${accParam}${travellersParam}`);
    };

    const handleApproveProposal = async () => {
        setSubmittingApproval(true);
        try {
            const res = await apiFetch<any>(`/proposals/${token}/approve`, {
                method: "POST"
            });
            if (res.data) {
                setProposal((prev: any) => ({ ...prev, status: "approved" }));
                setApprovalModalOpen(false);
                alert("Thank you! You have approved this travel plan. Our travel consultant will reach out to you shortly to finalize details.");
            }
        } catch (err) {
            console.error(err);
            alert("Failed to approve the proposal. Please try again or contact us.");
        } finally {
            setSubmittingApproval(false);
        }
    };

    const handleSubmitChangeRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!changeNotes.trim()) return;
        setSubmittingChanges(true);
        try {
            const res = await apiFetch<any>(`/proposals/${token}/request-changes`, {
                method: "POST",
                body: JSON.stringify({ notes: changeNotes })
            });
            if (res.data) {
                setProposal((prev: any) => ({ ...prev, status: "revision_requested" }));
                setChangesModalOpen(false);
                setChangeNotes("");
                alert("Your revision request has been sent! Your travel specialist is already working on generating a new version of this plan.");
            }
        } catch (err) {
            console.error(err);
            alert("Failed to submit request. Please try again.");
        } finally {
            setSubmittingChanges(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0B3D91] flex flex-col items-center justify-center text-white font-sans">
                <div className="w-12 h-12 border-4 border-[#F5A623] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-200 font-bold animate-pulse text-sm tracking-wide">PREPARING YOUR TAILORED TRAVEL WORKSPACE...</p>
            </div>
        );
    }

    if (error || !proposal) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 text-center font-sans">
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 max-w-md w-full shadow-2xl space-y-6">
                    <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto">
                        <AlertCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-xl font-bold text-white">Proposal Unavailable</h1>
                        <p className="text-sm text-slate-400">
                            {error || "This proposal has been replaced by a newer version, or the link is invalid."}
                        </p>
                    </div>
                    <div className="pt-4 border-t border-slate-800">
                        <a 
                            href="mailto:info@nexus-doha.com"
                            className="w-full inline-flex items-center justify-center gap-2 bg-[#0B3D91] hover:bg-[#093275] text-white py-3 rounded-xl font-medium transition"
                        >
                            <Mail className="w-4 h-4" /> Contact Consultant
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    const pkg = proposal.tour_package;
    const isExpired = proposal.status === "expired";
    const basePrice = proposal.budget || parseFloat(pkg.price) || 0;
    const travellersCount = proposal.number_of_travellers || 1;
    const accommodationTier = proposal.accommodation_type || "Standard";
    const totalPrice = basePrice; // Proposal value serves as total price

    return (
        <div className="min-h-screen bg-[#FAF8F5] text-slate-800 font-sans antialiased print:bg-white print:text-black">
            
            {/* Indexing Protection */}
            <meta name="robots" content="noindex, nofollow" />

            {/* Proposal Cover Header */}
            <header
                style={{ background: 'linear-gradient(155deg, #061A3A 0%, #082d6b 60%, #0B3D91 100%)' }}
                className="text-white relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 px-6 print:py-8 border-b-4 border-b-[#F5A623]"
            >
                <div className="max-w-6xl mx-auto relative z-10 space-y-6">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                        <div className="space-y-2.5 max-w-2xl">
                            <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold bg-[#F5A623] text-[#061A3A] tracking-wider uppercase">
                                Private Digital Travel Plan
                            </span>
                            <h1
                                style={{ color: '#ffffff', fontFamily: 'var(--font-display)' }}
                                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight"
                            >
                                {pkg.name || 'Your Private Doha Itinerary'}
                            </h1>
                            <p className="text-base sm:text-lg text-white/85 font-medium">
                                Prepared for <span className="text-[#F5A623] font-bold">{proposal.customer_name}</span> &bull; Reference #{proposal.id}
                            </p>
                        </div>
                        <div className="bg-[#061A3A]/75 border border-white/20 px-6 py-4 rounded-2xl flex flex-col items-start md:items-end self-start shrink-0">
                            <span className="text-[10px] text-white/75 uppercase font-bold tracking-wider">Total Value</span>
                            <span className="text-3xl font-extrabold text-[#F5A623]">QAR {totalPrice.toLocaleString()}</span>
                            <span className="text-xs text-white/75">{travellersCount} guest(s) &bull; {accommodationTier} Class</span>
                        </div>
                    </div>

                    {/* Quick Specs strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/15">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-[#F5A623]/15 text-[#F5A623] rounded-xl"><Clock size={16} /></div>
                            <div>
                                <div className="text-[10px] text-white/65 uppercase font-bold">Duration</div>
                                <div className="text-sm font-bold text-white">{pkg.duration} {pkg.duration_type || 'Days'}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-white/10 text-[#F5A623] rounded-xl"><Calendar size={16} /></div>
                            <div>
                                <div className="text-[10px] text-white/65 uppercase font-bold">Planned Travel Date</div>
                                <div className="text-sm font-bold text-white">
                                    {proposal.booking_date ? new Date(proposal.booking_date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' }) : "Flexible"}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-white/10 text-[#F5A623] rounded-xl"><Compass size={16} /></div>
                            <div>
                                <div className="text-[10px] text-white/65 uppercase font-bold">Destination</div>
                                <div className="text-sm font-bold text-white truncate max-w-[140px]">{proposal.destination || pkg.country?.name || "Doha, Qatar"}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-emerald-500/15 text-emerald-400 rounded-xl"><Shield size={16} /></div>
                            <div>
                                <div className="text-[10px] text-white/65 uppercase font-bold">Proposal Status</div>
                                <div className="text-sm font-bold uppercase text-emerald-400">{proposal.status.replace("_", " ")}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Version History Banner Timeline if multiple versions exist */}
            {proposal.revision_history && proposal.revision_history.length > 1 && (
                <div className="bg-slate-100 border-b border-slate-200 py-3.5 px-6 print:hidden">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2 text-slate-600 font-semibold">
                            <GitBranch size={14} className="text-[#F5A623]" /> Version History Timeline:
                        </div>
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                            {proposal.revision_history.map((rev: any) => (
                                <div 
                                    key={rev.id} 
                                    className={`flex items-center ${rev.id === proposal.id ? 'font-bold' : ''}`}
                                >
                                    {rev.id === proposal.id ? (
                                        <span className="px-3 py-1 bg-[#0B3D91] text-white border border-[#0B3D91] rounded-lg shadow-sm">
                                            Version {rev.version} (Active)
                                        </span>
                                    ) : (
                                        <span className="px-3 py-1 bg-white border border-slate-250 text-slate-500 rounded-lg opacity-70">
                                            Version {rev.version}
                                        </span>
                                    )}
                                    {rev.version < proposal.revision_history.length && (
                                        <ChevronRight size={12} className="mx-1 text-slate-400" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Expired Proposal Banner */}
            {isExpired && (
                <div className="bg-amber-50 border-b border-amber-200 py-4 px-6 text-center text-amber-900 print:hidden flex items-center justify-center gap-2 text-sm font-bold">
                    <AlertCircle size={16} className="text-[#F5A623]" /> This proposal expired on {proposal.valid_until ? new Date(proposal.valid_until).toLocaleDateString() : 'its expiration date'}. Please contact your travel advisor.
                </div>
            )}

            {/* Main Content Layout */}
            <main className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    
                    {/* Left & Center: Proposal details & Itinerary (2/3 Width) */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* Welcome Letter Block */}
                        <div className="bg-white border border-[#E5E0D8] rounded-2xl p-7 sm:p-8 shadow-xs relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0B3D91]"></div>
                            <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-2xl font-bold text-[#061A3A] flex items-center gap-2.5 mb-3">
                                <Compass className="w-5 h-5 text-[#0B3D91]" /> Trip Notes &amp; Concept
                            </h2>
                            <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line pl-3 border-l-2 border-[#E5E0D8]">
                                {proposal.notes || "Here is your custom Doha itinerary, planned around your travel dates, group size, and preferred pace with private transfers included."}
                            </p>
                        </div>

                        {/* Destination overview */}
                        <div className="bg-white border border-[#E5E0D8] rounded-2xl p-7 sm:p-8 shadow-xs space-y-4">
                            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-xl font-bold text-[#061A3A] pb-3 border-b border-[#E5E0D8] flex items-center gap-2">
                                <MapPin size={18} className="text-[#F5A623]" /> Journey Overview
                            </h3>
                            <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                                {pkg.overview || "Your private Qatar itinerary covers Doha's key cultural districts, guided desert drives, and comfortable transfers coordinated by our local team."}
                            </p>
                        </div>

                        {/* Interactive Vertical Timeline */}
                        {pkg.itinerary_days && pkg.itinerary_days.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.01)] space-y-6">
                                <h3 className="text-lg font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                                    <Clock size={16} className="text-[#0B3D91]" /> Detailed Day-by-Day Experience
                                </h3>

                                <div className="flow-root pt-4">
                                    <ul className="-mb-8">
                                        {pkg.itinerary_days.map((day: any, idx: number) => (
                                            <li key={day.id}>
                                                <div className="relative pb-8">
                                                    {idx !== pkg.itinerary_days.length - 1 && (
                                                        <span className="absolute top-8 left-5 -ml-px h-full w-0.5 bg-[#0B3D91]/15" aria-hidden="true" />
                                                    )}
                                                    <div className="relative flex items-start gap-4">
                                                        {/* Day Circle Badge */}
                                                        <div>
                                                            <span className="h-10 w-10 rounded-full flex items-center justify-center bg-[#0B3D91] text-white font-extrabold text-xs ring-8 ring-slate-50 shrink-0">
                                                                D{day.day_number}
                                                            </span>
                                                        </div>
                                                        
                                                        {/* Day Content Card */}
                                                        <div className="flex-1 min-w-0 bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-3">
                                                            <div className="flex justify-between items-start gap-4">
                                                                <h4 className="text-base font-extrabold text-slate-900">{day.title}</h4>
                                                            </div>
                                                            <p className="text-slate-600 text-xs leading-relaxed">
                                                                {day.description}
                                                            </p>
                                                            
                                                            {/* Day Specs: Meals & Stays (Styled container grid) */}
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-200/60 text-[11px] text-slate-600">
                                                                <div className="space-y-1">
                                                                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Meals Provided</span>
                                                                    <div className="flex flex-wrap gap-1">
                                                                        {day.meals && day.meals.length > 0 ? (
                                                                            day.meals.map((meal: string, midx: number) => (
                                                                                <span key={midx} className="px-2 py-0.5 bg-[#0B3D91]/5 text-[#0B3D91] rounded border border-[#0B3D91]/10 font-bold">
                                                                                    {meal}
                                                                                </span>
                                                                            ))
                                                                        ) : (
                                                                            <span className="text-slate-400">Included as per plan</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Overnight Accommodation</span>
                                                                    <div className="font-bold text-[#0B3D91] flex items-center gap-1">
                                                                        <Hotel size={11} className="text-[#F5A623]" /> {day.accommodation || `${accommodationTier} Accommodation`}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Inclusions & Exclusions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.01)] space-y-4">
                                <h4 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                                    <Check className="w-4 h-4 text-emerald-500" /> What's Included
                                </h4>
                                <ul className="space-y-2.5">
                                    {pkg.inclusions && pkg.inclusions.length > 0 ? (
                                        pkg.inclusions.map((inc: string, idx: number) => (
                                            <li key={idx} className="flex gap-2 text-xs text-slate-700 font-medium">
                                                <span className="text-emerald-500 font-bold shrink-0">•</span> {inc}
                                            </li>
                                        ))
                                    ) : (
                                        <li className="text-slate-400 text-xs italic">Accommodation and transfers included</li>
                                    )}
                                </ul>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.01)] space-y-4">
                                <h4 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                                    <X className="w-4 h-4 text-rose-500" /> Exclusions
                                </h4>
                                <ul className="space-y-2.5">
                                    {pkg.exclusions && pkg.exclusions.length > 0 ? (
                                        pkg.exclusions.map((exc: string, idx: number) => (
                                            <li key={idx} className="flex gap-2 text-xs text-slate-700 font-medium">
                                                <span className="text-rose-500 font-bold shrink-0">•</span> {exc}
                                            </li>
                                        ))
                                    ) : (
                                        <li className="text-slate-400 text-xs italic">International airfares and personal tips</li>
                                    )}
                                </ul>
                            </div>
                        </div>

                        {/* Gallery Section */}
                        {pkg.gallery && pkg.gallery.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.01)] space-y-4">
                                <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                                    <Compass className="w-4 h-4 text-[#F5A623]" /> Scenic Gallery
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {pkg.gallery.map((img: any, idx: number) => (
                                        <div key={img.id || idx} className="relative w-full h-32 rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:scale-102 transition duration-300">
                                            <img src={img.url} alt="Travel scenic" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Right Sticky Column: Booking Summary & Advisor Contact (1/3 Width) */}
                    <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-8 self-start print:hidden">
                        
                        {/* Summary & Booking actions */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Estimated Travel Value</span>
                                    <div className="text-4xl font-extrabold text-slate-900 mt-1">
                                        QAR {totalPrice.toLocaleString()}
                                    </div>
                                    <p className="text-[10px] text-slate-400 mt-0.5">Total including taxes and services</p>
                                </div>

                                <div className="h-px bg-slate-150"></div>

                                {/* Booking breakdowns */}
                                <div className="space-y-2.5 text-xs text-slate-700">
                                    <div className="flex justify-between font-medium">
                                        <span>Travel Date:</span>
                                        <span className="font-bold text-slate-900">
                                            {proposal.booking_date ? new Date(proposal.booking_date).toLocaleDateString() : "Flexible / Open"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between font-medium">
                                        <span>Stay Category:</span>
                                        <span className="font-bold text-slate-900">{accommodationTier} Class</span>
                                    </div>
                                    <div className="flex justify-between font-medium">
                                        <span>Number of Guests:</span>
                                        <span className="font-bold text-slate-900">{travellersCount} pax</span>
                                    </div>
                                </div>

                                <div className="p-3 bg-amber-50/50 border border-amber-100/80 rounded-xl text-[10px] text-amber-900 font-medium">
                                    Need to adjust the dates, activities, or pricing? Click "Request Adjustments" below to submit changes.
                                </div>
                            </div>

                            {/* Call to Actions (Navy & Gold Contrast) */}
                            {proposal.status !== "approved" && proposal.status !== "booked" && !isExpired && (
                                <button 
                                    onClick={() => setApprovalModalOpen(true)}
                                    className="w-full flex items-center justify-center gap-2 bg-[#0B3D91] hover:bg-[#093275] transition text-white py-3 rounded-xl text-xs font-extrabold shadow-md shadow-[#0B3D91]/15"
                                >
                                    Approve Plan & Proceed
                                </button>
                            )}

                            {proposal.status === "approved" && (
                                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-center text-xs font-bold flex items-center justify-center gap-1.5">
                                    <CheckCircle2 className="text-emerald-500 shrink-0" size={16} /> Approved & Ready for Checkout
                                </div>
                            )}

                            {!isExpired && (
                                <button 
                                    onClick={handleBookNow}
                                    className="w-full flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#d18815] transition text-white py-3 rounded-xl text-xs font-extrabold shadow-md shadow-[#F5A623]/15"
                                >
                                    Book Journey Now <ArrowRight size={14} />
                                </button>
                            )}

                            <button 
                                onClick={() => setChangesModalOpen(true)}
                                disabled={isExpired}
                                className="w-full flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 py-2.5 rounded-xl text-xs font-bold shadow-sm transition"
                            >
                                <MessageSquare size={14} className="text-[#F5A623]" /> Request Adjustments
                            </button>

                            <button 
                                onClick={handleTrackDownload}
                                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition"
                            >
                                <Download size={14} className="text-slate-500" /> Save PDF Copy
                            </button>
                        </div>

                        {/* Consultant card */}
                        {proposal.consultant && (
                            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.01)] space-y-4">
                                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Your Travel Advisor</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#0B3D91]/10 text-[#0B3D91] border border-[#0B3D91]/25 flex items-center justify-center font-bold text-sm shrink-0">
                                        {proposal.consultant.name.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="font-extrabold text-xs text-slate-900">{proposal.consultant.name}</div>
                                        <div className="text-[10px] text-slate-400">Luxury DMC Specialist</div>
                                    </div>
                                </div>
                                <div className="pt-2 border-t border-slate-100 text-xs">
                                    <a 
                                        href={`mailto:${proposal.consultant.email}?subject=Ref: Customize Booking %23${proposal.id}`}
                                        className="flex items-center gap-1.5 text-slate-600 hover:text-[#0B3D91] transition font-semibold"
                                    >
                                        <Mail size={12} className="text-slate-400" /> {proposal.consultant.email}
                                    </a>
                                </div>
                            </div>
                        )}

                    </div>

                </div>
            </main>

            {/* Request Changes Modal */}
            {changesModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 animate-fade-in">
                    <form onSubmit={handleSubmitChangeRequest} className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden">
                        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200/80 flex items-center justify-between">
                            <span className="text-sm font-extrabold text-slate-800">Request Travel Plan Adjustments</span>
                            <button type="button" onClick={() => setChangesModalOpen(false)} className="p-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-500 transition">
                                <X size={14} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-xs text-slate-500 font-medium">
                                Describe the changes you would like made to the hotel arrangements, travel dates, excursions, or budget values. Your advisor will compile a revised version.
                            </p>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700">Revision Notes *</label>
                                <textarea 
                                    required
                                    rows={6}
                                    value={changeNotes}
                                    onChange={(e) => setChangeNotes(e.target.value)}
                                    placeholder="e.g. Please swap the Hotel on Day 3 for Al Messila Resort, and add a private Doha City Tour."
                                    className="w-full px-4 py-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-1 focus:ring-[#0B3D91] outline-none text-slate-950 transition"
                                />
                            </div>
                        </div>
                        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200/80 flex justify-end gap-3">
                            <button type="button" onClick={() => setChangesModalOpen(false)} className="px-4 py-2 bg-white border border-slate-250 rounded-xl text-slate-700 text-xs font-bold hover:bg-slate-50 shadow-sm transition">
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={submittingChanges}
                                className="bg-[#0B3D91] hover:bg-[#093275] disabled:opacity-60 transition text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md"
                            >
                                {submittingChanges ? (
                                    <>
                                        <div className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin inline-block mr-1"></div>
                                        Sending...
                                    </>
                                ) : "Submit Revision Request"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Approval Modal */}
            {approvalModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 animate-fade-in">
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden p-6 space-y-6 text-center">
                        <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                            <Award size={28} />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-extrabold text-slate-900">Approve Travel Plan</h3>
                            <p className="text-xs text-slate-500">
                                Are you satisfied with the tailored itinerary and pricing details? Approving will signify your agreement and alert your consultant to begin booking reservations.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                type="button" 
                                onClick={() => setApprovalModalOpen(false)} 
                                className="flex-1 py-2.5 bg-white border border-slate-250 rounded-xl text-slate-700 text-xs font-bold hover:bg-slate-50 shadow-sm transition"
                            >
                                Wait, I need changes
                            </button>
                            <button 
                                type="button" 
                                onClick={handleApproveProposal}
                                disabled={submittingApproval}
                                className="flex-1 py-2.5 bg-[#0B3D91] hover:bg-[#093275] disabled:opacity-60 transition text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5"
                            >
                                {submittingApproval ? (
                                    <>
                                        <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                        Approving...
                                    </>
                                ) : "Approve Journey"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
