# UPZ University Management System

React and Laravel foundation for the University of Prizren management platform.

## Project layout

- `frontend/` — React, TypeScript and Vite public site and portal preview.
- `backend/` — Laravel 13 JSON API.
- `docs/architecture/` — architecture decisions and their consequences.
- `UpzTemplate/` — original HTML template kept unchanged; selected visual assets are copied into the frontend public folder.

## Recommended local setup: Docker Compose

Docker Compose provides PHP 8.3 and an isolated MySQL 8.4 database. It does not
connect to or modify the XAMPP database `uni_management`. The API listens on
`127.0.0.1:8001`; MySQL is published on `127.0.0.1:3307`, avoiding the usual
XAMPP ports.

1. Install Docker Desktop with Docker Compose v2 and Node.js LTS.
2. From the project root, copy `.env.docker.example` to `.env.docker` and set
   non-empty, local-only values for `UPZ_DB_PASSWORD` and
   `UPZ_DB_ROOT_PASSWORD`. Do not use production credentials.
3. Start the API and database:

   ```powershell
   docker compose --env-file .env.docker up --build -d
   ```

4. Confirm the API and database connection:

   ```powershell
   Invoke-RestMethod http://127.0.0.1:8001/api/health
   ```

   The versioned health endpoint is also available at
   `http://127.0.0.1:8001/api/v1/health`.
5. To point the frontend at this Docker API, add
   `VITE_API_PROXY_TARGET=http://127.0.0.1:8001` to
   `frontend/.env.local`. The default remains `http://127.0.0.1:8000` for the
   existing XAMPP workflow. Then start the frontend:

   ```powershell
   Set-Location frontend
   npm install
   npm run dev
   ```

6. Open `http://127.0.0.1:5173`. To stop the containers while preserving the
   development database, run from the project root:

   ```powershell
   docker compose --env-file .env.docker down
   ```

   `docker compose down -v` also deletes the local MySQL data volume; use it
   only when you intentionally want to erase that development database.

After changing backend code or dependencies, rebuild the API image with:

```powershell
docker compose --env-file .env.docker up --build -d api
docker compose --env-file .env.docker exec api php artisan test
```

Docker Compose does not run migrations or seed data. No migration should be
run against `uni_management` until the domain model and migration plan have
been reviewed.

## Existing XAMPP setup

The existing local API can continue using MySQL on port 3306 and Laravel on
port 8000. Use PHP 8.3 or newer with `pdo_mysql`, `openssl`, `mbstring`,
`fileinfo`, `curl`, and `zip` enabled. Configure the ignored
`backend/.env` with the intended local database values, then start Laravel
from `backend/`:

```powershell
php artisan serve --host=127.0.0.1 --port=8000 --no-reload
```

In another terminal, run the frontend commands above. The XAMPP database may
be configured as `uni_management` for the health check; that check runs only
`SELECT 1` and does not read or change academic records.

## Architecture

The current decisions for API versioning, MySQL, queue/Redis, private file
storage, environment configuration, and local containers are recorded in
[ADR-0001](docs/architecture/ADR-0001-development-runtime.md). Revisit the
decisions as institutional requirements and measured workload become clear.

## Current scope

The UI includes the public university site, admissions/faculty/news/contact
screens, portal sign-in preview, an administrative dashboard, and
navigation/data-table layouts for academic structure, calendar, staff,
courses, timetable, rooms/devices, QR attendance, exams, grades, assignments,
documents, announcements, reports, security/audit, and settings. The student
registry has a dedicated preview workflow with filters, search, sorting,
pagination, a profile drawer, local-only creation, and CSV export.

Authentication, authorization policies, real academic workflows, mobile apps,
and writes to the university database are not enabled yet. Student registry
records are illustrative, browser-only data. Confirm the institution's
identity, privacy, and academic policies before connecting real records.
