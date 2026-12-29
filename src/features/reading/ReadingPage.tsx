import { useEffect, useState } from 'react';
import { BookOpen, Eye, EyeOff, Languages, Volume2 } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { SEEDED_READING } from '../../shared/data/seedLoader';
import { QuizOptionButton } from '../../shared/ui/QuizOptionButton';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { READING_HINTS, READING_PARAGRAPHS, READING_QUESTIONS } from './data/reading';

const READING_IMAGE = '/src/assets/images/reading_tokyo_cafe_1798566679769.jpg';

export function ReadingPage() {
  const { showFurigana: globalFurigana } = useAppPreferences();
  const [selectedPassageId, setSelectedPassageId] = useState<string>(SEEDED_READING[0]?.id ?? 'mock-25');
  const [localFurigana, setLocalFurigana] = useState(globalFurigana);
  useEffect(() => {
    setLocalFurigana(globalFurigana);
  }, [globalFurigana]);

  const [showTranslation, setShowTranslation] = useState(false);
  const [activeHintId, setActiveHintId] = useState<string | null>(null);
  const [activeEvidenceKey, setActiveEvidenceKey] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [imgError, setImgError] = useState(false);

  const audio = useAudioPlayer();
  const seeded = SEEDED_READING.find((r) => r.id === selectedPassageId);
  const hints = seeded?.hints ?? READING_HINTS;
  const paragraphs = seeded?.paragraphs ?? READING_PARAGRAPHS;
  const questions = seeded?.questions ?? READING_QUESTIONS;
  const activeHint = activeHintId ? hints[activeHintId] : null;

  useEffect(() => {
    setActiveHintId(null);
    setActiveEvidenceKey(null);
  }, [selectedPassageId]);

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <div className="flex flex-wrap gap-2">
          {SEEDED_READING.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedPassageId(r.id)}
              className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedPassageId === r.id
                  ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[#AD0A25]/40'
              }`}
            >
              Bài {r.lessonId}: {r.titleJp}
            </button>
          ))}
          <button
            onClick={() => setSelectedPassageId('mock-25')}
            className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedPassageId === 'mock-25'
                ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[#AD0A25]/40'
            }`}
          >
            Topic 25 (mẫu)
          </button>
        </div>

        <SectionCard className="overflow-hidden">
          <div className="relative h-52 w-full bg-[var(--bg-subtle)] sm:h-64">
            {!imgError ? (
              <img
                src={READING_IMAGE}
                alt={seeded?.titleVi ?? 'Góc quán cà phê yên tĩnh tại Tokyo vào chiều mưa'}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#F7F1E5] text-[#131C2B]">
                <span className="font-display text-3xl font-bold">{seeded?.titleJp ?? '喫茶店 · Topic 25'}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <p className="font-mono text-xs text-white/80">
                {seeded?.sourceBook ?? 'Sách Đọc hiểu · Topic 25 · 読解練習'}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight">
                {seeded?.titleJp ?? '雨の日の喫茶店と静かな時間'}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-6 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setLocalFurigana((p) => !p)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  localFurigana
                    ? 'border-[#AD0A25]/40 bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                {localFurigana ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span>{localFurigana ? 'Furigana: Bật' : 'Furigana: Tắt'}</span>
              </button>

              <button
                onClick={() => setShowTranslation((p) => !p)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  showTranslation
                    ? 'border-[#15803D]/40 bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{showTranslation ? 'Ẩn dịch song ngữ' : 'Hiện dịch song ngữ'}</span>
              </button>
            </div>

            <button
              onClick={() => audio.playJapanesePhrase(paragraphs.map((p) => p.plainText).join(''))}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#AD0A25] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#8E081E]"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Đọc toàn bài</span>
            </button>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <p className="text-xs text-[var(--text-muted)]">
              Mẹo: Nhấn vào các từ có gạch chân nét đứt để tra nghĩa nhanh, hoặc nhấn “Xem dẫn chứng” bên phải để tô sáng câu trả lời.
            </p>

            {paragraphs.map((para) => (
              <div key={para.id} className="space-y-2">
                <p className={`text-[18px] leading-[2.4] text-[var(--text-primary)] sm:text-[19px] ${localFurigana ? '' : 'furigana-hidden'}`}>
                  {para.segments.map((seg, i) => {
                    const isEvidence = Boolean(activeEvidenceKey && seg.evidenceKey === activeEvidenceKey);
                    const content = seg.reading ? (
                      <ruby>
                        {seg.text}
                        <rt>{seg.reading}</rt>
                      </ruby>
                    ) : (
                      seg.text
                    );

                    if (seg.hintId) {
                      return (
                        <button
                          key={`${seg.text}-${i}`}
                          type="button"
                          onClick={() => setActiveHintId(seg.hintId!)}
                          className={`mx-0.5 inline rounded px-1 underline decoration-dotted underline-offset-4 transition-colors ${
                            isEvidence
                              ? 'bg-[#FEF3C7] text-[#92400E] decoration-[#B45309]'
                              : 'decoration-[#AD0A25]/60 hover:bg-[#AD0A25]/10'
                          }`}
                        >
                          {content}
                        </button>
                      );
                    }

                    return (
                      <span
                        key={`${seg.text}-${i}`}
                        className={isEvidence ? 'rounded bg-[#FEF3C7] px-1 text-[#92400E]' : ''}
                      >
                        {content}
                      </span>
                    );
                  })}
                </p>

                {showTranslation && (
                  <p className="rounded-lg bg-[var(--bg-subtle)] px-4 py-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {para.translationVi}
                  </p>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-4">
        <SectionCard className="p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
            <BookOpen className="h-4 w-4" />
            <span>Tra từ nhanh</span>
          </div>
          {activeHint ? (
            <div className="mt-3 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xl font-bold text-[var(--text-primary)]">{activeHint.surface}</span>
                <button
                  onClick={() => audio.playJapanesePhrase(activeHint.surface)}
                  className="text-[var(--text-muted)] hover:text-[#AD0A25]"
                  aria-label="Nghe phát âm từ đang tra"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs font-medium text-[var(--text-muted)]">{activeHint.reading}</p>
              <p className="pt-1 text-sm font-medium text-[var(--text-primary)]">{activeHint.meaningVi}</p>
              {activeHint.grammarNote && <p className="text-xs text-[var(--text-secondary)]">{activeHint.grammarNote}</p>}
            </div>
          ) : (
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Nhấn vào các từ có gạch chân nét đứt trong đoạn văn để tra nghĩa tiếng Việt và ghi chú ngữ pháp.
            </p>
          )}
        </SectionCard>

        <SectionCard className="p-5">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Câu hỏi Đọc hiểu</h2>
          <div className="mt-4 flex flex-col gap-6">
            {questions.map((q) => {
              const chosen = answers[q.id];
              const evidenceActive = activeEvidenceKey === q.evidenceId;
              return (
                <div key={q.id} className="space-y-3 border-t border-[var(--border-hairline)] pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Câu {q.number}: <RubyText segments={q.prompt} showFurigana={localFurigana} />
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{q.promptVi}</p>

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
                          onSelect={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                            if (q.evidenceId) setActiveEvidenceKey(q.evidenceId);
                          }}
                        />
                      );
                    })}
                  </div>

                  {q.evidenceId && (
                    <button
                      onClick={() => setActiveEvidenceKey((prev) => (prev === q.evidenceId ? null : q.evidenceId!))}
                      className="text-xs font-semibold text-[#AD0A25] hover:underline dark:text-[#F49AA9]"
                    >
                      {evidenceActive ? 'Tắt tô sáng dẫn chứng' : 'Xem dẫn chứng trong bài'}
                    </button>
                  )}

                  {chosen && (
                    <p className="rounded-lg bg-[var(--bg-subtle)] p-2.5 text-xs text-[var(--text-secondary)]">
                      {q.explanationVi}
                    </p>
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
