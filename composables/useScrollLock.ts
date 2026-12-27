/**
 * Ref-counted body scroll lock so overlapping overlays (e.g. transitioning
 * from MobileNav directly into QuoteModal) never unlock scrolling prematurely.
 */
let activeLocks = 0;

export function useScrollLock() {
  let locked = false;

  function lock() {
    if (locked || typeof document === "undefined") return;
    locked = true;
    activeLocks += 1;
    if (activeLocks === 1) {
      document.body.style.overflow = "hidden";
    }
  }

  function unlock() {
    if (!locked || typeof document === "undefined") return;
    locked = false;
    activeLocks = Math.max(0, activeLocks - 1);
    if (activeLocks === 0) {
      document.body.style.overflow = "";
    }
  }

  function setLocked(shouldLock: boolean) {
    if (shouldLock) lock();
    else unlock();
  }

  return { lock, unlock, setLocked };
}
