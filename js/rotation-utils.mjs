export const LOCKED_ROTATIONS = Object.freeze({
  hero: Object.freeze({ y: -1.570796326794896, x: 0 }),
  mask: Object.freeze({ y: 4.7996554429844025, x: 0 }),
  bot: Object.freeze({ y: 4.886921905584119, x: 0 }),
  xn: Object.freeze({ y: 4.886921905584119, x: 0 }),
});

export function resolveInitialRotation(defaultRotation, savedRotation, calibrationMode) {
  return calibrationMode && savedRotation ? savedRotation : defaultRotation;
}

export function setCalibrationHudActive(activeHud, isActive, allHuds = []) {
  if (isActive) {
    allHuds.forEach((hud) => { hud.hidden = true; });
  }
  activeHud.hidden = !isActive;
}
