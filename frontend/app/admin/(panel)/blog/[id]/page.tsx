"use client";

import { useParams } from "next/navigation";
import { BlogEditor } from "@/components/cms/blog/BlogEditor";

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params?.id);
  if (!Number.isFinite(id) || id <= 0) {
    return <p className="text-sm text-red-700">სტატია ვერ მოიძებნა</p>;
  }
  return <BlogEditor postId={id} />;
}
