let registered = false;

/**
 * Client-only GSAP + ScrollTrigger loader. Import dynamically so GSAP never
 * ends up in the server bundle. Returns { gsap, ScrollTrigger }.
 */
export async function useGsap() {
  const gsapModule = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  const gsap = gsapModule.gsap ?? gsapModule.default;

  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}
