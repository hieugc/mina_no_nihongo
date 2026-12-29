import { ReactNode, useState } from 'react';
import { AudioPlayerBar } from './AudioPlayerBar';
import { SearchModal } from './SearchModal';
import { SideRail } from './SideRail';
import { TopBar } from './TopBar';

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [playerCollapsed, setPlayerCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <SideRail mobileMenuOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />

      <div className="flex min-h-screen flex-col lg:pl-16">
        <TopBar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main
          className={`mx-auto w-full max-w-[1380px] flex-1 px-4 pt-6 sm:px-6 lg:px-8 ${
            playerCollapsed ? 'pb-16' : 'pb-28'
          }`}
        >
          {children}
        </main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AudioPlayerBar collapsed={playerCollapsed} onToggleCollapse={setPlayerCollapsed} />
    </div>
  );
}
