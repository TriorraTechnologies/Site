"""Application configuration loaded from environment variables."""

from functools import lru_cache
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    app_name: str = "TRIORRA TECHNOLOGIES API"
    app_version: str = "1.0.0"
    environment: str = "development"

    # PostgreSQL DSN in production; falls back to local SQLite file in dev if unset
    database_url: str = ""
    database_ssl: bool = False

    # JWT Authentication
    jwt_secret_key: str = "triorra-dev-change-this-secret-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 720  # 12 hours

    # Initial Admin Seed Credentials (override via environment variables in production!)
    admin_email: str = "admin@triorra-placeholder.example"
    admin_password: str = "TriorraAdmin#2026"
    admin_full_name: str = "TRIORRA Administrator"

    # CORS
    cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"

    # File Uploads
    upload_dir: str = str(BASE_DIR / "uploads")
    max_upload_bytes: int = 5 * 1024 * 1024  # 5 MB

    # Optional Contact Webhook
    contact_webhook_url: str = ""

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def effective_database_url(self) -> str:
        raw = (self.database_url or "").strip()
        if not raw:
            data_dir = BASE_DIR / "data"
            data_dir.mkdir(parents=True, exist_ok=True)
            return f"sqlite:///{(data_dir / 'triorra.db').as_posix()}"
        if raw.startswith("postgres://"):
            return raw.replace("postgres://", "postgresql+psycopg2://", 1)
        if raw.startswith("postgresql://") and "+psycopg2" not in raw:
            return raw.replace("postgresql://", "postgresql+psycopg2://", 1)
        return raw

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
