import lessonsJson from '../../../backend/data/seed/lessons.json';
import vocabJson from '../../../backend/data/seed/vocab.json';
import grammarJson from '../../../backend/data/seed/grammar.json';
import kanjiJson from '../../../backend/data/seed/kanji.json';
import exercisesJson from '../../../backend/data/seed/exercises.json';
import readingJson from '../../../backend/data/seed/reading.json';
import kaiwaJson from '../../../backend/data/seed/kaiwa.json';
import {
  AudioTrack,
  GrammarPoint,
  KaiwaSeedLesson,
  KanjiDetail,
  LessonSummary,
  QuizQuestion,
  ReadingSeedLesson,
  VocabItem,
} from '../types/minna';

export const SEEDED_LESSONS = lessonsJson as unknown as LessonSummary[];
export const SEEDED_VOCAB = vocabJson as unknown as VocabItem[];
export const SEEDED_GRAMMAR = grammarJson as unknown as GrammarPoint[];
export const SEEDED_KANJI = kanjiJson as unknown as KanjiDetail[];
export const SEEDED_EXERCISES = exercisesJson as unknown as QuizQuestion[];
export const SEEDED_READING = readingJson as unknown as ReadingSeedLesson[];
export const SEEDED_KAIWA = kaiwaJson as unknown as KaiwaSeedLesson[];

export const SEEDED_LESSON_IDS = SEEDED_LESSONS.map((l) => l.id);

export const SEEDED_AUDIO_TRACKS: AudioTrack[] = SEEDED_LESSONS.flatMap((lesson) => {
  const files = lesson.audioFiles ?? [];
  return files
    .filter((f) => f.id.endsWith('-kotoba') || f.id.endsWith('-kaiwa') || f.id.endsWith('-a1'))
    .map((f) => ({
      id: `seed-${f.id}`,
      title: `Bài ${lesson.id} · ${f.label}`,
      subtitle: `Audio gốc Minna no Nihongo II · ${f.section}`,
      lessonRef: `Bài ${lesson.id}`,
      durationSec: 120,
      mediaUrl: f.mediaUrl,
      sourcePath: f.sourcePath,
      level: lesson.level,
    }));
});

export function getSeededLesson(lessonId: number): LessonSummary | undefined {
  return SEEDED_LESSONS.find((l) => l.id === lessonId);
}

export function getSeededVocab(lessonId: number): VocabItem[] {
  return SEEDED_VOCAB.filter((v) => v.lessonId === lessonId);
}

export function getSeededGrammar(lessonId: number): GrammarPoint[] {
  return SEEDED_GRAMMAR.filter((g) => g.lessonId === lessonId);
}

export function getSeededKanji(lessonId: number): KanjiDetail[] {
  return SEEDED_KANJI.filter((k) => k.lessonId === lessonId);
}

export function getSeededExercises(lessonId?: number): QuizQuestion[] {
  if (!lessonId) return SEEDED_EXERCISES;
  return SEEDED_EXERCISES.filter((e) => e.lessonId === lessonId);
}

export function getSeededReading(lessonId: number): ReadingSeedLesson | undefined {
  return SEEDED_READING.find((r) => r.lessonId === lessonId);
}

export function getSeededKaiwa(lessonId: number): KaiwaSeedLesson | undefined {
  return SEEDED_KAIWA.find((k) => k.lessonId === lessonId);
}
