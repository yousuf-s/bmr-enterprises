import type { Ref } from "vue";
import { useGsap } from "./useGsap";

/**
 * Soft magnetic pull toward the cursor for buttons/links.
 * `strength` controls the maximum translation in pixels along each axis.
 */
export function useMagneticHover(el: Ref<HTMLElement | null>, strength = 10) {
  let gsapInstance: Awaited<ReturnType<typeof useGsap>>["gsap"] | null = null;
  let hovered = false;

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  async function ensureGsap() {
    if (!gsapInstance) {
      const { gsap } = await useGsap();
      gsapInstance = gsap;
    }
    return gsapInstance;
  }

  function clamp(val: number, max: number) {
    return Math.max(-max, Math.min(max, val));
  }

  async function handleMove(e: MouseEvent) {
    if (!el.value || prefersReducedMotion()) return;
    hovered = true;
    const gsap = await ensureGsap();
    if (!hovered || !el.value) return;

    const rect = el.value.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2 || 1);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2 || 1);

    gsap.to(el.value, {
      x: clamp(relX * strength, strength),
      y: clamp(relY * strength * 0.75, strength),
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  async function handleLeave() {
    hovered = false;
    if (!el.value || prefersReducedMotion()) return;
    const gsap = await ensureGsap();
    if (!el.value) return;

    gsap.to(el.value, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1,0.4)",
      overwrite: "auto",
    });
  }

  function cleanup() {
    hovered = false;
    if (gsapInstance && el.value) {
      gsapInstance.killTweensOf(el.value);
    }
  }

  return { handleMove, handleLeave, cleanup };
}
