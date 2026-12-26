import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


class Config:
    ENV = os.getenv("FLASK_ENV", "development")
    DEBUG = ENV == "development"
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-insecure-key-change-in-prod")

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        f"sqlite:///{BASE_DIR / 'instance' / 'dramps_texspare.db'}",
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Session & CSRF cookie security (NFR-03)
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SECURE = ENV == "production"
    WTF_CSRF_TIME_LIMIT = 3600
    # Allow CSRF validation through Vercel -> Render HTTPS reverse proxy
    # (Referer host is the Vercel domain while Flask sees the Render host).
    WTF_CSRF_SSL_STRICT = False

    # Uploads
    UPLOAD_FOLDER = str((BASE_DIR / os.getenv("UPLOAD_FOLDER", "uploads")).resolve())
    MAX_CONTENT_LENGTH = int(os.getenv("MAX_CONTENT_LENGTH_MB", "5")) * 1024 * 1024
    ALLOWED_IMAGE_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

    # Rate limiting
    RATELIMIT_STORAGE_URI = os.getenv("RATELIMIT_STORAGE_URI", "memory://")
    RATELIMIT_DEFAULT = "200 per hour"

    # SEO
    SITE_URL = os.getenv("SITE_URL", "http://localhost:5173").rstrip("/")
