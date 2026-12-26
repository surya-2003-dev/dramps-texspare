import os
from pathlib import Path
from flask import Flask, jsonify
from sqlalchemy import event
from sqlalchemy.engine import Engine
from flask_wtf.csrf import CSRFError

from config import Config
from app.extensions import db, migrate, login_manager, csrf, limiter


@event.listens_for(Engine, "connect")
def _set_sqlite_pragma(dbapi_connection, _connection_record):
    # Ensure SQLite enforces FK constraints (e.g., RESTRICT/SET NULL).
    if type(dbapi_connection).__module__.startswith("sqlite3"):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()


def create_app(config_class=Config) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Ensure required directories exist.
    Path(app.config["UPLOAD_FOLDER"]).mkdir(parents=True, exist_ok=True)
    if app.config["SQLALCHEMY_DATABASE_URI"].startswith("sqlite:///"):
        db_file = app.config["SQLALCHEMY_DATABASE_URI"].replace("sqlite:///", "", 1)
        if db_file and db_file != ":memory:":
            Path(db_file).parent.mkdir(parents=True, exist_ok=True)

    # Initialize extensions.
    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    csrf.init_app(app)
    limiter.init_app(app)

    # Register models so SQLAlchemy / Flask-Migrate discover them.
    from app import models  # noqa: F401
    from app.models import Admin

    @login_manager.user_loader
    def load_user(user_id):
        return db.session.get(Admin, int(user_id))

    @login_manager.unauthorized_handler
    def unauthorized():
        return jsonify({"error": "Authentication required."}), 401

    # Register blueprints.
    from app.routes.public import public_bp
    from app.routes.auth import auth_bp
    from app.routes.admin import admin_bp

    app.register_blueprint(public_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(admin_bp)

    # Security headers (NFR-03).
    @app.after_request
    def add_security_headers(response):
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        if os.getenv("FLASK_ENV") == "production":
            response.headers.setdefault(
                "Strict-Transport-Security", "max-age=31536000; includeSubDomains"
            )
        return response

    # JSON error handlers.
    @app.errorhandler(CSRFError)
    def handle_csrf_error(exc):
        return jsonify({"error": "Invalid or missing CSRF token.", "detail": exc.description}), 400

    @app.errorhandler(404)
    def handle_not_found(_exc):
        return jsonify({"error": "Resource not found."}), 404

    @app.errorhandler(429)
    def handle_rate_limit(_exc):
        return jsonify({"error": "Too many requests. Please try again later."}), 429

    @app.errorhandler(500)
    def handle_server_error(_exc):
        db.session.rollback()
        return jsonify({"error": "An unexpected server error occurred."}), 500

    with app.app_context():
        db.create_all()
        if not app.config.get("TESTING"):
            # Automatically seed verified categories, settings & env-var admin (idempotent).
            from app.utils.seed import seed_database

            seed_database()

    return app
