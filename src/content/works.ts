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
  screenshots?: { src: string; alt: string }[]; // alt は必須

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
    // audioSrc / embedUrl は未確定のため未設定 → 既定挙動どおり再生ボタンなしで表示される
  },
  {
    id: 'mock-app-1',
    medium: 'app',
    title: 'サンプルアプリ',
    year: 2026,
    summary: 'モック用の概要文。実データ確定後にここを差し替える。',
    platform: ['iOS'],
    status: 'building',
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
];
