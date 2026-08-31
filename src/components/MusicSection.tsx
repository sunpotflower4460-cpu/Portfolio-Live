import type { Work } from '../content/works';

export function MusicSection({ works }: { works: Work[] }) {
  if (works.length === 0) return null;

  return (
    <section id="music" aria-labelledby="music-heading">
      <h2 id="music-heading">音楽</h2>
      <ul>
        {works.map((work, index) => (
          <li key={work.id}>
            <span className="ordinal">{String(index + 1).padStart(2, '0')}</span>
            <h3>{work.title}</h3>
            <p>{work.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
