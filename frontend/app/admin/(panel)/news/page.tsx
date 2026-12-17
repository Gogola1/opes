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
import { formatDate, type NewsTypeView, type NewsView } from "@/lib/cms/types";

export default function NewsListPage() {
  const { data, loading, error, reload } = useCms<NewsView[]>("admin/news");
  const types = useCms<NewsTypeView[]>("admin/news-types");

  const typeName = (id: number | null | undefined): string => {
    if (!id) return "—";
    const found = types.data?.find((type) => type.id === id);
    return found?.translations.ka?.name ?? found?.code ?? `#${id}`;
  };

  return (
    <div>
      <PageHeader
        title="სიახლეები"
        description="მედია-სიახლეები, ვიდეოები და ტიპები."
        actions={
          <>
            <Link href="/admin/news/types">
              <Button variant="secondary">ტიპები</Button>
            </Link>
            <Link href="/admin/news/new">
              <Button variant="brass">+ ახალი სიახლე</Button>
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
          title="სიახლეები ვერ მოიძებნა"
          action={
            <Link href="/admin/news/new">
              <Button>პირველი სიახლის შექმნა</Button>
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>სათაური</Th>
                  <Th>ტიპი</Th>
                  <Th>თარიღი</Th>
                  <Th>სტატუსი</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-paper/50">
                    <Td className="font-medium text-ink">
                      {item.featured ? <span className="mr-1 text-brass-deep" title="გამორჩეული">★</span> : null}
                      {item.translations.ka?.title ?? "—"}
                    </Td>
                    <Td>{typeName(item.newsTypeId)}</Td>
                    <Td className="text-[12px] text-muted">{formatDate(item.publishedOn)}</Td>
                    <Td>
                      <StatusBadge status={item.status} />
                    </Td>
                    <Td className="text-right">
                      <Link
                        href={`/admin/news/${item.id}`}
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
