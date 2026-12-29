import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { GLOBAL_AUDIO_TRACKS } from '../../features/lessons/data/lessons';
import { SEEDED_AUDIO_TRACKS } from '../data/seedLoader';
import { speakJapanese, stopSpeech } from '../lib/speech';
import { AudioTrack } from '../types/minna';

interface AudioContextValue {
  tracks: AudioTrack[];
  currentTrack: AudioTrack;
  isPlaying: boolean;
  progressSec: number;
  durationSec: number;
  playbackRate: number;
  isMuted: boolean;
  togglePlay: () => void;
  selectTrack: (trackId: string, autoPlay?: boolean) => void;
  playMediaTrack: (track: AudioTrack) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (sec: number) => void;
  cycleRate: () => void;
  toggleMute: () => void;
  playJapanesePhrase: (text: string) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);
const RATES = [0.75, 1.0, 1.25];

const DEFAULT_TRACKS: AudioTrack[] = [
  ...SEEDED_AUDIO_TRACKS,
  ...GLOBAL_AUDIO_TRACKS.filter((t) => !SEEDED_AUDIO_TRACKS.some((s) => s.id === t.id)),
];

export function AudioProvider({ children }: { children: ReactNode }) {
  const [tracks, setTracks] = useState<AudioTrack[]>(DEFAULT_TRACKS);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [actualDuration, setActualDuration] = useState<number | null>(null);
  const [rateIndex, setRateIndex] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = tracks[trackIndex] ?? DEFAULT_TRACKS[0];
  const playbackRate = RATES[rateIndex];
  const effectiveDuration = actualDuration ?? currentTrack.durationSec;

  // Keep native HTMLAudioElement synchronized for real MP3 playback
  useEffect(() => {
    const el = audioElRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
    el.muted = isMuted;
  }, [playbackRate, isMuted]);

  useEffect(() => {
    const el = audioElRef.current;
    if (!el) return;

    setActualDuration(null);
    if (!currentTrack.mediaUrl) {
      el.pause();
      el.removeAttribute('src');
      return;
    }

    el.src = currentTrack.mediaUrl;
    el.playbackRate = playbackRate;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {
        setIsPlaying(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack.id, currentTrack.mediaUrl]);

  useEffect(() => {
    const el = audioElRef.current;
    if (!el || !currentTrack.mediaUrl) return;
    if (isPlaying) {
      stopSpeech();
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  }, [isPlaying, currentTrack.mediaUrl]);

  // Fallback timer for Web Speech tracks without mediaUrl
  useEffect(() => {
    if (!isPlaying || currentTrack.mediaUrl) return;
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
  }, [isPlaying, playbackRate, currentTrack.durationSec, currentTrack.mediaUrl]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const nextState = !prev;
      if (currentTrack.mediaUrl) {
        stopSpeech();
      } else if (nextState && !isMuted && currentTrack.jpSpeech) {
        speakJapanese(currentTrack.jpSpeech, playbackRate);
      } else if (!nextState) {
        stopSpeech();
      }
      return nextState;
    });
  }, [currentTrack.mediaUrl, currentTrack.jpSpeech, isMuted, playbackRate]);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const idx = tracks.findIndex((t) => t.id === trackId);
      if (idx === -1) return;
      stopSpeech();
      setTrackIndex(idx);
      setProgressSec(0);
      setIsPlaying(autoPlay);
      if (autoPlay && !tracks[idx].mediaUrl && !isMuted && tracks[idx].jpSpeech) {
        speakJapanese(tracks[idx].jpSpeech!, playbackRate);
      }
    },
    [tracks, isMuted, playbackRate]
  );

  const playMediaTrack = useCallback((track: AudioTrack) => {
    stopSpeech();
    setTracks((prev) => {
      const existingIdx = prev.findIndex((t) => t.id === track.id);
      if (existingIdx !== -1) {
        setTrackIndex(existingIdx);
        return prev;
      }
      setTrackIndex(prev.length);
      return [...prev, track];
    });
    setProgressSec(0);
    setIsPlaying(true);
  }, []);

  const nextTrack = useCallback(() => {
    stopSpeech();
    const nextIdx = (trackIndex + 1) % tracks.length;
    setTrackIndex(nextIdx);
    setProgressSec(0);
    if (isPlaying && !tracks[nextIdx].mediaUrl && !isMuted && tracks[nextIdx].jpSpeech) {
      speakJapanese(tracks[nextIdx].jpSpeech!, playbackRate);
    }
  }, [trackIndex, tracks, isPlaying, isMuted, playbackRate]);

  const prevTrack = useCallback(() => {
    stopSpeech();
    const prevIdx = (trackIndex - 1 + tracks.length) % tracks.length;
    setTrackIndex(prevIdx);
    setProgressSec(0);
    if (isPlaying && !tracks[prevIdx].mediaUrl && !isMuted && tracks[prevIdx].jpSpeech) {
      speakJapanese(tracks[prevIdx].jpSpeech!, playbackRate);
    }
  }, [trackIndex, tracks, isPlaying, isMuted, playbackRate]);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(effectiveDuration, sec));
      setProgressSec(clamped);
      const el = audioElRef.current;
      if (el && currentTrack.mediaUrl) {
        el.currentTime = clamped;
      }
    },
    [effectiveDuration, currentTrack.mediaUrl]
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
      if (audioElRef.current && !audioElRef.current.paused) {
        audioElRef.current.pause();
        setIsPlaying(false);
      }
      if (!isMuted) speakJapanese(text, playbackRate);
    },
    [isMuted, playbackRate]
  );

  return (
    <AudioContext.Provider
      value={{
        tracks,
        currentTrack: { ...currentTrack, durationSec: effectiveDuration },
        isPlaying,
        progressSec,
        durationSec: effectiveDuration,
        playbackRate,
        isMuted,
        togglePlay,
        selectTrack,
        playMediaTrack,
        nextTrack,
        prevTrack,
        seekTo,
        cycleRate,
        toggleMute,
        playJapanesePhrase,
      }}
    >
      <audio
        ref={audioElRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setActualDuration(Math.round(dur));
        }}
        onTimeUpdate={(e) => {
          setProgressSec(e.currentTarget.currentTime);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setProgressSec(0);
        }}
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudioPlayer must be used within AudioProvider');
  return ctx;
}
