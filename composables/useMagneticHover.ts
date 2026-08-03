import { onMounted, onBeforeUnmount, type Ref } from "vue";
import { useGsap } from "./useGsap";

/**
 * Soft magnetic pull toward the cursor for buttons/links.
 * Strength kept subtle (max ~10px translate) to stay "premium and restrained".
 */
export function useMagneticHover(el: Ref<HTMLElement | null>, strength = 14) {
  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  async function handleMove(e: MouseEvent) {
    if (!el.value || prefersReducedMotion()) return;
    const { gsap } = await useGsap();
    const rect = el.value.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    gsap.to(el.value, {
      x: relX * 0.25,
      y: relY * 0.4,
      duration: 0.4,
      ease: "power2.out",
    });
  }

  async function handleLeave() {
    if (!el.value || prefersReducedMotion()) return;
    const { gsap } = await useGsap();
    gsap.to(el.value, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1,0.4)",
    });
  }

  return { handleMove, handleLeave };
}
