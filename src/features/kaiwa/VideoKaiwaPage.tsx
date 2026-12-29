import { useEffect, useRef, useState } from 'react';
import { Film, Languages, Pause, Play, Volume2 } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { SEEDED_KAIWA } from '../../shared/data/seedLoader';
import { formatSeconds } from '../../shared/lib/format';
import { stopSpeech } from '../../shared/lib/speech';
import { QuizOptionButton } from '../../shared/ui/QuizOptionButton';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { KAIWA_DIALOGUE_LINES, KAIWA_QUIZ } from './data/kaiwa';

const KAIWA_SCENE = '/src/assets/images/kaiwa_tokyo_station_1798566679527.jpg';

export function VideoKaiwaPage() {
  const { showFurigana } = useAppPreferences();
  const [selectedLessonId, setSelectedLessonId] = useState<number>(SEEDED_KAIWA[0]?.lessonId ?? 26);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(56);
  const [showViSub, setShowViSub] = useState(true);
  const [showJpSub, setShowJpSub] = useState(true);
  const [showSampleVideo, setShowSampleVideo] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [imgError, setImgError] = useState(false);
  const kaiwaAudioRef = useRef<HTMLAudioElement | null>(null);

  const audio = useAudioPlayer();
  const activeLesson = SEEDED_KAIWA.find((k) => k.lessonId === selectedLessonId);
  const lines = activeLesson?.lines ?? KAIWA_DIALOGUE_LINES;
  const quiz = activeLesson?.quiz ?? KAIWA_QUIZ;
  const audioUrl = activeLesson?.audioUrl;

  const activeLine =
    lines.find((line) => currentSec >= line.startSec && currentSec < line.endSec) || lines[0];

  useEffect(() => {
    setIsPlaying(false);
    setCurrentSec(0);
    setShowSampleVideo(false);
    stopSpeech();
    if (kaiwaAudioRef.current) {
      kaiwaAudioRef.current.pause();
      kaiwaAudioRef.current.currentTime = 0;
    }
  }, [selectedLessonId]);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    const el = kaiwaAudioRef.current;
    if (!el || !audioUrl) return;
    if (isPlaying) {
      stopSpeech();
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  }, [isPlaying, audioUrl]);

  useEffect(() => {
    if (!isPlaying || audioUrl) return;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + 1 >= durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, audioUrl, durationSec]);

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      {audioUrl && (
        <audio
          ref={kaiwaAudioRef}
          src={audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) setDurationSec(Math.round(dur));
          }}
          onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentSec(0);
          }}
        />
      )}

      <div className="flex flex-col gap-6 xl:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {SEEDED_KAIWA.map((k) => (
              <button
                key={k.id}
                onClick={() => setSelectedLessonId(k.lessonId)}
                className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedLessonId === k.lessonId
                    ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[#AD0A25]/40'
                }`}
              >
                Bài {k.lessonId}: {k.titleVi}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowSampleVideo((p) => !p)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#AD0A25]/40"
          >
            <Film className="h-3.5 w-3.5 text-[#AD0A25]" />
            <span>{showSampleVideo ? 'Về chế độ Audio Kaiwa' : 'Xem thử video Kaiwa 30 (MP4)'}</span>
          </button>
        </div>

        <SectionCard className="overflow-hidden">
          {showSampleVideo ? (
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/media/n4/kaiwa/Kaiwa%2030.mp4"
                controls
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden bg-[#131C2B]">
              {!imgError ? (
                <img
                  src={KAIWA_SCENE}
                  alt={`Hội thoại Kaiwa Bài ${selectedLessonId}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#131C2B] text-white/80">
                  <span className="font-display text-2xl font-bold">会話 · Bài {selectedLessonId}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
              <div className="absolute left-4 top-4 text-xs font-medium text-white/90">
                Bài {selectedLessonId} · {activeLesson?.titleJp ?? '会話'}
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-center sm:bottom-6 sm:left-8 sm:right-8">
                <div className="mx-auto inline-block max-w-2xl rounded-lg bg-black/65 px-4 py-2.5 backdrop-blur-sm">
                  <p className="mb-0.5 text-[11px] font-semibold text-amber-300">{activeLine.speaker}</p>
                  {showJpSub && (
                    <p className="text-sm font-semibold leading-snug text-white sm:text-base">
                      <RubyText segments={activeLine.jp} showFurigana={showFurigana} className="[&_rt]:text-white/75" />
                    </p>
                  )}
                  {showViSub && <p className="mt-1 text-xs text-slate-200 sm:text-[13px]">{activeLine.vi}</p>}
                </div>
              </div>
            </div>
          )}

          {!showSampleVideo && (
            <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <button
                  onClick={() => {
                    const next = !isPlaying;
                    setIsPlaying(next);
                    if (next && !audioUrl) {
                      audio.playJapanesePhrase(activeLine.plainJp);
                    } else if (!next) {
                      stopSpeech();
                    }
                  }}
                  aria-label={isPlaying ? 'Tạm dừng hội thoại' : 'Phát hội thoại'}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#AD0A25] text-white hover:bg-[#8E081E]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                </button>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {formatSeconds(Math.floor(currentSec))}
                </span>
                <input
                  type="range"
                  aria-label="Tua hội thoại Kaiwa"
                  min={0}
                  max={durationSec}
                  value={Math.min(currentSec, durationSec)}
                  onChange={(e) => {
                    const sec = Number(e.target.value);
                    setCurrentSec(sec);
                    if (kaiwaAudioRef.current) kaiwaAudioRef.current.currentTime = sec;
                  }}
                  className="h-1.5 flex-1 cursor-pointer accent-[#AD0A25]"
                />
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {formatSeconds(durationSec)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowJpSub((p) => !p)}
                  className={`whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    showJpSub
                      ? 'border-[#AD0A25]/40 bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                      : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                  }`}
                >
                  Phụ đề JP
                </button>
                <button
                  onClick={() => setShowViSub((p) => !p)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    showViSub
                      ? 'border-[#AD0A25]/40 bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                      : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Languages className="h-3.5 w-3.5" />
                  <span>Nghĩa VN</span>
                </button>
              </div>
            </div>
          )}
        </SectionCard>

        <SectionCard>
          <div className="border-b border-[var(--border-hairline)] px-6 py-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Hội thoại gốc Bài {selectedLessonId} (bấm từng câu để tua & nghe)
            </h2>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {lines.map((line) => {
              const isActive = line.id === activeLine.id;
              return (
                <button
                  key={line.id}
                  onClick={() => {
                    setCurrentSec(line.startSec);
                    if (kaiwaAudioRef.current) {
                      kaiwaAudioRef.current.currentTime = line.startSec;
                    } else {
                      audio.playJapanesePhrase(line.plainJp);
                    }
                  }}
                  className={`flex w-full items-start gap-4 px-6 py-4 text-left transition-colors ${
                    isActive ? 'bg-[#AD0A25]/8 dark:bg-[#E04861]/15' : 'hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span className="mt-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {formatSeconds(line.startSec)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#AD0A25] dark:text-[#F49AA9]">{line.speaker}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">{line.roleVi}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      <RubyText segments={line.jp} showFurigana={showFurigana} />
                    </p>
                    {showViSub && <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{line.vi}</p>}
                  </div>
                  <Volume2 className={`mt-1 h-4 w-4 shrink-0 ${isActive ? 'text-[#AD0A25]' : 'text-[var(--text-muted)]'}`} />
                </button>
              );
            })}
          </div>
        </SectionCard>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-4">
        <SectionCard className="p-5">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Câu hỏi Nghe hiểu Bài {selectedLessonId}</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Chọn đáp án đúng để kiểm tra khả năng nắm bắt hội thoại.
          </p>

          <div className="mt-5 flex flex-col gap-6">
            {quiz.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctOption;
              return (
                <div key={q.id} className="space-y-3 border-t border-[var(--border-hairline)] pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Câu {q.number}: <RubyText segments={q.prompt} showFurigana={showFurigana} />
                  </p>
                  {q.promptVi && <p className="text-xs text-[var(--text-muted)]">{q.promptVi}</p>}

                  <div className="flex flex-col gap-2">
                    {q.options.map((opt) => {
                      const state = chosen
                        ? opt.id === q.correctOption
                          ? 'correct'
                          : chosen === opt.id
                          ? 'wrong'
                          : 'default'
                        : 'default';
                      return (
                        <QuizOptionButton
                          key={opt.id}
                          option={opt}
                          state={state}
                          compact
                          onSelect={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        />
                      );
                    })}
                  </div>

                  {chosen && (
                    <div className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <strong className={isCorrect ? 'text-[#15803D] dark:text-emerald-400' : 'text-[#BA1A1A] dark:text-red-400'}>
                        {isCorrect ? 'Chính xác! ' : 'Chưa đúng. '}
                      </strong>
                      {q.explanationVi}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
