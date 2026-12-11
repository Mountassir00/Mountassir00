# MOUNTASSIR ONE — un seul produit

Décision du propriétaire (11/12/2026) : MOUNTASSIR OS (CORE), MOUNTASSIR ONE et MOUNTASSIR AI GOVERNOR
forment **un seul produit, nommé MOUNTASSIR ONE**. Ce sont des modules internes, pas des projets séparés.

> Ce dépôt est **public**. Aucune donnée personnelle ne doit y être commise (voir `mountassir-os/.gitignore`).
> La mémoire elle-même vit dans `~/.mountassir/core.db`, sur la machine du propriétaire.

## Modules

| Module | Dossier actuel | Rôle | Langage | État vérifié (11/12/2026) |
|---|---|---|---|---|
| **CORE** | `mountassir-os/` | Mémoire souveraine : SQLite local, typage épistémique, candidats validés par le propriétaire, suppression réelle, audit chaîné, sauvegarde chiffrée, passerelle MCP stdio | Python | 41 tests OK |
| **ONE** | `mountassir-one/` | Règles et représentant : moteur de politiques (3 contrôles), passerelle d'écriture, représentant externe, routeur de modèles, coffre, arrêt d'urgence | Python | 48 tests OK |
| **GOVERNOR** | `ai-governor/` | Interface : 5 vues interchangeables sur un même journal d'événements (Control Center, Espace spatial, Kanban, AI Office, System Map) | TypeScript / Vite | 37 tests unitaires OK, build OK |

Flux cible : `GOVERNOR (voir, décider)` → `ONE (règles, représenter, router)` → `CORE (mémoire)`.
ONE ne lit CORE que par `mountassir-one/src/mountassir_one/memory/core_port.py`
(correspondances et écarts : `mountassir-one/docs/interfaces/core-protocol.md`).

## Ce qui n'existe pas encore

- Adaptateur réel ONE → CORE (aujourd'hui ONE teste contre `ReferenceCore`, en mémoire).
- GOVERNOR affiche des données de démonstration ou des sessions Claude Code importées ; il ne lit ni CORE ni l'audit de ONE.
- Niveaux d'autonomie A0–A4 : décrits, pas codés.
- Routage réel : un seul fournisseur branché (Ollama, local) ; aucun fournisseur distant (Claude, GPT…).
- MCP distant HTTPS + OAuth (nécessaire pour claude.ai, ChatGPT…) : non fait.
- Aucun déploiement.

## Étapes de fusion

1. **Fait** : une branche réunit les trois modules, avec les correctifs de sécurité restés hors GitHub et une CI par module Python.
2. À décider : renommer en `core/`, `one/`, `governor/` ; dépôt dédié privé ou non.
3. Adaptateur ONE → CORE (premier vrai branchement).
4. GOVERNOR alimenté par le journal d'audit de ONE et CORE.

## Outils évalués (11/12/2026)

| Outil | Décision | Raison |
|---|---|---|
| Ollama | **intégré** (`mountassir-one/src/mountassir_one/models/ollama.py`) | Premier vrai modèle du routeur ; traite le contexte C3+ sans quitter la machine |
| Handy (dictée hors ligne) | pas de code | Ses transcriptions en Markdown s'importent déjà dans CORE (`mcore import markdown`) |
| Humanizer, unslop | pas de code | Skills Claude, déjà installés côté poste ; pas une fonction du produit |
| Vues Liste / Chronologie (type Gantt) | plus tard | Le Kanban de GOVERNOR existe ; à faire quand il affichera de vraies tâches |
| Paperclip (agents organisés en entreprise) | plus tard, éventuelle source de données | Recouvre l'AI Office de GOVERNOR ; pas de deuxième orchestrateur |
| yt-dlp, Hyperframes, Chatterbox, skills d'animation et Higgsfield | hors produit | Outils de création de contenu ; le clonage de voix n'entre pas dans le représentant (il doit s'annoncer comme IA) |
