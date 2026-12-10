// Delegate for marked offers only. This edition has no paid plans.
export function installShipsiteFunnel(track) {
  if (typeof window === 'undefined' || window.__sourceFunnelInstalled) return;
  window.__sourceFunnelInstalled = true;
  const attributes = el => ({where: el.dataset.moment || el.dataset.shipsitePaywall || '', offer: el.dataset.offer || el.dataset.product || ''});
  document.addEventListener('click', e => {
    const el = e.target instanceof Element && e.target.closest('[data-shipsite-cta]');
    if (el) track('cta_click', attributes(el));
  });
  const seen = new WeakSet();
  const observer = new IntersectionObserver(rows => {
    for (const row of rows) if (row.isIntersecting && !seen.has(row.target)) {
      seen.add(row.target); track('paywall_shown', attributes(row.target)); observer.unobserve(row.target);
    }
  });
  const scan = () => document.querySelectorAll('[data-shipsite-paywall]').forEach(el => {if (!seen.has(el)) observer.observe(el)});
  scan(); new MutationObserver(scan).observe(document.body, {subtree:true,childList:true});
}
