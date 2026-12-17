# yann-disanto.com

Site personnel de Yann D'Isanto : une carte de visite (présentation, parcours, publications, projets, contact),
sans blog. Site statique Astro, bilingue, déployé sur Cloudflare Pages. Dépôt public : rien de sensible ici
(ni secret, ni identifiant, ni adresse IP privée, ni détail d'exploitation).

## Stack et commandes

- Astro 7 (sortie statique), TypeScript strict, CSS natif. Node ≥ 22.23.4 (`.nvmrc` : 24).
- `npm run dev` : serveur de développement (http://localhost:4321).
- `npm run build` : `astro check` (types, 0 erreur attendue) puis build dans `dist/`.
- `npm run preview` : sert `dist/` en local.

## Structure

| Chemin | Rôle |
|---|---|
| `src/i18n/ui.ts` | Langues, liste et ordre des pages du menu, textes d'interface (`en`, `fr` typé sur les clés de `en`) |
| `src/layouts/Base.astro` | `<head>` (canonique, `hreflang`), en-tête, navigation, choix de la langue, pied de page |
| `src/components/` | Contenu des pages, partagé entre les deux langues (la langue vient de `Astro.currentLocale`) |
| `src/pages/` et `src/pages/fr/` | Routes minces : une ligne qui appelle le composant de la page |
| `src/styles/tokens.css` | Design tokens : couleurs (sombre par défaut, clair via `prefers-color-scheme`), typographie, espacements, formes |
| `src/styles/global.css` | Styles de base et classes communes (`.container`, `.eyebrow`, `.mono`, `.button`, `.card`, `.panel-list`) |
| `src/components/Monogram.astro` | Monogramme « yd » en tracés SVG, même dessin que `public/favicon.svg` |
| `src/data/profile.ts` | Contenu du profil, deux langues côte à côte : liens, région, accroche, parcours, compétences, formation |
| `src/data/publications.ts` | Articles (titre d'origine, URL HTTPS, année) et archive du blog |
| `src/data/projects.ts` | Contributions open source, bibliothèques, projets, archive ; `featured` = sélection de l'accueil |
| `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Icônes du site (ambre `#F2A93B`, glyphes `#0F1115`) |
| `public/_headers` | En-têtes Cloudflare Pages : `X-Robots-Tag: noindex` sur les adresses `*.pages.dev` |
| `legacy-static/` | Copie statique **figée** de l'ancien site PHP, qui a servi `yann-disanto.com` jusqu'à la mise en ligne de la refonte dans le même projet Pages. Ne pas la modifier : gardée comme retour arrière d'urgence (voir Déploiement) |

L'ancien site PHP (2008-2014) n'est plus dans `main` : il est conservé sous le tag `legacy-php`.

## Identité visuelle (« Atelier technique »)

- Sombre par défaut, clair quand le système le demande ; pas de bouton de thème, pas de JavaScript.
- Inter pour la lecture, JetBrains Mono pour la structure (en-tête, navigation, intertitres « 01 / publications »,
  méta-données). Polices servies par le site via l'API de polices d'Astro (`astro.config.mjs`, fournisseur
  Fontsource), jamais depuis Google Fonts. Préchargement limité à Inter 400/600 et Mono 400 (sous-ensemble latin).
- Toujours passer par les tokens (`var(--color-…)`, `var(--space-…)`), jamais de couleur en dur dans un composant.
- Accessibilité : contrastes AA vérifiés pour chaque couple texte / fond (ratios en commentaire dans `tokens.css`,
  à recalculer si une couleur change) ; cibles tactiles ≥ 44 px ; focus visible (`:focus-visible`) ; lien d'évitement.
- En-tête : une ligne à partir de 60rem, sinon marque et langue en haut et navigation en dessous.

## Langues (i18n)

- Anglais par défaut, sans préfixe (`/`, `/about/`) ; français sous `/fr/` (`/fr/`, `/fr/about/`).
- Même slug dans les deux langues : changer de langue revient à changer le préfixe.
- Pas de redirection automatique selon la langue du navigateur : un lien vers l'autre langue et des `hreflang`.
- Ajouter une page : son slug dans `pages` (`src/i18n/ui.ts`), sa clé `nav.<slug>` dans `en` et `fr`, un composant,
  et deux routes (`src/pages/<slug>.astro`, `src/pages/fr/<slug>.astro`).
- Tout texte visible existe dans les deux langues : `astro check` refuse une clé absente de `fr`.

### Anciennes URL (site PHP)

`public/_redirects` redirige en 301 les formes `/{page}` et `/{page}-{lang}` de l'ancien site (`/home-fr` → `/fr/`,
`/articles-en` → `/publications/`, `/resume` → `/about/`…) et `/index.php` → `/`. Sans langue → version anglaise.
Les paramètres `?page=…&lang=…` ne sont pas interprétés, faute de Function (l'ancien site ne produisait pas ces
liens) : `/?page=…` affiche l'accueil. Garder ce fichier tant que des liens anciens peuvent circuler.

## Référencement

- `<head>` (`src/layouts/Base.astro`) : description, canonique, `hreflang`, Open Graph et carte `summary_large_image`.
  Images de partage `public/og-en.png` et `public/og-fr.png` (1200 × 630, textes en tracés) : à régénérer si le nom ou
  l'intitulé change.
- Accueil : fiche JSON-LD `Person` (région seulement, décision 6).
- `@astrojs/sitemap` (`sitemap-index.xml`, alternatives de langue, 404 exclue) et `public/robots.txt`.
- Les URL absolues (canonique, `og:image`) visent `https://yann-disanto.com` : elles répondent 404 tant que le domaine
  n'est pas rattaché à ce projet (attendu sur `pages.dev`).

## Déploiement

- GitHub Actions (`.github/workflows/deploy.yml`) : build, puis `wrangler pages deploy` du seul dossier `dist/`.
  - push sur `main` → production du projet Pages **`yann-disanto`**, qui sert **`yann-disanto.com`** :
    chaque merge part en ligne ; la prévisualisation de la PR est le seul filet avant la production ;
  - pull request → prévisualisation `pr-<numéro>.yann-disanto.pages.dev`.
- Jeton Cloudflare (`CLOUDFLARE_API_TOKEN`) et `CLOUDFLARE_ACCOUNT_ID` : **uniquement en secrets des environnements
  GitHub** `production` et `preview`, jamais en secrets de dépôt ; `PAGES_URL` en variable de l'environnement `production`.
  Ne jamais demander, afficher ni copier un jeton.
- Compte Cloudflare **personnel** uniquement.
- Domaines : seul l'apex `yann-disanto.com` est rattaché au projet `yann-disanto` (Custom domains) ; `www` n'y est
  plus rattaché depuis le 2026-12-17 : c'est un AAAA `www` `100::` en « Proxied », qui ne sert qu'à porter la Redirect
  Rule « www vers apex » de la zone (301, chemin et paramètres conservés). `yann-disanto.fr` redirige vers `.com`. Ne
  pas toucher au DNS.
- **Retour arrière** : Cloudflare › Pages › `yann-disanto` › Deployments › un déploiement précédent › « Rollback to
  this deployment ». L'historique contient aussi la copie figée de l'ancien site (`legacy-static/`, déployée le
  2026-12-17), redéployable avec la commande de `legacy-static/README.md`.
- Créer un projet Pages en ligne de commande depuis un terminal d'agent IA fait basculer wrangler vers Workers :
  la commande `pages project create … --force` est à lancer par Yann dans une fenêtre PowerShell ordinaire.

## Conventions

- Commits : Conventional Commits, en anglais ; auteur noreply GitHub (`git config` locale), commits signés.
- Fins de ligne LF (`.gitattributes`).
- Pas d'adresse e-mail affichée sur le site (le domaine n'en reçoit pas) : contact par LinkedIn et GitHub.
- Données personnelles affichées : liens LinkedIn et GitHub, région (pas de ville) ; ni photo, ni CV PDF.
- Contenu : jamais de fait inventé (dates, chiffres, rôles) ; ce qui n'a pas de source se fait valider par Yann.
  Ajouter une publication ou un projet : une entrée dans `src/data/publications.ts` ou `src/data/projects.ts`,
  avec ses deux langues. Le plugin OpenFGA pour JetBrains n'est plus maintenu par Yann : en parler au passé.
  `lotw` (privé) n'apparaît pas sur le site.
