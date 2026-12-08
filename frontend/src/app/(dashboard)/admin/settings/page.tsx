"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { 
    Settings, Save, Mail, Phone, MapPin, 
    Globe, Layout, Share2, AlertCircle, CheckCircle2 
} from "lucide-react";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<"general" | "hero" | "contact">("general");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const [settings, setSettings] = useState({
        contact_email: "",
        contact_phone: "",
        contact_address: "",
        about_us_summary: "",
        hero_title: "",
        hero_subtitle: "",
        hero_image: "",
        social_facebook: "",
        social_twitter: "",
        social_instagram: "",
        social_linkedin: "",
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await apiFetch<any>("/admin/settings");
                // The API returns key-value pairs
                setSettings({
                    contact_email: response.contact_email || "",
                    contact_phone: response.contact_phone || "",
                    contact_address: response.contact_address || "",
                    about_us_summary: response.about_us_summary || "",
                    hero_title: response.hero_title || "",
                    hero_subtitle: response.hero_subtitle || "",
                    hero_image: response.hero_image || "",
                    social_facebook: response.social_facebook || "",
                    social_twitter: response.social_twitter || "",
                    social_instagram: response.social_instagram || "",
                    social_linkedin: response.social_linkedin || "",
                });
            } catch (error: any) {
                setErrorMsg("Failed to load settings: " + (error.message || error));
            } finally {
                setFetching(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMsg("");
        setErrorMsg("");

        try {
            const response = await apiFetch<any>("/admin/settings", {
                method: "PUT",
                body: JSON.stringify(settings),
            });
            setSuccessMsg("Settings updated successfully!");
            if (response.settings) {
                setSettings(response.settings);
            }
        } catch (error: any) {
            setErrorMsg(error.message || "Failed to update settings.");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary-600)] border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="admin-page max-w-5xl">
            {/* Header */}
            <div className="admin-page-header">
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                        <Settings className="h-8 w-8 text-[var(--color-primary-600)] shrink-0" />
                        <h1 className="admin-page-title">Global Settings</h1>
                    </div>
                    <p className="admin-page-subtitle">
                        Manage your company info, contact details, social accounts, and hero slider content.
                    </p>
                </div>
            </div>

            {/* Notification Alerts */}
            {successMsg && (
                <div className="mb-6 flex items-center rounded-lg bg-green-50 p-4 text-green-800 border border-green-200">
                    <CheckCircle2 className="mr-3 h-5 w-5 text-green-500 shrink-0" />
                    <span className="text-sm font-medium">{successMsg}</span>
                </div>
            )}
            {errorMsg && (
                <div className="mb-6 flex items-center rounded-lg bg-red-50 p-4 text-red-800 border border-red-200">
                    <AlertCircle className="mr-3 h-5 w-5 text-red-500 shrink-0" />
                    <span className="text-sm font-medium">{errorMsg}</span>
                </div>
            )}

            {/* Tabs & Form Card */}
            <div className="admin-section overflow-hidden">
                <div className="admin-section-header">
                    <nav className="flex flex-wrap gap-2" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab("general")}
                            className={`admin-tab flex items-center ${activeTab === "general" ? "admin-tab--active" : ""}`}
                        >
                            <Globe className="mr-2 h-4 w-4" />
                            General
                        </button>
                        <button
                            onClick={() => setActiveTab("hero")}
                            className={`admin-tab flex items-center ${activeTab === "hero" ? "admin-tab--active" : ""}`}
                        >
                            <Layout className="mr-2 h-4 w-4" />
                            Hero Header
                        </button>
                        <button
                            onClick={() => setActiveTab("contact")}
                            className={`admin-tab flex items-center ${activeTab === "contact" ? "admin-tab--active" : ""}`}
                        >
                            <Share2 className="mr-2 h-4 w-4" />
                            Contact & Social
                        </button>
                    </nav>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Tab 1: General Settings */}
                    {activeTab === "general" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium leading-6 text-gray-900">About Us / Footer Summary</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    This summary appears under the logo in the site footer columns.
                                </p>
                                <div className="mt-4">
                                    <textarea
                                        rows={4}
                                        name="about_us_summary"
                                        id="about_us_summary"
                                        value={settings.about_us_summary}
                                        onChange={handleChange}
                                        className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                        placeholder="Curating uncompromising luxury travel experiences..."
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Hero Slider Settings */}
                    {activeTab === "hero" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium leading-6 text-gray-900">Homepage Hero Slide</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Configure the main slider title, secondary description, and backdrop cover image.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:grid-cols-6 sm:col-span-6">
                                    <label htmlFor="hero_title" className="block text-sm font-medium text-gray-700">
                                        Hero Title
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="hero_title"
                                            id="hero_title"
                                            value={settings.hero_title}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="hero_subtitle" className="block text-sm font-medium text-gray-700">
                                        Hero Subtitle / Description
                                    </label>
                                    <div className="mt-1">
                                        <textarea
                                            rows={3}
                                            name="hero_subtitle"
                                            id="hero_subtitle"
                                            value={settings.hero_subtitle}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="hero_image" className="block text-sm font-medium text-gray-700">
                                        Hero Image URL
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="url"
                                            name="hero_image"
                                            id="hero_image"
                                            value={settings.hero_image}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                    {settings.hero_image && (
                                        <div className="mt-4 relative rounded-lg overflow-hidden border border-gray-200 aspect-[21/9]">
                                            <img 
                                                src={settings.hero_image} 
                                                alt="Hero Preview" 
                                                className="w-full h-full object-cover"
                                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 3: Contact & Social */}
                    {activeTab === "contact" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium leading-6 text-gray-900">Contact & Social Networks</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage phone numbers, email addresses, visual map office settings, and links.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:col-span-3">
                                    <label htmlFor="contact_email" className="block text-sm font-medium text-gray-700 flex items-center">
                                        <Mail className="mr-2 h-4 w-4 text-gray-500" />
                                        Concierge Email Address
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="email"
                                            name="contact_email"
                                            id="contact_email"
                                            value={settings.contact_email}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="contact_phone" className="block text-sm font-medium text-gray-700 flex items-center">
                                        <Phone className="mr-2 h-4 w-4 text-gray-500" />
                                        Primary Phone Number
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="contact_phone"
                                            id="contact_phone"
                                            value={settings.contact_phone}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="contact_address" className="block text-sm font-medium text-gray-700 flex items-center">
                                        <MapPin className="mr-2 h-4 w-4 text-gray-500" />
                                        Physical Office Address
                                    </label>
                                    <div className="mt-1">
                                        <textarea
                                            rows={3}
                                            name="contact_address"
                                            id="contact_address"
                                            value={settings.contact_address}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="social_facebook" className="block text-sm font-medium text-gray-700">
                                        Facebook Link
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="social_facebook"
                                            id="social_facebook"
                                            value={settings.social_facebook}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="social_twitter" className="block text-sm font-medium text-gray-700">
                                        Twitter / X Link
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="social_twitter"
                                            id="social_twitter"
                                            value={settings.social_twitter}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="social_instagram" className="block text-sm font-medium text-gray-700">
                                        Instagram Link
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="social_instagram"
                                            id="social_instagram"
                                            value={settings.social_instagram}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="social_linkedin" className="block text-sm font-medium text-gray-700">
                                        LinkedIn Link
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="social_linkedin"
                                            id="social_linkedin"
                                            value={settings.social_linkedin}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-[var(--color-primary-600)] focus:outline-none focus:ring-[var(--color-primary-600)] sm:text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit Bar */}
                    <div className="border-t border-gray-200 pt-6 flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="admin-btn-primary inline-flex justify-center items-center py-2 px-6 text-sm disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            ) : (
                                <Save className="mr-2 h-4 w-4" />
                            )}
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
