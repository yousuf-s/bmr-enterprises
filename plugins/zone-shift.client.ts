// Subtly interpolates the page background color as the user scrolls between
// sections, so transitions feel like passing through filtered "zones" rather
// than stacked flat-white blocks. Sections opt in via [data-zone-bg="#hex"].
export default defineNuxtPlugin((nuxtApp) => {
  if (typeof window === "undefined") return;

  const DEFAULT_BG = "#F6F4EF";
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

  function hexToRgb(hex: string) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    if (Number.isNaN(num)) return { r: 246, g: 244, b: 239 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function lerp(a: number, b: number, t: number) {
    return Math.round(a + (b - a) * t);
  }

  let ticking = false;

  function setZoneColor(color: string) {
    document.documentElement.style.setProperty("--zone-bg", color);
  }

  function update() {
    ticking = false;
    const zones = Array.from(
      document.querySelectorAll<HTMLElement>("[data-zone-bg]"),
    );

    if (zones.length === 0) {
      setZoneColor(DEFAULT_BG);
      return;
    }

    if (mql.matches || zones.length === 1) {
      setZoneColor(zones[0].dataset.zoneBg || DEFAULT_BG);
      return;
    }

    const viewportMid = window.innerHeight * 0.4;
    let current = zones[0];
    let next = zones[0];
    let t = 0;

    for (let i = 0; i < zones.length - 1; i++) {
      const a = zones[i].getBoundingClientRect();
      const b = zones[i + 1].getBoundingClientRect();
      if (a.top <= viewportMid && b.top >= viewportMid) {
        current = zones[i];
        next = zones[i + 1];
        const span = b.top - a.top || 1;
        t = Math.min(Math.max((viewportMid - a.top) / span, 0), 1);
        break;
      }
      if (b.top <= viewportMid) {
        current = zones[i + 1];
        next = zones[i + 1];
        t = 0;
      }
    }

    const c1 = hexToRgb(current.dataset.zoneBg || DEFAULT_BG);
    const c2 = hexToRgb(next.dataset.zoneBg || DEFAULT_BG);
    setZoneColor(
      `rgb(${lerp(c1.r, c2.r, t)},${lerp(c1.g, c2.g, t)},${lerp(c1.b, c2.b, t)})`,
    );
  }

  function scheduleUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("load", scheduleUpdate);
  nuxtApp.hook("page:finish", scheduleUpdate);
  mql.addEventListener("change", scheduleUpdate);
});
