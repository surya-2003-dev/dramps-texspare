from flask import Blueprint, jsonify, request
from flask_login import login_required
from sqlalchemy import func, or_

from app.extensions import db
from app.models import Category, ENQUIRY_STATUSES, Enquiry, Product, SiteSetting
from app.services.upload_service import UploadValidationError, save_product_image
from app.utils.slug import make_unique_slug
from app.utils.validators import clean_text

admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")

CONFIGURABLE_SETTINGS = (
    ("company_name", "Company Name"),
    ("business_type", "Business Type"),
    ("address", "Business Address"),
    ("phone", "Telephone Number"),
    ("whatsapp_number", "WhatsApp Number (with country code)"),
    ("email", "Official Email Address"),
    ("map_embed_url", "Google Maps Embed URL"),
    ("whatsapp_default_message", "Default WhatsApp Enquiry Message"),
)
CONFIGURABLE_KEYS = {key for key, _ in CONFIGURABLE_SETTINGS}


def _to_bool(value, default=False) -> bool:
    if value is None:
        return default
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return bool(value)
    return str(value).strip().lower() in ("true", "1", "yes", "on")


def _to_int(value, default=0) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


# --- Overview ---


@admin_bp.route("/overview", methods=["GET"])
@login_required
def overview():
    total_categories = Category.query.count()
    active_categories = Category.query.filter_by(is_active=True).count()
    total_products = Product.query.count()
    active_products = Product.query.filter_by(is_active=True).count()
    total_enquiries = Enquiry.query.count()

    status_rows = (
        db.session.query(Enquiry.status, func.count(Enquiry.id))
        .group_by(Enquiry.status)
        .all()
    )
    by_status = {status: 0 for status in ENQUIRY_STATUSES}
    for status, count in status_rows:
        by_status[status] = count

    recent_enquiries = (
        Enquiry.query.order_by(Enquiry.created_at.desc()).limit(5).all()
    )

    return (
        jsonify(
            {
                "stats": {
                    "total_categories": total_categories,
                    "active_categories": active_categories,
                    "total_products": total_products,
                    "active_products": active_products,
                    "total_enquiries": total_enquiries,
                    "enquiries_by_status": by_status,
                },
                "recent_enquiries": [e.to_dict() for e in recent_enquiries],
            }
        ),
        200,
    )


# --- Categories CRUD ---


@admin_bp.route("/categories", methods=["GET"])
@login_required
def list_categories():
    categories = Category.query.order_by(
        Category.display_order.asc(), Category.name.asc()
    ).all()
    payload = []
    for cat in categories:
        item = cat.to_dict(include_count=False)
        item["product_count"] = cat.products.count()
        payload.append(item)
    return jsonify({"categories": payload}), 200


@admin_bp.route("/categories", methods=["POST"])
@login_required
def create_category():
    data = request.get_json(silent=True) or {}
    name = clean_text(data.get("name"), 120)
    if len(name) < 2:
        return jsonify({"error": "Category name is required (min 2 characters)."}), 400

    code = clean_text(data.get("code"), 16) or None
    if code and Category.query.filter_by(code=code).first():
        return jsonify({"error": f"Category code '{code}' already exists."}), 409

    slug = make_unique_slug(Category, data.get("slug") or name)
    category = Category(
        code=code,
        name=name,
        slug=slug,
        scope_group=clean_text(data.get("scope_group"), 120) or None,
        description=clean_text(data.get("description"), 2000) or None,
        is_active=_to_bool(data.get("is_active"), True),
        is_featured=_to_bool(data.get("is_featured"), False),
        display_order=_to_int(data.get("display_order"), 0),
    )
    db.session.add(category)
    db.session.commit()
    item = category.to_dict(include_count=False)
    item["product_count"] = 0
    return jsonify({"category": item}), 201


@admin_bp.route("/categories/<int:category_id>", methods=["PUT"])
@login_required
def update_category(category_id: int):
    category = db.session.get(Category, category_id)
    if not category:
        return jsonify({"error": "Category not found."}), 404

    data = request.get_json(silent=True) or {}
    if "name" in data:
        name = clean_text(data.get("name"), 120)
        if len(name) < 2:
            return jsonify({"error": "Category name must be at least 2 characters."}), 400
        category.name = name

    if "slug" in data and clean_text(data.get("slug"), 140):
        category.slug = make_unique_slug(
            Category, data.get("slug"), exclude_id=category.id
        )

    if "code" in data:
        code = clean_text(data.get("code"), 16) or None
        if code:
            conflict = Category.query.filter(
                Category.code == code, Category.id != category.id
            ).first()
            if conflict:
                return jsonify({"error": f"Category code '{code}' already exists."}), 409
        category.code = code

    if "scope_group" in data:
        category.scope_group = clean_text(data.get("scope_group"), 120) or None
    if "description" in data:
        category.description = clean_text(data.get("description"), 2000) or None
    if "is_active" in data:
        category.is_active = _to_bool(data.get("is_active"), category.is_active)
    if "is_featured" in data:
        category.is_featured = _to_bool(data.get("is_featured"), category.is_featured)
    if "display_order" in data:
        category.display_order = _to_int(data.get("display_order"), category.display_order)

    db.session.commit()
    item = category.to_dict(include_count=False)
    item["product_count"] = category.products.count()
    return jsonify({"category": item}), 200


@admin_bp.route("/categories/<int:category_id>", methods=["DELETE"])
@login_required
def delete_category(category_id: int):
    category = db.session.get(Category, category_id)
    if not category:
        return jsonify({"error": "Category not found."}), 404

    linked_count = category.products.count()
    if linked_count > 0:
        return (
            jsonify(
                {
                    "error": (
                        f"Cannot delete category because {linked_count} product(s) belong to it. "
                        "Reassign those products or deactivate the category instead."
                    )
                }
            ),
            409,
        )

    db.session.delete(category)
    db.session.commit()
    return jsonify({"message": "Category deleted."}), 200


# --- Products CRUD & Image Upload ---


@admin_bp.route("/uploads", methods=["POST"])
@login_required
def upload_image():
    file_storage = request.files.get("image") or request.files.get("file")
    try:
        image_path = save_product_image(file_storage)
    except UploadValidationError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify({"image_path": image_path}), 201


@admin_bp.route("/products", methods=["GET"])
@login_required
def list_products():
    search = request.args.get("q", "").strip()
    category_id = request.args.get("category_id", type=int)

    query = Product.query
    if category_id:
        query = query.filter(Product.category_id == category_id)
    if search:
        pattern = f"%{search}%"
        query = query.filter(
            or_(Product.name.ilike(pattern), Product.short_description.ilike(pattern))
        )

    products = query.order_by(Product.display_order.asc(), Product.created_at.desc()).all()
    return jsonify({"products": [p.to_dict(include_details=True) for p in products]}), 200


@admin_bp.route("/products", methods=["POST"])
@login_required
def create_product():
    data = request.get_json(silent=True) or {}
    name = clean_text(data.get("name"), 160)
    description = clean_text(data.get("description"), 5000)
    category_id = _to_int(data.get("category_id"), 0)

    errors = {}
    if len(name) < 2:
        errors["name"] = "Item name is required (min 2 characters)."
    if not category_id or not db.session.get(Category, category_id):
        errors["category_id"] = "Please select a valid category."

    if errors:
        return jsonify({"error": "Please fix the highlighted fields.", "errors": errors}), 400

    image_path = clean_text(data.get("image_path"), 255) or None
    if image_path and not (image_path.startswith("/uploads/") or image_path.startswith("https://")):
        return jsonify({"error": "Invalid image path."}), 400

    product = Product(
        name=name,
        slug=make_unique_slug(Product, data.get("slug") or name),
        category_id=category_id,
        short_description=clean_text(data.get("short_description"), 280) or None,
        description=description,
        specifications=clean_text(data.get("specifications"), 5000) or None,
        image_path=image_path,
        is_active=_to_bool(data.get("is_active"), True),
        is_featured=_to_bool(data.get("is_featured"), False),
        display_order=_to_int(data.get("display_order"), 0),
    )
    db.session.add(product)
    db.session.commit()
    return jsonify({"product": product.to_dict(include_details=True)}), 201


@admin_bp.route("/products/<int:product_id>", methods=["PUT"])
@login_required
def update_product(product_id: int):
    product = db.session.get(Product, product_id)
    if not product:
        return jsonify({"error": "Product not found."}), 404

    data = request.get_json(silent=True) or {}
    if "name" in data:
        name = clean_text(data.get("name"), 160)
        if len(name) < 2:
            return jsonify({"error": "Product name must be at least 2 characters."}), 400
        product.name = name

    if "slug" in data and clean_text(data.get("slug"), 180):
        product.slug = make_unique_slug(Product, data.get("slug"), exclude_id=product.id)

    if "category_id" in data:
        cid = _to_int(data.get("category_id"), 0)
        if not cid or not db.session.get(Category, cid):
            return jsonify({"error": "Please select a valid category."}), 400
        product.category_id = cid

    if "short_description" in data:
        product.short_description = clean_text(data.get("short_description"), 280) or None

    if "description" in data:
        product.description = clean_text(data.get("description"), 5000)

    if "specifications" in data:
        product.specifications = clean_text(data.get("specifications"), 5000) or None

    if "image_path" in data:
        image_path = clean_text(data.get("image_path"), 255) or None
        if image_path and not (
            image_path.startswith("/uploads/") or image_path.startswith("https://")
        ):
            return jsonify({"error": "Invalid image path."}), 400
        product.image_path = image_path

    if "is_active" in data:
        product.is_active = _to_bool(data.get("is_active"), product.is_active)
    if "is_featured" in data:
        product.is_featured = _to_bool(data.get("is_featured"), product.is_featured)
    if "display_order" in data:
        product.display_order = _to_int(data.get("display_order"), product.display_order)

    db.session.commit()
    return jsonify({"product": product.to_dict(include_details=True)}), 200


@admin_bp.route("/products/<int:product_id>", methods=["DELETE"])
@login_required
def delete_product(product_id: int):
    product = db.session.get(Product, product_id)
    if not product:
        return jsonify({"error": "Product not found."}), 404

    db.session.delete(product)
    db.session.commit()
    return jsonify({"message": "Product deleted."}), 200


# --- Enquiries Management ---


@admin_bp.route("/enquiries", methods=["GET"])
@login_required
def list_enquiries():
    status = request.args.get("status", "").strip()
    search = request.args.get("q", "").strip()
    page = max(request.args.get("page", 1, type=int) or 1, 1)
    per_page = min(max(request.args.get("per_page", 20, type=int) or 20, 1), 100)

    query = Enquiry.query
    if status in ENQUIRY_STATUSES:
        query = query.filter(Enquiry.status == status)
    if search:
        pattern = f"%{search}%"
        query = query.filter(
            or_(
                Enquiry.customer_name.ilike(pattern),
                Enquiry.email.ilike(pattern),
                Enquiry.subject.ilike(pattern),
            )
        )

    pagination = query.order_by(Enquiry.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )

    return (
        jsonify(
            {
                "enquiries": [e.to_dict() for e in pagination.items],
                "pagination": {
                    "page": pagination.page,
                    "per_page": pagination.per_page,
                    "total": pagination.total,
                    "pages": pagination.pages,
                },
                "statuses": list(ENQUIRY_STATUSES),
            }
        ),
        200,
    )


@admin_bp.route("/enquiries/<int:enquiry_id>", methods=["GET"])
@login_required
def get_enquiry(enquiry_id: int):
    enquiry = db.session.get(Enquiry, enquiry_id)
    if not enquiry:
        return jsonify({"error": "Enquiry not found."}), 404
    return jsonify({"enquiry": enquiry.to_dict()}), 200


@admin_bp.route("/enquiries/<int:enquiry_id>/status", methods=["PATCH"])
@login_required
def update_enquiry_status(enquiry_id: int):
    enquiry = db.session.get(Enquiry, enquiry_id)
    if not enquiry:
        return jsonify({"error": "Enquiry not found."}), 404

    data = request.get_json(silent=True) or {}
    new_status = clean_text(data.get("status"), 32)
    if new_status not in ENQUIRY_STATUSES:
        return (
            jsonify(
                {"error": f"Invalid status. Allowed: {', '.join(ENQUIRY_STATUSES)}."}
            ),
            400,
        )

    enquiry.status = new_status
    db.session.commit()
    return jsonify({"enquiry": enquiry.to_dict()}), 200


# --- Site Settings ---


@admin_bp.route("/settings", methods=["GET"])
@login_required
def get_settings():
    rows = SiteSetting.query.all()
    by_key = {row.key: row for row in rows}
    payload = []
    for key, label in CONFIGURABLE_SETTINGS:
        row = by_key.get(key)
        payload.append(
            {
                "key": key,
                "label": label,
                "value": row.value if row else "",
                "is_verified": bool(row.is_verified) if row else False,
                "updated_at": row.updated_at.isoformat() if (row and row.updated_at) else None,
            }
        )
    return jsonify({"settings": payload}), 200


@admin_bp.route("/settings", methods=["PUT"])
@login_required
def update_settings():
    data = request.get_json(silent=True) or {}
    items = data.get("settings")
    if not isinstance(items, list):
        return jsonify({"error": "Expected 'settings' list."}), 400

    for item in items:
        if not isinstance(item, dict):
            continue
        key = clean_text(item.get("key"), 80)
        if key not in CONFIGURABLE_KEYS:
            continue
        value = clean_text(item.get("value"), 1000) or None
        is_verified = _to_bool(item.get("is_verified"), False) and bool(value)

        row = db.session.get(SiteSetting, key)
        if row:
            row.value = value
            row.is_verified = is_verified
        else:
            db.session.add(SiteSetting(key=key, value=value, is_verified=is_verified))

    db.session.commit()
    return get_settings()
