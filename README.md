# CIAD — Site officiel

Site institutionnel de la **Coalition des Ingénieurs Africains pour le Développement**.

> « Éveiller les consciences, bâtir l'avenir de l'Afrique. »

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — charte graphique définie en tokens dans `src/app/globals.css`
- **Resend** — envoi par email des formulaires d'adhésion et de contact
- Polices **Montserrat** (titres) et **Inter** (texte courant), auto-hébergées par `next/font`

## Démarrer

```bash
npm install
cp .env.example .env.local   # renseigner RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

Autres commandes : `npm run build`, `npm start`, `npm run typecheck`, `npm run lint`.

## Charte graphique

Les couleurs officielles sont déclarées une seule fois, dans le bloc `@theme` de
[`src/app/globals.css`](src/app/globals.css). Toute modification s'y fait et se propage à
l'ensemble du site.

| Rôle | Token | Valeur |
| --- | --- | --- |
| Vert CIAD principal | `--color-ciad-700` | `#0f5a30` |
| Vert foncé (bandeaux, pied de page) | `--color-ciad-900` / `--color-ciad-950` | `#073019` / `#04220f` |
| Or CIAD (accents, boutons) | `--color-or-500` | `#d9ab2b` |
| Vert feuille (développement durable) | `--color-feuille` | `#4caf50` |
| Fond ivoire | `--color-ivoire-50` | `#fdfcf9` |
| Texte courant | `--color-encre` | `#16241c` |

Utilisation dans les composants : `bg-ciad-900`, `text-or-500`, `border-ivoire-200`,
`font-titre`, `font-corps`…

## Logo

Le logo officiel **n'est pas versionné**. Déposez-le dans `public/` sous le nom
`logo-ciad.svg` (ou `.png` / `.webp`) : il est détecté automatiquement au démarrage et
remplace le monogramme SVG de repli. Voir [`public/README.md`](public/README.md).

## Favicon et icônes

Trois formats sont livrés dans `src/app/`, déclarés automatiquement par Next.js :
`icon.svg` (onglets modernes), `favicon.ico` (32 px, navigateurs anciens) et
`apple-icon.png` (180 px, écran d'accueil iOS). Le motif reprend le continent
africain en or sur la tuile vert CIAD.

Pour les regénérer après modification de `icon.svg`, rasterisez le SVG en 32 px
(`favicon.ico`) et 180 px (`apple-icon.png`).

## Contenu éditorial

Tous les textes du site (vision, mission, valeurs, domaines, activités, publications,
types d'adhésion, coordonnées) sont centralisés dans
[`src/data/contenu.ts`](src/data/contenu.ts). Aucun texte n'est écrit en dur dans les
composants : modifier ce fichier suffit à mettre le site à jour.

⚠️ Les **indicateurs chiffrés** de la page d'accueil (`indicateurs` dans `contenu.ts`)
proviennent de la maquette de communication et doivent être validés par la direction
avant la mise en ligne.

## Formulaires

Les formulaires d'adhésion (`/adherer`) et de contact (`/contact`) postent vers
`POST /api/formulaire`, qui envoie un email récapitulatif via Resend.

| Variable | Rôle |
| --- | --- |
| `RESEND_API_KEY` | Clé API Resend. **Sans elle, le formulaire répond OK et journalise la demande dans la console au lieu de l'envoyer** (pratique en développement). |
| `CIAD_MAIL_FROM` | Expéditeur, sur un domaine vérifié dans Resend |
| `CIAD_MAIL_TO` | Destinataire des demandes (par défaut `info@ciad-africa.org`) |
| `NEXT_PUBLIC_SITE_URL` | URL publique, utilisée par le sitemap et les métadonnées Open Graph |

Protections en place : champ-piège anti-robots, validation serveur des champs
obligatoires et du format email, longueur limitée à 4 000 caractères, échappement HTML
avant insertion dans l'email.

## Responsive et accessibilité

Le site a été vérifié sur navigateur réel à 320, 375, 414, 768, 1024, 1280 et
1536 px, sur l'ensemble des pages : aucun défilement horizontal, aucun élément
hors cadre, toutes les cibles tactiles au minimum 24 × 24 px (WCAG 2.5.8).

Autres points : navigation clavier avec lien d'évitement, `aria-expanded` sur les
menus déroulants, fermeture par `Échap` et clic extérieur, fil d'Ariane sur les
pages intérieures, `aria-label` sur tous les liens iconographiques.

## Arborescence

```
src/
├── app/
│   ├── page.tsx                  Accueil
│   ├── a-propos/                 Qui sommes-nous, vision, mission, valeurs
│   ├── domaines/                 Liste + page par domaine (6 pages générées)
│   ├── activites/                Activités de la coalition
│   ├── publications/             Notes, études, guides
│   ├── adherer/                  Devenez membre + formulaire
│   ├── contact/                  Coordonnées + formulaire
│   ├── mentions-legales/
│   ├── api/formulaire/route.ts   Envoi email (Resend)
│   ├── icon.svg, favicon.ico, apple-icon.png
│   ├── sitemap.ts, robots.ts, not-found.tsx
│   └── globals.css               Charte graphique (tokens Tailwind)
├── components/                   EnTete, PiedDePage, Logo, Formulaire, Ui, Icones
├── data/                         contenu.ts (éditorial), navigation.ts
└── lib/                          logo.ts (détection du logo), texte.ts (ancres, échappement)
```

## Déploiement

Compatible Vercel et Netlify sans configuration particulière. Pensez à déclarer les
variables d'environnement ci-dessus et à pointer le domaine `ciad-africa.org`.

## À compléter avant mise en ligne

- [ ] Déposer le logo officiel dans `public/`
- [ ] Valider ou corriger les indicateurs chiffrés de la page d'accueil
- [ ] Renseigner l'hébergeur dans les mentions légales
- [ ] Vérifier les URL des réseaux sociaux dans `src/data/contenu.ts`
- [ ] Ajouter `src/app/opengraph-image.jpg` (1200 × 630) pour les partages
