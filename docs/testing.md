# PesaPilot Testing and Quality Assurance

## Backend test files

- `test_app.py` - Application, authentication, workspace, finance, loans, bills and platform integration tests.
- `test_interest_rate_period.py` - Interest-rate conversions, defaults and validation.
- `test_notifications.py` - Notification security, preferences, push subscriptions and delivery.
- `test_platform_affordability.py` - Affordability constraints, risk assessment and repayment schedules.

## Running backend tests

Run from the backend directory:

```bash
cd backend
pytest
```

Run an individual test file:

```bash
pytest tests/test_app.py
pytest tests/test_interest_rate_period.py
pytest tests/test_notifications.py
pytest tests/test_platform_affordability.py
```

## Frontend checks

Use the scripts in `frontend/package.json` for linting and production builds.

## Release verification

- Run backend tests.
- Run frontend lint and production build.
- Verify database migrations.
- Test authentication and workspace permissions.
- Test accounting entries, posting and reversals.
- Test personal and platform lending workflows.
- Test notifications and push delivery.
- Check backend health endpoints.

## Important

This document records inspected test files and coverage areas. It does not claim that tests have been executed or passed. Record actual results during release verification.
