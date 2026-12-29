import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { GLOBAL_AUDIO_TRACKS } from '../../features/lessons/data/lessons';
import { speakJapanese, stopSpeech } from '../../shared/lib/speech';
import { AudioTrack } from '../../shared/types/minna';

interface AudioContextValue {
  tracks: AudioTrack[];
  currentTrack: AudioTrack;
  isPlaying: boolean;
  progressSec: number;
  playbackRate: number;
  isMuted: boolean;
  togglePlay: () => void;
  selectTrack: (trackId: string, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (sec: number) => void;
  cycleRate: () => void;
  toggleMute: () => void;
  playJapanesePhrase: (text: string) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);
const RATES = [0.75, 1.0, 1.25];

export function AudioProvider({ children }: { children: ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(34);
  const [rateIndex, setRateIndex] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const currentTrack = GLOBAL_AUDIO_TRACKS[trackIndex];
  const playbackRate = RATES[rateIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        const next = prev + 1 * playbackRate;
        if (next >= currentTrack.durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackRate, currentTrack.durationSec]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const nextState = !prev;
      if (nextState && !isMuted && currentTrack.jpSpeech) {
        speakJapanese(currentTrack.jpSpeech, playbackRate);
      } else if (!nextState) {
        stopSpeech();
      }
      return nextState;
    });
  }, [currentTrack.jpSpeech, isMuted, playbackRate]);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const idx = GLOBAL_AUDIO_TRACKS.findIndex((t) => t.id === trackId);
      if (idx === -1) return;
      setTrackIndex(idx);
      setProgressSec(0);
      setIsPlaying(autoPlay);
      if (autoPlay && !isMuted && GLOBAL_AUDIO_TRACKS[idx].jpSpeech) {
        speakJapanese(GLOBAL_AUDIO_TRACKS[idx].jpSpeech!, playbackRate);
      }
    },
    [isMuted, playbackRate]
  );

  const nextTrack = useCallback(() => {
    const nextIdx = (trackIndex + 1) % GLOBAL_AUDIO_TRACKS.length;
    setTrackIndex(nextIdx);
    setProgressSec(0);
    if (isPlaying && !isMuted && GLOBAL_AUDIO_TRACKS[nextIdx].jpSpeech) {
      speakJapanese(GLOBAL_AUDIO_TRACKS[nextIdx].jpSpeech!, playbackRate);
    }
  }, [trackIndex, isPlaying, isMuted, playbackRate]);

  const prevTrack = useCallback(() => {
    const prevIdx = (trackIndex - 1 + GLOBAL_AUDIO_TRACKS.length) % GLOBAL_AUDIO_TRACKS.length;
    setTrackIndex(prevIdx);
    setProgressSec(0);
    if (isPlaying && !isMuted && GLOBAL_AUDIO_TRACKS[prevIdx].jpSpeech) {
      speakJapanese(GLOBAL_AUDIO_TRACKS[prevIdx].jpSpeech!, playbackRate);
    }
  }, [trackIndex, isPlaying, isMuted, playbackRate]);

  const seekTo = useCallback(
    (sec: number) => setProgressSec(Math.max(0, Math.min(currentTrack.durationSec, sec))),
    [currentTrack.durationSec]
  );

  const cycleRate = useCallback(() => setRateIndex((prev) => (prev + 1) % RATES.length), []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      if (!prev) stopSpeech();
      return !prev;
    });
  }, []);

  const playJapanesePhrase = useCallback(
    (text: string) => {
      if (!isMuted) speakJapanese(text, playbackRate);
    },
    [isMuted, playbackRate]
  );

  return (
    <AudioContext.Provider
      value={{
        tracks: GLOBAL_AUDIO_TRACKS,
        currentTrack,
        isPlaying,
        progressSec,
        playbackRate,
        isMuted,
        togglePlay,
        selectTrack,
        nextTrack,
        prevTrack,
        seekTo,
        cycleRate,
        toggleMute,
        playJapanesePhrase,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudioPlayer must be used within AudioProvider');
  return ctx;
}
