-- ===========================================================================
-- cloud/schema.sql — base D1 des comptes Garage Manifest
-- Application : wrangler d1 execute garage-comptes --remote --file=cloud/schema.sql
-- ===========================================================================
-- Aucun jeton ni code n'est stocké en clair (empreinte SHA-256 / HMAC).
-- Les photos ne sont PAS ici : elles vivent dans R2, sous u/<id>/<sha256>.

CREATE TABLE IF NOT EXISTS utilisateurs (
  id     TEXT PRIMARY KEY,            -- UUID aléatoire, jamais l'e-mail
  email  TEXT NOT NULL UNIQUE,        -- en minuscules
  cree   INTEGER NOT NULL             -- horodatage ms
);

-- Code de connexion à 6 chiffres. UN SEUL actif par adresse (clé primaire) :
-- en demander un nouveau remplace l'ancien et remet les essais à zéro.
CREATE TABLE IF NOT EXISTS codes (
  email    TEXT PRIMARY KEY,          -- en minuscules
  hash     TEXT NOT NULL,             -- HMAC-SHA256(CODE_SECRET, « email:code »), jamais le code
  expire   INTEGER NOT NULL,          -- 10 min après la demande
  essais   INTEGER NOT NULL DEFAULT 0 -- échecs comptés ; au 5e, le code ne vaut plus rien
);
CREATE INDEX IF NOT EXISTS codes_expire ON codes (expire);

-- Ancienne connexion par lien (remplacée par le code le 29/09) : à supprimer
-- sur une base créée avant cette date.
DROP TABLE IF EXISTS jetons_lien;

CREATE TABLE IF NOT EXISTS sessions (
  hash         TEXT PRIMARY KEY,      -- SHA-256 du jeton de session
  utilisateur  TEXT NOT NULL REFERENCES utilisateurs (id),
  expire       INTEGER NOT NULL,      -- 90 jours
  cree         INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_utilisateur ON sessions (utilisateur);

CREATE TABLE IF NOT EXISTS garages (
  utilisateur  TEXT PRIMARY KEY REFERENCES utilisateurs (id),
  version      INTEGER NOT NULL,      -- concurrence optimiste (If-Match)
  maj          INTEGER NOT NULL,
  donnees      TEXT NOT NULL          -- collection sans photos (empreintes à la place)
);

-- Stockage photo consommé par compte (quota) : tenu à jour à chaque photo
-- NOUVELLE (réservation atomique), remis à zéro à la suppression du compte.
CREATE TABLE IF NOT EXISTS usages (
  utilisateur  TEXT PRIMARY KEY REFERENCES utilisateurs (id),
  photos       INTEGER NOT NULL DEFAULT 0,
  octets       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS limites (
  cle      TEXT PRIMARY KEY,          -- SHA-256 de « code-email:x@y.fr », « code-ip:1.2.3.4 »… (jamais en clair)
  compte   INTEGER NOT NULL,
  fenetre  INTEGER NOT NULL           -- début de la fenêtre (ms)
);

-- Connexions par un fournisseur d'identité (Google le 14/10 ; Apple plus tard).
-- Le compte reste le nôtre : une identité n'est qu'une clé de plus pour l'ouvrir.
-- Ajout sans migration : les comptes existants ne changent pas.
CREATE TABLE IF NOT EXISTS identites (
  fournisseur  TEXT NOT NULL,         -- 'google'
  sujet        TEXT NOT NULL,         -- SHA-256 de « google:<identifiant Google> », jamais en clair
  utilisateur  TEXT NOT NULL REFERENCES utilisateurs (id),
  cree         INTEGER NOT NULL,
  PRIMARY KEY (fournisseur, sujet)
);
CREATE INDEX IF NOT EXISTS identites_utilisateur ON identites (utilisateur);

-- Dernière activité d'un compte (01/12, décision du propriétaire : suppression
-- après 2 ans sans activité, précédée d'un e-mail un mois avant). `vu` est mis à
-- jour au plus une fois par jour (connexion, sauvegarde, récupération) ; `averti`
-- = date de l'e-mail de préavis, remis à NULL dès que le joueur revient.
-- Ajout sans migration : un compte sans ligne ici se mesure par sa création et sa
-- dernière sauvegarde (le plus récent l'emporte).
CREATE TABLE IF NOT EXISTS activite (
  utilisateur  TEXT PRIMARY KEY REFERENCES utilisateurs (id),
  vu           INTEGER NOT NULL,      -- ms
  averti       INTEGER                -- ms, ou NULL
);

-- Jetons de connexion déjà présentés (usage unique) : empreinte de leur
-- signature, gardée jusqu'à leur expiration (≈ 1 h), puis purgée la nuit.
CREATE TABLE IF NOT EXISTS jetons_consommes (
  empreinte  TEXT PRIMARY KEY,
  expire     INTEGER NOT NULL         -- ms
);
