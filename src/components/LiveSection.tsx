import type { Work } from '../content/works';

function isPast(work: Work): boolean {
  if (!work.date) return false;
  return new Date(work.date).getTime() < Date.now();
}

function LiveList({ works }: { works: Work[] }) {
  return (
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
  );
}

export function LiveSection({ works }: { works: Work[] }) {
  if (works.length === 0) return null;

  const upcoming = works
    .filter((w) => !isPast(w))
    .sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
  const past = works
    .filter(isPast)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  return (
    <section id="live" aria-label="ライブ">
      {upcoming.length > 0 && (
        <>
          <h2>ライブ</h2>
          <LiveList works={upcoming} />
        </>
      )}
      {past.length > 0 && (
        <>
          <h2>これまでの出演</h2>
          <LiveList works={past} />
        </>
      )}
    </section>
  );
}
