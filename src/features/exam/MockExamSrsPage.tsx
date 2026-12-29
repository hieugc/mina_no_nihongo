import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Flag, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { formatSeconds } from '../../shared/lib/format';
import { SrsCard } from '../../shared/types/minna';
import { QuizOptionButton } from '../../shared/ui/QuizOptionButton';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { INITIAL_SRS_DECK, JLPT_N4_EXAM_QUESTIONS } from './data/exam';

const INITIAL_TIMER_SEC = 28 * 60 + 45;

export function MockExamSrsPage() {
  const { showFurigana } = useAppPreferences();
  const [mode, setMode] = useState<'exam' | 'srs'>('exam');

  const [secondsLeft, setSecondsLeft] = useState(INITIAL_TIMER_SEC);
  const [timerRunning, setTimerRunning] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [flagged, setFlagged] = useState<number[]>([3]);
  const [submitted, setSubmitted] = useState(false);

  const [srsDeck, setSrsDeck] = useState<SrsCard[]>(INITIAL_SRS_DECK);
  const [srsIndex, setSrsIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const audio = useAudioPlayer();

  useEffect(() => {
    if (mode !== 'exam' || !timerRunning || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timerRunning, submitted]);

  const currentQ = JLPT_N4_EXAM_QUESTIONS[currentIdx];
  const scoreCount = JLPT_N4_EXAM_QUESTIONS.filter((q) => examAnswers[q.number] === q.correctOption).length;

  const resetExam = () => {
    setSecondsLeft(INITIAL_TIMER_SEC);
    setTimerRunning(true);
    setExamAnswers({});
    setFlagged([]);
    setSubmitted(false);
    setCurrentIdx(0);
  };

  const currentCard = srsDeck[srsIndex % srsDeck.length];

  const handleRateCard = (multiplier: number) => {
    setSrsDeck((prev) =>
      prev.map((c, idx) =>
        idx === srsIndex % prev.length
          ? {
              ...c,
              intervalDays: Math.max(1, Math.round(c.intervalDays * multiplier)),
              reps: c.reps + 1,
              dueLabel: multiplier < 1 ? 'Ôn lại hôm nay' : `Hẹn sau ${Math.max(1, Math.round(c.intervalDays * multiplier))} ngày`,
            }
          : c
      )
    );
    setFlipped(false);
    setReviewedCount((c) => c + 1);
    setSrsIndex((prev) => (prev + 1) % srsDeck.length);
  };

  return (
    <div className="flex flex-col gap-6">
      <SectionCard className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
          <button
            onClick={() => setMode('exam')}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'exam'
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Thi thử JLPT N4 (30 câu)
          </button>
          <button
            onClick={() => setMode('srs')}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'srs'
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Ôn tập SRS ({srsDeck.length} thẻ)
          </button>
        </div>

        {mode === 'exam' && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2">
              <Clock className="h-4 w-4 text-[#AD0A25]" />
              <span className="font-mono text-base font-bold tabular-nums text-[var(--text-primary)]">
                {formatSeconds(secondsLeft)}
              </span>
            </div>
            <button
              onClick={() => setTimerRunning((p) => !p)}
              aria-label={timerRunning ? 'Tạm dừng đồng hồ' : 'Tiếp tục đồng hồ'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#AD0A25]/40"
            >
              {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              onClick={resetExam}
              title="Làm lại đề thi"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[#AD0A25]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        )}
      </SectionCard>

      {mode === 'exam' ? (
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="flex flex-col gap-5 xl:col-span-8">
            <SectionCard className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#AD0A25] dark:text-[#F49AA9]">
                  Câu {currentQ.number}/30 · {currentQ.section}
                </span>
                <button
                  onClick={() =>
                    setFlagged((prev) =>
                      prev.includes(currentQ.number) ? prev.filter((n) => n !== currentQ.number) : [...prev, currentQ.number]
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    flagged.includes(currentQ.number)
                      ? 'border-amber-500 bg-[#FEF3C7] text-[#92400E]'
                      : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flagged.includes(currentQ.number) ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
                </button>
              </div>

              <p className="mt-5 text-xl font-bold leading-relaxed text-[var(--text-primary)]">
                <RubyText segments={currentQ.prompt} showFurigana={showFurigana} />
              </p>
              {currentQ.promptVi && <p className="mt-2 text-sm text-[var(--text-secondary)]">{currentQ.promptVi}</p>}

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQ.options.map((opt) => {
                  const chosen = examAnswers[currentQ.number] === opt.id;
                  const state = submitted
                    ? opt.id === currentQ.correctOption
                      ? 'correct'
                      : chosen
                      ? 'wrong'
                      : 'default'
                    : chosen
                    ? 'selected'
                    : 'default';
                  return (
                    <QuizOptionButton
                      key={opt.id}
                      option={opt}
                      state={state}
                      disabled={submitted}
                      onSelect={() => setExamAnswers((prev) => ({ ...prev, [currentQ.number]: opt.id }))}
                    />
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-5 rounded-lg bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <strong>Giải thích: </strong>
                  {currentQ.explanationVi}
                </div>
              )}

              <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
                <button
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40"
                >
                  Câu trước
                </button>

                {currentIdx < 29 ? (
                  <button
                    onClick={() => setCurrentIdx((i) => Math.min(29, i + 1))}
                    className="rounded-lg bg-[#131C2B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] dark:bg-[#AD0A25]"
                  >
                    Câu tiếp theo
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSubmitted(true);
                      setTimerRunning(false);
                    }}
                    className="rounded-lg bg-[#AD0A25] px-5 py-2 text-xs font-semibold text-white hover:bg-[#8E081E]"
                  >
                    Nộp bài & Chấm điểm
                  </button>
                )}
              </div>
            </SectionCard>
          </div>

          <aside className="flex flex-col gap-5 xl:col-span-4">
            <SectionCard className="p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">Bảng câu hỏi (1 – 30)</h2>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  Đã làm {Object.keys(examAnswers).length}/30
                </span>
              </div>

              <div className="mt-4 grid grid-cols-6 gap-2">
                {JLPT_N4_EXAM_QUESTIONS.map((q, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = Boolean(examAnswers[q.number]);
                  const isFlag = flagged.includes(q.number);
                  const isRight = submitted && examAnswers[q.number] === q.correctOption;
                  const isWrong = submitted && isAnswered && examAnswers[q.number] !== q.correctOption;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isCurrent
                          ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                          : isRight
                          ? 'border-[#15803D] bg-[#DCFCE7] text-[#14532D] dark:bg-emerald-950/50 dark:text-emerald-200'
                          : isWrong
                          ? 'border-[#BA1A1A] bg-[#FEE2E2] text-[#7F1D1D] dark:bg-red-950/50 dark:text-red-200'
                          : isFlag
                          ? 'border-amber-500 bg-[#FEF3C7] text-[#92400E] dark:bg-amber-950/50 dark:text-amber-200'
                          : isAnswered
                          ? 'border-[#131C2B]/40 bg-[#131C2B] text-white dark:bg-slate-700'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[#AD0A25]/40'
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>

              {!submitted ? (
                <button
                  onClick={() => {
                    setSubmitted(true);
                    setTimerRunning(false);
                  }}
                  className="mt-5 w-full rounded-lg bg-[#AD0A25] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#8E081E]"
                >
                  Nộp bài ngay
                </button>
              ) : (
                <div className="mt-5 rounded-lg border border-[#15803D]/40 bg-[#DCFCE7] p-4 text-center text-[#14532D] dark:bg-emerald-950/45 dark:text-emerald-200">
                  <CheckCircle2 className="mx-auto h-5 w-5 text-[#15803D] dark:text-emerald-400" />
                  <p className="mt-1 font-mono text-xl font-bold tabular-nums">{scoreCount}/30 câu đúng</p>
                  <p className="text-xs">Ước tính: {Math.round((scoreCount / 30) * 180)}/180 điểm JLPT N4</p>
                </div>
              )}
            </SectionCard>
          </aside>
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>
              Thẻ {srsIndex + 1}/{srsDeck.length} · Đã ôn lượt này: <strong className="font-mono">{reviewedCount}</strong>
            </span>
            <span>
              {currentCard.lessonRef} · {currentCard.dueLabel}
            </span>
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-label="Lật thẻ ghi nhớ từ vựng"
            onClick={() => setFlipped((p) => !p)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((p) => !p);
              }
            }}
            className="perspective-1000 w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD0A25]/60 rounded-2xl"
          >
            <div
              className={`transform-style-3d relative min-h-[290px] w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8 transition-transform duration-300 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="backface-hidden flex min-h-[220px] flex-col items-center justify-center text-center">
                <p className="text-xs text-[var(--text-muted)]">Nhấn vào thẻ để lật xem nghĩa</p>
                <div className="mt-6 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                  <RubyText segments={currentCard.front} showFurigana={showFurigana} />
                </div>
                {currentCard.hanViet && (
                  <p className="mt-3 font-mono text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                    {currentCard.hanViet}
                  </p>
                )}
              </div>

              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[var(--bg-elevated)] p-8 text-center">
                <p className="text-xs font-medium text-[var(--text-muted)]">{currentCard.reading}</p>
                <p className="mt-2 text-2xl font-bold text-[var(--text-primary)]">{currentCard.meaningVi}</p>
                <div className="mt-5 max-w-md rounded-lg bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)]">
                  <RubyText segments={currentCard.exampleJp} showFurigana={showFurigana} />
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{currentCard.exampleVi}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <button
              onClick={() => audio.playJapanesePhrase(currentCard.plainJp)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#AD0A25]/40"
            >
              <Volume2 className="h-4 w-4 text-[#AD0A25]" />
              Nghe phát âm
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {[
              { label: 'Quên', sub: 'Học lại', mult: 0.5, cls: 'hover:border-[#BA1A1A] text-[#BA1A1A]' },
              { label: 'Khó', sub: '1.2x', mult: 1.2, cls: 'hover:border-amber-600 text-amber-700 dark:text-amber-400' },
              { label: 'Tốt', sub: '2.0x', mult: 2.0, cls: 'hover:border-[#15803D] text-[#15803D] dark:text-emerald-400' },
              { label: 'Dễ', sub: '3.0x', mult: 3.0, cls: 'hover:border-[#131C2B] text-[var(--text-primary)]' },
            ].map((btn) => (
              <button
                key={btn.label}
                onClick={() => handleRateCard(btn.mult)}
                className={`rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-3 text-center transition-colors ${btn.cls}`}
              >
                <p className="text-sm font-bold">{btn.label}</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">{btn.sub}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
