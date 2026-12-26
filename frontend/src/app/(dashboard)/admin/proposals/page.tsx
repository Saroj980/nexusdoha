"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import { 
    FileText, 
    Search, 
    RefreshCw, 
    Eye, 
    Download, 
    Calendar, 
    User, 
    Copy, 
    Trash2, 
    Edit, 
    GitBranch, 
    CheckCircle, 
    ExternalLink,
    Mail,
    Plus,
    KanbanSquare,
    Table,
    MapPin,
    DollarSign,
    UserCheck,
    Clock,
    TrendingUp,
    AlertCircle,
    ChevronDown,
    Menu,
    Tag
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/useAuthStore";

const KANBAN_COLUMNS = [
    { id: "inquiry", label: "Inquiry", bg: "bg-slate-100/70 border-slate-200" },
    { id: "planning", label: "Planning", bg: "bg-indigo-50/40 border-indigo-100" },
    { id: "draft", label: "Draft", bg: "bg-sky-50/40 border-sky-100" },
    { id: "sent", label: "Sent", bg: "bg-blue-50/40 border-blue-100" },
    { id: "viewed", label: "Viewed", bg: "bg-purple-50/40 border-purple-100" },
    { id: "revision_requested", label: "Revision Requested", bg: "bg-amber-50/40 border-amber-100" },
    { id: "approved", label: "Approved", bg: "bg-teal-50/40 border-teal-100" },
    { id: "booked", label: "Booked", bg: "bg-emerald-50/40 border-emerald-100" },
    { id: "completed", label: "Completed", bg: "bg-green-50/40 border-green-100" },
    { id: "cancelled", label: "Cancelled", bg: "bg-red-50/40 border-red-100" },
    { id: "expired", label: "Expired", bg: "bg-rose-50/40 border-rose-100" }
];

export default function AdminCustomizeBookingsPage() {
    const { user } = useAuthStore();
    const [proposals, setProposals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    
    const [analytics, setAnalytics] = useState({
        total_bookings: 0,
        pending_approval: 0,
        viewed_today: 0,
        booked_today: 0,
        conversion_rate: 0.0,
        average_proposal_value: 0.0,
        most_popular_destination: "N/A",
        top_consultant: "N/A",
        pending_follow_ups: 0,
        upcoming_travel: 0
    });

    const fetchAnalytics = async () => {
        try {
            const res = await apiFetch<any>("/admin/proposals/analytics");
            if (res.data) {
                setAnalytics(res.data);
            }
        } catch (e) {
            console.error("Failed to load analytics", e);
        }
    };

    const fetchProposals = async () => {
        setLoading(true);
        try {
            let url = `/admin/proposals?all=true`;
            if (search) url += `&search=${encodeURIComponent(search)}`;
            if (statusFilter) url += `&status=${statusFilter}`;
            
            const res = await apiFetch<any>(url);
            if (res.data) {
                let data = res.data;
                if (priorityFilter) {
                    data = data.filter((p: any) => p.priority === priorityFilter);
                }
                setProposals(data);
            }
        } catch (e) {
            console.error("Failed to load proposals list", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
        fetchProposals();
    }, [statusFilter, priorityFilter]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        fetchProposals();
    };

    const handleCopyLink = (token: string) => {
        const shareUrl = `${window.location.origin}/proposal/${token}`;
        navigator.clipboard.writeText(shareUrl);
        alert("Client proposal link copied to clipboard!");
        
        apiFetch(`/proposals/${token}/track`, {
            method: "POST",
            body: JSON.stringify({ event_type: "link_generated" })
        }).catch(err => console.error(err));
    };

    const handleRevise = async (id: number) => {
        if (!confirm("Are you sure you want to create a new revision version of this Customize Booking?")) return;
        try {
            const res = await apiFetch<any>(`/admin/proposals/${id}/revise`, { method: "POST" });
            if (res.data) {
                alert("New revision version created successfully!");
                fetchProposals();
                fetchAnalytics();
            }
        } catch (e) {
            alert("Failed to revise proposal.");
            console.error(e);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this Customize Booking and its linked custom package? This action cannot be undone.")) return;
        try {
            await apiFetch(`/admin/proposals/${id}`, { method: "DELETE" });
            fetchProposals();
            fetchAnalytics();
        } catch (e) {
            console.error("Failed to delete proposal", e);
        }
    };

    const handleDragStart = (e: React.DragEvent, id: number) => {
        e.dataTransfer.setData("text/plain", id.toString());
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDrop = async (e: React.DragEvent, newStatus: string) => {
        e.preventDefault();
        const idStr = e.dataTransfer.getData("text/plain");
        if (!idStr) return;
        
        const id = parseInt(idStr, 10);
        
        const originalProposals = [...proposals];
        setProposals(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));

        try {
            const res = await apiFetch<any>(`/admin/proposals/${id}`, {
                method: "PATCH",
                body: JSON.stringify({ status: newStatus })
            });
            if (!res.data) {
                throw new Error("Failed to save changes");
            }
            fetchAnalytics();
        } catch (err) {
            console.error("Failed to update status on server", err);
            setProposals(originalProposals);
            alert("Failed to update status. Please try again.");
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high":
                return "bg-rose-50 text-rose-700 border-rose-255";
            case "low":
                return "bg-slate-50 text-slate-700 border-slate-200/80";
            default:
                return "bg-blue-50 text-blue-700 border-blue-200/80";
        }
    };

    const getStatusColor = (statusStr: string) => {
        switch (statusStr) {
            case "booked":
            case "completed":
            case "approved":
                return "bg-emerald-50 text-emerald-800 border-emerald-200";
            case "cancelled":
                return "bg-rose-50 text-rose-800 border-rose-200";
            case "expired":
                return "bg-amber-50 text-amber-800 border-amber-200";
            case "viewed":
            case "sent":
                return "bg-sky-50 text-sky-800 border-sky-200";
            case "revision_requested":
                return "bg-purple-50 text-purple-800 border-purple-200";
            default:
                return "bg-slate-100 text-slate-800 border-slate-200";
        }
    };

    return (
        <div className="p-8 pb-20 w-full min-h-screen bg-slate-50/50 text-slate-900 font-sans">
            
            {/* Header section with Brand Accents */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-8 pb-6 border-b border-slate-200/80">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-[#0B3D91]/10 text-[#0B3D91] rounded-xl border border-[#0B3D91]/20 shadow-sm">
                            <FileText className="w-6 h-6" />
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                            Customize Bookings Workspace
                        </h1>
                    </div>
                    <p className="text-slate-500 mt-2 text-sm max-w-2xl font-medium">
                        Manage private custom travel bookings, revision versions, customer tracking, and conversion pipelines.
                    </p>
                </div>
                <div className="flex items-center gap-3 self-start lg:self-center">
                    <div className="flex bg-white rounded-xl p-1 border border-slate-200 shadow-sm">
                        <button 
                            onClick={() => setViewMode("kanban")}
                            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                                viewMode === "kanban" 
                                    ? "bg-[#0B3D91] text-white shadow-md shadow-[#0B3D91]/20" 
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                            }`}
                        >
                            <KanbanSquare size={14} className="shrink-0" /> Board View
                        </button>
                        <button 
                            onClick={() => setViewMode("table")}
                            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                                viewMode === "table" 
                                    ? "bg-[#0B3D91] text-white shadow-md shadow-[#0B3D91]/20" 
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                            }`}
                        >
                            <Table size={14} className="shrink-0" /> Table View
                        </button>
                    </div>
                    
                    <Link href="/admin/proposals/create">
                        <button className="bg-[#0B3D91] hover:bg-[#093275] transition-all transform hover:-translate-y-0.5 text-white text-sm px-5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(11,61,145,0.25)] flex items-center gap-2 font-semibold whitespace-nowrap">
                            <Plus size={16} className="shrink-0" /> Customize Booking
                        </button>
                    </Link>
                </div>
            </div>

            {/* Premium Analytics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
                {/* Total Inquiries */}
                <div className="group relative bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-600 to-[#0B3D91]"></div>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Total Inquiries</span>
                            <div className="text-3xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left">
                                {analytics.total_bookings}
                            </div>
                        </div>
                        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl transition-all duration-300 group-hover:bg-[#0B3D91] group-hover:text-white group-hover:rotate-6">
                            <FileText size={18} />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">Proposals generated</span>
                        <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold">Active</span>
                    </div>
                </div>

                {/* Pending Approval */}
                <div className="group relative bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#F5A623] to-[#d18815]"></div>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Pending Approval</span>
                            <div className="text-3xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left">
                                {analytics.pending_approval}
                            </div>
                        </div>
                        <div className="p-2.5 bg-amber-50 text-[#F5A623] rounded-xl transition-all duration-300 group-hover:bg-[#F5A623] group-hover:text-white group-hover:rotate-6">
                            <Clock size={18} />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">Needs review / follow-up</span>
                        <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full font-bold">Pending</span>
                    </div>
                </div>

                {/* Conversion Rate */}
                <div className="group relative bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-400 to-teal-600"></div>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Conversion Rate</span>
                            <div className="text-3xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left">
                                {analytics.conversion_rate}%
                            </div>
                        </div>
                        <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl transition-all duration-300 group-hover:bg-emerald-500 group-hover:text-white group-hover:rotate-6">
                            <TrendingUp size={18} />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">{analytics.booked_today} booked today</span>
                        <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">Target 15%</span>
                    </div>
                </div>

                {/* Avg Proposal Value */}
                <div className="group relative bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-400 to-purple-600"></div>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Avg Proposal Value</span>
                            <div className="text-2xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left">
                                QAR {Number(analytics.average_proposal_value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                        </div>
                        <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-6">
                            <DollarSign size={18} />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">{analytics.viewed_today} views today</span>
                        <span className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-bold">Value</span>
                    </div>
                </div>

                {/* Top Consultant */}
                <div className="group relative bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-400 to-pink-600"></div>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Top Consultant</span>
                            <div className="text-2xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left truncate max-w-[150px]">
                                {analytics.top_consultant || "N/A"}
                            </div>
                        </div>
                        <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl transition-all duration-300 group-hover:bg-purple-500 group-hover:text-white group-hover:rotate-6">
                            <UserCheck size={18} />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">Destination: {analytics.most_popular_destination || "N/A"}</span>
                        <span className="text-[10px] text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full font-bold">Leader</span>
                    </div>
                </div>
            </div>

            {/* Secondary Analytics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-slate-100/50 p-4 rounded-xl border border-slate-200/80">
                <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Pending Follow Ups:</span> {analytics.pending_follow_ups} proposals
                </div>
                <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Upcoming Trips Scheduled:</span> {analytics.upcoming_travel} departures
                </div>
                <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Hot Destination:</span> {analytics.most_popular_destination}
                </div>
                <div className="text-xs text-slate-600 text-right">
                    <span className="font-semibold text-slate-800">Assigned Workspace:</span> {user?.name || "Travel Admin"}
                </div>
            </div>

            {/* Filter Panel */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <Search size={16} />
                        </span>
                        <input
                            type="text"
                            placeholder="Search by customer name, email, destination..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none text-slate-950 placeholder:text-slate-400 transition"
                        />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 font-semibold focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none cursor-pointer hover:bg-slate-50 transition"
                        >
                            <option value="">All Statuses</option>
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

                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 font-semibold focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] outline-none cursor-pointer hover:bg-slate-50 transition"
                        >
                            <option value="">All Priorities</option>
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>

                        <button 
                            type="submit" 
                            className="px-5 py-2.5 bg-[#0B3D91] hover:bg-[#093275] text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-[#0B3D91]/10 flex items-center gap-2"
                        >
                            <RefreshCw size={12} className="animate-spin" style={{ animationDuration: "3s" }} /> Apply Filters
                        </button>
                    </div>
                </form>
            </div>

            {/* Main Content Area */}
            {loading ? (
                <div className="flex flex-col items-center justify-center p-24 bg-white rounded-3xl border border-slate-200/80 shadow-md">
                    <div className="w-10 h-10 rounded-full border-4 border-[#0B3D91] border-t-transparent animate-spin mb-4"></div>
                    <p className="text-slate-500 font-semibold animate-pulse text-sm">Retrieving customize bookings...</p>
                </div>
            ) : viewMode === "kanban" ? (
                
                /* Kanban Board View */
                <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-300">
                    {KANBAN_COLUMNS.map((column) => {
                        const columnProposals = proposals.filter(p => p.status === column.id);
                        
                        return (
                            <div 
                                key={column.id}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => handleDrop(e, column.id)}
                                className={`flex-shrink-0 w-80 p-4 rounded-2xl border ${column.bg} transition-all min-h-[60vh] flex flex-col`}
                            >
                                {/* Column Header */}
                                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/60">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-extrabold text-slate-800">{column.label}</span>
                                        <span className="px-2 py-0.5 text-[10px] font-bold bg-white text-slate-600 border border-slate-200 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                            {columnProposals.length}
                                        </span>
                                    </div>
                                    <Tag className="w-3.5 h-3.5 text-slate-400" />
                                </div>

                                {/* Cards Stack */}
                                <div className="space-y-3 flex-1 overflow-y-auto">
                                    {columnProposals.length === 0 ? (
                                        <div className="flex items-center justify-center h-20 border border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-semibold">
                                            Drag cards here
                                        </div>
                                    ) : (
                                        columnProposals.map((proposal) => (
                                            <div
                                                key={proposal.id}
                                                draggable
                                                onDragStart={(e) => handleDragStart(e, proposal.id)}
                                                className="bg-white p-4.5 rounded-xl border border-slate-200 shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-md transition-all cursor-grab active:cursor-grabbing space-y-3.5 relative group"
                                            >
                                                {/* Header & Priority Badge */}
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="text-xs font-bold text-slate-400">
                                                        #{proposal.id}
                                                    </div>
                                                    <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getPriorityColor(proposal.priority)}`}>
                                                        {proposal.priority.toUpperCase()}
                                                    </div>
                                                </div>

                                                {/* Customer Name */}
                                                <div>
                                                    <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0B3D91] transition">
                                                        {proposal.customer_name}
                                                    </h4>
                                                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                                                        {proposal.customer_email}
                                                    </div>
                                                </div>

                                                {/* Details Section (Shaded container block for clear division) */}
                                                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 space-y-1.5 text-xs text-slate-700">
                                                    {/* Destination */}
                                                    <div className="flex items-center gap-1.5">
                                                        <MapPin size={12} className="text-[#0B3D91] shrink-0" />
                                                        <span className="font-semibold text-slate-800 truncate">
                                                            {proposal.destination || proposal.tour_package?.country?.name || "Doha, Qatar"}
                                                        </span>
                                                    </div>
                                                    {/* Date */}
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar size={12} className="text-[#F5A623] shrink-0" />
                                                        <span>
                                                            {proposal.booking_date 
                                                                ? new Date(proposal.booking_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) 
                                                                : "TBD"}
                                                        </span>
                                                    </div>
                                                    {/* Budget */}
                                                    <div className="flex items-center gap-1.5">
                                                        <DollarSign size={12} className="text-emerald-500 shrink-0" />
                                                        <span className="font-bold text-slate-950">
                                                            QAR {(proposal.budget || proposal.tour_package?.price || 0).toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Footer: Consultant avatar and actions */}
                                                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] text-slate-400">
                                                    <div className="flex items-center gap-1.5">
                                                        <div className="w-5 h-5 rounded-full bg-[#0B3D91]/10 border border-[#0B3D91]/20 flex items-center justify-center font-bold text-[#0B3D91] text-[9px] shrink-0">
                                                            {proposal.consultant?.name ? proposal.consultant.name.substring(0,2).toUpperCase() : "AD"}
                                                        </div>
                                                        <span className="font-medium text-slate-600 truncate max-w-[80px]">
                                                            {proposal.consultant?.name || "Unassigned"}
                                                        </span>
                                                    </div>
                                                    <div className="text-[9px] text-slate-400 font-medium">
                                                        V{proposal.version}
                                                    </div>
                                                </div>

                                                {/* Hover Action Panel overlay */}
                                                <div className="absolute inset-x-0 bottom-0 bg-slate-50/95 border-t border-slate-200 px-3 py-2 flex justify-between items-center rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button 
                                                        onClick={() => handleCopyLink(proposal.secure_token)}
                                                        className="text-[10px] font-bold text-slate-700 hover:text-[#0B3D91] flex items-center gap-1"
                                                    >
                                                        <Copy size={11} /> Copy
                                                    </button>
                                                    <Link href={`/admin/proposals/workspace/${proposal.id}`} className="text-[10px] font-bold text-[#0B3D91] hover:underline flex items-center gap-1">
                                                        <Edit size={11} /> Workspace
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(proposal.id)}
                                                        className="text-[10px] font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1"
                                                    >
                                                        <Trash2 size={11} /> Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                
                /* List/Table View */
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden mb-6">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100 text-left">
                            <thead>
                                <tr className="bg-slate-50/80">
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Ref</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Proposal Details</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Budget / Price</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Views / DL</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Priority</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-800 tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-100">
                                {proposals.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="p-16 text-center text-slate-400 font-semibold">
                                            No customize bookings match the filter criteria.
                                        </td>
                                    </tr>
                                ) : (
                                    proposals.map((proposal) => (
                                        <tr key={proposal.id} className="hover:bg-slate-50/30 transition group">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-extrabold text-[#0B3D91]">
                                                #{proposal.id}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-extrabold text-slate-900">{proposal.customer_name}</div>
                                                <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                                    <Mail className="w-3 h-3 text-slate-400" /> {proposal.customer_email}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-semibold text-slate-900 truncate max-w-[240px]">
                                                    {proposal.destination || proposal.tour_package?.name || "Doha Custom Tour"}
                                                </div>
                                                <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                                                    <GitBranch className="w-3 h-3 text-[#F5A623]" /> Version {proposal.version} {proposal.is_active ? '(Latest)' : '(Archived)'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-bold text-slate-950">QAR {(proposal.budget || proposal.tour_package?.price || 0).toLocaleString()}</div>
                                                <div className="text-[10px] text-slate-400 mt-0.5">Valid until: {proposal.valid_until ? new Date(proposal.valid_until).toLocaleDateString() : "No Limit"}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex items-center gap-1 px-2.5 py-1 bg-[#0B3D91]/5 text-[#0B3D91] rounded-lg border border-[#0B3D91]/10 text-xs">
                                                        <Eye className="w-3 h-3" /> {proposal.views_count}
                                                    </span>
                                                    <span className="flex items-center gap-1 px-2.5 py-1 bg-[#F5A623]/5 text-[#F5A623] rounded-lg border border-[#F5A623]/10 text-xs">
                                                        <Download className="w-3 h-3" /> {proposal.downloads_count}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getPriorityColor(proposal.priority)}`}>
                                                    {proposal.priority.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(proposal.status)}`}>
                                                    {proposal.status.toUpperCase().replace("_", " ")}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-xs space-x-1.5">
                                                <button
                                                    onClick={() => handleCopyLink(proposal.secure_token)}
                                                    className="text-xs font-bold bg-white border border-slate-200 text-slate-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition shadow-sm"
                                                    title="Copy Client Proposal URL"
                                                >
                                                    <Copy className="w-3.5 h-3.5 inline mr-1 text-[#0B3D91]" /> Link
                                                </button>
                                                
                                                <a 
                                                    href={`/proposal/${proposal.secure_token}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-xs font-bold bg-white border border-slate-200 text-slate-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 inline-flex items-center transition shadow-sm"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5 inline mr-1 text-[#F5A623]" /> Preview
                                                </a>

                                                <Link href={`/admin/proposals/workspace/${proposal.id}`}>
                                                    <button className="text-xs font-bold bg-white border border-slate-200 text-[#0B3D91] px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition shadow-sm">
                                                        <Edit className="w-3.5 h-3.5 inline mr-1" /> Workspace
                                                    </button>
                                                </Link>

                                                {proposal.is_active && (
                                                    <button
                                                        onClick={() => handleRevise(proposal.id)}
                                                        className="text-xs font-bold bg-white border border-slate-200 text-amber-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition shadow-sm"
                                                        title="Revise Proposal (Creates Increment Version)"
                                                    >
                                                        <GitBranch className="w-3.5 h-3.5 inline mr-1" /> Revise
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => handleDelete(proposal.id)}
                                                    className="text-xs font-bold bg-white border border-slate-200 text-rose-600 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 transition shadow-sm"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
