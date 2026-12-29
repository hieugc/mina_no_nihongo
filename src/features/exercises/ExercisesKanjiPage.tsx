import { useState } from 'react';
import { ChevronRight, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import {
  getSeededExercises,
  getSeededKanji,
  SEEDED_EXERCISES,
  SEEDED_KANJI,
  SEEDED_LESSON_IDS,
} from '../../shared/data/seedLoader';
import { QuizOptionButton } from '../../shared/ui/QuizOptionButton';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { HYOUJUN_EXERCISES, KANJI_N4_LIST } from './data/exercises';

export function ExercisesKanjiPage() {
  const { showFurigana } = useAppPreferences();
  const [lessonFilter, setLessonFilter] = useState<'all' | number>('all');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [activeKanjiIdx, setActiveKanjiIdx] = useState(0);

  const exercises =
    lessonFilter === 'all'
      ? SEEDED_EXERCISES.length > 0
        ? SEEDED_EXERCISES
        : HYOUJUN_EXERCISES
      : getSeededExercises(lessonFilter).length > 0
      ? getSeededExercises(lessonFilter)
      : HYOUJUN_EXERCISES;

  const kanjiList =
    lessonFilter === 'all'
      ? SEEDED_KANJI.length > 0
        ? SEEDED_KANJI
        : KANJI_N4_LIST
      : getSeededKanji(lessonFilter).length > 0
      ? getSeededKanji(lessonFilter)
      : KANJI_N4_LIST;

  const safeKanjiIdx = Math.min(activeKanjiIdx, kanjiList.length - 1);
  const kanji = kanjiList[safeKanjiIdx];
  const [strokeStep, setStrokeStep] = useState(kanji.strokePaths.length);

  const audio = useAudioPlayer();
  const correctCount = exercises.filter((q) => selectedAnswers[q.id] === q.correctOption).length;
  const answeredCount = exercises.filter((q) => Boolean(selectedAnswers[q.id])).length;

  const handleFilterChange = (next: 'all' | number) => {
    setLessonFilter(next);
    setActiveKanjiIdx(0);
    const nextKanjiList = next === 'all' ? SEEDED_KANJI : getSeededKanji(next);
    const first = nextKanjiList[0] ?? KANJI_N4_LIST[0];
    setStrokeStep(first.strokePaths.length);
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-7">
        <SectionCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold tabular-nums text-[#AD0A25] dark:text-[#F49AA9]">
                Hyoujun Mondaishuu · 標準問題集
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Bài tập trắc nghiệm {lessonFilter === 'all' ? 'Bài 26–28' : `Bài ${lessonFilter}`}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                {correctCount}/{exercises.length} đúng
              </span>
              {answeredCount > 0 && (
                <button
                  onClick={() => setSelectedAnswers({})}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-3">
            <button
              onClick={() => handleFilterChange('all')}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                lessonFilter === 'all'
                  ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                  : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Tất cả ({SEEDED_EXERCISES.length})
            </button>
            {SEEDED_LESSON_IDS.map((id) => (
              <button
                key={id}
                onClick={() => handleFilterChange(id)}
                className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                  lessonFilter === id
                    ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                    : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Bài {id}
              </button>
            ))}
          </div>
        </SectionCard>

        <div className="flex flex-col gap-4">
          {exercises.map((q) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctOption;
            return (
              <SectionCard key={q.id} className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                    {q.section} · Câu {q.number}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{q.promptVi}</span>
                </div>
                <p className="mt-2.5 text-base font-semibold leading-relaxed text-[var(--text-primary)]">
                  <RubyText segments={q.prompt} showFurigana={showFurigana} />
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                        onSelect={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      />
                    );
                  })}
                </div>

                {chosen && (
                  <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className={isCorrect ? 'text-[#15803D] dark:text-emerald-400' : 'text-[#BA1A1A] dark:text-red-400'}>
                      {isCorrect ? 'Đúng rồi! ' : `Đáp án đúng là ${q.correctOption}. `}
                    </strong>
                    {q.explanationVi}
                  </div>
                )}
              </SectionCard>
            );
          })}
        </div>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-5">
        <SectionCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                Kanji N4 · Hướng dẫn nét viết
              </p>
              <h2 className="mt-0.5 text-lg font-bold text-[var(--text-primary)]">Thứ tự nét & âm Hán-Việt</h2>
            </div>
            <div className="flex flex-wrap gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
              {kanjiList.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveKanjiIdx(idx);
                    setStrokeStep(kanjiList[idx].strokePaths.length);
                  }}
                  className={`h-8 w-8 rounded-md text-sm font-bold transition-colors ${
                    idx === safeKanjiIdx
                      ? 'bg-[var(--bg-elevated)] text-[#AD0A25] shadow-sm dark:text-[#F49AA9]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.char}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center">
            <div className="relative h-56 w-56 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-label={`Hướng dẫn nét viết chữ ${kanji.char}`}>
                <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
                <text x="50" y="78" textAnchor="middle" className="fill-current text-[var(--text-primary)]" style={{ fontSize: 72, opacity: 0.08, fontWeight: 500 }}>
                  {kanji.char}
                </text>
                {kanji.strokePaths.slice(0, strokeStep).map((sp, idx) => {
                  const isLatest = idx === strokeStep - 1;
                  return (
                    <g key={sp.label}>
                      <path d={sp.d} fill="none" stroke={isLatest ? 'var(--accent-primary)' : 'currentColor'} strokeWidth={isLatest ? 4.2 : 3.2} strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx={sp.x} cy={sp.y} r="4.2" fill={isLatest ? 'var(--accent-primary)' : 'var(--bg-elevated)'} stroke={isLatest ? 'var(--accent-primary)' : 'currentColor'} strokeWidth="1" />
                      <text x={sp.x} y={sp.y + 1.8} textAnchor="middle" fill={isLatest ? '#FFFFFF' : 'currentColor'} style={{ fontSize: 5.2, fontWeight: 700 }}>
                        {sp.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => setStrokeStep(1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#AD0A25]/40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nét 1
              </button>
              <button
                onClick={() => setStrokeStep((prev) => (prev < kanji.strokePaths.length ? prev + 1 : 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-[#AD0A25] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#8E081E]"
              >
                {strokeStep < kanji.strokePaths.length ? (
                  <>
                    <span>Nét tiếp</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Xem lại</span>
                  </>
                )}
              </button>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {strokeStep}/{kanji.strokePaths.length} nét chính
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-base font-bold text-[var(--text-primary)]">
                {kanji.char} · <span className="text-[#AD0A25] dark:text-[#F49AA9]">{kanji.hanViet}</span>
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {kanji.strokes} nét · {kanji.level}
              </span>
            </div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Nghĩa: {kanji.meaningVi}</p>
            <p className="text-xs text-[var(--text-secondary)]">
              On: <strong>{kanji.onyomi.join('・')}</strong> · Kun: <strong>{kanji.kunyomi.join('・')}</strong> · Bộ: {kanji.radical}
            </p>
            <p className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              Mẹo nhớ: {kanji.tipVi}
            </p>
          </div>

          <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
            <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">Từ ghép thường gặp</p>
            <div className="flex flex-col gap-2">
              {kanji.compounds.map((c) => (
                <button
                  key={c.plain}
                  onClick={() => audio.playJapanesePhrase(c.plain)}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-left transition-colors hover:border-[#AD0A25]/40"
                >
                  <div>
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      <RubyText segments={c.word} showFurigana={showFurigana} />
                    </span>
                    <span className="ml-2 text-xs text-[var(--text-secondary)]">{c.meaningVi}</span>
                  </div>
                  <Volume2 className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
