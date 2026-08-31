import type { Work } from '../content/works';
import { usePlayer } from '../audio/PlayerContext';
import { NowPlaying } from './NowPlaying';

export function Dock({ works }: { works: Work[] }) {
  const player = usePlayer();
  const current = works.find((w) => w.id === player.currentId);

  if (!current) return null;

  return (
    <div className="dock">
      <NowPlaying work={current} />
    </div>
  );
}
