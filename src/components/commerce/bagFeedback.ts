export function createBagFeedback(root: HTMLElement, toggle: HTMLButtonElement) {
  const announcement = root.querySelector<HTMLElement>('.bag-announcement')!;
  const notification = root.querySelector<HTMLElement>('.bag-notification')!;
  const title = notification.querySelector<HTMLElement>('[data-feedback-title]')!;
  const detail = notification.querySelector<HTMLElement>('[data-feedback-detail]')!;
  const close = notification.querySelector<HTMLButtonElement>('.notification-close')!;
  const flight = root.querySelector<HTMLElement>('.bag-flight')!;
  const icon = toggle.querySelector('svg')!;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const notificationDuration = Number(root.dataset.notificationMs);
  const flightDuration = Number(root.dataset.flightMs);
  let dismissTimer: number | undefined;
  let source: HTMLButtonElement;
  let animation: Animation | undefined;

  function dismiss() {
    window.clearTimeout(dismissTimer);
    const restoreFocus = notification.contains(document.activeElement);
    notification.removeAttribute('data-open');
    notification.inert = true;
    if (restoreFocus) source.focus({ preventScroll: true });
  }

  function scheduleDismissal() {
    window.clearTimeout(dismissTimer);
    dismissTimer = window.setTimeout(dismiss, notificationDuration);
  }

  close.addEventListener('click', dismiss);
  notification.addEventListener('focusin', () => window.clearTimeout(dismissTimer));
  notification.addEventListener('focusout', event => {
    if (event.relatedTarget instanceof Node && notification.contains(event.relatedTarget)) return;
    if (notification.hasAttribute('data-open')) scheduleDismissal();
  });

  function notify(button: HTMLButtonElement, heading: string, message: string) {
    source = button;
    title.textContent = heading;
    detail.textContent = message;
    notification.inert = false;
    notification.setAttribute('data-open', '');
    scheduleDismissal();
  }

  function cancelFlight() {
    animation?.cancel();
    animation = undefined;
    flight.hidden = true;
    icon.removeAttribute('data-bag-pulse');
  }

  function fly(button: HTMLButtonElement) {
    cancelFlight();
    if (reducedMotion.matches || typeof flight.animate !== 'function') return false;
    const from = button.getBoundingClientRect();
    const to = icon.getBoundingClientRect();
    if (!from.width || !to.width || to.top < 0 || to.bottom > innerHeight) return false;
    const x0 = from.left + from.width / 2;
    const y0 = from.top + from.height / 2;
    const x1 = to.left + to.width / 2;
    const y1 = to.top + to.height / 2;
    const bend = Math.min(96, Math.abs(y1 - y0) / 3 + 24);
    const midX = (x0 + x1) / 2 + (x1 > innerWidth / 2 ? -bend : bend);
    const midY = (y0 + y1) / 2 - bend;
    const frames = Array.from({ length: 17 }, (_, index) => {
      const t = index / 16;
      const remainder = 1 - t;
      const x = remainder ** 2 * x0 + 2 * remainder * t * midX + t ** 2 * x1;
      const y = remainder ** 2 * y0 + 2 * remainder * t * midY + t ** 2 * y1;
      return {
        transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${1 - .72 * t})`,
        opacity: 1 - .55 * t,
      };
    });
    dismiss();
    flight.hidden = false;
    animation = flight.animate(frames, { duration: flightDuration, easing: 'ease-in-out' });
    animation.onfinish = () => {
      animation = undefined;
      flight.hidden = true;
      icon.setAttribute('data-bag-pulse', '');
    };
    return true;
  }

  if (root.dataset.mode === 'fly-to-bag') {
    window.addEventListener('scroll', cancelFlight, { passive: true });
    window.addEventListener('resize', cancelFlight);
    window.visualViewport?.addEventListener('resize', cancelFlight);
    reducedMotion.addEventListener('change', cancelFlight);
    icon.addEventListener('animationend', () => icon.removeAttribute('data-bag-pulse'));
  }

  return {
    added(button: HTMLButtonElement, name: string, quantity: number, limit: number) {
      const limitMessage = quantity === limit ? `Maximum of ${limit} reached.` : '';
      announcement.textContent = `${name} added to bag. ${quantity} in bag. ${limitMessage}`;
      if (root.dataset.mode !== 'fly-to-bag' || !fly(button)) {
        notify(button, 'Added to bag', limitMessage ? `${name}. ${limitMessage}` : name);
      }
    },
    atLimit(button: HTMLButtonElement, limit: number) {
      const message = `Maximum ${limit} per item.`;
      announcement.textContent = message;
      cancelFlight();
      notify(button, 'Quantity limit reached', message);
    },
  };
}
