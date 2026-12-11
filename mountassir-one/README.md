# MOUNTASSIR ONE — V0

Fondations déterministes du représentant numérique : classification C0–C5, mémoire gouvernée, moteur de
politiques de divulgation, audit chaîné, arrêt d'urgence, défense anti-injection, coffre-fort.
Principe : **le modèle de langage n'est jamais une frontière de sécurité.**

```bash
pip install -e '.[dev]'
pytest
```

| Module | Rôle |
|---|---|
| `domain/` | classification, enregistrements avec provenance, identités et niveaux d'assurance |
| `memory/gateway.py` | seule voie d'écriture : quarantaine, doublons, contradictions, validation propriétaire, suppression |
| `policy/engine.py` | 3 contrôles : avant récupération, pendant la préparation (audience, finalité, quasi-identifiants, escalade), avant envoi |
| `representative/responder.py` | représentant externe : ne reçoit que le contexte autorisé, mention IA, message d'attente en cas d'escalade ou de panne |
| `models/router.py` | repli entre modèles ; aucun modèle distant au-dessus de C2 |
| `models/ollama.py` | modèle local réel via Ollama (HTTP, sans dépendance) ; « local » seulement si le serveur est sur la boucle locale |
| `security/` | audit HMAC chaîné (fichier 0600), arrêt d'urgence, contenu non fiable, coffre-fort |

Tests : les 12 scénarios critiques de la spec (§38) sont couverts, dans `tests/test_critical_scenarios.py`
et `tests/test_representative_and_hardening.py` (modèle simulé pour 7, 10 et 11).
Hors V0 : niveaux d'autonomie, vrai fournisseur de modèle, adaptateur vers CORE, persistance.

## Limites de sécurité connues

- La garde de sortie détecte une reprise littérale, pas une paraphrase : la vraie protection reste que le
  représentant ne reçoit jamais de donnée non autorisée.
- Le niveau `CHANNEL` (e-mail, numéro) est usurpable ; il n'ouvre que C1 et l'audience nominative.
- Le registre des quasi-identifiants divulgués et la liste des contenus rejetés sont en mémoire vive :
  à persister avant d'ouvrir le portail externe.
- L'authentification du propriétaire (`owner_credential_ok`) est fournie par l'appelant : la couche
  d'authentification réelle (passkey, MFA) reste à brancher.
Protocole avec CORE : [docs/interfaces/core-protocol.md](docs/interfaces/core-protocol.md).
