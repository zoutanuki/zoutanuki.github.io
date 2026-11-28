import { describe, expect, it } from "bun:test";
import { site } from "../content/site";
import type { Site, Work } from "../content/types";
import { esc, renderPage, visibleWorks } from "../src/render";

const root = new URL("..", import.meta.url).pathname;

const work = (over: Partial<Work>): Work => ({
  id: "w",
  kind: "game",
  title: "W",
  subtitle: { ja: "", en: "" },
  description: { ja: "", en: "" },
  icon: "assets/avatar.jpg",
  links: [],
  ...over,
});

const withWorks = (works: Work[]): Site => ({ ...site, works });

describe("renderPage", () => {
  it("HTML の特殊文字がエスケープされる", () => {
    const html = renderPage(withWorks([work({ title: `<script>"x"&'y'</script>` })]));
    expect(html).not.toContain("<script>");
    expect(html).toContain(esc(`<script>"x"&'y'</script>`));
  });

  it("hidden の作品はページに出ない", () => {
    const html = renderPage(withWorks([work({ id: "shown" }), work({ id: "secret", hidden: true })]));
    expect(html).toContain('id="shown"');
    expect(html).not.toContain("secret");
  });

  it("hidden の SNS はページに出ない", () => {
    const html = renderPage({
      ...site,
      socials: [
        { service: "x", handle: "@shown", url: "https://x.com/shown" },
        { service: "tiktok", handle: "@secret", url: "https://www.tiktok.com/@secret", hidden: true },
      ],
    });
    expect(html).toContain("@shown");
    expect(html).not.toContain("secret");
  });

  it("作品が 0 件の種類はセクションとナビに出ない", () => {
    const html = renderPage(withWorks([work({ kind: "game" })]));
    expect(html).toContain('id="games"');
    expect(html).not.toContain('id="items"');
    expect(html).not.toContain('href="#music"');
  });

  it("文言が日本語と英語の両方で出力され、既定の表示言語が日本語になる", () => {
    const html = renderPage(site);
    expect(html).toContain('<html lang="ja" data-lang="ja">');
    expect(html).toContain(`<span data-l="ja">${esc(site.tagline.ja)}</span>`);
    expect(html).toContain(`<span data-l="en" lang="en">${esc(site.tagline.en)}</span>`);
    expect(html).toContain('data-set-lang="en"');
  });

  it("OGP と Twitter カードの画像が絶対 URL になる", () => {
    const html = renderPage(site);
    expect(html).toContain(`property="og:image" content="${site.baseUrl}assets/og-image.jpg"`);
    expect(html).toContain(`name="twitter:image" content="${site.baseUrl}assets/og-image.jpg"`);
  });
});

describe("site データ", () => {
  it("作品の id が一意で、アンカーに使える形になる", () => {
    const ids = site.works.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it("表示する作品とサイトが参照する画像がすべて assets にある", async () => {
    const paths = visibleWorks(site).flatMap((w) => [w.icon, w.cover?.src].filter((p) => p !== undefined));
    paths.push(site.avatar.src, "assets/og-image.jpg", "assets/hero-bg.jpg");
    for (const p of paths) expect(await Bun.file(root + p).exists(), p).toBe(true);
  });

  it("リンクがすべて https になる", () => {
    const urls = [...site.works.flatMap((w) => w.links.map((l) => l.url)), ...site.socials.map((s) => s.url)];
    for (const u of urls) expect(u.startsWith("https://"), u).toBe(true);
  });
});
