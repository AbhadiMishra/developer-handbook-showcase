// Light or dark theme. Loaded in <head> without `type=module`, so the right colours are set before the first paint.
(() => {
  const key = 'handbook-theme';
  const root = document.documentElement;
  const device = window.matchMedia?.('(prefers-color-scheme: dark)');
  const valid = value => value === 'light' || value === 'dark' ? value : null;
  const read = () => { try { return valid(localStorage.getItem(key)); } catch { return null; } };
  let chosen = read();

  function show() {
    const theme = chosen ?? (device?.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    for (const button of document.querySelectorAll('.theme-switch')) {
      const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.hidden = false;
    }
  }
  show();
  document.addEventListener('DOMContentLoaded', show);
  document.addEventListener('click', event => {
    if (!event.target.closest?.('.theme-switch')) return;
    chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, chosen); } catch { /* The choice then lasts until the page is closed. */ }
    show();
  });
  // Until the visitor chooses, the page follows the device. A choice in another tab applies here too.
  device?.addEventListener('change', show);
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    chosen = valid(event.newValue);
    show();
  });
})();
