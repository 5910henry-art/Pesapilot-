PESAPILOT DATABASE DOCUMENTATION

1. OVERVIEW

PesaPilot uses PostgreSQL with SQLAlchemy models and Alembic migrations. The database contains workspace-scoped personal finance records and a separate set of platform-level lending and accounting records.

2. IDENTITY AND WORKSPACES

Core identity tables:
- users
- user_profiles
- refresh_tokens
- audit_logs

Workspace tables:
- workspaces
- workspace_members
- workspace_invitations
- business_profiles

A user can belong to multiple workspaces. Workspace membership roles include owner, admin, member and viewer. Workspace invitations have pending, accepted or revoked states.

3. CURRENCIES AND EXCHANGE RATES

currencies stores supported currency codes and minor-unit precision.

exchange_rates stores base and quote currencies, a positive exchange rate, effective timestamp and source.

4. WORKSPACE ACCOUNTING

Workspace accounting uses four main tables:
- financial_accounts
- ledger_accounts
- journal_entries
- journal_lines

Financial accounts represent cash, bank, mobile money, savings, investment or credit accounts.

Ledger accounts are classified as asset, liability, equity, income or expense. Each has a normal debit or credit balance.

Journal entries have draft, posted or reversed states. Journal lines store debit and credit amounts in transaction currency and functional currency, together with exchange-rate information.

5. PERSONAL FINANCE

Expense and budget tables:
- expense_categories
- budgets
- budget_category_allocations

Savings tables:
- savings_goals
- savings_goal_movements

Bill tables:
- bills
- bill_payments

These records are associated with a workspace. Relevant composite foreign keys help ensure that related records belong to the same workspace.

6. PERSONAL LOANS

Personal lending tables:
- personal_loans
- loan_installments
- loan_payments
- loan_payment_allocations
- loan_disbursements
- linked_loan_transactions

The schema supports loan direction, repayment schedules, payment allocation, disbursement records and linked transactions between workspaces.

7. NOTIFICATIONS

Notification tables:
- notifications
- notification_preferences
- push_subscriptions
- notification_deliveries

Push subscription data includes protected endpoint and key material. Delivery records track status, attempts and errors.

8. PLATFORM ADMINISTRATION

platform_admins stores platform administrator access independently from workspace membership.

9. PLATFORM ACCOUNTING

Platform accounting has its own independent tables:
- platform_accounting_settings
- platform_financial_accounts
- platform_ledger_accounts
- platform_journal_entries
- platform_journal_lines

These tables are separate from workspace accounting. Platform accounting uses a centrally configured functional currency.

10. PLATFORM INVESTORS AND FUNDING

Investor and funding tables:
- platform_investors
- platform_investor_contributions
- platform_investor_withdrawals
- platform_loan_funding_allocations
- platform_loan_funding_releases

Funding allocations distinguish PesaPilot capital from external investor funding.

11. PLATFORM LENDING

Platform lending tables:
- platform_loan_products
- platform_loan_applications
- platform_loan_application_details
- platform_loan_affordability_assessments
- platform_loans
- platform_loan_installments
- platform_loan_disbursements
- platform_loan_payments
- platform_loan_payment_allocations
- platform_loan_late_fees
- platform_loan_late_fee_payments
- platform_loan_late_fee_payment_allocations

The schema supports product configuration, applications, affordability assessments, loan approval, disbursement, repayment allocation and late-fee tracking.

12. RELATIONSHIP AND INTEGRITY RULES

The models use primary keys, foreign keys, unique constraints, check constraints and indexes.

Workspace-owned records use workspace identifiers in relationships and, where applicable, composite foreign keys to prevent cross-workspace references.

Money values are commonly stored as integer minor units. Exchange rates use high-precision numeric fields.

13. MIGRATIONS

Database schema changes are maintained in backend/migrations/versions and managed by Flask-Migrate/Alembic.

The migration history inspected in this repository forms a sequential revision chain.

14. SOURCE OF TRUTH

The SQLAlchemy models in backend/app/models and the migration files define the implemented schema. This document is a structural overview; consult those files for exact column types, defaults, indexes and constraint definitions.
