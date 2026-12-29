import {
  BookOpen,
  ClipboardCheck,
  Gamepad2,
  GitBranch,
  Headphones,
  LayoutGrid,
  PenTool,
  ScrollText,
  Video,
} from 'lucide-react';
import { PageRoute } from '../shared/types/minna';

export interface RouteMeta {
  id: PageRoute;
  label: string;
  shortLabel: string;
  breadcrumb: string;
  icon: typeof LayoutGrid;
}

export const NAV_ITEMS: RouteMeta[] = [
  { id: 'dashboard', label: 'Trang chủ & Lộ trình', shortLabel: 'Lộ trình', breadcrumb: 'Lộ trình N5 – N4', icon: LayoutGrid },
  { id: 'lesson', label: 'Chi tiết Bài 26', shortLabel: 'Bài học', breadcrumb: 'Bài 26 · 〜んです', icon: BookOpen },
  { id: 'listening', label: 'Nghe từ vựng ForumFlash', shortLabel: 'Nghe', breadcrumb: 'Nghe từ vựng ForumFlash', icon: Headphones },
  { id: 'kaiwa', label: 'Video Kaiwa & Nghe hiểu', shortLabel: 'Kaiwa', breadcrumb: 'Video Kaiwa · Bài 26', icon: Video },
  { id: 'exercises', label: 'Bài tập & Kanji N4', shortLabel: 'Bài tập', breadcrumb: 'Bài tập & Sách Kanji N4', icon: PenTool },
  { id: 'reading', label: 'Đọc hiểu Topic 25', shortLabel: 'Đọc hiểu', breadcrumb: 'Sách Đọc hiểu · Topic 25', icon: ScrollText },
  { id: 'conjugation', label: 'Chia thể & Trọng âm', shortLabel: 'Chia thể', breadcrumb: 'Luyện chia thể & Pitch Accent', icon: GitBranch },
  { id: 'community', label: 'Cộng đồng & Mini-game', shortLabel: 'Cộng đồng', breadcrumb: 'Cộng đồng & Trò chơi', icon: Gamepad2 },
  { id: 'exam', label: 'Thi thử JLPT N4 & SRS', shortLabel: 'Thi thử', breadcrumb: 'Thi thử JLPT N4 & Ôn SRS', icon: ClipboardCheck },
];

export function getRouteMeta(route: PageRoute): RouteMeta {
  return NAV_ITEMS.find((item) => item.id === route) || NAV_ITEMS[0];
}
