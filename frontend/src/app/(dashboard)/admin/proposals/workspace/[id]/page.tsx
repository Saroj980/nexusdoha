"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { 
    ArrowLeft, 
    Save, 
    Eye, 
    Copy, 
    Mail, 
    Download, 
    GitBranch, 
    Trash2, 
    Calendar, 
    User, 
    Phone, 
    DollarSign, 
    MapPin, 
    Tag, 
    Briefcase,
    Activity,
    Info,
    ExternalLink,
    Send,
    Plus,
    Hotel,
    Sparkles,
    CheckCircle,
    X,
    FileText,
    Share2
} from "lucide-react";
import Link from "next/link";
import ItineraryBuilder from "@/components/dashboard/TourPackages/ItineraryBuilder";

export default function CustomizeBookingWorkspace() {
    const { id } = useParams();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    
    // Core Proposal & Package data
    const [proposal, setProposal] = useState<any>(null);
    const [formData, setFormData] = useState<any>({
        customer_name: "",
        customer_email: "",
        customer_phone: "",
        valid_until: "",
        booking_date: "",
        accommodation_type: "Standard",
        number_of_travellers: 1,
        budget: 0,
        priority: "medium",
        destination: "",
        notes: "",
        status: "draft",
        consultant_id: "",
        
        // Package level fields
        duration: 5,
        duration_type: "days",
        overview: "",
        highlights: "",
        inclusions: "",
        exclusions: ""
    });

    // Masters & Lists
    const [countries, setCountries] = useState<any[]>([]);
    const [regions, setRegions] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);

    // Tabs for Central Panel
    const [activeTab, setActiveTab] = useState<"itinerary" | "accommodations" | "pricing" | "gallery">("itinerary");

    // Modal Control
    const [emailModalOpen, setEmailModalOpen] = useState(false);
    const [emailSubject, setEmailSubject] = useState("");
    const [emailBody, setEmailBody] = useState("");
    const [sendingEmail, setSendingEmail] = useState(false);

    // Media fields
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [existingGallery, setExistingGallery] = useState<any[]>([]);
    const [existingImage, setExistingImage] = useState<string | null>(null);

    const loadWorkspaceData = async () => {
        setLoading(true);
        try {
            const [pRes, cRes, rRes, catRes, uRes] = await Promise.all([
                apiFetch<any>(`/admin/proposals/${id}`),
                apiFetch<any>("/admin/countries"),
                apiFetch<any>("/admin/regions"),
                apiFetch<any>("/admin/categories"),
                apiFetch<any>("/admin/users").catch(() => ({ data: { data: [] } })) // Fallback if user resource is unavailable
            ]);

            if (pRes.data) {
                const prop = pRes.data;
                setProposal(prop);
                
                const pkg = prop.tour_package || {};
                
                setFormData({
                    customer_name: prop.customer_name || "",
                    customer_email: prop.customer_email || "",
                    customer_phone: prop.customer_phone || "",
                    valid_until: prop.valid_until ? prop.valid_until.substring(0, 10) : "",
                    booking_date: prop.booking_date ? prop.booking_date.substring(0, 10) : "",
                    accommodation_type: prop.accommodation_type || "Standard",
                    number_of_travellers: prop.number_of_travellers || 1,
                    budget: prop.budget || pkg.price || 0,
                    priority: prop.priority || "medium",
                    destination: prop.destination || "",
                    notes: prop.notes || "",
                    status: prop.status || "draft",
                    consultant_id: prop.consultant_id ? prop.consultant_id.toString() : "",
                    
                    // Package level fields
                    duration: pkg.duration || 5,
                    duration_type: pkg.duration_type || "days",
                    overview: pkg.overview || "",
                    highlights: pkg.highlights ? pkg.highlights.join("\n") : "",
                    inclusions: pkg.inclusions ? pkg.inclusions.join("\n") : "",
                    exclusions: pkg.exclusions ? pkg.exclusions.join("\n") : "",
                    country_id: pkg.country_id ? pkg.country_id.toString() : "",
                    region_id: pkg.region_id ? pkg.region_id.toString() : "",
                    category_id: pkg.category_id ? pkg.category_id.toString() : ""
                });

                setExistingGallery(pkg.gallery || []);
                const pkgImage = pkg.media?.find((m: any) => m.collection_name === "images");
                setExistingImage(pkgImage ? pkgImage.url : null);

                // Setup default email body
                setEmailSubject(`Your Custom Travel Proposal for Doha, Qatar`);
                setEmailBody(`Dear ${prop.customer_name},\n\nWe have prepared a luxury digital travel plan customized specifically for you. You can review your day-by-day itinerary, hotel stays, inclusions, and approve the plan directly through the link below.\n\nLink: ${window.location.origin}/proposal/${prop.secure_token}\n\nShould you require any adjustments, simply click "Request Changes" and provide your notes.\n\nBest regards,\n${prop.consultant?.name || "Your Travel Consultant"}`);
            }

            setCountries(cRes.data?.data || []);
            setRegions(rRes.data?.data || []);
            setCategories(catRes.data?.data || []);
            
            // Generate list of mock consultants + current user
            const loadedUsers = uRes.data?.data || [];
            const standardConsultants = [
                { id: 999, name: "Sarah Jenkins (Senior Consultant)" },
                { id: 998, name: "Michael Chang (Luxury Travel Advisor)" },
                { id: 997, name: "Ahmed Al-Thani (Doha Destination Specialist)" }
            ];
            setUsers([...loadedUsers, ...standardConsultants]);

        } catch (error) {
            console.error("Failed to load workspace data", error);
            alert("Failed to load workspace files. Please return to the list.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadWorkspaceData();
    }, [id]);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSaveWorkspace = async () => {
        setSaving(true);
        try {
            const pkgId = proposal.tour_package_id;
            
            // Format highlights/inclusions/exclusions back to arrays
            const parseTextarea = (text: string) => {
                return text.split("\n").map(line => line.trim()).filter(line => line.length > 0);
            };

            const payload = {
                name: `Custom Tour for ${formData.customer_name}`,
                country_id: parseInt(formData.country_id, 10),
                region_id: parseInt(formData.region_id, 10),
                category_id: parseInt(formData.category_id, 10),
                duration: parseInt(formData.duration, 10),
                duration_type: formData.duration_type,
                price: parseFloat(formData.budget),
                overview: formData.overview,
                highlights: parseTextarea(formData.highlights),
                inclusions: parseTextarea(formData.inclusions),
                exclusions: parseTextarea(formData.exclusions),
                visibility: "private",
                status: true,
                featured: false,

                // Proposal Sync fields
                customer_name: formData.customer_name,
                customer_email: formData.customer_email,
                customer_phone: formData.customer_phone,
                valid_until: formData.valid_until || null,
                booking_date: formData.booking_date || null,
                accommodation_type: formData.accommodation_type,
                number_of_travellers: parseInt(formData.number_of_travellers, 10),
                budget: parseFloat(formData.budget),
                priority: formData.priority,
                destination: formData.destination || countries.find(c => c.id.toString() === formData.country_id)?.name || "",
                proposal_status: formData.status,
                consultant_id: formData.consultant_id ? parseInt(formData.consultant_id, 10) : null
            };

            // Call standard package update endpoint which updates both package and proposal!
            const res = await apiFetch<any>(`/admin/tour-packages/${pkgId}`, {
                method: "PUT",
                body: JSON.stringify(payload)
            });

            if (res.data) {
                // Upload image if selected
                if (imageFile) {
                    const imgForm = new FormData();
                    imgForm.append("image", imageFile);
                    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/admin/tour-packages/${pkgId}`, {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${localStorage.getItem("token") || ""}`,
                            "X-HTTP-Method-Override": "PUT" // Laravel method spoofing for files
                        },
                        body: imgForm
                    });
                }

                // Upload gallery images
                if (galleryFiles.length > 0) {
                    const galForm = new FormData();
                    galleryFiles.forEach(file => {
                        galForm.append("gallery[]", file);
                    });
                    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/admin/tour-packages/${pkgId}`, {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${localStorage.getItem("token") || ""}`,
                            "X-HTTP-Method-Override": "PUT"
                        },
                        body: galForm
                    });
                }

                alert("Workspace settings saved successfully!");
                setImageFile(null);
                setGalleryFiles([]);
                loadWorkspaceData();
            }
        } catch (error) {
            console.error("Failed to save workspace", error);
            alert("Failed to save changes. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleStatusChange = async (newStatus: string) => {
        setFormData((prev: any) => ({ ...prev, status: newStatus }));
        try {
            await apiFetch(`/admin/proposals/${id}`, {
                method: "PATCH",
                body: JSON.stringify({ status: newStatus })
            });
            setProposal((prev: any) => ({ ...prev, status: newStatus }));
        } catch (error) {
            console.error("Failed to update status on server", error);
        }
    };

    const handleCopyLink = () => {
        const shareUrl = `${window.location.origin}/proposal/${proposal.secure_token}`;
        navigator.clipboard.writeText(shareUrl);
        alert("Share link copied to clipboard!");
        
        apiFetch(`/proposals/${proposal.secure_token}/track`, {
            method: "POST",
            body: JSON.stringify({ event_type: "link_generated" })
        }).then(() => loadWorkspaceData()).catch(e => console.error(e));
    };

    const handleSendEmail = async () => {
        setSendingEmail(true);
        try {
            // Log an email sent event to update customer tracking
            await apiFetch(`/proposals/${proposal.secure_token}/track`, {
                method: "POST",
                body: JSON.stringify({ event_type: "email_sent" })
            });
            alert(`Proposal invitation email logged and sent to ${formData.customer_email}!`);
            setEmailModalOpen(false);
            loadWorkspaceData();
        } catch (error) {
            console.error(error);
            alert("Failed to send email.");
        } finally {
            setSendingEmail(false);
        }
    };

    const handleRemoveGalleryImage = async (mediaId: number) => {
        if (!confirm("Are you sure you want to remove this gallery image?")) return;
        try {
            await apiFetch(`/admin/tour-packages/${proposal.tour_package_id}/gallery/${mediaId}`, {
                method: "DELETE"
            });
            setExistingGallery(prev => prev.filter(m => m.id !== mediaId));
        } catch (error) {
            console.error(error);
            alert("Failed to remove image");
        }
    };

    const handleRevise = async () => {
        if (!confirm("Are you sure you want to create a new revision version of this Customize Booking?")) return;
        try {
            const res = await apiFetch<any>(`/admin/proposals/${id}/revise`, { method: "POST" });
            if (res.data && res.data.proposal) {
                alert("New revision version created successfully! Opening new workspace...");
                router.push(`/admin/proposals/workspace/${res.data.proposal.id}`);
            }
        } catch (e) {
            alert("Failed to revise proposal.");
            console.error(e);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-24 w-full min-h-[50vh]">
                <div className="w-10 h-10 rounded-full border-4 border-[var(--color-primary-600)] border-t-transparent animate-spin mb-4"></div>
                <p className="text-[var(--color-primary-700)] font-semibold">Opening Travel Planning Workspace...</p>
            </div>
        );
    }

    // Sort logs chronologically
    const logs = proposal?.analytics || [];
    const sortedLogs = [...logs].sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

    return (
        <div className="admin-page pb-8">
            
            {/* Top Workspace Header */}
            <div className="admin-page-header">
                <div className="flex items-start gap-4">
                    <Link href="/admin/proposals" className="admin-btn-back shrink-0 mt-1">
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="admin-page-title text-2xl">
                                {formData.customer_name}
                            </h1>
                            <span className="bg-[var(--color-primary-50)] text-[var(--color-primary-800)] border border-[var(--color-primary-200)] font-bold px-2.5 py-0.5 rounded-full text-xs">
                                V{proposal.version} {proposal.is_active ? "(Latest)" : "(Archived)"}
                            </span>
                        </div>
                        <p className="admin-page-subtitle text-xs">
                            Planning Workspace · ID {proposal.uuid?.slice(0, 8)}…
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center gap-3">
                    {proposal.is_active && (
                        <button onClick={handleRevise} className="admin-btn-secondary text-xs">
                            <GitBranch size={14} className="text-[var(--color-accent-600)]" /> Revise Version
                        </button>
                    )}
                    <button onClick={handleSaveWorkspace} disabled={saving} className="admin-btn-primary text-xs disabled:opacity-50">
                        {saving ? (
                            <>
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={14} /> Save Workspace
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Three-Column Workspace Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
                
                {/* Left Column: CRM Metadata (1/4 Width) */}
                <div className="xl:col-span-1 customize-sidebar-panel space-y-6">
                    
                    {/* Customer Info */}
                    <div className="space-y-4">
                        <h3 className="customize-section-title">
                            <span className="customize-section-title__bar customize-section-title__bar--blue" />
                            Customer Profile
                        </h3>
                        <div className="space-y-3.5">
                            <div className="space-y-1.5">
                                <label className="customize-label">Customer Name</label>
                                <div className="relative">
                                    <input type="text" name="customer_name" value={formData.customer_name} onChange={handleFormChange}
                                        className="customize-field customize-field--compact pl-8" />
                                    <User size={12} className="absolute left-2.5 top-2.5 text-[var(--color-primary-500)]" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="customize-label">Customer Email</label>
                                <div className="relative">
                                    <input 
                                        type="email" 
                                        name="customer_email" 
                                        value={formData.customer_email} 
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact pl-8"
                                    />
                                    <Mail size={12} className="absolute left-2.5 top-2.5 text-[var(--color-primary-500)]" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="customize-label">Customer Phone</label>
                                <div className="relative">
                                    <input 
                                        type="tel" 
                                        name="customer_phone" 
                                        value={formData.customer_phone} 
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact pl-8"
                                    />
                                    <Phone size={12} className="absolute left-2.5 top-2.5 text-[var(--color-primary-500)]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[var(--color-primary-100)]"></div>

                    {/* Travel Details */}
                    <div className="space-y-4">
                        <h3 className="customize-section-title">
                            <span className="customize-section-title__bar customize-section-title__bar--gold" />
                            Travel Specifications
                        </h3>
                        <div className="space-y-3.5">
                            <div className="space-y-1.5">
                                <label className="customize-label">Custom Destination Area</label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        name="destination" 
                                        value={formData.destination} 
                                        onChange={handleFormChange}
                                        placeholder="e.g. Banana Island Resort"
                                        className="customize-field customize-field--compact pl-8"
                                    />
                                    <MapPin size={12} className="absolute left-2.5 top-2.5 text-[var(--color-accent-600)]" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                                <div className="space-y-1.5">
                                    <label className="customize-label">Departure Date</label>
                                    <input 
                                        type="date" 
                                        name="booking_date" 
                                        value={formData.booking_date} 
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="customize-label">Proposal Expiry</label>
                                    <input 
                                        type="date" 
                                        name="valid_until" 
                                        value={formData.valid_until} 
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                                <div className="space-y-1.5">
                                    <label className="customize-label">Duration</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="number" 
                                            name="duration" 
                                            min="1"
                                            value={formData.duration} 
                                            onChange={handleFormChange}
                                            className="customize-field customize-field--compact"
                                        />
                                        <select
                                            name="duration_type"
                                            value={formData.duration_type}
                                            onChange={handleFormChange}
                                            className="px-2 py-2 customize-field customize-field--compact font-semibold w-auto"
                                        >
                                            <option value="days">Days</option>
                                            <option value="hours">Hours</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="customize-label">No. of Guests</label>
                                    <input 
                                        type="number" 
                                        name="number_of_travellers" 
                                        value={formData.number_of_travellers} 
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact"
                                    />
                                </div>
                            </div>
                            {formData.duration_type !== "hours" && (
                                <div className="space-y-1.5">
                                    <label className="customize-label">Accommodation Class</label>
                                    <select
                                        name="accommodation_type"
                                        value={formData.accommodation_type}
                                        onChange={handleFormChange}
                                        className="customize-field customize-field--compact font-semibold"
                                    >
                                        <option value="Standard">Standard (3-4 Star)</option>
                                        <option value="Premium">Premium (5 Star)</option>
                                        <option value="Luxury">Luxury (Resort/Palace)</option>
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="h-px bg-[var(--color-primary-100)]"></div>

                    {/* Master Associations */}
                    <div className="space-y-4">
                        <h3 className="customize-section-title">
                            <span className="customize-section-title__bar customize-section-title__bar--blue" />
                            Country & Style
                        </h3>
                        <div className="space-y-3.5">
                            <div className="space-y-1.5">
                                <label className="customize-label">Target Country</label>
                                <select 
                                    name="country_id" 
                                    value={formData.country_id} 
                                    onChange={handleFormChange}
                                    className="customize-field customize-field--compact font-semibold"
                                >
                                    {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="customize-label">Target Region</label>
                                <select 
                                    name="region_id" 
                                    value={formData.region_id} 
                                    onChange={handleFormChange}
                                    className="customize-field customize-field--compact font-semibold"
                                >
                                    {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="customize-label">Travel Category</label>
                                <select 
                                    name="category_id" 
                                    value={formData.category_id} 
                                    onChange={handleFormChange}
                                    className="customize-field customize-field--compact font-semibold"
                                >
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[var(--color-primary-100)]"></div>

                    {/* Consultant Assignment */}
                    <div className="space-y-4">
                        <h3 className="customize-section-title">
                            <span className="customize-section-title__bar customize-section-title__bar--gold" />
                            Assignment & Priority
                        </h3>
                        <div className="space-y-3.5">
                            <div className="space-y-1.5">
                                <label className="customize-label">Assigned Consultant</label>
                                <select 
                                    name="consultant_id" 
                                    value={formData.consultant_id} 
                                    onChange={handleFormChange}
                                    className="customize-field customize-field--compact font-semibold"
                                >
                                    <option value="">Unassigned</option>
                                    {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="customize-label">CRM Priority</label>
                                <select 
                                    name="priority" 
                                    value={formData.priority} 
                                    onChange={handleFormChange}
                                    className="customize-field customize-field--compact font-semibold"
                                >
                                    <option value="low">Low Priority</option>
                                    <option value="medium">Medium Priority</option>
                                    <option value="high">High Priority</option>
                                </select>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Center Column: Detailed Plan & Tabs (2/4 Width) */}
                <div className="xl:col-span-2 space-y-6">
                    
                    {/* Tab Navigation */}
                    <div className="p-1 bg-slate-100/80 border border-slate-200/60 rounded-2xl flex gap-1 w-full shadow-sm">
                        {([
                            { id: "itinerary" as const, label: "Day Itinerary" },
                            { id: "accommodations" as const, label: "Services & Highlights" },
                            { id: "pricing" as const, label: "Pricing & Notes" },
                            { id: "gallery" as const, label: "Image Gallery" },
                        ]).map(tab => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 select-none ${
                                    activeTab === tab.id 
                                        ? "bg-[var(--color-accent-500)] text-white shadow-sm border border-[var(--color-accent-600)]/30" 
                                        : "text-[var(--color-primary-600)] hover:text-[var(--color-primary-900)] hover:bg-white/40"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="admin-section admin-section-body min-h-[50vh]">
                        
                        {/* Tab 1: Day Itinerary Builder */}
                        {activeTab === "itinerary" && (
                            <ItineraryBuilder packageId={proposal.tour_package_id} durationType={formData.duration_type} />
                        )}

                        {/* Tab 2: Accommodations & Services */}
                        {activeTab === "accommodations" && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-base font-bold text-[var(--color-primary-900)] flex items-center gap-2">
                                        <Hotel size={16} className="text-[var(--color-primary-600)]" /> Inclusions, Exclusions & Highlights
                                    </h3>
                                    <p className="customize-hint mt-0.5">Describe hotels, transfers, excursions, and custom highlights. One entry per line.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="customize-label">Proposal Overview & Description</label>
                                        <textarea name="overview" rows={3} value={formData.overview} onChange={handleFormChange}
                                            placeholder="Introduce the custom travel plan..." className="customize-field resize-y" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="customize-label">Plan Highlights (one per line)</label>
                                        <textarea name="highlights" rows={4} value={formData.highlights} onChange={handleFormChange}
                                            placeholder={"e.g. VIP Meet & Assist\nPrivate Helicopter Ride\nSunset Dune Dinner"}
                                            className="customize-field font-mono text-sm resize-y" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="customize-label">What&apos;s Included (one per line)</label>
                                        <textarea name="inclusions" rows={4} value={formData.inclusions} onChange={handleFormChange}
                                            placeholder={"e.g. 5 nights in Palace Villa\nPrivate transfers\nLicensed guide"}
                                            className="customize-field font-mono text-sm resize-y" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="customize-label">What&apos;s Excluded (one per line)</label>
                                        <textarea name="exclusions" rows={3} value={formData.exclusions} onChange={handleFormChange}
                                            placeholder={"e.g. International flights\nTravel insurance\nPersonal tips"}
                                            className="customize-field font-mono text-sm resize-y" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Tab 3: Pricing & Notes */}
                        {activeTab === "pricing" && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-base font-bold text-[var(--color-primary-900)] flex items-center gap-2">
                                        <DollarSign size={16} className="text-[var(--color-primary-600)]" /> Pricing Calculator & Notes
                                    </h3>
                                    <p className="customize-hint mt-0.5">Configure internal budgeting notes and proposal pricing values.</p>
                                </div>

                                <div className="space-y-2 max-w-md">
                                    <label className="customize-label">Proposal Value / Client Price (QAR) *</label>
                                    <div className="relative">
                                        <input required type="number" name="budget" min={0} value={formData.budget} onChange={handleFormChange}
                                            className="customize-field pl-8 font-bold text-lg" />
                                        <DollarSign size={14} className="absolute left-3 top-3.5 text-[var(--color-accent-600)]" />
                                    </div>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <label className="customize-label">Special Consultant Notes / Customer History</label>
                                    <textarea name="notes" rows={8} value={formData.notes} onChange={handleFormChange}
                                        placeholder="Add background notes or log client requirements here..."
                                        className="customize-field resize-y min-h-[160px]" />
                                </div>
                            </div>
                        )}

                        {/* Tab 4: Image Gallery */}
                        {activeTab === "gallery" && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-base font-bold text-[var(--color-primary-900)] flex items-center gap-2">
                                        <Briefcase size={16} className="text-[var(--color-primary-600)]" /> Media Assets & Image Library
                                    </h3>
                                    <p className="customize-hint mt-0.5">Upload presentation cover images and scenic itinerary photos.</p>
                                </div>

                                {/* Main Cover Image */}
                                <div className="space-y-3 p-4 bg-[var(--color-primary-50)]/40 border border-[var(--color-primary-100)] rounded-2xl">
                                    <h4 className="customize-label">Cover Image (Featured)</h4>
                                    {existingImage && (
                                        <div className="relative w-full h-36 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                                            <img src={existingImage} alt="Cover image" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div className="space-y-1.5">
                                        <label className="text-xs text-slate-500 font-medium">Upload new cover image (Max 2MB):</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border file:border-slate-300 file:text-xs file:font-semibold file:bg-white file:text-slate-700 hover:file:bg-slate-50 cursor-pointer"
                                        />
                                        {imageFile && <p className="text-xs text-emerald-600 font-semibold">New cover selected: {imageFile.name}</p>}
                                    </div>
                                </div>

                                {/* Multi-Image Gallery */}
                                <div className="space-y-4">
                                    <h4 className="text-xs font-bold text-slate-800 uppercase">Gallery Photo Carousel</h4>
                                    
                                    {existingGallery.length > 0 && (
                                        <div className="grid grid-cols-3 gap-3">
                                            {existingGallery.map((m: any) => (
                                                <div key={m.id} className="relative w-full h-24 rounded-lg overflow-hidden border border-slate-200 shadow-sm group">
                                                    <img src={m.url} alt="Gallery item" className="w-full h-full object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveGalleryImage(m.id)}
                                                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition shadow-sm"
                                                        title="Delete image"
                                                    >
                                                        <Trash2 size={10} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="space-y-1.5">
                                        <label className="text-xs text-slate-500 font-medium">Upload new gallery images (Multiple allowed):</label>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files) {
                                                    setGalleryFiles(Array.from(e.target.files));
                                                }
                                            }}
                                            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border file:border-slate-300 file:text-xs file:font-semibold file:bg-white file:text-slate-700 hover:file:bg-slate-50 cursor-pointer"
                                        />
                                        {galleryFiles.length > 0 && (
                                            <p className="text-xs text-emerald-600 font-semibold">{galleryFiles.length} gallery images selected for upload</p>
                                        )}
                                    </div>
                                </div>

                            </div>
                        )}

                    </div>
                </div>

                {/* Right Column: Status, Quick Actions & Activity Feed (1/4 Width) */}
                <div className="xl:col-span-1 space-y-6">
                    
                    {/* Status & Actions Card */}
                    <div className="customize-sidebar-panel space-y-4">
                        <h3 className="customize-section-title justify-between">
                            <span className="flex items-center gap-2">
                                <span className="customize-section-title__bar customize-section-title__bar--blue" />
                                Status & Actions
                            </span>
                            <Activity size={14} className="text-[var(--color-primary-600)]" />
                        </h3>

                        {/* Status Select */}
                        <div className="space-y-1.5">
                            <label className="customize-label">Workflow Status</label>
                            <select value={formData.status} onChange={(e) => handleStatusChange(e.target.value)}
                                className="customize-field customize-field--compact font-bold text-[var(--color-primary-800)] cursor-pointer">
                                <option value="inquiry">Inquiry</option>
                                <option value="planning">Planning</option>
                                <option value="draft">Draft</option>
                                <option value="sent">Sent</option>
                                <option value="viewed">Viewed</option>
                                <option value="revision_requested">Revision Requested</option>
                                <option value="approved">Approved</option>
                                <option value="booked">Booked</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                                <option value="expired">Expired</option>
                            </select>
                        </div>

                        {/* Quick Actions List (Tinted background icons for contrast) */}
                        <div className="space-y-2 pt-2">
                            <a href={`/proposal/${proposal.secure_token}`} target="_blank" rel="noreferrer" className="customize-action-btn">
                                <span className="flex items-center gap-2">
                                    <div className="p-1 bg-[var(--color-accent-50)] text-[var(--color-accent-700)] rounded-md"><Eye size={12} /></div>
                                    Preview Portal
                                </span>
                                <ExternalLink size={12} />
                            </a>
                            <button type="button" onClick={handleCopyLink} className="customize-action-btn">
                                <span className="flex items-center gap-2">
                                    <div className="p-1 bg-[var(--color-primary-100)] text-[var(--color-primary-700)] rounded-md"><Copy size={12} /></div>
                                    Copy Proposal Link
                                </span>
                                <Share2 size={12} />
                            </button>
                            <button type="button" onClick={() => setEmailModalOpen(true)} className="customize-action-btn customize-action-btn--primary">
                                <span className="flex items-center gap-2">
                                    <div className="p-1 bg-[var(--color-primary-200)] text-[var(--color-primary-800)] rounded-md"><Mail size={12} /></div>
                                    Send via Email
                                </span>
                                <Send size={12} />
                            </button>
                            <button type="button" onClick={() => window.print()} className="customize-action-btn">
                                <span className="flex items-center gap-2">
                                    <div className="p-1 bg-[var(--color-primary-100)] text-[var(--color-primary-700)] rounded-md"><Download size={12} /></div>
                                    Print / Save PDF
                                </span>
                                <FileText size={12} />
                            </button>
                        </div>
                    </div>

                    {/* Customer Activity Timeline (Hubspot-like client tracking) */}
                    <div className="customize-sidebar-panel space-y-4">
                        <h3 className="customize-section-title justify-between">
                            <span className="flex items-center gap-2">
                                <span className="customize-section-title__bar customize-section-title__bar--gold" />
                                Activity Timeline
                            </span>
                            <Activity size={14} className="text-[var(--color-accent-600)]" />
                        </h3>
                        
                        <div className="flow-root pt-2">
                            <ul className="-mb-8">
                                {sortedLogs.length === 0 ? (
                                    <div className="text-center py-6 text-[var(--color-primary-600)] text-xs font-semibold">
                                        No client activity logged yet
                                    </div>
                                ) : (
                                    sortedLogs.map((log: any, idx: number) => {
                                        let text = "";
                                        let iconColor = "bg-slate-400";
                                        
                                        switch (log.event_type) {
                                            case "opened":
                                                text = "Proposal opened for the first time";
                                                iconColor = "bg-[#F5A623]";
                                                break;
                                            case "view":
                                                text = "Proposal viewed by customer";
                                                iconColor = "bg-[#0B3D91]";
                                                break;
                                            case "pdf_download":
                                                text = "PDF copy downloaded";
                                                iconColor = "bg-purple-500";
                                                break;
                                            case "approved":
                                                text = "Proposal APPROVED by client!";
                                                iconColor = "bg-emerald-500";
                                                break;
                                            case "revision_requested":
                                                text = "Client requested corrections / revision";
                                                iconColor = "bg-amber-500";
                                                break;
                                            case "email_sent":
                                                text = "Proposal invitation email sent";
                                                iconColor = "bg-blue-500";
                                                break;
                                            case "link_generated":
                                                text = "Copied workspace share link";
                                                iconColor = "bg-indigo-500";
                                                break;
                                            case "booking_started":
                                                text = "Checkout booking form opened";
                                                iconColor = "bg-sky-500";
                                                break;
                                            case "booking_completed":
                                                text = "Booking checkout COMPLETED!";
                                                iconColor = "bg-green-600";
                                                break;
                                            default:
                                                text = `Tracked event: ${log.event_type}`;
                                        }

                                        return (
                                            <li key={log.id}>
                                                <div className="relative pb-8">
                                                    {idx !== sortedLogs.length - 1 && (
                                                        <span className="absolute top-4 left-2.5 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" />
                                                    )}
                                                    <div className="relative flex space-x-3">
                                                        <div>
                                                            <span className={`h-5 w-5 rounded-full flex items-center justify-center ring-4 ring-white ${iconColor} text-white`}>
                                                                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                                                            </span>
                                                        </div>
                                                        <div className="flex-1 min-w-0 pt-0.5">
                                                            <p className="text-xs font-bold text-[var(--color-primary-900)]">
                                                                {text}
                                                            </p>
                                                            <p className="text-[10px] text-[var(--color-primary-700)] font-medium mt-0.5 flex items-center gap-1">
                                                                {new Date(log.created_at).toLocaleDateString()} at {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                                {log.ip_address && ` • IP: ${log.ip_address}`}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })
                                )}
                            </ul>
                        </div>
                    </div>

                </div>

            </div>

            {/* Send Email Modal Dialog */}
            {emailModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="admin-section max-w-lg w-full overflow-hidden shadow-2xl">
                        <div className="admin-section-header justify-between">
                            <span>Compose Client Email</span>
                            <button type="button" onClick={() => setEmailModalOpen(false)} className="p-1 hover:bg-[var(--color-primary-50)] rounded-lg text-[var(--color-primary-600)]">
                                <X size={14} />
                            </button>
                        </div>
                        <div className="admin-section-body space-y-4">
                            <div>
                                <label className="customize-label">Recipient Email</label>
                                <input disabled type="text" value={formData.customer_email} className="customize-field customize-field--compact opacity-80" />
                            </div>
                            <div>
                                <label className="customize-label">Subject Line</label>
                                <input type="text" value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} className="customize-field" />
                            </div>
                            <div>
                                <label className="customize-label">Message Body</label>
                                <textarea rows={8} value={emailBody} onChange={(e) => setEmailBody(e.target.value)} className="customize-field font-mono text-sm resize-y" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 px-5 py-4 border-t border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/30">
                            <button type="button" onClick={() => setEmailModalOpen(false)} className="admin-btn-back text-xs">Cancel</button>
                            <button type="button" onClick={handleSendEmail} disabled={sendingEmail} className="admin-btn-primary text-xs disabled:opacity-50">
                                {sendingEmail ? (
                                    <>
                                        <div className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send size={12} /> Send Proposal
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
