/* Garage Manifest — service worker
   Stratégie : app-shell en cache-first (l'app tourne hors-ligne), réseau en repli.
   L'app (HTML+CSS+JS) est auto-contenue dans index.html : mettre index.html en
   cache suffit à rendre toute l'app disponible hors-ligne. Les données (photos,
   collection) vivent dans IndexedDB côté page, pas ici.

   v20.187.0 — Leaflet hébergé dans le dépôt : plus aucun CDN.
   v20.199.0 — Installation depuis le serveur (cache HTTP contourné) ; la mise à
             jour attend l'accord du joueur (« Mettre à jour » fonctionne).
   v20.215.0 — Anglais : /en/ (redirection vers ./?lang=en) mis en cache, et repli hors
             ligne d'une navigation sur SA page avant la coquille.
   v20.216.0 — Campagne du 05/12 : glossaire technique anglais (tout le corpus), Langue imposée
             par /en/ enfin enregistrable, jetons des surimpressions sur photo.
   v20.217.0 — Anglais complet : prose des fiches traduite (gm-contenu-en.js, 3 579 textes),
             libellés de générations et de déclinaisons, noms anglais officiels des modèles.
             gm-contenu-en.js n'est PAS dans EXTRAS, exprès : seul un joueur anglophone le
             demande (gm-specs.js l'ajoute), et la règle FRAIS ci-dessous le range alors en cache
             pour le hors-ligne. Le précharger ferait télécharger 0,5 Mo à chaque francophone.
   v20.218.0 — Réglages › Unités : métrique (source), kW ou impérial, converties à l'affichage.
             Le numéro DOIT être incrémenté à chaque modification d'un fichier
             mis en cache, sinon l'ancienne copie est resservie indéfiniment.
*/

const VERSION = "garage-v20.218.0";

/* ESSENTIEL : sans ces fichiers, l'app ne démarre pas hors-ligne.
   Mis en cache de façon atomique — si l'un manque, l'installation doit échouer
   bruyamment plutôt que produire une app à moitié hors-ligne. */
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
];

/* OPTIONNEL : confort (icônes) et modules complémentaires.
   Mis en cache un par un, et une absence n'empêche pas l'installation.
   C'est ce qui te permet d'ajouter ici un module AVANT de l'avoir déployé,
   sans casser le service worker entre-temps. */
const EXTRAS = [
  "./gm-specs.js",
  "./gm-matcher.js",
  "./gm-compte.js",
  /* /en/ : la page qui ouvre l'app en anglais (en/index.html). Sans elle en cache, un lien
     /en/ ouvert hors ligne retombait sur la coquille servie à l'adresse /en/ — ses chemins
     relatifs (gm-specs.js, vendor/…) visaient alors /en/… et rien ne se chargeait. */
  "./en/",
  "./vendor/leaflet/leaflet.js",
  "./vendor/leaflet/leaflet.css",
  "./vendor/protomaps-leaflet/protomaps-leaflet.js",
  "./vendor/leaflet/images/layers.png",
  "./vendor/leaflet/images/layers-2x.png",
  "./vendor/barlow-condensed/barlow-condensed-latin-600-normal.woff2",
  "./vendor/barlow-condensed/barlow-condensed-latin-700-normal.woff2",
  "./vendor/barlow-condensed/barlow-condensed-latin-ext-600-normal.woff2",
  "./vendor/barlow-condensed/barlow-condensed-latin-ext-700-normal.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon-180.png",
  "./favicon-32.png",
];

/* Chemins jamais mis en cache : bancs d'essai et fichiers de travail, qu'on
   veut toujours frais sans avoir à incrémenter VERSION à chaque retouche. */
const HORS_CACHE = [/\/banc[-.]/i, /\/test[-.]/i, /\/apercu[-.]/i];

/* Fichiers servis en RÉSEAU D'ABORD : on veut toujours la dernière version,
   avec le cache comme filet hors-ligne. Y mettre tout module susceptible
   d'évoluer souvent. */
const FRAIS = [/gm-[a-z0-9-]+\.js$/i, /\/sw\.js$/i];

const estHorsCache = (url) => HORS_CACHE.some((re) => re.test(url.pathname));
const estFrais     = (url) => FRAIS.some((re) => re.test(url.pathname));

/* `cache: "reload"` : on va chercher les fichiers sur le SERVEUR, pas dans le cache
   HTTP du navigateur. GitHub Pages autorise dix minutes de cache (max-age=600) :
   une nouvelle version installée dans ce délai rangeait la copie PÉRIMÉE
   d'index.html, et c'est elle qui démarrait hors ligne, jusqu'à la version
   suivante (banc-sw.js). */
const fraisDuServeur = (url) => new Request(url, { cache: "reload" });

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then(async (cache) => {
      // Le shell d'abord : toute erreur ici doit faire échouer l'installation.
      await cache.addAll(SHELL.map(fraisDuServeur));
      // Les extras ensuite, individuellement et sans conséquence en cas d'échec.
      await Promise.all(
        EXTRAS.map((url) => cache.add(fraisDuServeur(url)).catch(() => {
          console.warn("[SW] extra non mis en cache :", url);
        }))
      );
      /* PAS de skipWaiting() ici. Il activait la nouvelle version d'office, en
         pleine utilisation : l'invitation « Nouvelle version disponible » de
         l'app s'affichait quand même, mais son bouton « Mettre à jour » ne
         faisait plus rien (la version était déjà active, la page ne se
         rechargeait pas) — et l'app ouverte continuait sur l'ancienne page
         avec le nouveau cache. La nouvelle version attend désormais l'accord
         du joueur (message SKIP_WAITING ci-dessous) ou la fermeture de l'app.
         Première installation : aucune version active, elle s'active seule. */
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch { return; }

  /* Pages web des stores (pages/ : confidentialité, support, suppression de compte) :
     le service worker ne s'en mêle pas. Hors ligne, le repli ci-dessous leur aurait
     substitué l'app — une politique de confidentialité remplacée par l'app trompe le
     lecteur, et l'app y démarrait à une mauvaise adresse (21/11, banc-sw.js). */
  if (url.origin === self.location.origin && /\/pages\//.test(url.pathname)) return;

  /* Navigations (ouverture de l'app) → réseau d'abord. Hors ligne : la page demandée si elle
     est en cache (/en/ et sa redirection vers ./?lang=en), sinon la coquille. */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match(req, { ignoreSearch: true })
        .then((r) => r || caches.match("./index.html", { ignoreSearch: true }))
        .then((r) => r || Response.error()))
    );
    return;
  }

  // Fichiers de travail : toujours le réseau, jamais le cache.
  if (url.origin === self.location.origin && estHorsCache(url)) return;

  /* Modules complémentaires → réseau d'abord, cache en repli.
     On rafraîchit le cache au passage, pour que le hors-ligne dispose
     toujours de la dernière version connue. */
  if (url.origin === self.location.origin && estFrais(url)) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copie = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copie)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || Response.error()))
    );
    return;
  }

  // Même origine → cache d'abord, réseau ensuite (et on met en cache au passage).
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          // On ne met en cache QUE les réponses valides. Sans ce garde-fou, une
          // 404 passagère est mémorisée et resservie jusqu'au prochain VERSION.
          if (res && res.ok && res.type === "basic") {
            const copie = res.clone();
            caches.open(VERSION).then((cache) => cache.put(req, copie)).catch(() => {});
          }
          return res;
        /* Ici `cached` est forcément vide (sinon on l'aurait servi) : le renvoyer
           passait `undefined` à respondWith, qui lève une TypeError au lieu d'un
           simple échec réseau. Response.error() donne l'échec propre attendu. */
        }).catch(() => Response.error());
      })
    );
  }
});

// Permet à la page de forcer l'activation d'une nouvelle version.
self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting" || event.data?.type === "SKIP_WAITING") self.skipWaiting();

  /* Purge du cache des modules, à la demande. Sert de porte de sortie si un
     module reste bloqué en version ancienne : on efface sa copie sans toucher
     au shell, donc sans jamais casser le démarrage hors-ligne. */
  if (event.data?.type === "PURGE_MODULES") {
    event.waitUntil(caches.open(VERSION).then(async (c) => {
      for (const r of await c.keys()) {
        try { if (estFrais(new URL(r.url))) await c.delete(r); } catch (_) {}
      }
    }));
  }
});
