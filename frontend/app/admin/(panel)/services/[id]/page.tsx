"use client";

import { useParams } from "next/navigation";
import { ServiceEditor } from "@/components/cms/services/ServiceEditor";

export default function EditServicePage() {
  const params = useParams<{ id: string }>();
  const id = Number(params?.id);
  if (!Number.isFinite(id) || id <= 0) {
    return <p className="text-sm text-red-700">სერვისი ვერ მოიძებნა</p>;
  }
  return <ServiceEditor serviceId={id} />;
}
