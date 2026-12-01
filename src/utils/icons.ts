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
  linkedin: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0a66c2"/><path d="M20 26h7v22h-7V26zm3.5-11a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM32 26h6.7v3c1-1.9 3.5-3.6 7.1-3.6 7.6 0 9 5 9 11.5V48h-7V38.2c0-2.3 0-5.4-3.3-5.4s-3.8 2.6-3.8 5.2V48h-7V26z" fill="#fff"/></svg>`
  ),
  github: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#181717"/><path fill="#fff" d="M32 13c-10.5 0-19 8.5-19 19 0 8.4 5.4 15.5 13 18 .9.2 1.3-.4 1.3-.9v-3.2c-5.3 1.1-6.4-2.5-6.4-2.5-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 2 2.9 2 1.7 2.9 4.5 2.1 5.6 1.6.2-1.2.7-2.1 1.2-2.6-4.2-.5-8.7-2.1-8.7-9.4 0-2.1.7-3.8 2-5.1-.2-.5-.9-2.4.2-5 0 0 1.6-.5 5.2 2a18 18 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1.1 2.6.4 4.5.2 5 1.2 1.3 2 3 2 5.1 0 7.3-4.5 8.9-8.7 9.4.7.6 1.3 1.7 1.3 3.5v5.2c0 .5.4 1.1 1.3.9 7.6-2.5 13-9.6 13-18 0-10.5-8.5-19-19-19z"/></svg>`
  ),
  goodsenpai: "/assets/goodsenpai.png",
};

export const FOLDER_ICONS = {
  generic: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 16c0-3.3 2.7-6 6-6h15l5 5h20c3.3 0 6 2.7 6 6v27c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V16z" fill="#38bdf8"/><path d="M6 22h52v26c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V22z" fill="#0284c7"/></svg>`
  ),
  images: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 16c0-3.3 2.7-6 6-6h15l5 5h20c3.3 0 6 2.7 6 6v27c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V16z" fill="#a78bfa"/><path d="M6 22h52v26c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V22z" fill="#7c3aed"/><circle cx="24" cy="33" r="4" fill="#fff"/><path d="M16 46l10-10 8 8 6-5 8 7H16z" fill="#fff" fill-opacity="0.9"/></svg>`
  ),
  text: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 16c0-3.3 2.7-6 6-6h15l5 5h20c3.3 0 6 2.7 6 6v27c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V16z" fill="#fbbf24"/><path d="M6 22h52v26c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V22z" fill="#d97706"/><path d="M20 33h24M20 41h16" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>`
  ),
  link: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 16c0-3.3 2.7-6 6-6h15l5 5h20c3.3 0 6 2.7 6 6v27c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V16z" fill="#34d399"/><path d="M6 22h52v26c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V22z" fill="#059669"/></svg>`
  ),
};

export const FILE_ICONS = {
  generic: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M14 6h24l14 14v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#cbd5e1"/><path d="M38 6v14h14z" fill="#94a3b8"/></svg>`
  ),
  text: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M14 6h24l14 14v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M38 6v14h14z" fill="#cbd5e1"/><path d="M20 30h24M20 38h24M20 46h16" stroke="#475569" stroke-width="3" stroke-linecap="round"/></svg>`
  ),
  info: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M14 6h24l14 14v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/><circle cx="32" cy="28" r="3" fill="#0284c7"/><path d="M32 35v13" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/></svg>`
  ),
  code: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M14 6h24l14 14v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#1e293b"/><path d="M25 32l-6 6 6 6M39 32l6 6-6 6M34 30l-4 16" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ),
  external: svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0284c7"/><path d="M26 20h18v18M44 20L24 40" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ),
};
