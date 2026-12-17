#!/usr/bin/env bash
# Compare une cible (local, pages.dev, domaine) à la production IONOS, URL par URL.
# Le HTML de la production subit les mêmes transformations que aspirer.sh avant comparaison octet par octet.
# La production est lue sur l'IP de l'hébergement IONOS (--resolve), quel que soit le DNS : utilisable tant qu'IONOS sert le PHP.
# Usage : comparer.sh <base-cible> <linkedin-url> [options curl supplémentaires pour la cible…]
#   bash comparer.sh https://yann-disanto.pages.dev https://www.linkedin.com/in/yann-d-19851110
#   HTTPS_REWRITES=1 bash comparer.sh https://yann-disanto.com https://www.linkedin.com/in/yann-d-19851110 \
#     --resolve yann-disanto.com:443:104.21.63.203
# HTTPS_REWRITES=1 sur le domaine : la zone (« Automatic HTTPS Rewrites ») réécrit les liens http://…blogspot.com en https://.
target="$1"; linkedin="$2"; shift 2
prod="https://yann-disanto.com"
mail='<a href="mailto:contact@yann-disanto\.com">contact@yann-disanto\.com</a>'
link="<a href=\"$linkedin\">LinkedIn</a>"
transform() {
  iconv -f ISO-8859-1 -t UTF-8 | sed -e 's#charset=iso-8859-1#charset=utf-8#' -e 's#href="http://yann-disanto\.com/#href="/#g' \
    -e "s#Vous pouvez me contacter &agrave; l'adresse email suivante : $mail#Vous pouvez me contacter sur $link.#" \
    -e "s#You can contact me using the following email address : $mail#You can contact me on $link.#" \
    -e "s#<div id=\"email\">$mail</div>#<div id=\"email\">$link</div>#" \
  | if [ -n "${HTTPS_REWRITES:-}" ]; then sed -e 's#href="http://yann-disanto\.blogspot\.com/#href="https://yann-disanto.blogspot.com/#g'; else cat; fi
}
# cible|production (même Accept-Language des deux côtés)
pairs=(
  "/|/" "/index.php|/index.php" "/?lang=fr|/?lang=fr" "/?lang=en|/?lang=en" "/?lang=de|/?lang=de"
  "/index.php?lang=fr|/index.php?lang=fr"
  "/?page=articles|/?page=articles" "/?page=articles&lang=fr|/?page=articles&lang=fr"
  "/?page=articles&lang=en|/?page=articles&lang=en" "/?page=contact&lang=fr|/?page=contact&lang=fr"
  "/?page=contact&lang=en|/?page=contact&lang=en" "/?page=home&lang=fr|/?page=home&lang=fr"
  "/index.php?page=contact&lang=fr|/index.php?page=contact&lang=fr"
  "/?page=resume&lang=fr|/?page=resume&lang=fr" "/?page=projects&lang=en|/?page=projects&lang=en" "/?page=xyz|/?page=xyz"
  "/home-fr|/?page=home&lang=fr" "/home-en|/?page=home&lang=en"
  "/articles-fr|/?page=articles&lang=fr" "/articles-en|/?page=articles&lang=en"
  "/contact-fr|/?page=contact&lang=fr" "/contact-en|/?page=contact&lang=en"
  "/home|/?page=home" "/articles|/?page=articles" "/contact|/?page=contact"
  "/css/style.css|/css/style.css" "/favicon.ico|/favicon.ico"
  "/images/bg.gif|/images/bg.gif" "/images/bg_header_top.gif|/images/bg_header_top.gif"
  "/images/duke.png|/images/duke.png" "/images/en.png|/images/en.png" "/images/fr.png|/images/fr.png"
  "/images/main_img.jpg|/images/main_img.jpg"
)
# URL dont la réponse attendue est un 404 (comme en production, ou parce qu'elles exposaient des fragments PHP)
missing=( "/resume" "/projects" "/resume-fr" "/projects-en" "/home-de" "/foo" "/view_home.php" "/data_config.php" "/.htaccess" "/index.php/home" )
tmp="$(mktemp -d)"
fail=0
for al in "" "fr-FR,fr;q=0.9,en;q=0.8" "en-US,en;q=0.9" "de-DE,de;q=0.9"; do
  echo "== Accept-Language: ${al:-(absent)}"
  for pair in "${pairs[@]}"; do
    t="${pair%%|*}"; p="${pair#*|}"
    ah=(); [ -n "$al" ] && ah=(-H "Accept-Language: $al")
    ps=$(curl -sS --resolve yann-disanto.com:443:217.160.0.196 "${ah[@]}" -o "$tmp/p" -w '%{http_code}' "$prod$p")
    ts=$(curl -sS "$@" "${ah[@]}" -o "$tmp/t" -w '%{http_code} %{content_type}' "$target$t")
    case "$p" in /css/*|/images/*|/favicon.ico) cp "$tmp/p" "$tmp/pe" ;; *) transform < "$tmp/p" > "$tmp/pe" ;; esac
    if cmp -s "$tmp/pe" "$tmp/t" && [ "$ps" = "${ts%% *}" ]; then r=OK; else r=DIFF; fail=1; fi
    printf '  %-4s %-36s prod %s  cible %s\n' "$r" "$t" "$ps" "$ts"
  done
done
echo "== 404 attendus"
for t in "${missing[@]}"; do
  ts=$(curl -sS "$@" -o /dev/null -w '%{http_code}' "$target$t")
  [ "$ts" = 404 ] && r=OK || { r=DIFF; fail=1; }
  printf '  %-4s %-36s cible %s\n' "$r" "$t" "$ts"
done
rm -rf "$tmp"
exit $fail
