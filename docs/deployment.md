# PesaPilot Deployment Guide

## 1. Application architecture

PesaPilot consists of:
- A React frontend built with Vite.
- A Flask REST API backend.
- A PostgreSQL database.
- Background and scheduled service operations.

## 2. Backend requirements

The backend uses:
- Python 3.
- Flask and Flask extensions.
- SQLAlchemy and Flask-Migrate.
- PostgreSQL with the psycopg driver.
- Gunicorn for production serving.

Install dependencies using the backend requirements file.

## 3. Frontend requirements

The frontend uses:
- React.
- React Router.
- Vite.
- Vite PWA support.

Install dependencies using the frontend package configuration and build the production frontend.

## 4. Environment configuration

Configure deployment environment variables for:
- DATABASE_URL
- SECRET_KEY
- JWT_SECRET_KEY
- IDENTITY_ENCRYPTION_KEY
- CORS_ORIGINS
- VAPID_PUBLIC_KEY
- VAPID_PRIVATE_KEY
- VAPID_CLAIMS_SUBJECT
- AI_EXTERNAL_ENABLED
- AI_PROVIDER
- GROQ_API_KEY
- GROQ_MODEL
- GROQ_API_URL
- AI_REQUEST_TIMEOUT

Use secure production values. Never commit real credentials or encryption keys.

## 5. Database

- PostgreSQL is required.
- The application uses the `pesapilot` database schema.
- Database connections configure UTC timezone.
- Database migrations are managed through Flask-Migrate.
- Apply migrations as part of a controlled deployment process.
- Back up the database before production migrations.

## 6. Backend startup

Use the Flask application factory in `backend/app`.

For production, serve the application through Gunicorn rather than the Flask development server.

The production process should:
- Load production configuration.
- Connect to PostgreSQL.
- Run with appropriate worker and timeout settings.
- Expose only the intended API routes.
- Send logs to the deployment logging system.

## 7. Frontend deployment

Build the frontend using the Vite production build command.

Deploy the generated frontend assets to the configured hosting provider.

Configure the frontend API base URL and ensure that the backend CORS configuration allows the deployed frontend origin.

## 8. Health checks

The backend exposes:
- `/api/v1/health`
- `/api/v1/health/db`

The database health endpoint checks database connectivity.

Use these endpoints for deployment health monitoring.

## 9. Scheduled operations

The backend provides these CLI operations:

- `send-bill-reminders`
- `deliver-push-notifications`
- `platform-assess-late-fees`

The late-fee assessment command accepts an as-of date and actor UUID, with a configurable batch size.

Schedule these operations according to business requirements. Prevent overlapping executions where necessary and monitor failures.

## 10. Deployment checklist

- [ ] Configure production environment variables.
- [ ] Provision PostgreSQL.
- [ ] Back up existing production data.
- [ ] Apply database migrations.
- [ ] Build and deploy the frontend.
- [ ] Deploy the Flask backend using Gunicorn.
- [ ] Configure CORS and frontend API connectivity.
- [ ] Verify both health endpoints.
- [ ] Configure scheduled operations.
- [ ] Verify notification and push delivery configuration.
- [ ] Verify logging, monitoring and database backups.

## Important

This guide describes the repository's deployment architecture and operational requirements. Exact hosting-provider settings, CI/CD procedures, domain configuration and production infrastructure must be documented from the actual deployment environment.
