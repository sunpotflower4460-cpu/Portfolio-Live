import type { Work } from '../content/works';

const STORE_LABELS: Record<string, string> = {
  iOS: 'App Store で見る',
  Android: 'Google Play で見る',
  macOS: 'Mac App Store で見る',
  Windows: 'Microsoft Store で見る',
  Web: 'サイトを開く',
};

function storeLabel(platform: Work['platform']): string {
  const known = platform?.find((p) => p in STORE_LABELS);
  return known ? STORE_LABELS[known] : 'ストアで見る';
}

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
            {work.platform && work.platform.length > 0 && (
              <ul className="tag-list">
                {work.platform.map((platform) => (
                  <li key={platform} className="tag">
                    {platform}
                  </li>
                ))}
              </ul>
            )}
            <p>{work.summary}</p>
            {work.screenshots && work.screenshots.length > 0 && (
              <ul className="screenshot-list">
                {work.screenshots.map((shot) => (
                  <li key={shot.src}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" width={shot.width} height={shot.height} />
                  </li>
                ))}
              </ul>
            )}
            {work.status === 'building' ? (
              <p className="status-building">制作中</p>
            ) : (
              work.storeUrl && (
                <a href={work.storeUrl} target="_blank" rel="noreferrer" className="store-link">
                  {storeLabel(work.platform)}
                </a>
              )
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
