import { AllModules } from "@/components/landing/AllModules";
import { Assistant } from "@/components/landing/Assistant";
import { Confiance } from "@/components/landing/Confiance";
import { DemoSection } from "@/components/landing/DemoSection";
import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";
import { Affaires, Avis, Devis, Showroom } from "@/components/landing/Fonctionnalites";
import { Demandes } from "@/components/landing/Demandes";
import { Hero } from "@/components/landing/Hero";
import { JsonLd } from "@/components/landing/JsonLd";
import { ModuleBand } from "@/components/landing/ModuleBand";
import { Catalogues, Emails, Fabricant } from "@/components/landing/Nouveautes";
import { Nav } from "@/components/landing/Nav";
import { Parcours } from "@/components/landing/Parcours";
import { Pricing } from "@/components/landing/Pricing";
import { Chantiers } from "@/components/landing/Chantiers";
import { Sav } from "@/components/landing/Sav";
import { Testimonials } from "@/components/landing/Testimonials";

/** La page, dans l'ordre du § 5. */
export default function Page() {
  return (
    <>
      <Nav />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <ModuleBand />
        <Parcours />
        <Assistant />
        <Demandes />
        <Affaires />
        <Devis />
        <Catalogues />
        <Emails />
        <Showroom />
        <Avis />
        <AllModules />
        <Chantiers />
        <Sav />
        <Fabricant />
        <Confiance />
        <Testimonials />
        <Pricing />
        <Faq />
        <DemoSection />
      </main>
      <Footer />
      <JsonLd />
    </>
  );
}
