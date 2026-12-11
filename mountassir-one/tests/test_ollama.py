import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

import pytest

from mountassir_one.models.ollama import OllamaModel
from mountassir_one.models.router import ModelUnavailable


class _Stub(BaseHTTPRequestHandler):
    seen: list = []

    def do_POST(self):
        payload = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        _Stub.seen.append(payload)
        out = json.dumps({"message": {"role": "assistant", "content": "réponse locale"}}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(out)

    def log_message(self, *a):
        pass


@pytest.fixture
def stub():
    srv = HTTPServer(("127.0.0.1", 0), _Stub)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{srv.server_port}"
    srv.shutdown()


def test_ollama_complete_sends_context_and_is_local(stub):
    m = OllamaModel("qwen3", url=stub)
    assert m.local and m.complete("sys", "ctx", "question") == "réponse locale"
    sent = _Stub.seen[-1]
    assert sent["model"] == "qwen3" and sent["stream"] is False
    assert [x["role"] for x in sent["messages"]] == ["system", "system", "user"]


def test_ollama_down_raises_model_unavailable():
    with pytest.raises(ModelUnavailable):
        OllamaModel("qwen3", url="http://127.0.0.1:9", timeout=1).complete("s", "", "u")


@pytest.mark.parametrize("url", ["http://192.168.1.10:11434", "https://ollama.example.com", "http://127.0.0.1.evil.com:11434"])
def test_non_loopback_ollama_is_not_local(url):
    assert OllamaModel("m", url=url).local is False
