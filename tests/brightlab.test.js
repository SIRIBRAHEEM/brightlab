import { describe, it, expect } from "vitest";
import {
  CONCEPTS, QUIZ_BANK, SUBJECTS,
  dayKey, dailyQuestion, pickQuiz, scoreQuiz, levelForXp, badgesFor, subjectName,
} from "../src/data.js";

describe("content integrity", () => {
  it("has 12 concepts across 6 subjects", () => {
    expect(CONCEPTS.length).toBe(12);
    expect(SUBJECTS.length).toBe(6);
    for (const s of SUBJECTS) {
      expect(CONCEPTS.filter((c) => c.subject === s.id).length).toBe(2);
    }
  });

  it("every concept has all teaching fields", () => {
    for (const c of CONCEPTS) {
      expect(c.title.length).toBeGreaterThan(2);
      expect(c.summary.length).toBeGreaterThan(40);
      expect(c.example.length).toBeGreaterThan(20);
      expect(c.keyFact.length).toBeGreaterThan(20);
      expect(c.tryIt.length).toBeGreaterThan(20);
      expect(c.minutes).toBeGreaterThan(0);
    }
  });

  it("every quiz question is valid and linked to a real concept", () => {
    expect(QUIZ_BANK.length).toBe(24);
    const ids = new Set(CONCEPTS.map((c) => c.id));
    for (const q of QUIZ_BANK) {
      expect(q.options.length).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(ids.has(q.conceptId)).toBe(true);
      expect(q.explain.length).toBeGreaterThan(10);
    }
  });

  it("contains no em dash characters", () => {
    const all = JSON.stringify({ CONCEPTS, QUIZ_BANK });
    expect(all.includes("—")).toBe(false);
  });
});

describe("daily challenge", () => {
  it("is stable for the same day", () => {
    const a = dailyQuestion(new Date("2026-11-28T08:00:00"));
    const b = dailyQuestion(new Date("2026-11-28T22:30:00"));
    expect(a.id).toBe(b.id);
  });

  it("changes across days and always returns a bank question", () => {
    const seen = new Set();
    for (let d = 1; d <= 28; d += 1) {
      const q = dailyQuestion(new Date(2026, 10, d));
      expect(QUIZ_BANK.includes(q)).toBe(true);
      seen.add(q.id);
    }
    expect(seen.size).toBeGreaterThan(5);
  });

  it("formats day keys with padding", () => {
    expect(dayKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

describe("quiz engine", () => {
  it("picks 5 unique questions for all subjects", () => {
    const qs = pickQuiz("all", 5, 42);
    expect(qs.length).toBe(5);
    expect(new Set(qs.map((q) => q.id)).size).toBe(5);
  });

  it("picks only questions from the chosen subject", () => {
    const qs = pickQuiz("physics", 5, 7);
    expect(qs.length).toBe(5);
    for (const q of qs) expect(q.subject).toBe("physics");
  });

  it("is deterministic for the same seed", () => {
    const a = pickQuiz("all", 5, 99).map((q) => q.id);
    const b = pickQuiz("all", 5, 99).map((q) => q.id);
    expect(a).toEqual(b);
  });

  it("scores correct answers and awards 10 XP each", () => {
    const qs = pickQuiz("maths", 4, 3);
    const answers = qs.map((q) => q.answer);
    const r = scoreQuiz(qs, answers);
    expect(r.correct).toBe(4);
    expect(r.total).toBe(4);
    expect(r.xp).toBe(40);
  });

  it("scores wrong and missing answers as zero", () => {
    const qs = pickQuiz("biology", 3, 5);
    const r = scoreQuiz(qs, [null, (qs[1].answer + 1) % 4, null]);
    expect(r.correct).toBe(0);
    expect(r.xp).toBe(0);
  });
});

describe("levels and badges", () => {
  it("starts at Curious Starter", () => {
    expect(levelForXp(0).name).toBe("Curious Starter");
    expect(levelForXp(0).nextAt).toBe(100);
  });

  it("levels up at thresholds", () => {
    expect(levelForXp(100).name).toBe("Lab Explorer");
    expect(levelForXp(250).name).toBe("Concept Builder");
    expect(levelForXp(700).name).toBe("STEM Champion");
    expect(levelForXp(700).nextAt).toBe(null);
  });

  it("awards badges for milestones", () => {
    const none = badgesFor({ completed: [], quizzesTaken: 0, dailyDone: [], xp: 0 });
    expect(none).toEqual([]);
    const some = badgesFor({
      completed: CONCEPTS.map((c) => c.id),
      quizzesTaken: 5,
      dailyDone: ["2026-11-26", "2026-11-27", "2026-11-28"],
      xp: 300,
    });
    expect(some).toContain("Full Explorer");
    expect(some).toContain("Quiz Regular");
    expect(some).toContain("Daily Streak x3");
    expect(some).toContain("250 XP Club");
  });

  it("resolves subject names", () => {
    expect(subjectName("physics")).toBe("Physics");
    expect(subjectName("unknown")).toBe("unknown");
  });
});
