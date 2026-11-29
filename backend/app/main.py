"""TRIORRA TECHNOLOGIES FastAPI Application Entrypoint."""

from __future__ import annotations

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import get_settings
from app.db.models import Base, SessionLocal, engine
from app.db.seed import seed_initial_data
from app.routers import auth, cms, contact, uploads


@asynccontextmanager
async def lifespan(_app: FastAPI):
    settings = get_settings()
    Path(settings.upload_dir).mkdir(parents=True, exist_ok=True)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_initial_data(db)
    finally:
        db.close()
    yield


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="REST API powering TRIORRA TECHNOLOGIES corporate website, CMS, and Admin Dashboard.",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    upload_path = Path(settings.upload_dir)
    upload_path.mkdir(parents=True, exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=str(upload_path)), name="uploads")

    app.include_router(auth.router)
    app.include_router(contact.router)
    app.include_router(cms.router)
    app.include_router(uploads.router)

    @app.get("/health", tags=["system"])
    def healthcheck():
        dsn = settings.effective_database_url
        engine_type = "postgresql" if dsn.startswith("postgresql") else "sqlite-dev-fallback"
        return {
            "status": "ok",
            "service": settings.app_name,
            "version": settings.app_version,
            "database": engine_type,
        }

    return app


app = create_app()
