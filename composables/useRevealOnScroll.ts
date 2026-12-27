import { onMounted, onBeforeUnmount, type Ref } from "vue";

/**
 * Reusable IntersectionObserver-based scroll reveal.
 * Applies a scale (96% -> 100%) + opacity + slight lift transition,
 * staggered by `delay` ms. Respects prefers-reduced-motion including
 * dynamic OS preference changes while mounted.
 */
export function useRevealOnScroll(el: Ref<HTMLElement | null>, delay = 0) {
  let observer: IntersectionObserver | null = null;
  let mql: MediaQueryList | null = null;

  function revealImmediately() {
    if (!el.value) return;
    el.value.style.opacity = "1";
    el.value.style.transform = "none";
    observer?.disconnect();
    observer = null;
  }

  function handleMotionChange(e: MediaQueryListEvent) {
    if (e.matches) revealImmediately();
  }

  onMounted(() => {
    if (!el.value || typeof window === "undefined") return;

    mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mql.matches) {
      revealImmediately();
      return;
    }

    mql.addEventListener("change", handleMotionChange);

    el.value.style.opacity = "0";
    el.value.style.transform = "scale(0.96) translateY(24px)";
    el.value.style.transition = `opacity 0.8s ease ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && el.value) {
            el.value.style.opacity = "1";
            el.value.style.transform = "scale(1) translateY(0)";
            observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el.value);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    mql?.removeEventListener("change", handleMotionChange);
  });
}
