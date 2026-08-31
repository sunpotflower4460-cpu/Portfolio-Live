import type { About } from '../content/about';
import type { Work } from '../content/works';
import { usePlayer } from '../audio/PlayerContext';
import { NowPlaying } from './NowPlaying';

type NavItem = {
  href: string;
  label: string;
};

export function Rail({ about, items, works }: { about: About; items: NavItem[]; works: Work[] }) {
  const player = usePlayer();
  const current = works.find((w) => w.id === player.currentId);

  return (
    <aside className="rail" aria-label="サイトナビゲーション">
      <p className="rail-name">{about.name}</p>
      {items.length > 0 && (
        <nav aria-label="セクション">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <NowPlaying work={current} />
    </aside>
  );
}
