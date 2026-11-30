# PesaPilot Technical Documentation

This documentation describes the PesaPilot application architecture, backend, frontend, database, APIs, workflows, security and deployment.

## Documentation index

| Document | Description |
|---|---|
| architecture.md | Overall system architecture |
| backend.md | Backend modules and services |
| frontend.md | Frontend structure and routing |
| database.md | Database models and relationships |
| erd.md | Entity relationship overview |
| api-reference.md | Backend REST API endpoints |
| workflows.md | Main application and financial workflows |
| security.md | Authentication and security architecture |
| deployment.md | Deployment and operational guide |
| testing.md | Test structure and quality assurance |

## Entity relationship diagrams

See `diagrams/README.md` for the five logical ERD diagrams:

1. Identity and workspaces
2. Workspace finance
3. Personal loans
4. Platform accounting and investors
5. Platform lending

## API endpoint inventory

`api-endpoints-inventory.txt` contains the route definitions collected from the backend source.

## Documentation principles

- SQLAlchemy models and database migrations are the source of truth for database structure.
- Backend route handlers and services are the source of truth for API behavior.
- Workspace accounting and platform accounting are separate systems.
- Personal loans and platform lending are separate workflows.
- Deployment-specific settings must be verified against the actual hosting environment.

## Scope

This documentation covers the complete PesaPilot system, including personal finance, business workspaces, accounting, personal lending, platform lending, investors, notifications and AI Manager.

Documentation-only work does not modify application behavior or database schema.
