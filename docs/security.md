# PesaPilot Security Architecture

## 1. Authentication

- User authentication uses JWT access and refresh tokens.
- Access tokens are sent through the HTTP Authorization Bearer header.
- Refresh tokens are stored as hashes in the database.
- Refresh tokens support session identification and revocation.
- Password changes and logout operations are provided through the authentication API.

## 2. Session management

- Users can list their active sessions.
- Individual sessions can be revoked.
- Other sessions can be revoked without necessarily ending the current session.
- JWT validation checks user activity and, where applicable, refresh-token session state.
- Expired or revoked sessions must not be accepted.

## 3. Workspace authorization

- Workspace data is associated with a workspace identifier.
- Workspace membership defines the user's relationship with a workspace.
- Membership roles include owner, admin, member and viewer.
- Workspace-scoped database relationships use composite foreign keys in several models.
- API handlers must enforce workspace membership and role permissions before accessing or modifying workspace resources.

## 4. Platform authorization

- Platform administration is separate from workspace membership.
- Platform administrators are represented by platform admin records.
- Platform-owner frontend routes perform an access check against the platform API.
- Backend platform-owner endpoints must enforce authorization independently of frontend route protection.

## 5. Database and transaction integrity

- PostgreSQL is the configured database.
- Database connections use the configured application schema and UTC timezone.
- Financial amounts use integer minor units.
- Accounting operations validate journal entries before posting.
- Database constraints and foreign keys protect important relationships.
- Audit logs record selected security and financial actions.

## 6. Sensitive information

- Passwords are stored as password hashes rather than plaintext.
- Refresh tokens are stored as hashes.
- Platform loan application identity information includes encrypted national ID data.
- Push subscription endpoints and keys are encrypted at rest.
- Encryption keys must be supplied through secure deployment configuration.
- Secrets must never be committed to source control or included in logs.

## 7. Push notification security

- Push subscriptions are associated with authenticated users.
- Subscription ownership is checked during subscription operations.
- Subscription endpoints are validated.
- Delivery handling includes approved-host and redirect protections.
- Failed and expired subscriptions are handled by the delivery workflow.

## 8. AI and external services

- External AI integration is controlled by configuration.
- External AI is disabled by default in the documented configuration.
- AI requests include an external AI consent field.
- Provider API keys must be kept in server-side environment configuration.
- Sensitive information should not be sent to external providers without appropriate authorization and consent.

## 9. Operational security

- Production configuration must use strong secret keys.
- Database credentials and encryption keys must be protected.
- CORS origins should be restricted to trusted application origins.
- Health endpoints should not expose credentials or sensitive operational data.
- Administrative and scheduled operations should be monitored.

## 10. Security verification

Security reviews should verify:
- Authentication requirements for each endpoint.
- Workspace ownership and membership checks.
- Platform-owner authorization.
- Token expiry, refresh and revocation.
- Account deletion and session invalidation.
- Encryption and key management.
- Input validation and database constraints.
- Push notification endpoint validation.
- Audit logging for sensitive operations.

## Important

This document describes security mechanisms identified during repository inspection. It is not a penetration-test report or a guarantee that every endpoint has been independently security-audited. Verify actual enforcement in route handlers, services, configuration and deployment settings.
