import type { Work } from '../content/works';
import type { About } from '../content/about';
import { usePlayer } from '../audio/PlayerContext';
import { Waveform } from './Waveform';

function pickFeatured(works: Work[]): Work | undefined {
  const music = works.filter((w) => w.medium === 'music');
  return music.find((w) => w.featured) ?? music[0];
}

export function Hero({ works, about }: { works: Work[]; about: About }) {
  const featured = pickFeatured(works);
  const player = usePlayer();

  const isFeaturedCurrent = Boolean(featured) && player.currentId === featured?.id;
  const progress = isFeaturedCurrent && player.duration > 0 ? player.currentTime / player.duration : 0;
  const isPlaying = isFeaturedCurrent && player.isPlaying;

  const handleClick = () => {
    if (!featured?.audioSrc) return;
    player.toggle(featured.id, featured.audioSrc);
  };

  return (
    <header className="hero">
      <h1>{about.name}</h1>
      <p className="hero-tagline">曲とアプリのポートフォリオ</p>
      {featured && <p className="hero-featured">{featured.title}</p>}
      {featured?.audioSrc && (
        <button type="button" className={`hero-play${isPlaying ? ' is-playing' : ''}`} onClick={handleClick}>
          <Waveform progress={progress} />
          <span>{isPlaying ? '停止' : '再生'}</span>
        </button>
      )}
    </header>
  );
}
