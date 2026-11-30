PESAPILOT ENTITY RELATIONSHIP DIAGRAMS

PURPOSE

This document indexes the ERD diagrams for the database structures inspected in the PesaPilot repository. These are logical overview diagrams, not a substitute for the SQLAlchemy models or migration constraints.

DIAGRAMS

1. identity-workspaces.mmd
   Users, profiles, workspaces, memberships and invitations.

2. workspace-finance.mmd
   Workspace accounts, ledger accounts, journal entries and journal lines, plus budgets, expense categories, savings goals and bills.

3. personal-loans.mmd
   Personal loans, installments, payments, allocations, disbursements and linked transactions.

4. platform-accounting-investors.mmd
   Independent platform accounting, investors, contributions, withdrawals and funding allocations.

5. platform-lending.mmd
   Platform products, applications, affordability assessments, loans, installments, disboursements, payments and late fees.

MODELLING NOTES

- Workspace finance records are scoped to a workspace.
- Platform accounting uses separate platform tables and is not the same ledger as workspace accounting.
- Personal loans and platform loans are separate lending domains.
- Some relationships use composite foreign keys to enforce same-workspace or same-loan ownership.
- Optional relationships and lifecycle constraints are simplified where needed for diagram readability.
- Consult backend/app/models and backend/migrations/versions for exact columns, foreign keys, indexes and constraints.

MAINTENANCE

Update these diagrams whenever models or migrations change. Verify every relationship against the current repository before relying on a diagram for a migration or production change.
