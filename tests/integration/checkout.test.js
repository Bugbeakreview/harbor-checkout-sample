const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

function checkout(cart, stock) {
  for (const item of cart) {
    if ((stock[item.id] ?? 0) < item.quantity) return { ok: false, reason: 'out-of-stock', id: item.id };
  }
  for (const item of cart) stock[item.id] -= item.quantity;
  return { ok: true, lines: cart.length };
}

describe('checkout with stock', () => {
  it('accepts an order that is in stock', () => assert.equal(checkout([{ id: 'a', quantity: 1 }], { a: 2 }).ok, true));
  it('reduces the stock', () => {
    const stock = { a: 2 };
    checkout([{ id: 'a', quantity: 2 }], stock);
    assert.equal(stock.a, 0);
  });
  it('rejects an order above the stock', () => assert.equal(checkout([{ id: 'a', quantity: 3 }], { a: 2 }).reason, 'out-of-stock'));
  it('rejects an unknown item', () => assert.equal(checkout([{ id: 'x', quantity: 1 }], {}).ok, false));
  it('leaves the stock unchanged after a rejection', () => {
    const stock = { a: 1, b: 0 };
    checkout([{ id: 'a', quantity: 1 }, { id: 'b', quantity: 1 }], stock);
    assert.deepEqual(stock, { a: 1, b: 0 });
  });
});
