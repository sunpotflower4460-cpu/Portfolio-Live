import type { Work } from '../content/works';
import { PlayToggle } from './PlayToggle';

export function NowPlaying({ work }: { work: Work | undefined }) {
  if (!work || !work.audioSrc) return null;

  return (
    <div className="now-playing">
      <p className="now-playing-title">{work.title}</p>
      <PlayToggle work={work} />
    </div>
  );
}
