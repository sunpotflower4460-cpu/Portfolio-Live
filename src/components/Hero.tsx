import type { Work } from '../content/works';
import type { About } from '../content/about';

function pickFeatured(works: Work[]): Work | undefined {
  const music = works.filter((w) => w.medium === 'music');
  return music.find((w) => w.featured) ?? music[0];
}

export function Hero({ works, about }: { works: Work[]; about: About }) {
  const featured = pickFeatured(works);

  return (
    <header className="hero">
      <h1>{about.name}</h1>
      <p className="hero-tagline">曲とアプリのポートフォリオ</p>
      {featured && <p className="hero-featured">{featured.title}</p>}
    </header>
  );
}
