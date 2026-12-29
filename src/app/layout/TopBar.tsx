import { ChevronRight, Flame, Menu, Moon, Search, Sun } from 'lucide-react';
import { useAppPreferences } from '../providers/AppPreferencesProvider';
import { getRouteMeta } from '../routes';

interface TopBarProps {
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
}

export function TopBar({ onOpenMobileMenu, onOpenSearch }: TopBarProps) {
  const { activeRoute, navigate, isDark, toggleTheme, showFurigana, toggleFurigana, streakDays } =
    useAppPreferences();
  const currentNav = getRouteMeta(activeRoute);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Mở menu điều hướng"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <button
          onClick={() => navigate('dashboard')}
          className="whitespace-nowrap shrink-0 font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-[15px]"
        >
          Minna Studio
        </button>
        <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] sm:block" />
        <span className="hidden truncate text-sm text-[var(--text-secondary)] sm:block">
          {currentNav.breadcrumb}
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenSearch}
          aria-label="Tìm bài học và từ vựng"
          className="flex h-9 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-xs text-[var(--text-muted)] transition-colors hover:border-[#AD0A25]/40 hover:text-[var(--text-primary)] sm:w-52 md:w-64"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden truncate sm:inline">Tìm bài học, ngữ pháp, từ vựng...</span>
        </button>

        <button
          onClick={toggleFurigana}
          className={`hidden h-9 shrink-0 items-center whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors sm:inline-flex ${
            showFurigana
              ? 'border-[#AD0A25]/30 bg-[#AD0A25]/10 text-[#AD0A25] dark:border-[#E04861]/40 dark:bg-[#E04861]/15 dark:text-[#F49AA9]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
          }`}
          title="Bật/tắt Furigana toàn ứng dụng"
        >
          {showFurigana ? 'Furigana: Bật' : 'Furigana: Tắt'}
        </button>

        <div
          className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FEF3C7] px-2.5 text-xs font-semibold text-[#92400E] dark:bg-amber-950/60 dark:text-amber-300 md:inline-flex"
          title="Chuỗi ngày học liên tiếp"
        >
          <Flame className="h-3.5 w-3.5" />
          <span className="font-mono tabular-nums">{streakDays} ngày</span>
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Đổi giao diện Sáng hoặc Tối"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] lg:hidden"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
