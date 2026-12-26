# Dramps Texspare Mfg Co.

Professional B2B company website, product catalogue, and customer enquiry system for **Dramps Texspare Mfg Co.** (771 Choodikotta, Mahe – 673310, Kerala, India).

Source of truth: [`docs/SRS.md`](docs/SRS.md) (SRS Version 1.0).

## Project Status

- **Milestone 1 (Project Initialization):** Complete
- **Milestone 2 (Homepage UI & Visual Identity):** Complete
- **Milestone 3 (Product Catalogue, Search, Filters & Detail Pages):** Complete
- **Milestone 4 (Customer Enquiries & WhatsApp Integration):** Complete
- **Milestone 5 (Company Information — About Us & Contact Us):** Complete
- **Milestone 6 (Admin Dashboard & Auth):** Complete
- **Milestone 7 (Testing, Security, Accessibility & Optimization):** Complete
- **Milestone 8 (Production Deployment Configs):** Ready (awaiting verified Section 15 business info, domain & HTTPS host)

## Architecture

- **Frontend:** React.js + Vite + Tailwind CSS (`frontend/`) — code-split Admin routes via `React.lazy`
- **Backend:** Python Flask + SQLAlchemy + SQLite (`backend/`) — REST JSON API (MySQL-ready via `DATABASE_URL`)
- **Security:** Werkzeug password hashing, Flask-Login HttpOnly/SameSite sessions, Flask-WTF CSRF tokens, Flask-Limiter rate limiting, honeypot & duplicate enquiry guard, Pillow image upload validation with UUID filenames, security response headers
- **Brand Palette:** Navy `#102B49`, Steel `#244D70`, Gold `#D6A84B`, white & light grey backgrounds

## Quick Start

### 1. Backend Setup (Flask)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Generate a strong SECRET_KEY in .env before running
python3 -m app.utils.seed
python3 -m app.utils.create_admin
python3 run.py
```

The API server runs at `http://127.0.0.1:5000`.

### 2. Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` and `/uploads` requests to `http://127.0.0.1:5000`.

### 3. Run Automated Tests & Production Build

```bash
# Backend SRS test suite (isolated in-memory SQLite DB)
cd backend
.venv/bin/python -m unittest discover -s tests -v

# Frontend production bundle
cd ../frontend
npm run build
```

## REST API Reference

### Public Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/csrf-token` | Issue CSRF token for SPA forms (`X-CSRFToken` header) |
| `GET` | `/api/settings/public` | Verified company details (`null` / `is_verified: false` for pending items) |
| `GET` | `/api/categories` | Active categories (`?featured=true`) with active product counts |
| `GET` | `/api/products` | Active products (`?q=`, `?category=`, `?featured=true`, `?page=`, `?per_page=`) |
| `GET` | `/api/products/<slug>` | Single active product detail (includes verified `specifications`) |
| `POST` | `/api/enquiries` | Submit enquiry (CSRF, rate-limited, honeypot + 5-min duplicate guard) |
| `GET` | `/uploads/<filename>` | Serve uploaded product images safely |
| `GET` | `/robots.txt` / `/sitemap.xml` | Dynamic SEO endpoints |

### Authentication & Protected Admin Endpoints (`@login_required`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Admin login (rate-limited, session reset) |
| `POST` | `/api/auth/logout` | Admin logout |
| `GET` | `/api/auth/me` | Current session state |
| `GET` | `/api/admin/overview` | Counts & 5 recent enquiries |
| `GET/POST` | `/api/admin/categories` | List / create categories |
| `PUT/DELETE` | `/api/admin/categories/<id>` | Update / delete empty category (`409` if products exist) |
| `GET/POST` | `/api/admin/products` | List / create products |
| `PUT/DELETE` | `/api/admin/products/<id>` | Update / delete product (preserves enquiries via `SET NULL`) |
| `POST` | `/api/admin/uploads` | Multipart image upload (`png`, `jpg`, `jpeg`, `webp`) |
| `GET` | `/api/admin/enquiries` | Paginated enquiry list (`?status=`, `?q=`, `?page=`) |
| `GET` | `/api/admin/enquiries/<id>` | Single enquiry detail |
| `PATCH` | `/api/admin/enquiries/<id>/status` | Update status (`New`, `In Progress`, `Responded`, `Closed`) |
| `GET/PUT` | `/api/admin/settings` | Configure company contact details & `is_verified` flags |

## Milestone 8 — Pre-Launch & Deployment Checklist

Before publishing to production (per SRS Section 15):

- [ ] Replace interim `BrandLogo` mark with official company logo
- [ ] Add & mark **Verified** in `/admin/settings`: telephone number, WhatsApp number (with country code), official email, and Google Maps embed URL
- [ ] Upload authentic product photographs, verified descriptions, and verified technical specifications via `/admin/products`
- [ ] Set `FLASK_ENV=production`, strong `SECRET_KEY`, `SITE_URL=https://<domain>`, and persistent `DATABASE_URL` (SQLite with backups or MySQL)
- [ ] Serve Flask via `gunicorn -w 2 -b 127.0.0.1:5000 run:app` behind HTTPS reverse proxy (Nginx/Caddy) serving `frontend/dist/`
- [ ] Run final smoke test of `TC01`–`TC12` against the live HTTPS domain

### Docker Compose Deployment (Optional)

```bash
# 1. Configure backend/.env with production SECRET_KEY and SITE_URL=https://<your-domain>
# 2. Build and start services
docker compose up -d --build
# 3. Seed verified categories/settings and create the administrator account
docker compose exec backend python -m app.utils.seed
docker compose exec backend python -m app.utils.create_admin
```

Place a TLS-terminating reverse proxy (e.g., Caddy, Nginx + Certbot, or Cloudflare) in front of port `80` so HTTPS is enforced and `Secure` session cookies work as configured in `FLASK_ENV=production`.
