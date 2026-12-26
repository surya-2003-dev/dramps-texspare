from flask import Blueprint, jsonify, request, session
from flask_login import current_user, login_required, login_user, logout_user

from app.extensions import limiter
from app.models import Admin
from app.utils.validators import clean_text

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/login", methods=["POST"])
@limiter.limit("5 per minute; 20 per hour")
def login():
    payload = request.get_json(silent=True) or {}
    username = clean_text(payload.get("username"), 80)
    password = payload.get("password") or ""

    if not username or not password:
        return jsonify({"error": "Username and password are required."}), 400

    admin = Admin.query.filter_by(username=username).first()
    if not admin or not admin.check_password(password):
        return jsonify({"error": "Invalid username or password."}), 401

    session.clear()
    login_user(admin, remember=False)
    return jsonify({"message": "Signed in successfully.", "admin": admin.to_dict()}), 200


@auth_bp.route("/logout", methods=["POST"])
@login_required
def logout():
    logout_user()
    session.clear()
    return jsonify({"message": "Signed out successfully."}), 200


@auth_bp.route("/me", methods=["GET"])
def me():
    if not current_user.is_authenticated:
        return jsonify({"authenticated": False, "admin": None}), 200
    return jsonify({"authenticated": True, "admin": current_user.to_dict()}), 200
