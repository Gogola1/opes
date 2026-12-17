"use client";

import { useState } from "react";
import { Redirects } from "@/components/cms/settings/Redirects";
import { SiteSettings } from "@/components/cms/settings/SiteSettings";
import { SocialLinks } from "@/components/cms/settings/SocialLinks";
import { PageHeader, Tabs } from "@/components/cms/ui";

const TABS = [
  { id: "site", label: "კონტაქტი და სახელი" },
  { id: "social", label: "სოციალური ბმულები" },
  { id: "redirects", label: "გადამისამართებები" },
];

export default function SettingsPage() {
  const [tab, setTab] = useState("site");

  return (
    <>
      <PageHeader
        title="პარამეტრები"
        description="საიტის სახელი, კონტაქტი, სოციალური ბმულები და გადამისამართებები."
      />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />
      <div className="pt-5">
        {tab === "site" ? <SiteSettings /> : null}
        {tab === "social" ? <SocialLinks /> : null}
        {tab === "redirects" ? <Redirects /> : null}
      </div>
    </>
  );
}
