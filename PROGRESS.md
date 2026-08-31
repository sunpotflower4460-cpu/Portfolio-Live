# PROGRESS.md

## P0（骨組みとデータ層）— 完了

- Vite + React 18 + TypeScript (strict) で初期化した（追加npmパッケージは Playwright を除き
  導入していない）。
- `src/styles/tokens.css` に指示書 ⑥ の色・書体・文字サイズ・行間・余白・角丸の変数をすべて
  定義した（コンポーネント側には生の `#hex` / `px` を書いていない。フォーカスリング幅も
  `--w-focus` トークンとして追加した）。
- `src/content/works.ts` に指示書 ④ の `Medium` / `Work` 型定義を実装した。
- `src/content/about.ts` にプロフィール用の型（`About` / `Contact`）を実装した。
- 音楽 / アプリ / ライブ / About の4セクションを縦に並べるコンポーネントを実装し、
  「作品が0件のカテゴリはセクションごと描画しない」という既定挙動も実装済み。

## P1（常駐プレイヤーとヒーロー）— 完了

- `src/audio/PlayerContext.tsx`: `<audio>` 1個を React Context で共有。どのセクションの
  再生ボタンからでも再生・停止でき、別セクションへスクロールしても再生が継続する。
  `play()` はすべてユーザーのクリックに紐づくボタンからしか呼ばれず、自動再生は一切しない
  （⑧-4）。
- デスクトップ: `.rail`（左レール、`position: sticky`）に 名前 / セクションナビ /
  再生中の曲 を常駐表示。モバイル: `.dock`（画面下部に固定）に再生中の曲のみ常駐表示し、
  何も再生していない間はDOMごと出さない（空の常駐バーを残さない）。
  レール幅は `tokens.css` の `--w-rail` に集約し、768px を唯一のレイアウト分岐点として
  コンポーネント側に直接コメントで明記した（色・文字・余白の⑥トークンとは別種の構造値）。
- `src/components/Waveform.tsx` + `Hero.tsx`: ヒーローにインラインSVGの波形を実装。
  読み込み時に左から一度だけ描かれる（`.wave-wrap` の1回限りのCSSアニメーション）。
  これ以外のユーザー操作によらない動きは追加していない。再生位置に応じて
  波形のバーが左から brass 色で塗り進む。`prefers-reduced-motion: reduce` 時は
  既存のグローバル設定によりアニメーション時間が実質0になることを確認済み。
- 音楽セクションの各曲にも同じ `PlayToggle` を再利用し、`audioSrc` が無く `embedUrl` のみの
  曲は「外部サイトで見る」リンクにフォールバックする（既定挙動どおり、両方無ければ何も出さない）。

### P1 動作検証（Chromiumで実施）

- 初期状態で `audio.paused === true`（自動再生していない）
- ヒーローの再生ボタンをクリック → `audio.paused === false`
- `#about` までスクロール後も再生継続（`currentTime` が増加）
- デスクトップ: レールに「サンプル楽曲 / 停止」の常駐表示が出る。スクロール後も
  `position: sticky` により画面上部に留まることを boundingBox で確認
  （`fullPage` スクリーンショットでは sticky 要素がスタンプ合成の都合でずれて見える
  既知の癖があったため、ビューポート単位のスクリーンショットと boundingBox で再確認した）
- モバイル(375px): 再生前はドックが存在せず、再生後にのみ画面下部に出現。
  375px幅で横スクロールは発生しない（再生前後とも確認）
- `prefers-reduced-motion: reduce` で `.wave-wrap` の `animation-duration` が実質0になる

### P1 で追加したモックアセットについて

- `public/audio/mock-track.mp3`: 432Hz のサイン波のみ、5秒。常駐プレイヤーと
  ヒーロー波形の動作検証のために ffmpeg で生成した仮の音声ファイル
  （実際の楽曲ではない。実データ確定時に本物の mp3 に差し替える）。
- `works.ts` の `mock-music-1` にこのファイルを割り当てた（`featured: true`、
  `tuning: '432Hz'` も設定）。

## P2（アプリ表示）— 完了

- `AppSection.tsx`: `screenshots` があるアプリはスクショを表示する。`<img loading="lazy">`
  で遅延読み込みし、サイズは強制せず（`max-width:100%; height:auto` のグローバル規則のみ）
  画像本来の比率（端末実寸のPNGをそのまま）で表示、角丸は画像用の `--r-md` を適用。
  `screenshots` が空のアプリは画像枠自体を出さずテキストのみ（既定挙動、変更なし）。
- `status` によるストアリンクの出し分け: `status: 'building'` は `--c-moss`
  （状態表示専用色）で「制作中」とだけ表示しリンクを出さない。それ以外で `storeUrl` が
  あればボタン文言に「起きること」を書く形でリンクを出す（`platform` に応じて
  「App Store で見る」「Google Play で見る」等に出し分け、判定不能なら「ストアで見る」）。
- `platform` はタグ（`--r-sm` の角丸チップ）として表示。ALL CAPS化や中黒結合はしていない。

### P2 動作検証（Chromiumで実施）

- スクショの `<img>` に `loading="lazy"` と必須の `alt` が付いていることを確認
- `status:'released'` + `storeUrl` のアプリ → 「App Store で見る」リンク（正しい href）が出る
- `status:'building'` のアプリ → リンクは出ず「制作中」のみ表示される
- 1280px・375px いずれも横スクロールは発生しない

### P2 で追加したモックアセットについて

- `public/shots/mock-app-1.png`: 320×692px の単色PNG（ffmpeg生成）。スクショ表示の
  動作検証専用で実際のスクリーンショットではない。実データ確定時に差し替える。
- `mock-app-1` を `status:'released'` + `storeUrl` + 上記スクショ付きに変更し、
  新たに `mock-app-2`（`status:'building'`）を追加して、既定挙動の両方の分岐
  （ストアリンク表示 / 「制作中」表示）を実際に描画して検証できるようにした。

## P3（仕上げ）— 完了

- **OGP/favicon**: `public/og.png`（1200×630）と `public/favicon.svg` を、実素材が無いため
  デザイントークンの色とヒーロー波形と同じモチーフ（インラインSVGの棒グラフ状の図形）だけで
  生成した。文字は入れていない（利用可能なCJKフォントが site の書体と異なり、変換ミスや
  文字化けの見た目リスクがあるため）。`index.html` に `<title>`・meta description・
  OGPタグ（og:title/description/image/type/site_name, twitter:card）・favicon linkを追加。
  ドメイン未確定のため `og:url` は入れていない。
- **構造化データ**: `src/components/StructuredData.tsx` が `about.ts` / `works.ts` から
  動的に `Person` + `MusicRecording`（`audioSrc` を持つ曲のみ）のJSON-LDを生成して出力する。
  ハードコードではないため、実データに差し替えれば内容も自動的に正しくなる。
  `about.contacts` の `mailto:` はSNS/プロフィールURLではないため `sameAs` には含めていない
  （`http`始まりのリンクのみ対象）。
- **404ページ**: このサイトはルーティングを持たない単一ページ構成のため、Cloudflare Pages が
  ホスト側で自動的に配信する `public/404.html` を用意した（Viteのビルドを経由しない唯一の
  静的例外ファイルのため、tokens.cssの値をコメント付きで直接書き写している）。
  実際のホスト側404挙動は Cloudflare Pages へのデプロイ後（P4）でないと確認できない。
- **ライブの過去/未来自動振り分け**: `LiveSection.tsx` が `date` を現在時刻と比較し、
  未来（または日付未定）は「ライブ」、過去は「これまでの出演」に自動で分ける。
  0件になる方の見出しは出さない。

### P3 動作検証（Chromiumで実施）

- JSON-LDが `Person` + `MusicRecording`（`mock-music-1` の分のみ、audioSrcなしの曲は含まれない）
  として正しく出力されることを確認
- ライブが日付で正しく「ライブ」「これまでの出演」に分かれることを確認
  （`mock-live-1`: 2026-12-01→ライブ、`mock-live-2`: 2026-05-10→これまでの出演。
  実行時の日付が2026-08-31のため、この境界での判定が正しく動くことも確認できた）
- `<title>` / meta description / og:image / favicon の内容を確認
- 1280px・375pxとも横スクロールなし、`<h1>` は1つのまま
- 2つ目の見出し（これまでの出演）に上との間隔が無かったため `main section ul + h2` の
  CSSを追加して修正済み

### P3 で追加したモックアセットについて

- `public/og.png`, `public/favicon.svg`: 実素材がないため、トークンの色とヒーローの
  波形モチーフのみで構成（文字なし）。差し替え候補というより「一次案」に近いが、
  実際のロゴ・ビジュアルができ次第差し替え可能。
- `mock-live-2`（過去日）を追加し、過去/未来振り分けの両方の分岐を実際に描画して検証した。

## モックデータについて（ユーザー承認済み・継続）

指示書 ⑧-5「ダミーの作品・ダミー画像・ロレムイプサムを生成しない」が既定ルールだが、
本人から「コンテンツは完成後に入れる。今はモックでよい」と明示的な承認を得ているため、
`works.ts`（音楽1・アプリ2・ライブ2、id は `mock-` 接頭辞）と `about.ts`（bio・連絡先）に
引き続きモックデータを使用している。実データ確定後、`mock-` で始まるエントリと
`public/audio/mock-track.mp3` / `public/shots/mock-app-1.png` を丸ごと差し替える。
`public/og.png` / `public/favicon.svg` も実際のロゴ・ビジュアルができ次第差し替え候補。

## 意図的に着手していない範囲

- P4（Cloudflare Pages デプロイ・Lighthouse/axe-core検証）
- 「0. 先に埋める欄」（独自ドメイン / 音源の置き場 / ヒーローに置く1曲）はユーザーから
  指定がなかったため、指示書の既定値どおりに実装した
  （*.pages.dev 公開想定、`public/audio/` にmp3直置き、featured未指定なら音楽1件目をヒーローに）。

## 確認したいこと

1. P3完了を確認後、P4（Cloudflare Pages デプロイ、Lighthouse/axe-core検証）に進んでよいか。
   デプロイには Cloudflare アカウント・プロジェクトの情報が必要になる可能性がある。
2. OGP画像・faviconは一次案（波形モチーフのみ、文字なし）。実際のロゴ・ビジュアルが
   できたら差し替える前提で問題ないか。
3. 「0. 先に埋める欄」の既定値のままで問題ないか。

（実際の曲・アプリ・ライブ情報とプロフィール文は完成後に提供いただく前提のため、
現時点では上記のモックデータのままにしてある。）

（参考: `npm audit` で開発サーバー用の esbuild/vite に moderate/high の指摘が出ているが、
本番ビルドには影響しない開発時のみの既知の脆弱性のため、今回は対応していない。）
