"use client";

import Link from "next/link";
import { useCms } from "@/lib/cms/client";
import {
  Button,
  Card,
  EmptyState,
  ErrorBlock,
  LoadingBlock,
  PageHeader,
  StatusBadge,
  Td,
  Th,
} from "@/components/cms/ui";
import { formatDateTime, type BlogView, type CategoryView } from "@/lib/cms/types";

export default function BlogListPage() {
  const { data, loading, error, reload } = useCms<BlogView[]>("admin/blog");
  const categories = useCms<CategoryView[]>("admin/categories");

  const categoryName = (id: number | null | undefined): string => {
    if (!id) return "—";
    const found = categories.data?.find((category) => category.id === id);
    return found?.translations.ka?.name ?? found?.code ?? `#${id}`;
  };

  return (
    <div>
      <PageHeader
        title="ბლოგი"
        description="სტატიები, კატეგორიები და გამოქვეყნების სტატუსები."
        actions={
          <>
            <Link href="/admin/blog/categories">
              <Button variant="secondary">კატეგორიები</Button>
            </Link>
            <Link href="/admin/blog/new">
              <Button variant="brass">+ ახალი სტატია</Button>
            </Link>
          </>
        }
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          title="სტატიები ვერ მოიძებნა"
          action={
            <Link href="/admin/blog/new">
              <Button>პირველი სტატიის შექმნა</Button>
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>სათაური</Th>
                  <Th>კატეგორია</Th>
                  <Th>გამოქვეყნდა</Th>
                  <Th>სტატუსი</Th>
                  <Th>განახლდა</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((post) => (
                  <tr key={post.id} className="hover:bg-paper/50">
                    <Td className="font-medium text-ink">
                      {post.featured ? <span className="mr-1 text-brass-deep" title="გამორჩეული">★</span> : null}
                      {post.translations.ka?.title ?? "—"}
                    </Td>
                    <Td>{categoryName(post.categoryId)}</Td>
                    <Td className="text-[12px] text-muted">{formatDateTime(post.publishedAt)}</Td>
                    <Td>
                      <StatusBadge status={post.status} />
                    </Td>
                    <Td className="text-[12px] text-muted">{formatDateTime(post.updatedAt)}</Td>
                    <Td className="text-right">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="text-[12px] font-medium text-brass-deep hover:underline"
                      >
                        რედაქტირება →
                      </Link>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
