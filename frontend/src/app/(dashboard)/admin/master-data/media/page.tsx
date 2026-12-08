"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { ImageIcon } from "lucide-react";

type Media = {
    id: number;
    file_name: string;
    original_url: string;
    mime_type: string;
    size: number;
    created_at: string;
};

export default function MediaLibraryPage() {
    const [mediaItems, setMediaItems] = useState<Media[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMedia();
    }, []);

    const fetchMedia = async () => {
        setLoading(true);
        try {
            const res = await apiFetch<{ data: { data: Media[] } }>("/admin/media");
            setMediaItems(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteMedia = async (id: number) => {
        if (!confirm("Are you sure you want to delete this media file?")) return;
        try {
            await apiFetch(`/admin/media/${id}`, { method: "DELETE" });
            fetchMedia();
        } catch (error) {
            console.error(error);
        }
    };

    const formatSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <div className="flex items-center gap-3">
                        <ImageIcon className="w-8 h-8 shrink-0 text-[var(--color-primary-600)]" />
                        <h1 className="admin-page-title">Media Library</h1>
                    </div>
                    <p className="admin-page-subtitle">Manage unified system assets.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                {loading ? (
                    <div className="col-span-full admin-section">
                        <div className="admin-section-body text-center py-10 text-[var(--color-gray-600)] animate-pulse">
                            Loading media...
                        </div>
                    </div>
                ) : mediaItems.length === 0 ? (
                    <div className="col-span-full admin-section">
                        <div className="admin-section-body text-center py-10 text-[var(--color-gray-600)]">
                            No media files found.
                        </div>
                    </div>
                ) : (
                    mediaItems.map((item) => (
                        <div key={item.id} className="admin-section overflow-hidden group hover:shadow-lg transition-shadow">
                            <div className="aspect-square bg-[var(--color-gray-100)] w-full border-b border-[var(--color-gray-200)]">
                                {item.mime_type.startsWith('image/') ? (
                                    <img src={item.original_url} alt={item.file_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <span className="text-xs font-mono uppercase bg-[var(--color-primary-50)] text-[var(--color-primary-700)] px-3 py-1 rounded-full border border-[var(--color-primary-200)]">
                                            {item.mime_type.split('/')[1] || 'FILE'}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="p-3">
                                <p className="text-sm text-[var(--color-gray-800)] truncate font-medium" title={item.file_name}>
                                    {item.file_name}
                                </p>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-xs text-[var(--color-gray-600)]">{formatSize(item.size)}</span>
                                    <button
                                        onClick={() => deleteMedia(item.id)}
                                        className="text-[var(--color-error)] hover:opacity-80 text-xs transition-colors font-medium"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
