const BAR_COUNT = 40;
const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 60;
const BAR_GAP_RATIO = 0.4; // バー幅に対する隙間の比率

// 実音源の解析はしない（技術スタック上 Web Audio API を使わないため）。
// 装飾として決め打ちの高さパターンを1度だけ生成する。
function generateBarHeights(count: number): number[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const h = 0.35 + 0.3 * Math.sin(t * Math.PI * 3) ** 2 + 0.15 * Math.sin(t * Math.PI * 11);
    return Math.max(0.15, Math.min(1, h));
  });
}

const BAR_HEIGHTS = generateBarHeights(BAR_COUNT);

export function Waveform({ progress }: { progress: number }) {
  const barSlot = VIEW_WIDTH / BAR_COUNT;
  const barWidth = barSlot * (1 - BAR_GAP_RATIO);
  const progressX = VIEW_WIDTH * progress;

  return (
    <div className="wave-wrap">
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} className="wave" role="img" aria-hidden="true">
        {BAR_HEIGHTS.map((h, i) => {
          const x = i * barSlot + (barSlot - barWidth) / 2;
          const barHeight = h * VIEW_HEIGHT;
          const y = (VIEW_HEIGHT - barHeight) / 2;
          const played = x < progressX;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={barWidth / 2}
              style={{ fill: played ? 'var(--c-brass)' : 'var(--c-haze)' }}
            />
          );
        })}
      </svg>
    </div>
  );
}
