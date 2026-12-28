// The saved mode is applied before the first paint by a script in gatsby-ssr.js.
export const toggleTheme = () => {
  const root = document.documentElement;
  const current =
    root.dataset.theme ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked. The mode then lasts until the page is left.
  }
  // Colours the browser's own bars on phones.
  const colour = getComputedStyle(root).getPropertyValue('--bg').trim();
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', colour));
};
