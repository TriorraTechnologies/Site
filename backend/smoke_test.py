"""Quick end-to-end smoke test for the TRIORRA TECHNOLOGIES FastAPI backend."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
import urllib.request


def req(
    path: str,
    method: str = "GET",
    body: dict | None = None,
    token: str | None = None,
):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = json.dumps(body).encode("utf-8") if body is not None else None
    request = urllib.request.Request(
        f"http://127.0.0.1:8000{path}",
        data=data,
        headers=headers,
        method=method,
    )
    with urllib.request.urlopen(request, timeout=5) as resp:
        raw = resp.read().decode("utf-8")
        return resp.status, (json.loads(raw) if raw else None)


def main() -> int:
    python_exe = sys.executable
    proc = subprocess.Popen(
        [
            python_exe,
            "-m",
            "uvicorn",
            "app.main:app",
            "--app-dir",
            "backend",
            "--host",
            "127.0.0.1",
            "--port",
            "8000",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    try:
        for _ in range(25):
            try:
                status, health = req("/health")
                if status == 200:
                    break
            except Exception:
                time.sleep(0.3)
        else:
            print("Backend failed to start in time")
            return 1

        print("HEALTH:", health)
        print("SERVICES:", len(req("/api/v1/services")[1]))
        print("PROJECTS:", len(req("/api/v1/projects")[1]))
        print("BLOG:", len(req("/api/v1/blog")[1]))
        print("TEAM:", len(req("/api/v1/team")[1]))
        print("COMPANY keys:", len(req("/api/v1/company")[1]))

        admin_email = os.getenv("ADMIN_EMAIL", "admin@triorra-placeholder.example")
        admin_password = os.getenv("ADMIN_PASSWORD", "TriorraAdmin#2026")
        status, login = req(
            "/api/v1/auth/login",
            "POST",
            {"email": admin_email, "password": admin_password},
        )
        assert status == 200, f"Unexpected login status {status}"
        token = login["access_token"]
        print("LOGIN: 200 OK")

        _, stats = req("/api/v1/admin/stats", token=token)
        print("STATS:", stats)

        cst, cbody = req(
            "/api/v1/contact",
            "POST",
            {
                "full_name": "Test Engineer",
                "email": "test@example.com",
                "company_name": "Acme",
                "service_required": "Artificial Intelligence & Machine Learning",
                "project_budget": "$10,000 - $25,000",
                "message": "Testing end-to-end FastAPI contact submission and storage.",
            },
        )
        assert cst == 201 and cbody["ok"] is True
        print("CONTACT:", cst, cbody["inquiryId"])

        dst, _ = req(
            f"/api/v1/admin/inquiries/{cbody['inquiryId']}",
            "DELETE",
            token=token,
        )
        assert dst == 204
        print("CLEANUP: 204 OK")
        return 0
    finally:
        proc.terminate()
        proc.wait(timeout=5)


if __name__ == "__main__":
    raise SystemExit(main())
