import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Reusable IntersectionObserver-based scroll reveal.
 * Applies a scale (96% -> 100%) + opacity + slight lift transition,
 * staggered by `delay` ms. Respects prefers-reduced-motion by
 * skipping the animated state entirely (element is simply visible).
 *
 * Usage: see components/ui/RevealOnScroll.vue for the component wrapper.
 */
export function useRevealOnScroll(el: Ref<HTMLElement | null>, delay = 0) {
  let observer: IntersectionObserver | null = null

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  onMounted(() => {
    if (!el.value) return

    if (prefersReducedMotion()) {
      el.value.style.opacity = '1'
      el.value.style.transform = 'none'
      return
    }

    el.value.style.opacity = '0'
    el.value.style.transform = 'scale(0.96) translateY(24px)'
    el.value.style.transition = `opacity 0.8s ease ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && el.value) {
            el.value.style.opacity = '1'
            el.value.style.transform = 'scale(1) translateY(0)'
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(el.value)
  })

  onBeforeUnmount(() => observer?.disconnect())
}
