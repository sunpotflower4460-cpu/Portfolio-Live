import type { Work } from '../content/works';
import { usePlayer } from '../audio/PlayerContext';

export function PlayToggle({ work }: { work: Work }) {
  const player = usePlayer();

  if (!work.audioSrc) return null;

  const isPlaying = player.currentId === work.id && player.isPlaying;

  return (
    <button
      type="button"
      className={`play-toggle${isPlaying ? ' is-playing' : ''}`}
      onClick={() => player.toggle(work.id, work.audioSrc!)}
    >
      {isPlaying ? '停止' : '再生'}
    </button>
  );
}
