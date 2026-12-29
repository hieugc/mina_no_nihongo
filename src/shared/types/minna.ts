export type PageRoute =
  | 'dashboard'
  | 'lesson'
  | 'listening'
  | 'kaiwa'
  | 'exercises'
  | 'reading'
  | 'conjugation'
  | 'community'
  | 'exam';

export type JLPTLevel = 'N5' | 'N4';

export interface RubySegment {
  text: string;
  reading?: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  subtitle: string;
  lessonRef: string;
  durationSec: number;
  jpSpeech?: string;
  level: JLPTLevel;
}

export interface LessonSummary {
  id: number;
  level: JLPTLevel;
  titleVi: string;
  titleJp: string;
  reading: string;
  topic: string;
  progress: number;
  status: 'completed' | 'in_progress' | 'locked' | 'available';
  vocabCount: number;
  grammarCount: number;
  kanjiCount: number;
  estimatedMin: number;
  lastStudied?: string;
}

export interface VocabItem {
  id: string;
  lessonId: number;
  word: RubySegment[];
  plainJp: string;
  reading: string;
  hanViet?: string;
  partOfSpeech: string;
  meaningVi: string;
  exampleJp: RubySegment[];
  examplePlain: string;
  exampleVi: string;
  pitchPattern: number[];
  pitchDropIndex?: number;
  saved?: boolean;
}

export interface GrammarPoint {
  id: string;
  lessonId: number;
  pattern: string;
  titleVi: string;
  structure: string;
  explanationVi: string;
  noteVi: string;
  examples: {
    jp: RubySegment[];
    plain: string;
    vi: string;
  }[];
}

export interface KanjiDetail {
  id: string;
  char: string;
  hanViet: string;
  meaningVi: string;
  onyomi: string[];
  kunyomi: string[];
  strokes: number;
  radical: string;
  level: JLPTLevel;
  tipVi: string;
  strokePaths: { d: string; label: string; x: number; y: number }[];
  compounds: {
    word: RubySegment[];
    plain: string;
    reading: string;
    meaningVi: string;
  }[];
}

export interface ListeningTrack {
  id: string;
  lessonNumber: number;
  title: string;
  jpWord: RubySegment[];
  plainJp: string;
  reading: string;
  meaningVi: string;
  exampleJp: RubySegment[];
  examplePlain: string;
  exampleVi: string;
  durationSec: number;
  pitchLabel: string;
  waveform: number[];
}

export interface KaiwaLine {
  id: string;
  speaker: string;
  roleVi: string;
  startSec: number;
  endSec: number;
  jp: RubySegment[];
  plainJp: string;
  vi: string;
}

export interface QuizOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  reading?: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  section: string;
  prompt: RubySegment[];
  promptPlain: string;
  promptVi?: string;
  options: QuizOption[];
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanationVi: string;
  evidenceId?: string;
}

export interface ReadingWordHint {
  id: string;
  surface: string;
  reading: string;
  meaningVi: string;
  grammarNote?: string;
}

export interface ReadingParagraph {
  id: string;
  segments: (RubySegment & { hintId?: string; evidenceKey?: string })[];
  plainText: string;
  translationVi: string;
}

export interface ConjugationItem {
  id: string;
  dictionaryJp: string;
  reading: string;
  kanji: RubySegment[];
  group: 'Nhóm 1 (五段)' | 'Nhóm 2 (一段)' | 'Nhóm 3 (不規則)';
  meaningVi: string;
  pitch: number[];
  pitchMoras: string[];
  pitchName: string;
  forms: {
    te: { answer: string; romaji: string; hint: string };
    nai: { answer: string; romaji: string; hint: string };
    ta: { answer: string; romaji: string; hint: string };
    kanou: { answer: string; romaji: string; hint: string };
    futsuu: { answer: string; romaji: string; hint: string };
  };
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  handle: string;
  level: JLPTLevel;
  xp: number;
  streak: number;
  needsRescue?: boolean;
  isCurrentUser?: boolean;
}

export interface SrsCard {
  id: string;
  front: RubySegment[];
  plainJp: string;
  reading: string;
  hanViet?: string;
  meaningVi: string;
  exampleJp: RubySegment[];
  examplePlain: string;
  exampleVi: string;
  lessonRef: string;
  intervalDays: number;
  ease: number;
  reps: number;
  dueLabel: string;
}
