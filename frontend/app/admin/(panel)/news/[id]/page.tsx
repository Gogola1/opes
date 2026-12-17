"use client";

import { useParams } from "next/navigation";
import { NewsEditor } from "@/components/cms/news/NewsEditor";

export default function EditNewsPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params?.id);
  if (!Number.isFinite(id) || id <= 0) {
    return <p className="text-sm text-red-700">სიახლე ვერ მოიძებნა</p>;
  }
  return <NewsEditor itemId={id} />;
}
