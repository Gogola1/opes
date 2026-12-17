import type { CmsField } from "@/components/cms/LocaleEditor";
import { formFromTranslations, type FormValues, type TeamView } from "@/lib/cms/types";
import { uid } from "@/components/cms/pages/model";

export const TEAM_FIELDS: CmsField[] = [
  { name: "name", label: "სახელი და გვარი", required: true, full: true },
  { name: "initials", label: "ინიციალები", hint: "მაქს. 4 სიმბოლო", maxLength: 6 },
  { name: "role", label: "თანამდებობა", maxLength: 150 },
  { name: "bio", label: "ბიოგრაფია", type: "textarea", rows: 4, maxLength: 1200 },
  { name: "photoAlt", label: "ფოტოს აღწერა (alt)", maxLength: 255 },
];

export const EXPERTISE_FIELDS: CmsField[] = [
  { name: "text", label: "ექსპერტიზა", required: true, full: true, maxLength: 160 },
];

const TEAM_KEYS = TEAM_FIELDS.map((field) => field.name);
const EXPERTISE_KEYS = EXPERTISE_FIELDS.map((field) => field.name);

export interface EditorExpertise {
  key: string;
  id?: number;
  fields: FormValues;
}

export function teamFormFromView(member: TeamView): FormValues {
  return formFromTranslations(member.translations, TEAM_KEYS);
}

export function expertiseFromView(member: TeamView): EditorExpertise[] {
  return member.expertise.map((row) => ({
    key: uid(),
    id: row.id,
    fields: formFromTranslations(row.translations, EXPERTISE_KEYS),
  }));
}

export function blankTeamForm(): FormValues {
  return formFromTranslations(undefined, TEAM_KEYS);
}

export function newExpertise(): EditorExpertise {
  return { key: uid(), fields: formFromTranslations(undefined, EXPERTISE_KEYS) };
}
