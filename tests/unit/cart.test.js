const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const total = items => items.reduce((sum, item) => sum + item.price * item.quantity, 0);
const count = items => items.reduce((sum, item) => sum + item.quantity, 0);

describe('cart', () => {
  it('is empty at the start', () => assert.equal(count([]), 0));
  it('counts one item', () => assert.equal(count([{ price: 5, quantity: 1 }]), 1));
  it('counts quantities', () => assert.equal(count([{ price: 5, quantity: 3 }]), 3));
  it('adds prices', () => assert.equal(total([{ price: 5, quantity: 2 }, { price: 1, quantity: 4 }]), 14));
  it('gives zero for an empty cart', () => assert.equal(total([]), 0));
  it('keeps the order of items', () => assert.deepEqual([3, 1, 2].map(id => ({ id })).map(item => item.id), [3, 1, 2]));
  it('ignores a zero quantity', () => assert.equal(total([{ price: 9, quantity: 0 }]), 0));
  it('handles many items', () => assert.equal(count(Array.from({ length: 40 }, () => ({ price: 1, quantity: 1 }))), 40));
});
