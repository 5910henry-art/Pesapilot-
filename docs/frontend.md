PESAPILOT FRONTEND DOCUMENTATION

1. OVERVIEW

The frontend is a React single-page application built with Vite. It communicates with the backend through the versioned API.

2. ROUTING

Public routes:
- /login
- /register

Authenticated workspace routes:
- /
- /accounts
- /transactions
- /budgets
- /savings
- /loans
- /lending
- /bills
- /expenses
- /ai-manager
- /settings
- /workspace-invitation

Platform-owner routes:
- /platform-owner
- /platform-owner/products
- /platform-owner/applications
- /platform-owner/loans
- /platform-owner/investors
- /platform-owner/user-verification
- /platform-owner/collections
- /platform-owner/funding
- /platform-owner/accounting

3. AUTHENTICATION AND ACCESS

ProtectedRoute checks authentication and redirects unauthenticated users to /login.

PlatformOwnerRoute checks platform-owner access through the backend endpoint /platform/owner/access.

4. CONTEXTS

AuthContext manages the signed-in user, profile, workspaces, selected workspace and authentication state.

AccountsContext manages workspace account and balance data.

ToastContext provides application feedback messages.

5. API CLIENT

The API client is located at frontend/src/api/client.js.

The API base path is /api/v1.

Access and refresh tokens are stored in sessionStorage. The selected workspace is stored in localStorage.

The client attaches the access token to API requests. On eligible 401 responses, it attempts to refresh the session and retry the request.

6. FEATURE AREAS

The frontend includes dashboard, accounts, transactions, budgets, savings, loans, platform lending, bills, expenses, AI Manager and settings pages.

Platform-owner pages support administration of products, applications, loans, investors, customer verification, collections, funding and platform accounting.

7. SHARED COMPONENTS

Inspected shared components include notification center, PWA update prompt, protected routes, platform-owner route guard, session expiry guard, skeleton loading UI and transaction entry form.

8. BUILD AND DEVELOPMENT

The frontend uses Vite. Package scripts include development, production build, lint and preview commands.

9. SOURCE LAYOUT

Pages are in frontend/src/pages.
Reusable components are in frontend/src/components.
Contexts are in frontend/src/context.
Layouts are in frontend/src/layouts.
API client code is in frontend/src/api.
