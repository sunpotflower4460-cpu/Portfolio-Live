import { works } from './content/works';
import { about } from './content/about';
import { PlayerProvider } from './audio/PlayerContext';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Rail } from './components/Rail';
import { Dock } from './components/Dock';
import { MusicSection } from './components/MusicSection';
import { AppSection } from './components/AppSection';
import { LiveSection } from './components/LiveSection';
import { AboutSection } from './components/AboutSection';
import { StructuredData } from './components/StructuredData';

const musicWorks = works.filter((w) => w.medium === 'music');
const appWorks = works.filter((w) => w.medium === 'app');
const liveWorks = works.filter((w) => w.medium === 'live');

const navItems = [
  musicWorks.length > 0 && { href: '#music', label: '音楽' },
  appWorks.length > 0 && { href: '#apps', label: 'アプリ' },
  liveWorks.length > 0 && { href: '#live', label: 'ライブ' },
  { href: '#about', label: 'About / 連絡' },
].filter((item): item is { href: string; label: string } => Boolean(item));

export function App() {
  return (
    <PlayerProvider>
      <StructuredData about={about} works={works} />
      <div className="layout">
        <Rail about={about} items={navItems} works={works} />
        <div className="content">
          <Hero works={works} about={about} />
          <Nav items={navItems} />
          <main>
            <MusicSection works={musicWorks} />
            <AppSection works={appWorks} />
            <LiveSection works={liveWorks} />
            <AboutSection about={about} />
          </main>
        </div>
      </div>
      <Dock works={works} />
    </PlayerProvider>
  );
}
