import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchArticleSummaries } from "../api";
import type { ArticleSummary, Musing, Note, Publication } from "../types";
import { Section, SectionLabel } from "./layout";

const STATUS_STYLES: Record<string, { color: string; dot: string; label: string }> = {
  drafting: { color: "var(--accent)", dot: "var(--accent)", label: "drafting" },
  outlining: { color: "var(--ink-2)", dot: "var(--ink-2)", label: "outlining" },
  planned: { color: "var(--ink-3)", dot: "var(--ink-3)", label: "planned" },
};

export function Writing({
  publications,
  notes,
  musings,
  email,
}: {
  publications: Publication[];
  notes: Note[];
  musings: Musing[];
  email: string;
}) {
  return (
    <Section id="writing">
      <SectionLabel
        index={4}
        kicker="Writing & portfolio"
        title="Papers, fragments, and the things I keep coming back to."
      />
      <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 sm:gap-14">
        <div>
          <div className="mono mb-[18px] text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">Publications</div>
          <ol className="m-0 flex list-none flex-col p-0">
            {publications.map((p, i) => (
              <li
                key={p.title}
                className="grid grid-cols-[40px_1fr_52px] items-baseline gap-3 border-t border-rule py-4 sm:grid-cols-[48px_1fr_64px]"
              >
                <span className="mono text-[11px] text-[var(--ink-3)]">0{i + 1}</span>
                <div>
                  <div className="serif text-lg font-medium leading-snug tracking-[-0.01em] text-balance">{p.title}</div>
                  <div className="mono mt-1 text-[11px] text-[var(--ink-3)]">{p.venue}</div>
                </div>
                <span className="mono text-right text-xs text-[var(--ink-2)]">{p.year}</span>
              </li>
            ))}
            <li className="border-t border-rule" />
          </ol>
        </div>
        <div>
          <div className="mono mb-[18px] text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">Notes to self</div>
          <ul className="m-0 flex list-none flex-col gap-0 p-0">
            {notes.map((n, i) => (
              <li
                key={n.t}
                className="serif border-t border-rule py-5 text-[17px] italic leading-snug tracking-[-0.005em] text-[var(--ink-2)] text-pretty sm:text-[19px]"
              >
                <span
                  className="mono mr-3 align-[0.18em] text-[11px] not-italic text-[var(--accent)]"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                &ldquo;{n.t}&rdquo;
              </li>
            ))}
            <li className="border-t border-rule" />
          </ul>
        </div>
      </div>
      <ArticlesList />
      <Musings musings={musings} email={email} />
    </Section>
  );
}

function ArticlesList() {
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchArticleSummaries()
      .then((a) => {
        if (!cancelled) setArticles(a);
      })
      .catch((e: unknown) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Failed to load articles");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (err) {
    return (
      <div className="mono mt-16 border-t border-rule pt-8 text-sm text-[var(--ink-3)]">
        Could not load articles: {err}
      </div>
    );
  }
  if (!articles?.length) return null;

  return (
    <div className="mt-16 border-t border-rule pt-8">
      <div className="mono mb-4 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">Articles</div>
      <ul className="m-0 flex list-none flex-col gap-0 p-0">
        {articles.map((a) => (
          <li key={a.slug} className="border-t border-rule first:border-t-0 sm:first:border-t">
            <Link
              to={`/articles/${encodeURIComponent(a.slug)}`}
              className="hover-tint group flex items-baseline justify-between gap-4 py-4 transition-colors"
            >
              <div>
                <div className="serif text-lg font-medium text-[var(--ink)]">{a.title}</div>
                {a.excerpt ? <div className="mt-1 text-sm text-[var(--ink-2)]">{a.excerpt}</div> : null}
                {a.date ? <div className="mono mt-2 text-[10.5px] text-[var(--ink-3)]">{a.date}</div> : null}
              </div>
              <span className="mono text-[var(--ink-3)] transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Musings({ musings, email }: { musings: Musing[]; email: string }) {
  const nudge = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Write this one next")}`;
  return (
    <div className="mt-[72px] sm:mt-[88px]">
      <div className="mb-7 grid grid-cols-1 items-baseline gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-14">
        <div>
          <div className="mono mb-3.5 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
            Musings &nbsp;·&nbsp; coming to Medium
          </div>
          <h3 className="serif m-0 text-balance text-[clamp(24px,3.4vw,40px)] font-normal leading-tight tracking-[-0.02em]">
            Pieces I&apos;ve been sketching at the edges of notebooks.
          </h3>
        </div>
        <p className="m-0 max-w-[54ch] text-[15.5px] leading-relaxed text-[var(--ink-2)]">
          A working list of essays I intend to publish. Some are in drafts; some are still arguments I&apos;m having with
          myself. Subscribe nowhere — just check back, or nudge me about the one you&apos;d like read first.
        </p>
      </div>
      <ol className="m-0 flex list-none flex-col border-t border-rule p-0">
        {musings.map((m, i) => {
          const s = STATUS_STYLES[m.status] ?? STATUS_STYLES.planned;
          return (
            <li key={m.title} className="border-b border-rule">
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-tint-strong grid grid-cols-1 gap-4 py-5 transition-[background,padding] duration-150 sm:grid-cols-[56px_minmax(0,1.4fr)_minmax(0,1fr)_90px_32px] sm:items-baseline sm:gap-6 sm:py-[22px] sm:hover:px-3"
              >
                <span className="mono text-[11px] tracking-[0.04em] text-[var(--ink-3)]">
                  M/{String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="serif text-[19px] font-medium leading-snug tracking-[-0.015em] text-balance sm:text-[21px]">
                    {m.title}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2.5">
                    {m.tags.map((t) => (
                      <span key={t} className="mono text-[10.5px] text-[var(--ink-3)]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="m-0 text-[13.5px] leading-[1.55] text-[var(--ink-2)]">{m.blurb}</p>
                <div className="mono flex flex-col gap-1.5 text-[10.5px] uppercase tracking-[0.08em]">
                  <span className="inline-flex items-center gap-1.5" style={{ color: s.color }}>
                    <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
                    {s.label}
                  </span>
                  <span className="text-[var(--ink-3)]">{m.readMin} min read</span>
                </div>
                <span className="mono text-right text-sm text-[var(--ink-3)]">↗</span>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="mono mt-4 text-right text-[11px] tracking-[0.02em] text-[var(--ink-3)]">
        Want me to prioritize one of these?{" "}
        <a href={nudge} className="link">
          send a nudge ↗
        </a>
      </div>
    </div>
  );
}
