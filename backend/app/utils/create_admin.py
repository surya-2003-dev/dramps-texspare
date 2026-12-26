"""Secure CLI script to create or update an administrator account.

Usage:
    python3 -m app.utils.create_admin
    # Or non-interactively via environment variables:
    ADMIN_USERNAME=owner ADMIN_PASSWORD='strong-password' python3 -m app.utils.create_admin
"""

import getpass
import os
import sys

from app import create_app
from app.extensions import db
from app.models import Admin


def upsert_admin(username: str, password: str) -> Admin:
    username = (username or "").strip()
    if len(username) < 3:
        raise ValueError("Username must be at least 3 characters.")
    if len(password or "") < 8:
        raise ValueError("Password must be at least 8 characters.")

    admin = Admin.query.filter_by(username=username).first()
    if admin:
        admin.set_password(password)
        action = "updated"
    else:
        admin = Admin(username=username)
        admin.set_password(password)
        db.session.add(admin)
        action = "created"

    db.session.commit()
    print(f"Administrator account '{username}' {action} successfully.")
    return admin


def main() -> None:
    username = os.getenv("ADMIN_USERNAME")
    password = os.getenv("ADMIN_PASSWORD")

    if not username:
        username = input("Admin username: ").strip()
    if not password:
        password = getpass.getpass("Admin password (min 8 chars): ")
        confirm = getpass.getpass("Confirm password: ")
        if password != confirm:
            print("Error: Passwords do not match.", file=sys.stderr)
            sys.exit(1)

    app = create_app()
    with app.app_context():
        try:
            upsert_admin(username, password)
        except ValueError as exc:
            print(f"Error: {exc}", file=sys.stderr)
            sys.exit(1)


if __name__ == "__main__":
    main()
