# CLAUDE.md — Règles de travail sur Garage Manifest

> **Rôle de ce fichier.** Contrat d'ingénierie pour toute intervention automatisée
> (Claude Code ou autre) sur ce dépôt. Il fige les **invariants** qui ne se
> discutent pas, les **contrats** entre modules qui cassent en silence si on les
> ignore, et les **conventions de données** qui garantissent qu'aucun chiffre
> n'est inventé. Le *pourquoi* (décisions, historique des chantiers) vit dans
> `CONTEXT.md` ; le *quoi/comment fonctionnel* vit dans `README.md`. Ce fichier-ci
> porte le *comment travailler sans rien casser*.
>
> Règle d'or : **une contrainte marquée « invariant » ne se contourne pas par
> défaut.** Toute proposition qui la remet en cause doit être argumentée
> explicitement et validée, jamais appliquée d'office.

---

## 0. Le projet en une phrase

Garage Manifest est une **PWA vanilla** (« Pokédex pour voitures ») déployée en
statique sur GitHub Pages. Aucun build, aucune dépendance, aucun serveur : le
code livré *est* le code exécuté.

Trois fichiers portent la logique, et ils ont chacun un rôle strict :

| Fichier | Rôle | Ce qu'on y touche |
|---|---|---|
| `index.html` | L'application entière (HTML + CSS + JS + catalogue `CARS`) | Par **patchs ciblés** uniquement (voir §1) |
| `gm-specs.js` | Couche **additive** de fiches techniques, générations, catalogue étendu | Module autonome, se greffe seul |
| `sw.js` | Service worker (cache app-shell → hors-ligne) | `VERSION` à incrémenter à chaque livraison (voir §5) |

---

## 0 bis. Règles permanentes du propriétaire (à respecter d'une session à l'autre)

> 🧭 **Nouvelle session ? Lis d'abord `PASSATION.md`** : état réel de la production
> (prouvé, avec la source), prochaine étape concrète, décisions en attente, pièges
> déjà payés. Mets-le à jour en fin de session.

Posées au fil des échanges. Une nouvelle session ne voit **pas** les conversations
précédentes : ces règles n'existent que parce qu'elles sont écrites ici.

| Règle | Origine |
|---|---|
| **Branche de travail : `claude/create-claude-documentation-8eo2t7`** (PR #1). Ne jamais repartir de `main`, qui a plus de 100 commits de retard | Continuité du chantier |
| **Jamais de merge de la PR #1 sans demande explicite** (« merge »). `main` = l'app en ligne | Propriétaire, 22/09 |
| **Rien de payant pour l'instant** : offres gratuites seulement, **aucune carte bancaire** nulle part (`RESTE-A-FAIRE.md` §0) | Propriétaire, 01/10 |
| **Les clés et secrets ne passent jamais par la conversation** : le propriétaire les colle lui-même dans Cloudflare (type *Secret*). Ne jamais en créer une qui s'afficherait dans l'échange (connecteur Resend compris) | Tuto, 01/10 |
| **Le tableau de bord Cloudflare fait foi, pas le dépôt.** Le relais déployé n'est pas `ai-relay-worker.js` du dépôt (voir `CONTEXT.md`, relais) : constater avant d'affirmer | Erreur du 02/10 |
| **Aucune modification d'un compte du propriétaire** (Cloudflare, Resend…) **sans annoncer l'action et attendre son « go »** | Propriétaire, 02/10 |
| **`RESTE-A-FAIRE.md` : une ligne n'est cochée que si le propriétaire dit qu'elle est faite**, jamais par déduction | Propriétaire |
| **Une question en attente se pose une fois**, puis vit dans `RESTE-A-FAIRE.md` (§8 sexies) ; pas de vérification programmée de la PR | Propriétaire, 30/09 |
| **Point d'entrée pour les déploiements : `TUTO-GRATUIT.md`** (tout dans le navigateur, le propriétaire n'utilise pas la ligne de commande) | 01/10 |
| **Le moment est délégué** : ce qui est utile et bon à faire *maintenant* (code, bancs, revues en lecture seule, docs, commits et push sur la branche de travail), l'agent le fait sans redemander. **Restent sur demande explicite** : le merge, toute dépense, les secrets. **Restent annoncées avec « go »** : les modifications d'un compte du propriétaire (lignes ci-dessus, inchangées) | Propriétaire, 26/10 (« si c'est utile et bon de le faire maintenant, tu le fais ») |
| **Commit seulement quand TOUS les bancs sont verts, et alors automatiquement** : suite complète au vert → commit et push sur la branche de travail **sans redemander** ; un banc rouge → on corrige et on relance, rien n'est commité entre-temps. Le merge reste sur « merge » | Propriétaire, 04/12 (« quand tous les bancs seront au vert je te laisserai commit », puis « tu peux faire ça automatiquement ») |

---

## 1. Contraintes d'architecture (INVARIANTS)

Ces choix sont structurants. Les casser, c'est casser le modèle de déploiement,
l'auditabilité ou le fonctionnement hors-ligne.

### 1.1 — `index.html` unique et auto-contenu
L'application (HTML, CSS, JS applicatif, catalogue `CARS`) tient dans **un seul
fichier** `index.html`. Les modules `gm-*.js` sont chargés **à côté**, en réseau-
d'abord. Justification : déployable par simple copie, hébergement statique
gratuit, et **auditabilité totale** — le code livré est lisible d'un bloc.

### 1.2 — Vanilla JS, zéro dépendance
Pas de framework, pas de bundler, pas de `npm install`, pas d'étape de build.
Justification : rien à télécharger à l'exécution (donc réellement hors-ligne),
aucune chaîne de dépendances à maintenir, aucune rupture liée à une montée de
version tierce. **N'introduis jamais de dépendance externe** (CDN, package, lib)
sans que ce soit explicitement demandé et argumenté.

**Bibliothèques tierces : Leaflet et protomaps-leaflet (carte), HÉBERGÉES DANS LE DÉPÔT** —
même règle pour la **police des titres** (Barlow Condensed, `vendor/barlow-condensed/`, OFL,
décision du propriétaire du 21/11 : « oui à tout » sur la maquette v2) — Leaflet :
`vendor/leaflet/`, v1.9.4 tirée du registre npm, licence BSD-2 jointe. Jusqu'au
29/09 elle était chargée depuis cdnjs sans contrôle d'intégrité : un CDN
compromis aurait exécuté son code dans l'app, et la carte ne s'affichait pas
hors ligne. **Jamais de CDN** : une bibliothèque indispensable se copie dans
`vendor/`, se met en cache (`EXTRAS` de `sw.js`) et se teste (`banc-carte.js`).
Les **tuiles** de la carte (images OpenStreetMap) restent externes tant que
`CARTE_URL` est vide.

**Carte à nous** (`cloud/CARTE.md`) : `protomaps-leaflet` 5.1.0 (npm, BSD-3,
`vendor/protomaps-leaflet/`, licences des composants embarqués jointes) dessine
un fichier PMTiles posé sur **notre** stockage R2, lu par requêtes Range. Dès
que `CARTE_URL` est renseignée : **zéro requête tierce, y compris en cas
d'échec** — jamais de repli silencieux vers OpenStreetMap. L'attribution
« © OpenStreetMap » reste affichée : c'est la licence ODbL des **données**,
indépendante de l'hébergeur. Banc : `banc-carte-perso.js`.

**Exception autorisée : le script de connexion Google** (`https://accounts.google.com/gsi/client`),
**décision explicite du propriétaire du 14/10** (« j'autorise le code de Google »), pour
le bouton « Continuer avec Google ». Il ne peut pas être hébergé chez nous (Google le
sert et le fait évoluer seul). Ce qui en limite la portée, et qui ne se relâche pas :
**chargé seulement si `GOOGLE_CLIENT_ID` est renseigné** (vide = aucune requête vers
Google, vérifié au banc), **seulement à l'affichage du panneau Compte et hors
connexion** (jamais au démarrage de l'app), **jamais mis en cache** (`sw.js` laisse
passer les autres domaines), et **jamais le seul chemin** : le code par e-mail reste
proposé, y compris quand le script ne charge pas. Le jeton qu'il rend n'est **cru
que par le serveur**, qui en vérifie la signature (§8 quinquies). Toute autre
bibliothèque tierce reste soumise à la règle « jamais de CDN ».

### 1.3 — Jamais réécrire `index.html` en entier
`index.html` fait ~3 900 lignes et concentre l'app complète. **Interdiction de le
régénérer, de le reformater globalement, ou de le remplacer d'un bloc.**
On travaille **par patchs ciblés** : on localise la zone (fonction, bloc `const`,
handler), on édite le strict nécessaire, on laisse le reste identique au caractère
près.

- **Pourquoi.** Une réécriture globale (a) rend la revue impossible — on ne peut
  plus distinguer le changement voulu du bruit de reformatage ; (b) fait perdre
  silencieusement des correctifs ponctuels accumulés (bugs `cyl:0`, rareté
  géographique Ram/F-150, etc.) ; (c) casse le `diff` git qui est la seule trace
  d'audit du projet.
- **En pratique.** Utilise des remplacements de chaîne exacts et uniques.
  Si une modification touche beaucoup d'endroits, fais **plusieurs petits patchs
  ciblés**, pas un gros remplacement. Le même principe s'applique à `gm-specs.js`
  (~14 700 lignes) : additif et localisé, jamais réécrit.

### 1.4 — Persistance et hors-ligne
- **IndexedDB** (base `garage-manifest`, store `spots`) pour la collection et les
  photos — volume élevé, asynchrone, quota large. Repli **en mémoire** si
  IndexedDB est indisponible (bac à sable, aperçu) : l'app tourne, sans
  persistance. Ne remplace pas ce mécanisme par `localStorage`.
  (Seule exception, voulue : `gm-compte.js` garde son **jeton de session** dans
  `localStorage` — une préférence d'appareil, pas une donnée de collection.)
- **Service worker** (`sw.js`) pour l'installabilité et la consultation hors-ligne.

### 1.5 — Aucun secret côté client
La reconnaissance photo passe par un relais **Cloudflare Workers**
(`ai-relay-worker.js`, déployé à part). La clé du modèle ne doit **jamais** vivre
dans le navigateur. Le client envoie `POST {image: dataURL}` et reçoit
`[{brand, model, confidence}]` ; le rapprochement catalogue se fait **côté client**
dans `index.html` (`matchCatalog`).

**Protections du relais** (29/09, `banc-relais.js`) : l'adresse du relais est
publique, **CORS n'est pas une protection** (un script n'envoie pas d'Origin).
Ce qui protège la facture : des **quotas dans D1** pris d'un bloc — par appareil
sans compte, par compte connecté, et pour tout le service (`QUOTA_IA_*`) —,
une image ≤ 2 Mo en JPEG/PNG/WebP, une **route unique** (`POST /`), aucune erreur
détaillée renvoyée, et **503 sans base D1** (jamais de relais ouvert). Aucun
compte n'est exigé pour capturer. Côté app, le jeton de session n'est envoyé
**qu'au relais officiel** (`AI_ENDPOINT_DEFAULT`), jamais à un relais
personnalisé. La comparaison ignore les « / » finaux et **rien d'autre** (F-7, 19/11 :
l'adresse officielle saisie avec « / » consommait le quota anonyme) ; un hôte qui
*commence* comme le relais officiel reste un autre serveur (banc). `/notify` n'existe plus.

**Interrupteur « Reconnaissance automatique »** (01/12, décision du propriétaire : la
reconnaissance reste, activée par défaut) : Réglages › Application. Coupée, `afterPhoto()`
passe **directement** au choix manuel : **aucune requête** vers le relais, quel qu'il soit
(`banc-p0.js` compte les appels, mutations détectées). C'est une préférence d'appareil
(`localStorage` `gm-reco`, valeur `off` seulement — absente = activée), comme le jeton de
session (§1.4). Toute nouvelle voie d'envoi d'une photo à l'IA doit la respecter.

**Fournisseur au choix** (30/09) : `IA_FOURNISSEUR` = `anthropic` (défaut) ou
`gemini` ; `IA_SECOURS` facultatif, appelé **seulement** si le premier échoue —
jamais de secours implicite (dépense surprise). Même prompt, mêmes quotas, même
contrat de réponse : un nouveau fournisseur s'ajoute comme une entrée de
`FOURNISSEURS` (clé en **en-tête**, jamais dans l'URL), et `banc-relais.js`
repasse. Une erreur de configuration refuse **avant** de consommer un quota.

Même règle pour les **comptes** (§8 quinquies) : le serveur `cloud/compte-worker.js`
se déploie à part ; la clé d'envoi d'e-mails (`RESEND_API_KEY`) est un secret du
Worker. Le navigateur ne porte que l'adresse publique du Worker (`COMPTE_URL`) et
un jeton de session propre à l'utilisateur.

> ℹ️ **« Aucun serveur » (§0) reste vrai pour l'app** : elle fonctionne entière
> sans compte. Les deux Workers sont des services **facultatifs** ; l'app ne doit
> jamais dépendre de leur disponibilité pour afficher, capturer ou collectionner.

---

## 2. Architecture de `gm-specs.js`

### 2.1 — Un IIFE, une seule fuite globale
Tout le module est une **IIFE** (`(function (global) { 'use strict'; … })(window)`).
Toutes les structures internes — `SPECS`, `GENS`, `MAP`, `MOTOR_SPECS`,
`CATALOGUE_PLUS`, `CHAMPS`, `DERIVES`, fonctions de rendu et de greffe — sont
**privées à la clôture**. Le **seul** symbole exposé est `window.GMSpecs`, l'objet
`API` défini en fin de fichier.

- **Conséquence critique (bug déjà rencontré).** Depuis `index.html`, il est
  **interdit** de tester `typeof MOTOR_SPECS !== "undefined"` ou de lire `GENS`,
  `MAP`, `SPECS` directement : ces noms n'existent pas dans le scope global, la
  garde est donc *toujours fausse* et échoue **en silence** (aucune erreur JS,
  le rendu est simplement vide). Tout accès depuis `index.html` passe par
  `window.GMSpecs.MOTOR_SPECS`, `window.GMSpecs.GENS`, `window.GMSpecs.MAP`, etc.
- **Leçon.** `node --check` valide la *syntaxe*, pas le *comportement*. Tout
  câblage entre `index.html` et `gm-specs.js` doit être vérifié par une exécution
  réelle (banc navigateur, voir §6), jamais par la seule lecture du code.

### 2.2 — Les quatre structures de données
| Structure | Clé | Contenu | Rôle |
|---|---|---|---|
| `SPECS` | clé de spec (`'alfa-giulia'`) | fiche **plate** : `ch, nm, kg, cyl, arch, adm, pos, tx, bv, rupteur, prod, note, son, surnom, flou[]` | La fiche technique mono-moteur du modèle |
| `GENS` | **id catalogue** ⚠️ | tableau de générations, format **positionnel** (voir §4.3) | Bloc « Générations & motorisations » (texte libre) |
| `MAP` | **id catalogue** → **clé de spec** | table de correspondance | Relie une entrée du catalogue à sa fiche `SPECS`/`GENS` |
| `MOTOR_SPECS` | **id catalogue** | `{ types:[{ id, label, variants:[{ id, label, ch, nm, kg, cyl, arch, adm, pos, tx, bv, note }] }] }` | Sélecteur multi-motorisations |

> ⚠️ **`GENS` et `SPECS` ne sont PAS indexés pareil.** `SPECS` l'est par clé
> de fiche (on y arrive via `MAP[id]`) ; `GENS` l'est par **id catalogue**,
> directement — `gensHTML()` lit `GENS[idCatalogue]`, sans passer par `MAP`.
> Pour 28 voitures les deux diffèrent (`landrover-rangerover` → fiche
> `range-rover`). Ranger des générations sous la clé de fiche, ou les lire
> par elle, les rend invisibles **sans aucune erreur**. Ce tableau affirmait
> l'inverse jusqu'au 24/09 : `fichePourInterface()` a été écrite d'après lui
> et renvoyait `generations: null` pour ces 28 voitures. Le banc d'audit
> signale désormais tout bloc `GENS` orphelin (contrôle D ter).

Points de conception à respecter :
- **`MOTOR_SPECS` est purement additif.** Il ne modifie ni `SPECS`, ni `GENS`, ni
  `MAP`. Les fiches mono-moteur existantes restent intactes quand on ajoute des
  motorisations.
- Les champs d'une variante `MOTOR_SPECS` sont **exactement ceux de `SPECS`**,
  donc directement consommables par `DERIVES.calc()` (kg/ch, ch/t, ch/L, Nm/L,
  kg/Nm) sans logique de ratio supplémentaire.
- **Rien n'est stocké s'il peut être calculé.** Les ratios (`DERIVES`) sont des
  fonctions de deux données, jamais des champs. Stocker un ratio, c'est garantir
  une incohérence le jour où l'une des deux valeurs change.
- **La rareté « fiche technique » (`PALIERS_RARETE`) est dérivée** du volume de
  production (`log10`), pas écrite à la main. ⚠️ À ne pas confondre avec `RARITY`
  (6 paliers, saisie manuelle, dans `index.html`) qui pilote la rareté réellement
  **affichée dans le jeu**. Les deux systèmes coexistent sans lien automatique.

### 2.3 — Règle des deux catalogues : `CARS` + `CATALOGUE_PLUS`
Le catalogue réel affiché est la **fusion** de deux sources, réunies au démarrage
par `etendreCatalogue()` :

```
CARS            (dans index.html)      ← source historique
CATALOGUE_PLUS  (dans gm-specs.js)     ← extension additive
        └──── etendreCatalogue() ────► catalogue complet
```

**Toute vérification « cette voiture existe-t-elle dans le catalogue ? » doit
interroger les DEUX sources.** Ne jamais conclure à une absence en n'ayant
regardé que `CARS`.

- **Pourquoi cette règle est écrite noir sur blanc.** L'oubli de
  `CATALOGUE_PLUS` a déjà provoqué des erreurs : croire à tort que les M2 CS /
  M4 CSL manquaient, et écarter des candidats `MOTOR_SPECS` (audi-s4, audi-s5,
  toyota-supra-mk3) qui existaient en réalité dans `CATALOGUE_PLUS`.
- Un ajout de modèle « complet » se répercute donc potentiellement dans
  **quatre** structures cohérentes : `CATALOGUE_PLUS` (existence + identité),
  `SPECS` (fiche technique), `GENS` (générations) et `MAP` (correspondance).

### 2.4 — Retirer une entrée = déclarer une fusion (INVARIANT)
Un id retiré du catalogue **ne supprime pas** les prises enregistrées sous cet
id : elles restent dans IndexedDB, mais `init()` ne charge que les ids connus
(`CARS_BY_ID[rec.carId]`). La voiture disparaît donc de la collection du joueur,
**sans message**. Ce défaut a touché les 21 doublons retirés avant le 28/09.

- **Le seul moyen de retirer un id est `FUSIONS`** (gm-specs.js) :
  `'id-retire': { vers:'id-conserve', declinaison:'…' }`. `DOUBLONS_A_RETIRER`
  en est **dérivé** — on ne peut plus retirer sans dire où va la collection.
- `declinaison` (facultatif) est le libellé **exact** d'une case de
  `VARIANTS[vers]` : quand l'entrée retirée désignait une génération
  (« Celica GT-Four (ST185) »), le joueur la retrouve cochée.
- **La migration vit dans `index.html`** (`fusionVers` / `fusionnerPrise`,
  appelées au démarrage et à l'import), via `window.GMSpecs.fusionDe()`.
  La prise conservée fait autorité (date, lieu, couverture) ; l'autre apporte
  photos, note et déclinaisons. Idempotente : relancée, elle ne double rien.
- **Fusionner plutôt que supprimer.** Deux entrées qui décrivent la même voiture
  deviennent une entrée + une **génération** (`GENS`, donc une case de
  déclinaison) ou une **motorisation** (`MOTOR_SPECS`), selon la règle GTA.
- Contrôles : `banc-audit.js` (cible existante, déclinaison existante) et
  `banc-fusions.js` (migration réelle dans Chromium + IndexedDB, 19 tests).

---

## 3. Contrat DOM entre `index.html` et `gm-specs.js`

`gm-specs.js` ne connaît pas l'implémentation d'`index.html` : il communique avec
lui **uniquement par des marqueurs `data-*` dans le DOM**. Ces attributs sont un
**contrat** — les renommer ou les retirer casse la greffe en silence.

Mécanique : un `MutationObserver` surveille `#overlay`. Dès qu'une fiche s'ouvre,
`greffer()` repère la voiture par le titre `.info-head h2`, résout son id, puis
injecte `blocHTML(id)` en fin de dernière page (fiche technique + générations +
moteurs).

| Marqueur | Posé par | Lu par | Effet |
|---|---|---|---|
| `[data-verrou]` | `index.html`, sur une voiture **non spottée** | `greffer()` | Si présent → **on ne greffe RIEN**. Le verrou de collection est une mécanique de jeu qui doit survivre à tout re-design. |
| `[data-car-id]` | `index.html`, sur `.detail-shell` | `greffer()` | L'**id** de la voiture affichée. Remplace la résolution par le texte du titre, qui greffait la fiche d'une voiture du catalogue sur une « Non classé » homonyme. Sur un id `custom:` → **aucune fiche**. Le titre reste un repli pour un `index.html` plus ancien encore en cache. |
| `[data-moto-actif="typeId\|variantId"]` | `index.html`, sur le sélecteur de motorisation | `varianteActive()` puis `greffer()` | Indique la motorisation choisie. La fiche greffée est alors recalculée **pour cette variante** (`ficheHTML(id, variante)`) : champs mécaniques de la variante, mais note/surnom/production/son du modèle ; le `rupteur` est **retiré** car propre à un seul moteur. |

Règles à ne jamais enfreindre :
- **Le verrou est étanche.** `greffer()` doit sortir immédiatement si
  `[data-verrou]` est présent — sinon masse/couple/ratios fuient sur des voitures
  non collectées (bug déjà corrigé au banc navigateur).
- **Les chiffres greffés suivent la motorisation active.** Toute variante lue via
  `[data-moto-actif]` doit recalculer la fiche ; ne jamais laisser les chiffres
  d'une variante afficher ceux d'une autre (bug déjà corrigé : Giulia Diesel qui
  affichait le couple de la 2.0 essence, M4 CS avec la masse de la G82).
- **Un seul bloc de chaque.** Ne pas dupliquer le bloc « Générations » entre
  `index.html` et `gm-specs.js`.
- **Bouton retour du téléphone** (19/11, `banc-retour.js`) : `index.html` compte les
  « couches » ouvertes dans le DOM (onglet autre que Collection, `#overlay`, puis les
  écrans posés dessus) et aligne l'historique sur ce compte ; « retour » ferme la couche
  du dessus par **son propre bouton d'annulation**. ⚠️ **Tout nouvel écran plein écran**
  posé sur `body` (par `index.html` ou `gm-specs.js`) **s'ajoute à `COUCHES_RETOUR`**,
  avec son id et son bouton de fermeture — sinon « retour » fermerait la fiche **sous**
  lui. Ne jamais appeler `history.pushState` ailleurs : l'historique est **dérivé** du
  DOM, le tenir à la main en deux endroits le désynchroniserait. Pendant que la page est
  quittée (`beforeunload`), l'historique n'est plus touché : un `history.go()` lancé après
  `location.reload()` **annule** le rechargement (retouches de `gm-specs.js`, constaté au banc).
  ⚠️ **Tout lien vers une autre application** (`mailto:`, `tel:`…) passe par `ouvrirExterne()` :
  Chromium déclenche `beforeunload` sur un tel lien **alors que la page reste** (20/11, banc) ;
  ouvert autrement, il couperait le suivi du bouton retour jusqu'au rechargement. La garde dure
  **une seconde** après le clic (un navigateur peut déclencher l'événement en différé, 21/11).
- **Fiche redessinée = position gardée** (20/11, `banc-dom.js`) : `openDetail()` sur la voiture
  **déjà ouverte** (motorisation choisie, favori, couverture…) garde la page du carrousel et
  le défilement, restaurés tout de suite **et** après la greffe de `gm-specs.js` (qui allonge
  la page fiche). Sinon choisir Essence / Diesel ramenait sur la photo. Une autre voiture, ou
  une fiche rouverte, repart de la photo. Depuis la fiche plein écran (21/11), la remise se
  refait aussi **à chaque recalcul de hauteur du carrousel** pendant 800 ms : sans cela, le
  navigateur bornait le défilement à une page encore courte (vérifié par mutation).
- **Fiche plein écran à onglets** (21/11, maquette v2, `DESIGN.md` §3) : en-tête `.fx-hero`
  (photo de couverture) + identité, puis onglets **Fiche · Photos · Ma prise** qui réutilisent
  le mécanisme des points (`#dots`, `data-dot`, `.on`). Contrats à ne pas casser :
  - la grande photo d'en-tête n'est **pas** `.detail-hero` : les outils de `gm-specs.js`
    (flouter, cadrer, corbeille, enregistrer) s'accrochent au **premier** `.detail-hero`, qui
    vit dans l'onglet Photos ; l'en-tête reste sans surcharge ;
  - la Fiche est la **première** page : `greffer()` cible la page qui porte `.detail-shell`
    (repli : la dernière, pour un `index.html` ancien) ;
  - `.info-head` reste dans la page Fiche, **masqué à l'œil** seulement (lu par gm-specs) ;
  - « Changer de modèle » se range dans `[data-gcl-ici]` (onglet Ma prise) et **ne s'affiche
    pas** sur une voiture verrouillée ;
  - la puissance tirée de la fiche technique (sans `INFO.hp`) n'apparaît **que** sur une
    voiture capturée : le verrou reste étanche (`banc-dom.js`, mutations détectées).
  - **Séries spéciales** : la Fiche liste les séries d'une base, ou renvoie à sa base, d'après
    `GMSpecs.seriesSpeciales()` / `baseDeSerie()` (table `SERIES_SPECIALES`, écrite à la main,
    contrôlée par `banc-audit.js`).
  - **Onglets alignés** (01/12, capture du propriétaire : « Ma prise » décalée de 16 px) :
    `.sheet.fiche .sh-body` porte `scrollbar-gutter:stable`. La Fiche, longue, a une barre de
    défilement verticale que les onglets courts n'ont pas : la largeur du carrousel changeait
    (385 ↔ 393 px) et le `scrollLeft`, calculé sur l'ancienne largeur, laissait 8 px de décalage
    **par rang d'onglet**. La place de la barre est désormais réservée en permanence. Ne pas
    retirer : `banc-dom.js` mesure l'écart de chaque onglet (souris **et** tactile, navigateur
    lancé avec ses barres) et le détecte (mutation : 8 / 16 px).
- **Accueil du Garage, pages marque, liste des marques** (21/11, maquette v2, lot 2,
  `banc-dom.js`) :
  - l'accueil (« Dernière prise », « Mes marques », « Mon garage ») n'existe **qu'avec au moins
    une prise** : un garage vide garde le catalogue seul ;
  - **pas de logo ni de slogan de marque** (marques déposées, risque store) : monogramme de
    2 lettres + couleur d'accent (`ACCENT_MARQUE`), photo de tête = la meilleure prise du joueur ;
  - **écrans empilés dans `#overlay`** (`pileRetour`) : page marque → fiche → série… « Fermer »
    (`[data-close]`) rouvre l'écran d'en dessous ; `closeOverlay()` vide la pile (sinon une
    fiche ouverte plus tard rouvrirait un écran d'une autre visite) ; rouvrir l'écran **déjà**
    affiché ne l'empile pas (clé `marque:` / `liste` / `fiche:`). `#overlay` reste **une seule
    couche** pour le bouton retour du téléphone : chaque « retour » dépile un écran, prouvé au
    banc par `history.back()` ;
  - une page marque ne liste **que ses** séries spéciales (toutes sont Ferrari aujourd'hui : le
    banc le vérifie donc sur une **autre** marque) ;
  - ⚠️ **préfixes de classes** : `index.html` utilise `fx-` (fiche), `gx-` (accueil), `mq-`
    (marques), `ix-` (identification), `sx-` (sélecteurs). **Jamais `gm-`**, réservé à `gm-specs.js` :
    un `.gm-liste` d'`index.html` héritait des marges de celui de gm-specs (constaté le 21/11).
  - **« À la une » au choix** (04/12, demande du propriétaire, `banc-dom.js`) : dernière prise, la
    plus exotique (rareté de **jeu** la plus haute ; à égalité, la plus récente) ou une voiture
    choisie. Seul le **choix** est stocké (`META.vitrine` = `{ mode, id?, maj }`) ; la voiture
    affichée est **dérivée** à chaque rendu (`priseALaUne`) : une prise plus rare passe à la une
    seule, une voiture choisie puis retirée cède la place à la dernière prise. `META.vitrine` passe
    `sanitizeVitrine` à l'import **et** au démarrage (mode connu, id au format du catalogue ou
    `custom:`, date valide) ; entre deux appareils, le choix le **plus récent** gagne (`maj`). Le
    libellé est un bouton **frère** de celui qui ouvre la fiche (jamais imbriqué). La grille de la
    feuille porte `data-une-car`, **pas** `data-car` (sinon toucher une vignette ouvrirait la fiche).
- **Sélecteurs du catalogue** (04/12, « les menus déroulants font cheap », `banc-dom.js`) : plus
  aucun `<select>` natif dans les filtres. Quatre cartes `.sx-puce` (`#brandSel`, `#countrySel`,
  `#catSel`, `#sortSel`, valeur courante dans `data-valeur`) ouvrent une **feuille de l'app** dans
  `#overlay` (`openSheet(…, "sx")`, `role="dialog"`, options `role="radio"` + `aria-checked`) :
  recherche sans casse ni accents, « Au garage » d'abord, progression « 3 / 50 ». Le filtre
  **pays** existait sans aucun contrôle visible (posé depuis « Complétude par pays ») : il a sa
  carte. Une valeur choisie n'est acceptée que si elle figure dans les listes du catalogue
  (`brands`, `countries`, `cats`, `TRIS`). ⚠️ `data-pick` est **déjà pris** (choix de voiture de la
  capture) : les options portent `data-sx-val`.
- **Repliables** (04/12) : un seul chevron, **dessiné en CSS** aux couleurs des jetons, pivote à
  l'ouverture — « Progression » (`.gst-c`, sur `aria-expanded`) et les `<details>` de `gm-specs.js`
  (`.gmm`, `.gcl`, sur `[open]`). Jamais de caractères ▼ ▲ (rendu variable selon la police).
- **Identification** (24/11, maquette v2, dernier écran, `banc-p0.js`) : la capture reste **une**
  feuille (`#capBody`, rendue par étape) ; elle passe **plein écran** (`ix-plein` sur `.scrim` et
  `.sheet`) dès qu'une photo existe, le choix de la source restant une feuille basse (un menu).
  Photo dans un viseur à 4 coins (`.p0-ph .ix-coins`), ligne de balayage pendant l'analyse (coupée
  en mouvement réduit). Résultat « trouvé » : marque, modèle en titre condensé, pays · catégorie ·
  années (comme la fiche), confiance sur une jauge **égale** au % affiché. **« Voir les autres
  pistes »** n'existe que si le matcher a gardé d'autres candidats — ce sont surtout les **versions
  voisines** (Giulia → GTAm, Quadrifoglio), jamais la voiture trouvée répétée. Repères gardés pour
  le banc : `role="status"`, `[data-cap="choix"].btn`, `.p0-cand`, `[data-cap="manuel"]`. ⚠️ Deux
  règles de même poids : la dernière déclarée gagne — `.p0-k.ix-ok` et `.p0-lien.ix-pistes` sont
  doublés exprès (sinon vert perdu, flèche renvoyée à la ligne, constaté au banc). Le bouton
  central de la barre est un **appareil photo** (maquette v2, point 6).
- **Couleurs : toujours par jeton**, jamais en dur dans une règle (21/11). Le fond des barres
  fixes était écrit `rgba(11,11,13,.92)` : en thème clair, titre, compteur et onglet actif
  passaient en sombre sur sombre (contraste 1,06:1, en ligne jusqu'en 20.210.0). Jetons
  `--barre` (RVB, pour garder la transparence) et `--piste` (jauges), redéfinis dans les
  **deux** blocs clairs (`[data-theme="light"]` et `system` + OS clair). `banc-theme.js` mesure
  le contraste WCAG (≥ 4,5) dans les trois cas.
- **Barre de défilement** (21/11, capture du propriétaire) : **aucune sur écran tactile**
  (`@media (pointer:coarse)`). Le style `::-webkit-scrollbar` global faisait afficher à Chrome
  Android une barre **permanente** de 8 px qui décalait le contenu. La souris garde la sienne.
  ⚠️ Playwright lance Chromium avec `--hide-scrollbars` : un test de barre y passe **toujours**.
  `banc-dom.js` mesure donc dans un navigateur lancé sans cette option (vérifié par mutation).
- **Carte** : `#huntMap` porte `isolation:isolate`. Les calques de Leaflet (z-index 400
  à 1000) passaient sinon **devant les fiches** (50) ouvertes depuis la carte (19/11).
  Carte **toujours sombre** : les tuiles OpenStreetMap sont inversées par un filtre CSS ;
  **notre** carte (`map-nous`, `CARTE_URL` renseignée) utilise le style **sombre natif** de
  protomaps, sans filtre (24/11, `banc-carte-perso.js` mesure les pixels peints).

---

## 3 ter. Langues — français / anglais (`GMI18n`, 04/12)

**Une seule base de code, jamais de copie de l'app par langue.** Chaque texte d'interface passe
par une clé ; la langue est fixée au chargement de la page et ne change qu'en rechargeant.

| Élément | Où | Règle |
|---|---|---|
| Moteur `window.GMI18n` | `<head>` d'`index.html`, avant tout rendu (comme le thème) | `t(clé, { paramètres })`, `ajouter(dico)`, `aCle`, `nombre`, `locale`, `choisir(l)` |
| Choix de la langue | même script | `?lang=` (force la visite, **n'enregistre rien**) › réglage `gm-langue` (localStorage, préférence d'appareil) › `navigator.languages` (première gérée) › anglais |
| Dictionnaires | `const TEXTES = { "clé": [fr, en] }` : un par fichier | `index.html` libre ; modules préfixés `specs.`, `compte.` (sinon deux fichiers s'écraseraient). `gm-matcher.js` n'affiche rien : pas de dictionnaire |
| Appel | `tr("clé", {…})` | **`tr`, jamais `t`** : `t` est une variable locale à une dizaine d'endroits d'`index.html` (masquage) |
| Pluriels | `{ one, other }` | choisis par `Intl.PluralRules` (0 est singulier en français, pluriel en anglais). **Jamais** `n>1?"s":""` |
| Repli | moteur + modules | anglais absent → français ; module sans `GMI18n` (index.html ancien en cache) → français ; **jamais une clé brute** |
| Réglages › Langue | `#languePick`, `data-langue-set` | noms de langue en **autonyme** (« Français », « English ») ; retient l'onglet (`gm-onglet-langue`, une fois) et recharge |
| `/en/` | `en/index.html` | **redirection** vers `../?lang=en` (le hash est gardé) ; en cache (`EXTRAS` de `sw.js`) : hors ligne, la navigation tombe sur **sa** page avant la coquille |

**Filtres : clé neutre, libellé traduit.** La catégorie du catalogue (`"Classique"`) reste une
**donnée** comparée telle quelle par le code ; le filtre retient `catCle(cat)` (= `slugify`,
idempotent : `classique`), l'écran affiche `libelleCat()`. Le pays a déjà sa clé neutre : le
drapeau. Les filtres sont gardés pour la **session** (`sessionStorage` `gm-filtres`, relus et
validés contre les listes du catalogue ; un ancien libellé est ramené à sa clé) : ils survivent
au rechargement du changement de langue. ⚠️ **Aucune catégorie affichée brute** :
`${escapeHtml(c.cat)}` est refusé par `banc-i18n.js` (passer par `libelleCat`).

**Contenu traduit à part** (tables, mêmes identifiants que la source, parité vérifiée par
`banc-i18n.js`) : `INFO_EN` (« Le saviez-vous », 514 entrées, `infoDe(id)`), `COLLECS_EN` et
`MOTEURS_EN` (gm-specs.js). Les **noms de marques et de modèles ne se traduisent jamais**, sauf
**nom anglais officiel du constructeur** (06/12, `MODELES_EN` de gm-specs.js : BMW « Série 3 » =
« 3 Series », Mercedes « Classe C » = « C-Class », précisions du catalogue « (1ʳᵉ gén.) »).
**Affichage seulement** (`GMSpecs.modele(c)`, `nomModele(c)` d'index.html) : `model` reste la
donnée de la recherche (qui accepte les deux noms), du rapprochement et des bancs. Les
**surnoms** (« Il Mostro », « Ducktail ») ne se traduisent pas : balisés par LEUR langue
(`LANGUE_SURNOM`).

**Vocabulaire technique** (architecture, admission, boîte, transmission, colonnes des générations) :
traduit **à l'affichage** par le glossaire `TECH_EN` de `gm-specs.js` (`GMSpecs.tech`, utilisé aussi
par le sélecteur de motorisation d'`index.html`), pas recopié (1 500 lignes, deux copies
divergeraient). Les chiffres ne changent **jamais**, seulement leur notation : virgule → point,
**« ch » → « PS »** (cheval-vapeur métrique ; la **traduction** ne convertit jamais en hp :
c'est le réglage **Unités**, choix explicite du joueur, qui le fait, §3 quater).

**Prose des fiches** (06/12, « si on coche anglais, tout tout tout doit être en anglais ») :
notes « À savoir », signatures sonores, notes de génération et de motorisation — **3 579
textes**, 435 000 caractères — traduites dans **`gm-contenu-en.js`** (`window.GMContenuEN`).
- **Clé = empreinte FNV-1a 32 bits du texte français rogné** (`GMSpecs.empreinte`), pas l'id
  de la voiture : un texte partagé n'est traduit qu'une fois, et une note **corrigée perd sa
  traduction** au lieu d'afficher l'ancienne. Elle repasse alors en français balisé
  `lang="fr"`, annoncée « in French », et `banc-i18n.js` échoue (`--prose` liste les textes à
  traduire). Jamais une traduction périmée présentée comme à jour.
- **Chargé seulement en anglais** : `gm-specs.js` ajoute le script lui-même (`chargerProseEn`)
  et **regreffe** la fiche ouverte à son arrivée (`regreffer`). Pas dans `EXTRAS` de `sw.js`
  (0,5 Mo que chaque francophone téléchargerait) : la règle `FRAIS` le met en cache à la
  première demande. Absent (premier lancement hors ligne) : prose française balisée, rien d'autre.
- **Mêmes chiffres** que la source (milliers à la virgule, décimales au point, « ch » → « PS ») :
  `banc-i18n.js` compare les nombres de chaque paire, exceptions **nommées**
  (`CHIFFRES_EXEMPTES` : « K2000 » / « Knight Rider »). Une année collée à un nom de modèle se
  reformule (« the 300 SL of 1954 », pas « 1954 300 SL » qui se lit 1 954 300).
- Rendu par `prose(fr)` → `{ texte, attr, fr }` (`GMSpecs.prose`) : jamais `esc(f.note)` direct.

**Libellés courts** (générations, cases de déclinaison : « Série 1 3.8 / 4.2 », « Berline /
Break », « 2e gén. ») : glossaire `LIBELLES_EN` (`GMSpecs.libelle`, `libDecl` d'index.html),
comme le vocabulaire technique. ⚠️ **La clé enregistrée reste le libellé français** (`VARIANTS`,
`rec.variants`, `FUSIONS.declinaison`) : une case cochée en anglais est stockée en français
(`banc-anglais.js` le vérifie). Noms propres laissés tels quels, **nommés**
(`NOMS_PROPRES_LIBELLES` : Première Édition, Préparation 142…).

**Pages publiques** (`pages/`) : chaque page a sa traduction dans `pages/en/` (privacy, support,
account-deletion), générée comme la française par `node banc-pages.js --html`, reliées l'une à
l'autre, ouvertes par Réglages dans la langue de l'écran (clés `lien.confidentialite`,
`lien.aide`). Le **français fait foi** (dit en tête de la page anglaise). `banc-pages.js` refuse
une traduction dont les titres de section, les **chiffres**, les passages à compléter ou les
liens externes diffèrent de la source : modifier `CONFIDENTIALITE.md` impose de modifier
`pages/en/privacy.md` dans le même commit. Le **manifeste** reste unique (nom anglais,
description française : un manifeste ne se décline pas par langue sans dédoubler l'app).

**E-mails du serveur de comptes** : le code arrive dans la langue de l'app (`langue` envoyé par
`gm-compte.js`, 'fr' ou 'en', **jamais enregistré**) ; le préavis d'inactivité, envoyé la nuit
sans connaître la langue, est **bilingue**. Effectif quand le Worker en ligne porte
`VERSION_SERVEUR` 2026-12-06 (recollage par le propriétaire, `TUTO-GRATUIT.md` étape 21).

**Messages du serveur de comptes** : rédigés en français par le Worker. `gm-compte.js` les
traduit côté app (`ERREURS_SERVEUR` : message **exact** → clé ; inconnu → texte générique selon le
code HTTP) : pas de redéploiement. Un nouveau message du Worker s'ajoute à cette table.

⚠️ **Ne jamais reconnaître un élément par son TEXTE** : il est traduit. `resumeStats()`
(gm-specs.js) cherchait « marque » dans le titre du bloc et « tous » dans la tuile : en anglais,
plus rien. On lit un attribut (`data-toggle`, `data-rarity`). Même défaut trouvé le 06/12 dans
`idCustomOuvert()` (« Non classé » → « Unclassified » : bouton « Change model » au lieu
d'« Associate ») : désormais `data-car-id` (`custom:`), le texte n'est plus qu'un repli.

**Bancs** : Playwright ouvre Chromium en `en-US` : **tout banc navigateur crée son contexte avec
`locale: 'fr-FR'`** (sinon il lit l'app en anglais). `banc-langue.js` couvre les deux langues ;
`banc-anglais.js` ouvre **toutes** les fiches en anglais (≈ 1 080, 2 min) : aucune prose balisée
`lang="fr"`, aucune ligne française visible (noms propres nommés), noms officiels, déclinaison
traduite mais stockée en français, rien de téléchargé en français, repli balisé sans le module ;
`banc-i18n.js` refuse une clé sans anglais, des paramètres différents d'une langue à l'autre, une
clé appelée mais absente, une table éditoriale incomplète et **tout texte d'interface resté en
dur** (exceptions **nommées et justifiées** dans `EXCEPTIONS`, `DIAGNOSTICS`, `ZONES_DIAGNOSTIC`).

**Ajouter un texte** : une ligne dans le `TEXTES` du fichier, `tr("clé", {…})` dans le code,
`node banc-i18n.js`, puis `node banc-i18n.js --md` (régénère `I18N.md`). **Ajouter ou corriger
une note de fiche** : `node banc-i18n.js --prose` donne l'empreinte et le texte à traduire ;
l'anglais s'ajoute dans `gm-contenu-en.js`, l'entrée orpheline se retire.

---

## 3 quater. Unités — métrique, kW, impérial (`GMUnites`, 07/12)

Demande du propriétaire (« un système d'unités que l'on peut choisir dans les réglages »).
Réglages › **Unités** : **Métrique** (ch/PS, Nm, kg, km/h — la **source** du catalogue, **par
défaut**), **kW** (puissance seule en kilowatts, unité légale), **Impérial** (hp, lb-ft, lb,
mph, mi). Cylindrée en litres, régimes en tr/min, temps en secondes : inchangés partout.

| Élément | Où | Règle |
|---|---|---|
| Moteur `window.GMUnites` | `<head>` d'`index.html`, juste après `GMI18n` (même raison : fixé avant le premier rendu, lu par les modules) | `systeme`, `facteur(g)`, `unite(g)`, `ratio(num, den)`, `valeur(g, n)`, `texte(s, langue)`, `choisir(s)` |
| Choix | `localStorage` `gm-unites` (préférence d'appareil, comme `gm-langue`) | valeurs `metrique` / `kw` / `imperial` ; inconnue ou absente → métrique ; choisir **recharge** sur l'onglet Réglages (mécanisme `gm-onglet-langue`) |
| Valeurs de la fiche | `gm-specs.js`, `fmt()` / `vedette()` via `enUnites(champ)` | valeur source × facteur, arrondie **à l'affichage** ; ratios recomposés (lb/hp, hp/t, hp/L, lb-ft/L, lb/lb-ft) ; la **jauge** se calcule sur la valeur source (un rang ne dépend pas de l'unité) |
| Textes | `GMUnites.texte(s, langueDuTexte)` : prose (`prose()`), colonnes des générations, anecdotes `INFO` (`infoDe`), collections, familles de moteurs, libellé « 0–100 km/h » | chaque « nombre + unité source » converti **en place**, nombres lus **dans la notation de la langue du texte** (« 1 100 kg » / « 1,100 kg ») et réécrits dans la même ; jetons composés avant simples (`km/h` avant `km`, `kg/ch` avant `kg`) ; une valeur déjà citée dans une autre unité (« 288 hp », « 255 lb-ft ») reste telle quelle (c'est une citation) ; au moins deux chiffres significatifs sous 10 (« 1 ch/kg » → « 0,45 hp/lb ») |

Invariants, chacun couvert par `banc-unites.js` :
- **Affichage seulement.** Aucune valeur convertie n'est stockée (§2.2 : une valeur dérivée
  stockée devient fausse) ; `fichePourInterface()` rend **toujours** les unités source — une
  interface tierce convertit elle-même avec `GMUnites`.
- **Métrique = identité au caractère près** : 18 803 textes du corpus (notes, générations,
  anecdotes, prose anglaise) ressortent inchangés. Le réglage par défaut ne change rien.
- **Facteurs exacts** (définitions légales : 1 ch = 735,49875 W, 1 hp = 745,69987 W,
  1 lb-ft = 1,3558179 Nm, 1 lb = 0,45359237 kg, 1 mile = 1,609344 km), jamais arrondis en
  amont. Convertir n'invente aucun chiffre (§4) : c'est la même mesure, dans une autre unité ;
  le « ≈ » d'une valeur incertaine est conservé.
- **0–100 km/h devient 0–62 mph**, pas « 0–60 mph » : 100 km/h = 62,1 mph. Le temps mesuré
  reste le même ; un 0–60 mph serait une **autre** mesure, qu'on n'a pas.
- **Ambiguïté connue** de la notation française : « 7 150 ch » se lit 7 150. Aucun cas dans le
  corpus au 07/12 (tous les nombres groupés sont de vrais milliers : hypercars, électriques) ;
  à surveiller si une note colle un chiffre seul devant une puissance.
- Balayage : les ≈ 1 080 fiches ouvertes en impérial (écran anglais) puis en kW (écran
  français) : plus aucune grandeur dans l'unité source, valeurs, ratios et prose compris.

---

## 4. Conventions de données (aucun chiffre inventé)

Principe cardinal : **on n'écrit jamais une valeur qu'on ne peut pas sourcer.**
Mieux vaut une génération manquante qu'une génération approximée. Les chiffres
sont vérifiés par recherche (presse constructeur, zeperfs, autotijd, largus,
automobile-sportive, cars-data…) au moment de la saisie.

### 4.1 — `flou:[…]` → affichage « ≈ »
Chaque fiche déclare dans le tableau `flou` la **liste des clés de champs** dont
la valeur exacte n'est pas garantie (`flou:['ch','prod']`). À l'affichage, `fmt()`
préfixe ces valeurs de « **≈** », et un bas de fiche récapitule
« Valeurs approximatives (≈) : … ». C'est le seul mécanisme autorisé pour publier
une valeur incertaine — on l'annonce, on ne la maquille pas en valeur ferme.

**L'incertitude se propage aux ratios.** Un ratio (`DERIVES`) hérite du « ≈ » de
ses entrées, déclarées dans `DERIVES[x].dep` : une masse approximative rend
approximatifs kg/ch, ch/t et kg/Nm, mais pas ch/L. `estFlou()` porte la règle, et
`fichePourInterface().flou` renvoie la même liste que l'écran. Avant le 28/09, les
ratios mis en avant en haut de fiche s'affichaient fermes sur une masse « ≈ ».
Les variantes `MOTOR_SPECS` portent leur propre `flou`, que la fiche respecte.

### 4.2 — `nc` = non communiqué
Quand un constructeur ne publie officiellement pas une valeur, on ne l'invente pas
et on ne la devine pas : la valeur est traitée comme **non communiquée (`nc`)**.
Concrètement : soit le champ est omis (donc non affiché), soit il est déclaré dans
`flou` avec une note explicite indiquant que le chiffre est une estimation et non
une donnée constructeur (ex. Audi qui ne communique pas une puissance officielle).
Ne jamais transformer un « nc » en valeur ferme.

### 4.3 — Format positionnel des générations (`GENS`)
Format volontairement compact, pour qu'une génération tienne sur une ligne
relisible et corrigeable d'un coup d'œil :

```
Format COURT    : [ code, années, mécanique, puissance, note ]
Format DÉTAILLÉ : { c: code, a: années, m: [[ nom, mécanique, ch, transmission, note ], …] }
```

Le **code** (E30, 964, NA, Fox…) est ce qui compte pour un passionné : c'est la
première colonne. Le rendu (`gensHTML`) gère les deux formats.

### 4.4 — Couple cumulé pour les hybrides… sauf architecture HSD
Pour un véhicule **hybride**, `ch` et `nm` désignent les valeurs **cumulées**
(thermique + électrique), conformément à la communication constructeur. La note
de la fiche le précise (« puissance et couple cumulés », « couple cumulé »). Ne
pas additionner soi-même des chiffres partiels ni mélanger une puissance
thermique seule avec un couple cumulé : on reprend la valeur système publiée.

⚠️ **Exception majeure — les hybrides Toyota / Lexus (HSD).** Toyota ne publie
**aucun** couple système pour son Hybrid Synergy Drive, et ce n'est pas un oubli :
dans cette architecture, thermique et électrique sont reliés par un **train
épicycloïdal**, sans embrayage ni convertisseur. Les deux couples ne s'additionnent
donc jamais sur un arbre commun — **un « couple cumulé » n'a pas de sens physique**
ici. Y inscrire un chiffre, même trouvé quelque part, est une **erreur technique**,
pas une approximation. Le champ `nm` reste vide pour ces fiches (Prius, Camry,
Crown, RAV4 hybride, C-HR, Lexus RX…).

**Hybrides Honda e:HEV (i-MMD)** : le moteur électrique de traction entraîne
seul les roues, sauf en prise directe du thermique à vitesse stabilisée. Honda
publie la puissance et le couple de ce moteur : on les reprend (Civic 315 Nm,
Jazz 253 Nm, CR-V 335 Nm), puissance et couple venant du même moteur, donc de
la même norme. Ne jamais y substituer le couple du seul thermique.

Même prudence pour les hybrides **série** en général : la règle du couple cumulé
vaut pour les architectures **parallèles** où le constructeur publie une valeur
système (Peugeot PSE, Volvo T8, AMG E Performance, Alfa Tonale Q4…).

### 4.4 bis — Voitures de course : couple non publié, et trois régimes de `flou`

Le **couple n'est jamais publié** par les écuries : le champ `nm` reste vide,
jamais estimé. Une fiche de course sans couple est **conforme**, pas incomplète
— ne pas la « corriger ». Cela concerne la grande majorité des 69 entrées de
catégorie « Course ».

Pour `ch` et `kg`, en revanche, **il n'y a pas un seul régime mais trois**, et
les confondre produit l'erreur dans un sens ou dans l'autre. La BoP ne régit pas
toutes les voitures de course : appliquer `flou:['ch','kg']` à toute la
catégorie annoncerait une incertitude là où le chiffre est certain — et le « ≈ »
perd tout son sens s'il est partout.

Le critère de tri est une **propriété factuelle de la série**, pas une
impression :

| Régime | Qui | `flou` | Pourquoi |
|---|---|---|---|
| **BoP** | GT3, GTE, Hypercar LMH/LMDh — 14 fiches | `['ch','kg']` | Bride **et** lest redéfinis à chaque épreuve. Les 680 ch / 1 030 kg affichés par tous les Hypercar ne sont pas des chiffres d'ingénierie, ce sont des plafonds réglementaires. |
| **Bride** | F1, prototypes, GT1/LMGTP, WRC, Groupe B, dragster, ovale, IndyCar — 45 fiches | `['ch']` **seulement** | La puissance est bridée par un restricteur ou jamais communiquée. Mais la masse est un **minimum réglementaire** que la voiture atteint exactement : une F1 2023 pèse 798 kg parce que le règlement l'impose — c'est la donnée **la plus ferme** de sa fiche. La marquer « ≈ » serait faux. |
| **Ferme** | Monotypes et séries clients — 10 fiches | *(rien)* | 911 GT3 Cup, A110 Cup, 488 Challenge, Radical SR3, Lamera, Mitjet, Espace F1, Daytona Coupé : chiffres constructeur, valables toute la saison. |

> ⚠️ **Le piège de la masse réglementaire.** C'est le contresens à ne pas faire.
> Dans une série à BoP, le lest bouge → la masse est floue. Dans une série à
> minimum réglementaire, la masse est au contraire *plus* certaine que sur une
> routière, puisque l'équipe construit la voiture pour taper exactement ce
> chiffre. Masses réglementaires déjà au catalogue et à laisser fermes :
> F1 798 kg (2023), 746 (2020), 605 (2004), 505 (1992) ; Top Fuel 1 050 kg ;
> Sprint Car 635 kg ; Midget 410 kg ; WRC 1 230 kg.

> ⚠️ `nc` n'existe pas comme champ dans le code : il n'y a **aucun** rendu associé.
> La seule façon de dire « non communiqué » est donc de **laisser le champ absent**
> (`fmt()` n'affiche alors pas la ligne). N'écris jamais un champ `nc:[…]` en
> croyant qu'il produira un affichage : il serait inerte.

### 4.4 ter — Une seule norme de mesure par fiche

`ch` et `nm` d'une même fiche doivent provenir de la **même norme** et, idéalement,
de la **même source**. Mélanger deux référentiels ne produit aucune erreur visible
mais fausse **tous les ratios dérivés** (kg/ch, ch/t, ch/L, Nm/L) — et ces ratios
sont justement ce que la fiche met en avant.

Les référentiels qui se confondent le plus facilement :

| Piège | Exemple rencontré |
|---|---|
| **SAE gross vs SAE net** (bascule en 1972 aux États-Unis) | Chevrolet C10 portait `ch:255` (SAE gross) avec des couples SAE net. Le 350 V8 en SAE net donne 165 ch **et 255 lb-ft** — la coïncidence des deux « 255 » explique la saisie d'origine. Idem K5 Blazer. |
| **SAE vs DIN** | Citroën DS : 141 ch SAE = 130 ch DIN. Ami 6 : 35 ch SAE = 32 ch DIN, et c'est la version DIN qui porte le couple publié. |
| **Couple moteur vs couple à la roue** | GMC Hummer EV : « 11 500 lb-ft » (15 592 Nm) est le couple **à la roue** annoncé par le marketing ; le couple moteur réel est de 1 485 Nm. Même piège sur la Lucid Air (1 430 lb-ft annoncés contre 1 390 Nm moteur). |
| **Couple cumulé vs couple partiel** | Voir §4.4 — ne jamais additionner soi-même. |

**Le signal d'alerte :** deux sources qui s'écartent d'un **ordre de grandeur** ne
mesurent presque jamais la même chose. Un écart de 10 % est une imprécision ; un
écart d'un facteur 1,4 ou 10 est un **changement de référentiel**. Dans ce cas on
ne moyenne pas, on ne choisit pas au hasard : on identifie la norme et on prend
les deux valeurs dans celle-là.

Quand la norme retenue n'est pas évidente, la **note de la fiche le précise**
(« chiffres du V8 5.7 en norme SAE net ») — sinon l'arbitrage se reperd à la
première relecture.

### 4.5 — Règle GTA (déclinaisons qui méritent leur propre fiche)
Une déclinaison qui constitue un **modèle à part entière** — poids, identité et
rareté propres, pas seulement un choix de moteur sur la même carrosserie — a sa
**fiche catalogue séparée** et est **exclue** de la fiche de base (et de son
`MOTOR_SPECS`). Le nom vient de l'Alfa Romeo Giulia **GTA**, distincte de la
Giulia standard.

- **Le critère de tri.** Moteur différent seul → **même fiche + sélecteur**
  (`MOTOR_SPECS`). Modèle différent (poids/identité/rareté) → **fiche séparée**,
  exclu de la base.

### 4.5 bis — L'entrée catalogue est l'arbitre de ce que décrit une fiche

Corollaire de la règle GTA, et **le contrôle à faire avant d'écrire le moindre
chiffre** : une fiche `SPECS` doit décrire **exactement la voiture que son entrée
catalogue annonce** — son libellé, ses millésimes, sa catégorie et sa rareté.

Quand la puissance d'une fiche ne correspond pas à ce que son nom annonce, ce
n'est pas une donnée manquante, c'est un **périmètre mal défini** — et le
compléter mécaniquement fige l'erreur. Cas réellement rencontrés et tranchés :

| Fiche | Elle portait | Arbitre | Tranché en |
|---|---|---|---|
| Peugeot 106 | 120 ch (la **GTI**) | `106 GTI` et `106 Rallye` ont leurs **propres entrées** ; celle-ci est « Citadine, commun » | 106 1.1i, 60 ch |
| Simca 1000 | 103 ch (la **Rallye 3**) | L'entrée dit « Rallye **2** » | Rallye 2, 82 ch |
| Fiat 500 (Nuova) | 23 ch (la **500 R**, 594 cm³) | L'entrée dit « Nuova » ; la moderne a son entrée | 500 F, 18 ch, 499 cm³ |
| Lancia 037 | masse de la version **Groupe B** | Catégorie « Classique », pas « Course » | Stradale, 1 170 kg |
| Renault Scénic | `ch` de l'**électrique**, `cyl` du **thermique** | — (incohérence interne) | E-Tech 170, `cyl:0` |
| Ariel Atom | 350 ch, **aucune version réelle** | — (valeur sans référent) | Atom 4, 320 ch |

**Le réflexe :** avant de chercher un chiffre manquant, vérifie que `ch` désigne
bien la voiture nommée. Une incohérence ici est la racine des bugs
Giulia/Quadrifoglio et M2 CS/M4 CSL — la fiche affiche une **autre voiture**.
- **Sélecteurs rattachés à la bonne entrée** (28/09) : celui de la 205 (GTI seules) → 205 GTI ; celui de la 504 (coupé/cabriolet) → 504 Coupé ; celui de la Xantia (Activa seules) → Xantia Activa ; Rallye 1.3 retirée de la 106 → 106 Rallye, désormais en deux phases (1.3 / 1.6).
- **Séries spéciales** (21/11, Ferrari) : une série spéciale (599 GTO, 360 Challenge
  Stradale, 430 Scuderia, 458 Speciale, 488 Pista, F12tdf, 812 Competizione) a **sa propre
  entrée**, jamais une simple case de déclinaison : le score ne dépend que de la rareté de
  l'entrée, une case laissait +8 à une voiture de 599 exemplaires. Sa **version ouverte**
  reste une déclinaison de cette entrée (Pista Spider, Competizione A), **sauf** si elle
  change de palier de rareté (Scuderia Spider 16M, 458 Speciale A : 499 ex., entrées à part).
  ⚠️ **Masse : pesée comme sa base** (à sec pour les V8 et la 812, en ordre de marche pour
  la 599 et la F12), sinon kg/ch compare deux référentiels (§4.4 ter). Volume non publié
  par le constructeur → `prod` absent, rareté de jeu « épique ».
- **Exclusions déjà appliquées** au titre de cette règle : 911 Turbo/GT3/GT2 RS,
  M3 CSL/Touring, Golf R/R32, Mégane R.S./R26.R, 206 WRC, séries d'homologation
  en très petit volume (ex. Alfa GTV6 3.0 sud-africaine, 212 ex.).

---

## 5. Versionnement : incrémenter `VERSION_MODULE` **et** `sw.js` à chaque livraison

Le service worker sert le cache tant que sa `VERSION` ne change pas. **Si on livre
une modification d'un fichier mis en cache sans incrémenter la version, l'ancienne
copie est resservie indéfiniment côté téléphone** — la correction n'atteint jamais
l'utilisateur.

Règle : **à chaque livraison qui touche `gm-specs.js` (ou tout fichier caché),
incrémenter conjointement :**
1. `VERSION_MODULE` dans `gm-specs.js` (ligne ~22).
2. `VERSION` (`"garage-v…"`) dans `sw.js` (ligne ~12).

Ces deux numéros sont **tenus synchronisés** (au 07/12/2026 : `gm-specs.js` →
`20.218.0`, `sw.js` → `garage-v20.218.0`). `VERSION_MODULE` s'affiche en outre
dans l'UI via `grefferVersion()`, ce qui permet de vérifier de visu quelle version
tourne réellement sur l'appareil.

> ℹ️ `APP_VERSION` dans `index.html` (aujourd'hui `3.7.0`, unités au choix) est un **repère produit
> distinct** ; il se bump aux MAJ notables, mais ce n'est **pas** lui qui invalide
> le cache. Le déclencheur de rafraîchissement, c'est `VERSION` dans `sw.js`.

Fichiers **hors cache** (toujours frais, pas de bump nécessaire) : les bancs et
fichiers de travail, filtrés par `HORS_CACHE` dans `sw.js`
(`/banc[-.]/`, `/test[-.]/`, `/apercu[-.]/`) — d'où `banc-v1.html`. Les modules
`gm-*.js` sont servis **réseau-d'abord** (`FRAIS`), avec le cache en repli
hors-ligne uniquement.

---

## 5 bis. Le banc d'audit des données — `node banc-audit.js`

Contrôle structurel du catalogue, exécuté hors navigateur (DOM simulé). Il charge
`gm-specs.js` réellement, donc il audite le catalogue **fusionné tel que l'app le
voit**, pas une lecture statique du texte. Il sort en code non nul sur ERREUR :
utilisable comme garde avant commit.

Ce qu'il attrape, et que ni l'œil ni `node --check` ne voient :

| Contrôle | Pourquoi il existe |
|---|---|
| **Clés dupliquées** (scan de la source) | En JS, une clé répétée dans un littéral d'objet est **écrasée en silence**. 50 cas trouvés au premier passage, dont `GENS['audi-rs3']` dont la version détaillée disparaissait au profit d'une version appauvrie. Indétectable après chargement : le doublon est déjà absorbé. |
| **Doublons visibles** (libellé catalogue, nom de fiche) | Deux entrées d'**ID différents** peuvent désigner la même voiture : elles passent tous les contrôles techniques et apparaissent pourtant deux fois dans la grille — donc se collectionnent deux fois. 3 cas trouvés (RS2 Avant, C 43, Ami). |
| **Contamination copie-voisine** | Le motif des bugs Giulia/Quadrifoglio et M2 CS/M4 CSL : deux fiches adjacentes aux chiffres identiques. |
| **`MAP` orphelines** | Correspondance pointant vers une fiche ou un id inexistant → fiche technique muette. |
| **Fiches `SPECS` inatteignables** | `ficheHTML()` résout par `MAP[idCatalogue]` **strictement** — il n'y a **aucun repli** sur `SPECS[idCatalogue]`. Une fiche qu'aucune entrée `MAP` ne désigne est donc écrite, versionnée, relue… et **jamais affichée**, sans le moindre signal. 19 fiches étaient dans ce cas, dont celle de la Mégane R.S. Trophy-R alors que la voiture figurait bien au catalogue : il manquait une seule ligne dans `MAP`. |
| **Blocs `GENS` morts** | Même angle mort pour les générations, mais par l'autre bout : `gensHTML()` lit `GENS[idCatalogue]` directement. Un bloc rangé sous un id qui n'est pas au catalogue n'est jamais affiché. 3 cas trouvés, tous issus de doublons retirés par `DOUBLONS_A_RETIRER` — leurs générations restaient attachées à l'id supprimé, et la up! GTI s'affichait sans les siennes. |
| **`FUSIONS`** | Une fusion dont la cible n'est pas au catalogue rend les prises du joueur invisibles ; une `declinaison` mal orthographiée coche une case qui n'existe pas. Vérifié par mutation : les deux fautes, et un retrait abusif, remontent en ERREUR. |
| **Jumelles à distance** | Le contrôle « copie-voisine » ne compare que des fiches **adjacentes**. Étendu à toutes les paires, il a trouvé 30 groupes de fiches identiques au chiffre près (ch, Nm, L, kg). La majorité suivait un seul motif : une entrée **courante** (CLA, A3, Octavia, Polo, Panamera, X5, TT, Tiguan, Série 1…) affichait les chiffres de sa **version sportive**, qui a pourtant sa propre entrée — la règle GTA (§4.5 bis) violée en silence, avec des ratios faux et une rareté perçue absurde. Les vraies jumelles (Aygo/C1, Berlingo/Partner, ID.4/Enyaq) sont nommées dans `JUMELLES_AVEREES`, avec leur justification. |
| **Champs manquants / hors plage** | Complétude par champ, et incohérences d'ordre de grandeur. |
| **Règle GTA dans les sélecteurs** | Une variante `MOTOR_SPECS` dont le libellé nomme une déclinaison qui a **sa propre entrée** (même marque, modèle qui prolonge celui de base : « 206 » → « 206 RC ») doit sortir du sélecteur de base (§4.5). Le commentaire annonçant ce contrôle existait **sans code** : il a laissé passer la 206 RC, les 106 Rallye / GTI, les Xantia Activa et un sélecteur de 205 qui ne contenait **que** des GTI. Vérifié par mutation. |
| **Hybrides Toyota / Lexus sans couple** | La règle §4.4 (aucun couple système sur un HSD) était écrite mais pas contrôlée : la Corolla l'enfreignait sur sa fiche **et** deux variantes (dont une note affirmant « couple cumulé »), la Century aussi — c'était le couple du seul thermique. Toute fiche ou variante hybride Toyota/Lexus (hors Course) portant un `nm` remonte. Vérifié par mutation. |
| **Marque en double** | Une marque écrite de deux façons (« MINI » / « Mini ») apparaît deux fois dans le filtre et échappe aux listes comparées à l'identique : la liste premium disait `'Mini'`, et la Cooper « commun » passait « courant » à l'exécution. Comparaison sans casse, accents ni ponctuation → ERREUR. Vérifié par mutation. |
| **`INFO` ↔ `SPECS`** | `index.html` affiche en **première page** une puissance (`INFO`) indépendante de celle de la fiche technique greffée (`SPECS`). Sans sélecteur, le joueur voit les deux : elles doivent se recouvrir (± 7 % autour de la plage d'`INFO`). 35 écarts au premier passage, tous tranchés sur source le 29/09 — le plus souvent une fiche décrivant **une autre version** que l'entrée (EB110 Super Sport, Phaeton W12, RS200 routière pour une entrée « Course »). Vérifié par mutation. |
| **Divergences `CARS` / `CATALOGUE_PLUS`** | Un id déclaré des deux côtés : `CARS` fait autorité, l'autre déclaration est **perdue en silence**. |
| **Fiche ↔ variante** | La fiche `SPECS` et une variante `MOTOR_SPECS` qui décrivent le **même moteur** (appariées sur la cylindrée ± 60 cm³ **et** la puissance ± 6 ch) doivent afficher les mêmes chiffres, sinon le joueur lit deux valeurs selon qu'il a touché au sélecteur. 25 cas au premier passage (206 : 111 / 120 Nm ; C6 : 240 ch avec la cylindrée du 2.7 ; MR2 : 1 100 / 1 270 kg). Un champ `flou` d'un côté est ignoré (l'écart est annoncé). Exemptions nominatives : `MEME_MOTEUR_AUTRE_GENERATION`. Vérifié par mutation. |

**Calibrage :** les bornes de plausibilité sont volontairement larges, calées sur
les extrêmes **réels** du catalogue (Top Fuel 11 000 ch, Hummer EV 4 100 kg,
Citroën Ami 8 ch). Un banc qui crie au loup finit ignoré — ne les resserre pas
sans vérifier la fiche incriminée.

### ⚠️ La sortie du banc se vérifie cas par cas avant d'être appliquée

Les contrôles qui **apparient** des données (GENS ↔ MOTOR_SPECS, contamination
entre voisines) reposent sur une heuristique. Une heuristique se trompe, et
appliquer sa sortie en lot **fabrique des erreurs au lieu d'en corriger**.

C'est arrivé : la première version du contrôle GENS ↔ MOTOR_SPECS comparait les
puissances d'un modèle **sans vérifier qu'il s'agissait du même moteur**. Sa
liste de 12 « divergences » appliquée telle quelle a cassé **6 valeurs justes** —
le 462 ch de la 996 GT2 remplacé par celui de la 992 Carrera S, le 103 ch de la
205 Rallye par celui de la GTI 1.6, le 180 ch de l'Octavia RS essence par celui
du TDI diesel. Toutes ont dû être rétablies.

**Le réflexe :**
1. Avant d'appliquer une liste du banc, **ouvrir chaque ligne visée** et vérifier
   que la valeur appartient bien à la motorisation que le contrôle croit viser.
2. Corriger d'abord **le détecteur**, ensuite les données. Ici l'appariement se
   fait désormais sur la **cylindrée**, ce qui supprime la classe entière de faux
   positifs.
3. **Tester que le détecteur détecte encore** après l'avoir resserré : réintroduire
   volontairement une divergence sur une copie et vérifier qu'elle remonte. Un
   contrôle trop strict affiche « 0 anomalie » en ne voyant plus rien — le pire
   des deux mondes, parce qu'il rassure.

### Exempter plutôt que relâcher

Quand un contrôle signale un cas **légitime**, la tentation est d'assouplir son
seuil. C'est le geste à ne pas faire : il rend le contrôle aveugle à *toute* la
classe de défauts qu'il existait pour attraper.

La bonne réponse est une **liste d'exemptions nominative et justifiée**
(`JUMELLES_AVEREES` dans `banc-audit.js`). Chaque entrée cite sa raison, donc
elle est relisable et contestable ; et le contrôle reste entier pour tous les
autres cas.

> Exemple : le Porsche 718 Cayman **est** un 718 Boxster à toit fixe — même
> plateforme MSB, même flat-4, et Porsche homologue les deux à la même masse
> DIN. Le contrôle « contamination copie-voisine » ne peut pas, par
> construction, distinguer ça d'un copier-coller raté. On nomme la paire ;
> on ne baisse pas le seuil.

Une liste d'exemptions sans justification écrite redevient un tapis sous lequel
on glisse les vrais défauts — la justification *est* le garde-fou.

Préfixé `banc-` : jamais mis en cache par `sw.js` (`HORS_CACHE`), donc sa
modification n'impose aucun bump de version.

## 6. Checklist avant livraison

1. **Patch ciblé, pas de réécriture.** `git diff` ne montre que le changement
   voulu, aucun reformatage parasite (§1.3).
2. **Aucune dépendance ajoutée**, aucun secret côté client (§1.2, §1.5).
3. **Accès inter-modules via `window.GMSpecs`** uniquement, jamais les noms
   privés (§2.1).
4. **Existence catalogue vérifiée sur `CARS` ET `CATALOGUE_PLUS`** (§2.3).
5. **Contrat DOM respecté** : verrou étanche, chiffres suivant la variante active,
   pas de bloc dupliqué (§3).
6. **Données sourcées** : `flou` renseigné pour l'incertain, `nc` non maquillé,
   couple cumulé pour les hybrides, règle GTA appliquée (§4).
7. **`VERSION_MODULE` + `sw.js VERSION` incrémentés et synchronisés** (§5).
8. **`node banc-audit.js` repasse à 0 erreur** (§5 bis) — obligatoire dès qu'on
   touche aux données. C'est la garde mécanique contre les doublons silencieux,
   les correspondances mortes et la contamination entre fiches voisines.
   Si un id est retiré : il passe par `FUSIONS`, et `banc-fusions.js` repasse (§2.4).
9. **Vérification comportementale, pas seulement syntaxique** : `node --check`
   ne prouve rien sur le câblage DOM. Un test d'exécution réelle (banc Playwright
   qui écrit des spots dans IndexedDB, ouvre les fiches, lit le DOM) est
   obligatoire pour toute modification de la greffe ou du contrat inter-modules.
10. **Service worker** : toute modification de `sw.js` repasse `banc-sw.js`.
    Jamais de `skipWaiting()` à l'installation : il rendait le bouton
    « Mettre à jour » inopérant (la version s'activait seule).
11. **Comptes** : toute modification de `gm-compte.js`, `cloud/` ou du contrat
    `GMGarage` repasse `banc-compte.js` **et** `banc-compte-navigateur.js` ;
    un changement de collecte met à jour `cloud/CONFIDENTIALITE.md` (§8 quinquies).
12. **Textes** : aucun texte d'interface en dur, toujours `tr("clé")` avec son anglais ;
    `node banc-i18n.js` et `banc-langue.js` repassent, `I18N.md` est régénéré (§3 ter).
    Une note de fiche ajoutée ou corrigée a sa traduction dans `gm-contenu-en.js`
    (`--prose`) et `banc-anglais.js` repasse ; une page de `pages/` modifiée l'est aussi dans
    `pages/en/` (`banc-pages.js`).
    Un banc navigateur nouveau crée son contexte avec `locale: 'fr-FR'`.
13. **Unités** : toute nouvelle grandeur affichée (valeur ou texte) passe par `GMUnites`
    (`enUnites` dans gm-specs.js, `GMUnites.texte` pour un texte) ; `banc-unites.js` repasse
    (identité en métrique, balayage impérial et kW) (§3 quater).

---

## 7. Fichiers du dépôt (repères)

| Fichier | Nature |
|---|---|
| `index.html` | Application complète + catalogue `CARS` — patchs ciblés |
| `gm-specs.js` | Module fiches techniques (IIFE, `window.GMSpecs`) |
| `sw.js` | Service worker (cache, `VERSION`) |
| `manifest.webmanifest` | Manifeste PWA |
| `ai-relay-worker.js` | Relais IA Cloudflare — déployé **à part**, hors dossier statique |
| `banc-v1.html` | ⚠️ **Contient le prototype complet du « Rouleau »** (~737 lignes), pas un simple banc jetable — voir §8 bis. Hors cache, ne pas livrer comme app, **et ne jamais supprimer** |
| `gm-rouleau.js` | Le Rouleau extrait (§8 bis), non intégré ; banc `banc-rouleau.js` |
| `gm-compte.js` | Compte par e-mail + sauvegarde cloud (§8 quinquies). `COMPTE_URL` renseignée le 18/11 (`garage-comptes`, déployé et vérifié) ; vide = en sommeil |
| `cloud/` | Serveur de comptes — déployé **à part** : `compte-worker.js`, `schema.sql`, `wrangler.toml.exemple`, `DEPLOIEMENT.md`, `CONFIDENTIALITE.md` (projet RGPD, à maintenir dans le même commit que tout changement de collecte) |
| `banc-compte.js` / `banc-compte-navigateur.js` | Bancs du serveur (Worker réel, D1/R2 simulés) et de bout en bout (app + Worker dans Chromium). Le second couvre la **synchronisation automatique** (section 4 nonies : connexion, rafale = un envoi, pas d'aller-retour entre deux téléphones, désactivation, panne puis reprise, « Réinitialiser » connecté, arrière-plan, app fermée avant l'envoi) ; ses autres téléphones la gardent **éteinte** (`auto:false`), car ils comptent les requêtes |
| `vendor/leaflet/` | Leaflet 1.9.4 hébergé dans le dépôt (§1.2) ; banc `banc-carte.js` : aucun script ni style chargé depuis un autre domaine |
| `vendor/barlow-condensed/` | Police des **titres** (`--titre`), Barlow Condensed 600/700, latin + latin étendu, tirée du registre npm (`@fontsource` 5.3.0), licence OFL jointe, en `EXTRAS` de `sw.js` (21/11, maquette v2). Jamais de police chargée d'un CDN |
| `vendor/protomaps-leaflet/` | Moteur de rendu de **notre** carte (§1.2), chargé seulement si `CARTE_URL` est renseignée ; banc `banc-carte-perso.js` (fabrique une vraie archive PMTiles) ; guide `cloud/CARTE.md` |
| `banc-relais.js` | Banc serveur du relais IA : quotas (dont rafale simultanée), taille/format d'image, origine, route unique, erreurs sans détail, fermeture sans D1 |
| `banc-p0.js` | Banc navigateur du parcours **capture → révélation** (`design/SPEC-P0-*.md`) : analyse visible, écran selon le statut du matcher (sûr / ambigu / pistes faibles / rien / erreurs nommées), résultat tardif ignoré, révélation sans confettis en 3 paliers toujours sombre, « Ce que ça débloque » aux vrais compteurs, lot compact + bilan, mouvement réduit. `node banc-p0.js <dossier>` enregistre les captures |
| `banc-galerie.js` | Banc navigateur du bouton **« Enregistrer cette photo sur le téléphone »** (`grefferEnregistrementPhoto`, gm-specs.js) : Android → téléchargement aux octets **exacts** de la photo affichée ; iPhone → feuille de partage (seule voie vers « Photos »), annulation respectée, panne → téléchargement ; rien sur une voiture verrouillée ; bouton visible et hors de la corbeille. Une app web ne peut **pas** écrire seule dans la galerie : ne pas promettre un enregistrement automatique |
| `banc-retour.js` | Banc navigateur du **bouton retour** du téléphone (`history.back()`, comme Android) : fiche, carte puis fiche, confirmation (retour = « non »), éditeur de recadrage, capture, étape consommée quand on ferme par la croix, étapes d'une session précédente traversées ; « Envoyer un retour » ouvre la messagerie sans couper le suivi (lien `mailto:`). Sur l'ancien code, chaque « retour » quittait l'app |
| `banc-photos.js` | Banc navigateur des limites de photos : plafond par rareté (`PHOTOS_PAR_RARETE`), taille par photo, recompression des anciennes photos (`GMGarage.normaliserPhotos`), suppression d'une photo et non-résurrection à la fusion cloud (pierres tombales) |
| `banc-retouches.js` | Banc navigateur des retouches de `gm-specs.js` (floutage, recadrage, « Photo d'origine », « Associer », « Rattacher ») : vraie interface, puis synchronisation rejouée — rien ne doit revenir ; repli d'un `index.html` ancien |
| `banc-sw.js` | Banc navigateur du **service worker**, sur un serveur au cache HTTP de GitHub Pages (`max-age=600`) : installation, nouveau déploiement, coquille rangée = la **nouvelle**, « Mettre à jour » qui recharge, « Plus tard » puis réouverture, hors ligne, et navigation **réseau d'abord** (04/12 : un `index.html` livré **sans** hausse de `VERSION` doit s'afficher au rechargement en ligne — servies depuis le cache, les navigations passaient les 15 anciens tests). Le lien **/en/** ouvert hors ligne doit démarrer l'app **en anglais** (04/12). **Aucune interception réseau** (elle désactiverait le cache HTTP éprouvé). ⚠️ **Chromium perd parfois la navigation** d'un onglet ouvert à l'instant où il arrête l'ancienne version du worker (≈ 1 passage sur 30, 04/12 : onglet resté sur `about:blank`, requête jamais arrivée au serveur, un autre onglet navigue en 28 ms) : `ouvrir()` rouvre alors un onglet (comme le joueur) et l'affiche, toute attente est **bornée** — avant, le banc restait figé 15 min. Ce n'est pas un défaut de `sw.js` (aucune de ses lignes ne s'exécute avant la requête) |
| `pages/` + `banc-pages.js` | **Pages web exigées par les stores** (21/11) : confidentialité, support, suppression de compte. **Générées** depuis leurs sources Markdown (`cloud/CONFIDENTIALITE.md` fait foi pour la confidentialité ; `pages/*.md` pour les autres) par `node banc-pages.js --html` : **ne jamais éditer les `.html` à la main**. `node banc-pages.js` échoue si une page n'est plus à jour de sa source, charge une ressource externe, porte un lien mort, ou cache une cellule de tableau hors d'un écran de téléphone. `sw.js` ne s'en mêle pas (hors ligne, pas de repli sur l'app) |
| `banc-imports.js` | Banc navigateur des **fichiers importés hostiles** (sauvegarde, profil d'équipage) : aucune charge ne doit s'exécuter, à l'import comme au redémarrage (DT-09, DT-10) ; contrat `data-car-id` |
| `AUDIT-DEFAUTS.md` | Rapport de la chasse aux défauts du 29/09 : corrigé, et reste à décider |
| `banc-i18n.js` → `I18N.md` | **Contrôle des traductions** (§3 ter) : parité français/anglais, paramètres, clés appelées, tables éditoriales, textes restés en dur. `--restants` liste ce qui reste à traduire. `I18N.md` est **généré** : relancer `node banc-i18n.js --md`, ne jamais l'éditer à la main |
| `banc-langue.js` | Banc navigateur des deux langues : langue du navigateur, `/en/` qui force sans enregistrer, Réglages › Langue, filtre conservé d'une langue à l'autre, pluriels, nombres, repli, « Le saviez-vous » anglais, glossaire technique, aucun français sur les écrans en anglais |
| `en/index.html` | L'adresse **/en/** : redirige vers `../?lang=en` (aucune copie de l'app). En cache pour le hors-ligne |
| `gm-contenu-en.js` | Prose des fiches en anglais (3 579 textes, clé = empreinte du texte français), chargée **seulement en anglais** par `gm-specs.js` ; hors `EXTRAS` exprès (§3 ter). Généré une fois, puis tenu à la main : une ligne par texte, regroupées par voiture |
| `banc-anglais.js` | Banc navigateur : **toutes** les fiches en anglais, aucune prose `lang="fr"`, aucune ligne française, noms officiels, déclinaisons, contrôles en français et sans le module, voiture « Non classé » reconnue par `data-car-id` (≈ 2 min) |
| `banc-unites.js` | Banc navigateur des **unités** (§3 quater) : convertisseur cas par cas (français et anglais), identité en métrique sur 18 803 textes, Réglages › Unités, balayage de toutes les fiches en impérial et en kW, unités source dans `fichePourInterface()` (≈ 3 min) |
| `pages/en/` | Traductions des pages publiques (privacy, support, account-deletion) : sources `.md`, pages générées par `banc-pages.js`, parité contrôlée avec le français |
| `index-1.html` | Ancienne copie de travail d'`index.html` — **non servie**, ne pas confondre avec le fichier de prod |
| `DESIGN.md` + `design/` | **Direction visuelle de référence** (brief du propriétaire du 30/09, maquette de la fiche Giulia) et écarts maquette ↔ données. À lire **avant** toute interface. La maquette n'est **pas** une source de données |
| `CONTEXT.md` | État projet, décisions, journal des chantiers (le *pourquoi*) |
| `PASSATION.md` | **Relais entre sessions** : état prouvé de la production, prochaine étape, décisions en attente, pièges. À lire en premier, à mettre à jour (en remplaçant) en fin de session |
| `TUTO-CONNECTEURS.md` | Tuto du propriétaire : brancher les connecteurs Cloudflare (et Resend) à Claude, ouvrir une session sur la bonne branche, ce qu'une session bien démarrée doit faire |
| `TUTO-GRATUIT.md` | Tuto pas à pas, **tout dans le navigateur** (tableau de bord Cloudflare, pas de ligne de commande), du mode gratuit : base D1, relais IA Gemini, comptes en essai. Le propriétaire déploie depuis le tableau de bord (son relais `silent-firefly-2620` en vient) : tout changement de liaison, variable ou secret d'un Worker s'y reporte |
| `RESTE-A-FAIRE.md` | Ce que **seul l'humain** peut faire (comptes, paiements, mentions légales, décisions). **À tenir à jour à chaque livraison** : ajouter ce qu'une livraison lui demande, retirer ce qui est fait |
| `README.md` | Documentation utilisateur/fonctionnelle (le *quoi*) |
| `.claude/hooks/session-start.sh` + `.claude/settings.json` | Hook de démarrage des sessions **cloud** : installe `playwright-core` 1.63.0 (version figée) dans `.claude/outils-bancs/` (ignoré par git, **jamais** à la racine — l'app reste sans dépendance) et exporte `NODE_PATH` / `CHROMIUM`. Les bancs navigateur tournent dès l'ouverture de la session, sans rien installer à la main. Idempotent ; inactif en local |
| `*.png` | Icônes PWA |

---

## 8 bis. « Le Rouleau » — prototype vivant dans `banc-v1.html`

> ⚠️ **Ne conclus pas qu'il n'existe pas parce que `gm-rouleau.js` est absent
> du dépôt.** L'erreur a déjà été commise : un `grep` sur `index.html` seul
> ne trouve rien, et on en déduit à tort que le module vient d'un autre
> projet. Le Rouleau existe, **entier**, embarqué dans `banc-v1.html`.

**État réel, à jour :**

| Où | Quoi |
|---|---|
| `gm-rouleau.js` | **Le module de référence depuis le 28/09** : extrait de `banc-v1.html` au caractère près, puis une seule correction (v1.0.1, voir plus bas). IIFE exposant `window.GMRouleau` |
| `banc-v1.html` | Le prototype d'origine (v1.0.0), **conservé tel quel** : ne pas le supprimer ni le « nettoyer ». Il ne reçoit plus les corrections : c'est `gm-rouleau.js` qui évolue |
| `banc-rouleau.js` | Banc Playwright, 19 tests : rafale, voitures distinctes, même forme autre couleur, hors-ligne, retour réseau, back-off, disjoncteur, erreur applicative, fermeture brutale, persistance, purge à 7 jours, dissociation |
| Application principale | **Non intégré.** `index.html` ne le charge pas et ne le connaît pas ; aucun cache concerné |

**Ce que le prototype porte déjà**, et qu'il ne faut surtout pas réécrire de
zéro : pellicule persistée en **IndexedDB dédiée** (`gm-rouleau` / store
`pellicule`, base séparée — aucun contact avec le store `spots`), Blob stocké
nativement plutôt qu'en base64 (+33 % de volume évités), machine à quatre
états (`latent` → `encours` → `revele` / `echec`), reprise des `encours`
orphelins après fermeture brutale, back-off exponentiel avec gigue,
**disjoncteur** après 3 échecs réseau, concurrence bornée, Background Sync,
purge à 7 jours, et détection des **jumelles d'une rafale** par hachage
perceptuel (dHash + écart chromatique), avec des seuils calibrés au banc et
la justification de leur asymétrie écrite en commentaire.

**Point de branchement prévu par le prototype lui-même :**

```
init({ identify, onRevele, onChange, onErreur, conteneur })
   └── onRevele(item)  ← « c'est là que tu branches matchCatalog() »
```

⚠️ À l'intégration, `onRevele` doit appeler **`window.GMMatcher.rapprocher()`**
et non `matchCatalog()` : ce dernier est désormais le repli, pas le chemin
nominal (voir §8 ter).

**Correction v1.0.1, trouvée par le banc.** `estErreurReseau()` testait
`includes('5')` : tout message contenant le chiffre 5 passait pour une panne
réseau. Une erreur 400 « 25 Mo maximum » ouvrait donc le disjoncteur et gelait
toute la pellicule, service pourtant sain. Ne comptent plus comme réseau que
`TypeError` (fetch rejeté), délai dépassé, 429 et 5xx.

**Règle de travail :** `banc-v1.html` n'est pas un fichier jetable. Ne pas le
supprimer, ne pas le « nettoyer », ne pas reconstruire le Rouleau ailleurs.
L'extraction vers `gm-rouleau.js` est faite ; l'**intégration** à `index.html`
reste un chantier séparé, qui touche l'écran de capture et attend une décision
de design. `banc-rouleau.js` doit repasser avant tout branchement.

---

## 8 ter. `gm-matcher.js` — rapprochement IA → catalogue

Sorti d'`index.html` parce que `matchCatalog()` confondait trois grandeurs en
un seul nombre : la confiance de l'IA, la ressemblance textuelle au catalogue,
et la confiance affichée. Les mélanger empêche de répondre à la seule question
qui compte à la capture : **proposer une voiture, ou demander à l'utilisateur
de choisir ?**

`window.GMMatcher.rapprocher(devinettes, { catalogue })` renvoie :

```
{ statut: 'CONFIRME' | 'AMBIGU' | 'AUCUNE_CORRESPONDANCE_SURE',
  candidats: [{ id, brand, model, aiConfidence, catalogScore, finalConfidence, source }],
  marge, raison }
```

- **Le catalogue est injecté en paramètre**, jamais lu d'un global : c'est ce
  qui rend le module testable hors navigateur (`node banc-matcher.js`).
- **`AUCUNE_CORRESPONDANCE_SURE` est un résultat normal**, pas une panne. Une
  voiture hors catalogue DOIT le produire. Un matcher qui renvoie toujours
  quelque chose transforme chaque inconnue en faux positif silencieux, et
  l'utilisateur collectionne une voiture qu'il n'a pas vue.
- **La marge décide, pas la confiance absolue.** Deux candidats à 0,70 et 0,69
  sont ambigus même si les deux scores sont élevés.
- **`identifyCar()` garde `matchCatalog()` en repli** : les modules `gm-*.js`
  sont servis réseau-d'abord, donc `gm-matcher.js` peut manquer au premier
  lancement hors ligne. Sans repli, photographier ne renverrait rien.
  Le résultat complet est lisible via `lastMatch`.

Banc : `node banc-matcher.js`, 17 tests sur le catalogue **fusionné** (1 080 au 21/11),
sortie en code non nul si échec. Préfixé `banc-`, donc hors cache.

---

## 8 quater. `GMSpecs.fichePourInterface()` — contrat de DONNÉES

`blocHTML()` renvoie du **HTML déjà mis en forme** : parfait pour se greffer
dans l'app existante, inutilisable pour bâtir une interface différente.

`fichePourInterface(idCatalogue, { typeId, variantId })` renvoie les mêmes
informations en **données brutes** : `catalogue`, `modele`, `motorisations[]`,
`technique`, `derives`, `flou[]`, `rareteFiche`, `generations`, `signature`.

> ⚠️ **Le piège des deux raretés.** `catalogue.rarete` est celle du **jeu**
> (6 paliers, saisie manuelle, pilote les points et la couleur de la tuile) :
> c'est **celle-ci qu'on affiche**. `rareteFiche` est dérivée du **volume de
> production** et sert à caractériser la voiture dans la fiche technique ;
> elle vaut `null` dès que `prod` est inconnu — le cas de la majorité des
> modèles de grande diffusion. Les afficher l'une pour l'autre produit une
> fiche qui **contredit sa propre grille**. (Alfa Giulia : `peucommun` au jeu,
> `rareteFiche` à `null`.)

Le bloc `catalogue` (`brand`, `model`, `yr`, `c`, `cat`, `rarete`) existe parce
que `SPECS` ne porte qu'un `nom` complet et un `pays` en toutes lettres : ni
marque seule, ni drapeau, ni catégorie, ni rareté de jeu. Sans lui, une
interface va chercher l'en-tête dans `CARS` elle-même — et oublie
`CATALOGUE_PLUS` (§2.3).

**Pourquoi elle est nécessaire.** Sans elle, une interface tierce devrait lire
`MOTOR_SPECS` elle-même puis **refaire la fusion modèle ↔ variante**. Or cette
fusion s'est déjà trompée en production (Giulia Diesel affichant le couple de
la 2.0 essence, M4 CS avec la masse de la G82). Dupliquer cette logique, c'est
garantir qu'une des deux copies divergera. La fonction applique donc la fusion
au seul endroit où elle est écrite.

Garde-fou : un `choix` qui ne correspond à aucune variante renvoie
`choix: null` et les chiffres du modèle — l'interface peut détecter l'écart
au lieu d'afficher, sans le savoir, les chiffres d'une autre voiture.
Le retour est une copie profonde : le muter n'altère pas `MOTOR_SPECS`.

---

## 8 quinquies. Comptes et sauvegarde cloud — `gm-compte.js` + `cloud/`

Connexion par **code à 6 chiffres reçu par e-mail** (sans mot de passe, donc
sans « mot de passe oublié »), sauvegarde et
restauration du garage entre appareils. Guide : `cloud/DEPLOIEMENT.md`.

**Contrat côté app : `window.GMGarage`** (posé par `index.html`, gelé) :

```
GMGarage.exporter()                   → { app, version, spots, meta, custom }  (= fichier d'export)
GMGarage.importer(data, { fusion, silencieux }) → { n, rejected, retirees }
GMGarage.pret()                       → true une fois la collection chargée   (20/11)
GMGarage.normaliserPhotos()           → nombre de photos recompressées
GMGarage.supprimerPhoto(src, { confirmer }) → { ok } | { ok:false, raison:'derniere'|'annule'|'introuvable' }
GMGarage.remplacerPhoto(ancienne, nouvelle, { partout }) → { ok, n }   (10/11)
GMGarage.deplacerPrise(deId, versId)  → { ok }                          (10/11)
```

- **Toute écriture de collection passe par ce contrat**, `gm-specs.js` compris
  (seconde relecture, 10/11). Floutage, recadrage, « Photo d'origine »,
  « Associer à un modèle » et « Rattacher » écrivaient seuls dans IndexedDB :
  ni `maj`, ni pierre tombale. La synchronisation défaisait donc le geste —
  plaque floutée revenue **lisible**, « Non classé » revenue **en double**
  (`banc-retouches.js`). L'écriture directe ne reste qu'en **repli** pour un
  `index.html` plus ancien encore en cache.
- `remplacerPhoto` vise la fiche **ouverte** (un cadrage est propre à une
  voiture) ; `{ partout:true }` vise toutes les prises qui contiennent l'image
  (floutage : c'est l'image qu'on protège). `deplacerPrise` refuse une cible
  « Non classé » ou inconnue, écrit **avant** de supprimer, pose une pierre
  tombale sur l'ancien id et lève celle de la cible.

- `gm-compte.js` **ne touche jamais** à IndexedDB ni à `state` : tout passe par
  ce contrat. Une restauration cloud traverse donc **exactement les mêmes
  filtres** qu'un fichier importé (DT-02, DT-03, DT-09, DT-10) — une sauvegarde
  cloud n'est pas plus digne de confiance qu'un fichier reçu.
- `fusion:true` fusionne prise par prise (`fusionnerPrise`, la locale fait
  autorité) et garde pseudo, amis et fil locaux ; sans `fusion`, comportement
  historique de l'import.
- `exporter()` vide `meta.ai` : l'adresse du relais IA ne quitte pas l'appareil.

**Invariants du serveur**, chacun couvert par `banc-compte.js` :

| Invariant | Pourquoi |
|---|---|
| Code stocké en **HMAC** (`CODE_SECRET`), session en SHA-256 ; jamais en clair | Un code n'a que 10⁶ valeurs : une simple empreinte se retrouverait hors ligne en un million d'essais. Sans `CODE_SECRET`, le Worker refuse (500) |
| **5 essais par code**, comptés par un `UPDATE … WHERE essais < 5` **avant** la comparaison ; un seul code actif par adresse ; 10 codes/jour/adresse | La sécurité d'un code court tient au nombre d'essais, pas à sa longueur : ≤ 50 essais/jour → 1 chance sur 20 000. Vérifié en rafale de 30 requêtes simultanées |
| Code consommé par un `DELETE` **atomique** ; tirage uniforme (rejet) | Deux envois simultanés n'ouvrent qu'une session ; aucun code favorisé |
| Réponse identique à `/auth/code` que le compte existe ou non | Impossible de sonder qui est inscrit |
| E-mail du code dans la langue de l'app (`langue` : 'en' ou, pour toute autre valeur, 'fr') ; la langue n'est **écrite nulle part** ; préavis d'inactivité **bilingue** (06/12) | Le joueur anglophone lit son code ; aucune donnée de plus conservée (`banc-compte.js` vérifie toutes les tables) |
| `PUT /garage` exige `If-Match` (428 sinon), 409 si la version a bougé | Deux appareils ne s'écrasent jamais en silence ; le client restaure en fusion puis renvoie |
| Photo refusée si son contenu ne correspond pas à son empreinte | Personne ne peut substituer une photo à une autre |
| Clés du limiteur de débit **hachées** ; purge nocturne (`scheduled`) de l'échu | Minimisation RGPD : ni IP ni adresse d'un non-inscrit lisibles, rien d'échu conservé |
| Limiteur de débit, essai de code et réservation de quota : **une seule instruction** chacun (upsert / `UPDATE … RETURNING`) | Un « lire puis écrire » laisse passer des requêtes simultanées : 50 codes envoyés au lieu de 3, 8 photos au lieu de 4 (reproduit au banc, dont la fausse base **simule la latence** — sans elle, aucune course n'apparaît) |
| `/photos/manquantes` liste le préfixe du compte (1 appel / 1 000 photos) ; > 5 000 empreintes → 413, jamais de troncature | Offre gratuite : 1 000 appels aux services Cloudflare par requête |
| Garage ≤ 1,9 Mo **en octets** ; `donnees` doit être un objet | D1 refuse toute ligne > 2 Mo |
| **Quota** par compte et plafond global (`QUOTA_*`, réglables dans `wrangler.toml`) ; photo déjà stockée = idempotente, non comptée | Un compte gratuit ne peut pas remplir le stockage ni la facture |
| **R2 facultatif** (01/10, mode essai gratuit) : sans liaison `PHOTOS`, toutes les routes `/photos…` répondent **501** `{photos:false}` (après le 401), la collection se sauve normalement | R2 exige une carte bancaire. 501 = état de configuration **stable** : le client continue sans photos (et le dit), alors qu'une panne passagère (5xx, réseau) **interrompt** la restauration. Ne jamais confondre les deux : traiter un 503 comme un 501 ferait réécrire le cloud sans des photos qui existent |
| **Connexion Google** (14/10) : `POST /auth/google` vérifie **lui-même** le jeton (signature RS256 par les clés publiques de Google, algorithme **imposé**, `iss`, `aud` = `GOOGLE_CLIENT_ID`, `exp`/`iat`, `email_verified`) | Le navigateur ne prouve rien : seul ce que Google a signé compte. 10 jetons piégés refusés au banc, 11 mutations détectées |
| Jeton Google à **usage unique** : alphabet base64url **strict** et empreinte calculée sur les **octets décodés** de la signature (`INSERT … ON CONFLICT DO NOTHING RETURNING`) ; clé inconnue relue **au plus une fois par minute** | `atob` est tolérant : une même signature s'écrivait de plusieurs façons (« = », « + / », bits de remplissage) et chacune passait pour un jeton neuf (revue de sécurité du 14/10, reproduit au banc). Un `kid` au hasard ne fait pas interroger Google à chaque requête |
| Le compte reste le nôtre : **`identites`** (fournisseur + **empreinte** de l'identifiant Google → notre id). Retrouvé par l'identifiant, **jamais par l'e-mail** | L'adresse Google peut changer ; l'identifiant, non |
| Google ne **crée ni ne relie** un compte que s'il **fait autorité** sur l'adresse (Gmail, ou domaine géré `hd`) ; sinon **409 `{lier:true}`**, et le joueur passe par le code e-mail. La règle vaut **dans les deux ordres** | Une adresse d'ailleurs, vérifiée un jour chez Google mais plus détenue, ne doit ni ouvrir le compte de quelqu'un d'autre, ni le **créer avant lui** pour y revenir une fois le garage sauvegardé (compte « piégé d'avance », revue de sécurité du 14/10 : la première version ne bloquait que le premier ordre) |
| D1 applique les **clés étrangères** (`PRAGMA foreign_keys = 1`, constaté le 14/10) : toute suppression efface les tables filles **avant** `utilisateurs` ; le banc active le même réglage | Sinon la suppression de compte (RGPD) échoue en production alors qu'elle passe au banc |
| Sans `GOOGLE_CLIENT_ID` : **501** `{google:false}`, comme R2 absent | État de configuration stable, pas une panne |
| **`GET /sante`** (10/11) : état de la configuration en « présent / absent » (base et 9 tables, 4 réglages obligatoires, origine bien formée, R2, Google) et `VERSION_SERVEUR` ; **jamais une valeur**. Un réglage obligatoire absent → **503 « Service non configuré »** partout ailleurs | La vérification du tuto (`/garage` → « Session absente ») passait **sans base reliée** : elle ne prouvait rien. `VERSION_SERVEUR` dit si le Worker en ligne est celui du dépôt, sans ouvrir le tableau de bord. **À changer à chaque modification du fichier** |
| Corps de requête lu avec une **borne** (flux arrêté au-delà, `Content-Length` vérifié avant) ; JSON qui n'est pas un objet → 400 | Un corps énorme était lu en entier avant le contrôle de taille ; `null` faisait une 500 |
| Limiteur par réseau : **IPv6 regroupée en /64** (un abonné reçoit un /64 entier) ; plafond **global** de codes par jour (`QUOTA_CODES_JOUR`, 80) | Sinon une seule box contournait le limiteur en changeant d'adresse, et des adresses e-mail jetables épuisaient le quota Resend gratuit (100/jour) de tout le service |
| Création de compte par `INSERT … ON CONFLICT (email) DO NOTHING` puis relecture | Code e-mail et Google simultanés sur une même adresse : 500 sur l'un des deux (reproduit au banc par entrelacement forcé) |
| **Comptes inactifs** (01/12, décision du propriétaire : 2 ans) : table `activite` (dernière venue, date du préavis), écrite **au plus une fois par jour** par session ; la purge nocturne avertit par e-mail à 2 ans − 30 jours, supprime 30 jours **après un préavis réellement envoyé** (jamais sans), 10 comptes par nuit au plus ; revenir annule le préavis. Dernière activité = la plus récente de la création, de la venue, de la dernière sauvegarde et de la dernière session | Conservation proportionnée (CNIL : 2 ans sans activité pour un compte en ligne). Un envoi Resend raté ne marque pas le préavis : il sera retenté, personne n'est supprimé sans avoir été prévenu. La lecture tolère une base **sans** la table (Worker recollé avant le schéma) : le service continue, seule la purge attend. Suppression par le joueur ou par la purge : **une seule** fonction (`supprimerCompte`), tables filles avant `utilisateurs` (clés étrangères) |
| **Âge** (01/12) : compte dès 15 ans, ou avant avec l'accord d'un parent ; mention sous le formulaire déconnecté (`MENTION_AGE`, `gm-compte.js`), absente une fois connecté. L'app elle-même n'a **pas** d'âge minimum (aucun compte requis) | Seuil français du consentement (loi Informatique et Libertés, art. 45). Décision du propriétaire : ne pas exclure, autoriser avec accord parental |

**Côté client :**
- **« Continuer avec Google »** : `GOOGLE_CLIENT_ID` (dans `gm-compte.js`) est
  renseigné depuis le 18/11 (client Web du projet Google Cloud « Garage Manifest »,
  public) ; vide = en sommeil. `window.GM_GOOGLE_CLIENT_ID` prend le pas, **y compris
  vide** : les bancs l'activent (faux script de Google servi à l'adresse du vrai,
  chaque requête vers Google comptée) ou le mettent en sommeil. Configuration de
  production vérifiée au banc : Google **jamais** contacté au démarrage, script
  chargé **une fois** à l'ouverture du panneau Compte. Le serveur doit porter la
  **même** valeur (`GOOGLE_CLIENT_ID`, variable Texte), sinon 501 ou refus.
  Futurs clients Android / iOS : à ajouter dans le même projet ; iOS imposera
  d'accepter plusieurs identifiants (`aud`) côté serveur.
  `GMCompte.connecterGoogle(jeton)` est le point d'entrée unique : l'app native y
  passera le jeton rendu par le SDK Google. Après connexion, tout est identique à
  une connexion par code (même session, même sauvegarde).
- **Adresse du serveur** : `COMPTE_URL` (renseignée le 18/11). Vide → en sommeil :
  aucun panneau, aucune requête (pas même un pré-vol CORS — vérifié au banc).
  `window.GM_COMPTE_URL` prend le pas, **y compris vide** (sommeil forcé des bancs) :
  avant, une chaîne vide retombait sur `COMPTE_URL`. Configuration de production
  vérifiée au banc : panneau proposé, **aucune requête** au démarrage ni à
  l'ouverture des Réglages **hors connexion** — le serveur n'est contacté qu'une fois
  le joueur connecté (synchronisation automatique, ci-dessous).
- **Garde de sauvegarde** (`gm-compte.js` 2.3.0, 10/11) : une sauvegarde ne retire
  du cloud **que** ce qui porte une pierre tombale. L'appareil mémorise les ids
  présents au cloud (`ids`, à la version connue) ; s'il en manque un ici sans
  retrait volontaire ni fusion de doublon (`GMSpecs.fusionDe`), il **récupère
  d'abord**. Avant : « Réinitialiser » puis « Sauvegarder » vidait le cloud.
  Les prises d'un id **inconnu de cette version** de l'app (modèle ajouté par une
  version plus récente) sont renvoyées **telles quelles**. La version annoncée
  (`If-Match`) est lue **avec l'export**, les opérations passent en **file** —
  « Se déconnecter » et « Supprimer mon compte » **compris** (F-1, 19/11 : sinon la
  réponse tardive d'une sauvegarde réécrivait l'état d'un appareil déconnecté) —, chaque
  requête a un **délai** (30 s, ×4 pour les envois lourds).
- **Message du panneau Compte** (F-9, 19/11, « Sauvegarder ne me dit rien ») : placé
  **sous la ligne du bouton touché**, et ramené à l'écran s'il est recouvert (bandeau
  partenaire, barre d'onglets). Les bancs vérifient qu'il est **vu** (`elementFromPoint`),
  pas seulement présent dans le DOM. Avant la 1re sauvegarde, l'état « photos » est
  **inconnu** : le panneau ne promet rien (F-8).
- **Synchronisation** : chaque prise porte `maj` (dernière modification) ; « Retirer
  du garage » laisse une **pierre tombale** datée (`META.supprimes`), exportée
  avec la sauvegarde. À la fusion cloud, la version la plus récente gagne
  (plus de concaténation des notes), les photos s'additionnent, et un retrait
  plus récent que la dernière modification supprime la prise **sur tous les
  appareils**. « Tout effacer » reste une remise à zéro locale, non propagée
  (connecté, la synchronisation ramène donc le garage du cloud : la question le dit).
  La fusion des doublons de catalogue (`FUSIONS`, `fusionnerPrise`) est une
  autre fonction, inchangée.
- **Synchronisation AUTOMATIQUE** (`gm-compte.js` 2.7.0, 20/11, décision du propriétaire) :
  connecté, plus besoin des boutons. Activée par défaut, désactivable dans le panneau
  (`synchroAuto`, préférence de l'appareil). Mécanique, et ses invariants :
  - **Signal dérivé du stockage, pas tenu à la main** : `Store.put/del/clear` d'`index.html`
    émettent `gm:collection` (une fois l'app prête), dans la **tâche suivante** — après la
    mise à jour de l'état en mémoire. Un nouveau chemin d'écriture est donc couvert d'office.
  - **La récupération écrit en silence** (`importer(…, { silencieux:true })`) : aucune
    modification en attente n'en naît. ⚠️ Ne jamais retirer ce silence : deux téléphones dont
    les données locales diffèrent d'un détail gardé par la fusion (défis du jour, équipage)
    se renverraient la balle **sans fin**. Le silence est porté **par écriture**
    (`Store.put(v, muet)`, `Store.del(id, muet)`, `saveMeta(muet)`, `deleteCustomCar(id, muet)`),
    jamais par un état global : un compteur global (20/11) rendait muet aussi le geste du
    joueur fait **pendant** la récupération (relecture du 21/11). Toute nouvelle écriture
    dans `importerDonnees` passe `muet`.
  - **Modification en attente** = compteur `modif` persisté (survit à la fermeture de l'app) ;
    une sauvegarde ne le lève que s'il n'a pas bougé depuis l'export (un geste pendant
    l'envoi des photos n'est pas dans ce qui part).
  - **Aucun envoi inutile** : signature SHA-256 du garage envoyé (JSON canonique, date
    d'export exclue) mémorisée (`empreinteCloud`) ; en mode auto, identique → ni requête ni
    écriture. Le bouton « Sauvegarder » envoie toujours.
  - **Déclencheurs** : geste → envoi après 4 s de calme (rafale = un envoi) ; app en
    arrière-plan → envoi immédiat ; ouverture de l'app, retour sur l'app (≥ 2 min) et retour
    du réseau → récupération **si la version du cloud a changé** ; connexion → récupération
    puis envoi. Même file que les boutons. Erreur → ligne d'état du panneau, relance
    espacée (30 s → 15 min) **d'un envoi comme d'une récupération**, jamais de message
    par-dessus l'app.
  - **Serveur sans photos à la dernière sauvegarde** (mode essai) : avant de conclure « rien
    à envoyer », une requête légère (`/photos/manquantes`, une empreinte) vérifie s'il a gagné
    son stockage ; si oui, les photos restées sur l'appareil partent seules.
  - **« Désactivée » est une préférence de l'appareil** : elle survit à la déconnexion et à la
    suppression du compte (`viderEtat`), comme tout ce qui n'est pas propre au compte.
  - Piste non faite (relecture du 21/11) : la vérification « le cloud a-t-il changé ? »
    télécharge le garage entier ; un `304` sur `If-None-Match` (l'ETag existe déjà côté
    serveur) l'allègerait, mais impose de redéployer `garage-comptes`.
  - Ce qui décrit le cloud **d'un compte** (`version`, `ids`, `empreinteCloud`, `modif`…)
    part avec la session (`ETAT_DU_COMPTE`) : un second compte n'en hérite pas.
  - `index.html` ancien en cache (sans `GMGarage.pret`) : pas de synchro auto, les boutons
    restent.
- **Photos** : plafond **par rareté** à la capture (`PHOTOS_PAR_RARETE` dans
  `index.html` : 3 courant → 30 légendaire), **jamais** de retrait des photos
  existantes au-delà ; 1,5 Mo par photo côté app (recompression plutôt que
  refus), 2 Mo côté serveur ; les anciennes photos trop lourdes sont ramenées
  au format actuel par `GMGarage.normaliserPhotos()` avant chaque sauvegarde.
  **Supprimer une photo** : la corbeille posée sur la photo par `gm-specs.js`
  (`grefferSuppressionPhoto`, `.gsup-btn` — il n'en existe **qu'une**) appelle
  `window.GMGarage.supprimerPhoto(src)` ; l'écriture directe dans IndexedDB ne
  reste qu'en repli pour un `index.html` ancien en cache. La fiche **ouverte**
  est cherchée d'abord (une même image peut figurer dans deux prises), la
  dernière photo est refusée **sans** boîte de confirmation (on ne confirme pas
  pour ensuite refuser), sinon la boîte de l'app (`askConfirm`, comme « Retirer du
  garage ») est demandée par `gm-specs.js` via `{ confirmer:true }` ; la suppression laisse une **pierre tombale**
  `META.photosSupprimees` { **`"<carId>|<SHA-256 des octets>"`** → date }, même
  empreinte que `gm-compte.js`. Les photos s'additionnant à la fusion
  cloud, c'est **elle seule** qui empêche la photo de revenir d'un autre appareil
  (`sansPhotosSupprimees`, appliquée après l'import en fusion aux seules prises
  dont la voiture a une pierre tombale).
  ⚠️ **Par voiture** (10/11) : une clé sur l'empreinte seule effaçait la même image
  de **toutes** les voitures ; l'ancien format est désormais ignoré.
  **Remise** : `META.photosRetablies` (mêmes clés → date) note qu'une photo
  supprimée a été reprise (capture, import, retour à l'originale) ; une photo
  n'est retirée que si sa pierre tombale est **plus récente** que sa remise.
  Un remplacement (recadrage, floutage, recompression) pose une pierre tombale
  sur l'ancienne version.
- **Restauration** : une photo injoignable (hors 404) interrompt tout — sinon la
  sauvegarde qui suit un conflit effacerait du cloud une photo qui existe.
- Le code n'est envoyé qu'avec l'adresse **demandée sur cet appareil**
  (`emailEnAttente`), et la saisie reprend si l'app est fermée le temps de lire
  ses mails. Champ `autocomplete="one-time-code"` : remplissage automatique.
- ⚠️ **Pourquoi pas de lien magique** (version du 29/09 matin, abandonnée) : sur
  iPhone, une app installée sur l'écran d'accueil a un stockage **séparé** de
  Safari ; un lien ouvert depuis Mail connecte Safari, pas l'app. Il exposait
  aussi au « login CSRF » (lien piégé d'un tiers) et aux antivirus de messagerie
  qui visitent les liens. Ne pas y revenir sans avoir réglé ces trois points.

⚠️ **`CONFIDENTIALITE.md` décrit ce que le code collecte.** Toute modification
qui change ce qui est stocké, combien de temps ou par qui, la met à jour **dans
le même commit** — puis `node banc-pages.js --html` régénère la page publique
`pages/confidentialite.html` (le banc échoue sinon).

---

## 8 sexies. Commandes « / » (compétences) : c'est à l'agent de les PROPOSER

Règle posée par le propriétaire le 29/09 : il ne doit pas avoir à penser aux
commandes « / ». **L'agent repère le moment où l'une d'elles apporte quelque
chose, et demande l'autorisation de la lancer** — jamais de lancement d'office,
jamais d'attente qu'on la lui réclame.

> **Assoupli le 26/10** (délégation du moment, §0 bis) : une commande en
> **lecture seule** (`/code-review`, `/security-review`) utile *maintenant* se
> lance sans attendre, et son résultat est rendu dans le compte rendu. Une
> commande qui **modifie** le code reste proposée selon le format ci-dessous.

**Format de la demande** (court, une par moment opportun, pas de relance si
refusée tant que le contexte ne change pas) :

> ⚠️ **Une question en attente se pose UNE fois, puis se tait** (règle du
> propriétaire, 30/09). On ne la répète pas en fin de message, ni à chaque
> vérification périodique, ni à chaque livraison : elle vit dans
> `RESTE-A-FAIRE.md`, où le propriétaire la retrouve quand il veut. Pas de
> vérification de PR programmée sans demande : c'est lui qui relance.

```
🔧 Proposition : /nom-de-la-commande  (sur quoi)
   Pourquoi maintenant : l'événement qui la rend utile
   Plus-value : ce qu'elle apporte que le travail en cours n'apporte pas
   Nature : lecture seule (rapport) | modifie le code (chaque changement relu)
   Coût : durée / risque
   → « go » ou « non »
```

**Quand proposer quoi** (repères, non exhaustifs) :

| Moment | Commande | Plus-value attendue |
|---|---|---|
| Avant un **merge** ou une livraison qui touche sécurité, comptes, imports, relais | `/security-review` | Regard méthodique indépendant du fil de travail : failles d'injection, d'authentification, de fuite de données |
| Avant un **merge** de PR, ou après une série de commits sur la logique | `/code-review` (niveau adapté à la taille) | Bugs de correction repérés hors de l'angle de celui qui a écrit le code |
| Nouvelle session où les bancs navigateur ne tournent pas d'emblée | `/session-start-hook` | Bancs relançables dans toute session, première marche vers une CI |
| Suivi répétitif (PR, déploiement, file de tâches) | `/loop` | Vérification périodique sans que le propriétaire relance |
| Après un gros ajout, si du code dupliqué ou alambiqué est repéré | `/simplify` | Nettoyage — **uniquement en mode rapport**, puis patchs ciblés un par un (§1.3) |

**Garde-fous :**
- Une commande qui **modifie** le code ne s'applique jamais en lot : chaque
  changement proposé est relu et appliqué en patch ciblé (§1.3), puis les bancs
  repassent (§6).
- Les résultats d'une revue sont des **pistes à vérifier**, pas des vérités : on
  confirme chaque point sur le code avant d'agir (même principe que la sortie du
  banc d'audit, §5 bis).
- `/init` ne se propose pas : ce `CLAUDE.md` existe et fait foi.
- Les commandes de l'interface (`/clear`, `/model`, `/config`…) appartiennent au
  propriétaire : l'agent peut les lui **suggérer**, pas les lancer.

---

## 9. Rétro-ingénierie — pourquoi ces règles, et pas d'autres

Pour pouvoir défendre et maintenir ce projet, voici la logique derrière les choix
les moins évidents :

- **Pourquoi une IIFE avec une seule fuite globale (`window.GMSpecs`) ?** Parce
  qu'un fichier de 14 700 lignes qui polluerait le scope global multiplierait les
  collisions de noms avec `index.html` (qui définit lui aussi `CARS`, `MAP`-like,
  etc.). L'IIFE crée une frontière nette : *tout est privé sauf le contrat
  explicite*. Le prix à payer — impossible de lire `MOTOR_SPECS` directement — est
  exactement la garantie qu'on veut : on ne peut coupler les deux fichiers que par
  l'API publique, jamais par accident.

- **Pourquoi interdire la réécriture globale d'`index.html` ?** Parce que le seul
  outil d'audit de ce projet est le `diff` git. Un reformatage global rend le diff
  illisible et noie les vrais changements ; c'est aussi comme ça qu'on reperd des
  correctifs ponctuels durement gagnés. La discipline du patch ciblé *est* la
  stratégie de qualité, en l'absence de tests unitaires exhaustifs.

- **Pourquoi dériver les ratios et la rareté-production au lieu de les stocker ?**
  Parce qu'une valeur dérivée stockée devient fausse dès que sa source change, et
  personne ne s'en aperçoit. Une fonction pure recalculée à l'affichage ne peut
  pas désynchroniser. C'est le même principe que `computeStats` côté `index.html`,
  qui recalcule tout depuis `spots` plutôt que de dupliquer un état.

- **Pourquoi le contrat DOM par `data-*` plutôt qu'un appel de fonction direct ?**
  Parce que `gm-specs.js` est chargé réseau-d'abord et peut arriver *après* le
  rendu d'`index.html`. Un contrat par attributs DOM + `MutationObserver` est
  résilient à l'ordre de chargement : le module se greffe quand le DOM est prêt,
  sans que `index.html` ait à connaître son existence. C'est de l'inversion de
  dépendance — le même patron que le point de branchement IA
  (`identifyCar` / `matchCatalog`).

- **Pourquoi `flou`/`nc`/couple cumulé sont des règles et non des détails ?**
  Parce que la valeur d'un catalogue automobile, c'est la **confiance** dans ses
  chiffres. Un seul chiffre inventé qui passe pour ferme détruit cette confiance
  rétroactivement sur toute la base. Annoncer l'incertitude (`≈`), assumer le non-
  communiqué (`nc`) et respecter la convention constructeur (couple cumulé) est ce
  qui distingue une base sérieuse d'une compilation approximative.
