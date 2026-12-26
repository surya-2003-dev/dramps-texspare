"""Seed strictly verified initial data from docs/SRS.md (Section 1.2, 3.1, 15).

Important:
- Does NOT insert fabricated products, fake specifications, or placeholder phone/email values.
- Unverified contact details are stored as NULL with is_verified=False.
"""

from app import create_app
from app.extensions import db
from app.models import Admin, Category, SiteSetting
import os

# Exact initial categories from SRS Section 3.1.
INITIAL_CATEGORIES = [
    ("CAT01", "Blow Room", "blow-room", "Textile machinery spare parts", 1, True),
    ("CAT02", "Carding", "carding", "Textile machinery spare parts", 2, True),
    ("CAT03", "Drawing", "drawing", "Textile machinery spare parts", 3, True),
    ("CAT04", "Comber", "comber", "Textile machinery spare parts", 4, True),
    ("CAT05", "Simplex", "simplex", "Textile machinery spare parts", 5, True),
    ("CAT06", "Ring Frames", "ring-frames", "Textile machinery spare parts", 6, True),
    ("CAT07", "Winding", "winding", "Textile machinery spare parts", 7, True),
    ("CAT08", "Polythene Covers", "polythene-covers", "Industrial packaging supplies", 8, True),
    ("CAT09", "HDPE/PP Sacks", "hdpe-pp-sacks", "Industrial packaging supplies", 9, True),
    ("CAT10", "Polygrip Adhesives", "polygrip-adhesives", "Adhesive products", 10, True),
]

# Verified vs unverified configuration entries from SRS Sections 1.2 and 15.
INITIAL_SETTINGS = [
    ("company_name", "Dramps Texspare Mfg Co.", True),
    ("business_type", "Textile machinery spares and industrial supplies", True),
    ("address", "771 Choodikotta, Mahe – 673310, Kerala, India", True),
    ("phone", "+91 94000 93116 / +91 97475 93116", True),
    ("whatsapp_number", "919400093116", True),
    ("email", "anildramps1969@gmail.com", True),
    ("map_embed_url", None, False),
    (
        "whatsapp_default_message",
        "Hello Dramps Texspare Mfg Co., I would like to enquire about your products.",
        True,
    ),
]


def seed_database() -> None:
    created_categories = 0
    for code, name, slug, scope_group, order, is_featured in INITIAL_CATEGORIES:
        existing = Category.query.filter_by(slug=slug).first()
        if not existing:
            db.session.add(
                Category(
                    code=code,
                    name=name,
                    slug=slug,
                    scope_group=scope_group,
                    description=None,
                    is_active=True,
                    is_featured=is_featured,
                    display_order=order,
                )
            )
            created_categories += 1

    created_settings = 0
    for key, value, is_verified in INITIAL_SETTINGS:
        existing = db.session.get(SiteSetting, key)
        if not existing:
            db.session.add(SiteSetting(key=key, value=value, is_verified=is_verified))
            created_settings += 1

    # Optional: create/update admin account from Render/host env vars (no Shell needed).
    admin_user = (os.getenv("ADMIN_USERNAME") or "").strip()
    admin_pass = os.getenv("ADMIN_PASSWORD") or ""
    if len(admin_user) >= 3 and len(admin_pass) >= 8:
        existing_admin = Admin.query.filter_by(username=admin_user).first()
        if existing_admin:
            existing_admin.set_password(admin_pass)
        else:
            new_admin = Admin(username=admin_user)
            new_admin.set_password(admin_pass)
            db.session.add(new_admin)

    db.session.commit()
    print(
        f"Seed complete: {created_categories} categories added, "
        f"{created_settings} settings added."
    )


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        seed_database()
