import { ChevronDown, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { formatSeconds } from '../../shared/lib/format';
import { useAudioPlayer } from '../providers/AudioProvider';

interface AudioPlayerBarProps {
  collapsed: boolean;
  onToggleCollapse: (collapsed: boolean) => void;
}

export function AudioPlayerBar({ collapsed, onToggleCollapse }: AudioPlayerBarProps) {
  const audio = useAudioPlayer();
  const progressPct = Math.min(
    100,
    (audio.progressSec / Math.max(1, audio.currentTrack.durationSec)) * 100
  );

  return (
    <footer
      aria-label="Trình phát âm thanh học tập"
      className="fixed bottom-0 right-0 left-0 z-30 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/95 backdrop-blur-md lg:left-16"
    >
      {collapsed ? (
        <div className="flex h-10 items-center justify-between px-4 sm:px-6">
          <button
            onClick={audio.togglePlay}
            className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]"
          >
            {audio.isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#AD0A25]" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#AD0A25]" />
            )}
            <span className="truncate">{audio.currentTrack.title}</span>
          </button>
          <button
            onClick={() => onToggleCollapse(false)}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Mở trình phát
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:w-1/3">
            <button
              onClick={audio.togglePlay}
              aria-label={audio.isPlaying ? 'Tạm dừng' : 'Phát audio'}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#AD0A25] text-white transition-transform hover:scale-105 active:scale-95"
            >
              {audio.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]">
                {audio.currentTrack.title}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)]">
                {audio.currentTrack.lessonRef} · {audio.currentTrack.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3">
            <button
              onClick={audio.prevTrack}
              aria-label="Bài nghe trước"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] sm:flex"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
              {formatSeconds(audio.progressSec)}
            </span>
            <input
              type="range"
              aria-label="Tua tiến độ audio"
              min={0}
              max={audio.currentTrack.durationSec}
              value={Math.floor(audio.progressSec)}
              onChange={(e) => audio.seekTo(Number(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--border-hairline)] accent-[#AD0A25]"
              style={{
                background: `linear-gradient(to right, var(--accent-primary) ${progressPct}%, var(--border-hairline) ${progressPct}%)`,
              }}
            />
            <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
              {formatSeconds(audio.currentTrack.durationSec)}
            </span>
            <button
              onClick={audio.nextTrack}
              aria-label="Bài nghe tiếp theo"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] sm:flex"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden items-center justify-end gap-2 sm:flex sm:w-44">
            <button
              onClick={audio.cycleRate}
              title="Đổi tốc độ phát"
              className="h-8 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--text-primary)] hover:border-[#AD0A25]/40"
            >
              {audio.playbackRate.toFixed(2).replace(/\.00$/, '')}x
            </button>
            <button
              onClick={audio.toggleMute}
              aria-label={audio.isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {audio.isMuted ? (
                <VolumeX className="h-4 w-4 text-[#BA1A1A]" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <button
              onClick={() => onToggleCollapse(true)}
              aria-label="Thu gọn trình phát"
              title="Thu gọn trình phát"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
