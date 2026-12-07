#!/usr/bin/env node
/* ==========================================================================
   BANC DES TRADUCTIONS — français / anglais (04/12)
   --------------------------------------------------------------------------
   Jusqu'au 04/12, ce script ne faisait que RECENSER les textes à traduire
   (préparation, chantier B). L'app est désormais bilingue : il CONTRÔLE.

     node banc-i18n.js            → contrôles ; code de sortie non nul sur ERREUR
     node banc-i18n.js --restants → liste des textes d'interface encore écrits en dur
     node banc-i18n.js --md       → réécrit I18N.md (état des traductions)

   Ce qu'il refuse, et que ni l'œil ni `node --check` ne voient :
     1. une clé sans anglais (ou sans français), ou vide ;
     2. des paramètres différents d'une langue à l'autre (« {n} voitures » / « cars ») :
        le nombre disparaîtrait en silence de la phrase traduite ;
     3. un pluriel d'un côté seulement, ou sans forme `other` ;
     4. une clé appelée (`tr("…")`) absente du dictionnaire du fichier — l'écran
        afficherait la clé brute ; un module ne s'appuie QUE sur son propre
        dictionnaire (un index.html ancien en cache n'a pas ses clés) ;
     5. une clé de module hors de son préfixe (deux fichiers qui définissent la même
        clé s'écraseraient sans bruit) ;
     6. une anecdote (INFO) ou une collection (COLLECS) sans sa version anglaise, ou une
        version anglaise orpheline ; un champ présent d'un côté seulement ;
     7. un texte d'interface resté en dur : le tokeniseur ci-dessous repère toute
        phrase hors des données automobiles et des dictionnaires. Les exceptions sont
        NOMMÉES et justifiées (EXCEPTIONS), jamais un seuil relâché (CLAUDE.md §5 bis) ;
     8. une note de fiche sans traduction dans gm-contenu-en.js, une traduction orpheline,
        des CHIFFRES différents entre la note et sa traduction (exceptions nommées :
        CHIFFRES_EXEMPTES), un mot français resté dans la traduction (06/12) ;
     9. un libellé de génération ou de déclinaison qui garde un mot français après le
        glossaire LIBELLES_EN (noms propres nommés : NOMS_PROPRES_LIBELLES) ;
    10. un nom de modèle portant un mot français sans nom anglais officiel (MODELES_EN), ou
        une entrée de MODELES_EN absente du catalogue.
     node banc-i18n.js --prose → notes de fiche encore sans anglais (empreinte, texte)

   Règle structurante (CONTEXT.md §11 bis-B) : les DONNÉES automobiles ne se
   traduisent pas (CARS, VARIANTS, SPECS, GENS, MOTOR_SPECS…) : ce sont des noms de
   modèles, de moteurs, de générations. Elles sont repérées par équilibrage de
   crochets et EXCLUES. Les anecdotes (INFO) et les collections (COLLECS) sont de la
   prose : elles se traduisent, dans des tables à part (INFO_EN, COLLECS_EN).

   Méthode : un tokeniseur JavaScript minimal (chaînes, gabarits `…${}…`,
   commentaires, expressions régulières) plutôt que des grep. Un grep compte
   un sélecteur CSS comme une phrase, et rate le texte d'un gabarit HTML.

   Préfixé `banc-` : hors cache (sw.js, HORS_CACHE).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const RACINE = __dirname;
const FICHIERS = ['index.html', 'gm-specs.js', 'gm-matcher.js', 'gm-compte.js'];

/* Littéraux de DONNÉES : jamais traduits, jamais comptés comme texte d'interface.
   TEXTES (les dictionnaires) et les tables anglaises sont exclus du recensement : ils
   sont contrôlés par les règles 1 à 6. */
const DONNEES = {
  'index.html': ['CARS', 'INFO', 'VARIANTS', 'G', 'TEXTES', 'INFO_EN'],   // G : marques par groupe industriel
  'gm-specs.js': ['SPECS', 'GENS', 'MAP', 'MOTOR_SPECS', 'CATALOGUE_PLUS', 'ARCHI', 'FUSIONS',
                  'DOUBLONS_A_RETIRER', 'MOTEURS', 'MARQUES_PREMIUM', 'CAT_COURANTES', 'tests',
                  'TEXTES', 'COLLECS_EN', 'MOTEURS_EN', 'MOTEURS_NOM_EN', 'SERIES_SPECIALES',
                  'TECH_EN',            // glossaire technique : ses mots français sont la SOURCE à reconnaître
                  'LIBELLES_EN',        // glossaire des libellés courts : même rôle (contrôlé plus bas, règle 9)
                  'MODELES_EN',         // noms anglais officiels des modèles (contrôlés plus bas, règle 10)
                  'ANCIENNES_CASES'],   // libellés des parties de mystère enregistrées avant le 04/12 (relecture)
  'gm-matcher.js': ['ALIAS_MARQUE', 'TEXTES'],
  'gm-compte.js': ['TEXTES', 'ERREURS_SERVEUR'],   // ERREURS_SERVEUR : messages EXACTS du Worker, à reconnaître (pas à afficher)
};
/* Contenu ÉDITORIAL : prose montrée au joueur, traduite dans une table à part. */
const EDITORIAL = { 'gm-specs.js': ['COLLECS'] };
/* Diagnostics de développeur : textes lus par les bancs et la console, JAMAIS affichés. Le
   matcher explique son statut dans `raison` (« marge 0.04 sous le seuil 0.08 ») : index.html ne
   l'affiche nulle part (vérifié le 04/12) ; s'il venait à l'afficher, il faudrait le traduire. */
const DIAGNOSTICS = { 'gm-matcher.js': /\braison:[^;]*$/ };
/* Préfixe imposé aux clés de chaque module (règle 5). index.html : libre. */
/* Zones entières sans texte d'interface : outils de contrôle des données (messages lus au banc
   et dans la console), feuille de style (ses commentaires ne s'affichent pas). */
const ZONES_DIAGNOSTIC = {
  'index.html': new Set(['motif']),   // moteur d'unités (07/12) : morceaux de l'expression régulière qui repère « nombre + unité », jamais affichés
  'gm-specs.js': new Set(['valider', 'audit', 'auditFiches', 'diagPhoto', 'CSS',
  'appliquerRattachements',
  'L', 'techEn']) };   // machinerie du glossaire technique : ses chaînes SONT la traduction (motifs, remplacements)   // son journal part dans la console (et dans la valeur rendue, que personne n'affiche)
const SANS_TEXTES = new Set(['gm-matcher.js']);   // aucun texte affiché : pas de dictionnaire à tenir
const PREFIXE = { 'gm-specs.js': 'specs.', 'gm-matcher.js': 'matcher.', 'gm-compte.js': 'compte.' };

/* Textes qui restent identiques dans toutes les langues, chacun avec sa raison.
   Une entrée sans raison serait un tapis sous lequel glisser un oubli. */
const EXCEPTIONS = new Map([
  ['Garage Manifest', "nom de l'application (marque) : ne se traduit pas"],
  ['Garage', "nom court de l'application (manifest, titre) : ne se traduit pas"],
  ['OpenStreetMap', "nom propre (licence des données de la carte)"],
  ['© OpenStreetMap', "mention de licence ODbL, imposée telle quelle"],
  ['Leaflet', 'nom propre (bibliothèque de la carte)'],
  ['Google', 'nom propre'],
  ['Android', 'nom propre'],
  ['iPhone', 'nom propre'],
  ['JSON', 'format de fichier'],
  ['Nm', 'unité (newton-mètre)'],
  ['MacIntel', "valeur de navigator.platform (détection d'iPad), pas un texte affiché"],
  ['section panel gvr', 'liste de classes CSS'],
  ['Notification', "nom d'une interface du navigateur (`\"Notification\" in window`), pas un texte affiché"],
  ['0–100 km/h', 'notation de mesure identique en anglais'],
  ['Français', "nom d'une langue écrit dans cette langue (sélecteur Réglages › Langue) : lisible par qui ne lit pas la langue affichée"],
  ['English', "nom d'une langue écrit dans cette langue (sélecteur Réglages › Langue)"],
]);

/* ---------- Tokeniseur JavaScript minimal ---------------------------------- */
function litteraux(src) {
  const out = [];
  let i = 0, ligne = 1, dernier = '';   // dernier caractère significatif (pour les regex)
  const avance = n => { for (let k = 0; k < n; k++) { if (src[i] === '\n') ligne++; i++; } };
  const peutRegex = () => dernier === '' || '(,=:[!&|?{};+-*%<>~^'.includes(dernier) || /\b(return|typeof|case|in|of)$/.test(src.slice(Math.max(0, i - 8), i));
  function lireGabarit() {                         // i sur le backtick ouvrant
    const debut = ligne, parts = []; let cur = '';
    avance(1);
    while (i < src.length && src[i] !== '`') {
      if (src[i] === '\\') { cur += src[i + 1] || ''; avance(2); continue; }
      if (src[i] === '$' && src[i + 1] === '{') {
        parts.push(cur); cur = ''; avance(2);
        let prof = 1;
        while (i < src.length && prof) {            // expression : on saute, gabarits imbriqués compris
          const c = src[i];
          if (c === '`') { const g = lireGabarit(); out.push(g); continue; }
          if (c === '"' || c === "'") { out.push(lireChaine()); continue; }
          if (c === '{') prof++; else if (c === '}') prof--;
          avance(1);
        }
        continue;
      }
      cur += src[i]; avance(1);
    }
    parts.push(cur); avance(1);
    return { ligne: debut, type: 'gabarit', parts, pos: i };
  }
  function lireChaine() {
    const q = src[i], debut = ligne; let cur = ''; avance(1);
    while (i < src.length && src[i] !== q && src[i] !== '\n') {
      if (src[i] === '\\') { cur += src[i + 1] || ''; avance(2); continue; }
      cur += src[i]; avance(1);
    }
    avance(1);
    return { ligne: debut, type: 'chaine', parts: [cur], pos: i };
  }
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { while (i < src.length && src[i] !== '\n') avance(1); continue; }
    if (c === '/' && d === '*') { avance(2); while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) avance(1); avance(2); continue; }
    if (c === '`') { out.push(lireGabarit()); dernier = '`'; continue; }
    if (c === '"' || c === "'") { out.push(lireChaine()); dernier = c; continue; }
    if (c === '/' && peutRegex()) {                 // littéral d'expression régulière
      avance(1); let classe = false;
      while (i < src.length && src[i] !== '\n') {
        if (src[i] === '\\') { avance(2); continue; }
        if (src[i] === '[') classe = true; else if (src[i] === ']') classe = false;
        else if (src[i] === '/' && !classe) break;
        avance(1);
      }
      avance(1); while (/[a-z]/.test(src[i] || '')) avance(1);
      dernier = '/'; continue;
    }
    if (!/\s/.test(c)) dernier = c;
    avance(1);
  }
  return out;
}

/* Plages [début, fin[ des littéraux `const NOM = [ … ]` / `{ … }`. */
function plagesDonnees(src, noms) {
  const plages = [];
  for (const nom of noms) {
    const re = new RegExp(`const ${nom}\\s*=\\s*([\\[{])`, 'g');
    let m;
    while ((m = re.exec(src))) {
      const ouvre = m.index + m[0].length - 1, ferme = { '[': ']', '{': '}' }[m[1]];
      let prof = 0, j = ouvre, q = null;
      for (; j < src.length; j++) {
        const c = src[j];
        if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
        if (c === '"' || c === "'" || c === '`') { q = c; continue; }
        if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); continue; }
        if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j) + 1; continue; }
        if (c === m[1]) prof++; else if (c === ferme && --prof === 0) break;
      }
      plages.push({ nom, debut: m.index, fin: j + 1, ouvre });
    }
  }
  return plages;
}
/* Évalue un littéral de données (objet ou tableau). Les tables lues ici sont des données
   pures ; COLLECS porte des fonctions (`t: id => …`) : on les neutralise, seuls id/n/d
   comptent. */
function evaluer(src, nom) {
  const p = plagesDonnees(src, [nom])[0];
  if (!p) return null;
  const aFamille = () => false, CARS = [];   // noms libres que COLLECS référence dans ses fonctions
  return Function('aFamille', 'CARS', 'return (' + src.slice(p.ouvre, p.fin) + ')')(aFamille, CARS);
}

/* Un nom de marque du catalogue est une DONNÉE, où qu'il apparaisse. */
const SOURCES = Object.fromEntries(FICHIERS.map(f => [f, fs.readFileSync(path.join(RACINE, f), 'utf8')]));
const MARQUES = new Set([
  ...[...SOURCES['index.html'].matchAll(/brand:\s*"([^"]+)"/g)].map(m => m[1]),
  ...[...SOURCES['gm-specs.js'].matchAll(/brand:\s*'([^']+)'/g)].map(m => m[1]),
]);
/* Les CATÉGORIES du catalogue (« Course », « Hypercar »…) sont aussi des données : le code les
   compare telles quelles (`c.cat === "Course"`). L'écran n'affiche jamais ces valeurs brutes :
   il passe par `libelleCat()` (clé neutre `cat.<slug>`, traduite). */
const CATEGORIES = new Set([
  ...[...SOURCES['index.html'].matchAll(/\bcat:\s*"([^"]+)"/g)].map(m => m[1]),
  ...[...SOURCES['gm-specs.js'].matchAll(/\bcat:\s*'([^']+)'/g)].map(m => m[1]),
  'Non classé',
]);

/* ---------- Tri : texte d'interface ou bruit technique ? ------------------ */
const ATTRS = /\b(aria-label|placeholder|title|alt)="([^"$]{2,})"/g;
function textesDe(fragment) {
  const sorties = [];
  let m; ATTRS.lastIndex = 0;
  while ((m = ATTRS.exec(fragment))) sorties.push(m[2]);
  /* Le gabarit arrive ENTIER, chaque `${…}` remplacé par \u0001 : une balise
     coupée par une expression (`<img src="${x}">`) reste donc une balise, et
     s'efface d'un bloc. Dans le texte, le marqueur devient « {…} ». */
  const sansBalises = fragment.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]*>/g, '\n')
    .replace(/\u0001/g, '{…}')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z]+;/g, ' ');
  for (const t of sansBalises.split('\n')) sorties.push(t);
  return sorties.map(t => t.replace(/\s+/g, ' ').trim())
    .filter(t => t && t.replace(/\{…\}/g, '').replace(/[\s·:,.()«»\-–—/%+×]/g, '').length > 1);
}
function estInterface(t) {
  if (t.length < 2 || !/\p{L}/u.test(t)) return false;
  if (t === 'use strict' || MARQUES.has(t) || CATEGORIES.has(t)) return false;
  if (/^[A-Z][a-z]+(-[A-Z][a-z]+)+$/.test(t) || /^[A-Z][A-Za-z]+Error$/.test(t) || /^DOMContentLoaded$/.test(t)) return false;
  if (/^Bearer \{…\}$/.test(t)) return false;                                            // en-tête d'autorisation   // en-tête HTTP, nom d'erreur JS
  if (/^[a-z]+:[a-z-]*$/.test(t)) return false;
  if (/^T\d\d:\d\d(:\d\d)?$/.test(t)) return false;
  if (/^center \{…\}%$/.test(t)) return false;                                             // position CSS
  if (/^[A-Z]+-\d+$/.test(t)) return false;
  if (/^\d{3} \d+px [\w -]+$/.test(t)) return false;                                     // police de canevas (« 700 34px monospace »)                                               // algorithme (SHA-256)
  if (/^[\w{}…-]+\.(json|png|jpe?g|webp|html|js|\{…\})$/.test(t)) return false;         // nom de fichier
  if (/^(\{…\}n)+$/.test(t)) return false;                                                 // assemblage de lignes (« \n »)                                   // heure ISO (« T12:00:00 »)                                         // événement, préfixe d'id (gm:collection, custom:)
  if (/^\([a-z-]+:\s*[a-z-]+\)$/.test(t)) return false;                                  // requête média
  if (/["=<>]/.test(t.replace(/\{…\}/g, ''))) return false;                           // reste d'attribut
  if (/^(Escape|Enter|Tab|Backspace|Arrow(Left|Right|Up|Down)|Space)$/.test(t)) return false;   // touches clavier
  if (/^[#.\[@:]|^--|^(https?:|data:|mailto:|\.\/|\/)/.test(t)) return false;         // sélecteur, URL
  if (/^[a-z][a-zA-Z0-9_]*(-[a-zA-Z0-9_]+)*$/.test(t)) return false;                   // identifiant, classe, clé
  if (/^[a-z][\w-]*(\.[\w-]+)+$/.test(t)) return false;                                // clé de traduction
  if (/^[\w-]+\/[\w.+-]+$/.test(t)) return false;                                       // type MIME
  if (/[{};]/.test(t.replace(/\{…\}/g, '')) && /:/.test(t)) return false;               // CSS (les « {…} » sont des paramètres, pas des accolades)
  if (/^[A-Z_][A-Z0-9_]+$/.test(t)) return false;                                       // CONSTANTE
  if (/^(var|calc|rgba?|hsla?|linear-gradient|translate|cubic-bezier)\(/.test(t)) return false;
  if (/^[\d\s.,%×x:/+-]+(px|ms|s|deg|em|rem|vh|vw|fr)?$/.test(t)) return false;
  if (/^[a-z-]+(\s+[a-z-]+)+$/.test(t) && !/[éèàùâêîôûç]/.test(t) && t.split(' ').every(w => /^[a-z0-9-]+$/.test(w) && (w.includes('-') || w.length <= 12)) && /-/.test(t)) return false; // listes de classes
  return /\s/.test(t) || /[A-ZÀ-Ý]/.test(t[0]) || /[éèàùâêîôûçÉ]/.test(t) || /[!?…:«»]/.test(t);
}

/* ---------- Recensement d'un fichier ------------------------------------- */
const MOTS_CLES = new Set(['if', 'for', 'while', 'switch', 'catch', 'function', 'return']);
function sectionDe(lignes, n) {                    // fonction ou constante de PREMIER niveau englobante
  for (let k = n - 1; k >= 0 && k >= n - 600; k--) {
    const m = lignes[k].match(/^\s*(?:async\s+)?function\s+([\w$]+)|^\s{0,2}(?:const|let)\s+([\w$]+)\s*=|^\s{2,6}(?:async\s+)?([\w$]+)\s*\([^)]*\)\s*\{\s*$/);
    const nom = m && (m[1] || m[2] || m[3]);
    if (nom && !MOTS_CLES.has(nom)) return nom;
  }
  return '(racine)';
}
function blocsDe(fichier) {
  const brut = SOURCES[fichier], blocs = [];
  if (fichier.endsWith('.html')) {
    const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m, dernierFin = 0;
    while ((m = re.exec(brut))) {
      blocs.push({ js: false, texte: brut.slice(dernierFin, m.index), decalage: dernierFin });
      const debutJs = m.index + m[0].indexOf('>') + 1;
      blocs.push({ js: true, texte: m[1], decalage: debutJs });
      dernierFin = m.index + m[0].length;
    }
    blocs.push({ js: false, texte: brut.slice(dernierFin), decalage: dernierFin });
  } else blocs.push({ js: true, texte: brut, decalage: 0 });
  return blocs;
}
function recenser(fichier) {
  const brut = SOURCES[fichier], lignes = brut.split('\n');
  const ligneDe = pos => brut.slice(0, pos).split('\n').length;
  const entrees = [], ecartes = {};
  for (const b of blocsDe(fichier)) {
    if (!b.js) {                                    // balisage HTML hors script
      const html = b.texte.replace(/<style[\s\S]*?<\/style>/g, m => m.replace(/[^\n]/g, ' ')).replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' '));
      html.split('\n').forEach((l, k) => {
        for (const t of textesDe(l)) if (estInterface(t) && !EXCEPTIONS.has(t))
          entrees.push({ ligne: ligneDe(b.decalage) + k, zone: 'balisage HTML', texte: t });
      });
      continue;
    }
    const plages = plagesDonnees(b.texte, DONNEES[fichier] || []);
    const edito = plagesDonnees(b.texte, EDITORIAL[fichier] || []);
    for (const lit of litteraux(b.texte)) {
      const p = plages.find(r => lit.pos > r.debut && lit.pos <= r.fin);
      const ligne = ligneDe(b.decalage) + lit.ligne - 1;
      const avant = b.texte.slice(Math.max(0, lit.pos - 400), lit.pos);
      const console_ = /console\.(log|info|warn|error|debug)\([^;]*$/.test(avant.slice(-200)) || /new Error\([^;]*$/.test(avant.slice(-120));
      for (const t of textesDe(lit.parts.join('\u0001'))) {
        if (!estInterface(t)) continue;
        if (p) { ecartes[p.nom] = (ecartes[p.nom] || 0) + 1; continue; }
        const e = edito.find(r => lit.pos > r.debut && lit.pos <= r.fin);
        if (e) { ecartes[`${e.nom} (éditorial, traduit à part)`] = (ecartes[`${e.nom} (éditorial, traduit à part)`] || 0) + 1; continue; }
        if (DIAGNOSTICS[fichier] && DIAGNOSTICS[fichier].test(avant.slice(-200))) { ecartes['(diagnostics développeur)'] = (ecartes['(diagnostics développeur)'] || 0) + 1; continue; }
        if (console_) { ecartes['(journaux console / erreurs dev)'] = (ecartes['(journaux console / erreurs dev)'] || 0) + 1; continue; }
        if (EXCEPTIONS.has(t)) { ecartes['(exceptions nommées)'] = (ecartes['(exceptions nommées)'] || 0) + 1; continue; }
        const zone = sectionDe(lignes, ligne);
        if (ZONES_DIAGNOSTIC[fichier] && ZONES_DIAGNOSTIC[fichier].has(zone)) { ecartes['(outils de contrôle, CSS)'] = (ecartes['(outils de contrôle, CSS)'] || 0) + 1; continue; }
        entrees.push({ ligne, zone, texte: t });
      }
    }
  }
  return { fichier, entrees, ecartes };
}

/* ---------- Contrôles des dictionnaires ------------------------------------ */
const erreurs = [], avis = [];
const ERR = (m) => erreurs.push(m), AVIS = (m) => avis.push(m);
const params = (v) => new Set([...String(v).matchAll(/\{(\w+)\}/g)].map(m => m[1]));
const formes = (v) => (v && typeof v === 'object') ? Object.values(v) : [v];
const egaux = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
const dicos = {};
for (const f of FICHIERS) {
  let d;
  try { d = evaluer(SOURCES[f], 'TEXTES'); } catch (e) { ERR(`${f} : dictionnaire TEXTES illisible (${e.message})`); continue; }
  if (!d) { if (SANS_TEXTES.has(f)) continue; ERR(`${f} : aucun dictionnaire TEXTES`); continue; }
  dicos[f] = d;
  for (const [cle, v] of Object.entries(d)) {
    if (PREFIXE[f] && !cle.startsWith(PREFIXE[f])) ERR(`${f} : clé « ${cle} » hors du préfixe ${PREFIXE[f]}`);
    if (!Array.isArray(v) || v.length !== 2) { ERR(`${f} : « ${cle} » n'est pas [français, anglais]`); continue; }
    const [fr, en] = v;
    for (const [nomL, x] of [['français', fr], ['anglais', en]]) {
      if (x == null || formes(x).some(s => typeof s !== 'string' || !s.trim())) ERR(`${f} : « ${cle} » sans ${nomL}`);
      if (x && typeof x === 'object' && x.other == null) ERR(`${f} : « ${cle} » : pluriel ${nomL} sans forme « other »`);
    }
    if ((fr && typeof fr === 'object') !== (en && typeof en === 'object')) ERR(`${f} : « ${cle} » : pluriel d'un côté seulement`);
    const pf = new Set(formes(fr).flatMap(s => [...params(s)])), pe = new Set(formes(en).flatMap(s => [...params(s)]));
    if (!egaux(pf, pe)) ERR(`${f} : « ${cle} » : paramètres {${[...pf]}} en français, {${[...pe]}} en anglais`);
  }
}
/* Clés appelées : `tr("clé"` suivi d'une virgule ou d'une parenthèse (clé complète). Les clés
   composées (`tr("pays." + code)`) sont contrôlées par leur table d'origine. */
for (const f of FICHIERS) {
  const d = dicos[f] || {};
  for (const b of blocsDe(f)) {
    if (!b.js) continue;
    const code = b.texte.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');   // commentaires : ils citent des exemples
    for (const m of code.matchAll(/\btr\(\s*(["'])([^"'\\]+)\1\s*[,)]/g))
      if (!d[m[2]]) ERR(`${f} : tr("${m[2]}") appelée mais absente de son dictionnaire`);
  }
  if (f !== 'index.html' && SOURCES[f].includes('tr(') && !/GMI18n/.test(SOURCES[f])) ERR(`${f} : appelle tr() sans brancher GMI18n`);
  /* Une catégorie du catalogue est une DONNÉE en français (« Classique ») : affichée telle quelle,
     elle resterait en français sur l'écran anglais. Le recenseur ne peut pas la voir (c'est une
     variable) : on refuse donc le motif lui-même. */
  for (const b of blocsDe(f)) {
    if (!b.js) continue;
    for (const m of b.texte.matchAll(/\$\{\s*(?:escapeHtml\(\s*)?[\w.]*\bcat\s*\)?\s*\}/g))
      ERR(`${f} : catégorie affichée brute (« ${m[0]} ») : passer par libelleCat()`);
  }
}
/* Anecdotes : chaque entrée d'INFO a sa version anglaise, champ pour champ. */
const CHAMPS_INFO = ['eng', 'hp', 'acc', 'vmax', 'fact'];
try {
  const INFO = evaluer(SOURCES['index.html'], 'INFO'), INFO_EN = evaluer(SOURCES['index.html'], 'INFO_EN') || {};
  for (const [id, v] of Object.entries(INFO)) {
    const e = INFO_EN[id];
    if (!e) { ERR(`INFO_EN : « ${id} » sans version anglaise`); continue; }
    for (const c of CHAMPS_INFO) {
      if (!!v[c] !== !!e[c]) ERR(`INFO_EN : « ${id} ».${c} présent d'un côté seulement`);
      if (e[c] && /\d,\d{1,2}(?!\d)/.test(e[c])) ERR(`INFO_EN : « ${id} ».${c} : virgule décimale (« ${e[c]} ») en anglais`);
      if (e[c] && /\d\+?\s*ch\b/.test(e[c])) ERR(`INFO_EN : « ${id} ».${c} : « ch » en anglais (PS)`);
    }
  }
  for (const id of Object.keys(INFO_EN)) if (!INFO[id]) ERR(`INFO_EN : « ${id} » orpheline (absente d'INFO)`);
} catch (e) { ERR(`INFO / INFO_EN illisibles : ${e.message}`); }
/* Collections : même règle. */
try {
  const COLLECS = evaluer(SOURCES['gm-specs.js'], 'COLLECS'), EN = evaluer(SOURCES['gm-specs.js'], 'COLLECS_EN') || {};
  for (const c of COLLECS) {
    const e = EN[c.id];
    if (!e || !e.n || !e.d) ERR(`COLLECS_EN : « ${c.id} » sans titre ou texte anglais`);
  }
  const ids = new Set(COLLECS.map(c => c.id));
  for (const id of Object.keys(EN)) if (!ids.has(id)) ERR(`COLLECS_EN : « ${id} » orpheline`);
} catch (e) { ERR(`COLLECS / COLLECS_EN illisibles : ${e.message}`); }

/* Familles de moteurs (« Le même bloc ailleurs ») : leur texte d'explication est traduit. */
try {
  const MOTEURS = evaluer(SOURCES['gm-specs.js'], 'MOTEURS'), EN = evaluer(SOURCES['gm-specs.js'], 'MOTEURS_EN') || {};
  for (const m of MOTEURS) if (m.d && !EN[m.c]) ERR(`MOTEURS_EN : « ${m.c} » sans texte anglais`);
  const ids = new Set(MOTEURS.map(m => m.c));
  for (const id of Object.keys(EN)) if (!ids.has(id)) ERR(`MOTEURS_EN : « ${id} » orpheline`);
} catch (e) { ERR(`MOTEURS / MOTEURS_EN illisibles : ${e.message}`); }

/* ---------- Prose des fiches (gm-contenu-en.js), libellés, noms de modèles ----------
   gm-specs.js est chargé POUR DE VRAI (comme banc-audit.js), en anglais, dans un navigateur
   minimal : on contrôle les tables telles que l'app les voit, glossaires compris. */
function chargerModules() {
  const fenetre = { GMI18n: { langue: 'en', locale: 'en-GB', t: k => k, ajouter() {}, aCle: () => false } };
  const env = {
    window: fenetre, MutationObserver: class { observe() {} }, navigator: {},
    localStorage: { getItem: () => null, setItem() {} }, location: { href: 'http://banc/' },
    document: { readyState: 'loading', addEventListener() {}, querySelector: () => null, querySelectorAll: () => [],
      documentElement: {}, head: { appendChild() {} }, body: { appendChild() {} },
      createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }) },
  };
  Function(...Object.keys(env), SOURCES['gm-specs.js'])(...Object.values(env));
  Function('window', fs.readFileSync(path.join(RACINE, 'gm-contenu-en.js'), 'utf8'))(fenetre);
  return { S: fenetre.GMSpecs, C: fenetre.GMContenuEN };
}
/* Écarts de chiffres LÉGITIMES entre une note et sa traduction : NOMMÉS, jamais un seuil. */
const CHIFFRES_EXEMPTES = new Map([
  ['4c5f814f', '« K2000 » est le titre français de la série que l\'anglais appelle « Knight Rider »'],
  ['c1f5bc4c', 'idem : « K2000 » / « Knight Rider »'],
]);
/* Les chiffres d'un texte, normalisés : milliers « 1 500 » (fr) / « 1,500 » (en), décimales
   « 2,0 » (fr) / « 2.0 » (en). Triés : l'ordre des mots change d'une langue à l'autre. */
const nombresDe = (s, fr) => {
  let t = String(s);
  t = fr ? t.replace(/(\d)[  ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2')
         : t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d)[  ](?=\d{3}(?!\d))/g, '$1');
  return (t.match(/\d+(?:\.\d+)?/g) || []).map(Number).sort((a, b) => a - b).join(' ');
};
/* Mots-outils français : leur présence dans une traduction trahit une phrase oubliée. */
const RESTE_FR = /(?<![\p{L}\d'’-])(le|la|les|des|du|un|une|et|est|avec|pour|sur|dans|qui|que|cette|été|était|sont|moteur|voiture|puissance|boîte|vitesses?|arrière|même|très|aussi|mais|où|depuis|jusqu|exemplaires|produite?s?|première?|dernière?)(?![\p{L}'’-])/u;
/* Libellés courts (générations, déclinaisons) : mots français qui ne doivent plus apparaître
   après le glossaire, et noms propres qui, eux, restent (nommés et justifiés). */
const MOTS_FR_LIBELLES = /(?<![\p{L}])(Série|série|Séries|séries|Classe|[Bb]erline|Break|et|de|du|des|la|le|les|à|au|aux|sans|avec|puis|génération|gén\.|thermique|[Ee]ssence|atmo|atmosphérique|Entrée|gamme|origine|soupapes|restylée?s?|[Rr]estylée?|moteur|hayon|propulsion|intégrale|automatique|hybride|électrique|Électrique|évolution|équipe|phares|portes|réduite|chromés|Modernisé|Réimaginée)(?![\p{L}])|(?<![\p{L}\d])[1-9]\d?(?:re|e)(?![\p{L}])/u;
const NOMS_PROPRES_LIBELLES = new Map([
  ['Première Édition', 'nom de série officiel de l\'Alpine A110 (2017)'],
  ['Préparation 142', 'nom du kit d\'usine de la Talbot Murena'],
  ['AZAM / Spécial', 'noms commerciaux des 2CV'],
  ['Légère and Normale', 'noms des carrosseries de la Traction 11'],
  ['Osso di seppia', 'surnom italien de l\'Alfa Duetto, série 1'],
  ['Coda tronca', 'surnom italien de l\'Alfa Duetto, série 2'],
  ['Traction Avant', 'nom sous lequel la Citroën est connue en anglais aussi'],
  ['Le Mans', 'nom propre'],
]);
/* Noms de modèles : jamais traduits, sauf nom anglais officiel (MODELES_EN, gm-specs.js).
   Un nom qui porte un mot français est donc soit dans MODELES_EN, soit un nom propre ici. */
const MOTS_FR_MODELES = /(?<![\p{L}])(Série|Classe|berline|Berline|gén\.|sans|permis|Brésil|réimaginée|essence)(?![\p{L}])/u;
const restantsProse = [];
let EXTRA = null;
try { EXTRA = chargerModules(); } catch (e) { ERR(`gm-specs.js / gm-contenu-en.js non chargés : ${e.message}`); }
if (EXTRA) {
  const { S, C } = EXTRA;
  const T = (C && C.textes) || {};
  const attendus = new Map();
  const ajoute = (v) => {
    if (v == null || v === '') return;
    const t = String(v).trim(), h = S.empreinte(t);
    if (attendus.has(h) && attendus.get(h) !== t) ERR(`empreinte [${h}] partagée par deux textes différents : allonger l'empreinte`);
    attendus.set(h, t);
  };
  for (const f of Object.values(S.SPECS)) { ajoute(f.note); ajoute(f.son); }
  for (const gens of Object.values(S.GENS)) for (const g of gens || []) {
    if (Array.isArray(g)) ajoute(g[4]); else if (g) for (const m of g.m || []) ajoute(m[4]);
  }
  for (const ms of Object.values(S.MOTOR_SPECS)) for (const t of ms.types || []) for (const v of t.variants || []) ajoute(v.note);
  for (const [h, fr] of attendus) {
    const en = T[h];
    if (typeof en !== 'string' || !en.trim()) { restantsProse.push({ h, fr }); ERR(`gm-contenu-en.js : sans anglais [${h}] « ${fr.slice(0, 70)}… »`); continue; }
    const a = nombresDe(fr, true), b = nombresDe(en, false);
    if (a !== b && !CHIFFRES_EXEMPTES.has(h)) ERR(`gm-contenu-en.js [${h}] : chiffres différents — FR [${a}] / EN [${b}]`);
    const m = en.match(RESTE_FR);
    if (m) ERR(`gm-contenu-en.js [${h}] : mot français « ${m[0]} » dans « ${en.slice(0, 70)}… »`);
    if (/\d,\d{1,2}(?!\d)/.test(en)) ERR(`gm-contenu-en.js [${h}] : virgule décimale en anglais`);
    if (/\d\+?\s*ch\b/.test(en)) ERR(`gm-contenu-en.js [${h}] : « ch » en anglais (PS)`);
  }
  for (const h of Object.keys(T)) if (!attendus.has(h)) ERR(`gm-contenu-en.js : traduction orpheline [${h}] (texte source modifié ou retiré : retraduire)`);
  for (const h of CHIFFRES_EXEMPTES.keys()) if (!attendus.has(h)) ERR(`CHIFFRES_EXEMPTES : [${h}] ne désigne plus aucun texte`);
  if (C && C.n !== Object.keys(T).length) ERR(`gm-contenu-en.js : compteur n (${C.n}) ≠ ${Object.keys(T).length} entrées`);

  /* Libellés : tels que l'app les affiche (générations, cases de déclinaison, y compris les
     cases composées « code + motorisation » que gm-specs.js ajoute à VARIANTS). */
  const libelles = new Set();
  for (const gens of Object.values(S.GENS)) for (const g of gens || []) {
    if (Array.isArray(g)) { libelles.add(g[0]); libelles.add(g[1]); }
    else if (g) { libelles.add(g.c); libelles.add(g.a); for (const m of g.m || []) { libelles.add(m[0]); libelles.add(`${g.c} ${m[0]}`); } }
  }
  try { for (const vs of Object.values(evaluer(SOURCES['index.html'], 'VARIANTS') || {})) for (const v of vs) libelles.add(v); }
  catch (e) { ERR(`VARIANTS illisible : ${e.message}`); }
  for (const l of libelles) {
    if (!l) continue;
    let en = S.libelleEn(l);
    for (const n of NOMS_PROPRES_LIBELLES.keys()) en = en.split(n).join('');
    const m = en.match(MOTS_FR_LIBELLES);
    if (m) ERR(`libellé « ${l} » → « ${S.libelleEn(l)} » : « ${m[0]} » reste en français (glossaire LIBELLES_EN, gm-specs.js)`);
  }
  /* Noms de modèles. */
  let cat = [];
  try { cat = [...(evaluer(SOURCES['index.html'], 'CARS') || []), ...(S.CATALOGUE_PLUS || [])].filter(c => !S.fusionDe(c.id)); }
  catch (e) { ERR(`CARS illisible : ${e.message}`); }
  const ids = new Set(cat.map(c => c.id));
  for (const id of Object.keys(S.MODELES_EN)) if (!ids.has(id)) ERR(`MODELES_EN : « ${id} » absent du catalogue`);
  for (const c of cat) if (MOTS_FR_MODELES.test(c.model) && !S.MODELES_EN[c.id]) ERR(`modèle « ${c.brand} ${c.model} » (${c.id}) : mot français sans nom anglais (MODELES_EN)`);
}
if (process.argv.includes('--prose')) {
  for (const r of restantsProse) console.log(`${r.h}\t${r.fr}`);
  console.log(`\n${restantsProse.length} texte(s) de prose sans anglais (empreinte, texte) : à traduire dans gm-contenu-en.js.`);
  process.exit(0);
}

/* ---------- Textes restés en dur ------------------------------------------ */
const resultats = FICHIERS.map(recenser);
const restants = resultats.flatMap(r => r.entrees.map(e => ({ ...e, fichier: r.fichier })));
for (const e of restants) ERR(`${e.fichier}:${e.ligne} (${e.zone}) : texte en dur « ${e.texte} »`);
const nCles = Object.fromEntries(Object.entries(dicos).map(([f, d]) => [f, Object.keys(d).length]));

if (process.argv.includes('--restants')) {
  const parZone = {};
  for (const e of restants) (parZone[`${e.fichier} › ${e.zone}`] ||= []).push(e);
  for (const [z, es] of Object.entries(parZone)) {
    console.log(`\n${z} — ${es.length}`);
    for (const e of es) console.log(`  ${String(e.ligne).padStart(5)}  ${e.texte}`);
  }
  console.log(`\n${restants.length} texte(s) restant(s).`);
  process.exit(0);
}

if (process.argv.includes('--md')) {
  const esc = t => String(t).replace(/\|/g, '\\|');
  let INFO = {}, COLLECS = [], MOTEURS_N = 0;
  try { INFO = evaluer(SOURCES['index.html'], 'INFO'); COLLECS = evaluer(SOURCES['gm-specs.js'], 'COLLECS'); MOTEURS_N = evaluer(SOURCES['gm-specs.js'], 'MOTEURS').length; } catch (e) {}
  const TRADUIT_A_PART = new Set(['INFO', 'MOTEURS']);                       // traduits dans leur table _EN
  const OUTILS = new Set(['TECH_EN', 'ANCIENNES_CASES', 'ERREURS_SERVEUR']); // pas des données automobiles
  let md = `# Traductions de l'interface (i18n)

> Généré par \`node banc-i18n.js --md\` — ne pas éditer à la main, relancer le
> script. Langues : **français** (source) et **anglais**. Moteur : \`GMI18n\`, dans le
> \`<head>\` d'\`index.html\` ; règles et choix d'architecture : \`CLAUDE.md\` §3 ter.

## État

| Fichier | Clés traduites | Textes encore en dur |
|---|---:|---:|
${resultats.map(r => `| \`${r.fichier}\` | ${nCles[r.fichier] ?? '—'} | ${r.entrees.length} |`).join('\n')}

Contenu éditorial traduit dans des tables à part : **${Object.keys(INFO).length} anecdotes**
« Le saviez-vous » (\`INFO\` → \`INFO_EN\`, index.html), **${COLLECS.length} collections**
(\`COLLECS\` → \`COLLECS_EN\`) et **${MOTEURS_N} familles de moteurs** (\`MOTEURS\` → \`MOTEURS_EN\`, gm-specs.js).

## Ce qui ne se traduit pas, et pourquoi

- **Les données automobiles** : noms de marques et de modèles, générations, motorisations,
  notes des fiches techniques (${FICHIERS.map(f => `\`${f}\` → ${(DONNEES[f] || []).filter(n => !/^TEXTES$|_EN$/.test(n) && !TRADUIT_A_PART.has(n) && !OUTILS.has(n)).map(n => '`' + n + '`').join(', ') || '—'}`).join(' ; ')}).
  Repérées par équilibrage de crochets et exclues du contrôle. Le vocabulaire technique court
  (boîte, transmission, architecture) est traduit à l'affichage par le glossaire \`TECH_EN\`
  (\`GMSpecs.tech\`), les libellés de générations et de déclinaisons par \`LIBELLES_EN\`
  (\`GMSpecs.libelle\`), et la **prose des fiches** (notes « À savoir », signatures sonores,
  notes de génération et de motorisation) est traduite dans \`gm-contenu-en.js\`
  (${EXTRA && EXTRA.C ? EXTRA.C.n : '?'} textes, clé = empreinte du texte français, chargé seulement en anglais).
  Les noms de modèles ne changent que pour un nom anglais **officiel** (\`MODELES_EN\` : « 3 Series »).
- **Les exceptions nommées** (noms propres, formats) :
${[...EXCEPTIONS].map(([t, r]) => `  - « ${esc(t)} » — ${r}`).join('\n')}

## Écartés du contrôle (comptés)

| Fichier | Données, dictionnaires, journaux |
|---|---|
${resultats.map(r => `| \`${r.fichier}\` | ${Object.entries(r.ecartes).map(([k, n]) => `${k} : ${n}`).join(' · ') || '—'} |`).join('\n')}

## Ajouter un texte

1. Une clé dans le dictionnaire \`TEXTES\` du fichier : \`"zone.nom": ["Français", "English"]\`
   (préfixe \`specs.\`, \`compte.\`, \`matcher.\` pour les modules).
2. Dans le code : \`tr("zone.nom", { n, nom })\` — jamais une phrase assemblée par
   morceaux : l'ordre des mots change d'une langue à l'autre.
3. Un nombre qui accorde la phrase : \`{ one: "{n} voiture", other: "{n} voitures" }\`,
   la règle de chaque langue est appliquée par \`Intl.PluralRules\`.
4. \`node banc-i18n.js\` : refuse une langue manquante, des paramètres différents, une clé
   appelée mais absente, et tout texte resté en dur.

## Ajouter ou corriger une note de fiche

Une note française nouvelle ou modifiée n'a plus de traduction (sa clé est l'empreinte du
texte) : elle s'affiche en français balisé \`lang="fr"\` et \`node banc-i18n.js\` échoue.
\`node banc-i18n.js --prose\` liste les textes à traduire (empreinte, français) ; la traduction
s'ajoute dans \`gm-contenu-en.js\` (mêmes chiffres, « ch » → « PS ») et l'ancienne entrée,
devenue orpheline, se retire. \`node banc-anglais.js\` rejoue ensuite toutes les fiches.
`;
  if (restants.length) {
    md += `\n## Textes encore en dur\n\n| Fichier | Ligne | Zone | Texte |\n|---|---:|---|---|\n`;
    for (const e of restants) md += `| \`${e.fichier}\` | ${e.ligne} | ${esc(e.zone)} | ${esc(e.texte)} |\n`;
  }
  fs.writeFileSync(path.join(RACINE, 'I18N.md'), md);
  console.log(`I18N.md écrit — ${Object.entries(nCles).map(([f, n]) => `${f} ${n} clés`).join(', ')}, ${restants.length} texte(s) en dur`);
  process.exit(0);
}

console.log(`Dictionnaires : ${Object.entries(nCles).map(([f, n]) => `${f} ${n}`).join(' · ')}`);
for (const a of avis) console.log('  avis   ' + a);
if (erreurs.length) {
  const vus = erreurs.slice(0, 60);
  for (const e of vus) console.log('  ERREUR ' + e);
  if (erreurs.length > vus.length) console.log(`  … et ${erreurs.length - vus.length} autre(s)`);
  console.log(`\n✗ ${erreurs.length} erreur(s)`);
  process.exit(1);
}
console.log('✓ banc-i18n : traductions complètes, paramètres concordants, aucun texte en dur');
