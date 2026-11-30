# PesaPilot ERD Diagrams

These diagrams provide a logical overview of the main PesaPilot data relationships.

## Diagrams

1. `identity-workspaces.mmd` - Users, profiles, workspaces, memberships and invitations.
2. `workspace-finance.mmd` - Financial accounts, ledger accounts, journal entries, budgets, savings and bills.
3. `personal-loans.mmd` - Personal loans, instalments, disbursements, payments and linked transactions.
4. `platform-accounting-investors.mmd` - Independent platform accounting, investors, contributions, withdrawals and loan funding.
5. `platform-lending.mmd` - Loan products, applications, affordability, loans, repayments and late fees.

## Important

These are logical diagrams, not a replacement for the SQLAlchemy models or database migrations. The models and migrations are the source of truth for exact columns, constraints, indexes and foreign-key rules.

Workspace accounting and platform accounting are separate accounting systems.
