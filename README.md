# TRIORRA TECHNOLOGIES — Corporate Website & CMS Platform

> **Three Minds. One Vision. Infinite Possibilities.**

A complete, responsive, production-ready corporate web platform for **TRIORRA TECHNOLOGIES**, engineered with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **FastAPI**, and **PostgreSQL**.

---

## Architecture Overview

```text
├── backend/                              # FastAPI REST API & CMS Backend
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py                 # Environment-backed Pydantic settings
│   │   │   └── security.py               # PBKDF2 hashing, HS256 JWT, rate limiting
│   │   ├── db/
│   │   │   ├── models.py                 # SQLAlchemy 2.0 ORM (PostgreSQL / SQLite fallback)
│   │   │   └── seed.py                   # Idempotent seed for 8 services, demos, founders, blog
│   │   ├── routers/
│   │   │   ├── auth.py                   # /api/v1/auth/login, /me
│   │   │   ├── cms.py                    # Services, Projects, Team, Blog, Company CRUD
│   │   │   ├── contact.py                # Public inquiry intake + Admin inquiry triage
│   │   │   └── uploads.py                # Authenticated image & asset uploads
│   │   └── main.py                       # FastAPI entrypoint + CORS + static uploads
│   ├── .env.example
│   ├── Dockerfile
│   └── requirements.txt
├── db/
│   └── schema.sql                        # Full PostgreSQL relational schema
├── public/brand/                         # Corporate logo assets
├── src/
│   ├── app/
│   │   ├── admin/page.tsx                # JWT-authenticated Admin Dashboard
│   │   ├── about/page.tsx                # Three-founder story, mission, vision, editable cards
│   │   ├── api/
│   │   │   ├── cms/[...path]/route.ts    # Same-origin proxy to FastAPI /api/v1/*
│   │   │   └── contact/route.ts          # Zod-validated intake -> FastAPI / pg fallback
│   │   ├── blog/                         # CMS-powered Engineering Insights journal
│   │   ├── contact/page.tsx              # Contact form + editable placeholders + spam defense
│   │   ├── platform/page.tsx             # Future Scalability & Platform Roadmap
│   │   ├── privacy-policy/page.tsx
│   │   ├── projects/                     # Filterable portfolio + slug detail pages
│   │   ├── services/page.tsx             # 8 specialized service practices
│   │   ├── technologies/page.tsx         # 6 categorized technology stacks
│   │   ├── terms-and-conditions/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx                      # Landing page (Hero 3D visual + 7 sections)
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/                       # Modular UI, brand, admin, project, layout components
│   └── lib/                              # Backend client, data definitions, validation schemas
├── docker-compose.yml                    # PostgreSQL 16 + FastAPI stack
└── .env.example
```

---

## Local Development Setup

### 1. Start the FastAPI Backend
```bash
# From project root
python -m venv backend/.venv
backend/.venv/Scripts/activate        # Windows PowerShell: .\backend\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt

# Copy and configure backend/.env (optional; defaults to local SQLite dev DB if DATABASE_URL is empty)
uvicorn app.main:app --app-dir backend --reload --port 8000
```
- FastAPI Interactive OpenAPI Docs: `http://127.0.0.1:8000/docs`
- Healthcheck: `http://127.0.0.1:8000/health`

### 2. Start the Next.js Frontend
```bash
npm install
cp .env.example .env.local
npm run dev
```
- Public Website: `http://localhost:3000`
- Admin Dashboard: `http://localhost:3000/admin` (credentials configured via `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env` or `backend/app/core/config.py`)

### 3. Production Database (PostgreSQL + Docker Compose)
```bash
docker compose up -d
```
Or apply `db/schema.sql` directly to your managed PostgreSQL instance and set `DATABASE_URL` in both `.env.local` and `backend/.env`.

---

## Quality & Build Verification
```bash
npm run typecheck
npm run lint
npm run build
```
