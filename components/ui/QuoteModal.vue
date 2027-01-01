<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[100] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        @click.self="close"
      >
        <!-- Panel: bottom sheet on phones, centered dialog from `sm` up -->
        <div
          ref="panelEl"
          tabindex="-1"
          class="modal-panel relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-sterile-50 shadow-2xl outline-none sm:max-h-[88dvh] sm:max-w-xl sm:rounded-2xl lg:max-w-2xl"
        >
          <!-- Header (stays visible while the form scrolls) -->
          <div
            class="flex shrink-0 items-start justify-between gap-4 border-b border-ink/5 px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-7"
          >
            <div>
              <p class="micro-label mb-1.5">Request a Quote</p>
              <h2
                id="quote-modal-title"
                class="heading text-xl leading-tight sm:text-2xl"
              >
                Let's scope your project
              </h2>
            </div>
            <button
              type="button"
              class="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-ink/5 hover:text-clinical-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-clinical"
              aria-label="Close quote form"
              @click="close"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-5 w-5"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <!-- Form state: scrollable inputs/textarea + sticky error & submit footer -->
          <form
            v-if="!submitted"
            class="flex min-h-0 flex-1 flex-col overflow-hidden"
            @submit.prevent="handleSubmit"
          >
            <div
              class="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto overscroll-contain px-5 pt-5 pb-4 sm:grid-cols-2 sm:gap-5 sm:px-8 sm:pt-6"
            >
              <FloatingLabelInput
                id="q-name"
                v-model="form.name"
                label="Full Name"
                required
              />
              <FloatingLabelInput
                id="q-company"
                v-model="form.company"
                label="Company"
                required
              />
              <FloatingLabelInput
                id="q-email"
                v-model="form.email"
                type="email"
                label="Work Email"
                required
              />
              <FloatingLabelInput
                id="q-phone"
                v-model="form.phone"
                type="tel"
                label="Phone"
              />

              <div class="sm:col-span-2">
                <FloatingLabelInput
                  id="q-details"
                  v-model="form.details"
                  as="textarea"
                  label="Project Details"
                />
              </div>
            </div>

            <!-- Sticky footer: error message + submit button -->
            <div
              class="shrink-0 border-t border-ink/5 bg-sterile-50 px-5 pt-3 sm:px-8 sm:pt-4"
              :style="{
                paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
              }"
            >
              <p v-if="error" class="mb-3 text-sm text-oxide-700" role="alert">
                {{ error }}
              </p>

              <MagneticButton class="block w-full">
                <button
                  type="submit"
                  class="btn-primary w-full"
                  :disabled="submitting"
                >
                  {{ submitting ? 'Sending…' : 'Submit Request' }}
                </button>
              </MagneticButton>
            </div>
          </form>

          <!-- Submitted state -->
          <div
            v-else
            class="overflow-y-auto overscroll-contain px-5 py-10 text-center sm:px-8 sm:py-14"
            :style="{
              paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))',
            }"
          >
            <p class="font-grotesk text-lg text-clinical-500">
              Thank you — our engineering team will be in touch shortly.
            </p>
            <p class="mt-1 text-sm text-ink/50">
              We typically respond to project inquiries within one business day.
            </p>
            <button type="button" class="btn-secondary mt-8" @click="close">
              Close
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, watch, nextTick, onBeforeUnmount } from 'vue'
import FloatingLabelInput from './FloatingLabelInput.vue'
import MagneticButton from './MagneticButton.vue'
import { useScrollLock } from '~/composables/useScrollLock'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const panelEl = ref<HTMLElement | null>(null)
const submitting = ref(false)
const submitted = ref(false)
const error = ref('')
const scrollLock = useScrollLock()
let previousFocus: HTMLElement | null = null

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  details: '',
})

function close() {
  emit('close')
}

function getFocusable(): HTMLElement[] {
  if (!panelEl.value) return []
  return Array.from(
    panelEl.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
}

function handleKeydown(e: KeyboardEvent) {
  if (!props.open) return

  if (e.key === 'Escape') {
    e.preventDefault()
    close()
    return
  }

  if (e.key !== 'Tab') return
  const focusables = getFocusable()
  if (focusables.length === 0) return

  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement as HTMLElement | null

  if (e.shiftKey && (active === first || active === panelEl.value)) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && active === last) {
    e.preventDefault()
    first.focus()
  }
}

async function handleSubmit() {
  if (submitting.value) return
  submitting.value = true
  error.value = ''
  try {
    await $fetch('/api/quote', { method: 'POST', body: form })
    submitted.value = true
    Object.assign(form, {
      name: '',
      company: '',
      email: '',
      phone: '',
      details: '',
    })
  } catch (err: unknown) {
    const fetchError = err as {
      data?: { statusMessage?: string }
      statusMessage?: string
    }
    error.value =
      fetchError?.data?.statusMessage ||
      fetchError?.statusMessage ||
      'Something went wrong. Please try again.'
  } finally {
    submitting.value = false
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    scrollLock.setLocked(isOpen)
    if (typeof window === 'undefined') return

    if (isOpen) {
      previousFocus = document.activeElement as HTMLElement | null
      submitted.value = false
      error.value = ''
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      panelEl.value?.focus()
    } else {
      window.removeEventListener('keydown', handleKeydown)
      previousFocus?.focus()
      previousFocus = null
    }
  },
)

onBeforeUnmount(() => {
  scrollLock.unlock()
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  transform: translateY(40px);
}

@media (min-width: 640px) {
  .modal-enter-from .modal-panel,
  .modal-leave-to .modal-panel {
    transform: translateY(12px) scale(0.98);
  }
}

@media (prefers-reduced-motion: reduce) {
  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active .modal-panel,
  .modal-leave-active .modal-panel {
    transition: none;
  }
}
</style>
