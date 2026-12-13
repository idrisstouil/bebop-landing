// Types partagés du contenu.

export type Etat = "v1" | "bientot";

/** Nom d'icône Lucide, en kebab-case (voir src/components/landing/Icon.tsx). */
export type IconName =
  | "square-kanban" | "mic" | "scan-eye" | "star" | "sparkles" | "route"
  | "messages-square" | "file-pen-line" | "shield-check" | "message-square"
  | "inbox" | "list-checks" | "phone" | "folder-open" | "zap" | "percent" | "send"
  | "clock" | "wrench" | "qr-code" | "bell" | "sun" | "hand" | "wifi-off" | "monitor"
  | "lock" | "user-check" | "users" | "shield" | "leaf" | "message-square-text"
  | "hard-hat" | "receipt" | "hand-coins" | "user-round" | "map-pin" | "info"
  | "calendar-days" | "signature" | "camera" | "clipboard-paste" | "tags" | "chart-column" | "calendar-clock"
  | "megaphone" | "search" | "globe" | "filter" | "circle-check";

/** Teintes de l'appli (§ 4.1) : chaque module, chaque étape a la sienne, toujours avec son mot. */
export type Teinte =
  | "ciel" | "bleuet" | "violet" | "soleil" | "rose" | "menthe" | "indigo" | "prune" | "pomme" | "sapin" | "ardoise";

export type Fonction = { texte: string; etat: Etat };

export type Module = {
  id: string;
  groupe: string;
  icone: IconName;
  teinte: Teinte;
  nom: string;
  benefice: string;
  fonctions: Fonction[];
};

/** Un fait d'une rangée « texte + capture ». */
export type Fait = { icone: IconName; titre: string; texte: string; etat?: Etat };

/** Un morceau de texte qui peut porter une pastille « Bientôt ». */
export type Segment = { texte: string; etat?: Etat };

export type Capture = { src: string; alt: string };

export type Faq = {
  question: string;
  reponse: string;
  etat?: Etat;
  /** Phrase sur une fonction à venir, montrée seulement avec sa pastille (config.afficherBientot). */
  suite?: { texte: string; etat: "bientot" };
};

export type Temoignage = {
  nom: string;
  metier: string;
  commune: string;
  citation: string;
  /** Chemin d'une photo réelle fournie avec le témoignage (jamais de banque d'images). */
  photo: string;
  /** Date de l'accord écrit, au format AAAA-MM-JJ. Sans elle, le témoignage n'est pas publié. */
  dateAccord: string;
};

export type LigneTarif = {
  teinte?: Teinte;
  module: Segment[];
  contenu: Segment[];
  comment: string;
  prix: string | null;
  socle?: boolean;
};
