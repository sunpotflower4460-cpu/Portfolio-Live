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

// 要確認: 実際の作品データが未提供のため、ダミーの作品・タイトル・概要文は
// 生成していない（設計指示書 ⑧-5 / キックオフ「必ず守ること」）。
// 以下を教えてもらい次第、このファイルに追記する。
//   - 音楽作品: id, title, year, summary（+ audioSrc または embedUrl）
//   - アプリ作品: id, title, year, summary, platform, storeUrl / status
//   - ライブ: id, title, year, summary, date, venue
export const works: Work[] = [];
