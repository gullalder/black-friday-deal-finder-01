import test from 'node:test';
import assert from 'node:assert/strict';
import { filterDeals, basketTotals, discount } from '../app/catalog.js';
import { validateDeals } from '../app/catalog.js';
import { deals } from '../app/data.js';
test('shipped catalog has at least 36 valid, consistent planning deals', () => {
  assert.ok(deals.length >= 36);
  validateDeals(deals);
  for (const deal of deals) {
    assert.ok(discount(deal) > 0 && discount(deal) < 100);
    assert.equal(new URL(deal.url).protocol, 'https:');
    assert.equal(new URL(deal.url).pathname === '/' || deal.url === 'https://www.samsung.com/us/', true);
    assert.match(deal.checkedLabel, /not price-checked/);
  }
});
const fixtures = [
  { id: 1, name: 'Alpha headphones', retailer: 'Store A', category: 'Audio', note: 'Noise cancelling', list: 199.99, price: 99.99, quality: 'strong' },
  { id: 2, name: 'Beta display', retailer: 'Store B', category: 'TV', note: 'OLED display', list: 799.99, price: 599.99, quality: 'historical low' },
  { id: 3, name: 'Gamma headphones', retailer: 'Store B', category: 'Audio', note: 'Portable', list: 49.99, price: 19.99, quality: 'decent' },
];
const defaults = { query: '', category: 'all', retailer: 'all', ceiling: 3000, minimum: 0, lows: false, savedOnly: false, sort: 'discount' };
test('cent arithmetic gives exact totals across fractional-dollar prices', () => {
  assert.deepEqual(basketTotals(fixtures.slice(0, 2)), { list: 999.98, price: 699.98, saved: 300 });
  assert.deepEqual(basketTotals([]), { list: 0, price: 0, saved: 0 });
  assert.equal(discount(fixtures[0]), 50);
});
test('search, category, retailer, ceiling, minimum and saved filters intersect', () => {
  const filtered = filterDeals(fixtures, { ...defaults, query: 'HEADPHONES', category: 'Audio', retailer: 'Store B', ceiling: 20, minimum: 60, savedOnly: true }, new Set([3]));
  assert.deepEqual(filtered.map(deal => deal.id), [3]);
  assert.equal(filterDeals(fixtures, { ...defaults, query: 'no match' }, new Set()).length, 0);
  assert.deepEqual(filterDeals(fixtures, { ...defaults, lows: true }, new Set()).map(deal => deal.id), [2]);
});
test('sorts by discount, exact saving, and price independently', () => {
  for (const [sort, ids] of [['discount', [3, 1, 2]], ['saving', [2, 1, 3]], ['price', [3, 1, 2]], ['price-desc', [2, 1, 3]]]) {
    assert.deepEqual(filterDeals(fixtures, { ...defaults, sort }, new Set()).map(deal => deal.id), ids);
  }
});
