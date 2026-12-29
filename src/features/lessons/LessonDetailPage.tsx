import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Eye,
  EyeOff,
  Headphones,
  Volume2,
} from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import {
  getSeededGrammar,
  getSeededKanji,
  getSeededLesson,
  getSeededVocab,
  SEEDED_LESSON_IDS,
} from '../../shared/data/seedLoader';
import { PitchAccentSvg } from '../../shared/ui/PitchAccentSvg';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { KANJI_N4_LIST } from '../exercises/data/exercises';
import { LESSON_26_GRAMMAR, LESSON_26_VOCAB } from './data/lessons';

type LessonTab = 'main' | 'grammar' | 'vocab' | 'kanji';

export function LessonDetailPage() {
  const { showFurigana, navigate } = useAppPreferences();
  const [selectedLessonId, setSelectedLessonId] = useState<number>(26);
  const [activeTab, setActiveTab] = useState<LessonTab>('main');
  const [showMeanings, setShowMeanings] = useState(true);
  const [savedIds, setSavedIds] = useState<string[]>(() => [
    ...getSeededVocab(26).filter((v) => v.saved).map((v) => v.id),
    ...getSeededVocab(27).filter((v) => v.saved).map((v) => v.id),
    ...getSeededVocab(28).filter((v) => v.saved).map((v) => v.id),
  ]);
  const audio = useAudioPlayer();

  const lessonMeta = getSeededLesson(selectedLessonId);
  const grammarList = getSeededGrammar(selectedLessonId).length > 0
    ? getSeededGrammar(selectedLessonId)
    : LESSON_26_GRAMMAR;
  const vocabList = getSeededVocab(selectedLessonId).length > 0
    ? getSeededVocab(selectedLessonId)
    : LESSON_26_VOCAB;
  const kanjiList = getSeededKanji(selectedLessonId).length > 0
    ? getSeededKanji(selectedLessonId)
    : KANJI_N4_LIST;
  const audioFiles = lessonMeta?.audioFiles ?? [];
  const sampleVocab = vocabList[0];

  useEffect(() => {
    setActiveTab('main');
  }, [selectedLessonId]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <SectionCard className="p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
            {SEEDED_LESSON_IDS.map((id) => (
              <button
                key={id}
                onClick={() => setSelectedLessonId(id)}
                className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedLessonId === id
                    ? 'border-[#AD0A25] bg-[#AD0A25] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[#AD0A25]/40 hover:text-[var(--text-primary)]'
                }`}
              >
                Bài {id} · N4
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tabular-nums text-[#AD0A25] dark:text-[#F49AA9]">
                N4 · Minna no Nihongo II · Bài {selectedLessonId}
              </p>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {lessonMeta?.titleVi ?? 'Giải thích lý do với 〜んです & nhờ vả lịch sự'}
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {lessonMeta?.titleJp ?? '第26課'} · {vocabList.length} từ vựng, {grammarList.length} mẫu ngữ pháp và {kanjiList.length} Kanji từ sách gốc.
              </p>
            </div>
            <button
              onClick={() => {
                const kotoba = audioFiles.find((f) => f.id.endsWith('-kotoba'));
                if (kotoba) {
                  audio.playMediaTrack({
                    id: `seed-${kotoba.id}`,
                    title: `Bài ${selectedLessonId} · ${kotoba.label}`,
                    subtitle: `Audio gốc Minna no Nihongo II · ${kotoba.section}`,
                    lessonRef: `Bài ${selectedLessonId}`,
                    durationSec: 120,
                    mediaUrl: kotoba.mediaUrl,
                    sourcePath: kotoba.sourcePath,
                    level: 'N4',
                  });
                } else {
                  audio.selectTrack('track-b26-vocab', true);
                }
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#AD0A25] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8E081E]"
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>Phát audio Bài {selectedLessonId}</span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-1 border-b border-[var(--border-hairline)]">
            {[
              { id: 'main' as const, label: 'Quyển chính' },
              { id: 'grammar' as const, label: `Ngữ pháp (${grammarList.length})` },
              { id: 'vocab' as const, label: `Từ vựng (${vocabList.length})` },
              { id: 'kanji' as const, label: `Kanji liên quan (${kanjiList.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#AD0A25] text-[#AD0A25] dark:border-[#E04861] dark:text-[#F49AA9]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </SectionCard>

        {(activeTab === 'main' || activeTab === 'grammar') && (
          <section className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">Ngữ pháp trọng tâm (文法)</h2>
            {grammarList.map((gp, idx) => (
              <SectionCard key={gp.id} className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {idx + 1}. {gp.pattern}
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">{gp.titleVi}</span>
                </div>
                <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]">
                  {gp.structure}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{gp.explanationVi}</p>
                <p className="mt-2 text-xs text-[var(--text-muted)]">Lưu ý: {gp.noteVi}</p>

                <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {gp.examples.map((ex, i) => (
                    <div key={i} className="flex items-start justify-between gap-4 py-3">
                      <div>
                        <p className="text-[15px] font-medium text-[var(--text-primary)]">
                          <RubyText segments={ex.jp} showFurigana={showFurigana} />
                        </p>
                        {showMeanings && <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{ex.vi}</p>}
                      </div>
                      <button
                        onClick={() => audio.playJapanesePhrase(ex.plain)}
                        aria-label={`Nghe câu ví dụ ${ex.plain}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[#AD0A25]/40 hover:text-[#AD0A25]"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </SectionCard>
            ))}
          </section>
        )}

        {(activeTab === 'main' || activeTab === 'vocab') && (
          <SectionCard>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">Từ vựng Bài {selectedLessonId} (語彙)</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Bấm biểu tượng loa để nghe phát âm tiếng Nhật hoặc chọn track MP3 gốc ở cột bên phải
                </p>
              </div>
              <button
                onClick={() => setShowMeanings((prev) => !prev)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#AD0A25]/40"
              >
                {showMeanings ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showMeanings ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}</span>
              </button>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {vocabList.map((v) => {
                const isSaved = savedIds.includes(v.id);
                return (
                  <div
                    key={v.id}
                    className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-[var(--bg-subtle)]/50 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-lg font-bold text-[var(--text-primary)]">
                          <RubyText segments={v.word} showFurigana={showFurigana} />
                        </span>
                        {v.hanViet && (
                          <span className="font-mono text-[11px] font-medium text-[#AD0A25] dark:text-[#F49AA9]">
                            {v.hanViet}
                          </span>
                        )}
                        <span className="text-xs text-[var(--text-muted)]">{v.partOfSpeech}</span>
                      </div>

                      {showMeanings ? (
                        <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">{v.meaningVi}</p>
                      ) : (
                        <p className="mt-1 text-xs italic text-[var(--text-muted)]">
                          Đã ẩn nghĩa — thử tự nhớ lại trước khi xem
                        </p>
                      )}

                      <div className="mt-2 text-xs text-[var(--text-secondary)]">
                        <p>
                          <RubyText segments={v.exampleJp} showFurigana={showFurigana} />
                        </p>
                        {showMeanings && <p className="mt-0.5 text-[var(--text-muted)]">{v.exampleVi}</p>}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:pt-1">
                      <button
                        onClick={() => audio.playJapanesePhrase(v.plainJp)}
                        aria-label={`Nghe phát âm ${v.plainJp}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[#AD0A25]/40 hover:text-[#AD0A25]"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleSave(v.id)}
                        aria-label={isSaved ? 'Bỏ lưu từ' : 'Lưu vào sổ tay'}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                          isSaved
                            ? 'border-[#AD0A25]/40 bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        )}

        {activeTab === 'kanji' && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {kanjiList.map((kj) => (
              <SectionCard key={kj.id} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl font-bold text-[var(--text-primary)]">{kj.char}</span>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">{kj.strokes} nét</span>
                  </div>
                  <p className="mt-2 font-mono text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                    {kj.hanViet}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{kj.meaningVi}</p>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    On: {kj.onyomi.join('・')} · Kun: {kj.kunyomi.join('・')}
                  </p>
                </div>
                <button
                  onClick={() => navigate('exercises')}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD0A25] hover:underline dark:text-[#F49AA9]"
                >
                  <span>Luyện viết nét Kanji</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </SectionCard>
            ))}
          </section>
        )}
      </div>

      <aside className="flex flex-col gap-6 xl:col-span-4">
        {audioFiles.length > 0 && (
          <SectionCard className="p-5">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">Audio gốc Bài {selectedLessonId} (MP3)</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Phát trực tiếp file nghe Minna no Nihongo II đã đồng bộ.
            </p>
            <div className="mt-3 flex flex-col gap-1.5">
              {audioFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() =>
                    audio.playMediaTrack({
                      id: `seed-${file.id}`,
                      title: `Bài ${selectedLessonId} · ${file.label}`,
                      subtitle: `Audio gốc Minna no Nihongo II · ${file.section}`,
                      lessonRef: `Bài ${selectedLessonId}`,
                      durationSec: 120,
                      mediaUrl: file.mediaUrl,
                      sourcePath: file.sourcePath,
                      level: 'N4',
                    })
                  }
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-left text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#AD0A25]/40"
                >
                  <span className="truncate">{file.label}</span>
                  <Headphones className="h-3.5 w-3.5 shrink-0 text-[#AD0A25]" />
                </button>
              ))}
            </div>
          </SectionCard>
        )}

        <SectionCard className="p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">Ghi chú trọng âm mẫu</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Từ <strong className="text-[var(--text-primary)]">{sampleVocab.plainJp} ({sampleVocab.reading})</strong>
          </p>
          <div className="mt-4 flex justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-[var(--text-primary)]">
            <PitchAccentSvg
              moras={sampleVocab.reading.split('').slice(0, sampleVocab.pitchPattern.length)}
              pattern={sampleVocab.pitchPattern}
            />
          </div>
        </SectionCard>

        <SectionCard className="p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">Bước học tiếp theo</h2>
          <div className="mt-3 flex flex-col gap-2">
            {[
              { route: 'listening' as const, icon: Headphones, color: 'text-[#AD0A25]', label: 'Nghe ForumFlash' },
              { route: 'kaiwa' as const, icon: BookOpen, color: 'text-[#AD0A25]', label: `Hội thoại Kaiwa Bài ${selectedLessonId}` },
              { route: 'exercises' as const, icon: BookOpen, color: 'text-[#15803D]', label: 'Bài tập Hyoujun' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.route}
                  onClick={() => navigate(item.route)}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#AD0A25]/40"
                >
                  <span className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${item.color}`} />
                    {item.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Sổ tay cá nhân đã lưu{' '}
            <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">{savedIds.length}</span>{' '}
            từ (Bài 26–28).
          </p>
        </SectionCard>
      </aside>
    </div>
  );
}
