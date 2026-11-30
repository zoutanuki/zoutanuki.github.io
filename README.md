# zoutanuki.github.io

zoutanuki のポートフォリオ。https://zoutanuki.github.io/

`content/site.ts` のデータから `src/render.ts` が静的 HTML を作る。main に push すると GitHub Actions が型チェック・テスト・ビルドをして GitHub Pages に公開する。

## 作品を追加する

1. 画像を `assets/` に置く。
   - アイコン: 正方形。512px 程度
   - カバー: 16:9。1152×648 程度
2. `content/site.ts` の `works` に 1 件足す。`kind` で載るセクションが決まる。
   - `game`: ゲーム
   - `item`: アバターアイテム
   - `music`: 音楽。`youtubeId` を書くとプレイヤーを埋め込む
3. `bun run check` を実行し、型チェック・テスト・ビルドが通ることを確かめる。

```ts
{
  id: "new-game",                 // ページ内リンク(#new-game)。英小文字とハイフン
  kind: "game",
  title: "NEW GAME",
  subtitle: { ja: "ひとことで", en: "In a word." },
  description: { ja: "説明", en: "Description." },
  icon: "assets/new-game-icon.jpg",
  cover: { src: "assets/new-game-cover.jpg", alt: "画像の説明" },
  links: [
    { kind: "roblox", label: { ja: "Roblox で遊ぶ", en: "Play on Roblox" }, url: "https://www.roblox.com/games/..." },
  ],
  badges: [{ ja: "新作", en: "New" }],
},
```

- 公開前の作品は `hidden: true` にしておくと、ページに出ない。公開したらこの行を消す。あそびの えき(`asobi-eki`)は、この状態で入れてある。
- 先頭のリンクが主ボタンになり、カバー画像のリンク先にもなる。

## SNS を変える

`content/site.ts` の `socials` を書き換える。作品と同じく `hidden: true` で非表示にできる。TikTok はアカウント名の変更待ちで非表示にしてある。変えたら `handle` と `url` を直し、`hidden` を消す。Roblox の URL はユーザー ID で指定しているので、ユーザー名を変えてもリンクは切れない。

## アクセス解析

GoatCounter で計測している。管理画面は https://zoutanuki.goatcounter.com/

- 計測先は `content/site.ts` の `goatcounter`。
- 外部リンクのクリックもイベントとして数える。イベント名は、作品のリンクが `<リンクの kind>-<作品の id>`(例: `roblox-orbit-salvage`)、SNS が `sns-<service>`。カバー画像のクリックは先頭のリンクと同じ名前で数える。
- localhost からのアクセスは GoatCounter 側で数えない。

## 手元で見る

```sh
bun install
bun run dev    # http://localhost:8080/
```
