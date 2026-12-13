// Réglages de la landing. On les change sans toucher au code.

export type Editeur = {
  raisonSociale: string | null;
  adresse: string | null;
  siren: string | null;
  directeurPublication: string | null;
  hebergeur: string | null;
};

export const config = {
  nom: "Bebop 360", // Nom de travail, non validé. Jamais écrit en dur ailleurs.
  // Pastille « Bientôt » sur chaque fonction dont l'état est "bientot".
  // Garder à true jusqu'au lancement : présenter comme disponible une fonction qui n'existe pas
  // peut être une pratique commerciale trompeuse (Code de la consommation, L121-2).
  // Quand une fonction est livrée, passer SON état à "v1" dans content/modules.ts.
  afficherBientot: true as boolean,
  siteUrl: null as string | null, // Domaine inconnu : null = noindex + robots "Disallow: /"
  urlAppli: null as string | null, // null = bouton « Se connecter » masqué
  urlAgence: null as string | null, // null = lien « Recevoir plus de demandes » masqué
  emailContact: null as string | null, // Repli du formulaire et mention RGPD
  formEndpoint: (process.env.NEXT_PUBLIC_FORM_ENDPOINT || null) as string | null,
  dureeDemoMinutes: 20 as number | null, // null = la durée n'est pas écrite
  editeur: {
    raisonSociale: null,
    adresse: null,
    siren: null,
    directeurPublication: null,
    hebergeur: null,
  } as Editeur,
  photoTerrain: null as string | null, // Photo réelle sous licence pour S10, absente au départ
  showroomComparateur: null as null | { avant: string; apres: string }, // Images avant / après réelles : pas de comparateur
  // Liaison avec ChatGPT : annoncée seulement après un essai réel consigné sur la recette
  // (spec du livrable 5). false = la page ne nomme que Claude.
  chatgptEssaye: false as boolean,
} as const;

// Nom des IA à relier, écrit partout où les textes disent {assistantsExternes}.
export const assistantsExternes = config.chatgptEssaye ? "Claude ou ChatGPT" : "Claude";
