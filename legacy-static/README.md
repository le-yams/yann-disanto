# Copie statique figée de l'ancien site PHP (provisoire)

Depuis le 2026-12-17, `yann-disanto.com` est servi par Cloudflare Pages à partir de cette copie, pour ne plus dépendre de
l'hébergement IONOS en attendant la refonte (sessions 0 à 5 de `PLAN-MODERNISATION.md`). La refonte la remplacera :
ne pas la faire évoluer.

- Projet Pages : `yann-disanto`, compte Cloudflare **personnel**, adresse `https://yann-disanto.pages.dev`.
- Déploiement direct par `wrangler pages deploy`, sans dépôt git ni GitHub Action (contenu figé).

## Contenu

| Chemin | Rôle |
|---|---|
| `public/{home,articles,contact}-{fr,en}.html` | Les 6 pages, aspirées le 2026-12-17, en UTF-8 |
| `public/css/`, `public/images/`, `public/favicon.ico` | Fichiers statiques, identiques octet pour octet à l'hébergement IONOS |
| `public/404.html` | Page des URL inconnues (statut 404) |
| `public/_headers` | `X-Robots-Tag: noindex` sur les adresses `*.pages.dev` uniquement |
| `public/_routes.json` | Limite la Function à `/`, `/index.php`, `/home`, `/articles` et `/contact` |
| `functions/[[path]].js` | Reproduit `controller.php` : `?page=` et `?lang=`, sinon `Accept-Language`, sinon l'anglais |
| `aspirer.sh` | Régénère `public/` depuis le PHP en ligne : utilisable **tant qu'IONOS sert encore le PHP** (`LINKEDIN_URL=https://www.linkedin.com/in/yann-d-19851110 bash aspirer.sh`) |
| `comparer.sh` | Compare une cible (local, `pages.dev`, domaine) au PHP d'IONOS, URL par URL, dans 4 langues de navigateur |

## Écarts avec le site PHP d'IONOS (voulus)

- `/{page}-{lang}` (liens du menu et des drapeaux) et `/{page}` répondent 200 ; sur IONOS, ils répondaient 404 (la
  réécriture du `.htaccess` ne s'appliquait pas). Les liens du menu sont relatifs (`/home-fr`) au lieu de `http://yann-disanto.com/home-fr`.
- Le HTML est en UTF-8, et le déclare. IONOS envoyait `charset=UTF-8` sur du Latin-1 : les quelques accents en octets
  bruts (« Présentations », « écriture »…) s'affichaient mal.
- L'adresse `contact@yann-disanto.com` (refuse tout courrier depuis le null MX) est remplacée par un lien LinkedIn.
- La langue n'est plus retenue en session : chaque requête suit `?lang=`, sinon la langue du navigateur.
- Le flux du blog Blogger est figé (blog inactif depuis 2014).
- `/view_*.php`, `/data_*.php`, `/index.php/…` répondent 404.
- `www.yann-disanto.com` redirige en 301 vers `https://yann-disanto.com`, chemin et paramètres conservés (Redirect Rule
  « www vers apex » de la zone `yann-disanto.com`).
- Sur le domaine, « Automatic HTTPS Rewrites » (réglage de la zone) réécrit les liens `http://…blogspot.com` en `https://`.

## Redéployer

Dans une fenêtre PowerShell ordinaire (pas un terminal d'agent IA, qui fait basculer wrangler vers Workers), Node ≥ 22 :

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = "<id du compte personnel>"
npx --yes wrangler@4.175.0 login
cd C:\projects\PERSONNEL\yann-disanto\legacy-static
npx --yes wrangler@4.175.0 pages deploy public --project-name=yann-disanto --commit-dirty=true
npx --yes wrangler@4.175.0 logout
```

Lancer la commande depuis `legacy-static/` : wrangler y cherche le dossier `functions/`. Hors d'un dépôt git et sans
`--branch`, le déploiement part en production.

## Revenir à l'hébergement IONOS

L'hébergement IONOS continue de servir le PHP sans changement (c'est le « Y » de ce site), tant que le pack n'est pas
résilié et que son certificat est valide (2027-03-20).

1. Cloudflare › `yann-disanto.com` › DNS : supprimer le CNAME `yann-disanto.com` créé par Pages (vers
   `yann-disanto.pages.dev`) et l'AAAA `www` `100::` (« Proxied », qui ne portait que la redirection vers l'apex).
2. Recréer A `@` `217.160.0.196` et A `www` `217.160.0.196`, en **« DNS only »**, TTL 5 min (pas d'AAAA, comme avant).
3. Rules › Redirect Rules › désactiver « www vers apex » (elle ne s'applique de toute façon plus aux noms « DNS only »).
4. Facultatif : Pages › `yann-disanto` › Custom domains : retirer `yann-disanto.com` (seul domaine rattaché).
5. Vérifier : `nslookup yann-disanto.com braelyn.ns.cloudflare.com` donne `217.160.0.196`, et `curl -I https://yann-disanto.com/` répond `Server: Apache`.
