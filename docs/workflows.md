# PesaPilot Business Workflows

## 1. Identity and workspace setup

1. A user registers or logs in.
2. The backend issues JWT access and refresh tokens.
3. The frontend restores the authenticated session.
4. The user selects an available workspace.
5. Workspace membership and role determine access to workspace resources.
6. Business workspaces can be created and managed through invitations and membership operations.

## 2. Workspace accounting

1. A workspace has a functional currency.
2. Financial accounts represent cash, bank, mobile money, savings, investment or credit accounts.
3. Ledger accounts classify transactions into assets, liabilities, equity, income and expenses.
4. Transactions are recorded as journal entries containing journal lines.
5. Draft entries are validated before posting.
6. Posted entries update ledger balances.
7. Posted entries can be reversed through a corresponding reversal entry.

Workspace accounting uses its own financial accounts, ledger accounts and journal entries.

## 3. Budgets and expense categories

1. Expense categories are associated with workspace ledger accounts.
2. Budgets are created for a workspace and may be associated with categories.
3. Budgets can contain category allocations.
4. Financial activity can be reviewed against budget limits.

## 4. Savings goals

1. A user creates a savings goal within a workspace.
2. The goal has a target amount, currency and optional target date.
3. Contributions and withdrawals are recorded as goal movements.
4. Goal movements are linked to journal entries.

## 5. Bills and payments

1. A bill is created with its payee, amount, currency and due date.
2. Bills can be associated with expense categories.
3. A payment is recorded against the bill.
4. Bill payments reference a financial account and journal entry.
5. Reminder services can identify bills requiring attention.

## 6. Personal lending

1. A user records a loan as borrowed or lent.
2. Loan terms include principal, interest configuration, repayment frequency and term.
3. Loan approval and activation follow the loan workflow.
4. Disbursement records connect the loan to a financial account and journal entry.
5. Repayments can be recorded and allocated to instalments.
6. Payments may require confirmation.
7. Linked transactions support confirmation or dispute between participating workspaces.

## 7. Platform lending

1. Platform administrators configure loan products.
2. Customers review available products and check eligibility.
3. Customers submit loan applications and provide application details.
4. Affordability assessments evaluate available financial evidence.
5. An authorized reviewer approves or rejects an application.
6. Approved applications can be converted into platform loans.
7. Loans are funded and disbursed.
8. Repayments are submitted, confirmed, rejected or reversed through the collection workflow.
9. Instalments and late fees are tracked separately.

## 8. Platform accounting and investors

1. Platform accounting maintains a separate set of financial accounts and ledger accounts.
2. Platform journal entries record platform financial activity.
3. Investors can be registered.
4. Contributions and withdrawals are recorded with corresponding journal entries.
5. Loan funding allocations identify platform capital or external investor funding.
6. Funding releases connect loan repayments to their funding allocations.

Platform accounting is independent of workspace accounting.

## 9. Notifications and push delivery

1. Application and service events can generate user notifications.
2. Notifications are associated with users and categories.
3. Users can manage notification preferences.
4. Push subscriptions are registered and stored securely.
5. Pending notification deliveries are processed by the delivery service.
6. Delivery attempts and outcomes are recorded.

## 10. AI Manager

1. The frontend requests the AI Manager overview or submits a question.
2. The backend gathers relevant application data.
3. AI requests use the configured provider when external AI is enabled.
4. External AI consent is passed with the question request.

## 11. Scheduled and operational workflows

The application exposes backend CLI commands for:
- Sending bill reminders.
- Delivering pending push notifications.
- Assessing overdue platform loan late fees.

These commands should be scheduled and monitored in the deployment environment where required.

## Important boundaries

- Workspace accounting and platform accounting are separate systems.
- Personal loans and platform-issued loans have separate models and workflows.
- Workspace membership permissions are distinct from platform-owner authorization.
- The database models, migrations, route handlers and service functions remain the source of truth for exact validation and transaction behavior.
