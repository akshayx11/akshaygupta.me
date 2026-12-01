function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const APP_ICONS = {
  about: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g1)"/><circle cx="32" cy="24" r="9" fill="#fff"/><path d="M17 50c0-8.3 6.7-14 15-14s15 5.7 15 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`
  ),
  pdf: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="8" y="4" width="48" height="56" rx="10" fill="#dc2626"/><path d="M40 4v14h16" fill="#fca5a5"/><text x="32" y="45" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="16">PDF</text></svg>`
  ),
  projects: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g2)"/><path d="M14 22c0-2.2 1.8-4 4-4h10l4 4h14c2.2 0 4 1.8 4 4v18c0 2.2-1.8 4-4 4H18c-2.2 0-4-1.8-4-4V22z" fill="#fff" fill-opacity="0.92"/><path d="M22 33h20M22 40h13" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>`
  ),
  contact: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g3)"/><rect x="13" y="19" width="38" height="26" rx="4" fill="none" stroke="#fff" stroke-width="4"/><path d="M15 21l17 13 17-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ),
  lite: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#334155"/><path d="M35 12L17 35h13l-2 17 19-24H34l1-16z" fill="#fbbf24"/></svg>`
  ),
  intro3d: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1c1917"/><polygon points="32,12 52,23 52,43 32,54 12,43 12,23" fill="none" stroke="#ffb04a" stroke-width="3.5"/><polyline points="12,23 32,34 52,23" fill="none" stroke="#ffd9a0" stroke-width="3"/><line x1="32" y1="34" x2="32" y2="54" stroke="#ffd9a0" stroke-width="3"/></svg>`
  ),
};
