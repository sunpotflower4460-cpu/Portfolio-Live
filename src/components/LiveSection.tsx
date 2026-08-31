import type { Work } from '../content/works';

export function LiveSection({ works }: { works: Work[] }) {
  if (works.length === 0) return null;

  return (
    <section id="live" aria-labelledby="live-heading">
      <h2 id="live-heading">ライブ</h2>
      <ul>
        {works.map((work) => (
          <li key={work.id}>
            <h3>{work.title}</h3>
            <p className="meta">{work.date ?? work.year}</p>
            {work.venue && <p className="meta">{work.venue}</p>}
            <p>{work.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
