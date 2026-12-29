import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { LESSONS_CATALOG, LESSON_26_VOCAB } from '../../features/lessons/data/lessons';
import { useAppPreferences } from '../providers/AppPreferencesProvider';
import { useAudioPlayer } from '../providers/AudioProvider';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { navigate } = useAppPreferences();
  const audio = useAudioPlayer();

  useEffect(() => {
    if (!open) {
      setSearchQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        lessons: LESSONS_CATALOG.slice(0, 3),
        vocab: LESSON_26_VOCAB.slice(0, 3),
      };
    }
    return {
      lessons: LESSONS_CATALOG.filter(
        (l) =>
          l.titleVi.toLowerCase().includes(q) ||
          l.titleJp.toLowerCase().includes(q) ||
          `bài ${l.id}`.includes(q)
      ).slice(0, 4),
      vocab: LESSON_26_VOCAB.filter(
        (v) =>
          v.plainJp.toLowerCase().includes(q) ||
          v.reading.toLowerCase().includes(q) ||
          v.meaningVi.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [searchQuery]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Nhập tên bài (vd: 26, 〜んです) hoặc từ vựng (vd: 間に合います, liên lạc)..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto p-3">
          <div className="mb-3">
            <p className="px-2 pb-1.5 text-xs font-semibold text-[var(--text-muted)]">
              Bài học liên quan
            </p>
            {searchResults.lessons.length === 0 ? (
              <p className="px-2 py-2 text-xs text-[var(--text-muted)]">Không tìm thấy bài học phù hợp.</p>
            ) : (
              <div className="flex flex-col gap-1">
                {searchResults.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      navigate('lesson');
                      onClose();
                    }}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        Bài {lesson.id}: {lesson.titleVi}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {lesson.level} · {lesson.titleJp} · {lesson.topic}
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {lesson.progress}%
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-3">
            <p className="px-2 pb-1.5 text-xs font-semibold text-[var(--text-muted)]">
              Từ vựng Bài 26
            </p>
            {searchResults.vocab.length === 0 ? (
              <p className="px-2 py-2 text-xs text-[var(--text-muted)]">Không tìm thấy từ vựng phù hợp.</p>
            ) : (
              <div className="flex flex-col gap-1">
                {searchResults.vocab.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      audio.playJapanesePhrase(v.plainJp);
                      navigate('listening');
                      onClose();
                    }}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{v.plainJp}</span>
                      <span className="text-xs text-[var(--text-muted)]">{v.reading}</span>
                    </div>
                    <span className="max-w-[200px] truncate text-xs text-[var(--text-secondary)]">
                      {v.meaningVi}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
