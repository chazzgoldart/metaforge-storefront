import test from 'node:test';
import assert from 'node:assert/strict';

import { createLoadGate } from '../js/scene-loading.mjs';

test('load gate starts a scene only once', () => {
  let starts = 0;
  const start = createLoadGate(() => { starts += 1; });

  assert.equal(start(), true);
  assert.equal(start(), false);
  assert.equal(starts, 1);
});
