import crypto from 'node:crypto';

export function createInvoiceStore(seed = []) {
  const invoices = new Map();
  for (const inv of seed) {
    invoices.set(inv.id, { ...inv });
  }

  return {
    getById(id) {
      return invoices.get(id) || null;
    },

    listByOwner(ownerId) {
      return [...invoices.values()].filter((inv) => inv.ownerId === ownerId);
    },

    create({ ownerId, amount, currency, description = '' }) {
      const id = `inv_${crypto.randomUUID().slice(0, 8)}`;
      const record = {
        id,
        ownerId,
        amount,
        currency,
        description,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      invoices.set(id, record);
      return record;
    }
  };
}
