"""Loopback-only jzweb preview with an API proxy to the local SSH tunnel."""
import argparse
import http.client
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def list_directory(self, path):
        self.send_error(404)

    def send_head(self):
        path = unquote(urlsplit(self.path).path)
        if any(part.startswith(".") for part in path.replace(chr(92), "/").split("/")):
            return self.send_error(404)
        if path.startswith("/scripts/") or path.endswith((".md", ".py")):
            return self.send_error(404)
        return super().send_head()

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path != "/api/listings" and not url.path.startswith("/api/listings/"):
            return super().do_GET()
        conn = http.client.HTTPConnection("127.0.0.1", self.server.api_port, timeout=8)
        try:
            target = url.path + ("?" + url.query if url.query else "")
            conn.request("GET", target, headers={"Accept": "application/json"})
            response = conn.getresponse()
            payload = response.read()
            status = response.status
        except (OSError, http.client.HTTPException):
            status, payload = 502, b'{"error":"Check backend tunnel"}'
        finally:
            conn.close()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--api-port", type=int, default=18000)
    parser.add_argument("--port", type=int, default=8180)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Preview) as server:
        server.api_port = args.api_port
        print(f"http://127.0.0.1:{args.port}/home-search/", flush=True)
        server.serve_forever()
