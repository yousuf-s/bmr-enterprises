// Subtly interpolates the page background color as the user scrolls between
// sections, so transitions feel like passing through filtered "zones" rather
// than stacked flat-white blocks. Sections opt in via [data-zone-bg="#hex"].
export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function hexToRgb(hex: string) {
    const clean = hex.replace('#', '')
    const num = parseInt(clean, 16)
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 }
  }

  function lerp(a: number, b: number, t: number) {
    return Math.round(a + (b - a) * t)
  }

  let ticking = false

  function update() {
    ticking = false
    const zones = Array.from(document.querySelectorAll<HTMLElement>('[data-zone-bg]'))
    if (zones.length === 0) return

    const viewportMid = window.innerHeight * 0.4
    let current = zones[0]
    let next = zones[0]
    let t = 0

    for (let i = 0; i < zones.length - 1; i++) {
      const a = zones[i].getBoundingClientRect()
      const b = zones[i + 1].getBoundingClientRect()
      if (a.top <= viewportMid && b.top >= viewportMid) {
        current = zones[i]
        next = zones[i + 1]
        t = Math.min(Math.max((viewportMid - a.top) / (b.top - a.top), 0), 1)
        break
      }
      if (b.top <= viewportMid) {
        current = zones[i + 1]
        next = zones[i + 1]
        t = 0
      }
    }

    const c1 = hexToRgb(current.dataset.zoneBg || '#F6F4EF')
    const c2 = hexToRgb(next.dataset.zoneBg || '#F6F4EF')
    const r = lerp(c1.r, c2.r, t)
    const g = lerp(c1.g, c2.g, t)
    const b = lerp(c1.b, c2.b, t)

    document.documentElement.style.setProperty('--zone-bg', `rgb(${r},${g},${b})`)
  }

  if (reduced) return

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    },
    { passive: true }
  )

  window.addEventListener('load', update)
})
