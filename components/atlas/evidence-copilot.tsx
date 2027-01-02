"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Download, ExternalLink, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import Link from "@/components/site/research-link";
import { BeButton } from "@/components/motion/BeButton";
import { BeTabs } from "@/components/motion/BeTabs";
import { EASE_OUT, SPRING_LAYOUT, SPRING_PANEL, useHydratedReducedMotion } from "@/lib/ease";
import { evidenceSources, searchEvidence } from "@/lib/atlas-evidence";
import type { CopilotAnswer } from "@/lib/evidence-copilot";
import type { SourceReference, Retrieval } from "@/lib/research-assistant";
import "./research-chat.css";

const PROMPTS = [
  "How does clinical PhenoAge differ from DunedinPACE?",
  "What did CALERIE show about the pace of aging?",
  "How is frailty measured in aging research?",
];

const MODE_TABS = [
  { value: "literature", label: "Biomedical literature" },
  { value: "curated", label: "Selected notes" },
];

type Turn = {
  question: string;
  answer?: CopilotAnswer;
  message?: string;
  sources: SourceReference[];
  retrieval?: Retrieval;
};

function getAgentPhases(mode: "literature" | "curated") {
  return [
    "Checking topic scope and safety boundaries",
    mode === "literature"
      ? "Querying PubMed-indexed abstracts via Europe PMC"
      : "Reading selected Atlas evidence notes",
    "Synthesizing answer and verifying inline citations",
  ];
}

export default function EvidenceCopilot({
  initialSource,
  initialQuestion,
}: {
  initialSource?: string;
  initialQuestion?: string;
}) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const [question, setQuestion] = useState((initialQuestion || "").slice(0, 320));
  const [turns, setTurns] = useState<Turn[]>([]);
  const [mode, setMode] = useState<"literature" | "curated">(
    initialSource ? "curated" : "literature",
  );
  const [selected, setSelected] = useState<string[]>(
    initialSource && evidenceSources.some((s) => s.id === initialSource)
      ? [initialSource]
      : [],
  );
  const [status, setStatus] = useState<"checking" | "ready" | "setup" | "error">(
    "checking",
  );
  const [busy, setBusy] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [error, setError] = useState("");
  const [provider, setProvider] = useState("");

  const controller = useRef<AbortController | null>(null);
  const questionRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLElement | null>(null);

  const last = turns.at(-1);
  const matches = [
    ...evidenceSources.filter((s) => selected.includes(s.id)),
    ...searchEvidence(question).filter((s) => !selected.includes(s.id)),
  ];
  const full = turns.length >= 4;
  const phases = getAgentPhases(mode);

  async function checkStatus(signal?: AbortSignal) {
    try {
      const response = await fetch("/api/evidence", { signal });
      if (!response.ok) throw new Error();
      const body = (await response.json()) as {
        configured?: boolean;
        provider?: string;
        authenticated?: boolean;
      };
      setProvider(body.provider || "");
      setStatus(body.configured ? "ready" : "setup");
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) {
        setStatus("error");
      }
    }
  }

  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/evidence", { signal: abort.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        return response.json() as Promise<{
          configured?: boolean;
          provider?: string;
        }>;
      })
      .then((body) => {
        setProvider(body.provider || "");
        setStatus(body.configured ? "ready" : "setup");
      })
      .catch((e) => {
        if (!(e instanceof DOMException && e.name === "AbortError")) {
          setStatus("error");
        }
      });
    return () => {
      abort.abort();
      controller.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!busy) return;
    const t1 = window.setTimeout(() => setPhaseIndex(1), 900);
    const t2 = window.setTimeout(() => setPhaseIndex(2), 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [busy]);

  function reset() {
    setTurns([]);
    setQuestion("");
    setSelected([]);
    setMode("literature");
    setError("");
    questionRef.current?.focus();
  }

  function suggest(value: string) {
    setQuestion(value);
    if (mode === "curated") {
      setSelected(searchEvidence(value).slice(0, 4).map((s) => s.id));
    }
    questionRef.current?.focus();
  }

  async function submitQuestion() {
    if (busy || full) return;
    if (status !== "ready") return;
    if (question.trim().length < 3 || (mode === "curated" && !selected.length)) {
      setError(
        "Write a question and, when using selected notes, choose at least one source.",
      );
      return;
    }
    const abort = new AbortController();
    controller.current = abort;
    setPhaseIndex(0);
    setBusy(true);
    setError("");
    const submitted = question.trim();
    try {
      const response = await fetch("/api/evidence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: abort.signal,
        body: JSON.stringify({
          question: submitted,
          mode,
          sourceIds: mode === "curated" ? selected : [],
          history: turns.slice(-3).map((t) => ({
            question: t.question,
            answer: t.answer
              ? `${t.answer.title}\n${t.answer.paragraphs.map((p) => `${p.heading}: ${p.body}`).join("\n")}`.slice(
                  0,
                  4000,
                )
              : t.message || "",
          })),
        }),
      });
      const body = (await response.json()) as {
        kind?: string;
        error?: string;
        code?: string;
        answer?: CopilotAnswer;
        sources?: SourceReference[];
        retrieval?: Retrieval;
        message?: string;
      };
      if (!response.ok) {
        if (body.code === "AI_NOT_CONFIGURED") setStatus("setup");
        throw new Error(body.error || "This request could not be completed.");
      }
      if (body.kind === "boundary" && body.message) {
        setTurns((t) => [
          ...t,
          { question: submitted, message: body.message, sources: [] },
        ]);
      } else if (
        body.kind === "answer" &&
        body.answer &&
        body.sources &&
        body.retrieval
      ) {
        setTurns((t) => [
          ...t,
          {
            question: submitted,
            answer: body.answer,
            sources: body.sources!,
            retrieval: body.retrieval,
          },
        ]);
      } else {
        throw new Error("The response could not be verified. Please try again.");
      }
      setQuestion("");
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (e) {
      setError(
        e instanceof DOMException && e.name === "AbortError"
          ? "Request cancelled. Your question is preserved."
          : e instanceof Error
            ? e.message
            : "The request failed. Please try again.",
      );
    } finally {
      setBusy(false);
      setPhaseIndex(0);
      controller.current = null;
    }
  }

  async function ask(event: React.FormEvent) {
    event.preventDefault();
    await submitQuestion();
  }

  function exportBrief(turn: Turn) {
    if (!turn.answer) return;
    const a = turn.answer;
    const text = `# ${a.title}\n\nQuestion: ${turn.question}\n\n${a.paragraphs
      .map(
        (p) =>
          `## ${p.heading}\n\n${p.body}\n\nSources: ${p.sourceIds
            .map((id) => {
              const s = turn.sources.find((src) => src.id === id);
              return s ? `[${s.title}](${s.url})` : id;
            })
            .join("; ")}`,
      )
      .join("\n\n")}\n\n## Limitations\n\n${a.limitations
      .map((x) => `- ${x}`)
      .join("\n")}\n\n## Sources considered\n\n${turn.sources
      .map(
        (s) =>
          `- [${s.title}](${s.url}) — ${s.authors}, ${s.year}. ${s.studyType}. Basis: ${s.basis}.`,
      )
      .join("\n")}\n\nRetrieved: ${turn.retrieval?.at}\nSearch: ${
      turn.retrieval?.query
    }\n\nAI-generated research brief. Abstracts or curated notes only; not a systematic review or medical advice. Verify interpretations in the original papers.\n`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/markdown;charset=utf-8" }),
    );
    const aEl = document.createElement("a");
    aEl.href = url;
    aEl.download = "proage-research-brief.md";
    aEl.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.message("Research brief downloaded (.md)");
  }

  const statusLabel =
    status === "checking"
      ? "Connecting to evidence search…"
      : status === "ready"
        ? "Public access · No login required"
        : "Temporarily unavailable";

  const canSubmit =
    status === "ready" &&
    question.trim().length >= 3 &&
    !full &&
    (mode !== "curated" || selected.length > 0);

  return (
    <div className="research-chat" data-has-answer={!!last?.answer}>
      <div className="research-chat-statusbar">
        <span className="research-status-pill" data-status={status}>
          <span className="research-status-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
        </span>
        {turns.length > 0 && (
          <div className="research-chat-toolbar-actions">
            <span className="research-turn-count">
              {turns.length} of 4 questions
            </span>
            <BeButton
              variant="secondary"
              disabled={busy}
              onClick={reset}
              className="research-reset-btn"
            >
              Start a new question
            </BeButton>
          </div>
        )}
      </div>

      <div className="research-chat-layout">
        <div className="research-chat-main">
          <div
            className="research-chat-transcript"
            role="log"
            aria-label="Research conversation"
            aria-live="polite"
            aria-relevant="additions"
          >
            <AnimatePresence initial={false}>
              {turns.map((turn, index) => (
                <motion.section
                  key={`${index}-${turn.question.slice(0, 24)}`}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: EASE_OUT }
                  }
                  className="research-chat-turn"
                  ref={index === turns.length - 1 ? resultRef : undefined}
                  tabIndex={-1}
                  aria-label={`Response to ${turn.question}`}
                >
                  <p className="research-chat-question">{turn.question}</p>
                  {turn.answer ? (
                    <>
                      <h2>{turn.answer.title}</h2>
                      {turn.answer.paragraphs.map((p, i) => (
                        <article className="copilot-answer-section" key={i}>
                          <h3>{p.heading}</h3>
                          <p>{p.body}</p>
                          <div className="copilot-citations">
                            {p.sourceIds.map((id) => {
                              const source = turn.sources.find(
                                (s) => s.id === id,
                              );
                              return source ? (
                                <a
                                  href={source.url}
                                  title={source.title}
                                  key={id}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="research-citation-chip"
                                >
                                  <span>
                                    {source.authors.split(",")[0]} ·{" "}
                                    {source.year}
                                  </span>
                                  <ExternalLink size={12} aria-hidden="true" />
                                </a>
                              ) : null;
                            })}
                          </div>
                        </article>
                      ))}
                      <details className="research-chat-limits" open>
                        <summary>Limitations &amp; uncertainty</summary>
                        <ul>
                          {turn.answer.limitations.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      </details>
                      <BeButton
                        variant="secondary"
                        icon={<Download size={15} />}
                        onClick={() => exportBrief(turn)}
                      >
                        Download brief
                      </BeButton>
                    </>
                  ) : (
                    <p className="research-chat-boundary">{turn.message}</p>
                  )}
                </motion.section>
              ))}
            </AnimatePresence>
          </div>

          <form
            className="research-chat-composer"
            onSubmit={ask}
            aria-busy={busy}
          >
            <div className="research-composer-top">
              <BeTabs
                ariaLabel="Evidence source mode"
                variant="segment"
                items={MODE_TABS.map((tab) =>
                  tab.value === "curated" && selected.length > 0
                    ? { ...tab, badge: String(selected.length) }
                    : tab,
                )}
                value={mode}
                onValueChange={(val) => {
                  if (busy || full) return;
                  if (val === "literature" || val === "curated") {
                    setMode(val);
                    setError("");
                  }
                }}
              />
              <span className="research-mode-hint">
                {mode === "literature"
                  ? "Up to 6 PubMed-indexed abstracts"
                  : `${selected.length} of 6 source notes selected`}
              </span>
            </div>

            <label
              htmlFor="research-question"
              className="research-question-label"
            >
              {turns.length ? "Your follow-up question" : "Your research question"}
            </label>
            <textarea
              ref={questionRef}
              id="research-question"
              maxLength={2000}
              rows={3}
              value={question}
              disabled={busy || full}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  void submitQuestion();
                }
              }}
              placeholder={
                turns.length
                  ? "What would you like to understand next?"
                  : "What does the research say about healthy aging?"
              }
              aria-describedby="research-chat-scope"
            />

            <AnimatePresence initial={false}>
              {mode === "curated" && (
                <motion.div
                  key="curated-picker"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, height: "auto" }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_PANEL}
                  className="research-chat-select-wrap"
                >
                  <div className="research-chat-select">
                    <p>Choose up to six source notes from the Atlas library.</p>
                    <div>
                      {matches.map((s) => {
                        const isChecked = selected.includes(s.id);
                        return (
                          <label className="copilot-source-choice" key={s.id}>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={
                                busy ||
                                full ||
                                (!isChecked && selected.length >= 6)
                              }
                              onChange={() =>
                                setSelected((ids) =>
                                  ids.includes(s.id)
                                    ? ids.filter((id) => id !== s.id)
                                    : [...ids, s.id],
                                )
                              }
                            />
                            <span
                              className="copilot-source-check"
                              aria-hidden="true"
                            >
                              {isChecked && <Check size={13} />}
                            </span>
                            <span>
                              <small>
                                {s.year} · {s.studyType}
                              </small>
                              <strong>{s.title}</strong>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="research-chat-submit">
              <div className="research-submit-meta">
                <span className="research-char-count">
                  {question.length} / 2000
                </span>
                <span className="research-shortcut-hint">⌘/Ctrl + Enter</span>
              </div>
              {busy ? (
                <BeButton
                  variant="secondary"
                  onClick={() => controller.current?.abort()}
                >
                  Cancel
                </BeButton>
              ) : (
                <BeButton
                  type="submit"
                  variant="primary"
                  disabled={!canSubmit}
                  icon={<Search size={15} />}
                >
                  {status === "checking"
                    ? "Connecting…"
                    : status === "ready"
                      ? "Ask Evidence Copilot"
                      : "Currently unavailable"}
                </BeButton>
              )}
            </div>

            <AnimatePresence>
              {busy && (
                <motion.div
                  key="agent-loading"
                  role="status"
                  aria-live="polite"
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.2, ease: EASE_OUT }
                  }
                  className="research-agent-loader"
                >
                  <div className="be-progress-track">
                    <motion.span
                      className="be-progress-fill"
                      initial={false}
                      animate={{
                        width: `${((phaseIndex + 1) / phases.length) * 100}%`,
                      }}
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_LAYOUT
                      }
                    />
                  </div>
                  <ol className="research-agent-phases">
                    {phases.map((label, idx) => {
                      const state =
                        idx < phaseIndex
                          ? "done"
                          : idx === phaseIndex
                            ? "active"
                            : "pending";
                      return (
                        <li key={label} data-state={state}>
                          <span
                            className="research-phase-indicator"
                            aria-hidden="true"
                          >
                            {state === "done" ? <Check size={12} /> : null}
                          </span>
                          <span>{label}</span>
                        </li>
                      );
                    })}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>

            {full && (
              <p className="research-chat-progress">
                This conversation is complete. Download a brief or{" "}
                <button type="button" className="atlas-quiet" onClick={reset}>
                  start a new question
                </button>
                .
              </p>
            )}
            {error && (
              <p role="alert" className="atlas-error">
                {error}
              </p>
            )}
            {(status === "error" || status === "setup") && (
              <p className="atlas-error">
                The assistant is temporarily unavailable.{" "}
                <button
                  className="atlas-quiet"
                  type="button"
                  onClick={() => void checkStatus()}
                >
                  Try connecting again
                </button>
              </p>
            )}
          </form>

          {turns.length === 0 && (
            <div className="research-chat-prompts">
              <p>
                <Sparkles size={14} aria-hidden="true" />
                <span>Try a research question</span>
              </p>
              <div className="research-prompt-chips">
                {PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    disabled={busy}
                    onClick={() => suggest(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p id="research-chat-scope" className="research-chat-scope">
            Educational research synthesis, not personal medical advice. Please
            leave out personal health details. Conversations clear when you
            reload. <Link href="/privacy">Privacy</Link>
          </p>

          <details className="research-chat-method">
            <summary>How answers are prepared</summary>
            <p>
              {provider ? provider + ". " : ""}The assistant checks the topic,
              searches Europe PMC or reads your selected notes, then prepares an
              answer with source links. It reads abstracts and summaries, not
              full papers. Check important interpretations against the original
              source.
            </p>
            <p>
              A small daily allowance keeps the public assistant available.
              People on the same network share this allowance.
            </p>
            <div>
              <Link href="/laboratory/ai-evaluation">Read the method</Link>
              <Link href="/laboratory/evidence">
                Browse the evidence library
              </Link>
            </div>
          </details>

          <noscript>
            <p>
              JavaScript is needed for the assistant. You can still{" "}
              <Link href="/laboratory/evidence">read the evidence library</Link>.
            </p>
          </noscript>
        </div>

        <AnimatePresence>
          {last?.answer && (
            <motion.aside
              key="evidence-sidebar"
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: EASE_OUT }
              }
              className="research-chat-evidence"
              aria-label="Evidence for the latest answer"
            >
              <div className="research-chat-evidence-heading">
                <h2>Sources</h2>
                <span className="research-source-badge">
                  {last.sources.length} considered
                </span>
              </div>
              <p>
                {last.retrieval?.mode === "literature"
                  ? `${last.retrieval.used} usable ${
                      last.retrieval.used === 1 ? "abstract" : "abstracts"
                    } from up to 12 search results.`
                  : "Selected notes from the Atlas evidence library."}
              </p>
              {last.sources.map((s) => (
                <article key={s.id}>
                  <small>
                    {s.year} · {s.basis}
                  </small>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.title}
                  </a>
                  <details>
                    <summary>Source details</summary>
                    <p>{s.authors}</p>
                    <p>{s.studyType}</p>
                    <p>{s.limitation}</p>
                  </details>
                </article>
              ))}
              <details className="research-chat-search">
                <summary>Search record</summary>
                <p>{last.retrieval?.query}</p>
                <p>
                  {last.retrieval?.at.slice(0, 10)} ·{" "}
                  {last.retrieval?.total.toLocaleString()} matches
                </p>
                <a href={last.retrieval?.url} target="_blank" rel="noreferrer">
                  Open source search
                </a>
              </details>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
