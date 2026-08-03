<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="open"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        @keydown.esc="close"
        @click.self="close"
      >
        <div
          ref="panelEl"
          class="relative w-full max-w-lg rounded-2xl bg-sterile-50 p-8 shadow-2xl"
          tabindex="-1"
        >
          <button
            class="absolute right-5 top-5 font-grotesk text-sm uppercase tracking-wide text-ink/50 hover:text-clinical-500"
            aria-label="Close quote form"
            @click="close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-x-icon lucide-x"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <p class="micro-label mb-2">Request a Quote</p>
          <h2 id="quote-modal-title" class="heading mb-6 text-2xl">
            Let's scope your project
          </h2>

          <form
            v-if="!submitted"
            class="space-y-5"
            @submit.prevent="handleSubmit"
          >
            <FloatingLabelInput
              id="name"
              v-model="form.name"
              label="Full Name"
              required
            />
            <FloatingLabelInput
              id="company"
              v-model="form.company"
              label="Company"
              required
            />
            <FloatingLabelInput
              id="email"
              v-model="form.email"
              type="email"
              label="Work Email"
              required
            />
            <FloatingLabelInput
              id="phone"
              v-model="form.phone"
              type="tel"
              label="Phone"
            />
            <FloatingLabelInput
              id="details"
              v-model="form.details"
              as="textarea"
              label="Project Details"
            />
            <MagneticButton class="w-full">
              <button
                type="submit"
                class="btn-primary justify-center"
                :disabled="submitting"
              >
                {{ submitting ? "Sending…" : "Submit request" }}
              </button>
            </MagneticButton>
          </form>

          <div v-else class="py-6 text-center">
            <p class="font-grotesk text-clinical-500">
              Thank you — our team will be in touch shortly.
            </p>
            <p class="mt-1 text-sm text-ink/50">[Sample confirmation copy]</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, watch, nextTick } from "vue";
import FloatingLabelInput from "./FloatingLabelInput.vue";
import MagneticButton from "./MagneticButton.vue";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits(["close"]);

const panelEl = ref<HTMLElement | null>(null);
const submitting = ref(false);
const submitted = ref(false);

const form = reactive({
  name: "",
  company: "",
  email: "",
  phone: "",
  details: "",
});

function close() {
  emit("close");
}

async function handleSubmit() {
  submitting.value = true;
  try {
    await $fetch("/api/quote", { method: "POST", body: form });
    submitted.value = true;
  } catch (e) {
    // In production, surface a friendly inline error state here.
    console.error("Quote submission failed", e);
  } finally {
    submitting.value = false;
  }
}

// Focus the panel when opened; reset state when closed (basic focus management).
watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      submitted.value = false;
      await nextTick();
      panelEl.value?.focus();
    }
  },
);
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
