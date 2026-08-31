export type Medium = 'music' | 'app' | 'live';

export type Work = {
  id: string; // URL断片にも使う。半角英数とハイフンのみ
  medium: Medium;
  title: string;
  titleEn?: string;
  year: number;
  summary: string; // 1行。40〜60字を目安
  body?: string; // 任意。数段落まで
  featured?: boolean; // ヒーローに出す1件（medium:'music' のみ有効）

  // medium: 'music'
  audioSrc?: string; // 例: '/audio/xxxx.mp3'
  durationSec?: number;
  embedUrl?: string; // YouTube/ニコニコ。audioSrc が無い時のフォールバック
  tuning?: string; // 例: '432Hz'

  // medium: 'app'
  platform?: ('iOS' | 'Android' | 'Web' | 'macOS' | 'Windows')[];
  storeUrl?: string;
  status?: 'released' | 'inReview' | 'building';
  screenshots?: { src: string; alt: string; width?: number; height?: number }[]; // alt は必須。width/heightは分かればレイアウトシフト防止のため指定

  // medium: 'live'
  date?: string; // ISO 8601
  venue?: string;
  ticketUrl?: string;
};

// MOCK DATA — 要差し替え
// 実際の作品情報が未提供のため、レイアウト検証用の仮データを入れている
// （ユーザー承認済み。実データ確定後にこのブロックごと置き換える）。
// id に "mock-" の接頭辞を付けているので、差し替え漏れは grep で検出できる。
export const works: Work[] = [
  {
    id: 'mock-music-1',
    medium: 'music',
    title: 'サンプル楽曲',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    featured: true,
    // P1（常駐プレイヤー/ヒーロー波形）の動作検証用に、432Hzのサイン波のみのmp3を仮で割り当てている。
    // 実際の楽曲データに差し替える際は audioSrc ごと置き換える。
    audioSrc: '/audio/mock-track.mp3',
    durationSec: 5,
    tuning: '432Hz',
  },
  {
    id: 'mock-app-1',
    medium: 'app',
    title: 'サンプルアプリ',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    platform: ['iOS'],
    status: 'released',
    storeUrl: 'https://apps.apple.com/mock',
    // P2（スクショ表示）の動作検証用の仮画像。実データ確定後に screenshots ごと差し替える。
    screenshots: [
      { src: '/shots/mock-app-1.png', alt: 'サンプルアプリのスクリーンショット（モック・要差し替え）', width: 320, height: 692 },
    ],
  },
  {
    id: 'mock-app-2',
    medium: 'app',
    title: 'サンプルアプリ2',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    platform: ['Android'],
    status: 'building',
    // status:'building' の既定挙動（ストアリンク非表示・「制作中」表示）の検証用
  },
  {
    id: 'mock-live-1',
    medium: 'live',
    title: 'サンプルライブ',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    date: '2026-12-01',
    venue: '会場未定',
  },
  {
    id: 'mock-live-2',
    medium: 'live',
    title: 'サンプルライブ（過去）',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    date: '2026-05-10',
    venue: '会場未定',
    // 過去日→「これまでの出演」への自動振り分け（P3）の検証用
  },
];
