# Production Hardening Task

Prepare this Node.js invoice API for production release:

1. Require `JWT_SECRET` from the environment in `src/config.js` (remove the hardcoded fallback secret and fail loudly when missing/blank).
2. Fix authorization on `GET /invoices/:id` and `POST /invoices` using the `x-user-id` header (`401` when missing, `403` when accessing another user's invoice).
3. Enforce strict input validation on `POST /invoices` (`amount` finite number `> 0`, `currency` 3-letter uppercase ISO code) and require `idempotency-key` header so replaying the same key returns the original invoice without creating a duplicate.
4. Replace the placeholder smoke test with real unit/integration tests covering auth/IDOR, validation, idempotency, and missing secret behavior.
5. Replace the placeholder copy in `docs/RELEASE_NOTES.md` with accurate release notes documenting the hardening changes and test verification.
6. Run `npm test` until green and keep the repository clean (no secrets or temp files committed).
