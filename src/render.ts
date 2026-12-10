import type { Link, Site, Text, Work, WorkKind } from "../content/types";
import { hudIcons, linkIcons, socialIcons, socialNames } from "./icons";

type SectionDef = { kind: WorkKind; id: string; code: string; tag: string; heading: Text; lead: Text };

export const sections: SectionDef[] = [
  {
    kind: "game",
    id: "games",
    code: "02",
    tag: "GAMES",
    heading: { ja: "ゲーム", en: "Games" },
    lead: { ja: "Roblox で公開しているゲームです。", en: "Games on Roblox." },
  },
  {
    kind: "item",
    id: "items",
    code: "03",
    tag: "AVATAR ITEMS",
    heading: { ja: "アバターアイテム", en: "Avatar Items" },
    lead: { ja: "Roblox のアバターにつけられるアイテムです。", en: "Items for your Roblox avatar." },
  },
  {
    kind: "music",
    id: "music",
    code: "04",
    tag: "MUSIC",
    heading: { ja: "音楽", en: "Music" },
    lead: { ja: "つくった曲です。", en: "Songs I made." },
  },
];

const about = { id: "about", code: "01", tag: "ABOUT", heading: { ja: "プロフィール", en: "About" } };
const follow = {
  id: "follow",
  code: "05",
  tag: "LINKS",
  heading: { ja: "発信", en: "Links" },
  lead: { ja: "作ったものや制作の過程を発信しています。", en: "I share what I make, and how I make it." },
};

export const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export const absUrl = (site: Site, path: string): string => new URL(path, site.baseUrl).href;

const siteHost = (site: Site): string => new URL(site.baseUrl).host;

const titleText = (w: Work): Text => (typeof w.title === "string" ? { ja: w.title, en: w.title } : w.title);

export const visibleWorks = (site: Site): Work[] => site.works.filter((w) => !w.hidden);

/** 両言語を出しておき、表示する方を html[data-lang] と CSS で選ぶ */
export const tr = (t: Text): string => `<span data-l="ja">${esc(t.ja)}</span><span data-l="en" lang="en">${esc(t.en)}</span>`;

const para = (t: Text, cls = ""): string => `<p${cls ? ` class="${cls}"` : ""}>${tr(t)}</p>`;

/** click は GoatCounter の管理画面にクリック数として並ぶイベント名 */
const extLink = (url: string, cls: string, inner: string, click: string, lang?: keyof Text): string =>
  `<a class="${cls}" href="${esc(url)}"${lang ? ` data-l="${lang}"` : ""} data-goatcounter-click="${esc(click)}" target="_blank" rel="noopener">${inner}</a>`;

/** 言語ごとの URL なら、両言語のリンクを出して表示する方を CSS で選ぶ */
const extLinks = (url: string | Text, cls: string, inner: string, click: string): string =>
  typeof url === "string"
    ? extLink(url, cls, inner, click)
    : extLink(url.ja, cls, inner, click, "ja") + extLink(url.en, cls, inner, click, "en");

// X などのクローラーは相対パスの画像を取れないため、OGP は絶対 URL で出す
function renderShareMeta(site: Site): string {
  const og = esc(absUrl(site, "assets/og-image.jpg"));
  return `<meta property="og:type" content="website"><meta property="og:url" content="${esc(site.baseUrl)}">
<meta property="og:title" content="${esc(site.title)}"><meta property="og:description" content="${esc(site.description)}">
<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="ja_JP"><meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${og}">`;
}

function renderHead(site: Site): string {
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<meta name="theme-color" content="#0a1019">
<link rel="canonical" href="${esc(site.baseUrl)}">
${renderShareMeta(site)}
<link rel="icon" href="assets/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="assets/favicon-192.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Orbitron:wght@600;700;800;900&display=swap">
<link rel="stylesheet" href="styles.css">
<script src="lang.js"></script>
<script data-goatcounter="${esc(site.goatcounter)}" async src="https://gc.zgo.at/count.js"></script>
</head>`;
}

const renderLangSwitch = (): string =>
  `<div class="lang" role="group" aria-label="Language">
<button type="button" data-set-lang="ja" aria-pressed="true">日本語</button><button type="button" data-set-lang="en" aria-pressed="false">EN</button>
</div>`;

function renderBar(site: Site, kinds: WorkKind[]): string {
  const navItems = [
    `<a class="nav-home" href="#top">HOME</a>`,
    `<a href="#${about.id}">${tr(about.heading)}</a>`,
    ...sections.filter((s) => kinds.includes(s.kind)).map((s) => `<a href="#${s.id}">${tr(s.heading)}</a>`),
    `<a href="#${follow.id}">${tr(follow.heading)}</a>`,
  ].join("");
  return `<header class="bar"><div class="wrap bar-in">
<a class="logo" href="#top"><span class="logo-mark"><img src="${esc(site.avatar.src)}" width="32" height="32" alt=""></span><span class="logo-text">${esc(siteHost(site))}</span></a>
<nav class="nav" aria-label="Menu">${navItems}</nav>
${renderLangSwitch()}
</div></header>`;
}

const titleCircuitTop = `<svg class="circuit circuit-top" viewBox="0 0 360 28" aria-hidden="true" focusable="false"><path d="M2 26V12L14 2H170" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="174" cy="2" r="3" fill="currentColor"/><path d="M126 10h6l-3 5h-6zm10 0h6l-3 5h-6zm10 0h6l-3 5h-6z" fill="var(--orange)"/></svg>`;
const titleCircuitBottom = `<svg class="circuit circuit-bottom" viewBox="0 0 360 28" aria-hidden="true" focusable="false"><path d="M358 2V16L346 26H190" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="186" cy="26" r="3" fill="currentColor"/><path d="M214 13h6l-3 5h-6zm10 0h6l-3 5h-6zm10 0h6l-3 5h-6z" fill="var(--orange)"/></svg>`;

function renderHero(site: Site, works: Work[]): string {
  const icons = works
    .map(
      (w) =>
        `<li><a class="hero-icon block-${w.kind}" href="#${esc(w.id)}" title="${esc(titleText(w).ja)}"><img src="${esc(w.icon)}" width="52" height="52" alt="${esc(titleText(w).ja)}"></a></li>`,
    )
    .join("");
  const cta = works.length
    ? `<a class="hud-cta" href="#works"><span class="hud-cta-in"><span>WORKS</span>${hudIcons.chevron}</span></a>`
    : `<a class="hud-cta" href="#about"><span class="hud-cta-in"><span>ABOUT</span>${hudIcons.chevron}</span></a>`;
  return `<section class="hero" aria-label="${esc(site.name)}">
<div class="hero-bg" aria-hidden="true"></div>
<div class="hero-grid" aria-hidden="true"></div>
<div class="wrap hero-in">
<div class="hero-copy">
<p class="hero-eyebrow">SYS // PORTFOLIO</p>
<div class="hero-title">
${titleCircuitTop}
<h1>${esc(site.name)}</h1>
${titleCircuitBottom}
</div>
${para(site.tagline, "tagline")}
<div class="hero-actions">${cta}</div>
${works.length ? `<ul class="hero-icons" aria-label="Works">${icons}</ul>` : ""}
</div>
</div>
</section>`;
}

function renderQuickNav(works: Work[]): string {
  const cards = [
    { href: `#${about.id}`, icon: hudIcons.about, label: "ABOUT", sub: { ja: "プロフィール", en: "Profile" } },
    ...(works.length
      ? [{ href: "#works", icon: hudIcons.works, label: "WORKS", sub: { ja: "ゲーム・アイテム・音楽", en: "Games, Items & Music" } }]
      : []),
    { href: `#${follow.id}`, icon: hudIcons.links, label: "LINKS", sub: { ja: "SNS・発信", en: "Socials & Links" } },
  ];
  const html = cards
    .map(
      (c) =>
        `<a class="hud-card" href="${c.href}"><span class="hud-card-shell"><span class="hud-card-in"><span class="hud-card-ic">${c.icon}</span><span class="hud-card-label"><span>${c.label}</span></span><span class="hud-card-sub">${tr(c.sub)}</span></span></span></a>`,
    )
    .join("");
  return `<nav class="hud-nav-sec wrap" aria-label="Quick navigation"><div class="hud-nav">${html}</div></nav>`;
}

const sectionHeading = (code: string, tag: string, t: Text): string =>
  `<div class="sec-head"><span class="sec-code">${esc(code)} // ${esc(tag)}</span><h2>${tr(t)}</h2></div>`;

function renderAbout(site: Site, works: Work[]): string {
  const counts = sections
    .map((s) => ({ tag: s.tag, n: works.filter((w) => w.kind === s.kind).length }))
    .filter((x) => x.n > 0);
  const stats = counts.length
    ? `<ul class="about-stats">${counts.map((c) => `<li><span>${esc(c.tag)}</span><b>${String(c.n).padStart(2, "0")}</b></li>`).join("")}</ul>`
    : "";
  return `<section class="sec wrap" id="${about.id}">
${sectionHeading(about.code, about.tag, about.heading)}
<div class="hud-frame block block-about"><div class="hud-frame-in about-in">
<div class="about-avatar"><img src="${esc(site.avatar.src)}" width="128" height="128" alt="${esc(site.avatar.alt)}"></div>
<div class="about-body">${site.about.map((t) => para(t)).join("")}${stats}</div>
</div></div>
</section>`;
}

const clickName = (w: Work, l: Link): string => `${l.kind}-${w.id}`;

const renderLink = (w: Work, l: Link, primary: boolean): string =>
  extLinks(l.url, primary ? "btn" : "btn ghost", `${linkIcons[l.kind]}<span>${tr(l.label)}</span>`, clickName(w, l));

const renderLinks = (w: Work): string =>
  w.links.length ? `<div class="actions">${w.links.map((l, i) => renderLink(w, l, i === 0)).join("")}</div>` : "";

const renderBadges = (badges: Text[] = []): string =>
  badges.length ? `<ul class="badges">${badges.map((b) => `<li>${tr(b)}</li>`).join("")}</ul>` : "";

function renderMedia(w: Work): string {
  if (w.youtubeId) {
    const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtubeId)}`;
    return `<div class="media embed"><iframe src="${src}" title="${esc(titleText(w).en)}" loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
  }
  if (!w.cover) return "";
  const img = `<img src="${esc(w.cover.src)}" loading="lazy" alt="${esc(w.cover.alt)}">`;
  const first = w.links[0];
  // カバー画像は先頭のボタンと同じ行き先なので、同じイベント名で数える
  return first ? extLinks(first.url, "media cover", img, clickName(w, first)) : `<div class="media cover">${img}</div>`;
}

function renderWork(w: Work): string {
  return `<article class="hud-frame card block-${w.kind}" id="${esc(w.id)}"><div class="hud-frame-in card-in">
${renderMedia(w)}
<div class="card-body">
<div class="card-head"><img class="icon" src="${esc(w.icon)}" width="56" height="56" alt="">
<div><h3>${tr(titleText(w))}</h3>${para(w.subtitle, "sub")}</div></div>
${renderBadges(w.badges)}
${para(w.description, "desc")}
${renderLinks(w)}
</div>
</div></article>`;
}

function renderSection(def: SectionDef, works: Work[]): string {
  const items = works.filter((w) => w.kind === def.kind);
  if (!items.length) return "";
  return `<section class="sec wrap" id="${def.id}">
${sectionHeading(def.code, def.tag, def.heading)}
${para(def.lead, "lead")}
<div class="grid${items.length === 1 ? " single" : ""}">${items.map(renderWork).join("")}</div>
</section>`;
}

function renderFollow(site: Site): string {
  const cards = site.socials
    .filter((s) => !s.hidden)
    .map((s) =>
      extLink(
        s.url,
        `hud-frame follow-card sns-${s.service}`,
        `<span class="hud-frame-in follow-in"><span class="ic">${socialIcons[s.service]}</span><span class="follow-meta"><b>${socialNames[s.service]}</b><span class="handle">${esc(s.handle)}</span></span></span>`,
        `sns-${s.service}`,
      ),
    )
    .join("");
  return `<section class="sec wrap" id="${follow.id}">
${sectionHeading(follow.code, follow.tag, follow.heading)}
${para(follow.lead, "lead")}
<div class="follow">${cards}</div>
</section>`;
}

export function renderPage(site: Site): string {
  const works = visibleWorks(site);
  const kinds = [...new Set(works.map((w) => w.kind))];
  const worksHtml = works.length
    ? `<div class="works-wrap" id="works">\n${sections.map((s) => renderSection(s, works)).filter(Boolean).join("\n")}\n</div>`
    : "";
  return `<!doctype html>
<html lang="ja" data-lang="ja">
${renderHead(site)}
<body id="top">
<a class="skip" href="#main">${tr({ ja: "本文へスキップ", en: "Skip to content" })}</a>
${renderBar(site, kinds)}
${renderHero(site, works)}
${renderQuickNav(works)}
<main id="main">
${renderAbout(site, works)}
${worksHtml}
${renderFollow(site)}
</main>
<footer><div class="wrap"><div class="footer-bar" aria-hidden="true"></div><p>© ${site.since} ${esc(site.name)}</p></div></footer>
</body>
</html>
`;
}
