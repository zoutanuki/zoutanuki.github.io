import type { Link, Site, Text, Work, WorkKind } from "../content/types";
import { linkIcons, socialIcons, socialNames } from "./icons";

type SectionDef = { kind: WorkKind; id: string; heading: Text; lead: Text };

export const sections: SectionDef[] = [
  { kind: "game", id: "games", heading: { ja: "ゲーム", en: "Games" }, lead: { ja: "Roblox で公開しているゲームです。", en: "Games on Roblox." } },
  {
    kind: "item",
    id: "items",
    heading: { ja: "アバターアイテム", en: "Avatar Items" },
    lead: { ja: "Roblox のアバターにつけられるアイテムです。", en: "Items for your Roblox avatar." },
  },
  { kind: "music", id: "music", heading: { ja: "音楽", en: "Music" }, lead: { ja: "つくった曲です。", en: "Songs I made." } },
];

const about = { id: "about", heading: { ja: "プロフィール", en: "About" } };
const follow = {
  id: "follow",
  heading: { ja: "発信", en: "Follow" },
  lead: { ja: "作ったものや制作の過程を発信しています。", en: "I share what I make, and how I make it." },
};

export const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export const absUrl = (site: Site, path: string): string => new URL(path, site.baseUrl).href;

const titleText = (w: Work): Text => (typeof w.title === "string" ? { ja: w.title, en: w.title } : w.title);

export const visibleWorks = (site: Site): Work[] => site.works.filter((w) => !w.hidden);

/** 両言語を出しておき、表示する方を html[data-lang] と CSS で選ぶ */
export const tr = (t: Text): string => `<span data-l="ja">${esc(t.ja)}</span><span data-l="en" lang="en">${esc(t.en)}</span>`;

const para = (t: Text, cls = ""): string => `<p class="${cls}">${tr(t)}</p>`;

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
<meta name="theme-color" content="#FFF6EC">
<link rel="canonical" href="${esc(site.baseUrl)}">
${renderShareMeta(site)}
<link rel="icon" href="assets/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="assets/favicon-192.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap">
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
  const navItems = [...sections.filter((s) => kinds.includes(s.kind)), follow]
    .map((s) => `<a href="#${s.id}">${tr(s.heading)}</a>`)
    .join("");
  return `<header class="bar"><div class="wrap bar-in">
<a class="logo" href="#top"><img src="${esc(site.avatar.src)}" width="36" height="36" alt=""><span>${esc(site.name)}</span></a>
<nav class="nav" aria-label="Menu">${navItems}</nav>
${renderLangSwitch()}
</div></header>`;
}

function renderHero(site: Site, works: Work[]): string {
  const icons = works
    .map((w) => `<li><a class="hero-icon block-${w.kind}" href="#${esc(w.id)}" title="${esc(titleText(w).ja)}"><img src="${esc(w.icon)}" width="72" height="72" alt="${esc(titleText(w).ja)}"></a></li>`)
    .join("");
  return `<section class="hero" aria-label="${esc(site.name)}">
<div class="wrap hero-in">
<img class="avatar" src="${esc(site.avatar.src)}" width="148" height="148" alt="${esc(site.avatar.alt)}">
<h1>${esc(site.name)}</h1>
${para(site.tagline, "tagline")}
<ul class="hero-icons">${icons}</ul>
</div>
</section>`;
}

const heading = (t: Text): string => `<h2>${tr(t)}</h2>`;

function renderAbout(site: Site): string {
  return `<section class="sec wrap" id="${about.id}">
${heading(about.heading)}
<div class="block block-about">${site.about.map((t) => para(t)).join("")}</div>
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
  return `<article class="card block-${w.kind}" id="${esc(w.id)}">
${renderMedia(w)}
<div class="card-body">
<div class="card-head"><img class="icon" src="${esc(w.icon)}" width="56" height="56" alt="">
<div><h3>${tr(titleText(w))}</h3>${para(w.subtitle, "sub")}</div></div>
${renderBadges(w.badges)}
${para(w.description, "desc")}
${renderLinks(w)}
</div>
</article>`;
}

function renderSection(def: SectionDef, works: Work[]): string {
  const items = works.filter((w) => w.kind === def.kind);
  if (!items.length) return "";
  return `<section class="sec wrap" id="${def.id}">
${heading(def.heading)}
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
        `follow-card sns-${s.service}`,
        `<span class="ic">${socialIcons[s.service]}</span><span><b>${socialNames[s.service]}</b><span class="handle">${esc(s.handle)}</span></span>`,
        `sns-${s.service}`,
      ),
    )
    .join("");
  return `<section class="sec wrap" id="${follow.id}">
${heading(follow.heading)}
${para(follow.lead, "lead")}
<div class="follow">${cards}</div>
</section>`;
}

export function renderPage(site: Site): string {
  const works = visibleWorks(site);
  const kinds = [...new Set(works.map((w) => w.kind))];
  return `<!doctype html>
<html lang="ja" data-lang="ja">
${renderHead(site)}
<body id="top">
<a class="skip" href="#main">${tr({ ja: "本文へスキップ", en: "Skip to content" })}</a>
${renderBar(site, kinds)}
${renderHero(site, works)}
<main id="main">
${renderAbout(site)}
${sections.map((s) => renderSection(s, works)).join("\n")}
${renderFollow(site)}
</main>
<footer><div class="wrap"><p>© ${site.since} ${esc(site.name)}</p></div></footer>
</body>
</html>
`;
}
