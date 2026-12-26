from datetime import datetime, timedelta, timezone
from app.extensions import db
from app.models import Enquiry, Product
from app.utils.validators import clean_text, is_valid_email, is_valid_phone

DUPLICATE_WINDOW_MINUTES = 5


class EnquiryValidationError(Exception):
    def __init__(self, errors: dict, message: str = "Please correct the highlighted fields."):
        super().__init__(message)
        self.errors = errors
        self.message = message


class DuplicateEnquiryError(Exception):
    def __init__(
        self,
        message: str = "A matching enquiry was already submitted recently. Please wait a few minutes before submitting again.",
    ):
        super().__init__(message)
        self.message = message


def create_enquiry(payload: dict) -> Enquiry:
    if not isinstance(payload, dict):
        raise EnquiryValidationError({"form": "Invalid request payload."})

    # Silent honeypot check for automated bots.
    honeypot = clean_text(payload.get("website") or payload.get("company_url"))
    if honeypot:
        raise EnquiryValidationError({"form": "Submission could not be processed."})

    customer_name = clean_text(payload.get("customer_name"), 140)
    email = clean_text(payload.get("email"), 180).lower()
    phone = clean_text(payload.get("phone"), 40)
    subject = clean_text(payload.get("subject"), 200)
    message = clean_text(payload.get("message"), 3000)
    raw_product_id = payload.get("product_id")
    raw_product_slug = clean_text(payload.get("product_slug"), 180)

    errors = {}

    if len(customer_name) < 2:
        errors["customer_name"] = "Please enter your name (at least 2 characters)."

    if not is_valid_email(email):
        errors["email"] = "Please enter a valid email address."

    if not is_valid_phone(phone):
        errors["phone"] = "Please enter a valid telephone number (7–15 digits)."

    if len(subject) < 3:
        errors["subject"] = "Please enter a subject (at least 3 characters)."

    if len(message) < 10:
        errors["message"] = "Please provide enquiry details (at least 10 characters)."

    product_id = None
    if raw_product_id not in (None, ""):
        try:
            candidate_id = int(raw_product_id)
        except (TypeError, ValueError):
            errors["product_id"] = "Invalid product selection."
        else:
            product = Product.query.filter_by(id=candidate_id, is_active=True).first()
            if not product:
                errors["product_id"] = "Selected product is not available."
            else:
                product_id = product.id
    elif raw_product_slug:
        product = Product.query.filter_by(slug=raw_product_slug, is_active=True).first()
        if product:
            product_id = product.id

    if errors:
        raise EnquiryValidationError(errors)

    # Duplicate-submission guard (FR-06).
    cutoff = datetime.now(timezone.utc) - timedelta(minutes=DUPLICATE_WINDOW_MINUTES)
    recent_duplicate = Enquiry.query.filter(
        Enquiry.email == email,
        Enquiry.subject == subject,
        Enquiry.message == message,
        Enquiry.created_at >= cutoff,
    ).first()
    if recent_duplicate:
        raise DuplicateEnquiryError()

    enquiry = Enquiry(
        customer_name=customer_name,
        email=email,
        phone=phone,
        product_id=product_id,
        subject=subject,
        message=message,
        status="New",
    )
    db.session.add(enquiry)
    db.session.commit()
    return enquiry
