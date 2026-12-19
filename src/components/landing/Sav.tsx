import { t } from "@/lib/contenu";
import { LienService } from "./LienService";
import { CaptureAttendue, Panneau } from "./CaptureAttendue";
import { FeatureRow } from "./FeatureRow";

const s = t.sav;

/** S10b : SAV, bande blanche, teinte Sapin. */
export function Sav() {
  // Remplaçant tant que les captures du SAV manquent : panneau du module (navigateur ; téléphone seul sous 768 px).
  const remplacant = (
    <>
      <Panneau panneau={s.panneau} format="navigateur" className="hidden md:flex" />
      <Panneau panneau={s.panneau} format="telephone" className="mx-auto w-[260px] md:hidden" />
    </>
  );
  return (
    <FeatureRow
      id="sav"
      fond="B"
      teinte="sapin"
      reverse
      titre={s.titre}
      lead={s.lead}
      faits={s.faits}
      aVenir={s.aVenir}
      scene={s.scene}
      apres={<LienService href="/sav-artisan" className="mt-6">{t.liens.sav}</LienService>}
      visuel={
        <CaptureAttendue
          navigateur={s.navigateur}
          telephone={s.telephone}
          navigateurSizes="(min-width: 1280px) 512px, (min-width: 768px) calc(100vw - 48px), 1px"
          remplacant={remplacant}
        />
      }
    />
  );
}
