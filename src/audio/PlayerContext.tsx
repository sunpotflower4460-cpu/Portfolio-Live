import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type PlayerState = {
  currentId: string | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
};

type PlayerApi = PlayerState & {
  toggle: (id: string, src: string) => void;
};

const PlayerContext = createContext<PlayerApi | null>(null);

const initialState: PlayerState = {
  currentId: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
};

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlayerState>(initialState);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setState((s) => ({ ...s, currentTime: audio.currentTime }));
    const onLoadedMetadata = () => setState((s) => ({ ...s, duration: audio.duration || 0 }));
    const onPlay = () => setState((s) => ({ ...s, isPlaying: true }));
    const onPause = () => setState((s) => ({ ...s, isPlaying: false }));
    const onEnded = () => setState((s) => ({ ...s, isPlaying: false, currentTime: 0 }));

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  // 呼び出しは常にユーザーのクリックに紐づくボタンからのみ発生する（自動再生はしない）
  const toggle = (id: string, src: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (state.currentId === id) {
      if (audio.paused) {
        void audio.play();
      } else {
        audio.pause();
      }
      return;
    }

    audio.src = src;
    setState((s) => ({ ...s, currentId: id, currentTime: 0, duration: 0 }));
    void audio.play();
  };

  const value = useMemo<PlayerApi>(() => ({ ...state, toggle }), [state]);

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" />
    </PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerApi {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return ctx;
}
