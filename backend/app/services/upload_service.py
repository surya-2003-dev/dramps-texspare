from io import BytesIO
from pathlib import Path
from uuid import uuid4
from PIL import Image, ImageOps, UnidentifiedImageError
from flask import current_app

MAX_DIMENSION = 1600
EXTENSION_FORMAT_MAP = {
    "jpg": "JPEG",
    "jpeg": "JPEG",
    "png": "PNG",
    "webp": "WEBP",
}


class UploadValidationError(Exception):
    pass


def save_product_image(file_storage) -> str:
    if not file_storage or not file_storage.filename:
        raise UploadValidationError("No image file selected.")

    filename = Path(file_storage.filename).name
    if "." not in filename:
        raise UploadValidationError("File must have an image extension (.png, .jpg, .jpeg, .webp).")

    ext = filename.rsplit(".", 1)[1].lower()
    allowed = current_app.config.get("ALLOWED_IMAGE_EXTENSIONS", {"png", "jpg", "jpeg", "webp"})
    if ext not in allowed or ext not in EXTENSION_FORMAT_MAP:
        raise UploadValidationError("Unsupported image format. Allowed: PNG, JPG, JPEG, WEBP.")

    raw_bytes = file_storage.read()
    if not raw_bytes:
        raise UploadValidationError("Uploaded file is empty.")

    try:
        with Image.open(BytesIO(raw_bytes)) as img:
            img.verify()
        with Image.open(BytesIO(raw_bytes)) as img:
            img = ImageOps.exif_transpose(img)
            if max(img.size) > MAX_DIMENSION:
                img.thumbnail((MAX_DIMENSION, MAX_DIMENSION), Image.Resampling.LANCZOS)

            target_format = EXTENSION_FORMAT_MAP[ext]
            if target_format == "JPEG" and img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGB")

            upload_dir = Path(current_app.config["UPLOAD_FOLDER"]).resolve()
            upload_dir.mkdir(parents=True, exist_ok=True)
            stored_name = f"{uuid4().hex}.{ext}"
            target_path = upload_dir / stored_name

            save_kwargs = {"optimize": True}
            if target_format in ("JPEG", "WEBP"):
                save_kwargs["quality"] = 85

            img.save(target_path, format=target_format, **save_kwargs)
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise UploadValidationError("File is not a valid image.") from exc

    return f"/uploads/{stored_name}"
