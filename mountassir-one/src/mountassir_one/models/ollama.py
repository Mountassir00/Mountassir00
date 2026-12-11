"""Modèle local servi par Ollama (https://ollama.com), sans dépendance : HTTP via la bibliothèque standard.

C'est le seul fournisseur réel du routeur pour l'instant : il permet de traiter du contexte C3+
sans qu'il quitte la machine. ``local`` n'est vrai que si le serveur est sur la boucle locale,
pour qu'un Ollama distant ne puisse jamais recevoir du contexte privé.
"""

from __future__ import annotations

import ipaddress
import json
import urllib.error
import urllib.request
from urllib.parse import urlparse

from .router import ModelUnavailable


def _is_loopback(url: str) -> bool:
    host = urlparse(url).hostname or ""
    if host == "localhost":
        return True
    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return False


class OllamaModel:
    def __init__(self, model: str, url: str = "http://127.0.0.1:11434", timeout: float = 120.0) -> None:
        self.name = f"ollama:{model}"
        self.model = model
        self.url = url.rstrip("/")
        self.local = _is_loopback(self.url)
        self.timeout = timeout

    def complete(self, system: str, context: str, user: str) -> str:
        messages = [{"role": "system", "content": system}]
        if context:
            messages.append({"role": "system", "content": f"Contexte autorisé :\n{context}"})
        messages.append({"role": "user", "content": user})
        body = json.dumps({"model": self.model, "messages": messages, "stream": False}).encode()
        req = urllib.request.Request(f"{self.url}/api/chat", data=body, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                return json.load(resp)["message"]["content"]
        except (urllib.error.URLError, TimeoutError, OSError, KeyError, ValueError) as e:
            raise ModelUnavailable(f"{self.name} : {e}") from e
