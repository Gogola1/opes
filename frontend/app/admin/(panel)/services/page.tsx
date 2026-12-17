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
import { formatDateTime, type ServiceView } from "@/lib/cms/types";

export default function ServicesListPage() {
  const { data, loading, error, reload } = useCms<ServiceView[]>("admin/services");

  return (
    <div>
      <PageHeader
        title="სერვისები"
        description="ოთხი მთავარი სერვისი და მათი ბლოკები: აუდიტორია, რას ვთავაზობთ, შედეგი, პროცესი."
        actions={
          <Link href="/admin/services/new">
            <Button variant="brass">+ ახალი სერვისი</Button>
          </Link>
        }
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          title="სერვისები ვერ მოიძებნა"
          action={
            <Link href="/admin/services/new">
              <Button>პირველი სერვისის შექმნა</Button>
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>№</Th>
                  <Th>კოდი</Th>
                  <Th>სათაური (ქართული)</Th>
                  <Th>ბლოკები</Th>
                  <Th>სტატუსი</Th>
                  <Th>განახლდა</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((service) => (
                  <tr key={service.id} className="hover:bg-paper/50">
                    <Td className="font-mono text-[12px] text-muted">{service.number ?? "—"}</Td>
                    <Td className="font-mono text-[12px] text-muted">{service.code}</Td>
                    <Td className="font-medium text-ink">
                      {service.translations.ka?.title ?? service.translations.en?.title ?? "—"}
                    </Td>
                    <Td>{service.items.length}</Td>
                    <Td>
                      <StatusBadge status={service.status} />
                    </Td>
                    <Td className="text-[12px] text-muted">{formatDateTime(service.updatedAt)}</Td>
                    <Td className="text-right">
                      <Link
                        href={`/admin/services/${service.id}`}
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
