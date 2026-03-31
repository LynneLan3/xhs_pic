#!/usr/bin/env python3
import base64
import json
import os
import re
import subprocess
import tempfile
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOST = "127.0.0.1"
PORT = 8787
ROOT = Path(__file__).resolve().parent
JOBS_DIR = ROOT / "generated_jobs"
JOBS_DIR.mkdir(parents=True, exist_ok=True)


def _json_response(handler: BaseHTTPRequestHandler, status: int, payload: dict):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type")
    handler.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
    handler.end_headers()
    handler.wfile.write(body)


def _patch_script(script: str, out_dir: Path) -> str:
    text = script.replace("\r\n", "\n")
    out_line = f'OUT_DIR = r"{out_dir.as_posix()}"'
    if re.search(r"(?m)^OUT_DIR\s*=", text):
        text = re.sub(r'(?m)^OUT_DIR\s*=\s*["\'].*?["\']\s*$', out_line, text)
    else:
        text = out_line + "\n" + text
    return text


def _to_data_url(path: Path) -> str:
    ext = path.suffix.lower()
    raw = path.read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    if ext == ".png":
        return f"data:image/png;base64,{b64}"
    if ext == ".svg":
        return f"data:image/svg+xml;base64,{b64}"
    return b64


def _collect_outputs(job_dir: Path):
    items = []
    candidates = sorted(job_dir.rglob("*"), key=lambda p: p.stat().st_mtime)
    for p in candidates:
        if not p.is_file():
            continue
        if p.suffix.lower() not in {".png", ".svg"}:
            continue
        items.append(
            {
                "filename": p.name,
                "path": p.as_posix(),
                "mime": "image/png" if p.suffix.lower() == ".png" else "image/svg+xml",
                "dataUrl": _to_data_url(p),
            }
        )
    return items


class Handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        _json_response(self, 200, {"ok": True})

    def do_GET(self):
        if self.path == "/health":
            _json_response(self, 200, {"ok": True, "service": "xhs-local-runner"})
            return
        _json_response(self, 404, {"ok": False, "error": "Not Found"})

    def do_POST(self):
        if self.path != "/run-python":
            _json_response(self, 404, {"ok": False, "error": "Not Found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            data = json.loads(raw.decode("utf-8"))
            script = str(data.get("script", "")).strip()
            job_name = re.sub(r"[^a-zA-Z0-9_-]+", "_", str(data.get("jobName", "xhs_job"))).strip("_") or "xhs_job"

            if not script:
                _json_response(self, 400, {"ok": False, "error": "script is empty"})
                return

            job_dir = Path(tempfile.mkdtemp(prefix=f"{job_name}_", dir=JOBS_DIR))
            script_path = job_dir / f"{job_name}.py"
            patched = _patch_script(script, job_dir)
            script_path.write_text(patched, encoding="utf-8")

            started = time.time()
            proc = subprocess.run(
                ["python3", script_path.name],
                cwd=job_dir,
                capture_output=True,
                text=True,
                timeout=120,
            )
            duration_ms = int((time.time() - started) * 1000)

            outputs = _collect_outputs(job_dir)
            _json_response(
                self,
                200,
                {
                    "ok": proc.returncode == 0,
                    "returnCode": proc.returncode,
                    "durationMs": duration_ms,
                    "scriptPath": script_path.as_posix(),
                    "jobDir": job_dir.as_posix(),
                    "stdout": proc.stdout[-6000:],
                    "stderr": proc.stderr[-6000:],
                    "images": outputs,
                },
            )
        except subprocess.TimeoutExpired:
            _json_response(self, 500, {"ok": False, "error": "python execution timeout(120s)"})
        except Exception as e:
            _json_response(self, 500, {"ok": False, "error": str(e)})


def main():
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Local runner listening on http://{HOST}:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()

