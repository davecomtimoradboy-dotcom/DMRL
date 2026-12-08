# DAVCOM Laravel API

This directory is reserved for the Laravel backend. The Laravel framework scaffold should be generated here with Composer rather than hand-written, so framework versions, autoloading, and lockfiles are correct.

## Create the Laravel application

From the repository root:

```bash
composer create-project laravel/laravel backend
cd backend
php artisan install:api
```

If the Laravel installer/version used does not provide `install:api`, install and configure Laravel Sanctum using the official documentation for that Laravel version.

## Environment

Configure a dedicated MySQL database in `.env`. Never commit the real `.env` file. Keep `.env.example` free of secrets.

Typical local values:

```dotenv
APP_NAME="DAVCOM API"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=davcom
DB_USERNAME=root
DB_PASSWORD=
```

Then run:

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

## API conventions

Use versioned JSON endpoints under `/api/v1`.

Initial public endpoints:
- `GET /api/v1/services` — published services
- `GET /api/v1/projects` — approved/public projects
- `GET /api/v1/company` — public company profile and contact details
- `POST /api/v1/contact-enquiries` — validate and store an enquiry

Protected admin endpoints (Sanctum):
- CRUD for services, projects, and company profile
- List, view, and update the status of contact enquiries
- Admin authentication and logout

## Initial data model

- `services`: title, slug, summary, body, image_path, is_published, sort_order
- `projects`: title, slug, location, summary, body, image_path, status, is_published
- `contact_enquiries`: name, email, phone, subject, message, status, timestamps
- `company_profiles`: company_name, about, address, phone, email, social_links (JSON)

Add an admin user through a controlled seeder or one-time command. Do not expose public admin registration.

## Security and release checklist

- Validate and rate-limit contact submissions.
- Validate uploads by MIME type, size, and allowed formats; store them on a configured disk.
- Protect admin routes with Sanctum and authorization policies.
- Keep CORS restricted to approved frontend origins.
- Use HTTPS and `APP_DEBUG=false` in production.
- Run migrations and automated tests before deployment.
