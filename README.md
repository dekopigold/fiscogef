# FISCOGEF Expertise — site vitrine

Site vitrine de **FISCOGEF Expertise**, cabinet agréé à Adidogomé (Lomé), construit à partir de l'affiche « Confiez-nous vos états financiers & évitez les pénalités ». Les visiteurs voient les engagements du cabinet, les services, les questions fréquentes, et écrivent sur WhatsApp avec un message déjà rempli (bouton ou formulaire).

- Adresse prévue : https://dekopigold.github.io/fiscogef/ (en ligne)
- Source des infos : l'affiche reçue le 16/11/2026 (`img/affiche-source.webp`). Le site fiscogefexpertise.com n'a pas pu être lu (erreur 403), les services n'ont donc pas été repris de là.
- Couleurs de l'affiche : bleu #0a5a9c, rouge #e30722, bleu marine #0b2a4a. Police Poppins.

## Pour… / Modifier

| Pour… | Modifier |
|---|---|
| Numéros, e-mail, adresse, horaires, lien de la carte | `js/data.js` → `SITE` (`whatsapp` au format `228XXXXXXXX`) |
| Horaires (ligne masquée tant que « à confirmer ») | `js/data.js` → `SITE.horaires` |
| Réseaux (seuls les liens de profil remplis s'affichent dans le pied de page) | `js/data.js` → `SITE.reseaux` |
| Les 3 repères sous les boutons de l'accueil | `js/data.js` → `REPERES` |
| Les 4 engagements | `js/data.js` → `AVANTAGES` |
| Services (`confirme: true` retire le badge « À confirmer ») | `js/data.js` → `SERVICES` |
| Étapes de prise de contact | `js/data.js` → `ETAPES` |
| Choix du formulaire | `js/data.js` → `BESOINS` |
| Questions fréquentes | `js/data.js` → `FAQ` (et le bloc FAQPage dans `index.html`) |
| Photos (accueil, Pourquoi nous, Académie, étapes) | `img/photos/` : chaque photo existe en 480 px et en grande taille (WebP) ; remplacer les deux fichiers en gardant le même nom |
| Plan Google Maps intégré | `index.html` → `<iframe>` dans `#contact` (même recherche que `SITE.carte`) |
| Couleurs | `css/style.css` (variables en haut) |
| Refaire logo, favicon, aperçu | `py outils/images.py` |

## À demander au client

- [ ] Lequel des deux numéros (93 35 40 03 ou 93 76 88 39) est sur WhatsApp ? Le site utilise le premier
- [ ] Adresse : l'affiche dit « dans la 1ère vons avant le Super Marché Le Champion » (lu « voie »), confirmer le texte exact
- [ ] Horaires d'ouverture
- [ ] Liste réelle des prestations (comptabilité, fiscalité, audit, déclarations, conseil…) : « États financiers » et « Académie » viennent de l'affiche, « Installation de logiciels » d'une publication TikTok du cabinet
- [ ] Logo en haute définition ou SVG (celui du site est extrait de l'affiche, 56 px de large à l'origine)
- [ ] Liens des réseaux Facebook, Instagram, LinkedIn (TikTok ajouté le 08/12/2026 : @fiscogef_expertise)
- [ ] Photos du cabinet ou de l'équipe, noms des experts (les 4 photos actuelles, reçues le 08/12/2026, sont des illustrations génériques : `alt` vide, aucune légende ne les présente comme l'équipe)
- [ ] Le cabinet a déjà fiscogefexpertise.com : dire si ce site remplace l'ancien, s'ajoute, ou doit passer sur ce domaine
- [ ] Confirmer le numéro de l'agrément (N°2020/020/METFIP/CAB/SG/SE-CPO) et l'accord pour l'afficher
- [ ] Tarifs ou « sur devis »

## Ce qui a été repris de cabinetpeg.com (08/12/2026)

- Repris : repères de réassurance sous les boutons, plan intégré dans le contact, horaires dans le contact et le pied de page, pied de page en colonnes (navigation, contacts, réseaux).
- Évité : logo de 1,7 Mo (ici le logo fait 6 Ko, en 2x de sa taille affichée), adresse canonique différente de l'adresse réelle, liens de réseaux vers l'accueil du réseau, promesses absolues (« 100 % », « 0 pénalité »), texte coupé sur petit téléphone (titre testé à 320 px).

## Technique

HTML, CSS et JavaScript sans dépendance ni compilation. Pas de `alert()` / `confirm()`. Menu téléphone, FAQ en `<details>`, apparition au défilement (désactivée si « réduire les animations »). Référencement : title, description, canonical, Open Graph, données structurées `AccountingService` + `WebSite` + `FAQPage`, `sitemap.xml`, `robots.txt`.

Test local : `py -m http.server 8132` dans ce dossier, puis http://localhost:8132
- Animations : `css/animations-pme.css` et `js/animations-pme.js` (sans bibliothèque, environ 4 Ko compressés), réglés sur la balise `<script>` en bas de `index.html`. Ajoutés : bouton magnétique, halo et carte inclinée sur les cartes, curseur (anneau rouge), menu déroulant des services sous « Services » (construit depuis `SERVICES` de `js/data.js`), boutons qui s'enfoncent à l'appui, bouton retour en haut. Les effets liés à la souris ne tournent que sur ordinateur ; rien ne bouge si le téléphone demande moins d'animations. Le reste (menu collant, apparition, défilement doux, survol) existait déjà.

## Publication (GitHub Pages, compte dekopigold)

1. Créer le dépôt `fiscogef`, y pousser ce dossier sur `main`.
2. Settings → Pages → Source : **GitHub Actions** (workflow `.github/workflows/static.yml`).
3. Messages de commit en français.

## Google

1. Search Console → `https://dekopigold.github.io/fiscogef/` → balise HTML → la coller dans `index.html` (emplacement commenté).
2. Envoyer `sitemap.xml`, puis « Demander l'indexation ».
3. Google Business Profile : à créer par le client (catégorie « Expert-comptable », Adidogomé, Lomé).

Après une modification de `css/style.css` ou de `js/`, augmenter le numéro `?v=` dans `index.html`.
