import type { About } from '../content/about';
import type { Work } from '../content/works';

function toIsoDuration(seconds?: number): string | undefined {
  if (!seconds) return undefined;
  return `PT${Math.round(seconds)}S`;
}

export function StructuredData({ about, works }: { about: About; works: Work[] }) {
  const sameAs = about.contacts?.map((c) => c.href).filter((href) => href.startsWith('http'));

  const person = {
    '@type': 'Person',
    name: about.name,
    ...(about.bio && { description: about.bio }),
    ...(sameAs && sameAs.length > 0 && { sameAs }),
  };

  const recordings = works
    .filter((w) => w.medium === 'music' && w.audioSrc)
    .map((w) => ({
      '@type': 'MusicRecording',
      name: w.title,
      byArtist: { '@type': 'Person', name: about.name },
      url: w.audioSrc,
      ...(toIsoDuration(w.durationSec) && { duration: toIsoDuration(w.durationSec) }),
    }));

  const graph = [person, ...recordings];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
