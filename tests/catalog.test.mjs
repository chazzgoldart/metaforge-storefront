import test from 'node:test';
import assert from 'node:assert/strict';

import { ARCHIVE_LABELS, CATALOG } from '../js/catalog.mjs';

test('catalog concepts have stable unique identifiers and archive labels', () => {
  assert.equal(CATALOG.length, 12);
  assert.equal(new Set(CATALOG.map((item) => item.id)).size, CATALOG.length);

  for (const item of CATALOG) {
    assert.ok(ARCHIVE_LABELS[item.archive]);
    assert.match(item.sku, /^(LB|XN)-\d{3}$/);
    assert.ok(item.name);
  }
});
