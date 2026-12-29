import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  Headphones,
  Play,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { useAudioPlayer } from '../../app/providers/AudioProvider';
import { SectionCard } from '../../shared/ui/SectionCard';
import { JLPTLevel } from '../../shared/types/minna';
import { LESSONS_CATALOG } from '../lessons/data/lessons';

const HERO_IMAGE = '/src/assets/images/hero_minna_kyoto_1798566679341.jpg';

export function DashboardPage() {
  const { navigate, streakDays, xpTotal } = useAppPreferences();
  const [levelFilter, setLevelFilter] = useState<'ALL' | JLPTLevel>('ALL');
  const [imgError, setImgError] = useState(false);
  const audio = useAudioPlayer();

  const filteredLessons = useMemo(() => {
    if (levelFilter === 'ALL') return LESSONS_CATALOG;
    return LESSONS_CATALOG.filter((l) => l.level === levelFilter);
  }, [levelFilter]);

  const completedCount = LESSONS_CATALOG.filter((l) => l.status === 'completed').length;

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-8 xl:col-span-8">
        <SectionCard className="overflow-hidden">
          <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 p-6 md:col-span-7 md:p-7">
              <div>
                <p className="text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                  Lộ trình Minna no Nihongo · N5 → N4
                </p>
                <h1 className="mt-2 text-balance text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Tiếp tục Bài 26: Giải thích lý do với 〜んです
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Bạn đã hoàn thành{' '}
                  <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                    {completedCount}/{LESSONS_CATALOG.length}
                  </span>{' '}
                  bài học trong chặng chuyển tiếp. Hoàn thành thêm phần Ngữ pháp & Video Kaiwa để mở khóa luyện đề N4.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-secondary)]">Tiến độ Bài 26</span>
                    <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">68%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div className="h-full rounded-full bg-[#AD0A25] transition-all duration-300" style={{ width: '68%' }} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => navigate('lesson')}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#AD0A25] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8E081E]"
                  >
                    <span>Tiếp tục bài học</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => audio.selectTrack('track-b26-kaiwa', true)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#AD0A25]/40"
                  >
                    <Play className="h-3.5 w-3.5 text-[#AD0A25]" />
                    <span>Nghe hội thoại mẫu</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="relative min-h-[210px] bg-[var(--bg-subtle)] md:col-span-5">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Bàn học tiếng Nhật Minna Studio ngập nắng sáng"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#F7F1E5] p-6 text-center text-[#131C2B]">
                  <span className="font-display text-4xl font-bold tracking-tight">第26課</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#131C2B]/70 via-[#131C2B]/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-mono text-xs tabular-nums text-white/85">第26課 · 42 từ vựng · 15 Kanji</p>
                <p className="mt-0.5 text-sm font-semibold">Chủ đề: Đời sống & nhờ vả lịch sự</p>
              </div>
            </div>
          </div>
        </SectionCard>

        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Từ vựng đã nắm', value: '412', note: '+18 từ tuần này', positive: true },
            { label: 'Kanji N5–N4', value: '138', note: 'Mục tiêu 300 chữ', positive: false },
            { label: 'Điểm XP tháng', value: xpTotal.toLocaleString('vi-VN'), note: 'Hạng #3 nhóm N4', positive: false },
            { label: 'Đề thi gần nhất', value: '142/180', note: 'Đạt chuẩn N4', positive: true },
          ].map((stat) => (
            <SectionCard key={stat.label} className="p-4">
              <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                {stat.value}
              </p>
              <p className={`mt-0.5 text-xs ${stat.positive ? 'text-[#15803D] dark:text-emerald-400' : 'text-[var(--text-muted)]'}`}>
                {stat.note}
              </p>
            </SectionCard>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                Danh sách bài học N5 – N4
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Chọn cấp độ để lọc bài học theo lộ trình Minna no Nihongo
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
              {(['ALL', 'N5', 'N4'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    levelFilter === lvl
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {lvl === 'ALL' ? 'Tất cả' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredLessons.map((lesson) => {
              const isCompleted = lesson.status === 'completed';
              const isActive = lesson.status === 'in_progress';
              return (
                <button
                  key={lesson.id}
                  onClick={() => navigate('lesson')}
                  className={`group flex flex-col justify-between rounded-xl border bg-[var(--bg-elevated)] p-5 text-left transition-all duration-150 hover:-translate-y-0.5 ${
                    isActive
                      ? 'border-[#AD0A25]/60 ring-1 ring-[#AD0A25]/15'
                      : 'border-[var(--border-hairline)] hover:border-[#AD0A25]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {lesson.level} · Bài {lesson.id}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#15803D] dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Xong
                        </span>
                      ) : isActive ? (
                        <span className="font-semibold text-[#AD0A25] dark:text-[#F49AA9]">Đang học</span>
                      ) : (
                        <span className="font-mono tabular-nums">{lesson.estimatedMin}p</span>
                      )}
                    </div>
                    <h3 className="mt-3 text-[15px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#AD0A25] dark:group-hover:text-[#F49AA9]">
                      {lesson.titleVi}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{lesson.titleJp}</p>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                      <span>
                        {lesson.vocabCount} từ · {lesson.grammarCount} mẫu · {lesson.kanjiCount} Kanji
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {lesson.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className={`h-full rounded-full ${isCompleted ? 'bg-[#15803D]' : 'bg-[#AD0A25]'}`}
                        style={{ width: `${lesson.progress}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-6 xl:col-span-4">
        <section className="rounded-xl border border-[#F59E0B]/30 bg-[#FEF3C7] p-5 text-[#78350F] dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-[#B45309] dark:text-amber-400" />
              <span className="text-sm font-bold">Chuỗi học liên tiếp</span>
            </div>
            <span className="font-mono text-2xl font-bold tabular-nums">{streakDays} ngày</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#92400E] dark:text-amber-300/90">
            Bạn đã đạt 35/45 phút hôm nay. Thêm 10 phút nghe hoặc ôn SRS để giữ vững chuỗi ngày.
          </p>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, i) => (
              <div
                key={day}
                className={`flex flex-col items-center justify-center rounded-lg py-2 text-[11px] font-semibold ${
                  i < 6
                    ? 'bg-[#B45309] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'border border-[#B45309]/40 bg-white/60 text-[#92400E] dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                <span>{day}</span>
              </div>
            ))}
          </div>
        </section>

        <SectionCard className="p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">Hoạt động đề xuất hôm nay</h2>
          <div className="mt-4 flex flex-col divide-y divide-[var(--border-hairline)]">
            {[
              { route: 'listening' as const, icon: Headphones, color: 'text-[#AD0A25]', title: 'Nghe ForumFlash Bài 26', sub: '5 từ vựng trọng tâm · ~6 phút' },
              { route: 'kaiwa' as const, icon: Video, color: 'text-[#AD0A25]', title: 'Video Kaiwa đồng bộ phụ đề', sub: 'Tình huống trễ tàu tại ga Tokyo' },
              { route: 'exam' as const, icon: ClipboardCheck, color: 'text-[#15803D]', title: 'Ôn tập SRS & Thi thử N4', sub: '4 thẻ đến hạn · 30 câu đề mẫu' },
              { route: 'community' as const, icon: Trophy, color: 'text-amber-600', title: 'Mini-game & Cây Sakura XP', sub: '1 đồng đội đang cần cứu chuỗi' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.route}
                  onClick={() => navigate(item.route)}
                  className="flex items-start gap-3 py-3 text-left transition-colors hover:text-[#AD0A25]"
                >
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${item.color}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
                  </div>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                </button>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">Mục tiêu JLPT N4</h2>
            <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" />
              Còn 64 ngày
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Lịch học khuyến nghị: 3 bài đọc hiểu + 2 lượt luyện chia thể mỗi tuần để giữ vững độ phản xạ khi thi thật.
          </p>
          <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-secondary)]">
            <BookOpen className="h-4 w-4 text-[#AD0A25]" />
            <span>Sách chính: Minna no Nihongo II</span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Sparkles className="h-4 w-4 text-[#15803D]" />
            <span>Phạm vi hiện tại: Bài 26 – 31</span>
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
