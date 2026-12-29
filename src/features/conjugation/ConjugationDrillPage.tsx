import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Volume2, XCircle } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { PitchAccentSvg } from '../../shared/ui/PitchAccentSvg';
import { RubyText } from '../../shared/ui/RubyText';
import { SectionCard } from '../../shared/ui/SectionCard';
import { CONJUGATION_DRILLS } from './data/conjugation';

type TargetForm = 'te' | 'nai' | 'ta' | 'kanou' | 'futsuu';

const FORM_LABELS: { id: TargetForm; label: string }[] = [
  { id: 'te', label: 'Thể 〜て' },
  { id: 'nai', label: 'Thể 〜ない' },
  { id: 'ta', label: 'Thể 〜た' },
  { id: 'kanou', label: 'Thể khả năng' },
  { id: 'futsuu', label: 'Thể từ điển' },
];

interface HistoryItem {
  id: string;
  verb: string;
  formLabel: string;
  userAnswer: string;
  correctAnswer: string;
  ok: boolean;
}

export function ConjugationDrillPage() {
  const { showFurigana, gainXp } = useAppPreferences();
  const [verbIdx, setVerbIdx] = useState(0);
  const [targetForm, setTargetForm] = useState<TargetForm>('te');
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; answer: string } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: 'h0', verb: '書く', formLabel: 'Thể 〜ない', userAnswer: '書かない', correctAnswer: '書かない', ok: true },
  ]);

  const audio = useAudioPlayer();
  const verb = CONJUGATION_DRILLS[verbIdx];
  const currentTarget = verb.forms[targetForm];
  const formLabel = FORM_LABELS.find((f) => f.id === targetForm)?.label || '';

  const checkAnswer = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = inputVal.trim().toLowerCase();
    if (!cleaned) return;
    const ok =
      cleaned === currentTarget.answer.toLowerCase() || cleaned === currentTarget.romaji.toLowerCase();
    setFeedback({ ok, answer: currentTarget.answer });
    setHistory((prev) => [
      { id: `${Date.now()}`, verb: verb.dictionaryJp, formLabel, userAnswer: inputVal.trim(), correctAnswer: currentTarget.answer, ok },
      ...prev.slice(0, 9),
    ]);
    if (ok) {
      gainXp(15);
      audio.playJapanesePhrase(currentTarget.answer);
    }
  };

  const nextVerb = () => {
    setVerbIdx((prev) => (prev + 1) % CONJUGATION_DRILLS.length);
    setInputVal('');
    setFeedback(null);
    setShowHint(false);
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <SectionCard className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                Luyện phản xạ ngữ pháp & Trọng âm Tokyo
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Chia thể động từ & Pitch Accent
              </h1>
            </div>
            <span className="text-xs font-medium text-[var(--text-muted)]">{verb.group}</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {FORM_LABELS.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setTargetForm(f.id);
                  setFeedback(null);
                  setInputVal('');
                  setShowHint(false);
                }}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  targetForm === f.id
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="my-8 grid grid-cols-1 items-center gap-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 md:grid-cols-2">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Động từ gốc ({verb.meaningVi})</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  <RubyText segments={verb.kanji} showFurigana={showFurigana} />
                </span>
                <button
                  onClick={() => audio.playJapanesePhrase(verb.dictionaryJp)}
                  aria-label={`Nghe phát âm ${verb.dictionaryJp}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#AD0A25]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Kiểu trọng âm: <strong>{verb.pitchName}</strong>
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <p className="mb-1 text-[11px] font-medium text-[var(--text-muted)]">
                Đường cong Pitch Accent ({verb.pitchMoras.join(' · ')})
              </p>
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-[var(--text-primary)]">
                <PitchAccentSvg moras={verb.pitchMoras} pattern={verb.pitch} />
              </div>
            </div>
          </div>

          <form onSubmit={checkAnswer} className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={`Nhập ${formLabel} (tiếng Nhật hoặc Romaji, vd: ${currentTarget.romaji})...`}
                className="h-11 flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#AD0A25] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 whitespace-nowrap rounded-lg bg-[#AD0A25] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8E081E]"
              >
                Kiểm tra ngay
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[#AD0A25]"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{showHint ? 'Ẩn quy tắc biến đổi' : 'Xem gợi ý quy tắc'}</span>
              </button>

              <button
                type="button"
                onClick={nextVerb}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[#AD0A25]"
              >
                <span>Động từ tiếp theo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {showHint && (
              <div className="rounded-lg bg-[var(--bg-subtle)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                Gợi ý: {currentTarget.hint} · Romaji: <span className="font-mono">{currentTarget.romaji}</span>
              </div>
            )}

            {feedback && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                  feedback.ok
                    ? 'border-[#15803D] bg-[#DCFCE7] text-[#14532D] dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-[#BA1A1A] bg-[#FEE2E2] text-[#7F1D1D] dark:bg-red-950/40 dark:text-red-200'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#BA1A1A]" />
                )}
                <div>
                  <p className="font-semibold">
                    {feedback.ok
                      ? 'Chính xác! +15 XP'
                      : `Chưa đúng. Đáp án chuẩn là 「${feedback.answer}」 (${currentTarget.romaji})`}
                  </p>
                  <p className="mt-0.5 text-xs opacity-90">{currentTarget.hint}</p>
                </div>
              </div>
            )}
          </form>
        </SectionCard>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-4">
        <SectionCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">Lịch sử phiên luyện</h2>
            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {history.filter((h) => h.ok).length}/{history.length} đúng
            </span>
          </div>
          <div className="mt-4 divide-y divide-[var(--border-hairline)]">
            {history.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {item.verb} <span className="font-normal text-[var(--text-muted)]">· {item.formLabel}</span>
                  </p>
                  <p className="mt-0.5 text-[var(--text-muted)]">
                    Bạn nhập: <strong className="text-[var(--text-secondary)]">{item.userAnswer}</strong>
                  </p>
                </div>
                <span className={`font-semibold ${item.ok ? 'text-[#15803D] dark:text-emerald-400' : 'text-[#BA1A1A] dark:text-red-400'}`}>
                  {item.ok ? 'Đúng' : item.correctAnswer}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
