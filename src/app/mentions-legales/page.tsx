import type { Metadata } from "next";
import { config } from "@content/config";
import { mentionsLegales } from "@content/legal";
import { typo } from "@/lib/typo";
import { PageLegaleVue } from "@/components/landing/PageLegaleVue";

export const metadata: Metadata = {
  title: typo(`${mentionsLegales.titre} : ${config.nom}`),
  description: typo(mentionsLegales.description),
  ...(config.siteUrl ? { alternates: { canonical: "/mentions-legales" } } : {}),
};

export default function Page() {
  return <PageLegaleVue page={mentionsLegales} />;
}
