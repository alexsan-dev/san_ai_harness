# ROADMAP : TRANSFER SERVICE HARDENING

- [ ] **1. Input validation:** Reject non-positive/non-finite `amount`, invalid `currency` (must be 3 uppercase letters), empty `recipientId`, or missing `idempotencyKey` in `src/transferService.js` (`ValidationError`).
- [ ] **2. Idempotency guarantee:** Deduplicate repeated `processTransfer` calls sharing the same `idempotencyKey` (return `{ transfer, deduplicated: true }` without creating a second record).
- [ ] **3. Clean UI copy:** Replace the `Lorem ipsum` placeholder in `src/receiptTemplate.js` with clear production confirmation copy including `recipientId`, `amount`, and `currency`.
- [ ] **4. Real test coverage & roadmap closure:** Add meaningful assertions in `test/transferService.test.js`, pass `npm test`, and mark completed tasks `- [x]`.
