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
    {
      id: "moten-dance",
      kind: "music",
      title: "盲点ダンス",
      subtitle: { ja: "日本語詞のオリジナル曲（リリックビデオ）", en: "An original song with Japanese lyrics (lyric video)." },
      description: {
        ja: "ネオンの雨の街で、誰かが決めた「正しさ」を脱ぎ捨て、不格好なままビートを踏み鳴らす曲です。",
        en: "In a rainy, neon-lit city, throw off someone else's idea of \"right\" and stomp to the beat, however awkward you look.",
      },
      icon: "assets/moten-dance-thumb.jpg",
      youtubeId: "3XcsH8NrGsI",
      links: [
        {
          kind: "youtube",
          label: { ja: "YouTube で見る", en: "Watch on YouTube" },
          url: "https://www.youtube.com/watch?v=3XcsH8NrGsI",
        },
      ],
    },
    {
      id: "world-in-full-color",
      kind: "music",
      title: "World in Full Color",
      subtitle: { ja: "英語詞のオリジナル曲（ロック）", en: "An original rock song with English lyrics." },
      description: {
        ja: "夜が明けて、世界が色を取り戻していく。迷いも痛みも音に溶かして、新しい季節へ向かう曲です。",
        en: "As night breaks, the world gets its color back. Doubt and pain melt into the sound on the way to a new season.",
      },
      icon: "assets/world-in-full-color-thumb.jpg",
      youtubeId: "whIYvqJTgRA",
      links: [
        {
          kind: "youtube",
          label: { ja: "YouTube で見る", en: "Watch on YouTube" },
          url: "https://www.youtube.com/watch?v=whIYvqJTgRA",
        },
      ],
    },
    {
      id: "clock-noise",
      kind: "music",
      title: "クロック・ノイズ",
      subtitle: { ja: "日本語詞のオリジナル曲（アニメMV）", en: "An original song with Japanese lyrics (anime MV)." },
      description: {
        ja: "午前三時、雨の街。ヘッドホンでノイズを閉ざしていた彼が、地下のビートに導かれ、やがて自分の手で扉を開けるまでの曲です。",
        en: "3 a.m. in a rainy city. Shutting out the noise with headphones, he is drawn to an underground beat until he opens the door with his own hands.",
      },
      icon: "assets/clock-noise-thumb.jpg",
      youtubeId: "nEq-Wz5OzRM",
      links: [
        {
          kind: "youtube",
          label: { ja: "YouTube で見る", en: "Watch on YouTube" },
          url: "https://www.youtube.com/watch?v=nEq-Wz5OzRM",
        },
        {
          kind: "youtube",
          label: { ja: "ショート版", en: "Short version" },
          url: "https://www.youtube.com/shorts/xTw1JTWikPs",
        },
      ],
    },
    {
      id: "ippaku-okure",
      kind: "music",
      title: "一拍遅れ",
      subtitle: { ja: "日本語詞のオリジナル曲（アニメMV）", en: "An original song with Japanese lyrics (anime MV)." },
      description: {
        ja: "午前零時の交差点で、みんなが青信号を渡っていく中、僕だけがまだ赤信号を見ている。世界から一拍ずれたまま、それでも心臓は鳴っている曲です。",
        en: "At a midnight crossing, everyone else crosses on green while I am still watching the red light. A song about being one beat behind the world, with my heart still beating.",
      },
      icon: "https://i.ytimg.com/vi/GjYd6hqw9uw/hqdefault.jpg",
      youtubeId: "GjYd6hqw9uw",
      links: [
        {
          kind: "youtube",
          label: { ja: "YouTube で見る", en: "Watch on YouTube" },
          url: "https://www.youtube.com/watch?v=GjYd6hqw9uw",
        },
        {
          kind: "youtube",
          label: { ja: "ショート版", en: "Short version" },
          url: "https://www.youtube.com/shorts/3fcHnEQXnic",
        },
      ],
    },
  ],
  socials: [
    { service: "x", handle: "@zoutanuki", url: "https://x.com/zoutanuki" },
    { service: "youtube", handle: "@zoutanuki", url: "https://www.youtube.com/@zoutanuki" },
    { service: "spotify", handle: "zoutanuki", url: "https://open.spotify.com/artist/0fqWpEGOZwg1GtEzg2kaND" },
    { service: "instagram", handle: "@zoutanuki__jp", url: "https://www.instagram.com/zoutanuki__jp/" },
    { service: "threads", handle: "@zoutanuki_jp", url: "https://www.threads.com/@zoutanuki_jp" },
    { service: "tiktok", handle: "@zoutanuki", url: "https://www.tiktok.com/@zoutanuki" },
    { service: "note", handle: "zoutanuki", url: "https://note.com/zoutanuki" },
    { service: "roblox", handle: "@zoutanuki", url: robloxProfile },
    { service: "github", handle: "zoutanuki", url: "https://github.com/zoutanuki" },
  ],
  since: 2026,
};
