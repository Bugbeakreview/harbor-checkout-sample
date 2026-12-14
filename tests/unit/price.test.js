const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const withTax = (amount, rate) => Math.round(amount * (1 + rate) * 100) / 100;
const discount = (amount, percent) => Math.round(amount * (100 - percent)) / 100;

describe('price', () => {
  it('adds tax', () => assert.equal(withTax(100, 0.25), 125));
  it('rounds tax to cents', () => assert.equal(withTax(9.99, 0.25), 12.49));
  it('keeps the amount at zero tax', () => assert.equal(withTax(42, 0), 42));
  it('applies a discount', () => assert.equal(discount(200, 10), 180));
  it('applies no discount', () => assert.equal(discount(200, 0), 200));
  it('applies a full discount', () => assert.equal(discount(200, 100), 0));
});
