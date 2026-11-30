# PesaPilot API Reference

## Overview

The backend exposes version 1 REST endpoints under `/api/v1`.
The endpoint list below is generated from Flask route decorators.

## Authentication and access

- Authentication uses JWT access and refresh tokens.
- The frontend sends the access token as a Bearer token.
- Workspace-scoped operations depend on the active workspace and membership permissions.
- Platform-owner operations have additional access checks.
- Verify individual route decorators and handlers before relying on a specific permission requirement.

## Endpoint inventory

### Authentication and workspaces

- `GET /api/v1/auth/health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/sessions`
- `DELETE /api/v1/auth/sessions/<session_id>`
- `POST /api/v1/auth/sessions/revoke-others`
- `POST /api/v1/auth/change-password`
- `GET /api/v1/auth/account-deletion/eligibility`
- `DELETE /api/v1/auth/account-deletion`
- `GET /api/v1/auth/me`
- `GET /api/v1/auth/currencies`
- `PATCH /api/v1/auth/profile`
- `POST /api/v1/auth/workspaces/business`
- `POST /api/v1/auth/workspaces/<workspace_id>/invitations/<invitation_id>/resend`
- `DELETE /api/v1/auth/workspaces/<workspace_id>/invitations/<invitation_id>`
- `PATCH /api/v1/auth/workspaces/<workspace_id>/members/<member_user_id>`
- `DELETE /api/v1/auth/workspaces/<workspace_id>/members/<member_user_id>`
- `POST /api/v1/auth/workspaces/<workspace_id>/transfer-ownership`
- `GET /api/v1/auth/workspaces/<workspace_id>/members`
- `GET /api/v1/auth/workspaces/<workspace_id>/invitations`
- `POST /api/v1/auth/workspaces/<workspace_id>/invitations`
- `POST /api/v1/auth/invitations/accept`

### Workspace finance and accounting

- `GET /api/v1/finance/health`
- `POST /api/v1/finance/accounts`
- `GET /api/v1/finance/accounts`
- `PATCH /api/v1/finance/accounts/<account_id>`
- `DELETE /api/v1/finance/accounts/<account_id>`
- `POST /api/v1/finance/entries`
- `GET /api/v1/finance/accounts/<account_id>/transactions`
- `GET /api/v1/finance/entries`
- `DELETE /api/v1/finance/entries/<entry_id>`
- `POST /api/v1/finance/entries/<entry_id>/post`
- `GET /api/v1/finance/accounts/balances`
- `POST /api/v1/finance/entries/<entry_id>/reverse`
- `GET /api/v1/finance/dashboard`

### Personal loans

- `GET /api/v1/loans/counterparties/search`
- `GET /api/v1/loans`
- `POST /api/v1/loans`
- `PATCH /api/v1/loans/<uuid:loan_id>`
- `GET /api/v1/loans/incoming-requests`
- `POST /api/v1/loans/<uuid:loan_id>/approve`
- `POST /api/v1/loans/<uuid:loan_id>/reject`
- `POST /api/v1/loans/<uuid:loan_id>/activate`
- `POST /api/v1/loans/<uuid:loan_id>/disburse`
- `POST /api/v1/loans/<uuid:loan_id>/payments`
- `PATCH /api/v1/loans/<uuid:loan_id>/payments/<uuid:payment_id>`
- `DELETE /api/v1/loans/<uuid:loan_id>/payments/<uuid:payment_id>`
- `POST /api/v1/loans/<uuid:loan_id>/payments/<uuid:payment_id>/confirm`
- `POST /api/v1/loans/<uuid:loan_id>/linked-disbursement/confirm`
- `POST /api/v1/loans/<uuid:loan_id>/linked-disbursement/dispute`
- `POST /api/v1/loans/<uuid:loan_id>/linked-repayments/<uuid:payment_id>/confirm`
- `GET /api/v1/loans/<uuid:loan_id>`

### Savings goals

- `GET /api/v1/savings`
- `POST /api/v1/savings`
- `POST /api/v1/savings/<goal_id>/contributions`
- `POST /api/v1/savings/<goal_id>/withdrawals`

### AI Manager

- `GET /api/v1/ai-manager/overview`
- `POST /api/v1/ai-manager/ask`

### Budgets and expense categories

- `GET /api/v1/budgets/categories`
- `POST /api/v1/budgets/categories`
- `GET /api/v1/budgets`
- `POST /api/v1/budgets`

### Bills and payments

- `GET /api/v1/bills`
- `POST /api/v1/bills`
- `GET /api/v1/bills/<bill_id>`
- `POST /api/v1/bills/<bill_id>/payments`

### Platform lending and administration

- `GET /api/v1/platform/owner/access`
- `GET /api/v1/platform/owner/users`
- `POST /api/v1/platform/owner/users/<user_id>/verify/<contact_type>`
- `GET /api/v1/platform/owner/reports/portfolio`
- `GET /api/v1/platform/owner/collections`
- `GET /api/v1/platform/owner/applications`
- `POST /api/v1/platform/owner/applications/<application_id>/decision`
- `POST /api/v1/platform/owner/applications/<application_id>/create-loan`
- `GET /api/v1/platform/owner/investors`
- `POST /api/v1/platform/owner/investors`
- `GET /api/v1/platform/owner/investors/<investor_id>`
- `POST /api/v1/platform/owner/investors/<investor_id>/contributions`
- `POST /api/v1/platform/owner/investors/<investor_id>/withdrawals`
- `POST /api/v1/platform/owner/investors/contributions/<contribution_id>/reverse`
- `POST /api/v1/platform/owner/investors/withdrawals/<withdrawal_id>/reverse`
- `GET /api/v1/platform/owner/loans`
- `GET /api/v1/platform/owner/loans/<loan_id>`
- `GET /api/v1/platform/owner/loans/<loan_id>/customer-accounts`
- `POST /api/v1/platform/owner/loans/<loan_id>/disburse`
- `POST /api/v1/platform/owner/collections/payments/<payment_id>/confirm`
- `POST /api/v1/platform/owner/collections/payments/<payment_id>/reject`
- `POST /api/v1/platform/owner/collections/payments/<payment_id>/reverse`
- `POST /api/v1/platform/loans/<loan_id>/late-fee-payments`
- `POST /api/v1/platform/owner/collections/late-fee-payments/<payment_id>/confirm`
- `POST /api/v1/platform/owner/collections/late-fee-payments/<payment_id>/reject`
- `POST /api/v1/platform/owner/collections/late-fee-payments/<payment_id>/reverse`
- `GET /api/v1/platform/loans`
- `GET /api/v1/platform/loans/<loan_id>`
- `POST /api/v1/platform/loans/<loan_id>/payments`
- `GET /api/v1/platform/owner/accounting-settings`
- `PUT /api/v1/platform/owner/accounting-settings`
- `POST /api/v1/platform/owner/financial-accounts`
- `GET /api/v1/platform/owner/financial-accounts`
- `GET /api/v1/platform/owner/products`
- `POST /api/v1/platform/owner/products`
- `PATCH /api/v1/platform/owner/products/<product_id>`
- `POST /api/v1/platform/eligibility`
- `GET /api/v1/platform/products`
- `GET /api/v1/platform/receiving-accounts/<product_id>`
- `POST /api/v1/platform/applications`
- `GET /api/v1/platform/applications`
- `DELETE /api/v1/platform/applications/<application_id>`

### Notifications and push delivery

- `GET /api/v1/notifications`
- `GET /api/v1/notifications/unread-count`
- `PATCH /api/v1/notifications/<uuid:notification_id>/read`
- `POST /api/v1/notifications/read-all`
- `GET /api/v1/notifications/preferences`
- `PATCH /api/v1/notifications/preferences`
- `GET /api/v1/notifications/push/public-key`
- `POST /api/v1/notifications/push/subscribe`
- `DELETE /api/v1/notifications/push/subscribe`

## Notes

This inventory records route methods and paths. It does not define request or response schemas,
business rules, authentication exceptions, or permission requirements. Those must be documented
from the corresponding route handlers and service functions.

The source inventory is `docs/api-endpoints-inventory.txt`.
