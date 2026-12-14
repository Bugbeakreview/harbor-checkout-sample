const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const steps = ['open shop', 'add to cart', 'pay', 'see receipt'];

describe('purchase', () => {
  it('goes from the shop to the receipt', () => assert.equal(steps.at(-1), 'see receipt'));
  it('pays after adding to the cart', () => assert.ok(steps.indexOf('pay') > steps.indexOf('add to cart')));
  it('sends a receipt by mail', { skip: 'mail is switched off in this sample' }, () => {});
});
