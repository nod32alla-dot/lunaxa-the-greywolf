import test from 'node:test';
import assert from 'node:assert/strict';
import { getInventoryPage } from '../src/rpg/inventory-page';

test('empty inventory still has one empty page', () => {
  const result = getInventoryPage([], 0, 7);
  assert.equal(result.page, 0);
  assert.equal(result.pageCount, 1);
  assert.deepEqual(result.items, []);
  assert.equal(result.hasPrevious, false);
  assert.equal(result.hasNext, false);
});

test('pages newest-first inventory without dropping older entries', () => {
  const inventory = Array.from({ length: 16 }, (_, i) => `item-${i}`).reverse();
  const first = getInventoryPage(inventory, 0, 7);
  const second = getInventoryPage(inventory, 1, 7);
  const third = getInventoryPage(inventory, 2, 7);
  assert.deepEqual(first.items, inventory.slice(0, 7));
  assert.deepEqual(second.items, inventory.slice(7, 14));
  assert.deepEqual(third.items, inventory.slice(14));
  assert.equal(third.items.length, 2);
  assert.equal(first.hasNext, true);
  assert.equal(third.hasNext, false);
});

test('clamps page requests after inventory shrinks', () => {
  const result = getInventoryPage(['a', 'b', 'c'], 99, 2);
  assert.equal(result.page, 1);
  assert.deepEqual(result.items, ['c']);
  assert.equal(result.hasPrevious, true);
  assert.equal(result.hasNext, false);
});

test('normalizes invalid page sizes and page numbers', () => {
  assert.deepEqual(getInventoryPage([1, 2], Number.NaN, 0).items, [1, 2]);
  assert.equal(getInventoryPage([1, 2], Number.POSITIVE_INFINITY, 1).page, 0);
});
