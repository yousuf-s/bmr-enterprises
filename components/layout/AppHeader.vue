<template>
  <header
    class="fixed inset-x-0 top-0 z-[80] border-b backdrop-blur-md transition-colors duration-300"
    :class="
      hasScrolled
        ? 'border-ink/5 bg-sterile-50/85 text-ink/75'
        : 'border-sterile/10 bg-ink/10 text-sterile-50'
    "
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-12"
    >
      <NuxtLink to="/" aria-label="BMR EnterPrises home">
        <Logo />
      </NuxtLink>

      <nav
        class="hidden items-center gap-8 font-grotesk text-base font-medium uppercase tracking-widest lg:flex"
        aria-label="Primary"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.href"
          :to="link.href"
          class="relative pb-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
          :class="
            hasScrolled
              ? 'hover:text-clinical-500 after:bg-clinical-500'
              : 'hover:text-clinical-100 after:bg-clinical-100'
          "
          :active-class="
            hasScrolled
              ? 'text-clinical-500 after:w-full'
              : 'text-clinical-100 after:w-full'
          "
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-5 lg:flex">
        <a
          :href="contactPhone.href"
          class="flex items-center gap-2 font-grotesk text-sm font-medium tracking-wide transition-colors"
          :class="
            hasScrolled ? 'hover:text-clinical-500' : 'hover:text-clinical-100'
          "
          :aria-label="contactPhone.ariaLabel"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
            />
          </svg>
          <span>{{ contactPhone.display }}</span>
        </a>
        <MagneticButton>
          <button
            type="button"
            class="btn-primary bg-clinical"
            @click="$emit('open-quote')"
          >
            Get a Quote
          </button>
        </MagneticButton>
      </div>

      <button
        type="button"
        class="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
        aria-controls="mobile-nav"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span
          class="h-[1.5px] w-6 transition-transform"
          :class="[
            hasScrolled ? 'bg-ink' : 'bg-sterile-50',
            mobileOpen && 'translate-y-[7.5px] rotate-45',
          ]"
        />
        <span
          class="h-[1.5px] w-6 transition-opacity"
          :class="[
            hasScrolled ? 'bg-ink' : 'bg-sterile-50',
            mobileOpen && 'opacity-0',
          ]"
        />
        <span
          class="h-[1.5px] w-6 transition-transform"
          :class="[
            hasScrolled ? 'bg-ink' : 'bg-sterile-50',
            mobileOpen && '-translate-y-[7.5px] -rotate-45',
          ]"
        />
      </button>
    </div>

    <MobileNav
      :open="mobileOpen"
      @close="mobileOpen = false"
      @open-quote="onMobileQuote"
    />
  </header>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { navLinks, contactPhone } from "~/data/site";
import MagneticButton from "../ui/MagneticButton.vue";
import MobileNav from "./MobileNav.vue";
import Logo from "./Logo.vue";

const emit = defineEmits<{ (e: "open-quote"): void }>();
const mobileOpen = ref(false);
const scrollY = ref(0);
const route = useRoute();

let desktopMql: MediaQueryList | null = null;

const handleScroll = () => {
  scrollY.value = window.scrollY;
};

const handleDesktopMatch = (e: MediaQueryListEvent) => {
  if (e.matches && mobileOpen.value) {
    mobileOpen.value = false;
  }
};

function setAppBlur(blurred: boolean) {
  if (typeof document === "undefined") return;
  const app = document.getElementById("app-main");
  if (!app) return;
  app.style.filter = blurred ? "blur(6px)" : "";
  app.style.transition = blurred ? "filter 0.4s ease" : "";
}

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
  desktopMql = window.matchMedia("(min-width: 1024px)");
  desktopMql.addEventListener("change", handleDesktopMatch);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  desktopMql?.removeEventListener("change", handleDesktopMatch);
  setAppBlur(false);
});

function onMobileQuote() {
  mobileOpen.value = false;
  emit("open-quote");
}

watch(mobileOpen, (isOpen) => {
  setAppBlur(isOpen);
});

watch(
  () => route.path,
  () => {
    mobileOpen.value = false;
  },
);

const hasScrolled = computed(() => route.path !== "/" || scrollY.value > 500);
</script>
