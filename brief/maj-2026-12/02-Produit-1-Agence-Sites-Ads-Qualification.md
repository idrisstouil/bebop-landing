# Produit 1 — Agence : site web, publicité (Meta + Google) et système de qualification des leads

> Document de passation. Version du 6 décembre 2026.
> L'agence attire les demandes ; tout ce qu'elle génère arrive dans le CRM (produit 2, document 01).
> Réputation, fiche Google, avis et showroom IA sont dans le **CRM**, pas dans l'agence. L'agence les **intègre** sur le site.

---

## 1. Promesse

**Des demandes de chantier qualifiées, pas des clics.** Pour un poseur (menuiserie, PAC, rénovation), l'agence :
1. construit un site qui lui appartient et qui convertit ;
2. lance des campagnes Meta (Facebook / Instagram) et Google localisées ;
3. **qualifie chaque demande** avant qu'elle n'arrive chez l'artisan ;
4. mesure le coût par **chantier signé**, pas seulement par lead.

Test grandeur nature : **Les Fenêtres du Midi** (fenetresmidi.fr, Montpellier) sert de premier client et de vitrine.

---

## 2. Offre et prix

| Brique | Prix | Contenu |
|---|---|---|
| Journée d'installation | 990 € une fois | Audit, collecte, création des comptes, formation |
| Accompagnement mensuel | 249 à 399 €/mois | Site + blog, contenu, rapport et appel mensuel, CRM inclus |
| Création de campagne | 450 € par campagne | Ciblage, annonces, landing page, tracking |
| Suivi des campagnes | inclus jusqu'à 1 000 €/mois de budget pub, puis 15 % du dépassement | Optimisation mensuelle |
| Budget publicitaire | payé directement par l'artisan | — |

Repères concurrents : Obat Booster 129 €/mois (site, logo, domaine, cartes, panneaux, sans pub) ; sites artisans 39–129 €/mois (Simplébo, En2Deux) ; Solocal sur devis ; Habitatpresto (leads partagés payés à l'unité).

---

## 3. Les 5 étapes de l'offre

### Étape 1 — Audit et installation (journée sur place)
- [ ] Audit visibilité : fiche Google, site, avis, position sur « fenêtre + ville »
- [ ] 3 concurrents locaux : note, nombre d'avis, site, publicités (Bibliothèque publicitaire Meta)
- [ ] Collecte : logo, photos de chantiers, gammes et fournisseurs, zone d'intervention, RGE / Qualibat, panier moyen, marge
- [ ] Accès : domaine, site actuel, fiche Google, Business Manager Meta, Google Ads
- [ ] Ouverture du compte CRM, import des contacts
- [ ] Objectifs du trimestre : demandes/mois, RDV, chantiers signés, coût max par chantier
- [ ] Rapport d'audit livré le jour même avec 3 actions prioritaires

### Étape 2 — Site internet
- [ ] Logo et charte simples si absents ; domaine au nom de l'artisan
- [ ] Site vitrine mobile, rapide, téléphone cliquable, formulaire multi-étapes (voir §5)
- [ ] Pages par produit (fenêtres PVC, alu, volets, portes, PAC) et par ville (SEO local)
- [ ] Page réalisations alimentée par les photos de fin de chantier du CRM
- [ ] Blog : 1 article/semaine rédigé par IA, relu
- [ ] Widgets du CRM intégrés : simulateur showroom, avis clients, formulaire → hub de leads
- [ ] Données structurées (LocalBusiness, avis, services) ; pages FAQ et prix indicatifs pour les assistants IA
- [ ] Le site appartient à l'artisan (pas de location bloquante)

### Étape 3 — Publicité
- [ ] **Meta Ads** : campagne « prospects » avec formulaire instantané (Lead Ads) **et** campagne vers landing page ; audiences par rayon autour de la zone, propriétaires de maison, 30–65 ans ; créas avant/après et vidéo chantier
- [ ] **Google Ads** : Search local par produit et par ville (« remplacement fenêtre Montpellier », « pompe à chaleur prix »), extensions d'appel, mots-clés négatifs (emploi, location, DIY, pièces détachées)
- [ ] Landing page par campagne, avec estimateur de prix ou simulateur
- [ ] Tracking : Pixel Meta + **Conversions API** (serveur), conversions Google Ads (formulaire, appel) + **import des conversions hors ligne** (RDV pris, devis signé) depuis le CRM
- [ ] Coût par lead, par lead qualifié, par RDV, par chantier signé dans le CRM
- [ ] Optimisation mensuelle : créas, audiences, mots-clés, zones, budgets

### Étape 4 — Contenu
- [ ] Jusqu'à 3 vidéos courtes/mois (avant/après) à partir des médias envoyés depuis le chantier
- [ ] Posts réseaux sociaux et Google à partir des réalisations
- [ ] Visuels de campagne
- [ ] Print : cartes de visite, panneaux de chantier avec QR code d'avis — V2

### Étape 5 — Suivi
- [ ] Rapport mensuel automatique (demandes, qualifiés, RDV, signés, coût par chantier, avis)
- [ ] Appel mensuel de 30 min ; bouton « noter une demande pour l'appel » dans le CRM
- [ ] Plan d'actions du mois suivant

---

## 4. Tunnel cible et indicateurs

```
Impression → Clic → Lead → Lead qualifié → RDV visite technique → Devis envoyé → Chantier signé → Avis
```

| Indicateur | Définition | Où |
|---|---|---|
| CPL | Budget pub / nombre de leads | CRM (source) |
| Taux de qualification | Leads qualifiés / leads | CRM |
| Délai de 1re réponse | Minutes entre lead et premier contact | CRM (objectif < 5 min) |
| Taux de RDV | RDV / leads qualifiés | CRM |
| Taux de signature | Signés / devis envoyés | CRM |
| **Coût par chantier signé** | Budget pub / chantiers signés | CRM — l'indicateur de vérité |

Les valeurs cibles sont à fixer après 2–3 mois de données réelles (pas de chiffres inventés au départ).

---

## 5. Système de qualification des leads

But : n'envoyer à l'artisan que des demandes réalistes, déjà triées, avec un score.

### 5.1 Capture : formulaire multi-étapes (site, landing, Meta Lead Ads)
Questions courtes, une par écran, boutons plutôt que texte libre :
1. Type de projet : fenêtres / porte d'entrée / volets / baie / PAC / autre
2. Quantité (ex. nombre de fenêtres) ou surface à chauffer
3. Matériau souhaité (PVC, alu, bois) — si menuiserie
4. Délai : < 1 mois / 1–3 mois / 3–6 mois / je me renseigne
5. Propriétaire ou locataire ?
6. Code postal (contrôle de la zone d'intervention)
7. Budget envisagé (fourchettes) — optionnel
8. Intérêt pour les aides (MaPrimeRénov', CEE, TVA réduite) — surtout PAC
9. Photo de la façade (optionnelle → alimente le showroom IA)
10. Nom, téléphone, e-mail, créneau de rappel préféré, consentement RGPD

Sur Meta Lead Ads : formulaire « intention plus élevée » (écran de vérification), 3–5 questions max, le reste au téléphone.

### 5.2 Scoring automatique
| Critère | Points |
|---|---|
| Propriétaire | +20 (locataire → disqualifié sauf accord du propriétaire) |
| Dans la zone d'intervention | +20 (hors zone → disqualifié ou renvoyé) |
| Délai < 1 mois / 1–3 mois / 3–6 mois / renseignement | +25 / +15 / +5 / 0 |
| Quantité significative (ex. ≥ 3 fenêtres ou PAC) | +15 |
| Budget renseigné et cohérent | +10 |
| Photo de façade envoyée | +5 |
| Téléphone vérifié (SMS de code ou appel) | +5 |

Classement : **chaud ≥ 70**, **tiède 40–69**, **froid < 40**, **disqualifié** (hors zone, locataire, budget incohérent, faux numéro). Les seuils sont à ajuster sur données réelles. Plus tard : score enrichi par IA (résumé de la demande, urgence détectée).

### 5.3 Traitement selon le score
| Statut | Action automatique | Action humaine |
|---|---|---|
| Chaud | SMS immédiat « on vous rappelle sous 1 h » + lien de prise de RDV ; notification push à l'artisan | Appel < 1 h, RDV visite technique |
| Tiède | SMS + e-mail avec estimation ou rendu showroom, lien RDV | Appel sous 24 h |
| Froid | Séquence de nurturing (3 messages sur 3 semaines : guide prix, aides, réalisations) | Aucune tant qu'il ne revient pas |
| Disqualifié | Message poli (hors zone / non éligible) | Aucune |

### 5.4 Appel de qualification (script court)
1. Confirmer le projet et la quantité
2. Contraintes : étage, accès, dépose de l'existant, volets intégrés ou non
3. Délai réel et décideur (couple, propriétaire)
4. Budget et connaissance des aides
5. Proposer 2 créneaux de visite technique
6. Noter dans le CRM ; passer le lead à « qualifié » ou « perdu » avec motif

### 5.5 Où vit quoi (technique)
- **Formulaires et landing pages** : sites Next.js de l'agence (gabarit réutilisable par client).
- **Réception, scoring, statuts, séquences SMS/e-mail, RDV** : dans le **CRM** (module 1 Leads). L'agence ne stocke pas de leads ailleurs.
- **Meta Lead Ads** → webhook Meta → API du CRM ; e-mails de plateformes (Habitatpresto…) → adresse de parsing → API du CRM.
- **Conversions remontées** vers Meta (Conversions API) et Google Ads (conversions hors ligne) au passage « RDV pris » et « devis signé », pour que les plateformes optimisent sur les bons leads.

---

## 6. Stack technique de l'agence

- **Sites** : Next.js (SSR/SSG pour le SEO), un gabarit multi-clients avec thèmes ; hébergement Vercel ou serveur propre. Formulaire multi-étapes en composant partagé.
- **Données** : aucune base propre à l'agence ; tout passe par l'API du CRM (leads, avis, réalisations).
- **Contenu IA** : articles, posts, visuels via la passerelle IA du CRM.
- **Outils pub** : Meta Business Manager, Google Ads. Au début, une instance n8n peut automatiser les rapports et le transfert des leads avant que le CRM soit prêt.
- **Existant** : fenetresmidi.fr (site LFM, SEO en cours, page satellite prix-fenetres-montpellier, articles SEO planifiés dans Notion), prototype simulateur fenêtres sur Vercel.

---

## 7. Roadmap agence

| Phase | Contenu |
|---|---|
| Déc. 2026 – janv. 2027 | Tester le tunnel complet sur Les Fenêtres du Midi : landing + Meta Lead Ads + qualification manuelle + suivi dans un CRM simple |
| Févr. – avr. 2027 | Offre commercialisée ; gabarit de site Next.js ; formulaire multi-étapes + scoring dans le CRM MVP ; premiers clients |
| Mai – août 2027 | Conversions hors ligne automatisées, nurturing, simulateur sur les sites, rapport mensuel automatique |
| Dès sept. 2027 | Campagnes co-financées avec fabricants (espace réseau), réceptionniste IA |

---

## 8. Points d'attention

- **RGPD** : consentement explicite dans les formulaires, durée de conservation, droit d'opposition ; pas de revente de leads.
- **Démarchage téléphonique** : rappeler uniquement les personnes qui ont fait une demande ; respecter Bloctel pour toute prospection froide.
- **Promesses** : vendre un processus et des indicateurs, pas un nombre garanti de chantiers (critique récurrente envers Houzz Pro et les plateformes de leads).
- **Propriété** : le site, le domaine et les comptes publicitaires sont au nom de l'artisan.
