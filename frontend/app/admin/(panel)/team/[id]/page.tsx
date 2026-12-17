"use client";

import { useParams } from "next/navigation";
import { TeamEditor } from "@/components/cms/team/TeamEditor";

export default function EditTeamMemberPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params?.id);
  if (!Number.isFinite(id) || id <= 0) {
    return <p className="text-sm text-red-700">წევრი ვერ მოიძებნა</p>;
  }
  return <TeamEditor memberId={id} />;
}
