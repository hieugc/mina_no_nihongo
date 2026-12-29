import { LeaderboardEntry } from '../../../shared/types/minna';

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: 'Nguyễn Thảo Vy', handle: '@thaovy.jp', level: 'N4', xp: 4820, streak: 42 },
  { rank: 2, name: 'Trần Quang Huy', handle: '@huytran.n4', level: 'N4', xp: 4390, streak: 28 },
  { rank: 3, name: 'Lê Minh Anh (Bạn)', handle: '@minhanh', level: 'N4', xp: 3860, streak: 19, isCurrentUser: true },
  { rank: 4, name: 'Phạm Đức Nam', handle: '@ducnam', level: 'N5', xp: 3410, streak: 14, needsRescue: true },
  { rank: 5, name: 'Võ Hoàng Yến', handle: '@hoangyen', level: 'N4', xp: 3150, streak: 9 },
];

export const MATCH_GAME_PAIRS = [
  { id: 'p1', jp: '間に合います', reading: 'まにあいます', vi: 'Kịp giờ' },
  { id: 'p2', jp: '遅れます', reading: 'おくれます', vi: 'Đến muộn' },
  { id: 'p3', jp: '連絡します', reading: 'れんらくします', vi: 'Liên lạc' },
  { id: 'p4', jp: '探します', reading: 'さがします', vi: 'Tìm kiếm' },
  { id: 'p5', jp: '片付けます', reading: 'かたづけます', vi: 'Dọn dẹp' },
  { id: 'p6', jp: '喫茶店', reading: 'きっさてん', vi: 'Quán cà phê' },
];
