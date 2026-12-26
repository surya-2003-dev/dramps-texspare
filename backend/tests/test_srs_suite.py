"""Automated SRS verification suite covering TC02–TC11 and NFR-03/NFR-06.

Run from backend/:
    .venv/bin/python -m unittest discover -s tests -v
"""

import shutil
import tempfile
import unittest
from io import BytesIO
from pathlib import Path

from PIL import Image

from app import create_app
from app.extensions import db
from app.models import Admin, Category, Enquiry, Product


class DrampsSrsTestCase(unittest.TestCase):
    def setUp(self):
        self.upload_dir = tempfile.mkdtemp(prefix="dramps_test_uploads_")

        class TestConfig:
            TESTING = True
            WTF_CSRF_ENABLED = True
            SECRET_KEY = "test-secret-key-for-unittest"
            SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
            SQLALCHEMY_TRACK_MODIFICATIONS = False
            UPLOAD_FOLDER = self.upload_dir
            MAX_CONTENT_LENGTH = 5 * 1024 * 1024
            RATELIMIT_STORAGE_URI = "memory://"
            RATELIMIT_ENABLED = False
            SITE_URL = "https://example.com"
            ALLOWED_IMAGE_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

        self.app = create_app(TestConfig)
        self.client = self.app.test_client()

        with self.app.app_context():
            admin = Admin(username="owner")
            admin.set_password("StrongPass!123")
            cat1 = Category(
                code="CAT02",
                name="Carding",
                slug="carding",
                scope_group="Textile machinery spare parts",
                is_active=True,
                display_order=1,
            )
            cat2 = Category(
                code="CAT08",
                name="Polythene Covers",
                slug="polythene-covers",
                scope_group="Industrial packaging supplies",
                is_active=True,
                display_order=2,
            )
            db.session.add_all([admin, cat1, cat2])
            db.session.flush()
            self.cat1_id = cat1.id
            self.cat2_id = cat2.id

            p1 = Product(
                name="Test Cylinder Pin",
                slug="test-cylinder-pin",
                category_id=cat1.id,
                short_description="Carding test spare",
                description="Verified test description for carding pin.",
                specifications="Material: Hardened Steel",
                is_active=True,
                is_featured=True,
            )
            p2 = Product(
                name="Test Polythene Cover",
                slug="test-polythene-cover",
                category_id=cat2.id,
                description="Packaging test item.",
                is_active=True,
            )
            p_hidden = Product(
                name="Inactive Draft",
                slug="inactive-draft",
                category_id=cat1.id,
                description="Should stay hidden from public API.",
                is_active=False,
            )
            db.session.add_all([p1, p2, p_hidden])
            db.session.commit()
            self.p1_id = p1.id

    def tearDown(self):
        shutil.rmtree(self.upload_dir, ignore_errors=True)

    def _csrf_headers(self):
        token = self.client.get("/api/csrf-token").get_json()["csrf_token"]
        return {"X-CSRFToken": token}

    def _login_admin(self):
        headers = self._csrf_headers()
        resp = self.client.post(
            "/api/auth/login",
            json={"username": "owner", "password": "StrongPass!123"},
            headers=headers,
        )
        self.assertEqual(resp.status_code, 200)
        return self._csrf_headers()

    # TC02–TC05: Public catalogue, search, category filter, product details
    def test_catalogue_search_filter_and_details(self):
        all_resp = self.client.get("/api/products")
        self.assertEqual(all_resp.status_code, 200)
        self.assertEqual(all_resp.get_json()["pagination"]["total"], 2)

        # Case-insensitive search (TC03)
        search_resp = self.client.get("/api/products?q=CYLINDER")
        self.assertEqual(search_resp.status_code, 200)
        items = search_resp.get_json()["products"]
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["slug"], "test-cylinder-pin")

        # Category filter (TC04)
        cat_resp = self.client.get("/api/products?category=polythene-covers")
        self.assertEqual(cat_resp.status_code, 200)
        cat_items = cat_resp.get_json()["products"]
        self.assertEqual(len(cat_items), 1)
        self.assertEqual(cat_items[0]["slug"], "test-polythene-cover")

        # Product details (TC05)
        detail = self.client.get("/api/products/test-cylinder-pin")
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(detail.get_json()["product"]["specifications"], "Material: Hardened Steel")
        self.assertEqual(self.client.get("/api/products/inactive-draft").status_code, 404)

    # TC06 & TC07: Enquiry submission, validation, CSRF, honeypot, duplicate guard
    def test_enquiry_validation_and_security(self):
        valid_payload = {
            "customer_name": "Arjun Nair",
            "email": "arjun@mill.example",
            "phone": "+91 98765 43210",
            "product_id": self.p1_id,
            "subject": "Quotation Request",
            "message": "Please share quotation details for bulk supply.",
        }

        # Missing CSRF rejected
        self.assertEqual(self.client.post("/api/enquiries", json=valid_payload).status_code, 400)

        headers = self._csrf_headers()

        # Invalid email rejected (TC07)
        bad = dict(valid_payload, email="invalid-email")
        r = self.client.post("/api/enquiries", json=bad, headers=headers)
        self.assertEqual(r.status_code, 400)
        self.assertIn("email", r.get_json()["errors"])

        # Honeypot rejected
        spam = dict(valid_payload, website="https://spam.example")
        self.assertEqual(
            self.client.post("/api/enquiries", json=spam, headers=headers).status_code, 400
        )

        # Valid enquiry saved (TC06)
        r = self.client.post("/api/enquiries", json=valid_payload, headers=headers)
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.get_json()["enquiry"]["status"], "New")

        # Duplicate guard (409)
        self.assertEqual(
            self.client.post("/api/enquiries", json=valid_payload, headers=headers).status_code, 409
        )

    # TC09, TC10, TC11: Auth, RBAC, CRUD, upload validation, delete safeguards
    def test_admin_auth_crud_and_uploads(self):
        # Unauthenticated admin API access denied
        self.assertEqual(self.client.get("/api/admin/overview").status_code, 401)
        self.assertEqual(self.client.get("/api/admin/products").status_code, 401)

        # Invalid login rejected (TC10)
        headers = self._csrf_headers()
        self.assertEqual(
            self.client.post(
                "/api/auth/login",
                json={"username": "owner", "password": "wrong-password"},
                headers=headers,
            ).status_code,
            401,
        )

        # Valid login (TC09)
        headers = self._login_admin()

        # Upload real PNG image
        buf = BytesIO()
        Image.new("RGB", (24, 24), color=(16, 43, 73)).save(buf, format="PNG")
        buf.seek(0)
        up = self.client.post(
            "/api/admin/uploads",
            data={"image": (buf, "part.png")},
            headers=headers,
            content_type="multipart/form-data",
        )
        self.assertEqual(up.status_code, 201)
        image_path = up.get_json()["image_path"]
        self.assertTrue(image_path.startswith("/uploads/"))

        # Upload invalid file rejected
        bad_up = self.client.post(
            "/api/admin/uploads",
            data={"image": (BytesIO(b"fake"), "shell.png")},
            headers=headers,
            content_type="multipart/form-data",
        )
        self.assertEqual(bad_up.status_code, 400)

        # Create product (TC11)
        create_resp = self.client.post(
            "/api/admin/products",
            json={
                "name": "New Verified Spare",
                "category_id": self.cat1_id,
                "description": "Added via admin dashboard test.",
                "image_path": image_path,
                "is_active": True,
            },
            headers=headers,
        )
        self.assertEqual(create_resp.status_code, 201)
        new_prod_id = create_resp.get_json()["product"]["id"]
        self.assertEqual(self.client.get("/api/products").get_json()["pagination"]["total"], 3)

        # Path traversal attempt on /uploads blocked
        self.assertIn(self.client.get("/uploads/../config.py").status_code, (400, 404))

        # Cannot delete category containing products
        self.assertEqual(
            self.client.delete(f"/api/admin/categories/{self.cat1_id}", headers=headers).status_code,
            409,
        )

        # Deleting product preserves linked enquiry
        enq_r = self.client.post(
            "/api/enquiries",
            json={
                "customer_name": "Mill Buyer",
                "email": "buyer@mill.example",
                "phone": "+91 90000 11111",
                "product_id": new_prod_id,
                "subject": "Stock enquiry",
                "message": "Please confirm lead time for quotation.",
            },
            headers=headers,
        )
        self.assertEqual(enq_r.status_code, 201)
        enq_id = enq_r.get_json()["enquiry"]["id"]

        self.assertEqual(
            self.client.delete(f"/api/admin/products/{new_prod_id}", headers=headers).status_code, 200
        )
        with self.app.app_context():
            kept = db.session.get(Enquiry, enq_id)
            self.assertIsNotNone(kept)
            self.assertIsNone(kept.product_id)

        # Settings verification gate prevents unverified contact leak
        self.client.put(
            "/api/admin/settings",
            json={"settings": [{"key": "whatsapp_number", "value": "919999999999", "is_verified": False}]},
            headers=headers,
        )
        pub_settings = self.client.get("/api/settings/public").get_json()["settings"]
        self.assertIsNone(pub_settings["whatsapp_number"]["value"])
        self.assertFalse(pub_settings["whatsapp_number"]["is_verified"])

    # NFR-06: SEO endpoints
    def test_seo_endpoints(self):
        robots = self.client.get("/robots.txt")
        self.assertEqual(robots.status_code, 200)
        self.assertIn("Disallow: /admin", robots.get_data(as_text=True))

        sitemap = self.client.get("/sitemap.xml")
        self.assertEqual(sitemap.status_code, 200)
        xml = sitemap.get_data(as_text=True)
        self.assertIn("/products/test-cylinder-pin", xml)
        self.assertNotIn("/products/inactive-draft", xml)


if __name__ == "__main__":
    unittest.main()
