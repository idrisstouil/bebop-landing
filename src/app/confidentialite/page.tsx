import type { Metadata } from "next";
import { config } from "@content/config";
import { confidentialite } from "@content/legal";
import { typo } from "@/lib/typo";
import { PageLegaleVue } from "@/components/landing/PageLegaleVue";

export const metadata: Metadata = {
  title: typo(`${confidentialite.titre} : ${config.nom}`),
  description: typo(confidentialite.description),
  ...(config.siteUrl ? { alternates: { canonical: "/confidentialite" } } : {}),
};

export default function Page() {
  return <PageLegaleVue page={confidentialite} />;
}
