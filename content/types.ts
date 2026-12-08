// Types partagés du contenu.

export type Etat = "v1" | "bientot";

/** Nom d'icône Lucide, en kebab-case (voir src/components/landing/Icon.tsx). */
export type IconName =
  | "square-kanban" | "mic" | "scan-eye" | "star" | "sparkles" | "route"
  | "messages-square" | "file-pen-line" | "shield-check" | "message-square"
  | "inbox" | "list-checks" | "phone" | "folder-open" | "zap" | "percent" | "send"
  | "clock" | "wrench" | "qr-code" | "bell" | "sun" | "hand" | "wifi-off" | "monitor"
  | "lock" | "user-check" | "users" | "shield" | "leaf" | "message-square-text"
  | "hard-hat" | "receipt" | "hand-coins" | "user-round" | "map-pin" | "info";

export type Fonction = { texte: string; etat: Etat };

export type Module = {
  id: string;
  groupe: string;
  icone: IconName;
  nom: string;
  benefice: string;
  fonctions: Fonction[];
};

/** Un fait d'une rangée « texte + capture ». */
export type Fait = { icone: IconName; titre: string; texte: string; etat?: Etat };

/** Un morceau de texte qui peut porter une pastille « Bientôt ». */
export type Segment = { texte: string; etat?: Etat };

export type Capture = { src: string; alt: string };

export type Faq = { question: string; reponse: string; etat?: Etat };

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
  module: Segment[];
  contenu: Segment[];
  comment: string;
  prix: string | null;
  socle?: boolean;
};
