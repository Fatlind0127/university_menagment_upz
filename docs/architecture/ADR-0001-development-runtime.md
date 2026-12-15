# ADR-0001: MVP application and development runtime

- Status: Accepted for the MVP foundation
- Scope: Local development and the initial API boundary
- Date: 2026-12-15

## Context

The project already has a React/Vite frontend, a Laravel 13 API, and a local
XAMPP MySQL database named `uni_management`. The existing schema is not yet the
approved application data model. Local development must not accidentally run
migrations against that database.

## Decisions

1. **Application boundary:** Keep the public site and portal in React. Use
   Laravel 13 / PHP 8.3 as a JSON REST API that can later serve web, mobile,
   and kiosk clients. Put new business endpoints under `/api/v1`. Keep
   `/api/health` as a compatibility health check and expose the same check at
   `/api/v1/health`.
2. **Relational database:** Use MySQL 8.4 for the isolated Docker development
   stack. Its database is `upz_local`; the container publishes on loopback port
   3307 so it does not collide with XAMPP's MySQL port. The existing
   `uni_management` database remains a separately configured local option.
3. **Queues and Redis:** Do not add Redis to the MVP stack. Keep the current
   synchronous queue driver until real asynchronous workflows are introduced.
   Start durable background jobs on Laravel's database queue when there is a
   concrete workload and its migrations/worker are ready. Revisit Redis only
   when measured queue or cache load justifies another service.
4. **File storage:** Use Laravel's private `local` disk in development. Store
   file metadata and access policy in the database; never make student or staff
   records public by placing them on the public disk. Use private
   S3-compatible object storage in a deployed environment, with authorized
   downloads, validation, scanning, and retention rules designed before
   accepting real documents.
5. **Configuration and secrets:** Read environment-specific values from
   environment variables and ignored `.env` files. Keep only safe local
   defaults in examples. The Docker Compose environment file is local-only and
   must not contain production credentials.
6. **Local runtime:** Use Docker Compose with a PHP 8.3 API container and an
   isolated MySQL 8.4 container. Bind published ports to `127.0.0.1`. Keep the
   React/Vite development server on the host. Do not run migrations
   automatically when containers start.

## Consequences

- A fresh checkout can start the API and a clean MySQL database without
  touching XAMPP or the existing `uni_management` schema.
- Docker's API is available at `http://127.0.0.1:8001`; the current XAMPP
  workflow may continue using port 8000. Vite's proxy target can be overridden
  with `VITE_API_PROXY_TARGET`.
- The isolated database initially has no application tables. Add reviewed,
  forward-only migrations only after the domain model and data ownership are
  agreed. The health endpoint needs only a database connection and does not
  imply that migrations have run.
- Synchronous jobs are not durable. Before enabling email, imports, reports,
  or other long-running workflows, define retry/idempotency behavior, add the
  appropriate queue schema, and run a worker.
- This is a development setup, not a production deployment architecture.
  Production still needs institutional decisions for authentication, access
  scopes, backups, monitoring, secrets, file retention, and disaster recovery.

## Local commands

See the root [README](../../README.md) for Windows/XAMPP and Docker Compose
instructions, ports, health checks, and safe shutdown steps.
