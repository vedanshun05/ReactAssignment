import test from 'node:test';
import assert from 'node:assert/strict';
import { add, decrement, totals, lineAmount, remove } from '../src/context/cart.ts';

const notebook = { id: '1', category_id: '9', name: 'Notebook', quantity: '120 pages', price: 50, image: '' };

test('identity is the ID, and adding never changes earlier snapshots', () => {
  const first = add([], notebook);
  const twice = add(first, notebook);
  assert.deepEqual(twice, [{ product: notebook, count: 2 }]);
  assert.equal(first[0].count, 1);
  const next = add(twice, { ...notebook, id: '2' });
  assert.deepEqual(next.map(row => row.count), [2, 1]);
});

test('five quick adds, unknown ID, decrement and last removal', () => {
  let items = add([], notebook);
  for (let i = 0; i < 5; i++) items = add(items, notebook);
  assert.equal(items[0].count, 6);
  assert.equal(decrement(items, 'unknown'), items);
  for (let i = 5; i >= 0; i--) {
    items = decrement(items, notebook.id);
    assert.equal(items[0]?.count ?? 0, i);
  }
  assert.deepEqual(items, []);
});

test('totals count units across rows and update after decrement', () => {
  const items = add(add(add([], notebook), notebook), { ...notebook, id: '2', name: 'Pen', price: 30 });
  assert.deepEqual(totals(items), { totalItems: 3, totalAmount: 130 });
  assert.deepEqual(totals(decrement(items, '1')), { totalItems: 2, totalAmount: 80 });
  assert.deepEqual(totals([]), { totalItems: 0, totalAmount: 0 });
});

test('line values, full row removal and independent counts', () => {
  const items = [
    { product: { ...notebook, price: 80 }, count: 2 },
    { product: { ...notebook, price: 25, id: '2' }, count: 3 },
  ];
  assert.deepEqual(items.map(lineAmount), [160, 75]);
  assert.deepEqual(totals(items), { totalItems: 5, totalAmount: 235 });
  assert.deepEqual(totals(remove(items, '1')), { totalItems: 3, totalAmount: 75 });
});

test('fractional rupees are added as integer paise', () => {
  const items = [{ product: { ...notebook, price: 0.10 }, count: 3 }];
  assert.equal(lineAmount(items[0]), 0.30);
  assert.equal(totals(items).totalAmount, 0.30);
});
