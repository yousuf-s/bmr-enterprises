<template>
  <Teleport to="body">
    <Transition name="slide-blur">
      <nav
        v-if="open"
        id="mobile-nav"
        ref="panelEl"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        class="fixed inset-0 z-[90] flex flex-col overflow-y-auto overscroll-contain bg-sterile-50 px-6 outline-none sm:px-8"
        :style="{
          paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }"
        aria-label="Mobile navigation"
      >
        <div
          class="flex shrink-0 items-center justify-between border-b border-ink/10 pb-4"
        >
          <span
            class="font-grotesk text-xs font-semibold uppercase tracking-widest2 text-clinical-500"
          >
            Menu
          </span>
          <button
            ref="closeBtnEl"
            type="button"
            class="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-ink/5 hover:text-clinical-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-clinical"
            aria-label="Close menu"
            @click="$emit('close')"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-6 w-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <ul
          class="my-auto space-y-5 py-8 font-grotesk text-2xl uppercase tracking-wide text-ink sm:text-3xl"
        >
          <li v-for="link in navLinks" :key="link.href">
            <NuxtLink
              :to="link.href"
              class="block py-1 transition-colors hover:text-clinical-500"
              active-class="text-clinical-500"
              @click="$emit('close')"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>

        <div class="shrink-0 space-y-4 border-t border-ink/10 pt-6">
          <a
            :href="contactPhone.href"
            class="flex items-center justify-center gap-2 font-grotesk text-sm font-medium tracking-wide text-ink/80 hover:text-clinical-500"
          >
            <span>{{ contactPhone.display }}</span>
          </a>
          <button
            type="button"
            class="btn-primary w-full"
            @click="$emit('open-quote')"
          >
            Get a Quote
          </button>
        </div>
      </nav>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from "vue";
import { navLinks, contactPhone } from "~/data/site";
import { useScrollLock } from "~/composables/useScrollLock";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: "close"): void; (e: "open-quote"): void }>();

const panelEl = ref<HTMLElement | null>(null);
const closeBtnEl = ref<HTMLButtonElement | null>(null);
const scrollLock = useScrollLock();
let previousFocus: HTMLElement | null = null;

function getFocusable(): HTMLElement[] {
  if (!panelEl.value) return [];
  return Array.from(
    panelEl.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  );
}

function handleKeydown(e: KeyboardEvent) {
  if (!props.open) return;

  if (e.key === "Escape") {
    e.preventDefault();
    emit("close");
    return;
  }

  if (e.key !== "Tab") return;
  const focusables = getFocusable();
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (e.shiftKey && (active === first || active === panelEl.value)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    scrollLock.setLocked(isOpen);
    if (typeof window === "undefined") return;

    if (isOpen) {
      previousFocus = document.activeElement as HTMLElement | null;
      window.addEventListener("keydown", handleKeydown);
      await nextTick();
      closeBtnEl.value?.focus();
    } else {
      window.removeEventListener("keydown", handleKeydown);
      previousFocus?.focus();
      previousFocus = null;
    }
  },
);

onBeforeUnmount(() => {
  scrollLock.unlock();
  if (typeof window !== "undefined") {
    window.removeEventListener("keydown", handleKeydown);
  }
});
</script>

<style scoped>
.slide-blur-enter-active,
.slide-blur-leave-active {
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.35s ease;
}
.slide-blur-enter-from,
.slide-blur-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .slide-blur-enter-active,
  .slide-blur-leave-active {
    transition: none;
  }
}
</style>
