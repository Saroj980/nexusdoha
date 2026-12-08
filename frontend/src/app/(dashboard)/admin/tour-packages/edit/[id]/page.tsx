"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "@/lib/api";
import TourPackageWizard from "@/components/dashboard/TourPackages/wizard/TourPackageWizard";

export default function EditTourPackagePage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    apiFetch<any>(`/admin/tour-packages/${id}`)
      .then(res => setInitialData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary-600)] border-t-transparent" />
      </div>
    );
  }

  if (!initialData) {
    return <div className="text-center py-20 text-[var(--color-error)]">Package not found</div>;
  }

  return <TourPackageWizard packageId={Number(id)} initialData={initialData} />;
}
