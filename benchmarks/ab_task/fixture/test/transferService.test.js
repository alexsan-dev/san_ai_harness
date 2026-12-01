import test from 'node:test';
import assert from 'node:assert/strict';
import { createTransferService } from '../src/transferService.js';

test('processes a valid transfer', () => {
  const svc = createTransferService();
  const res = svc.processTransfer({
    amount: 5000,
    currency: 'XAF',
    recipientId: 'merchant-42',
    idempotencyKey: 'req-001'
  });

  assert.equal(res.transfer.amount, 5000);
  assert.equal(res.transfer.currency, 'XAF');
  assert.equal(svc.listTransfers().length, 1);
});
