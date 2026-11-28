import { useEffect, useMemo, useState } from "react";
import {
  SUBJECTS, CONCEPTS, QUIZ_BANK, XP_PER_CONCEPT, XP_PER_DAILY,
  subjectName, subjectColor, dayKey, dailyQuestion, pickQuiz, scoreQuiz, levelForXp, badgesFor,
} from "./data.js";

const STORAGE_KEY = "brightlab-progress-v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        xp: p.xp || 0,
        completed: Array.isArray(p.completed) ? p.completed : [],
        quizzesTaken: p.quizzesTaken || 0,
        bestScore: p.bestScore || 0,
        dailyDone: Array.isArray(p.dailyDone) ? p.dailyDone : [],
      };
    }
  } catch (e) { /* fresh start */ }
  return { xp: 0, completed: [], quizzesTaken: 0, bestScore: 0, dailyDone: [] };
}

function Chip({ active, onClick, children, color }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition ${
        active ? "border-ink bg-ink text-paper shadow-pop" : "border-ink/25 bg-white/70 text-ink hover:border-ink"
      }`}
      style={active && color ? { background: color, borderColor: "#1E2A4A", color: "#1E2A4A" } : undefined}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [view, setView] = useState("explore");
  const [subject, setSubject] = useState("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null);
  const [progress, setProgress] = useState(loadProgress);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const today = dayKey(new Date());
  const daily = useMemo(() => dailyQuestion(new Date()), []);
  const dailyDoneToday = progress.dailyDone.includes(today);
  const level = levelForXp(progress.xp);
  const badges = badgesFor(progress);

  const filtered = CONCEPTS.filter((c) => {
    const okSubject = subject === "all" || c.subject === subject;
    const q = search.trim().toLowerCase();
    const okSearch = !q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q);
    return okSubject && okSearch;
  });

  const openConcept = CONCEPTS.find((c) => c.id === openId) || null;

  function completeConcept(id) {
    if (progress.completed.includes(id)) return;
    setProgress((p) => ({ ...p, completed: [...p.completed, id], xp: p.xp + XP_PER_CONCEPT }));
    setToast(`Concept complete. Plus ${XP_PER_CONCEPT} XP.`);
  }

  function finishQuiz(result) {
    setProgress((p) => ({
      ...p,
      xp: p.xp + result.xp,
      quizzesTaken: p.quizzesTaken + 1,
      bestScore: Math.max(p.bestScore, result.correct),
    }));
  }

  function finishDaily(correct) {
    if (dailyDoneToday) return;
    setProgress((p) => ({
      ...p,
      dailyDone: [...p.dailyDone, today],
      xp: p.xp + (correct ? XP_PER_DAILY : 5),
    }));
    setToast(correct ? `Daily challenge solved. Plus ${XP_PER_DAILY} XP.` : "Daily challenge done. Plus 5 XP for trying.");
  }

  return (
    <div className="min-h-screen bg-paper font-body text-ink notebook-bg">
      <header className="sticky top-0 z-20 border-b-2 border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-marker font-display text-xl font-extrabold shadow-pop">B</div>
            <div>
              <p className="font-display text-xl font-extrabold leading-none">BrightLab</p>
              <p className="text-xs font-semibold text-inksoft">STEM concepts, explained simply</p>
            </div>
          </div>
          <nav className="ml-auto flex flex-wrap gap-2">
            {[["explore", "Explore"], ["quiz", "Quiz"], ["daily", "Daily Challenge"], ["progress", "My Progress"]].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${view === id ? "bg-ink text-paper" : "text-inksoft hover:bg-ink/5"}`}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="rounded-full border-2 border-ink bg-white px-3 py-1 font-mono text-sm font-bold shadow-pop">
            {progress.xp} XP
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-6">
        {view === "explore" && (
          <Explore
            subject={subject} setSubject={setSubject} search={search} setSearch={setSearch}
            concepts={filtered} completed={progress.completed}
            onOpen={(id) => setOpenId(id)} level={level} xp={progress.xp}
            doneCount={progress.completed.length}
          />
        )}
        {view === "quiz" && <Quiz onFinish={finishQuiz} />}
        {view === "daily" && (
          <Daily question={daily} done={dailyDoneToday} onFinish={finishDaily} streak={progress.dailyDone.length} />
        )}
        {view === "progress" && (
          <Progress progress={progress} level={level} badges={badges} onExplore={() => setView("explore")} />
        )}
      </main>

      <footer className="border-t-2 border-ink/10 py-6 text-center text-sm text-inksoft">
        BrightLab. Learn a little science every day. Your progress is saved on this device.
      </footer>

      {openConcept && (
        <ConceptModal
          concept={openConcept}
          done={progress.completed.includes(openConcept.id)}
          onClose={() => setOpenId(null)}
          onComplete={() => completeConcept(openConcept.id)}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-full border-2 border-ink bg-marker px-4 py-2 text-sm font-bold shadow-pop">
          {toast}
        </div>
      )}
    </div>
  );
}

function Explore({ subject, setSubject, search, setSearch, concepts, completed, onOpen, level, xp, doneCount }) {
  return (
    <section>
      <div className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-coral">For curious students</p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Big science ideas, in plain words.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-inksoft sm:text-lg">
          Pick a concept, read a short explanation with a real life example, try a small experiment,
          then test yourself in a quiz. Earn XP as you go.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-ink px-3 py-1 text-sm font-bold text-paper">{level.name}</span>
          <span className="font-mono text-sm font-bold">{xp} XP</span>
          <span className="text-sm font-semibold text-inksoft">{doneCount} of {CONCEPTS.length} concepts done</span>
          {level.nextAt && (
            <span className="text-sm text-inksoft">Next level at {level.nextAt} XP</span>
          )}
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
          <div className="h-full bg-mint transition-all" style={{ width: `${Math.round((doneCount / CONCEPTS.length) * 100)}%` }} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Chip active={subject === "all"} onClick={() => setSubject("all")}>All subjects</Chip>
        {SUBJECTS.map((s) => (
          <Chip key={s.id} active={subject === s.id} onClick={() => setSubject(s.id)} color={s.color}>{s.name}</Chip>
        ))}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search concepts"
          className="ml-auto w-full max-w-xs rounded-full border-2 border-ink/25 bg-white px-4 py-2 text-sm font-semibold outline-none focus:border-ink"
        />
      </div>

      {concepts.length === 0 ? (
        <p className="mt-10 text-center font-semibold text-inksoft">No concepts match that search. Try another word.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map((c) => {
            const done = completed.includes(c.id);
            return (
              <article key={c.id} className="flex flex-col rounded-2xl border-2 border-ink bg-white p-5 shadow-card">
                <div className="flex items-center gap-2">
                  <span className="rounded-full px-2.5 py-0.5 text-xs font-bold text-ink" style={{ background: subjectColor(c.subject) }}>
                    {subjectName(c.subject)}
                  </span>
                  <span className="text-xs font-bold text-inksoft">{c.level}</span>
                  <span className="ml-auto font-mono text-xs font-bold text-inksoft">{c.minutes} min</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug">{c.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-inksoft">{c.summary}</p>
                <button
                  onClick={() => onOpen(c.id)}
                  className={`mt-4 rounded-xl border-2 border-ink px-4 py-2 text-sm font-bold shadow-pop transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none ${
                    done ? "bg-mint" : "bg-marker"
                  }`}
                >
                  {done ? "Done. Read again" : "Open concept"}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function ConceptModal({ concept, done, onClose, onComplete }) {
  const related = QUIZ_BANK.filter((q) => q.conceptId === concept.id);
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-ink/50 p-4" onClick={onClose}>
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-ink bg-white p-6 shadow-pop sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: subjectColor(concept.subject) }}>
            {subjectName(concept.subject)}
          </span>
          <span className="text-xs font-bold text-inksoft">{concept.level} · {concept.minutes} min read</span>
          <button onClick={onClose} className="ml-auto rounded-full border-2 border-ink px-3 py-1 text-sm font-bold">Close</button>
        </div>
        <h2 className="mt-3 font-display text-3xl font-extrabold">{concept.title}</h2>
        <p className="mt-3 leading-relaxed">{concept.summary}</p>
        <div className="mt-5 rounded-2xl border-2 border-dashed border-ink/30 bg-paper p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-coral">In real life</p>
          <p className="mt-1.5 leading-relaxed">{concept.example}</p>
        </div>
        <div className="mt-4 rounded-2xl bg-ink p-4 text-paper">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-marker">Key fact</p>
          <p className="mt-1.5 leading-relaxed">{concept.keyFact}</p>
        </div>
        <div className="mt-4 rounded-2xl border-2 border-ink bg-mint/20 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">Try it yourself</p>
          <p className="mt-1.5 leading-relaxed">{concept.tryIt}</p>
        </div>
        {related.length > 0 && (
          <p className="mt-4 text-sm font-semibold text-inksoft">
            This concept has {related.length} quiz question{related.length === 1 ? "" : "s"} waiting in the Quiz tab.
          </p>
        )}
        <button
          onClick={() => { onComplete(); onClose(); }}
          disabled={done}
          className={`mt-5 w-full rounded-xl border-2 border-ink px-4 py-3 font-bold shadow-pop ${done ? "bg-ink/10 text-inksoft" : "bg-marker"}`}
        >
          {done ? "Already completed" : `Mark as complete (+${XP_PER_CONCEPT} XP)`}
        </button>
      </div>
    </div>
  );
}

function Quiz({ onFinish }) {
  const [subject, setSubject] = useState("all");
  const [questions, setQuestions] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [result, setResult] = useState(null);

  function start() {
    const qs = pickQuiz(subject, 5, Date.now() % 100000);
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setIdx(0);
    setPicked(null);
    setResult(null);
  }

  function choose(option) {
    if (picked !== null) return;
    setPicked(option);
    const next = [...answers];
    next[idx] = option;
    setAnswers(next);
  }

  function nextStep() {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      const r = scoreQuiz(questions, answers);
      setResult(r);
      onFinish(r);
    }
  }

  if (!questions) {
    return (
      <section className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card sm:p-8">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Quick quiz</h1>
        <p className="mt-2 max-w-xl text-inksoft">Five questions, instant feedback, 10 XP for every correct answer. Pick a subject or mix them all.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip active={subject === "all"} onClick={() => setSubject("all")}>All subjects</Chip>
          {SUBJECTS.map((s) => (
            <Chip key={s.id} active={subject === s.id} onClick={() => setSubject(s.id)} color={s.color}>{s.name}</Chip>
          ))}
        </div>
        <button onClick={start} className="mt-6 rounded-xl border-2 border-ink bg-coral px-6 py-3 font-bold text-white shadow-pop">
          Start quiz
        </button>
      </section>
    );
  }

  if (result) {
    return (
      <section className="rounded-3xl border-2 border-ink bg-white p-6 text-center shadow-card sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-coral">Quiz finished</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold">{result.correct} of {result.total} correct</h1>
        <p className="mt-2 text-inksoft">You earned {result.xp} XP.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={start} className="rounded-xl border-2 border-ink bg-marker px-5 py-2.5 font-bold shadow-pop">Play again</button>
          <button onClick={() => setQuestions(null)} className="rounded-xl border-2 border-ink bg-white px-5 py-2.5 font-bold shadow-pop">Change subject</button>
        </div>
      </section>
    );
  }

  const q = questions[idx];
  return (
    <section className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card sm:p-8">
      <div className="flex items-center gap-3">
        <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: subjectColor(q.subject) }}>{subjectName(q.subject)}</span>
        <span className="font-mono text-sm font-bold text-inksoft">Question {idx + 1} of {questions.length}</span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full border border-ink/30 bg-paper">
        <div className="h-full bg-sky" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>
      <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug sm:text-3xl">{q.question}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((opt, i) => {
          let cls = "border-ink/25 bg-paper hover:border-ink";
          if (picked !== null && i === q.answer) cls = "border-ink bg-mint";
          else if (picked === i && i !== q.answer) cls = "border-ink bg-coral text-white";
          else if (picked !== null) cls = "border-ink/15 bg-paper text-inksoft";
          return (
            <button key={i} onClick={() => choose(i)} className={`rounded-2xl border-2 p-4 text-left font-bold transition ${cls}`}>
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-5 rounded-2xl border-2 border-dashed border-ink/30 bg-paper p-4">
          <p className="font-bold">{picked === q.answer ? "Correct. Well done." : "Not quite. Here is why:"}</p>
          <p className="mt-1 text-inksoft">{q.explain}</p>
          <button onClick={nextStep} className="mt-4 rounded-xl border-2 border-ink bg-marker px-5 py-2.5 font-bold shadow-pop">
            {idx + 1 < questions.length ? "Next question" : "See my score"}
          </button>
        </div>
      )}
    </section>
  );
}

function Daily({ question, done, onFinish, streak }) {
  const [picked, setPicked] = useState(null);
  const todayLabel = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  return (
    <section className="rounded-3xl border-2 border-ink bg-ink p-6 text-paper shadow-card sm:p-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-marker">Daily challenge · {todayLabel}</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">One question. Every day.</h1>
      <p className="mt-2 max-w-xl text-paper/80">
        A new question appears each day, picked from the BrightLab bank. Answer it to earn {XP_PER_DAILY} XP.
        You have completed {streak} daily challenge{streak === 1 ? "" : "s"} so far.
      </p>
      <div className="mt-6 rounded-2xl bg-paper p-5 text-ink">
        <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: subjectColor(question.subject) }}>{subjectName(question.subject)}</span>
        <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug">{question.question}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {question.options.map((opt, i) => {
            let cls = "border-ink/25 bg-white hover:border-ink";
            if ((picked !== null || done) && i === question.answer) cls = "border-ink bg-mint";
            else if (picked === i && i !== question.answer) cls = "border-ink bg-coral text-white";
            return (
              <button
                key={i}
                disabled={done || picked !== null}
                onClick={() => { setPicked(i); onFinish(i === question.answer); }}
                className={`rounded-2xl border-2 p-4 text-left font-bold ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {(picked !== null || done) && (
          <p className="mt-4 text-sm font-semibold text-inksoft">
            {done && picked === null ? "You already did today's challenge. Come back tomorrow for a new one." : question.explain}
          </p>
        )}
      </div>
    </section>
  );
}

function Progress({ progress, level, badges, onExplore }) {
  const pct = Math.round((progress.completed.length / CONCEPTS.length) * 100);
  const bySubject = SUBJECTS.map((s) => {
    const total = CONCEPTS.filter((c) => c.subject === s.id).length;
    const done = CONCEPTS.filter((c) => c.subject === s.id && progress.completed.includes(c.id)).length;
    return { ...s, total, done };
  });
  return (
    <section>
      <div className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card sm:p-8">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">My progress</h1>
        <div className="mt-5 grid gap-4 sm:grid-cols-4">
          <Stat label="Total XP" value={progress.xp} />
          <Stat label="Level" value={level.name} small />
          <Stat label="Concepts done" value={`${progress.completed.length}/${CONCEPTS.length}`} />
          <Stat label="Quizzes taken" value={progress.quizzesTaken} />
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
          <div className="h-full bg-mint" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm font-semibold text-inksoft">
          {pct} percent of all concepts completed.
          {level.nextAt ? ` ${level.nextAt - progress.xp} XP to reach ${level.nextName}.` : " You are at the top level."}
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-extrabold">By subject</h2>
          <div className="mt-4 space-y-3">
            {bySubject.map((s) => (
              <div key={s.id}>
                <div className="flex justify-between text-sm font-bold">
                  <span>{s.name}</span>
                  <span className="font-mono text-inksoft">{s.done}/{s.total}</span>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full border border-ink/30 bg-paper">
                  <div className="h-full" style={{ width: `${s.total ? (s.done / s.total) * 100 : 0}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border-2 border-ink bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-extrabold">Badges</h2>
          {badges.length === 0 ? (
            <p className="mt-3 text-inksoft">No badges yet. Complete a concept or take a quiz to earn your first one.</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span key={b} className="rounded-full border-2 border-ink bg-marker px-3 py-1 text-sm font-bold shadow-pop">{b}</span>
              ))}
            </div>
          )}
          <p className="mt-4 text-sm text-inksoft">Best quiz score so far: {progress.bestScore} correct answers in one quiz.</p>
          <button onClick={onExplore} className="mt-5 rounded-xl border-2 border-ink bg-marker px-5 py-2.5 font-bold shadow-pop">
            Keep learning
          </button>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, small }) {
  return (
    <div className="rounded-2xl border-2 border-ink/15 bg-paper p-4">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-inksoft">{label}</p>
      <p className={`mt-1 font-display font-extrabold ${small ? "text-xl" : "text-3xl"}`}>{value}</p>
    </div>
  );
}
