export type Contact = {
  label: string;
  href: string;
};

export type About = {
  name: string;
  bio?: string; // 200字程度目安
  contacts?: Contact[];
};

// 要確認: プロフィール文（200字程度）と連絡先（メール/SNSリンク）が未提供。
// ダミー文面は生成していない。教えてもらい次第 bio / contacts を追記する。
export const about: About = {
  name: 'うえき',
};
