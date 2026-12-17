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
import { formatDateTime, type TeamView } from "@/lib/cms/types";

export default function TeamListPage() {
  const { data, loading, error, reload } = useCms<TeamView[]>("admin/team");

  return (
    <div>
      <PageHeader
        title="გუნდი"
        description="გუნდის წევრების ბარათები, ბიოგრაფიები და ექსპერტიზა."
        actions={
          <Link href="/admin/team/new">
            <Button variant="brass">+ ახალი წევრი</Button>
          </Link>
        }
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState title="გუნდის წევრები ვერ მოიძებნა" />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>სახელი</Th>
                  <Th>თანამდებობა</Th>
                  <Th>ექსპერტიზა</Th>
                  <Th>სტატუსი</Th>
                  <Th>განახლდა</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((member) => (
                  <tr key={member.id} className="hover:bg-paper/50">
                    <Td className="font-medium text-ink">{member.translations.ka?.name ?? "—"}</Td>
                    <Td>{member.translations.ka?.role ?? "—"}</Td>
                    <Td>{member.expertise.length}</Td>
                    <Td>
                      <StatusBadge status={member.status} />
                    </Td>
                    <Td className="text-[12px] text-muted">{formatDateTime(member.updatedAt)}</Td>
                    <Td className="text-right">
                      <Link
                        href={`/admin/team/${member.id}`}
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
