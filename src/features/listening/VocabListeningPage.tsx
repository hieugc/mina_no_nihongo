import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  Mic,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { stopSpeech } from '../../shared/lib/speech';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { LISTENING_PLAYLIST } from './data/listening';

export function VocabListeningPage() {
  const { showFurigana } = useAppPreferences();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBar, setActiveBar] = useState(8);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [savedFolders, setSavedFolders] = useState<Record<string, string>>({ 'ls-1': 'Cần ôn gấp' });
  const [shadowingActive, setShadowingActive] = useState(false);
  const [showMeaning, setShowMeaning] = useState(true);
  const popoverRef = useRef<HTMLDivElement>(null);

  const audio = useAudioPlayer();
  const track = LISTENING_PLAYLIST[selectedIndex];

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    if (!popoverOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [popoverOpen]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveBar((prev) => {
        if (prev >= track.waveform.length - 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying, track.waveform.length]);

  const handleTogglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (next) {
      audio.playJapanesePhrase(`${track.plainJp}。${track.examplePlain}`);
    } else {
      stopSpeech();
    }
  };

  const handleSelectTrack = (idx: number) => {
    stopSpeech();
    setSelectedIndex(idx);
    setActiveBar(0);
    setIsPlaying(false);
    setPopoverOpen(false);
  };

  const isSaved = Boolean(savedFolders[track.id]);

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <SectionCard className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold tabular-nums text-[#AD0A25] dark:text-[#F49AA9]">
                ForumFlash Audio · Bài {track.lessonNumber} · {track.pitchLabel}
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Luyện nghe từ vựng & phản xạ phát âm
              </h1>
            </div>

            <div className="relative" ref={popoverRef}>
              <button
                onClick={() => setPopoverOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'border-[#15803D]/40 bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#AD0A25]/40'
                }`}
              >
                {isSaved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                <span>{isSaved ? `Đã lưu · ${savedFolders[track.id]}` : 'Lưu từ vựng'}</span>
              </button>

              {popoverOpen && (
                <div className="absolute right-0 top-11 z-20 w-56 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2 shadow-xl">
                  <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
                    Chọn sổ tay lưu từ
                  </p>
                  {['Cần ôn gấp', 'Từ vựng giao tiếp N4', 'Ôn thi JLPT'].map((folder) => {
                    const selected = savedFolders[track.id] === folder;
                    return (
                      <button
                        key={folder}
                        onClick={() => {
                          setSavedFolders((prev) => ({ ...prev, [track.id]: folder }));
                          setPopoverOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                      >
                        <span>{folder}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-[#15803D]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="my-8 flex flex-col items-center text-center">
            <div className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              <RubyText segments={track.jpWord} showFurigana={showFurigana} />
            </div>
            <button
              onClick={() => setShowMeaning((prev) => !prev)}
              className="mt-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[#AD0A25]"
            >
              {showMeaning ? track.meaningVi : 'Bấm để xem nghĩa tiếng Việt'}
            </button>
            <div className="mt-4 max-w-xl rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                <RubyText segments={track.exampleJp} showFurigana={showFurigana} />
              </p>
              {showMeaning && <p className="mt-1 text-xs text-[var(--text-muted)]">{track.exampleVi}</p>}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
            <div className="flex h-24 items-center justify-between gap-1">
              {track.waveform.map((height, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveBar(idx)}
                  aria-label={`Tua tới mốc ${idx + 1}`}
                  className="group flex h-full flex-1 items-center justify-center"
                >
                  <span
                    className={`w-full max-w-[8px] rounded-full transition-colors duration-150 ${
                      idx <= activeBar
                        ? 'bg-[#AD0A25]'
                        : 'bg-[var(--border-hairline)] group-hover:bg-[#AD0A25]/40'
                    }`}
                    style={{ height: `${Math.max(16, height)}%` }}
                  />
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleSelectTrack((selectedIndex - 1 + LISTENING_PLAYLIST.length) % LISTENING_PLAYLIST.length)
                  }
                  aria-label="Từ trước"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#AD0A25]/40"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  onClick={handleTogglePlay}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#AD0A25] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8E081E]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? 'Tạm dừng' : 'Phát mẫu'}</span>
                </button>
                <button
                  onClick={() => handleSelectTrack((selectedIndex + 1) % LISTENING_PLAYLIST.length)}
                  aria-label="Từ tiếp theo"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#AD0A25]/40"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setActiveBar(0);
                    audio.playJapanesePhrase(track.plainJp);
                  }}
                  title="Phát lại từ đầu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#AD0A25]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShadowingActive((prev) => !prev)}
                  className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                    shadowingActive
                      ? 'border-[#AD0A25] bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#AD0A25]/40'
                  }`}
                >
                  <Mic className="h-4 w-4" />
                  <span>{shadowingActive ? 'Đang luyện nhại...' : 'Luyện phát âm'}</span>
                </button>
                <button
                  onClick={audio.cycleRate}
                  className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]"
                >
                  {audio.playbackRate.toFixed(2).replace(/\.00$/, '')}x
                </button>
              </div>
            </div>

            {shadowingActive && (
              <div className="mt-4 rounded-lg border border-[#AD0A25]/30 bg-[#FBEAEC]/60 px-4 py-2.5 text-xs text-[#7F1D1D] dark:bg-[#AD0A25]/15 dark:text-[#F49AA9]">
                Mẹo Shadowing: Nghe nhịp lên xuống của <strong>{track.reading}</strong> ({track.pitchLabel}) rồi lặp lại ngay sau khoảng nghỉ 1 giây.
              </div>
            )}
          </div>
        </SectionCard>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-4">
        <SectionCard>
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">Danh sách phát Bài 26</h2>
            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {selectedIndex + 1}/{LISTENING_PLAYLIST.length}
            </span>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {LISTENING_PLAYLIST.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTrack(idx)}
                  className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                    active ? 'bg-[#AD0A25]/8 dark:bg-[#E04861]/15' : 'hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          active ? 'text-[#AD0A25] dark:text-[#F49AA9]' : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {item.plainJp}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">{item.reading}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">{item.meaningVi}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {savedFolders[item.id] && <BookmarkCheck className="h-3.5 w-3.5 text-[#15803D]" />}
                    <Volume2 className={`h-4 w-4 ${active ? 'text-[#AD0A25]' : 'text-[var(--text-muted)]'}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
