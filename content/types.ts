export type Text = { ja: string; en: string };

export type LinkKind = "roblox" | "youtube" | "catalog" | "other";
export type Link = { label: Text; url: string; kind: LinkKind };

export type WorkKind = "game" | "item" | "music";

export type Work = {
  /** ページ内アンカー名。英小文字とハイフンで書く */
  id: string;
  kind: WorkKind;
  title: string;
  subtitle: Text;
  description: Text;
  /** assets/ からのパス */
  icon: string;
  cover?: { src: string; alt: string };
  /** music のときにプレイヤーとして埋め込む */
  youtubeId?: string;
  links: Link[];
  badges?: Text[];
  /** true の間はページに出さない(公開前の作品をデータだけ先に入れておく) */
  hidden?: boolean;
};

export type SocialService = "x" | "youtube" | "instagram" | "tiktok" | "note" | "roblox";
export type Social = { service: SocialService; handle: string; url: string; note?: Text };

export type Site = {
  /** OGP の絶対 URL を作るために使う。末尾は / */
  baseUrl: string;
  name: string;
  title: string;
  description: string;
  tagline: Text;
  avatar: { src: string; alt: string };
  about: Text[];
  aboutNote: string;
  works: Work[];
  socials: Social[];
  since: number;
};
