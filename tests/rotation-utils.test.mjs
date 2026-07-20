import test from 'node:test';
import assert from 'node:assert/strict';

import {
  LOCKED_ROTATIONS,
  resolveInitialRotation,
  setCalibrationHudActive,
} from '../js/rotation-utils.mjs';

test('only the active scene HUD is visible', () => {
  const heroHud = { hidden: false };
  const maskHud = { hidden: false };
  const huds = [heroHud, maskHud];

  setCalibrationHudActive(maskHud, true, huds);

  assert.equal(heroHud.hidden, true);
  assert.equal(maskHud.hidden, false);

  setCalibrationHudActive(maskHud, false, huds);
  assert.equal(maskHud.hidden, true);
});

test('baked rotation wins outside calibration mode', () => {
  const baked = { y: -Math.PI / 2, x: 0 };
  const staleSaved = { y: 0, x: 0 };

  assert.deepEqual(resolveInitialRotation(baked, staleSaved, false), baked);
  assert.deepEqual(resolveInitialRotation(baked, staleSaved, true), staleSaved);
});

test('locked rotations match the user-approved browser values', () => {
  assert.deepEqual(LOCKED_ROTATIONS, {
    hero: { y: -1.570796326794896, x: 0 },
    mask: { y: 4.7996554429844025, x: 0 },
    bot: { y: 4.886921905584119, x: 0 },
    xn: { y: 4.886921905584119, x: 0 },
  });
});
