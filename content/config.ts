// Réglages de la landing. On les change sans toucher au code.

export type Editeur = {
  raisonSociale: string | null;
  adresse: string | null;
  siret: string | null;
  directeurPublication: string | null;
  hebergeur: string | null;
};

/** Adresse de l'application : la seule constante, utilisée partout. */
export const APP_URL = "https://app.beabop.fr";

/** Liens vers l'application. */
export const appLiens = {
  connexion: `${APP_URL}/connexion`,
  creerCompte: `${APP_URL}/creer-un-compte`,
  conditions: `${APP_URL}/conditions`,
  confidentialite: `${APP_URL}/confidentialite`,
};

/** Boîte de réception de Beabop : contact affiché et lien mailto de secours. */
export const EMAIL_CONTACT = "contact.beabop@gmail.com";

/**
 * Envoi des formulaires par FormSubmit (formsubmit.co), sans serveur ni SMTP.
 * À FAIRE APRÈS L'ACTIVATION : au premier envoi, FormSubmit écrit à contact.beabop@gmail.com ; Idriss clique
 * sur le lien d'activation. FormSubmit donne alors une adresse alias aléatoire. Pour ne plus exposer l'adresse
 * aux robots, mettre l'adresse complète (https://formsubmit.co/<alias>) dans la variable d'environnement
 * NEXT_PUBLIC_FORM_ENDPOINT (sur Vercel : Settings, Environment Variables), puis redéployer.
 * Sans cette variable, l'e-mail en clair ci-dessous est utilisé.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || `https://formsubmit.co/${EMAIL_CONTACT}`;

export const config = {
  nom: "Beabop", // Nom de marque (D121). Jamais écrit en dur ailleurs.
  // Pastille « Bientôt » sur chaque fonction dont l'état est "bientot".
  // Garder à true jusqu'au lancement : présenter comme disponible une fonction qui n'existe pas
  // peut être une pratique commerciale trompeuse (Code de la consommation, L121-2).
  // Quand une fonction est livrée, passer SON état à "v1" dans content/modules.ts.
  afficherBientot: true as boolean,
  siteUrl: "https://beabop.fr" as string | null, // Domaine (D122) ; null = noindex + robots "Disallow: /"
  urlAppli: APP_URL as string | null, // L'appli (D122) ; null = boutons « Se connecter » et « Créer un compte » masqués
  urlAgence: null as string | null, // null = lien « Recevoir plus de demandes » masqué
  emailContact: EMAIL_CONTACT as string | null, // Contact affiché, JSON-LD Organization, mailto de secours
  delaiReponse: "sous un jour ouvré" as string | null, // Page /merci ; null = pas de délai écrit
  dureeDemoMinutes: 20 as number | null, // null = la durée n'est pas écrite
  dureeSiteJours: null as number | null, // Page /leads : null = « Prêt en quelques jours », sans durée chiffrée
  editeur: {
    raisonSociale: null,
    adresse: null,
    siret: null,
    directeurPublication: null,
    hebergeur: null,
  } as Editeur,
  photoTerrain: null as string | null, // Photo réelle sous licence pour S10, absente au départ
  showroomComparateur: null as null | { avant: string; apres: string }, // Images avant / après réelles : pas de comparateur
  // Liaison avec ChatGPT (MCP) : confirmée par Idriss dans la mise à jour v3. false = la page ne nomme que Claude.
  chatgptEssaye: true as boolean,
} as const;

// Nom des IA à relier, écrit partout où les textes disent {assistantsExternes}.
export const assistantsExternes = config.chatgptEssaye ? "Claude ou ChatGPT" : "Claude";
