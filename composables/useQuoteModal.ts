// Shared SSR-safe state so the header CTA, mobile nav, and any mid-page
// "Get a Quote" trigger all open the same modal instance.
export function useQuoteModal() {
  const isOpen = useState<boolean>("quote-modal-open", () => false);

  return {
    isOpen,
    open: () => {
      isOpen.value = true;
    },
    close: () => {
      isOpen.value = false;
    },
  };
}
