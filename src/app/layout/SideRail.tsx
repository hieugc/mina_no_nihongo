import { Moon, Sun, X } from 'lucide-react';
import { useAppPreferences } from '../providers/AppPreferencesProvider';
import { NAV_ITEMS } from '../routes';

interface SideRailProps {
  mobileMenuOpen: boolean;
  onCloseMobile: () => void;
}

export function SideRail({ mobileMenuOpen, onCloseMobile }: SideRailProps) {
  const { activeRoute, navigate, isDark, toggleTheme } = useAppPreferences();

  return (
    <>
      <aside
        aria-label="Điều hướng chính"
        className="fixed inset-y-0 left-0 z-40 hidden w-16 flex-col items-center justify-between border-r border-[var(--rail-border)] bg-[var(--rail-bg)] py-4 text-slate-300 lg:flex"
      >
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={() => navigate('dashboard')}
            title="Minna Studio — Trang chủ"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#AD0A25] font-display text-sm font-bold tracking-tight text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            皆
          </button>

          <div className="my-1 h-px w-8 bg-white/10" />

          <nav className="flex flex-col items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    isActive
                      ? 'bg-[#AD0A25] text-white'
                      : 'text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.2 : 1.8} />
                  <span className="pointer-events-none invisible absolute left-14 z-50 whitespace-nowrap rounded-md bg-[#131C2B] px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={toggleTheme}
          title={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
          aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </button>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" onClick={onCloseMobile} />
          <aside className="relative z-10 flex h-full w-72 flex-col justify-between bg-[#131C2B] p-5 text-slate-200 shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#AD0A25] font-display text-sm font-bold text-white">
                    皆
                  </span>
                  <span className="font-display text-base font-bold text-white">Minna Studio</span>
                </div>
                <button
                  onClick={onCloseMobile}
                  aria-label="Đóng menu"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.id);
                        onCloseMobile();
                      }}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#AD0A25] text-white'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="border-t border-white/10 pt-4 text-xs text-slate-400">
              Minna no Nihongo · N5 & N4
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
