/**
 * The 32 departments of MOUNTASSIR ONE and their verified maturity.
 * shortcut: static copy of the private Drive registry (maturity assessed 2026-12-13, no Drive IDs on purpose: this repo is public); read it from CORE once GOVERNOR is wired to CORE.
 */
export type Maturity = 'M0' | 'M1' | 'M2' | 'M3' | 'M4';

export interface Department {
  num: string;
  name: string;
  mission: string;
  maturity: Maturity;
  /** What really works today, verified. Empty = nothing yet. */
  real: string;
  deps: string[];
}

export const MATURITY_LABEL: Record<Maturity, string> = {
  M0: 'Dossier vide',
  M1: 'Documents réels',
  M2: 'Données exploitées',
  M3: 'Automatisé et testé',
  M4: 'Opérationnel mesuré',
};

/** The three states the owner asked to see: active / in development / to implement. */
export type Stage = 'active' | 'dev' | 'todo';
export const STAGE_LABEL: Record<Stage, string> = { active: 'Actif', dev: 'En développement', todo: 'À implémenter' };
export const stageOf = (m: Maturity): Stage => (m === 'M0' ? 'todo' : m === 'M1' || m === 'M2' ? 'dev' : 'active');

const d = (num: string, name: string, maturity: Maturity, mission: string, real = '', deps: string[] = []): Department => ({ num, name, maturity, mission, real, deps });

export const DEPARTMENTS: Department[] = [
  d('00', 'GOVERNANCE', 'M1', 'Règles communes, architecture, registres maîtres', 'Journal de migration, registre des IDs, carte des départements'),
  d('01', 'CORE', 'M2', 'Mémoire privée validée et identité', 'mountassir-os : mémoire SQLite locale, 41 tests, non déployée', ['02', '11', '12']),
  d('02', 'SENSE', 'M1', 'Collecte et imports vers des candidats', 'Exports mémoire ChatGPT et Claude (hebdo)', ['13']),
  d('03', 'CORTEX', 'M1', 'Compréhension du fonctionnement personnel', 'Profil cognitif V1 (hors Drive)', ['01']),
  d('04', 'ONE', 'M1', 'Représentant : règles, passerelle d’écriture, arrêt d’urgence', 'mountassir-one : 48 tests, pas encore branché sur CORE', ['01', '08', '11']),
  d('05', 'OS', 'M0', 'Organisation du quotidien', '', ['06']),
  d('06', 'EXECUTIVE', 'M0', 'Agents, missions, workflows', '', ['08', '11']),
  d('07', 'STRATEGY', 'M1', 'Objectifs, priorités, décisions', 'Roadmap et stratégie migrées', ['01', '19']),
  d('08', 'AI GOVERNOR', 'M2', 'Choix des modèles, coûts, skills et connecteurs', 'Routeur avec un fournisseur local ; coûts des sessions importées', ['06', '13', '16']),
  d('09', 'APEX', 'M1', 'Progression personnelle', 'Dossier de maîtrise personnelle migré', ['03']),
  d('10', 'NEXUS', 'M1', 'Relations et portail tiers', 'Dossier leadership et relations migré', ['11']),
  d('11', 'GUARDIAN', 'M0', 'Permissions, autorisations, révocation'),
  d('12', 'VAULT', 'M0', 'Références vers les secrets, jamais les secrets', '', ['11']),
  d('13', 'BRIDGE', 'M0', 'API, connecteurs, MCP', '', ['11', '12']),
  d('14', 'COMMAND', 'M2', 'Interfaces et tableaux de bord', 'Cette interface : 6 vues, données de démonstration ou importées'),
  d('15', 'ENGINEERING', 'M1', 'Développement et déploiement', 'Dépôt GitHub, CI par module', ['16']),
  d('16', 'QUALITY', 'M0', 'Tests, audits, évaluations', '', ['15']),
  d('17', 'RADAR', 'M0', 'Veille et opportunités', '', ['02']),
  d('18', 'INFLUENCE', 'M0', 'Marque personnelle, contenus, réseaux', '', ['01', '03', '06', '07', '14', '19']),
  d('19', 'BUSINESS INTELLIGENCE', 'M0', 'Pilotage économique des activités', '', ['20', '30']),
  d('20', 'CAPITAL', 'M1', 'Finances personnelles et patrimoine', 'Dossier finances migré', ['23']),
  d('21', 'HEALTH', 'M0', 'Santé et performance physique', '', ['11']),
  d('22', 'ACADEMY', 'M2', 'Formation, compétences, VAE', 'Tableau de bord et inventaire des preuves VAE', ['25', '30']),
  d('23', 'LEGAL', 'M0', 'Juridique, administratif, conformité', '', ['11']),
  d('24', 'SPIRIT', 'M0', 'Développement spirituel', '', ['25']),
  d('25', 'KNOWLEDGE', 'M2', 'Bibliothèque et base de connaissances', 'Catalogue des lectures v1.1, trois axes historiques', ['02']),
  d('26', 'LEGACY', 'M0', 'Réalisations et transmission', '', ['01']),
  d('27', 'FORESIGHT', 'M0', 'Prospective', '', ['17']),
  d('28', 'COUNCIL', 'M0', 'Cabinet multidisciplinaire', '', ['08']),
  d('29', 'LAB', 'M0', 'Expérimentation avant intégration', '', ['15']),
  d('30', 'PROJECTS', 'M1', 'Registre et supervision des projets', 'Registre des projets (15 dossiers vérifiés)', ['19']),
  d('99', 'ARCHIVES', 'M1', 'Historique, sauvegardes, migrations', 'Ancienne racine archivée, vide'),
];

export const ASSESSED_AT = '13/12/2026';
