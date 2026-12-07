import type { Site } from "./types";

const robloxProfile = "https://www.roblox.com/users/12029828789/profile";

export const site: Site = {
  baseUrl: "https://zoutanuki.github.io/",
  name: "zoutanuki",
  goatcounter: "https://zoutanuki.goatcounter.com/count",
  title: "zoutanuki｜パパがつくる ゲームと音楽",
  description:
    "zoutanuki(ズータヌキ)のポートフォリオ。日本のソフトウェアエンジニア／2児のパパが、本業のあとに作っている Roblox のゲームと音楽。",
  tagline: { ja: "パパがつくる ゲームと音楽", en: "Games and music, made by a dad" },
  avatar: { src: "assets/avatar.jpg", alt: "zoutanuki のアイコン。葉っぱを乗せた青い子ぞう" },
  about: [
    {
      ja: "40歳。日本のIT企業でソフトウェアエンジニアをしながら、2児のパパをやっています。上の子は5歳です。",
      en: "I'm 40, a software engineer at an IT company in Japan, and a dad of two. My older child is 5.",
    },
    {
      ja: "本業のあとの時間で、ゲームと音楽をつくって公開しています。",
      en: "After work, I make games and music.",
    },
  ],
  works: [
    {
      id: "orbit-salvage",
      kind: "game",
      title: "ORBIT SALVAGE",
      subtitle: {
        ja: "宇宙でお宝を釣って、博物館をつくるゲーム",
        en: "Fish for treasures in space and build a museum.",
      },
      description: {
        ja: "宇宙磁石を打ち上げ、160以上の3Dトレジャーを釣り上げます。協力型の巨大ボスと戦い、宇宙博物館を建設できます。",
        en: "Launch a space magnet and fish up 160+ 3D treasures. Team up against a giant boss, and build a space museum.",
      },
      icon: "assets/orbit-icon.jpg",
      cover: { src: "assets/orbit-thumb.jpg", alt: "ORBIT SALVAGE のキーアート。宇宙飛行士と虹猫、宇宙の宝物" },
      links: [
        {
          kind: "roblox",
          label: { ja: "Roblox で遊ぶ", en: "Play on Roblox" },
          url: "https://www.roblox.com/games/82571807684837",
        },
        {
          kind: "youtube",
          label: { ja: "紹介ショート", en: "Short video" },
          url: { ja: "https://www.youtube.com/shorts/_6shotzS0w4", en: "https://www.youtube.com/shorts/Wwc5zR1-q9M" },
        },
      ],
    },
    {
      id: "sky-hop-tower",
      kind: "game",
      title: "Sky Hop Tower",
      subtitle: { ja: "スカイホップ・タワー（1,000m 超跳躍アスレチック）", en: "A 1,000m sky-high hopping tower." },
      description: {
        ja: "跳ねるほど強くなる、1,000mの天空アスレチック。ジャンプ力を伸ばして、頂上を目指します。",
        en: "The higher you bounce, the stronger you get. Build up your jump power and climb to the top.",
      },
      icon: "assets/skyhop-icon.jpg",
      cover: { src: "assets/skyhop-cover.jpg", alt: "Sky Hop Tower のアイコン。空に飛び上がるアバターと色とりどりの足場" },
      links: [
        {
          kind: "roblox",
          label: { ja: "Roblox で遊ぶ", en: "Play on Roblox" },
          url: "https://www.roblox.com/games/111661104347741",
        },
        {
          kind: "youtube",
          label: { ja: "紹介ショート", en: "Short video" },
          url: { ja: "https://www.youtube.com/shorts/euMnvWaY7Fc", en: "https://www.youtube.com/shorts/J4oYG9U2UmM" },
        },
      ],
    },
    {
      id: "asobi-eki",
      kind: "game",
      title: "あそびの えき",
      subtitle: { ja: "5歳の子どもと遊んでいる、家の中だけのゲーム集", en: "A home-only game collection for my 5-year-old." },
      description: {
        ja: "からくり しょうぎ、ころパタ、かずもりなど。家の PC で動かし、iPad から遊んでいます。",
        en: "Karakuri shogi, marble machines, and math games. It runs on a home PC and is played on an iPad.",
      },
      icon: "assets/asobi-eki-icon.png",
      links: [],
      hidden: true,
    },
    {
      id: "zoutanuki-avatar-item",
      kind: "item",
      title: { ja: "ゆるふわ子象の肩乗りペット", en: "Fluffy Baby Elephant Shoulder Pet" },
      subtitle: { ja: "アバターアイテム「zoutanuki」", en: "Avatar item \"zoutanuki\"." },
      description: {
        ja: "アバターの右肩にちょこんと座る、パステルカラーの子ぞうアクセサリーです。",
        en: "A pastel baby elephant that sits on your avatar's right shoulder.",
      },
      icon: "assets/elephant-item.jpg",
      cover: { src: "assets/elephant-cover.jpg", alt: "パステルブルーの子ぞうのアバターアイテム" },
      links: [
        {
          kind: "catalog",
          label: { ja: "カタログを見る", en: "View in catalog" },
          url: "https://www.roblox.com/catalog/75390179957235",
        },
      ],
    },
    {
      id: "my-first-song",
      kind: "music",
      title: "My First Song Ever",
      subtitle: { ja: "初めて公開した曲（Uplifting EDM）", en: "My first song — uplifting EDM." },
      description: {
        ja: "はじめて最後までつくって公開した曲です。",
        en: "The first song I finished and published.",
      },
      icon: "assets/music-thumb.jpg",
      youtubeId: "88W5zWNS7rw",
      links: [
        {
          kind: "youtube",
          label: { ja: "YouTube で見る", en: "Watch on YouTube" },
          url: "https://www.youtube.com/watch?v=88W5zWNS7rw",
        },
      ],
    },
  ],
  socials: [
    { service: "x", handle: "@zoutanuki", url: "https://x.com/zoutanuki" },
    { service: "youtube", handle: "@zoutanuki", url: "https://www.youtube.com/@zoutanuki" },
    // アカウントが BAN されたため非表示。復旧したら hidden を消す
    { service: "instagram", handle: "@zoutanuki_jp", url: "https://www.instagram.com/zoutanuki_jp/", hidden: true },
    // アカウント名を zoutanuki に変えたら handle と url を直し、hidden を消す
    { service: "tiktok", handle: "@shihandai_ed", url: "https://www.tiktok.com/@shihandai_ed", hidden: true },
    { service: "note", handle: "zoutanuki", url: "https://note.com/zoutanuki" },
    { service: "roblox", handle: "@zoutanuki", url: robloxProfile },
    { service: "github", handle: "zoutanuki", url: "https://github.com/zoutanuki" },
  ],
  since: 2026,
};
