import type { LinkKind, SocialService } from "../content/types";

const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

const roblox = svg(`<path fill="currentColor" d="M5.4 2.7 21.3 8.1 18.6 21.3 2.7 15.9zm5.1 6.4-1.5 5.5 5.6 1.5 1.4-5.5z"/>`);
const youtube = svg(
  `<path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"/>`,
);

export const socialIcons: Record<SocialService, string> = {
  x: svg(
    `<path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.5l-5.1-6.7L5.7 22H2.6l7.3-8.3L.9 2h6.6l4.6 6.1zm-1.1 18.1h1.8L6.3 3.8H4.3z"/>`,
  ),
  youtube,
  instagram: svg(
    `<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>`,
  ),
  tiktok: svg(
    `<path fill="currentColor" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7z"/>`,
  ),
  note: svg(
    `<path fill="currentColor" d="M7 17V8.5h6.2a3.8 3.8 0 0 1 3.8 3.8V17h-2.6v-4.6c0-.9-.7-1.6-1.6-1.6H9.6V17z"/>`,
  ),
  roblox,
  github: svg(
    `<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>`,
  ),
};

export const linkIcons: Record<LinkKind, string> = {
  roblox,
  catalog: roblox,
  youtube,
  other: svg(`<path fill="none" stroke="currentColor" stroke-width="2.2" d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>`),
};

export const hudIcons = {
  about: svg(
    `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="9.5" r="2.6"/><path d="M7.8 17.2a4.4 4.4 0 0 1 8.4 0"/></g>`,
  ),
  works: svg(
    `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h3M8 17h2M14 13h4v4h-4z"/><circle cx="6.2" cy="6.5" r=".7" fill="currentColor" stroke="none"/><circle cx="9" cy="6.5" r=".7" fill="currentColor" stroke="none"/></g>`,
  ),
  links: svg(
    `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.4"/><circle cx="5.5" cy="6.5" r="2"/><circle cx="18.5" cy="6.5" r="2"/><circle cx="6.5" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M10.2 10.4 7.1 7.8M13.8 10.4l3.1-2.6M10.3 13.7l-2.5 2.7M13.7 13.7l2.9 2.8"/></g>`,
  ),
  chevron: svg(`<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6"/>`),
};

export const socialNames: Record<SocialService, string> = {
  x: "X",
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok",
  note: "note",
  roblox: "Roblox",
  github: "GitHub",
};
