# Reste à faire — côté humain

> Ce que **seul le propriétaire du projet** peut faire : créer des comptes,
> payer, signer, décider. Tout le reste est pris en charge dans le code.
> Tenu à jour à chaque livraison ; une ligne cochée sort de la liste au
> passage suivant (l'historique reste dans `git log`).
>
> **Règle : une ligne n'est cochée que lorsque le propriétaire a dit
> explicitement qu'elle est faite.** Jamais par déduction (un fichier qui
> apparaît, une question qui ne revient pas…) : tant que ce n'est pas dit,
> ce n'est pas fait.
>
> 🔴 bloque un lancement · ⚖️ obligation légale · 🟡 décision produit

---

> 🧭 **Par où commencer ?** `TUTO-GRATUIT.md` : tout ce qui suit, pas à pas, dans
> le navigateur, sans ligne de commande (base D1, relais IA Gemini, comptes en essai).

## 0. 💶 Mode gratuit — décision du 01/10 : rien de payant pour l'instant

Ce qui tourne **gratuitement**, sans carte bancaire :
- **App** : GitHub Pages.
- **Relais IA** : Cloudflare Workers + D1 (offres gratuites) avec **Gemini en offre
  gratuite** (clé sur aistudio.google.com, **sans activer la facturation**).
  Réglages : `IA_FOURNISSEUR = gemini`, **pas** de `IA_SECOURS`. Quand le quota gratuit
  du jour est épuisé, le joueur lit « en pause pour aujourd'hui » et choisit à la main
  (géré dans le code depuis le 01/10).
- **Carte** : tuiles OpenStreetMap (gratuites, attribution obligatoire → point 1).

Règle d'or : **n'enregistre aucune carte bancaire** (Google AI Studio, Cloudflare).
Sans moyen de paiement, un service gratuit **refuse** au-delà de son quota au lieu de
facturer : c'est la meilleure protection, meilleure qu'une alerte.

✅ **Vérifié le 24/11 (conditions de l'API Gemini)** : le développeur étant établi dans
l'UE, les règles « payantes » de Google sur les données s'appliquent **aussi** au quota
gratuit — Google **ne** réutilise **pas** les photos pour améliorer ses produits ; il
les garde 55 jours pour détecter les abus. Écrit dans `cloud/CONFIDENTIALITE.md`.

- [ ] 🔴⚖️ **Mais les mêmes conditions interdisent le quota gratuit pour une app ouverte
  au public en Europe** (trouvé le 24/11) : *« You may use only Paid Services when making
  API Clients available to users in the European Economic Area, Switzerland, or the
  United Kingdom »*. « Paid Service » = projet Google Cloud **relié à un compte de
  facturation** (donc une carte). Ton essai sur toi seul et quelques proches est une zone
  grise ; **l'ouverture au public ne l'est pas**.
  ✅ **Décision du 26/11 (toi)** : *« la reconnaissance doit rester, ça peut nous
  démarquer »* → la voie (c) « couper la reconnaissance » est **écartée**. Reste à choisir,
  **au moment d'ouvrir au public** (rien à payer avant) :
  - **(a)** Gemini payant (modèle actuel, 3.1 Flash-Lite : 0,25 $ / 1,50 $ le million de
    jetons, soit **≈ 0,5 € les 1 000 photos** ; ma note du 24/11, « quelques dixièmes de
    centime par photo », surestimait d'environ 10 fois) ;
  - **(b)** Claude (`IA_FOURNISSEUR = anthropic`, déjà codé) : **≈ 2 € les 1 000 photos**
    avec Haiku 4.5, **≈ 0,2 €** avec Haiku 5.5 si l'essai prévu au §2 ter passe.
  ⚠️ **Ce qui fait pencher vers (b) — recommandation** : l'âge. Les conditions de l'API
  Gemini visent les applications *« directed towards or likely to be accessed by
  individuals under the age of 18 »* (formulation lue par extraits, texte complet non
  joignable d'ici : à relire sur la page en vigueur) ; un jeu de photos de voitures sera
  utilisé par des ados. Anthropic, lui, **autorise** les apps utilisées par des mineurs,
  avec des garde-fous (notre usage s'y prête : une photo entre, une marque et un modèle
  sortent, aucune discussion libre). Garde-fou commun : plafond de budget chez le
  fournisseur + les quotas du relais, qui existent déjà.
  Sources : `cloud/CONFIDENTIALITE.md`, préambule ; tarifs relevés le 26/11 (pages de prix
  Google et Anthropic, par extraits indexés).

**En pause tant qu'on reste gratuit** (ils demandent de payer) :
- **Comptes ouverts au public** (§2) : **deux** verrous payants. Resend n'écrit à
  n'importe quelle adresse qu'avec un nom de domaine (≈ 10 €/an) ; les photos vont dans
  **R2**, qui demande une carte bancaire. En attendant : **mode essai gratuit** (depuis
  la v20.196.0, R2 est facultatif) — connexion à ta seule adresse, collection sauvée
  sans les photos. `TUTO-GRATUIT.md`, parties C à E.
- **Notre carte** (§4) : le stockage R2 de Cloudflare demande une carte bancaire même pour
  son offre gratuite (à revérifier le moment venu), plus un domaine.
- ~~Clé Anthropic~~ → **sans objet** : constaté le 02/10, le relais n'en porte aucune ;
  il tourne sur Gemini depuis juillet.

## 1. ⚖️ Déjà en production — à trancher en premier

- [ ] **Attribution OpenStreetMap incomplète sur la carte actuelle.** La
  mention « © OpenStreetMap » figure **sous** la carte, mais seulement quand au
  moins une prise est géolocalisée ; carte vide → aucune mention, alors que les
  tuiles OSM s'affichent. La politique d'usage des tuiles OSM et la licence
  ODbL imposent une attribution visible. Deux sorties :
  - **(a)** feu vert pour ajouter la mention dans le cas « carte vide » (texte
    seul, sous la carte) ;
  - **(b)** passer à **notre** carte (§4) : l'attribution y est affichée
    d'office. Mais cela suppose que les étapes du §4 soient faites.

  Recommandation : **(a) tout de suite**, (b) dès que la carte est hébergée.
  → **(a) choisie** (ton « go attribution », 20/11) : faite sur la branche (v20.205.0,
  `banc-carte.js`), **en ligne au prochain « merge »**. À cocher quand tu l'auras vue sur
  la carte vide.

## 2. 🔴 Lancer les comptes (dans l'ordre)

Guide détaillé : `cloud/DEPLOIEMENT.md`.

- [ ] **Avant de déployer le serveur de comptes : rejouer le schéma** sur la base
  `garage-comptes` (`TUTO-GRATUIT.md` C0). Le serveur du 14/10 utilise deux tables de
  plus (connexion Google) ; sans elles, la suppression de compte et la purge de nuit
  échouent. Sans risque (`CREATE TABLE IF NOT EXISTS`) ; « go schéma » et je le fais
  par le connecteur.
  → *Note du 24/11 :* d'après `PASSATION.md` §2, le schéma a été rejoué **le 14/10 par le
  connecteur, sur ton « go »** (8 tables + 3 index identiques au dépôt). Coche-la si tu
  confirmes.

> ✅ **18/11 : voie gratuite déployée par le tableau de bord** (séance 2 de
> `TUTO-GRATUIT.md`) : Worker `garage-comptes` en ligne (code relu par le connecteur,
> identique au dépôt), base `DB`, `APP_ORIGIN`, `MAIL_FROM`, secrets `CODE_SECRET` et
> `RESEND_API_KEY`, purge de nuit. Envoi d'un code **vérifié** (réponse `{"ok":true}`).
> Adresse inscrite dans l'app (`COMPTE_URL`, v20.200.0) : effective **après la fusion**.
> Les étapes 1 à 4 ci-dessous sont l'équivalent en ligne de commande.

**➜ Voie gratuite, pour essayer sur toi seul (prête depuis la v20.196.0)** —
**`TUTO-GRATUIT.md`, parties A, C, D, E** (tout dans le navigateur). Résumé, pour qui
préfère la ligne de commande (`cloud/DEPLOIEMENT.md`, « Mode essai gratuit ») :
1. [ ] Dans `cloud/`, copier `wrangler.toml.exemple` en `wrangler.toml`, **supprimer
   le bloc `[[r2_buckets]]`**, mettre `MAIL_FROM = "Garage Manifest <onboarding@resend.dev>"`.
2. [ ] `npx wrangler login`, puis base D1 + schéma (étape 3 du guide). **Pas** de R2.
3. [ ] Secrets : `npx wrangler secret put RESEND_API_KEY` (ta clé Resend) et
   `CODE_SECRET` (`openssl rand -base64 32`). Puis `npx wrangler deploy`.
4. [ ] **Me donner l'adresse du Worker** affichée par `deploy` : je renseigne
   `COMPTE_URL` et je livre.
5. [ ] Sur ton téléphone : Réglages → Compte → **l'adresse de ton compte Resend**
   (toute autre adresse ne recevra rien), code reçu, « Sauvegarder ». Le panneau doit
   dire « Collection seule ».

⚠️ Une fois `COMPTE_URL` livrée (sur la branche le 18/11, **en ligne après la
fusion**), le panneau « Compte » est visible par **tout le monde** : un autre joueur
qui tente sa chance ne recevra pas de code (Resend refuse) et lira « L'e-mail n'a pas
pu être envoyé : réessaie plus tard ». Rien ne casse, mais c'est déroutant : à garder
court, ou à dire autour de toi. *Option possible, non faite (elle demanderait de
recoller le code du serveur) :* un message dédié quand Resend refuse un destinataire
(« comptes en phase de test »).

**Voie complète (ouverture au public)** :

1. [ ] Créer un compte **Cloudflare** (gratuit).
2. [ ] Acheter un **nom de domaine** (≈ 10 €/an) — nécessaire pour que Resend
   écrive à n'importe quelle adresse.
   **Aucune boîte mail dédiée n'est nécessaire** (question du 18/11) : l'expéditeur
   `codes@tondomaine` n'a pas besoin d'exister comme boîte, et `contact@tondomaine`
   (contact RGPD) se **redirige gratuitement** vers ta boîte habituelle par Cloudflare
   *Email Routing*, triée par un filtre Gmail sur le destinataire. En attendant le
   domaine : adresse « + » de Gmail (`ton.adresse+garage@…`) pour le contact, filtre
   sur l'objet « ton code Garage Manifest » pour les codes. Une boîte dédiée reste
   possible (séparation totale, transmission du projet) : décision libre, sans urgence.
3. [ ] Créer **un** compte **Resend** et y vérifier le domaine (SPF / DKIM).
   - [x] Compte Resend créé, offre gratuite, **sans domaine** (01/10). Sans domaine,
     Resend n'envoie qu'à l'adresse du titulaire du compte : suffisant pour un essai
     sur toi seul, pas pour d'autres joueurs. La clé `RESEND_API_KEY` est un secret
     du Worker : ne la colle jamais dans l'app, ni dans un message.
   - [ ] Vérifier le domaine (après l'étape 2).
   ⚠️ Un seul compte : il n'y a qu'un type d'e-mail (le code de connexion), et
   ouvrir plusieurs comptes gratuits pour contourner la limite est interdit
   par la politique d'utilisation de Resend (risque : blocage, donc plus
   personne ne peut se connecter).
4. [ ] Dérouler `cloud/DEPLOIEMENT.md` : `wrangler login`, base D1 + schéma,
   bucket R2, secrets **`RESEND_API_KEY`** et **`CODE_SECRET`**, `wrangler deploy`.
5. [ ] **Me donner l'adresse du Worker** (`https://garage-comptes.<…>.workers.dev`) :
   je renseigne `COMPTE_URL` et je livre (bump de version).

## 2 bis. 🟡 Quotas et facture (après déploiement)

- [x] Quotas de stockage validés le 29/09 (5 000 photos / 1,5 Go par compte, 50 Go au total).
- [ ] ~~Alerte de facturation~~ → **sans objet en mode gratuit** (§0 : aucune carte
  enregistrée = aucune facture possible). À remettre le jour où un service payant est activé.

## 2 ter. 🔴 Relais IA

- [x] Plafonds validés le 29/09 (3 000/jour au total, 30/jour sans compte, 200/jour
  avec compte) et `/notify` supprimé — **faits dans le code**.
- [x] **Redéployer le relais** avec la liaison D1 `DB` et la variable `APP_ORIGIN`
  (**`TUTO-GRATUIT.md`, parties A et B** ; README §3bis). Tant que ce n'est pas fait, c'est l'ANCIEN relais, ouvert, qui tourne.
- [x] Relais **multi-fournisseur** (Claude ou Gemini, bascule par la variable
  `IA_FOURNISSEUR`, secours facultatif `IA_SECOURS`) — **fait dans le code** le 30/09.
- [x] **Régler le fournisseur** au redéploiement (README §3bis, étape 3) :
  **`gemini`, sans secours** (mode gratuit, §0). Pour Gemini, lire d'abord le point « offre gratuite » de
  `cloud/CONFIDENTIALITE.md`.
- [x] Après la bascule : **une** capture de test et un coup d'œil au journal
  (`npx wrangler tail`) — le banc simule l'API, il ne remplace pas un vrai appel.
- [x] **Déclencheur de purge du relais** — fait le 18/11 (« At 03:17 AM », enregistré) (`TUTO-GRATUIT.md` B2 bis, cron
  `17 3 * * *`), **après** le collage du nouveau code. Ajouté le 07/10 : sans lui,
  les empreintes d'IP du relais ne sont jamais effacées.
- [x] Après la réussite de B5 : **supprimer l'ancienne clé Gemini** « CARDEX »
  (`…eeUw`) dans AI Studio. La clé « Default Gemini API Key » (`…kvaw`) ne sert pas
  au relais : à supprimer si rien d'autre ne l'utilise (à toi de voir).
- [ ] *(Seulement si un jour tu passes au fournisseur Claude, donc en payant — rien à
  faire en mode gratuit.)* Le relais vise par défaut **Claude Haiku 4.5**
  (`claude-haiku-4-5-20251001`, toujours servi). Un modèle plus récent et nettement
  moins cher existe (**Haiku 5.5**), mais il « réfléchit » par défaut, ce qui consomme
  la petite réserve de réponse du relais (300 jetons) : la bascule se teste sur la
  vraie API avant d'être faite. Noté le 11/11 ; à décider le jour où Claude sert.
- ✅ **Ancienne clé Resend « Garage manifest » (27/08) révoquée** le 26/10 par la
  session, via le connecteur (ménage que tu m'as délégué) : aucun appelant légitime,
  et la liste des clés Resend est vide (constaté le 26/10 et le 27/10). Rien à faire
  de ton côté. La ligne `RESEND_API_KEY` du relais contient donc une clé morte :
  supprime-la quand même (feuille de route de `TUTO-GRATUIT.md`, étape 2).

## 2 quater. 🌐 Ce que l'app contacte encore à l'extérieur (état au 30/09)

Le **code** de l'app (scripts, styles, polices, bibliothèques) ne vient plus que
de chez nous (`vendor/`, aucun CDN — vérifié par `banc-carte.js`). Restent des
**échanges de données** :

- [ ] **Tuiles de la carte → OpenStreetMap**, à chaque ouverture de l'onglet
  carte, tant que `CARTE_URL` est vide. Se règle en déployant notre carte (§4).
- [ ] 🟡 **Photo → fournisseur d'IA** (Anthropic ou Google) via notre relais,
  à chaque reconnaissance automatique. Notre relais n'est qu'un intermédiaire :
  le modèle reste chez un tiers. À décider si tu veux aller plus loin (piste :
  un modèle hébergé chez Cloudflare, qui héberge déjà le relais).
- [ ] 🟡 **Lien « Ouvrir dans Maps » → Google Maps**, seulement si tu touches le
  lien sur la fiche. À décider : le garder, ou le remplacer par notre carte.
- Comptes (Cloudflare, Resend) : serveur en ligne et adresse inscrite dans l'app le
  18/11 ; **aucune requête** tant que le joueur ne touche pas au panneau Compte
  (vérifié au banc, configuration de production).

## 3. ⚖️ Avant d'ouvrir les comptes au public

**Pages web exigées par les stores : commencées le 21/11** (`pages/`, ta demande) —
`confidentialite.html` (générée depuis `cloud/CONFIDENTIALITE.md`), `support.html`,
`suppression-compte.html`. Elles portent un bandeau « version de travail » tant que
des passages surlignés restent à compléter (les lignes ci-dessous). En ligne au
prochain « merge », à l'adresse `…/garage-manifest1/pages/…` ; on les finira plus tard.
À faire aussi à ce moment-là : un **lien vers la politique dans l'app** (Réglages),
exigé par Apple. ⚠️ Le jour où la **publicité** arrive, la politique change (identifiant
publicitaire, régie, consentement) : la phrase « aucune publicité ciblée, aucun
traceur » devra être réécrite.

Tout est dans `cloud/CONFIDENTIALITE.md` :

- [ ] Identité et contact du **responsable du traitement**, date de publication.
- [ ] Vérifier l'adhésion de **Cloudflare**, **Resend** et du **fournisseur d'IA**
  au Data Privacy Framework UE–États-Unis (transfert hors UE).
  → **Recherche faite le 24/11** : les trois **déclarent** être certifiés (Resend
  depuis mars 2025), écrit dans la politique. **Reste à toi** : un coup d'œil sur la
  liste officielle, `dataprivacyframework.gov` (recherche par nom), que je ne peux pas
  ouvrir d'ici.
- [ ] Fournisseur d'IA retenu : relever la **durée de conservation** des photos
  reçues par son API et son engagement de **non-entraînement** ; les reporter
  dans `CONFIDENTIALITE.md` (section « Sans compte »). Ce texte concerne **tous**
  les utilisateurs, avec ou sans compte : la reconnaissance est active par défaut.
  → **Écrit le 24/11** (Gemini : 55 jours, détection des abus seulement, aucun
  entraînement). Voir aussi la ligne 🔴⚖️ du §0.
- [ ] Vérifier la durée de rétention des sauvegardes techniques D1
  (« Time Travel ») selon l'offre Cloudflare choisie.
  → **Écrit le 24/11** : 7 jours en offre gratuite, 30 en offre payante (documentation
  Cloudflare).
- 🔗 **Lien vers la politique dans l'app** : fait le 24/11 (Réglages › Application ›
  « Confidentialité » et « Aide »), en ligne au prochain « merge ».
- [ ] 🟡 **Comptes inactifs** : ✅ **décidé le 01/12 (ton « ok ») : 2 ans**, préavis un mois
  avant ; **codé sur la branche** (serveur `2026-12-01`, banc 128/128, 6 mutations détectées),
  écrit dans la politique. Table ajoutée en production le 01/12 (« go schéma », connecteur,
  étape 20). **Reste à toi** : l'**étape 21** de `TUTO-GRATUIT.md` (recoller le code du
  serveur, ≈ 3 min, sans urgence). Rappel de la recommandation :
  2 ans sans aucune activité** (ni connexion, ni sauvegarde), puis suppression, précédée
  d'un e-mail d'avertissement un mois avant. C'est la durée que la **CNIL** juge
  proportionnée pour les comptes en ligne inactifs (page CNIL du 18/09/2025, « Achat de
  contenus numériques : quelle durée de conservation des comptes inactifs ? »). Le serveur
  a déjà ce qu'il faut pour mesurer l'inactivité (date de création, dernière connexion,
  dernière sauvegarde) : **aucun changement de base**. Les premiers comptes datant du
  18/11/2026, la purge doit tourner avant novembre 2028. Sur ton « ok » : j'écris la règle
  dans la politique et je code la purge (à recoller ensuite dans Cloudflare, `TUTO-GRATUIT.md`).
- [ ] 🟡 **Âge minimum** des utilisateurs. ✅ **Décidé le 01/12** : *« garde 15 ans si c'est le
  plus simple, mais autorise sous 15 ans avec accord parent »* → app sans âge minimum, compte
  dès 15 ans ou avant avec l'accord d'un parent ; mention sous le formulaire du compte
  (`gm-compte.js` 2.8.0) et dans la politique, **faits sur la branche**. Reste, le jour des
  stores : déclarer « 13 ans et plus » comme public visé. Recommandation d'origine (26/11) :
  - **l'app : aucune interdiction**, contenu « tout public » (rien de choquant dedans) ;
  - **le compte** (e-mail + sauvegarde) : **15 ans**, ou moins avec l'accord d'un parent
    (seuil français, loi Informatique et Libertés, art. 45) ;
  - **dans les stores** : public visé **13 ans et plus**. En dessous, Google Play (« Familles »)
    et Apple (catégorie « Enfants ») imposent des règles beaucoup plus strictes sur l'envoi de
    données à un tiers — or chaque photo part à l'IA ;
  - conséquence pour l'IA : voir la ligne 🔴⚖️ du §0 (Claude accepte les mineurs avec
    garde-fous ; Gemini, a priori non).
  Sur ton « ok » : j'écris tout ça dans la politique et j'ajoute la mention « 15 ans ou accord
  d'un parent » au panneau Compte.
- [ ] 🟡 **Couper la reconnaissance automatique** : la politique affirmait qu'on pouvait ne
  rien envoyer à l'IA en vidant le champ « Endpoint » — **faux** (champ vide = relais par
  défaut), corrigé le 21/11. Aujourd'hui, seule une photo ajoutée depuis la fiche d'une
  voiture n'est jamais envoyée. Faut-il un vrai réglage « reconnaissance automatique :
  oui / non » ? (Recommandé avant la sortie : simple, et rassurant pour la confidentialité.)
  → *26/11 :* tu veux que **la reconnaissance reste** : ce réglage ne la retire pas. Elle
  reste **activée pour tout le monde par défaut** ; l'interrupteur sert seulement au joueur
  qui ne veut pas que ses photos partent à l'IA (exigence de confidentialité, et argument
  pour les stores). Recommandé ; sur ton « ok », je le fais.
  → ✅ **« ok » du 01/12, fait sur la branche** : Réglages › Application › « Reconnaissance
  automatique », activée par défaut ; coupée, aucune photo ne part (vérifié au banc : zéro appel
  au relais). Écrit dans la politique.

## 4. 🔴 Notre propre carte (plus aucun appel externe)

**Prête côté app, en sommeil** (`CARTE_URL` vide dans `index.html`). Guide pas à
pas : `cloud/CARTE.md`. Nécessite le compte Cloudflare et le domaine du §2.

1. [ ] Installer l'outil **`pmtiles`** sur ton ordinateur.
2. [ ] 🟡 **Choisir l'emprise** après l'avoir **mesurée** (`--dry-run`, rien n'est
   téléchargé) : France au niveau des rues (probablement gratuit, ≤ 10 Go — à
   confirmer), ou monde entier (~120 Go, ≈ 1,65 $/mois). Me donner les tailles
   si tu veux que je t'aide à trancher.
3. [ ] Faire l'extrait, créer le bucket **`garage-carte`** (séparé des photos),
   envoyer le fichier (rclone au-delà de 315 Mo).
4. [ ] Brancher un **domaine personnalisé** (`carte.ton-domaine.fr`) sur le
   bucket — pas l'adresse `r2.dev`, réservée au développement.
5. [ ] Coller la **règle CORS** du guide sur le bucket.
6. [ ] **Me donner l'adresse du fichier** (`https://carte.…/france.pmtiles`) :
   je renseigne `CARTE_URL` et je livre.
7. [ ] 🟡 **Design de la carte** : depuis le 24/11, notre carte utilise le **style sombre
   natif** de protomaps (avant : le style clair, inversé par un filtre, aux couleurs
   faussées). La carte de l'app est sombre dans les deux thèmes, comme aujourd'hui.
   Une palette **sur mesure** reste possible (ChatGPT, sur la base du brief du 30/09) ;
   je la branche ensuite dans le moteur, sans toucher au code. Rien d'urgent.

## 4 bis. 📱 Plus tard : App Store / Google Play (à anticiper, rien à faire maintenant)

Ce qui changera quand l'app passera en application native (enveloppe type
Capacitor autour du même code) :
- **Comptes développeur** : Apple 99 $/an, Google 25 $ une fois. Payants : à décider
  par toi (§0, « rien de payant pour l'instant »).
- **Machine** (ta question du 23/11) : l'**App Store exige un Mac** avec Xcode à jour ;
  la salle Mac de ta fac convient (iMac Apple Silicon récent), sous réserve de vérifier
  avec le service informatique : Xcode installé et à jour, session conservée ou non entre
  deux connexions (si elle est effacée : signature « gérée automatiquement » par Apple,
  rien de stocké sur la machine), ports USB ouverts pour brancher un iPhone. Ne jamais
  laisser ton identifiant Apple enregistré sur une machine partagée. **Google Play n'a
  besoin d'aucun Mac**. Piste pour ne plus dépendre de la salle à chaque mise à jour :
  compilation et envoi automatiques par GitHub Actions (machines macOS gratuites pour un
  dépôt public), clés de signature collées **par toi** dans les secrets GitHub.
- **Tester sur iPhone** : il faut un vrai iPhone (TestFlight) ; le simulateur de Xcode
  ne remplace pas l'appareil photo.
- **Une étape de construction** (Xcode, Android Studio) : exception à la règle
  « aucune dépendance » de `CLAUDE.md` §1.2, à décider le moment venu.
- **Adresse de l'app** : elle ne sera plus `mcslec.github.io` mais une adresse
  interne (`capacitor://localhost` sur iPhone) → à ajouter dans `APP_ORIGIN`
  du relais et du serveur de comptes, sinon ils refusent l'app (403).
- **Apple refuse les simples sites emballés** (règle 4.2) : l'appareil photo
  natif, la carte et le hors-ligne jouent pour nous.
- **Suppression de compte dans l'app** exigée par Apple : déjà faite.
- **« Se connecter avec Apple »** : ⚠️ **devenu nécessaire pour l'App Store** (ligne
  corrigée le 23/11 : elle disait « on n'utilise pas Google », or « Continuer avec
  Google » est en service depuis le 18/11). Règle 4.8 d'Apple : une connexion tierce
  impose une option équivalente respectueuse de la vie privée ; notre code par e-mail ne
  permet pas de masquer son adresse, il ne suffit donc probablement pas. Deux voies, à
  trancher à cette étape : ajouter « Se connecter avec Apple », ou ne pas proposer Google
  dans l'app iPhone. Google Play n'impose rien de tel.
- **Fiches de confidentialité des stores** : à remplir à partir de
  `cloud/CONFIDENTIALITE.md` (photo envoyée à l'IA, e-mail, position GPS).
- **Carte** : les serveurs d'OpenStreetMap n'acceptent pas le trafic d'une app
  publique → **notre carte (§4) devient obligatoire** avant la sortie.
- **Service worker** : peu utile en natif (les fichiers sont dans l'app) ;
  comportement à vérifier sur iPhone au moment du chantier.
- [ ] 💶 **Option payante « sauvegarde cloud » à la sortie** — **décision de principe du
  21/11** (tes mots) : option payante, **au prix du serveur cloud, sans marge**, avec un
  court paragraphe qui explique pourquoi ; ceux qui gardent leur stockage local ne paient
  rien. Ce qui reste à trancher le moment venu :
  - **Ce qui est payant.** Recommandation : la **synchro de la collection reste gratuite**
    (≈ 12 Ko par garage, couverte par l'offre gratuite de Cloudflare), seules les
    **photos dans le cloud** (R2) sont payantes : c'est elles qui coûtent.
  - **Le vrai coût par joueur est minuscule** : R2 = 0,015 $ / Go / mois. 1 000 photos
    ≈ 0,3 Go ≈ **0,05 $ par an**. Les **frais de paiement** dépassent ce coût : commission
    des stores 15 % (programme petites entreprises d'Apple et Google), ou Stripe 1,5 % +
    0,25 € par paiement. « Prix du serveur, sans marge » doit donc se calculer sur
    **tous les coûts du cloud** (R2 au-delà des 10 Go gratuits, offre payante Workers à
    5 $/mois si les limites gratuites sautent, domaine, commission) **divisés par le nombre
    d'abonnés**, et non sur le coût d'un seul joueur.
  - **Variante du 21/11** : commencer en **local**, puis payer soi-même le stockage photo
    une fois que la publicité le finance. Ordres de grandeur (photos de l'app : 1 280 px,
    JPEG ≈ 250 Ko ; R2 ≈ 0,014 € / Go / mois, 10 Go gratuits) :

    | Joueur type | Photos | Volume | Gratuit (10 Go) | Par € / mois (≈ 72 Go) |
    |---|---|---|---|---|
    | Occasionnel (50 voitures × 2) | 100 | ≈ 25 Mo | ≈ 400 | ≈ 2 900 |
    | Régulier (150 × 3) | 450 | ≈ 110 Mo | ≈ 90 | ≈ 650 |
    | Collectionneur (500 × 4) | 2 000 | ≈ 500 Mo | ≈ 20 | ≈ 145 |

    Le coût suit le **stock total** de photos (il grandit chaque mois), pas les envois du
    mois. Envois et lectures sont gratuits jusqu'à 1 million / 10 millions par mois.
    ⚠️ La **première facture** sera probablement l'offre payante Workers (5 $/mois) quand
    l'app dépassera ~100 000 requêtes par jour (de l'ordre de quelques milliers de joueurs
    actifs par jour avec la synchro), et la reconnaissance IA (quota Gemini), avant le
    stockage des photos.
  - **Autres frais à prévoir** (21/11, ordres de grandeur à revérifier le moment venu) :
    comptes développeur (Apple 99 $/an, Google 25 $ une fois) ; **un Mac pour construire
    l'app iPhone** (Xcode n'existe que sur Mac : achat, ou service de compilation en ligne
    à offre gratuite) ; nom de domaine (≈ 10-15 €/an, nécessaire pour les e-mails de
    connexion et la page de confidentialité) ; Resend au-delà de 100 e-mails/jour (offre
    payante ≈ 20 $/mois ; la connexion Google n'envoie aucun e-mail) ; IA au-delà du quota
    gratuit de Gemini, **et** probablement l'offre payante dès l'ouverture au public (en
    gratuit, Google peut réutiliser les photos : point de confidentialité) ; notre carte
    (fichier de tuiles sur R2, qui partage les 10 Go gratuits avec les photos) ; dépôt de
    la marque (INPI ≈ 190 € pour une classe, à faire avant de communiquer le nom) ;
    micro-entreprise (création gratuite, mais cotisations sur les revenus publicitaires,
    CFE dès la 2e année). **Hébergement** : choix du 21/11, le public aura **l'app des
    stores, pas un site** (le code est dans l'app) ; la règle de GitHub Pages contre les
    sites commerciaux ne vise donc pas l'app. Restent **en ligne** : les deux Workers
    (inchangés) et **quelques pages web exigées par les stores**, sans publicité :
    politique de confidentialité (Apple et Google), page de support (Apple), lien web pour
    demander la suppression de son compte (Google Play). La version web actuelle peut
    servir de version d'essai, ou être fermée.
  - **Stores** : un service numérique vendu dans l'app passe obligatoirement par l'achat
    intégré d'Apple et de Google, à leur commission.
  - **Vendre** suppose un statut (micro-entreprise, par exemple), des CGV, et la TVA :
    à voir avec quelqu'un de compétent avant la sortie.
  - **Brouillon du paragraphe** (à ajuster) : « *Pourquoi la sauvegarde cloud est
    payante ? Garage Manifest fonctionne entièrement sur ton téléphone, gratuitement et
    sans compte : ta collection et tes photos y restent. La sauvegarde cloud garde tes
    photos sur un serveur que nous louons. Son prix est celui de ce serveur et des frais
    de paiement, sans marge : nous ne gagnons rien dessus. Si tu ne la prends pas, rien
    ne change : tout reste sur ton appareil.* »

## 5. 🟡 Décisions produit en attente

- [ ] 🟡 **Version anglaise** (04/12, ta demande) : **en ligne depuis le 05/12** (v20.216.0, fusion sur
  ta demande, 23 bancs verts). Adresse à partager : **https://mcslec.github.io/garage-manifest1/en/**.
  Sur un téléphone déjà installé, l'avis « Mettre à jour » apparaît d'abord. À cocher quand tu
  l’auras vue sur ton téléphone.
- [ ] 🟡 **Tout en anglais** (06/12, ta demande : « si on coche anglais, tout tout tout doit être
  en anglais ») : **en ligne depuis le 06/12** (v20.217.0, fusion sur ta demande, 24 bancs verts) :
  1. les **notes « À savoir »**, signatures sonores et notes des générations : **3 579 textes**
     traduits (`gm-contenu-en.js`, chiffres contrôlés un par un contre le français) ; les
     libellés (« Series 1 », « Saloon / Estate ») et les noms anglais officiels (« 3 Series »,
     « C-Class ») aussi. `banc-anglais.js` ouvre les 1 080 fiches : plus une ligne en français ;
  2. les **pages Confidentialité et Aide** existent en anglais (`pages/en/`, le français fait foi)
     et Réglages ouvre celles de la langue de l'écran. Le **manifeste** garde sa description
     française (un seul manifeste pour l'app) : dis-le si tu veux la passer en anglais ;
  3. l'**e-mail du code** part en anglais pour un joueur anglophone, et le préavis d'inactivité est
     bilingue — **effectif après l'étape 21** de `TUTO-GRATUIT.md` (recoller le serveur, que
     l'étape apporte en même temps : `/sante` → `2026-12-06`).
  À cocher quand tu l'auras vu sur ton téléphone.
- [ ] 🟡 **Unités au choix** (07/12, ta demande, **en ligne** en v20.218.0) : Réglages → **Unités** : Métrique (par défaut, les
  chiffres du constructeur), kW, ou Impérial (hp, lb-ft, lb, mph). Tout l'affichage suit, notes et
  anecdotes comprises ; les données ne changent pas. À cocher quand tu l'auras essayé sur ton
  téléphone.

- [x] Spécification P0 reçue de ChatGPT (`design/SPEC-P0-CHATGPT.md`), confrontée au code
  (`design/SPEC-P0-ARBITRAGES.md`).
- [x] Arbitrages P0 rendus et parcours implémenté (v20.195.0, captures dans
  `design/p0-captures-apres/`).
- [x] **Maquette v2 validée** par le propriétaire le 21/11 (« oui à tout » sur les 8 points ci-dessous ; police : la condensée hébergée) :
  1. **Typo** : police système (zéro dépendance) ou police condensée « auto » hébergée dans
     le dépôt (licence libre, comme Leaflet) ?
  2. **Fiche en plein écran** (photo en tête, onglets Fiche · Photos · Ma prise) au lieu de la
     feuille basse ? Les boutons Flouter / Cadrer passent dans « ⋯ » ou l'onglet Photos.
  3. **Accueil Garage** : dernière prise + progression + mes marques + mon garage ; le
     catalogue complet derrière « Catalogue › ».
  4. **Pages marque** (nouvel écran) **sans logos ni slogans** officiels (risque stores).
  5. **Lien « série spéciale »** sur la fiche de base (599 GTB → 599 GTO) : demande une petite
     table de correspondance explicite (jamais déduite de l'identifiant).
  6. Bouton central : **appareil photo** au lieu du « + » ; onglets inchangés.
  7. Planches : j'ai reçu deux planches différentes (la 3e était identique à la 2e) ; j'ai pris
     la planche Giulia déjà dans `design/`. Si tu en as une plus récente, renvoie-la.
  8. **Ta photo de 599** dans la maquette : la verser dans le dépôt (public) ? Sinon elle reste
     hors du dépôt, plaque floutée ou non.
- [ ] 🟡 **Maquette v2, écran par écran** (ordre validé : fiche, Garage, révélation, pages marque, identification). **Fiche : en ligne depuis la 20.210.0** (plein écran, onglets Fiche · Photos · Ma prise). **Garage, pages marque, révélation : faits sur la branche le 21/11** (captures avant / après envoyées), avec la barre de défilement retirée sur téléphone et le thème clair réparé ; en ligne au prochain « merge ». **Identification et bouton central appareil photo : faits sur la branche le 24/11** (captures avant / après envoyées) : la maquette est entièrement mise en œuvre. À cocher quand tu auras tout vu sur ton téléphone.
- [ ] 🟡 **Fiche voiture à aligner sur les maquettes** (`design/maquette-fiche-giulia*.png`) :
  aujourd'hui deux pages à faire glisser, sans onglets ni grille à icônes. Chantier à lancer
  sur ton « go », écarts de données déjà listés dans `DESIGN.md` §0.
  → *Note du 24/11 :* **dépassée par la maquette v2** : la fiche plein écran à onglets
  (Fiche · Photos · Ma prise) est en ligne depuis la 20.210.0. Coche-la si elle te convient.

- [x] **Comptes en mode essai, gratuit** (« go comptes essai », fait le 01/10, v20.196.0 — à toi : §2, voie gratuite) : je rends R2 facultatif
  dans `compte-worker.js` (sauvegarde de la collection **sans les photos** quand
  `PHOTOS` est absent, refus net des envois de photos, banc mis à jour). Resend sans
  domaine n'écrit qu'à ton adresse : ça sert à éprouver le parcours de connexion sur
  ton téléphone, pas à ouvrir les comptes au public.
- [x] Sauvegarde cloud **manuelle** ou **automatique** → **automatique** (ton « go synchro
  auto », 20/11 ; en ligne le 21/11, v20.206.0 ; essai concluant confirmé par toi le 21/11). Récupération à la connexion et à l'ouverture de l'app, envoi en
  arrière-plan quelques secondes après chaque geste ; désactivable dans Réglages › Compte.
- [x] **Essayer la synchro auto sur deux appareils** — **fait le 21/11** (« ça synchronise
  bien et c'est rapide », PC + téléphone, v20.208.0). Rappel de l'essai :
  connecte-toi sur le PC **et** sur le téléphone, capture une voiture sur l'un, rouvre
  l'app sur l'autre : elle doit y être, sans toucher « Sauvegarder » ni « Récupérer ».
  Dans Réglages › Compte, la ligne « Synchronisation automatique » dit « à jour ».
- [x] **Adresse e-mail dédiée pour « Envoyer un retour »** : `garagemanifest.app@gmail.com`,
  créée et donnée par toi le 21/11, inscrite dans l'app (`ADRESSE_RETOUR`, v20.208.0, en
  ligne au prochain « merge »). Elle est **publique** dans le code : c'est voulu, ce n'est
  pas ta perso.
- [ ] Photos sauvegardées : **toutes** (choix par défaut, dédupliquées) ou la
  couverture seulement.
- [ ] 🟡 **Séries spéciales Ferrari en entrées à part** (question du 21/11, capture d'une 599) :
  une série spéciale rangée en **déclinaison** (case à cocher) rapporte les points de sa base.
  **Fait sur la branche le 21/11** (ton « go séries spéciales »), en ligne au prochain
  « merge » : 599 GTO, Scuderia Spider 16M, 458 Speciale A, F12tdf et 812 Competizione
  en **Légendaire** ; 360 Challenge Stradale, 430 Scuderia, 458 Speciale et 488 Pista en
  **Épique** (volume jamais publié par Ferrari, estimé à plus de 1 000). Pista Spider et
  Competizione A restent des cases de leur série. Au passage, la F430 de base affichait
  510 ch (ceux de la Scuderia) : corrigée à 490. **À toi :** une photo déjà rangée sous la
  version de base (ta 599) passe sur sa série par **« Changer de modèle »** sur sa fiche.
  À cocher quand tu l'auras vu en ligne.
- [ ] **i18n (chantier B, option b)** : lancer le mécanisme `t("…")` ? Quelles
  langues en premier ?
- [ ] **Rouleau (chantier C)** : où apparaît la pellicule dans l'écran de
  capture, comment on ouvre une vue révélée (décision de design).
- [ ] **Chantier D** (0–100, v-max, consommation, carburant) : ~2 000 valeurs à
  sourcer — le lancer ?
- [ ] **Accès réseau** aux sites de fiches techniques (réglage de
  l'environnement Claude) : aujourd'hui seuls les résumés de recherche sont
  lisibles, ce qui ralentit le sourçage.
- [x] **Merger la PR #1** (fait le 19/11, sur ton « merge »).
- [ ] **« Continuer avec Google »** (script de Google autorisé par toi le 14/10,
  `CLAUDE.md` §1.2). **18/11 : identifiant créé (F1–F4) et inscrit dans l'app
  (v20.201.0).** Reste à toi, `TUTO-GRATUIT.md` **partie F** : l'essai après la fusion, dont **iPhone** (F8). Faits : variable
  `GOOGLE_CLIENT_ID` du serveur (F6, 18/11), utilisateur test (F5, 19/11), code secret
  du client remplacé (20/11).
  Apple : au passage en natif.
  ⏳ **Plus tard, avant d'ouvrir l'app au public : « Publier l'application »** chez
  Google. Le bouton reste grisé sans adresse de page d'accueil **et** de **politique
  de confidentialité publiée** (constaté le 18/11) : cette page dépend de tes
  mentions légales (§ ci-dessus). D'ici là, seuls les comptes Google « testeurs »
  peuvent utiliser le bouton ; les autres joueurs gardent le code par e-mail.
  Revue de sécurité du 14/10 faite, **deux défauts corrigés** (23/10). Conséquence
  voulue : Google ne marche que pour les adresses **Gmail** ou d'un domaine géré par
  Google ; les autres passent par le code e-mail. 🟡 Pour plus tard, si utile :
  « relier Google » depuis un compte déjà ouvert par code (l'adresse étant alors
  prouvée par le code) — rien à décider maintenant.
- [ ] 🟡 **Connexion Google et Apple** (questions des 07 et 09/10). **Recommandation :
  le compte reste le nôtre** (base D1, identifiant aléatoire — déjà le cas, jamais
  l'e-mail) ; Google, Apple et le code e-mail ne sont que des **façons de s'y
  connecter** (table `identites` : fournisseur + identifiant chez lui → notre compte,
  ajout sans migration). **Pas** de compte « de store » (Game Center, Play Jeux) comme
  compte principal : propre à une plateforme, il perdrait la collection d'un joueur
  qui change de téléphone, et n'existe pas dans la version web.
  **Quand :** Google **et** Apple **ensemble, au passage en app native** (§4 bis) —
  les 99 $ d'Apple seront payés de toute façon, la règle 4.8 impose Apple dès qu'on
  propose Google, et en natif la connexion passe par la fenêtre système : le
  problème de stockage séparé de l'iPhone (qui a tué le lien magique, `CLAUDE.md`
  §8 quinquies) disparaît. Le serveur peut être préparé et testé au banc avant, en
  sommeil. Google seul **en web** reste possible et gratuit, mais seulement après un
  essai réussi sur un **iPhone réel**. ⚠️ En web, **pas** le bandeau « One Tap » de
  Google : il exige de charger un script de Google dans l'app (contraire à
  `CLAUDE.md` §1.2, « jamais de CDN »), qui contacte Google à chaque ouverture. À la
  place : la page de connexion Google classique par redirection (OAuth avec PKCE),
  deux touchers de plus, aucun code tiers dans l'app. Prérequis : parties B et C
  faites (le serveur de comptes doit exister). Mot-clé : « go google web ».
  **Pièges écrits d'avance :** relier par l'identifiant stable du fournisseur
  (`sub`), jamais par l'e-mail ; fusionner avec un compte e-mail existant seulement
  si le fournisseur **certifie** l'adresse (`email_verified`), sinon prise de compte
  possible ; Apple « Masquer mon e-mail » donne une adresse relais, qui ne reçoit nos
  e-mails que si notre **domaine** est déclaré chez Apple ; Apple ne transmet nom et
  e-mail qu'à la **première** connexion ; supprimer un compte doit **révoquer** son
  jeton Apple ; Google et Apple à ajouter aux destinataires de `CONFIDENTIALITE.md`.
- [ ] 🟡 **Déployer le relais depuis GitHub** (« Builds » de Cloudflare) **après** la
  fusion de la PR #1, branche `main` uniquement : « merge » deviendrait aussi le feu
  vert du déploiement, et la production serait par construction égale au dépôt.
  Pas avant : le relais de `main` est l'ancien (Claude Haiku, sans clé → panne).
  **Débloqué depuis le 19/11** : la PR #1 est fusionnée, `main` porte le relais actuel.
  Demande un fichier `wrangler` pour le relais, à écrire pour qu'il n'efface pas
  les réglages du tableau de bord.
- [ ] 🟡 **Empreintes d'IP scellées par un secret** (HMAC au lieu de SHA-256 simple).
  Une IPv4 n'a que 4 milliards de valeurs : son empreinte SHA-256 se retrouve par
  essai exhaustif en quelques secondes sur une carte graphique. Aujourd'hui, la
  vraie protection est la durée courte (purge sous 48 h). Avec un secret, une copie
  de la base ne révélerait plus aucune IP. Coût : un secret de plus à coller par
  toi dans chaque Worker. Concerne le relais **et** le serveur de comptes.
