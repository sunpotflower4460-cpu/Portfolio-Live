export type Contact = {
  label: string;
  href: string;
};

export type About = {
  name: string;
  bio?: string; // 200字程度目安
  contacts?: Contact[];
};

// MOCK DATA — 要差し替え
// プロフィール文・連絡先は未確定のため、レイアウト検証用の仮データ
// （ユーザー承認済み。実データ確定後に bio / contacts を差し替える）。
export const about: About = {
  name: 'うえき',
  bio: 'モック用のプロフィール文。実データ確定後にここを差し替える。',
  contacts: [{ label: 'モック連絡先（要差し替え）', href: 'mailto:mock@example.com' }],
};
