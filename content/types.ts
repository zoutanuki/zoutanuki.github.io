export type Text = { ja: string; en: string };

export type LinkKind = "roblox" | "youtube" | "catalog" | "other";
export type Link = {
  label: Text;
  /** 言語ごとに別のページへ飛ばすときは Text で書く */
  url: string | Text;
  kind: LinkKind;
};

export type WorkKind = "game" | "item" | "music";

export type Work = {
  /** ページ内アンカー名。英小文字とハイフンで書く */
  id: string;
  kind: WorkKind;
  /** 言語で変わらない名前は文字列で、訳すときは Text で書く */
  title: string | Text;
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

export type SocialService = "x" | "youtube" | "spotify" | "instagram" | "threads" | "tiktok" | "note" | "roblox" | "github";
export type Social = {
  service: SocialService;
  handle: string;
  url: string;
  /** true の間はページに出さない(アカウント名の変更待ちなど) */
  hidden?: boolean;
};

export type Site = {
  /** OGP の絶対 URL を作るために使う。末尾は / */
  baseUrl: string;
  name: string;
  /** GoatCounter の計測先。https://<code>.goatcounter.com/count */
  goatcounter: string;
  title: string;
  description: string;
  tagline: Text;
  avatar: { src: string; alt: string };
  about: Text[];
  works: Work[];
  socials: Social[];
  since: number;
};
