export function createLoadGate(load) {
  let started = false;

  return () => {
    if (started) return false;
    started = true;
    load();
    return true;
  };
}
