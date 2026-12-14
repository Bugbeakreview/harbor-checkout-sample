const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

function respond(request) {
  if (request.method !== 'POST') return { status: 405 };
  if (!request.body || !Array.isArray(request.body.items)) return { status: 400 };
  if (request.body.items.length === 0) return { status: 422 };
  return { status: 201, body: { lines: request.body.items.length } };
}

describe('orders API', () => {
  it('creates an order', () => assert.equal(respond({ method: 'POST', body: { items: [1] } }).status, 201));
  it('rejects another method', () => assert.equal(respond({ method: 'GET' }).status, 405));
  it('rejects a body without items', () => assert.equal(respond({ method: 'POST', body: {} }).status, 400));
  it('rejects an empty order', () => assert.equal(respond({ method: 'POST', body: { items: [] } }).status, 422));
});
