"use client";

import { useState } from "react";
import { Card, ErrorBlock, LoadingBlock, PageHeader, Pagination, Td, Th } from "@/components/cms/ui";
import { useCms } from "@/lib/cms/client";
import { formatDateTime, type AuditView, type PageResponse } from "@/lib/cms/types";

const PAGE_SIZE = 50;

export default function AuditPage() {
  const [page, setPage] = useState(0);
  const { data, loading, error, reload } = useCms<PageResponse<AuditView>>(
    `admin/audit?page=${page}&size=${PAGE_SIZE}`,
  );

  return (
    <>
      <PageHeader
        title="ჟურნალი"
        description="ყველა ცვლილება პანელში: ვინ, რა და როდის შეცვალა. მხოლოდ ადმინისტრატორისთვის."
      />

      {loading ? <LoadingBlock /> : null}
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}

      {data ? (
        <div className="space-y-3">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse">
                <thead className="border-b border-line bg-paper/60">
                  <tr>
                    <Th>დრო</Th>
                    <Th>მომხმარებელი</Th>
                    <Th>მოქმედება</Th>
                    <Th>ობიექტი</Th>
                    <Th>დეტალები</Th>
                    <Th>IP</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {data.items.map((entry) => (
                    <tr key={entry.id} className="align-top hover:bg-paper/50">
                      <Td className="whitespace-nowrap text-[12px] text-muted">{formatDateTime(entry.createdAt)}</Td>
                      <Td className="max-w-[180px] truncate text-[12px]">{entry.userEmail ?? "—"}</Td>
                      <Td className="whitespace-nowrap">
                        <span className="rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[11px] text-graphite">
                          {entry.action}
                        </span>
                      </Td>
                      <Td className="whitespace-nowrap text-[12px]">
                        {entry.entityType ?? "—"}
                        {entry.entityId ? <span className="text-muted"> #{entry.entityId}</span> : null}
                      </Td>
                      <Td className="max-w-[280px]">
                        {entry.details ? (
                          <details>
                            <summary className="cursor-pointer truncate text-[12px] text-graphite">
                              {entry.details}
                            </summary>
                            <pre className="mt-1 whitespace-pre-wrap break-all text-[11px] text-muted">
                              {entry.details}
                            </pre>
                          </details>
                        ) : (
                          <span className="text-[12px] text-muted">—</span>
                        )}
                      </Td>
                      <Td className="whitespace-nowrap font-mono text-[11px] text-muted">{entry.ipAddress ?? "—"}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            totalElements={data.totalElements}
            onChange={setPage}
          />
        </div>
      ) : null}
    </>
  );
}
