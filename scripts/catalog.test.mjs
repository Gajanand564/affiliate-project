import test from 'node:test';
import assert from 'node:assert/strict';
import { selectDeals, matchesText } from '../src/services/catalog.mjs';

test('Search handles word order, plural, punctuation and accents', () => {
  assert.ok(matchesText('Bouclé wall-mounted shelf', 'shelves boucle wall'));
  assert.equal(matchesText('wood mirror', 'wood lamp'), false);
});
test('Derived categories preserve the original room and exclude inactive items', () => {
  const items = [{ category:'kitchen', title:'Table lamp', asin:'B012345678' },
    { title:'Lamp', asin:'B000000001', active:false }];
  for (const category of ['lighting','kitchen','all']) {
    assert.deepEqual(selectDeals(items,category,'lamps','picks'), [items[0]]);
  }
  assert.equal(selectDeals(items,'storage','','new').length,0);
  assert.equal(selectDeals(items,'all','b012345678','new').length,1);
});
test('A repeated ASIN appears only once', () => {
  const product = { asin:'B0DD6B5Y1Z', title:'Mirror' };
  assert.deepEqual(selectDeals([product, product], 'all', '', 'picks'), [product]);
});
