import { ref } from 'vue'

// Single shared state so the header CTA, mobile nav, and any mid-page
// "Get a Quote" trigger all open the same modal instance.
const isOpen = ref(false)

export function useQuoteModal() {
  return {
    isOpen,
    open: () => (isOpen.value = true),
    close: () => (isOpen.value = false)
  }
}
