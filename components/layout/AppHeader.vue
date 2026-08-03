<template>
  <header
    class="sticky inset-x-0 top-0 z-[80] border-b border-ink/5 backdrop-blur-md"
    :class="
      hasScrolled
        ? 'bg-sterile-50/80 text-ink/70'
        : 'bg-transparent text-slate-200'
    "
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12"
    >
      <NuxtLink to="/" aria-label="BMR EnterPrises home">
        <Logo />
      </NuxtLink>

      <nav
        class="hidden items-center gap-8 font-grotesk text-lg font-medium uppercase tracking-widest lg:flex"
        aria-label="Primary"
      >
        <NuxtLink
          to="/products"
          class="relative pb-1 hover:text-clinical-500 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-clinical-500 after:transition-all after:duration-300 hover:after:w-full"
        >
          Products
        </NuxtLink>
        <NuxtLink
          to="/industries"
          class="relative pb-1 hover:text-clinical-500 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-clinical-500 after:transition-all after:duration-300 hover:after:w-full"
        >
          Industries
        </NuxtLink>
        <NuxtLink
          to="/process"
          class="relative pb-1 hover:text-clinical-500 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-clinical-500 after:transition-all after:duration-300 hover:after:w-full"
        >
          Process
        </NuxtLink>
        <NuxtLink
          to="/about"
          class="relative pb-1 hover:text-clinical-500 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-clinical-500 after:transition-all after:duration-300 hover:after:w-full"
        >
          About
        </NuxtLink>
        <NuxtLink
          to="/contact"
          class="relative pb-1 hover:text-clinical-500 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-clinical-500 after:transition-all after:duration-300 hover:after:w-full"
        >
          Contact
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-5 lg:flex">
        <a
          href="tel:+919010453245"
          class="flex items-center gap-2 font-grotesk text-sm font-medium tracking-wide transition-colors hover:text-clinical-500"
          aria-label="Call BMR EnterPrises at +91 90104 53245"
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
          <span>+91 90104 53245</span>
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
        class="flex flex-col gap-1.5 lg:hidden"
        aria-label="Open menu"
        aria-controls="mobile-nav"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span
          class="h-[1.5px] w-6 bg-ink transition-transform"
          :class="mobileOpen && 'translate-y-[6.5px] rotate-45'"
        />
        <span
          class="h-[1.5px] w-6 bg-ink transition-opacity"
          :class="mobileOpen && 'opacity-0'"
        />
        <span
          class="h-[1.5px] w-6 bg-ink transition-transform"
          :class="mobileOpen && '-translate-y-[6.5px] -rotate-45'"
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
import { ref, watch, computed, onMounted, onUnmounted } from "vue";
import MagneticButton from "../ui/MagneticButton.vue";
import MobileNav from "./MobileNav.vue";
import Logo from "./Logo.vue";
import { useRoute } from "vue-router";

const emit = defineEmits(["open-quote", "explore"]);
const mobileOpen = ref(false);
const scrollY = ref(0);

const router = useRoute();

const handleScroll = () => {
  scrollY.value = window.scrollY;
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

function onMobileQuote() {
  mobileOpen.value = false;
  emit("open-quote");
}

// Blur the page content behind the mobile nav while it's open.
watch(mobileOpen, (isOpen) => {
  const app = document.getElementById("app-main");
  if (!app) return;
  app.style.filter = isOpen ? "blur(6px)" : "none";
  app.style.transition = "filter 0.4s ease";
});

const hasScrolled = computed(() => router.path !== "/" || scrollY.value > 20);
</script>
