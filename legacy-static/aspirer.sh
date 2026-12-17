#!/usr/bin/env bash
# Aspire l'ancien site PHP servi par l'hébergement IONOS et en fait une copie statique figée dans public/.
# Lecture seule côté serveur. À ne relancer que tant qu'IONOS sert encore le PHP : après, public/ fait foi.
#
# Transformations appliquées au HTML (et rien d'autre) :
#   1. ISO-8859-1 -> UTF-8, et la balise meta déclare utf-8 (l'hébergement envoie « charset=UTF-8 » sur du Latin-1 :
#      les quelques accents en octets bruts s'affichent aujourd'hui en « ? » ; la copie les affiche correctement) ;
#   2. liens du menu et des drapeaux « http://yann-disanto.com/{page}-{lang} » -> « /{page}-{lang} »
#      (en production ces URL répondent 404 : la réécriture du .htaccess ne s'applique pas ; la copie les sert) ;
#   3. l'adresse contact@yann-disanto.com (refuse tout courrier depuis le null MX du 2026-12-16) est remplacée
#      par un lien LinkedIn, dans le pied de page et sur la page Contact (décision du 2026-12-17).
# Usage : LINKEDIN_URL=https://www.linkedin.com/in/… bash aspirer.sh
set -euo pipefail

BASE="${BASE:-https://yann-disanto.com}"
: "${LINKEDIN_URL:?Renseigner LINKEDIN_URL (URL du profil LinkedIn)}"
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/public"
raw="$here/../.temp/legacy-raw"
mkdir -p "$out/css" "$out/images" "$raw"

mail='<a href="mailto:contact@yann-disanto\.com">contact@yann-disanto\.com</a>'
link="<a href=\"$LINKEDIN_URL\">LinkedIn</a>"
replace_contact() {
  sed -e "s#Vous pouvez me contacter &agrave; l'adresse email suivante : $mail#Vous pouvez me contacter sur $link.#" \
      -e "s#You can contact me using the following email address : $mail#You can contact me on $link.#" \
      -e "s#<div id=\"email\">$mail</div>#<div id=\"email\">$link</div>#"
}

for page in home articles contact; do
  for lang in fr en; do
    # Sans cookie : chaque requête part d'une session PHP vierge, la langue vient du paramètre.
    curl -sS --fail -o "$raw/$page-$lang.html" "$BASE/?page=$page&lang=$lang"
    iconv -f ISO-8859-1 -t UTF-8 "$raw/$page-$lang.html" \
      | sed -e 's#charset=iso-8859-1#charset=utf-8#' \
            -e 's#href="http://yann-disanto\.com/#href="/#g' \
      | replace_contact > "$out/$page-$lang.html"
  done
done

for f in css/style.css favicon.ico images/bg.gif images/bg_header_top.gif images/duke.png \
         images/en.png images/fr.png images/main_img.jpg; do
  curl -sS --fail -o "$out/$f" "$BASE/$f"
done

if grep -l -e 'contact@yann-disanto' -e 'yann-disanto\.com/' -e 'iso-8859-1' "$out"/*.html; then
  echo "ERREUR : transformation incomplète dans les fichiers ci-dessus" >&2; exit 1
fi
if ! iconv -f UTF-8 -t UTF-8 "$out"/*.html > /dev/null; then
  echo "ERREUR : HTML non UTF-8" >&2; exit 1
fi
echo "Copie écrite dans $out"
