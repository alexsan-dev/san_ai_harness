---
trigger: glob
globs: "**/*.ts, **/*.js, **/*.mjs, **/*.php, **/*.py, **/*.go, *controller*, *Controller*, *route*, *api*, *.bru, *openapi*, *schema*, *dto*, *migration*"
---
# API, CONTRACT-FIRST & DATA INTEGRITY (`API.md`)

> Applies whenever backend code, routes, schemas, DTOs, or API collections are created or edited.

## 1. Contract-First Discipline
- Define and freeze request/response contracts (OpenAPI 3.1, Zod, TypeBox, or strict DTO types) **before** parallel frontend/backend work.
- Return consistent HTTP status codes: `200`, `201`, `400`, `401`, `403`, `404`, `409` (conflict/idempotency), `422` (validation).
- Never leak stack traces, internal SQL errors, or raw exception messages in production responses.

## 2. Database Transactions & Security
- Wrap multi-table writes or write + event emission inside explicit ACID transactions with rollback on failure.
- Enforce authorization on every resource read/write (prevent BOLA/IDOR: check ownership/role server-side).
- Validate all inputs strictly; reject unknown/mass-assigned fields.
- Require `Idempotency-Key` (or unique deduplication key) on financial or retry-prone mutations.

## 3. Integration Testing (Zero Mocking Theater)
- Test happy path + persistence, invalid input (`422`), unauthorized/cross-tenant access (`401`/`403`), and idempotent replay (`409` or deduplicated return).
- Never mock the database layer or unit under test when verifying domain invariants.
