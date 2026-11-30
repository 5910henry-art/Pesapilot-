PESAPILOT SYSTEM ARCHITECTURE

1. SYSTEM OVERVIEW

PesaPilot is a personal finance management and lending platform.

The inspected system consists of a React frontend, a Flask backend and a PostgreSQL database.

2. TECHNOLOGY STACK

Frontend
React 19
React Router
Vite
JavaScript
Lucide React
Vite PWA

Backend
Python
Flask
Flask-SQLAlchemy
Flask-Migrate
Flask-JWT-Extended
Flask-CORS
Psycopg
Cryptography
PyWebPush

Database
PostgreSQL
SQLAlchemy ORM
Alembic migrations

3. FRONTEND

The frontend includes dashboard, accounts, transactions, budgets, savings, loans, lending, bills, expenses, AI Manager and settings.

Platform-owner pages provide administration of lending products, applications, loans, investors, verification, collections, funding and accounting.

Authentication and account data are managed through React contexts. The API client handles authorization tokens and token refresh.

4. BACKEND

The backend uses Flask modules for authentication, finance, budgets, bills, savings, loans, platform operations, AI Manager and notifications.

Business logic is separated into service modules.

5. ACCOUNTING

PesaPilot has two independent double-entry accounting systems.

Workspace accounting uses financial_accounts, ledger_accounts, journal_entries and journal_lines.

Platform accounting uses platform_financial_accounts, platform_ledger_accounts, platform_journal_entries and platform_journal_lines.

Workspace functional currency is configured per workspace. Platform functional currency is configured centrally.

6. LENDING

The system contains personal lending workflows and platform-owned lending workflows.

Platform lending includes products, applications, affordability assessments, approvals, loans, installments, disbursements, repayments, investor funding and late fees.

7. AUTHENTICATION

The backend uses JWT access tokens and refresh-token sessions.

Workspace membership roles are separate from platform administrator roles.

8. API

The API base path is /api/v1.

Authentication: /api/v1/auth
Finance: /api/v1/finance
Loans: /api/v1/loans
Savings: /api/v1/savings
AI Manager: /api/v1/ai-manager
Budgets: /api/v1/budgets
Bills: /api/v1/bills
Platform: /api/v1/platform
Notifications: /api/v1/notifications

Health checks are available at /api/v1/health and /api/v1/health/db.

9. OPERATIONAL TASKS

The application registers commands for platform late-fee assessment, bill reminders and push notification delivery.

10. FURTHER DOCUMENTATION

Detailed backend, frontend, database, API, security, deployment and testing documentation will be maintained in separate files.
