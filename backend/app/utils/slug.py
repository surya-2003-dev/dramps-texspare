import re


def slugify(text: str, fallback: str = "item") -> str:
    raw = (text or "").strip().lower()
    raw = re.sub(r"[^a-z0-9\s-]", "", raw)
    raw = re.sub(r"[\s_-]+", "-", raw).strip("-")
    return raw or fallback


def make_unique_slug(model_cls, base_text: str, exclude_id: int | None = None) -> str:
    base = slugify(base_text)
    candidate = base
    counter = 2
    while True:
        query = model_cls.query.filter_by(slug=candidate)
        if exclude_id is not None:
            query = query.filter(model_cls.id != exclude_id)
        if query.first() is None:
            return candidate
        candidate = f"{base}-{counter}"
        counter += 1
