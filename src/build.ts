import { cp, mkdir, rm } from "node:fs/promises";
import { site } from "../content/site";
import { renderPage } from "./render";

const root = new URL("..", import.meta.url).pathname;
const dist = `${root}dist`;

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await Bun.write(`${dist}/index.html`, renderPage(site));
await cp(`${root}src/styles.css`, `${dist}/styles.css`);
await cp(`${root}src/lang.js`, `${dist}/lang.js`);
await cp(`${root}assets`, `${dist}/assets`, { recursive: true });
// GitHub Pages の Jekyll 処理を止め、出力をそのまま配信させる
await Bun.write(`${dist}/.nojekyll`, "");
console.log(`built ${dist}`);
