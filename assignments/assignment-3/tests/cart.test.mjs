import test from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/context/cart.ts';

const notebook = { id: '1', category_id: '9', name: 'Notebook', quantity: '120 pages', price: 50, image: '' };

test('identity is the ID, and adding never changes earlier snapshots', () => {
  const first = add([], notebook);
  const twice = add(first, notebook);
  assert.deepEqual(twice, [{ product: notebook, count: 2 }]);
  assert.equal(first[0].count, 1);
  const next = add(twice, { ...notebook, id: '2' });
  assert.deepEqual(next.map(row => row.count), [2, 1]);
});
