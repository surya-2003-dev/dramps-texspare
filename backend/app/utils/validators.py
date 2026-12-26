import re

EMAIL_REGEX = re.compile(r"^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$")
PHONE_ALLOWED_REGEX = re.compile(r"^[+\d\s().-]+$")


def clean_text(value, max_length: int | None = None) -> str:
    if value is None:
        return ""
    text = str(value).strip()
    # Strip ASCII control characters except newline/tab for multi-line messages.
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", text)
    if max_length is not None:
        text = text[:max_length]
    return text


def is_valid_email(email: str) -> bool:
    if not email or len(email) > 180:
        return False
    return bool(EMAIL_REGEX.match(email))


def is_valid_phone(phone: str) -> bool:
    if not phone or len(phone) > 40:
        return False
    if not PHONE_ALLOWED_REGEX.match(phone):
        return False
    digits = re.sub(r"\D", "", phone)
    return 7 <= len(digits) <= 15
