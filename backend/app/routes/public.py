from pathlib import Path
from flask import Blueprint, Response, current_app, jsonify, request, send_from_directory
from flask_wtf.csrf import generate_csrf
from sqlalchemy import or_

from app.extensions import db, limiter
from app.models import Category, Product, SiteSetting
from app.services.enquiry_service import (
    DuplicateEnquiryError,
    EnquiryValidationError,
    create_enquiry,
)

public_bp = Blueprint("public", __name__)

PUBLIC_SETTING_KEYS = (
    "company_name",
    "business_type",
    "address",
    "phone",
    "whatsapp_number",
    "email",
    "map_embed_url",
    "whatsapp_default_message",
)


@public_bp.route("/", methods=["GET", "HEAD"])
def root_status():
    return jsonify({"status": "ok", "service": "dramps-texspare-api"}), 200


@public_bp.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "service": "dramps-texspare-api"}), 200


@public_bp.route("/api/csrf-token", methods=["GET"])
def get_csrf_token():
    return jsonify({"csrf_token": generate_csrf()}), 200


@public_bp.route("/api/settings/public", methods=["GET"])
def get_public_settings():
    rows = SiteSetting.query.filter(SiteSetting.key.in_(PUBLIC_SETTING_KEYS)).all()
    by_key = {row.key: row for row in rows}
    payload = {}
    for key in PUBLIC_SETTING_KEYS:
        row = by_key.get(key)
        payload[key] = {
            "value": row.value if (row and row.is_verified and row.value) else None,
            "is_verified": bool(row and row.is_verified and row.value),
        }
    return jsonify({"settings": payload}), 200


@public_bp.route("/api/categories", methods=["GET"])
def list_categories():
    featured_param = request.args.get("featured", "").lower()
    query = Category.query.filter_by(is_active=True)
    if featured_param in ("true", "1", "yes"):
        query = query.filter_by(is_featured=True)

    categories = query.order_by(Category.display_order.asc(), Category.name.asc()).all()
    return (
        jsonify({"categories": [c.to_dict(include_count=True) for c in categories]}),
        200,
    )


@public_bp.route("/api/products", methods=["GET"])
def list_products():
    search = request.args.get("q", "").strip()
    category_slug = request.args.get("category", "").strip().lower()
    featured_param = request.args.get("featured", "").lower()
    page = max(request.args.get("page", 1, type=int) or 1, 1)
    per_page = min(max(request.args.get("per_page", 12, type=int) or 12, 1), 50)

    query = Product.query.join(Category).filter(
        Product.is_active.is_(True),
        Category.is_active.is_(True),
    )

    if category_slug:
        query = query.filter(Category.slug == category_slug)

    if featured_param in ("true", "1", "yes"):
        query = query.filter(Product.is_featured.is_(True))

    if search:
        pattern = f"%{search}%"
        query = query.filter(
            or_(
                Product.name.ilike(pattern),
                Product.short_description.ilike(pattern),
            )
        )

    pagination = query.order_by(
        Product.display_order.asc(), Product.created_at.desc()
    ).paginate(page=page, per_page=per_page, error_out=False)

    return (
        jsonify(
            {
                "products": [p.to_dict() for p in pagination.items],
                "pagination": {
                    "page": pagination.page,
                    "per_page": pagination.per_page,
                    "total": pagination.total,
                    "pages": pagination.pages,
                },
            }
        ),
        200,
    )


@public_bp.route("/api/products/<string:slug>", methods=["GET"])
def get_product_detail(slug: str):
    product = (
        Product.query.join(Category)
        .filter(
            Product.slug == slug,
            Product.is_active.is_(True),
            Category.is_active.is_(True),
        )
        .first()
    )
    if not product:
        return jsonify({"error": "Product not found."}), 404
    return jsonify({"product": product.to_dict(include_details=True)}), 200


@public_bp.route("/api/enquiries", methods=["POST"])
@limiter.limit("5 per minute; 20 per hour")
def submit_enquiry():
    payload = request.get_json(silent=True) or {}
    try:
        enquiry = create_enquiry(payload)
    except EnquiryValidationError as exc:
        return jsonify({"error": exc.message, "errors": exc.errors}), 400
    except DuplicateEnquiryError as exc:
        return jsonify({"error": exc.message}), 409

    return (
        jsonify(
            {
                "message": "Thank you. Your enquiry has been received and recorded.",
                "enquiry": {
                    "id": enquiry.id,
                    "status": enquiry.status,
                    "created_at": enquiry.created_at.isoformat() if enquiry.created_at else None,
                },
            }
        ),
        201,
    )


@public_bp.route("/uploads/<path:filename>", methods=["GET"])
def serve_upload(filename: str):
    upload_dir = Path(current_app.config["UPLOAD_FOLDER"]).resolve()
    target = (upload_dir / filename).resolve()
    if not str(target).startswith(str(upload_dir)) or not target.is_file():
        return jsonify({"error": "File not found."}), 404
    return send_from_directory(str(upload_dir), filename)


@public_bp.route("/robots.txt", methods=["GET"])
def robots_txt():
    site_url = current_app.config["SITE_URL"]
    body = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /admin\n"
        "Disallow: /api/admin\n"
        f"Sitemap: {site_url}/sitemap.xml\n"
    )
    return Response(body, mimetype="text/plain")


@public_bp.route("/sitemap.xml", methods=["GET"])
def sitemap_xml():
    site_url = current_app.config["SITE_URL"]
    static_paths = ["/", "/about", "/products", "/contact"]
    urls = [f"{site_url}{p}" for p in static_paths]

    active_products = (
        db.session.query(Product.slug)
        .join(Category)
        .filter(Product.is_active.is_(True), Category.is_active.is_(True))
        .all()
    )
    urls.extend(f"{site_url}/products/{row.slug}" for row in active_products)

    items = "\n".join(f"  <url><loc>{u}</loc></url>" for u in urls)
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{items}\n"
        "</urlset>\n"
    )
    return Response(xml, mimetype="application/xml")
