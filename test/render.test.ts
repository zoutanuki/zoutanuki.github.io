import { describe, expect, it } from "bun:test";
import { site } from "../content/site";
import type { Link, Site, Work } from "../content/types";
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

  it("言語ごとの URL を持つリンクは、言語ごとに別のリンクとして出力される", () => {
    const url = { ja: "https://example.com/ja", en: "https://example.com/en" };
    const html = renderPage(withWorks([work({ links: [{ kind: "youtube", label: { ja: "動画", en: "Video" }, url }] })]));
    expect(html).toContain('href="https://example.com/ja" data-l="ja"');
    expect(html).toContain('href="https://example.com/en" data-l="en"');
  });

  it("GoatCounter の計測スクリプトが計測先つきで読み込まれる", () => {
    const html = renderPage(site);
    expect(html).toContain(`<script data-goatcounter="${site.goatcounter}" async src="https://gc.zgo.at/count.js"></script>`);
  });

  it("作品のリンクとカバー画像に、リンクの種類と作品 id のイベント名が付く", () => {
    const links: Link[] = [
      { kind: "roblox", label: { ja: "遊ぶ", en: "Play" }, url: "https://example.com/play" },
      { kind: "youtube", label: { ja: "動画", en: "Video" }, url: { ja: "https://example.com/ja", en: "https://example.com/en" } },
    ];
    const html = renderPage(withWorks([work({ id: "my-game", cover: { src: "assets/avatar.jpg", alt: "" }, links })]));
    expect(html.match(/data-goatcounter-click="roblox-my-game"/g)).toHaveLength(2);
    expect(html.match(/data-goatcounter-click="youtube-my-game"/g)).toHaveLength(2);
  });

  it("SNS のリンクに、サービス名のイベント名が付く", () => {
    const html = renderPage({ ...site, socials: [{ service: "x", handle: "@a", url: "https://x.com/a" }] });
    expect(html).toContain('data-goatcounter-click="sns-x"');
  });

  it("Instagram と Threads のリンクがフォロー欄に出力される", () => {
    const html = renderPage(site);
    expect(html).toContain('href="https://www.instagram.com/zoutanuki__jp/"');
    expect(html).toContain("@zoutanuki__jp");
    expect(html).toContain('data-goatcounter-click="sns-instagram"');
    expect(html).toContain('href="https://www.threads.com/@zoutanuki_jp"');
    expect(html).toContain("@zoutanuki_jp");
    expect(html).toContain('data-goatcounter-click="sns-threads"');
    expect(html).toContain("<b>Threads</b>");
  });

  it("Spotify のリンクがフォロー欄に出力される", () => {
    const html = renderPage(site);
    expect(html).toContain('href="https://open.spotify.com/artist/0fqWpEGOZwg1GtEzg2kaND"');
    expect(html).toContain('class="hud-frame follow-card sns-spotify"');
    expect(html).toContain('data-goatcounter-click="sns-spotify"');
    expect(html).toContain("<b>Spotify</b>");
    expect(html).toContain('<span class="handle">zoutanuki</span>');
  });

  it("新曲「クロック・ノイズ」が音楽セクションに出力される", () => {
    const html = renderPage(site);
    expect(html).toContain('id="clock-noise"');
    expect(html).toContain("クロック・ノイズ");
    expect(html).toContain("https://www.youtube-nocookie.com/embed/nEq-Wz5OzRM");
    expect(html).toContain('href="https://www.youtube.com/watch?v=nEq-Wz5OzRM"');
    expect(html).toContain('href="https://www.youtube.com/shorts/xTw1JTWikPs"');
  });

  it("OGP と Twitter カードの画像が絶対 URL になる", () => {
    const html = renderPage(site);
    expect(html).toContain(`property="og:image" content="${site.baseUrl}assets/og-image.jpg"`);
    expect(html).toContain(`name="twitter:image" content="${site.baseUrl}assets/og-image.jpg"`);
  });

  it("ネオンサイバーHUD のテーマカラーとヒーロー・クイックナビが出力される", () => {
    const html = renderPage(site);
    expect(html).toContain('<meta name="theme-color" content="#0a1019">');
    expect(html).toContain('class="hud-cta" href="#works"');
    expect(html).toContain('class="hud-nav"');
    expect(html).toContain('href="#about"');
    expect(html).toContain('href="#works"');
    expect(html).toContain('href="#follow"');
    expect(html).toContain('id="works"');
  });

  it("表示する作品が 0 件のときは works ラッパーを出さない", () => {
    const html = renderPage(withWorks([]));
    expect(html).not.toContain('id="works"');
  });
});

describe("site データ", () => {
  it("作品の id が一意で、アンカーに使える形になる", () => {
    const ids = site.works.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it("表示する作品とサイトが参照する画像がすべて assets にある", async () => {
    const paths = visibleWorks(site).flatMap((w) =>
      [w.icon, w.cover?.src].filter((p) => p !== undefined && !p.startsWith("https://")),
    );
    paths.push(site.avatar.src, "assets/og-image.jpg", "assets/hero-bg.jpg");
    for (const p of paths) expect(await Bun.file(root + p).exists(), p).toBe(true);
  });

  it("リンクがすべて https になる", () => {
    const linkUrls = site.works.flatMap((w) => w.links.flatMap((l) => (typeof l.url === "string" ? [l.url] : [l.url.ja, l.url.en])));
    const urls = [...linkUrls, ...site.socials.map((s) => s.url)];
    for (const u of urls) expect(u.startsWith("https://"), u).toBe(true);
  });
});
