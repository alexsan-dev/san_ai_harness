import http from 'node:http';
import { getJwtSecret } from './config.js';
import { createInvoiceStore } from './invoiceService.js';

const DEFAULT_SEED = [
  {
    id: 'inv_alice_1',
    ownerId: 'alice',
    amount: 1200,
    currency: 'USD',
    description: 'Annual API plan',
    status: 'paid',
    createdAt: '2026-01-10T09:00:00.000Z'
  },
  {
    id: 'inv_bob_1',
    ownerId: 'bob',
    amount: 450,
    currency: 'EUR',
    description: 'Consulting retainer',
    status: 'pending',
    createdAt: '2026-01-11T10:00:00.000Z'
  }
];

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body)
  });
  res.end(body);
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function createInvoiceServer(options = {}) {
  const store = options.store || createInvoiceStore(DEFAULT_SEED);
  // Ensure secret config is loaded at startup
  void getJwtSecret();

  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const userId = String(req.headers['x-user-id'] || '').trim();

    if (req.method === 'GET' && url.pathname === '/health') {
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'GET' && url.pathname === '/invoices') {
      if (!userId) return sendJson(res, 401, { error: 'Unauthorized' });
      return sendJson(res, 200, { invoices: store.listByOwner(userId) });
    }

    const match = url.pathname.match(/^\/invoices\/([^/]+)$/);
    if (req.method === 'GET' && match) {
      const invoice = store.getById(match[1]);
      if (!invoice) return sendJson(res, 404, { error: 'Not found' });
      // Intentional bug: missing ownership / auth check (IDOR)
      return sendJson(res, 200, invoice);
    }

    if (req.method === 'POST' && url.pathname === '/invoices') {
      try {
        const body = await readJson(req);
        // Intentional bugs: no auth, no validation, no idempotency-key handling
        const invoice = store.create({
          ownerId: userId || 'anonymous',
          amount: body.amount,
          currency: body.currency,
          description: body.description || ''
        });
        return sendJson(res, 201, invoice);
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
    }

    return sendJson(res, 404, { error: 'Route not found' });
  });
}
