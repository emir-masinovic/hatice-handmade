const storageKey = 'loomora-development-bag';

function createBagState(element: HTMLElement) {
  const prices = new Map(Object.entries<number>(JSON.parse(element.dataset.bagPrices!)));
  const maxQuantity = Number(element.dataset.maxQuantity);
  const formatter = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: element.dataset.currency,
    currencyDisplay: 'narrowSymbol',
  });
  const quantities = new Map<string, number>();
  const listeners = new Set<() => void>();
  let storageAvailable = true;
  let hasUnsavedChanges = false;

  const quantityFor = (id: string) => quantities.get(id) ?? 0;
  const lineTotal = (id: string) => quantityFor(id) * (prices.get(id) ?? 0);
  const notify = () => listeners.forEach(listener => listener());

  function refresh() {
    // A stale snapshot must not replace edits whose write failed on this page.
    if (hasUnsavedChanges) return;
    let saved: string | null;
    try {
      saved = localStorage.getItem(storageKey);
      storageAvailable = true;
    } catch {
      storageAvailable = false;
      notify();
      return;
    }

    quantities.clear();
    let stored: unknown;
    try { stored = JSON.parse(saved ?? 'null'); } catch {}
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      for (const [id, quantity] of Object.entries(stored)) {
        if (prices.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity) {
          quantities.set(id, quantity);
        }
      }
    }
    notify();
  }

  function setQuantity(id: string, quantity: number) {
    if (!prices.has(id) || !Number.isInteger(quantity) || quantity < 0 || quantity > maxQuantity) return;
    if (quantity) quantities.set(id, quantity);
    else quantities.delete(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(quantities)));
      hasUnsavedChanges = false;
    } catch {
      hasUnsavedChanges = true;
    }
    storageAvailable = !hasUnsavedChanges;
    notify();
  }

  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) refresh();
  });
  window.addEventListener('pageshow', refresh);
  refresh();

  return {
    maxQuantity,
    quantityFor,
    lineTotal,
    setQuantity,
    formatPrice: (minorUnits: number) => formatter.format(minorUnits / 100),
    getSummary() {
      let itemCount = 0;
      let subtotal = 0;
      for (const [id, quantity] of quantities) {
        itemCount += quantity;
        subtotal += lineTotal(id);
      }
      return { itemCount, subtotal, storageAvailable };
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      listener();
    },
  };
}

let bag: ReturnType<typeof createBagState> | undefined;

export function getBagState() {
  const config = document.querySelector<HTMLElement>('[data-bag-prices]');
  if (config) bag ??= createBagState(config);
  return bag;
}
