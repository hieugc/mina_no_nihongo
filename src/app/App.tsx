import { CommunityGamesPage } from '../features/community/CommunityGamesPage';
import { ConjugationDrillPage } from '../features/conjugation/ConjugationDrillPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { ExercisesKanjiPage } from '../features/exercises/ExercisesKanjiPage';
import { MockExamSrsPage } from '../features/exam/MockExamSrsPage';
import { VideoKaiwaPage } from '../features/kaiwa/VideoKaiwaPage';
import { LessonDetailPage } from '../features/lessons/LessonDetailPage';
import { VocabListeningPage } from '../features/listening/VocabListeningPage';
import { ReadingPage } from '../features/reading/ReadingPage';
import { AppShell } from './layout/AppShell';
import { AppPreferencesProvider, useAppPreferences } from './providers/AppPreferencesProvider';
import { AudioProvider } from './providers/AudioProvider';

function AppRouter() {
  const { activeRoute } = useAppPreferences();

  switch (activeRoute) {
    case 'dashboard':
      return <DashboardPage />;
    case 'lesson':
      return <LessonDetailPage />;
    case 'listening':
      return <VocabListeningPage />;
    case 'kaiwa':
      return <VideoKaiwaPage />;
    case 'exercises':
      return <ExercisesKanjiPage />;
    case 'reading':
      return <ReadingPage />;
    case 'conjugation':
      return <ConjugationDrillPage />;
    case 'community':
      return <CommunityGamesPage />;
    case 'exam':
      return <MockExamSrsPage />;
    default:
      return <DashboardPage />;
  }
}

export default function App() {
  return (
    <AppPreferencesProvider>
      <AudioProvider>
        <AppShell>
          <AppRouter />
        </AppShell>
      </AudioProvider>
    </AppPreferencesProvider>
  );
}
