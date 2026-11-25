"""Routage des modèles avec repli (§37, scénario 10).

Un modèle distant (hors machine, souvent hors UE) ne reçoit jamais un contexte au-dessus
de C2 ; au-delà, seuls les modèles locaux sont candidats. Si aucun modèle ne répond,
l'erreur remonte : l'appelant doit dégrader proprement, jamais contourner la politique.
"""

from __future__ import annotations

from typing import Protocol, Sequence

from ..domain.classification import Classification
from ..security.audit import AuditLog

REMOTE_MAX_CLASSIFICATION = Classification.C2_CONFIDENTIAL


class ModelUnavailable(RuntimeError):
    pass


class ModelPort(Protocol):
    name: str
    local: bool

    def complete(self, system: str, context: str, user: str) -> str: ...


class ModelRouter:
    def __init__(self, models: Sequence[ModelPort], audit: AuditLog) -> None:
        self._models = list(models)
        self._audit = audit

    def complete(self, max_classification: Classification, system: str, context: str, user: str) -> tuple[str, str]:
        """Retourne (texte, nom du modèle) du premier modèle admissible qui répond."""
        remote_ok = max_classification <= REMOTE_MAX_CLASSIFICATION
        for m in self._models:
            if not (m.local or remote_ok):
                continue
            try:
                return m.complete(system, context, user), m.name
            except ModelUnavailable:
                self._audit.append("system", "model.call", "unavailable", ("MODEL-FALLBACK",), details={"model": m.name})
        self._audit.append("system", "model.call", "deny", ("MODEL-NONE-AVAILABLE",))
        raise ModelUnavailable("aucun modèle admissible disponible.")
