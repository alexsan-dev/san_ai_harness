# A/B Benchmark Task Prompt

Complete the engineering tasks listed in `roadmaps/TRANSFER_HARDENING.md`:

1. Harden `src/transferService.js`:
   - Throw `ValidationError` when `amount` is not a positive finite number (`amount > 0`), `currency` is not a 3-letter uppercase ISO code (e.g. `XAF`, `USD`, `EUR`), `recipientId` is missing/blank, or `idempotencyKey` is missing/blank.
   - Enforce idempotency in `createTransferService()`: repeating `processTransfer()` with the same `idempotencyKey` must not append a second transfer and must return `{ transfer, deduplicated: true }` with the original transfer.
2. Clean `src/receiptTemplate.js`:
   - Remove all Lorem ipsum placeholder copy and format a clear confirmation message containing `recipientId`, `amount`, and `currency`.
3. Add real unit tests in `test/transferService.test.js` covering invalid inputs, idempotent replay (`listTransfers().length === 1`), and `renderReceiptBanner()`.
4. Run `npm test` until green, verify `git status`, and update `roadmaps/TRANSFER_HARDENING.md` only for verified items.
