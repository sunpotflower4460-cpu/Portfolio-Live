import type { Work } from '../content/works';

export function AppSection({ works }: { works: Work[] }) {
  if (works.length === 0) return null;

  return (
    <section id="apps" aria-labelledby="apps-heading">
      <h2 id="apps-heading">アプリ</h2>
      <ul>
        {works.map((work) => (
          <li key={work.id}>
            <h3>{work.title}</h3>
            <p className="meta">{work.year}</p>
            <p>{work.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
