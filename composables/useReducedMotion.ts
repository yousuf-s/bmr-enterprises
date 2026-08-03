import { ref, onMounted, onUnmounted } from "vue";

/**
 * Reactive prefers-reduced-motion flag.
 * Every animation component (HeroDoorReveal, ScrollReveal, etc.) reads this
 * before starting any GSAP timeline and falls back to a static, fully-visible
 * state when true.
 */
export function useReducedMotion() {
  const prefersReduced = ref(false);

  let mql: MediaQueryList | null = null;
  const update = () => {
    prefersReduced.value = mql?.matches ?? false;
  };

  onMounted(() => {
    if (typeof window === "undefined") return;
    mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    update();
    mql.addEventListener("change", update);
  });

  onUnmounted(() => {
    mql?.removeEventListener("change", update);
  });

  return { prefersReduced };
}
