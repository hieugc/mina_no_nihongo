import { useEffect, useRef, useState } from 'react';
import { Flame, Gamepad2, HeartHandshake, RotateCcw, Trophy } from 'lucide-react';
import { useAppPreferences } from '../../app/providers/AppPreferencesProvider';
import { SectionCard } from '../../shared/ui/SectionCard';
import { LEADERBOARD_DATA, MATCH_GAME_PAIRS } from './data/community';

const SAKURA_ART = '/src/assets/images/sakura_branch_art_1798566679312.jpg';
type GameTab = 'match' | 'sprint' | 'order';

const SPRINT_QUESTIONS = [
  { jp: '連絡します', options: ['Liên lạc', 'Dọn dẹp', 'Tìm kiếm'], answer: 'Liên lạc' },
  { jp: '遅れます', options: ['Kịp giờ', 'Đến muộn', 'Khám bệnh'], answer: 'Đến muộn' },
  { jp: '喫茶店', options: ['Hiệu sách', 'Quán cà phê', 'Nhà ga'], answer: 'Quán cà phê' },
];

const ORDER_TOKENS = ['駅', 'の', '近く', 'で', 'アパートを', '探して', 'います。'];

export function CommunityGamesPage() {
  const { xpTotal, gainXp } = useAppPreferences();
  const [gameTab, setGameTab] = useState<GameTab>('match');
  const [rescued, setRescued] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [selectedJp, setSelectedJp] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongViId, setWrongViId] = useState<string | null>(null);
  const [matchHint, setMatchHint] = useState('');

  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintMsg, setSprintMsg] = useState('');
  const [sprintLocked, setSprintLocked] = useState(false);

  const [builtTokens, setBuiltTokens] = useState<string[]>([]);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleMatchVi = (id: string) => {
    if (matchedIds.includes(id)) return;
    if (!selectedJp) {
      setMatchHint('Hãy chọn một từ tiếng Nhật ở cột trái trước.');
      return;
    }
    setMatchHint('');
    if (selectedJp === id) {
      setMatchedIds((prev) => [...prev, id]);
      setSelectedJp(null);
      setWrongViId(null);
      gainXp(10);
    } else {
      setWrongViId(id);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setWrongViId(null), 500);
    }
  };

  const handleSprintPick = (choice: string) => {
    if (sprintLocked) return;
    setSprintLocked(true);
    const q = SPRINT_QUESTIONS[sprintIdx];
    if (choice === q.answer) {
      setSprintScore((s) => s + 1);
      setSprintMsg('Chuẩn! +10 XP');
      gainXp(10);
    } else {
      setSprintMsg(`Chưa đúng — đáp án là "${q.answer}".`);
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSprintIdx((i) => (i + 1) % SPRINT_QUESTIONS.length);
      setSprintMsg('');
      setSprintLocked(false);
    }, 800);
  };

  const checkOrder = () => {
    const ok = builtTokens.join('') === ORDER_TOKENS.join('');
    setOrderStatus(ok ? 'ok' : 'err');
    if (ok) gainXp(20);
  };

  const shuffledVi = [
    MATCH_GAME_PAIRS[3],
    MATCH_GAME_PAIRS[0],
    MATCH_GAME_PAIRS[5],
    MATCH_GAME_PAIRS[2],
    MATCH_GAME_PAIRS[1],
    MATCH_GAME_PAIRS[4],
  ];

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <SectionCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#AD0A25] dark:text-[#F49AA9]">
                Cộng đồng & Ôn tập tương tác
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                3 Mini-game ôn từ & Bản đồ lộ trình
              </h1>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
              {[
                { id: 'match' as const, label: 'Ghép cặp' },
                { id: 'sprint' as const, label: 'Phản xạ nhanh' },
                { id: 'order' as const, label: 'Sắp xếp câu' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setGameTab(t.id)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    gameTab === t.id
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {gameTab === 'match' && (
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>{matchHint || 'Chọn từ tiếng Nhật bên trái rồi ghép với nghĩa Việt tương ứng.'}</span>
                <button
                  onClick={() => {
                    setMatchedIds([]);
                    setSelectedJp(null);
                    setWrongViId(null);
                    setMatchHint('');
                  }}
                  className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[#AD0A25]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Chơi lại
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  {MATCH_GAME_PAIRS.map((p) => {
                    const matched = matchedIds.includes(p.id);
                    const selected = selectedJp === p.id;
                    return (
                      <button
                        key={p.id}
                        disabled={matched}
                        onClick={() => {
                          setSelectedJp(p.id);
                          setMatchHint('');
                        }}
                        className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                          matched
                            ? 'border-[#15803D]/40 bg-[#DCFCE7] text-[#14532D] opacity-70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : selected
                            ? 'border-[#AD0A25] bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#AD0A25]/40'
                        }`}
                      >
                        {p.jp}
                        <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">{p.reading}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-col gap-2">
                  {shuffledVi.map((p) => {
                    const matched = matchedIds.includes(p.id);
                    const isWrong = wrongViId === p.id;
                    return (
                      <button
                        key={p.id}
                        disabled={matched}
                        onClick={() => handleMatchVi(p.id)}
                        className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          matched
                            ? 'border-[#15803D]/40 bg-[#DCFCE7] text-[#14532D] opacity-70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : isWrong
                            ? 'border-[#BA1A1A] bg-[#FEE2E2] text-[#7F1D1D] dark:bg-red-950/50 dark:text-red-200'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#AD0A25]/40'
                        }`}
                      >
                        {p.vi}
                      </button>
                    );
                  })}
                </div>
              </div>
              {matchedIds.length === MATCH_GAME_PAIRS.length && (
                <p className="mt-4 text-sm font-semibold text-[#15803D] dark:text-emerald-400">
                  Xuất sắc! Bạn đã hoàn thành ghép toàn bộ {MATCH_GAME_PAIRS.length} cặp từ vựng.
                </p>
              )}
            </div>
          )}

          {gameTab === 'sprint' && (
            <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center">
              <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">Điểm phản xạ: {sprintScore}</p>
              <p className="mt-4 text-4xl font-bold text-[var(--text-primary)]">{SPRINT_QUESTIONS[sprintIdx].jp}</p>
              <div className="mx-auto mt-6 grid max-w-md grid-cols-1 gap-2.5 sm:grid-cols-3">
                {SPRINT_QUESTIONS[sprintIdx].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleSprintPick(opt)}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[#AD0A25]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {sprintMsg && <p className="mt-4 text-sm font-semibold text-[#AD0A25] dark:text-[#F49AA9]">{sprintMsg}</p>}
            </div>
          )}

          {gameTab === 'order' && (
            <div className="mt-6 space-y-4">
              <p className="text-xs text-[var(--text-secondary)]">Ghép câu: “Tôi đang tìm căn hộ gần nhà ga.”</p>
              <div className="min-h-[56px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                {builtTokens.length === 0 ? (
                  <span className="text-xs text-[var(--text-muted)]">Nhấn vào các mảnh từ bên dưới để xếp câu...</span>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {builtTokens.map((tk, i) => (
                      <button
                        key={`${tk}-${i}`}
                        onClick={() => {
                          setBuiltTokens((prev) => prev.filter((_, idx) => idx !== i));
                          setOrderStatus('idle');
                        }}
                        className="rounded-md bg-[#131C2B] px-3 py-1.5 text-sm font-medium text-white dark:bg-[#AD0A25]"
                      >
                        {tk}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {[ORDER_TOKENS[4], ORDER_TOKENS[0], ORDER_TOKENS[6], ORDER_TOKENS[2], ORDER_TOKENS[1], ORDER_TOKENS[5], ORDER_TOKENS[3]].map(
                  (tk, idx) => {
                    const used = builtTokens.includes(tk);
                    return (
                      <button
                        key={`${tk}-${idx}`}
                        disabled={used}
                        onClick={() => {
                          setBuiltTokens((prev) => [...prev, tk]);
                          setOrderStatus('idle');
                        }}
                        className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                          used
                            ? 'border-transparent bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-50'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#AD0A25]'
                        }`}
                      >
                        {tk}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={checkOrder}
                  className="rounded-lg bg-[#AD0A25] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8E081E]"
                >
                  Kiểm tra câu
                </button>
                <button
                  onClick={() => {
                    setBuiltTokens([]);
                    setOrderStatus('idle');
                  }}
                  className="rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)]"
                >
                  Xếp lại
                </button>
                {orderStatus === 'ok' && <span className="text-xs font-semibold text-[#15803D]">Chính xác! +20 XP</span>}
                {orderStatus === 'err' && <span className="text-xs font-semibold text-[#BA1A1A]">Thứ tự chưa chuẩn, thử lại nhé.</span>}
              </div>
            </div>
          )}
        </SectionCard>

        <SectionCard className="p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Bản đồ lộ trình N5 → N4</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
            {[
              { title: 'Cột mốc 1', desc: 'Minna N5 (Bài 1–12)', done: true },
              { title: 'Cột mốc 2', desc: 'Minna N5 (Bài 13–25)', done: true },
              { title: 'Cột mốc 3', desc: 'Chuyển tiếp N4 (26–35)', active: true },
              { title: 'Cột mốc 4', desc: 'Luyện đề JLPT N4', done: false },
            ].map((node) => (
              <div
                key={node.title}
                className={`rounded-lg border p-3.5 ${
                  node.active
                    ? 'border-[#AD0A25] bg-[#AD0A25]/5'
                    : node.done
                    ? 'border-[#15803D]/40 bg-[#DCFCE7]/40 dark:bg-emerald-950/25'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                }`}
              >
                <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">{node.title}</p>
                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">{node.desc}</p>
                <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">
                  {node.done ? 'Đã vượt qua' : node.active ? 'Đang chinh phục' : 'Sắp mở'}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <aside className="flex flex-col gap-5 xl:col-span-4">
        <SectionCard className="overflow-hidden">
          <div className="relative h-44 w-full bg-[#FEF9F0]">
            {!imgError ? (
              <img
                src={SAKURA_ART}
                alt="Minh họa cành hoa anh đào Sakura tích lũy điểm XP"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[#AD0A25]">
                <Gamepad2 className="h-10 w-10" />
              </div>
            )}
          </div>
          <div className="p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">Cây Sakura XP</h2>
              <span className="font-mono text-sm font-bold tabular-nums text-[#AD0A25] dark:text-[#F49AA9]">
                {xpTotal.toLocaleString('vi-VN')} XP
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Giai đoạn: <strong>Đơm nụ mùa xuân</strong> · Còn 140 XP để nở rộ cấp 8.
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div className="h-full rounded-full bg-[#E79AB0]" style={{ width: '76%' }} />
            </div>
          </div>
        </SectionCard>

        <section className="rounded-xl border border-[#F59E0B]/30 bg-[#FEF3C7] p-5 text-[#78350F] dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
          <div className="flex items-center gap-2 text-sm font-bold">
            <HeartHandshake className="h-4 w-4 text-[#B45309] dark:text-amber-400" />
            <span>Cứu chuỗi hộ bạn học</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed">
            <strong>Phạm Đức Nam</strong> (14 ngày streak) sắp mất chuỗi hôm nay. Tặng 1 lượt nhắc/hỗ trợ để giữ lửa cùng nhóm!
          </p>
          <button
            disabled={rescued}
            onClick={() => {
              setRescued(true);
              gainXp(25);
            }}
            className={`mt-3 w-full rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              rescued ? 'bg-[#15803D] text-white' : 'bg-[#B45309] text-white hover:bg-[#92400E]'
            }`}
          >
            {rescued ? 'Đã cứu chuỗi cho Đức Nam (+25 XP)' : 'Cứu chuỗi ngay'}
          </button>
        </section>

        <SectionCard className="p-5">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-600" />
            <h2 className="text-sm font-bold text-[var(--text-primary)]">Bảng xếp hạng tuần</h2>
          </div>
          <div className="mt-3 divide-y divide-[var(--border-hairline)]">
            {LEADERBOARD_DATA.map((member) => (
              <div
                key={member.handle}
                className={`flex items-center justify-between py-2.5 text-xs ${
                  member.isCurrentUser ? 'font-bold text-[#AD0A25] dark:text-[#F49AA9]' : 'text-[var(--text-primary)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 font-mono tabular-nums text-[var(--text-muted)]">#{member.rank}</span>
                  <div>
                    <p>{member.name}</p>
                    <p className="text-[11px] font-normal text-[var(--text-muted)]">{member.level}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono tabular-nums">
                  <span className="inline-flex items-center gap-0.5 text-[11px] text-amber-600">
                    <Flame className="h-3 w-3" />
                    {member.streak}
                  </span>
                  <span>{member.xp.toLocaleString('vi-VN')}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}
