import { config } from "@content/config";
import { mentionsLegales } from "@content/legal";
import { metaPage } from "@/lib/seo";
import { PageLegaleVue } from "@/components/landing/PageLegaleVue";

export const metadata = metaPage({
  titre: `${mentionsLegales.titre} : ${config.nom}`,
  description: mentionsLegales.description,
  chemin: "/mentions-legales",
});

export default function Page() {
  return <PageLegaleVue page={mentionsLegales} />;
}
