import { useMemo, useState } from "react";
import type { ReadingItem } from "../types";
import { Section, SectionLabel } from "./layout";

const FILTERS = ["all", "daily", "weekly", "deep-dives"] as const;
type Filter = (typeof FILTERS)[number];

const BUCKETS: Record<Exclude<Filter, "all">, string[]> = {
  daily: ["Hacker News", "GitHub feed", "Deep Research"],
  weekly: ["Indie Hackers", "HackerNoon", "InterviewBit"],
  "deep-dives": ["Algomaster", "System Design One", "Hello Interview"],
};

export function Reading({ items }: { items: ReadingItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = useMemo(() => {
    if (filter === "all") return items;
    const set = new Set(BUCKETS[filter]);
    return items.filter((r) => set.has(r.name));
  }, [filter, items]);

  return (
    <Section id="reading">
      <SectionLabel index={3} kicker="Reading room" title="What I actually read, when, and why I bother." />
      <div className="mb-7 grid grid-cols-1 items-baseline gap-6 sm:grid-cols-[120px_1fr] sm:gap-8">
        <div className="mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">Filter</div>
        <div
          className="flex w-fit flex-wrap gap-1 rounded-full border border-rule p-1"
          style={{ background: "color-mix(in oklab, var(--tint) 60%, var(--paper))" }}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className="mono rounded-full px-3 py-1.5 text-[11.5px] transition-colors duration-150"
              style={{
                background: filter === f ? "var(--ink)" : "transparent",
                color: filter === f ? "var(--paper)" : "var(--ink-2)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 border-t border-rule sm:grid-cols-2">
        {visible.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-tint flex flex-col gap-3 border-b border-rule px-5 py-6 transition-colors duration-150 sm:px-7 sm:py-[26px] sm:[&:nth-child(odd)]:border-r"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="serif m-0 text-[22px] font-medium tracking-[-0.015em] sm:text-2xl">{r.name}</h3>
              <span className="mono text-[11px] text-[var(--ink-3)]">↗</span>
            </div>
            <div className="mono text-[11px] tracking-[0.02em] text-[var(--ink-3)]">{r.host}</div>
            <p className="m-0 text-sm leading-[1.55] text-[var(--ink-2)]">{r.why}</p>
            <div className="mono mt-auto border-0 pt-3 text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-3)]">
              cadence · {r.visit}
            </div>
            {r.saved?.length ? (
              <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 border-t border-dashed border-rule pt-3">
                {r.saved.map((s, j) => (
                  <li key={j} className="grid grid-cols-[minmax(0,auto)_1fr] items-baseline gap-2.5 text-[13px] text-[var(--ink-2)]">
                    <span className="mono min-w-[4.5rem] text-[10px] uppercase tracking-[0.04em] text-[var(--ink-3)]">
                      [{s.k}]
                    </span>
                    <span>{s.t}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </a>
        ))}
      </div>
      <div className="mono mt-6 text-right text-[11.5px] text-[var(--ink-3)]">
        Curated from <em>&quot;7 Websites I Visit Every Day as a 9–5 Software Engineer&quot;</em> · Nov 2025, and my own
        bookmarks.
      </div>
    </Section>
  );
}
