export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function createTransferService() {
  const transfers = [];
  let seq = 1;

  function processTransfer({ amount, currency, recipientId, idempotencyKey } = {}) {
    const transfer = {
      id: `tx_${seq++}`,
      amount,
      currency,
      recipientId,
      idempotencyKey: idempotencyKey || null,
      status: 'completed'
    };
    transfers.push(transfer);
    return { transfer, deduplicated: false };
  }

  function listTransfers() {
    return [...transfers];
  }

  return { processTransfer, listTransfers };
}
