PESAPILOT BACKEND DOCUMENTATION

1. OVERVIEW

The backend is a Python Flask application using the application factory pattern. It exposes versioned REST API endpoints under /api/v1 and uses PostgreSQL for persistent data.

2. APPLICATION MODULES

The backend contains these feature modules:

auth
User registration, login, profile, sessions, workspaces and invitations.

finance
Accounts, ledger entries, balances, transactions and dashboard data.

budgets
Budget creation, category allocations and budget tracking.

bills
Bill records, payments and bill-related operations.

savings
Savings goals, contributions, withdrawals and movements.

loans
Personal loans, installments, payments and linked loan transactions.

platform
Platform-owner administration, lending products, applications, funding, collections and platform accounting.

ai_manager
AI Manager overview and user questions.

notifications
In-app notifications, preferences and push notification subscriptions.

3. SERVICE LAYER

Business logic is separated into service modules.

accounting.py
Workspace double-entry accounting, journal creation, posting and reversals.

platform_accounting.py
Independent platform accounting and journal operations.

loan_schedules.py
Loan repayment schedule calculations.

loan_repayments.py
Personal loan repayment operations.

platform_lending.py
Platform loan applications and lending decisions.

platform_affordability.py
Affordability assessment support.

platform_affordability_evidence.py
Evidence used by affordability assessments.

platform_lending.py and related platform services
Platform lending workflows and supporting operations.

bill_reminders.py
Bill reminder processing.

notifications.py
Notification creation and management.

push_delivery.py
Push notification delivery.

push_security.py
Push subscription security controls.

identity.py
Identity-related service operations.

ai_manager/data_service.py
AI Manager data preparation.

ai_manager/rules_engine.py
AI Manager rule processing.

ai_manager/providers/groq.py
Groq provider integration.

4. APPLICATION INITIALIZATION

The Flask application is created through create_app() in backend/app/__init__.py.

Initialization configures the database, migrations, JWT, CORS and feature blueprints.

PostgreSQL connections configure the pesapilot schema search path and UTC timezone.

JWT token validation checks user status and refresh-token session validity.

5. CONFIGURATION

Configuration is loaded through the backend configuration module and environment variables.

Important configuration categories include:
- Database connection
- Flask and JWT signing secrets
- Identity encryption key
- CORS allowed origins
- JWT access and refresh token lifetimes
- AI provider and external AI settings
- Push notification VAPID settings
- Database connection pool settings

Actual secret values must never be included in documentation.

6. DATABASE AND MIGRATIONS

The backend uses Flask-SQLAlchemy and Flask-Migrate. Schema changes are managed through Alembic migration files in backend/migrations/versions.

7. COMMAND-LINE OPERATIONS

The application registers these operational commands:

platform-assess-late-fees
Assesses overdue platform loan late fees.

send-bill-reminders
Processes bill reminders.

deliver-push-notifications
Processes pending push notification deliveries.

8. ACCOUNTING TRANSACTION SAFETY

Workspace journal entries must balance in functional currency before posting.

Posted workspace entries can be reversed through a separate reversal entry. Original entries are marked reversed.

Platform accounting uses its own ledger and journal tables and has separate posting and reversal services.

9. TESTS

Backend tests are located in backend/tests. Inspected test files cover application routes, interest-rate periods, notifications and platform affordability.

Test coverage inventory does not imply that the tests have been executed successfully.
